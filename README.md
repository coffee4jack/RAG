# RAG

Conjunto pequeno de documentos de prueba para prototipos y evaluaciones de sistemas RAG. Incluye seis PDF sinteticos con hechos faciles de verificar y un conjunto de 12 preguntas con respuestas esperadas.

## Contenido

- `documents/`: seis PDF de una pagina sobre astronomia, geografia, botanica, historia, ciencia y tecnologia.
- `evaluation/questions.json`: preguntas en espanol, respuesta de referencia y nombre del PDF fuente.

## Uso

Carga los PDF de `documents/` en tu pipeline de ingesta. Usa `evaluation/questions.json` como conjunto pequeno de comprobacion: cada pregunta tiene una respuesta conocida y una referencia al documento donde aparece el dato. Las respuestas son referencias semanticas, no texto obligatorio exacto.

Los PDF contienen texto seleccionable, no imagenes escaneadas. Son datos sinteticos de demostracion, no una fuente para decisiones de alto impacto.
