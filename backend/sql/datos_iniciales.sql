SET NAMES utf8mb4;

-- =====================================================
-- 1. ELIMINAR DATOS ANTERIORES
-- =====================================================

DELETE FROM catalogo_videojuego_plataformas;
DELETE FROM catalogo_videojuego;
DELETE FROM catalogo_plataforma;
DELETE FROM catalogo_tipodispositivo;

-- =====================================================
-- 2. TIPOS DE DISPOSITIVO (5 REGISTROS)
-- =====================================================

INSERT INTO catalogo_tipodispositivo (id, nombre, descripcion) VALUES
(1, 'Consola de sobremesa', 'Dispositivo diseñado para ejecutar videojuegos conectado a una pantalla.'),
(2, 'PC', 'Computador de escritorio compatible con videojuegos.'),
(3, 'Portátil', 'Dispositivo portátil diseñado para ejecutar videojuegos.'),
(4, 'Móvil', 'Dispositivo móvil que permite ejecutar videojuegos mediante aplicaciones.'),
(5, 'Realidad Virtual', 'Dispositivo que permite experimentar videojuegos en entornos virtuales inmersivos.');

-- =====================================================
-- 3. PLATAFORMAS (15 REGISTROS)
-- =====================================================

INSERT INTO catalogo_plataforma (id, nombre, fabricante, logo, tipo_dispositivo_id) VALUES
(1, 'PlayStation 5', 'Sony', NULL, 1),
(2, 'Xbox Series X|S', 'Microsoft', NULL, 1),
(3, 'Nintendo Switch', 'Nintendo', NULL, 1),
(4, 'Nintendo Switch 2', 'Nintendo', NULL, 1),
(5, 'Windows', 'Microsoft', NULL, 2),
(6, 'macOS', 'Apple', NULL, 2),
(7, 'Linux', 'Comunidad Linux', NULL, 2),
(8, 'Steam Deck', 'Valve', NULL, 3),
(9, 'ROG Ally', 'ASUS', NULL, 3),
(10, 'Nintendo Switch Lite', 'Nintendo', NULL, 1),
(11, 'Android', 'Google', NULL, 4),
(12, 'iOS', 'Apple', NULL, 4),
(13, 'Meta Quest', 'Meta', NULL, 5),
(14, 'PlayStation VR2', 'Sony', NULL, 5),
(15, 'Valve Index', 'Valve', NULL, 5);

-- =====================================================
-- 4. VIDEOJUEGOS (30 REGISTROS)
-- =====================================================

INSERT INTO catalogo_videojuego (
    id,
    titulo,
    descripcion,
    genero,
    desarrollador,
    anio_lanzamiento,
    precio,
    disponibilidad,
    portada
) VALUES

-- EXCLUSIVOS DE UN FABRICANTE (10)

(1, 'The Legend of Zelda: Tears of the Kingdom',
 'Link explora Hyrule y sus islas flotantes para salvar el reino.',
 'Aventura', 'Nintendo EPD', 2023, 59990, 'EXCL_TOTAL', NULL),

(2, 'The Legend of Zelda: Echoes of Wisdom',
 'Zelda utiliza poderes especiales para resolver misterios y salvar Hyrule.',
 'Aventura', 'Grezzo', 2024, 54990, 'EXCL_TOTAL', NULL),

(3, 'Super Mario Odyssey',
 'Mario recorre diferentes reinos para rescatar a la princesa Peach.',
 'Plataformas', 'Nintendo EPD', 2017, 49990, 'EXCL_TOTAL', NULL),

(4, 'Super Mario Bros. Wonder',
 'Mario y sus amigos viven aventuras en un mundo lleno de sorpresas.',
 'Plataformas', 'Nintendo EPD', 2023, 54990, 'EXCL_TOTAL', NULL),

(5, 'Mario Kart 8 Deluxe',
 'Compite en emocionantes carreras con personajes del universo Nintendo.',
 'Carreras', 'Nintendo EPD', 2017, 49990, 'EXCL_TOTAL', NULL),

(6, 'Animal Crossing: New Horizons',
 'Construye y personaliza una isla mientras convives con sus habitantes.',
 'Simulación', 'Nintendo EPD', 2020, 49990, 'EXCL_TOTAL', NULL),

(7, 'Splatoon 3',
 'Participa en combates multijugador utilizando armas de tinta.',
 'Acción', 'Nintendo EPD', 2022, 49990, 'EXCL_TOTAL', NULL),

(8, 'Astro Bot',
 'Acompaña a Astro en una aventura de plataformas por diferentes mundos.',
 'Plataformas', 'Team Asobi', 2024, 59990, 'EXCL_TOTAL', NULL),

(9, 'Demon''s Souls',
 'Explora un reino oscuro enfrentando peligrosos enemigos y jefes.',
 'Rol de acción', 'Bluepoint Games', 2020, 59990, 'EXCL_TOTAL', NULL),

(10, 'Gran Turismo 7',
 'Conduce vehículos reales en circuitos y competiciones automovilísticas.',
 'Carreras', 'Polyphony Digital', 2022, 49990, 'EXCL_TOTAL', NULL),

-- EXCLUSIVOS DE CONSOLA CON VERSIÓN PARA PC (8)

(11, 'God of War Ragnarök',
 'Kratos y Atreus enfrentan los acontecimientos del Ragnarök.',
 'Acción y aventura', 'Santa Monica Studio', 2022, 49990, 'EXCL_CONSOLA', NULL),

(12, 'Horizon Forbidden West',
 'Aloy explora territorios peligrosos para descubrir una nueva amenaza.',
 'Acción y aventura', 'Guerrilla Games', 2022, 49990, 'EXCL_CONSOLA', NULL),

(13, 'Ghost of Tsushima',
 'Un samurái lucha por proteger su hogar durante la invasión mongola.',
 'Acción y aventura', 'Sucker Punch Productions', 2020, 39990, 'EXCL_CONSOLA', NULL),

(14, 'The Last of Us Part I',
 'Joel y Ellie sobreviven en un mundo devastado por una infección.',
 'Supervivencia', 'Naughty Dog', 2022, 39990, 'EXCL_CONSOLA', NULL),

(15, 'Uncharted: Legacy of Thieves Collection',
 'Nathan Drake y Chloe Frazer protagonizan aventuras llenas de acción.',
 'Aventura', 'Naughty Dog', 2022, 29990, 'EXCL_CONSOLA', NULL),

(16, 'Marvel''s Spider-Man Remastered',
 'Peter Parker protege Nueva York enfrentando a peligrosos villanos.',
 'Acción y aventura', 'Insomniac Games', 2020, 39990, 'EXCL_CONSOLA', NULL),

(17, 'Gears 5',
 'Lucha contra una amenaza alienígena en una intensa campaña de acción.',
 'Disparos', 'The Coalition', 2019, 29990, 'EXCL_CONSOLA', NULL),

(18, 'Halo Infinite',
 'Master Chief combate a las fuerzas enemigas en una campaña futurista.',
 'Disparos', '343 Industries', 2021, 39990, 'EXCL_CONSOLA', NULL),

-- MULTIPLATAFORMA (12)

(19, 'Forza Horizon 5',
 'Participa en carreras y explora un enorme mundo abierto en México.',
 'Carreras', 'Playground Games', 2021, 39990, 'MULTI', NULL),

(20, 'Sea of Thieves',
 'Explora los océanos y vive aventuras como pirata junto a otros jugadores.',
 'Aventura', 'Rare', 2018, 29990, 'MULTI', NULL),

(21, 'Minecraft',
 'Construye estructuras y explora mundos generados mediante bloques.',
 'Sandbox', 'Mojang Studios', 2011, 24990, 'MULTI', NULL),

(22, 'Fortnite',
 'Compite en partidas multijugador donde el último jugador sobrevive.',
 'Battle Royale', 'Epic Games', 2017, 0, 'MULTI', NULL),

(23, 'Cyberpunk 2077',
 'Explora Night City en una aventura futurista de mundo abierto.',
 'Rol de acción', 'CD Projekt Red', 2020, 39990, 'MULTI', NULL),

(24, 'Baldur''s Gate 3',
 'Forma un grupo de aventureros y descubre una historia de fantasía.',
 'Rol', 'Larian Studios', 2023, 44990, 'MULTI', NULL),

(25, 'Elden Ring',
 'Explora las Tierras Intermedias y enfréntate a poderosos enemigos.',
 'Rol de acción', 'FromSoftware', 2022, 44990, 'MULTI', NULL),

(26, 'Stardew Valley',
 'Administra una granja y desarrolla relaciones con los habitantes del pueblo.',
 'Simulación', 'ConcernedApe', 2016, 8990, 'MULTI', NULL),

(27, 'Terraria',
 'Explora mundos bidimensionales, construye y combate criaturas.',
 'Sandbox', 'Re-Logic', 2011, 6990, 'MULTI', NULL),

(28, 'Roblox',
 'Crea experiencias interactivas y participa en juegos desarrollados por usuarios.',
 'Plataformas', 'Roblox Corporation', 2006, 0, 'MULTI', NULL),

(29, 'Among Us',
 'Descubre al impostor mientras completas tareas en una nave espacial.',
 'Multijugador', 'Innersloth', 2018, 3990, 'MULTI', NULL),

(30, 'No Man''s Sky',
 'Explora un universo procedural con planetas y criaturas diferentes.',
 'Aventura y exploración', 'Hello Games', 2016, 29990, 'MULTI', NULL);

-- =====================================================
-- 5. RELACIÓN VIDEOJUEGOS Y PLATAFORMAS
-- =====================================================

INSERT INTO catalogo_videojuego_plataformas (videojuego_id, plataforma_id) VALUES

-- EXCL_TOTAL: NINTENDO

(1, 3),
(1, 4),

(2, 3),
(2, 4),

(3, 3),
(3, 10),

(4, 3),
(4, 4),

(5, 3),
(5, 10),

(6, 3),
(6, 10),

(7, 3),
(7, 4),

-- EXCL_TOTAL: SONY

(8, 1),
(9, 1),
(10, 1),

-- EXCL_CONSOLA: SONY + WINDOWS

(11, 1),
(11, 5),

(12, 1),
(12, 5),

(13, 1),
(13, 5),

(14, 1),
(14, 5),

(15, 1),
(15, 5),

(16, 1),
(16, 5),

-- EXCL_CONSOLA: MICROSOFT + WINDOWS

(17, 2),
(17, 5),

(18, 2),
(18, 5),

-- MULTI: FORZA HORIZON 5
-- Xbox Series X|S + Windows + PlayStation 5

(19, 1),
(19, 2),
(19, 5),

-- MULTI: SEA OF THIEVES
-- Xbox Series X|S + Windows + PlayStation 5

(20, 1),
(20, 2),
(20, 5),

-- MULTI: MINECRAFT

(21, 3),
(21, 5),
(21, 11),
(21, 12),

-- MULTI: FORTNITE

(22, 1),
(22, 2),
(22, 3),
(22, 5),

-- MULTI: CYBERPUNK 2077

(23, 1),
(23, 2),
(23, 5),
(23, 8),
(23, 9),

-- MULTI: BALDUR'S GATE 3

(24, 1),
(24, 2),
(24, 5),
(24, 8),

-- MULTI: ELDEN RING

(25, 1),
(25, 2),
(25, 5),
(25, 8),

-- MULTI: STARDEW VALLEY

(26, 3),
(26, 5),
(26, 6),
(26, 7),
(26, 11),
(26, 12),

-- MULTI: TERRARIA

(27, 3),
(27, 5),
(27, 6),
(27, 7),
(27, 11),
(27, 12),

-- MULTI: ROBLOX

(28, 5),
(28, 11),
(28, 12),

-- MULTI: AMONG US

(29, 1),
(29, 2),
(29, 3),
(29, 5),
(29, 11),
(29, 12),

-- MULTI: NO MAN'S SKY

(30, 1),
(30, 2),
(30, 3),
(30, 5),
(30, 8),
(30, 9);

-- =====================================================
-- 6. RESUMEN DE DISPONIBILIDAD
-- =====================================================
-- EXCL_TOTAL:    10 videojuegos
-- EXCL_CONSOLA:   8 videojuegos
-- MULTI:         12 videojuegos
--
-- FORZA HORIZON 5:
-- PlayStation 5, Xbox Series X|S, Windows.
-- Disponibilidad: MULTI.
--
-- SEA OF THIEVES:
-- PlayStation 5, Xbox Series X|S, Windows.
-- Disponibilidad: MULTI.
-- =====================================================