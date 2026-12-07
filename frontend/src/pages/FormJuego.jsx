import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from '../api/client';
import MensajeError from '../components/MensajeError';

const VACIO = {
    titulo: '',
    descripcion: '',
    genero: '',
    desarrollador: '',
    anio_lanzamiento: '',
    precio: '',
};

export default function FormJuego() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [datos, setDatos] = useState(VACIO);
    const [seleccionadas, setSeleccionadas] = useState([]);
    const [portada, setPortada] = useState(null);
    const [plataformas, setPlataformas] = useState([]);
    const [errores, setErrores] = useState({});

    useEffect(() => {
        api.get("/plataformas/").then((r) => setPlataformas(r.data));
        if (id) {
        api.get(`/videojuegos/${id}/`).then(({ data }) => {
            const { titulo, descripcion, genero, desarrollador, anio_lanzamiento, precio } = data;
            setDatos({ titulo, descripcion, genero, desarrollador, anio_lanzamiento, precio });
            setSeleccionadas(data.plataformas.map((p) => p.id));
        });
        }
    }, [id]);

    const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

    const marcarPlataforma = (pid) =>
        setSeleccionadas((actual) =>
        actual.includes(pid) ? actual.filter((x) => x !== pid) : [...actual, pid]
        );

    const enviar = async (e) => {
        e.preventDefault();
        setErrores({});

        // Un FormData no puede enviar una lista vacía: sin este chequeo, al editar se conservarían las plataformas anteriores
        if (seleccionadas.length === 0) {
            setErrores({ plataformas_ids: 'Selecciona al menos una plataforma' });
            return;
        }

        // FormData porque se envía un archivo (la portada)
        const formData = new FormData();
        Object.entries(datos).forEach(([campo, valor]) => formData.append(campo, valor));
        seleccionadas.forEach((pid) => formData.append("plataformas_ids", pid));
        if (portada) formData.append("portada", portada);

        try {
        if (id) {
            await api.patch(`/videojuegos/${id}/`, formData);   // PATCH: no obliga a reenviar la imagen
        } else {
            await api.post("/videojuegos/", formData);
        }
        navigate("/");
        } catch (error) {
        // Django devuelve { "campo": ["mensaje"] } -> se muestra bajo cada campo
        if (error.response?.status === 400) setErrores(error.response.data);
        }
    };

    return (
        <form onSubmit={enviar} className="card card-body shadow-sm mx-auto" style={{ maxWidth: 720 }}>
        <h1 className="h4 mb-3">{id ? "Editar videojuego" : "Nuevo videojuego"}</h1>

        <div className="mb-3">
            <label htmlFor="titulo" className="form-label">Título</label>
            <input id="titulo" name="titulo" className="form-control" value={datos.titulo} onChange={cambiar} />
            <MensajeError mensaje={errores.titulo} />
        </div>

        <div className="mb-3">
            <label htmlFor="descripcion" className="form-label">Descripción</label>
            <textarea id="descripcion" name="descripcion" className="form-control" rows={3} value={datos.descripcion} onChange={cambiar} />
            <MensajeError mensaje={errores.descripcion} />
        </div>

        <div className="row g-3 mb-3">
            <div className="col-md-6">
                <label htmlFor="genero" className="form-label">Género</label>
                <input id="genero" name="genero" className="form-control" value={datos.genero} onChange={cambiar} />
                <MensajeError mensaje={errores.genero} />
            </div>
            <div className="col-md-6">
                <label htmlFor="desarrollador" className="form-label">Desarrollador</label>
                <input id="desarrollador" name="desarrollador" className="form-control" value={datos.desarrollador} onChange={cambiar} />
                <MensajeError mensaje={errores.desarrollador} />
            </div>
            <div className="col-md-6">
                <label htmlFor="anio_lanzamiento" className="form-label">Año de lanzamiento</label>
                <input id="anio_lanzamiento" name="anio_lanzamiento" type="number" className="form-control" value={datos.anio_lanzamiento} onChange={cambiar} />
                <MensajeError mensaje={errores.anio_lanzamiento} />
            </div>
            <div className="col-md-6">
                <label htmlFor="precio" className="form-label">Precio (CLP)</label>
                <input id="precio" name="precio" type="number" className="form-control" value={datos.precio} onChange={cambiar} />
                <MensajeError mensaje={errores.precio} />
            </div>
        </div>

        <fieldset className="mb-3">
            <legend className="form-label fs-6">Plataformas</legend>
            <div className="row row-cols-1 row-cols-sm-2">
                {plataformas.map((p) => (
                <div key={p.id} className="col">
                    <div className="form-check">
                        <input id={`plataforma-${p.id}`} type="checkbox" className="form-check-input" checked={seleccionadas.includes(p.id)} onChange={() => marcarPlataforma(p.id)} />
                        <label htmlFor={`plataforma-${p.id}`} className="form-check-label">
                            {p.nombre} <small className="text-body-secondary">({p.tipo_dispositivo_nombre})</small>
                        </label>
                    </div>
                </div>
                ))}
            </div>
            <MensajeError mensaje={errores.plataformas_ids} />
        </fieldset>

        <div className="mb-3">
            <label htmlFor="portada" className="form-label">Portada (jpg, png o webp, máx. 2 MB)</label>
            <input id="portada" type="file" className="form-control" accept=".jpg,.jpeg,.png,.webp" onChange={(e) => setPortada(e.target.files[0])} />
            <MensajeError mensaje={errores.portada} />
        </div>

        <MensajeError mensaje={errores.non_field_errors} />
        <div className="d-flex gap-2 mt-2">
            <button type="submit" className="btn btn-primary">Guardar</button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Cancelar</button>
        </div>
        </form>
    );
}