from django.db.models import ProtectedError
from rest_framework import filters, generics, mixins, status, viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response

# Imports explícitos: con "import *" el ValidationError de Django (que viene de validators.py)
# reemplazaba al de DRF y eliminar una plataforma con juegos daba error 500 en vez de 400
from .models import Plataforma, TipoDispositivo, Videojuego
from .serializers import PlataformaSerializer, TipoDispositivoSerializer, VideojuegoSerializer

# Create your views here.

class TipoDispositivoList(mixins.ListModelMixin, mixins.CreateModelMixin, generics.GenericAPIView):
    queryset = TipoDispositivo.objects.all()
    serializer_class = TipoDispositivoSerializer

    def get(self, request):
        return self.list(request)

    def post(self, request):
        return self.create(request)

class TipoDispositivoDetail(mixins.RetrieveModelMixin, mixins.UpdateModelMixin, mixins.DestroyModelMixin, generics.GenericAPIView):

    queryset = TipoDispositivo.objects.all()
    serializer_class = TipoDispositivoSerializer

    def get(self, request, pk):
        return self.retrieve(request, pk)

    def put(self, request, pk):
        return self.update(request, pk)

    def patch(self, request, pk):
        return self.partial_update(request, pk)

    def delete(self, request, pk):
        try:
            return self.destroy(request, pk)
        except ProtectedError:
            return Response({'error': 'No se puede eliminar: este tipo de dispositivo tiene plataformas asociadas'}, status=status.HTTP_400_BAD_REQUEST)
    

class PlataformaList(generics.ListCreateAPIView):
    serializer_class = PlataformaSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_queryset(self):
        queryset = Plataforma.objects.select_related('tipo_dispositivo')
        tipo = self.request.query_params.get('tipo_dispositivo')
        if tipo:
            queryset = queryset.filter(tipo_dispositivo__id=tipo)
        return queryset

class PlataformaDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Plataforma.objects.select_related('tipo_dispositivo')
    serializer_class = PlataformaSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def perform_destroy(self, instance):
        if instance.videojuegos.exists():
            raise ValidationError({'error': 'No se puede eliminar: hay videojuegos asociados a esta plataforma'})
        instance.delete()

class VideojuegoViewSet(viewsets.ModelViewSet):
    serializer_class = VideojuegoSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['titulo', 'genero', 'desarrollador']
    ordering_fields = ['titulo', 'anio_lanzamiento', 'precio']

    def get_queryset(self):
        queryset = Videojuego.objects.prefetch_related('plataformas__tipo_dispositivo')
        parametros = self.request.query_params

        if parametros.get('plataforma'):
            queryset = queryset.filter(plataformas__id=parametros['plataforma'])
        if parametros.get('tipo_dispositivo'):
            queryset = queryset.filter(plataformas__tipo_dispositivo=parametros['tipo_dispositivo'])
        if parametros.get('disponibilidad'):
            queryset = queryset.filter(disponibilidad=parametros['disponibilidad'])
        return queryset.distinct()