from pathlib import Path

from django.conf import settings
from django.db import transaction
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response

from rag import db

from .models import Question, Upload
from .tasks import indexar, responder

EXTENSIONS = {".pdf", ".png", ".jpg", ".jpeg"}
MAX_BYTES = 50 * 1024 * 1024


def upload_data(u):
    return {"id": u.id, "name": u.name, "status": u.status, "error": u.error}


@api_view(["GET", "POST"])
def documentos(request):
    if request.method == "GET":
        return Response([upload_data(u) for u in Upload.objects.order_by("name")])

    file = request.FILES.get("archivo")
    name = Path(file.name).name if file else ""
    if not file or Path(name).suffix.lower() not in EXTENSIONS or len(name) > 200:
        return Response({"error": "Solo PDF, PNG o JPG."}, status=400)
    if file.size > MAX_BYTES:
        return Response({"error": "El archivo supera los 50 MB."}, status=400)

    settings.MEDIA_ROOT.mkdir(parents=True, exist_ok=True)
    with open(settings.MEDIA_ROOT / name, "wb") as out:
        for chunk in file.chunks():
            out.write(chunk)
    with transaction.atomic():
        upload, _ = Upload.objects.update_or_create(
            name=name, defaults={"status": "pendiente", "error": ""}
        )
        indexar.defer(pk=upload.pk)
    return Response(upload_data(upload), status=202)


@api_view(["GET", "DELETE"])
def documento(request, pk):
    upload = get_object_or_404(Upload, pk=pk)
    if request.method == "GET":
        return Response(upload_data(upload))
    if upload.status == "procesando":
        return Response({"error": "Espera a que termine de indexarse."}, status=409)
    with db.connect() as conn:
        conn.execute("DELETE FROM documents WHERE name = %s", (upload.name,))
    (settings.MEDIA_ROOT / upload.name).unlink(missing_ok=True)
    upload.delete()
    return Response(status=204)


def question_data(q):
    return {"id": q.id, "status": q.status, "answer": q.answer,
            "sources": q.sources, "error": q.error}


@api_view(["POST"])
def preguntas(request):
    text = str(request.data.get("pregunta", "")).strip()
    if not text or len(text) > 2000:
        return Response({"error": "Escribe una pregunta de hasta 2000 caracteres."}, status=400)
    with transaction.atomic():
        question = Question.objects.create(text=text)
        responder.defer(pk=question.pk)
    return Response(question_data(question), status=202)


@api_view(["GET"])
def pregunta(request, pk):
    return Response(question_data(get_object_or_404(Question, pk=pk)))
