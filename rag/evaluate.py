"""Mide el RAG con las preguntas de prueba: python -m rag.evaluate"""
import json
import time
from pathlib import Path

from . import config, db
from .ask import answer

ROOT = Path(__file__).resolve().parent.parent


def main():
    questions = json.loads(
        (ROOT / "evaluation/questions.json").read_text(encoding="utf-8")
    )["questions"]
    results = []
    with db.connect() as conn:
        for q in questions:
            start = time.perf_counter()
            text, sources, cited = answer(conn, q["question"])
            result = {
                **q,
                "obtained": text,
                "seconds": round(time.perf_counter() - start, 1),
                "top1": bool(sources) and sources[0]["document"] == q["document"],
                "topk": any(s["document"] == q["document"] for s in sources),
                "cited_ok": any(s["document"] == q["document"] for s in cited),
            }
            results.append(result)
            print(f"{q['id']} top1={result['top1']} cita={result['cited_ok']} "
                  f"{result['seconds']}s\n  esperado: {q['answer']}\n  obtenido: {text}")

    total = len(results)
    print(f"\nDocumento correcto primero:     {sum(r['top1'] for r in results)}/{total}")
    print(f"Documento correcto en top {config.TOP_K}:    "
          f"{sum(r['topk'] for r in results)}/{total}")
    print(f"Cita del documento correcto:    {sum(r['cited_ok'] for r in results)}/{total}")
    print("Las respuestas se comparan a mano (esperado vs. obtenido).")

    output = ROOT / "evaluation/results.json"
    output.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Detalle guardado en {output}")


if __name__ == "__main__":
    main()
