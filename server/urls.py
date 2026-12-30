from django.urls import path

from .api import views

urlpatterns = [
    path("api/documentos", views.documentos),
    path("api/documentos/<int:pk>", views.documento),
    path("api/preguntas", views.preguntas),
    path("api/preguntas/<int:pk>", views.pregunta),
]
