import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function DetalleJuego() {
    const { id } = useParams();
    const [juego, setJuego] = useState(null);
    const [error, setError] = useState('');
    const { estaLogueado } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/videojuegos/${id}/`)
            .then((r) => setJuego(r.data))
            .catch((e) => setError(e.response?.status === 404 ? 'Este videojuego no existe' : 'No se pudo cargar el videojuego'));
    }, [id]);

    const eliminar = async () => {
        if (!confirm(`¿Eliminar "${juego.titulo}"?`)) return;
        try {
            await api.delete(`/videojuegos/${id}/`);
            navigate("/");
        } catch {
            setError('No se pudo eliminar el videojuego');
        }
    };

    if (error) return <p className="error">{error} · <Link to="/">Volver al catálogo</Link></p>;
    if (!juego) return <p>Cargando…</p>;

    // Agrupar plataformas por tipo de dispositivo: { "Consola de sobremesa": [...], "PC": [...] }
    const porTipo = juego.plataformas.reduce((grupos, p) => {
        (grupos[p.tipo_dispositivo] ||= []).push(p.nombre);
        return grupos;
    }, {});

    return (
        <div className="detalle">
        {juego.portada && <img src={juego.portada} alt={juego.titulo} />}
        <h1>{juego.titulo}</h1>
        <p><strong>{juego.disponibilidad_texto}</strong></p>
        <p>{juego.descripcion}</p>
        <p>{juego.genero} · {juego.desarrollador} · {juego.anio_lanzamiento}</p>

        <h3>Disponible en</h3>
        <ul>
            {Object.entries(porTipo).map(([tipo, nombres]) => (
            <li key={tipo}><strong>{tipo}:</strong> {nombres.join(", ")}</li>
            ))}
        </ul>

        {estaLogueado && (
            <div>
            <Link to={`/juegos/${id}/editar`}>Editar</Link>
            <button onClick={eliminar}>Eliminar</button>
            </div>
        )}
        </div>
    );
}