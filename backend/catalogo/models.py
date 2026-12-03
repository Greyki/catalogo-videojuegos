from django.db import models
from .validators import *

# Create your models here.

class TipoDispositivo(models.Model):
    nombre = models.CharField(
    max_length=50,
    unique=True,
    validators=[validar_texto_sin_simbolos_raros],
    error_messages={'unique': 'Ya existe un dispositivo con este nombre'},
    verbose_name='Nombre del dispositivo'
    )
    descripcion = models.TextField(blank=True)

    class Meta:
        verbose_name = 'Dispositivo'
        verbose_name_plural = 'Dispositivos'
        ordering = ['nombre']

    def __str__(self):
        return self.nombre


class Plataforma(models.Model):
    nombre = models.CharField(
        max_length=50,
        unique=True,
        validators=[validar_texto_sin_simbolos_raros],
        error_messages={'unique': 'Ya existe una plataforma con este nombre'},
    )
    fabricante = models.CharField(max_length=50, validators=[validar_texto_sin_simbolos_raros])
    tipo_dispositivo = models.ForeignKey(TipoDispositivo, on_delete=models.PROTECT, related_name='plataformas')
    logo = models.ImageField(upload_to='plataformas/', blank=True, null=True, validators=[validar_tamano_imagen, validar_extension_imagen])

    class Meta:
        verbose_name = 'Plataforma'
        verbose_name_plural = 'Plataformas'
        ordering = ['nombre']

    def __str__(self):
        return f'{self.nombre} ({self.fabricante})'

class Videojuego(models.Model):
    
    class Disponibilidad(models.TextChoices):
        MULTIPLATAFORMA = 'MULTI', 'Multiplataforma'
        EXCLUSIVO_CONSOLA = 'EXCL_CONSOLA', 'Exclusivo de consola'
        EXCLUSIVO_TOTAL = 'EXCL_TOTAL', 'Exclusivo total'

    titulo = models.CharField(
        max_length=100,
        unique=True,
        validators=[validar_texto_sin_simbolos_raros],
        error_messages={'unique': 'Ya existe un videojuego con este título'}
    )
    descripcion = models.TextField(blank=True)
    genero = models.CharField(max_length=50)
    desarrollador = models.CharField(max_length=80)
    anio_lanzamiento = models.IntegerField(validators=[validar_anio_lanzamiento])
    precio = models.DecimalField(max_digits=8, decimal_places=0, validators=[validar_precio])
    disponibilidad = models.CharField(max_length=20, choices=Disponibilidad.choices)
    plataformas = models.ManyToManyField(Plataforma, related_name='videojuegos')
    portada = models.ImageField(
        upload_to='portadas/',
        blank=True,
        null=True,
        validators=[validar_tamano_imagen, validar_extension_imagen],
    )

    class Meta:
        verbose_name = 'Videojuego'
        verbose_name_plural = 'Videojuegos'
        ordering = ['titulo']

    def __str__(self):
        return f'{self.titulo}'