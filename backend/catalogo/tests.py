from django.test import SimpleTestCase

from .models import Plataforma, TipoDispositivo, Videojuego
from .serializers import calcular_disponibilidad

PC = TipoDispositivo(nombre='PC')
CONSOLA = TipoDispositivo(nombre='Consola de sobremesa')
D = Videojuego.Disponibilidad


def plataforma(fabricante, tipo=CONSOLA):
    # Sin guardar en la BD: calcular_disponibilidad solo lee fabricante y tipo
    return Plataforma(nombre=fabricante, fabricante=fabricante, tipo_dispositivo=tipo)


class CalcularDisponibilidadTests(SimpleTestCase):
    def test_un_solo_fabricante_es_exclusivo_total(self):
        self.assertEqual(calcular_disponibilidad([plataforma('Nintendo'), plataforma('Nintendo')]), D.EXCLUSIVO_TOTAL)

    def test_pc_mas_consolas_de_un_fabricante_es_exclusivo_de_consola(self):
        self.assertEqual(calcular_disponibilidad([plataforma('Valve', PC), plataforma('Sony')]), D.EXCLUSIVO_CONSOLA)

    def test_varios_fabricantes_de_consola_es_multiplataforma(self):
        self.assertEqual(calcular_disponibilidad([plataforma('Sony'), plataforma('Microsoft')]), D.MULTIPLATAFORMA)

    def test_pc_mas_varios_fabricantes_es_multiplataforma(self):
        self.assertEqual(calcular_disponibilidad([plataforma('Valve', PC), plataforma('Sony'), plataforma('Nintendo')]), D.MULTIPLATAFORMA)
