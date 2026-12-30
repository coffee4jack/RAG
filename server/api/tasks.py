import time

from django.conf import settings
from procrastinate.contrib.django import app

from rag import db
from rag.ask import answer
from rag.ingest import ingest_file

from .models import Question, Upload


def run(model, pk, work):
    """Ejecuta el trabajo dejando registrado su estado."""
    item = model.objects.filter(pk=pk).first()
    if not item:
        return
    model.objects.filter(pk=pk).update(status="procesando", error="")
    try:
        with db.connect() as conn:
            conn.autocommit = True
            fields = work(conn, item)
    except Exception as exc:
        model.objects.filter(pk=pk).update(status="error", error=str(exc)[:500])
        raise
    model.objects.filter(pk=pk).update(status="lista", **fields)


@app.task(queue="indexado", retry=3)
def indexar(pk):
    def work(conn, upload):
        ingest_file(conn, settings.MEDIA_ROOT / upload.name)
        return {}

    run(Upload, pk, work)


@app.task(queue="preguntas", retry=3)
def responder(pk):
    def work(conn, question):
        text, _, cited = answer(conn, question.text)
        sources = [{"document": s["document"], "page": s["page"]} for s in cited]
        return {"answer": text, "sources": sources}

    run(Question, pk, work)


@app.periodic(cron="*/5 * * * *")
@app.task(queue="mantenimiento", queueing_lock="recuperar")
async def recuperar(timestamp):
    """Reencola trabajos cuyo worker dejo de dar señales."""
    for job in await app.job_manager.get_stalled_jobs(seconds_since_heartbeat=120):
        await app.job_manager.retry_job(job)
