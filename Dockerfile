FROM python:3.12-slim
RUN apt-get update && apt-get install -y --no-install-recommends tesseract-ocr tesseract-ocr-spa && rm -rf /var/lib/apt/lists/*
ENV TESSDATA_PREFIX=/usr/share/tesseract-ocr/5/tessdata PYTHONUNBUFFERED=1 MEDIA_ROOT=/data
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY manage.py ./
COPY rag ./rag
COPY server ./server
CMD ["sh", "-c", "python manage.py migrate && gunicorn server.wsgi -b 0.0.0.0:8000 --timeout 120"]
