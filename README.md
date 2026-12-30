# RAG

Conjunto pequeno de documentos de prueba para prototipos y evaluaciones de sistemas RAG. Incluye seis PDF sinteticos con hechos faciles de verificar y un conjunto de 12 preguntas con respuestas esperadas.

## Contenido

- `documents/`: seis PDF de una pagina sobre astronomia, geografia, botanica, historia, ciencia y tecnologia.
- `evaluation/questions.json`: preguntas en espanol, respuesta de referencia y nombre del PDF fuente.

## Uso

Carga los PDF de `documents/` en tu pipeline de ingesta. Usa `evaluation/questions.json` como conjunto pequeno de comprobacion: cada pregunta tiene una respuesta conocida y una referencia al documento donde aparece el dato. Las respuestas son referencias semanticas, no texto obligatorio exacto.

Los PDF contienen texto seleccionable, no imagenes escaneadas. Son datos sinteticos de demostracion, no una fuente para decisiones de alto impacto.

## Nucleo del RAG

Requiere Postgres con pgvector y Ollama en marcha, con los modelos descargados
(`ollama pull bge-m3` y `ollama pull qwen3.5:2b`, dentro del contenedor si aplica).

```bash
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
export DATABASE_URL="postgresql://USUARIO:CLAVE@localhost:5432/BASE"
                                   # Windows: $env:DATABASE_URL="..."
python -m rag.ingest documents
python -m rag.ask "Cual es la capital de Peru?"
python -m rag.evaluate
```

Las variables disponibles estan en `.env.example` (los scripts no cargan `.env` solos).

## Interfaz web

Requiere Node 20.19 o superior.

Desde la raiz del repositorio:

```bash
npm --prefix web ci
npm run web
```

En desarrollo usa la API en http://localhost:8000.

## Aplicacion completa (Terraform)

Requiere Docker, Terraform y, para la GPU, soporte NVIDIA en Docker (`-var gpu=false` para usar CPU).
Si ya tienes contenedores de Postgres u Ollama, este archivo crea otros con prefijo `rag-`.

```bash
cd infra
terraform init
terraform apply          # pide db_password (solo letras y numeros) y secret_key
docker exec rag-ollama ollama pull bge-m3
docker exec rag-ollama ollama pull qwen3.5:2b
```

Abre http://localhost:8080. No hay inicio de sesion: es solo para uso local.

Evaluacion: `docker cp documents rag-django:/tmp/documents`,
`docker cp evaluation rag-django:/app/evaluation`,
`docker exec rag-django python -m rag.ingest /tmp/documents` y
`docker exec rag-django python -m rag.evaluate`.
