import psycopg

from . import config

SCHEMA = f"""
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS documents (
    id          bigserial PRIMARY KEY,
    name        text NOT NULL UNIQUE,
    fingerprint text NOT NULL
);

CREATE TABLE IF NOT EXISTS chunks (
    id          bigserial PRIMARY KEY,
    document_id bigint NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    page        int NOT NULL,
    content     text NOT NULL,
    embedding   vector({config.EMBED_DIM}) NOT NULL
);
"""


def connect():
    conn = psycopg.connect(config.DATABASE_URL)
    conn.execute(SCHEMA)
    conn.commit()
    return conn


def to_vector(values):
    """Formato de texto que entiende pgvector."""
    return "[" + ",".join(map(str, values)) + "]"
