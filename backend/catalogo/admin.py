from django.contrib import admin
from .models import *

# Register your models here.

class TipoDispositivoAdmin(admin.ModelAdmin):
    list_display = ["nombre", "descripcion"]


class PlataformaAdmin(admin.ModelAdmin):
    list_display = ["nombre", "fabricante", "tipo_dispositivo"]
    list_filter = ["tipo_dispositivo"]


class VideojuegoAdmin(admin.ModelAdmin):
    list_display = ["titulo", "genero", "anio_lanzamiento", "precio", "disponibilidad"]
    list_filter = ["disponibilidad", "plataformas"]
    search_fields = ["titulo"]
    filter_horizontal = ["plataformas"]


admin.site.register(TipoDispositivo, TipoDispositivoAdmin)
admin.site.register(Plataforma, PlataformaAdmin)
admin.site.register(Videojuego, VideojuegoAdmin)