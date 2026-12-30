from django.db import models


class Job(models.Model):
    status = models.CharField(max_length=12, default="pendiente")
    error = models.TextField(blank=True)

    class Meta:
        abstract = True


class Upload(Job):
    name = models.CharField(max_length=200, unique=True)


class Question(Job):
    text = models.TextField()
    answer = models.TextField(blank=True)
    sources = models.JSONField(default=list)
