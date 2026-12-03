from rest_framework import serializers
from .models import *

NOMBRE_TIPO_PC = "PC"

class TipoDispositivoSerializer(serializers.ModelSerializer):
    # Calcula cuántas plataforma tiene un dispositivo
    cantidad_plataformas = serializers.IntegerField(source='plataformas.count', read_only=True)
    
    class Meta:
        model = TipoDispositivo
        fields = ['id', 'nombre', 'descripcion', 'cantidad_plataformas']

class PlataformaSerializer(serializers.ModelSerializer):
    tipo_dispositivo_nombre = serializers.CharField(source='tipo_dispositivo.nombre', read_only=True)

    class Meta:
        model = Plataforma
        fields = ['id', 'nombre', 'fabricante', 'tipo_dispositivo', 'tipo_dispositivo_nombre', 'logo']

class PlataformaResumenSerializer(serializers.ModelSerializer):
    tipo_dispositivo = serializers.CharField(source='tipo_dispositivo.nombre', read_only=True)

    class Meta:
        model = Plataforma
        fields = ['id', 'nombre', 'fabricante', 'tipo_dispositivo']

def calcular_disponibilidad(plataformas):
    plataformas_pc = [p for p in plataformas if p.tipo_dispositivo.nombre == NOMBRE_TIPO_PC]
    otras = [p for p in plataformas if p.tipo_dispositivo.nombre != NOMBRE_TIPO_PC]
    fabricantes_otras = {p.fabricante for p in otras}
    fabricantes_todas = {p.fabricante for p in plataformas}

    if plataformas_pc and len(fabricantes_otras) == 1:
        return Videojuego.Disponibilidad.EXCLUSIVO_CONSOLA
    if len(fabricantes_todas) == 1:
        return Videojuego.Disponibilidad.EXCLUSIVO_TOTAL
    return Videojuego.Disponibilidad.MULTIPLATAFORMA

class VideojuegoSerializer(serializers.ModelSerializer):
    plataformas = PlataformaResumenSerializer(many=True, read_only=True)
    plataformas_ids = serializers.PrimaryKeyRelatedField(
        many=True,
        write_only=True,
        source='plataformas',
        queryset=Plataforma.objects.all(),
    )
    disponibilidad_texto = serializers.CharField(source='get_disponibilidad_display', read_only=True)

    class Meta:
        model = Videojuego
        fields = ['id', 'titulo', 'descripcion', 'genero', 'desarrollador', 'anio_lanzamiento',
                  'precio', 'disponibilidad', 'disponibilidad_texto', 'plataformas', 'plataformas_ids', 'portada']

    def validate_titulo(self, valor):
        valor = valor.strip()
        repetidos = Videojuego.objects.filter(titulo__iexact=valor)
        if self.instance:
            repetidos = repetidos.exclude(pk=self.instance.pk)
        if repetidos.exists():
            raise serializers.ValidationError('Ya existe un videojuego con este título')
        return valor

    def validate(self, datos):
        if 'plataformas' in datos:
            plataformas = datos['plataformas']
        elif self.instance:
            plataformas = list(self.instance.plataformas.all())
        else:
            plataformas = []

        disponibilidad = datos.get('disponibilidad', getattr(self.instance, 'disponibilidad', None))

        if not plataformas:
            raise serializers.ValidationError({'plataformas_ids': 'Selecciona al menos una plataforma'})

        esperada = calcular_disponibilidad(plataformas)
        if disponibilidad != esperada:
            texto = Videojuego.Disponibilidad(esperada).label
            raise serializers.ValidationError({'disponibilidad': f'Según las plataformas elegidas, este juego es "{texto}"'})
        return datos