import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import EtiquetaDisponibilidad from "../components/EtiquetaDisponibilidad";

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

    if (error) return <div className="alert alert-danger">{error} · <Link to="/" className="alert-link">Volver al catálogo</Link></div>;
    if (!juego) return <p className="text-body-secondary">Cargando…</p>;

    // Agrupar plataformas por tipo de dispositivo: { "Consola de sobremesa": [...], "PC": [...] }
    const porTipo = juego.plataformas.reduce((grupos, p) => {
        (grupos[p.tipo_dispositivo] ||= []).push(p.nombre);
        return grupos;
    }, {});

    return (
        <div className="row g-4">
            <div className="col-md-4">
                {juego.portada
                    ? <img src={juego.portada} alt={juego.titulo} className="img-fluid rounded portada w-100" />
                    : <div className="portada rounded bg-secondary-subtle text-secondary d-flex align-items-center justify-content-center">Sin portada</div>}
            </div>

            <div className="col-md-8">
                <Link to="/" className="small">← Volver al catálogo</Link>
                <h1 className="h2 mt-2">{juego.titulo}</h1>
                <p className="text-body-secondary">{juego.genero} · {juego.desarrollador} · {juego.anio_lanzamiento}</p>
                <div className="mb-3"><EtiquetaDisponibilidad juego={juego} /></div>
                {juego.descripcion && <p>{juego.descripcion}</p>}

                <h2 className="h5 mt-4">Disponible en</h2>
                <ul className="list-group mb-4">
                    {Object.entries(porTipo).map(([tipo, nombres]) => (
                        <li key={tipo} className="list-group-item"><strong>{tipo}:</strong> {nombres.join(", ")}</li>
                    ))}
                </ul>

                {estaLogueado && (
                    <div className="d-flex gap-2">
                        <Link to={`/juegos/${id}/editar`} className="btn btn-primary">Editar</Link>
                        <button onClick={eliminar} className="btn btn-outline-danger">Eliminar</button>
                    </div>
                )}
            </div>
        </div>
    );
}