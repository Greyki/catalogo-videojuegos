from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()
router.register('videojuegos', VideojuegoViewSet, basename='videojuego')

urlpatterns = [
    path('tipos-dispositivo/', TipoDispositivoList.as_view()),
    path('tipos-dispositivo/<int:pk>/', TipoDispositivoDetail.as_view()),
    path('plataformas/', PlataformaList.as_view()),
    path('plataformas/<int:pk>/', PlataformaDetail.as_view()),
    path('', include(router.urls)),
]