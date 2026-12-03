import os
import datetime

from django.core.exceptions import ValidationError

TAMANO_MAXIMO_MB = 2

EXTENSIONES_VALIDAS = ['.jpg', '.jpeg', '.png', '.webp']

def validar_tamano_imagen(imagen):
    if imagen.size > TAMANO_MAXIMO_MB * 1024 * 1024:
        raise ValidationError(f'La imagen no puede superar los {TAMANO_MAXIMO_MB}MB')

def validar_extension_imagen(imagen):
    extension = os.path.splitext(imagen.name)[1].lower()
    if extension not in EXTENSIONES_VALIDAS:
        raise ValidationError(f'Formato no permitido ({extension}). Usa {', '.join(EXTENSIONES_VALIDAS)}')

def validar_anio_lanzamiento(anio):
    anio_actual = datetime.datetime.now().year

    if anio < 1971 or anio > anio_actual + 3:
        raise ValidationError(f'El año de lanzamiento debe ser entre 1971 y {anio_actual + 3}')

def validar_precio(precio):
    if precio < 0:
        raise ValidationError('El precio no puede ser negativo')

def validar_texto_sin_simbolos_raros(texto):
    if not any(caracter.isalnum() for caracter in texto):
        raise ValidationError('El texto debe contener al menos una letra o número')