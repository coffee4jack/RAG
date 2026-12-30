import requests

from . import config


def _post(path, payload, timeout):
    response = requests.post(f"{config.OLLAMA_URL}{path}", json=payload, timeout=timeout)
    if not response.ok:
        raise RuntimeError(f"Ollama {response.status_code}: {response.text}")
    return response.json()


def embed(texts):
    data = _post("/api/embed", {"model": config.EMBED_MODEL, "input": texts}, 600)
    return data["embeddings"]


def chat(system, user):
    data = _post(
        "/api/chat",
        {
            "model": config.CHAT_MODEL,
            "messages": [
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
            "stream": False,
            "think": False,
            "options": {"temperature": 0, "num_ctx": 4096},
        },
        3600,
    )
    return data["message"]["content"].strip()
