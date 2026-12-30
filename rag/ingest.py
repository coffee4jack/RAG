"""Indexa PDF: python -m rag.ingest documents"""
import hashlib
import sys
from pathlib import Path

import pymupdf

from . import config, db, ollama


def split_text(text, size=config.CHUNK_SIZE, overlap=config.CHUNK_OVERLAP):
    """Fragmentos de hasta `size` caracteres, con solape y sin cortar palabras."""
    words = text.split()
    chunks, current, length = [], [], 0
    for word in words:
        if current and length + len(word) + 1 > size:
            chunks.append(" ".join(current))
            tail, tail_length = [], 0
            for previous in reversed(current):
                if tail_length + len(previous) + 1 > overlap:
                    break
                tail.insert(0, previous)
                tail_length += len(previous) + 1
            current, length = tail, tail_length
        current.append(word)
        length += len(word) + 1
    if current:
        chunks.append(" ".join(current))
    return chunks


def extract_chunks(path):
    """Devuelve [(pagina, texto)]. Cada fragmento pertenece a una sola pagina."""
    with pymupdf.open(path) as pdf:
        return [
            (number, chunk)
            for number, page in enumerate(pdf, start=1)
            for chunk in split_text(page.get_text(sort=True))
        ]


def fingerprint(path):
    """Cambia si cambia el archivo, el modelo de embeddings o el fragmentado."""
    settings = f"{config.EMBED_MODEL}|{config.CHUNK_SIZE}|{config.CHUNK_OVERLAP}"
    return hashlib.sha256(path.read_bytes() + settings.encode()).hexdigest()


def ingest_file(conn, path):
    digest = fingerprint(path)
    row = conn.execute(
        "SELECT fingerprint FROM documents WHERE name = %s", (path.name,)
    ).fetchone()
    if row and row[0] == digest:
        print(f"= {path.name}: sin cambios")
        return

    chunks = extract_chunks(path)
    if not chunks:
        print(f"! {path.name}: sin texto (posible escaneado, requiere OCR)")
        return

    vectors = []
    for start in range(0, len(chunks), 16):
        batch = chunks[start:start + 16]
        vectors += ollama.embed([text for _, text in batch])

    with conn.transaction():
        conn.execute("DELETE FROM documents WHERE name = %s", (path.name,))
        document_id = conn.execute(
            "INSERT INTO documents (name, fingerprint) VALUES (%s, %s) RETURNING id",
            (path.name, digest),
        ).fetchone()[0]
        for (page, text), vector in zip(chunks, vectors, strict=True):
            conn.execute(
                "INSERT INTO chunks (document_id, page, content, embedding) "
                "VALUES (%s, %s, %s, %s::vector)",
                (document_id, page, text, db.to_vector(vector)),
            )
    print(f"+ {path.name}: {len(chunks)} fragmentos")


def main():
    target = Path(sys.argv[1] if len(sys.argv) > 1 else "documents")
    files = sorted(target.glob("*.pdf")) if target.is_dir() else [target]
    if not files or not all(f.is_file() for f in files):
        sys.exit(f"No hay PDF en {target}")
    with db.connect() as conn:
        conn.autocommit = True
        for path in files:
            ingest_file(conn, path)


if __name__ == "__main__":
    main()
