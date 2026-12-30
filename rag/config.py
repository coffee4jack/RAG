import os

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://rag:rag@localhost:5432/rag")
OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434").rstrip("/")
EMBED_MODEL = os.getenv("EMBED_MODEL", "bge-m3")
CHAT_MODEL = os.getenv("CHAT_MODEL", "qwen3.5:2b")
EMBED_DIM = 1024  # dimension de bge-m3; si cambias de modelo, ajusta y recrea la tabla
TOP_K = int(os.getenv("TOP_K", "3"))
CHUNK_SIZE = 800  # caracteres
CHUNK_OVERLAP = 150
