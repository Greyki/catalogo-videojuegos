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
        <form onSubmit={enviar}>
        <h2>{id ? "Editar videojuego" : "Nuevo videojuego"}</h2>

        <input name="titulo" placeholder="Título" value={datos.titulo} onChange={cambiar} />
        <MensajeError mensaje={errores.titulo} />

        <textarea name="descripcion" placeholder="Descripción" value={datos.descripcion} onChange={cambiar} />

        <input name="genero" placeholder="Género" value={datos.genero} onChange={cambiar} />
        <MensajeError mensaje={errores.genero} />

        <input name="desarrollador" placeholder="Desarrollador" value={datos.desarrollador} onChange={cambiar} />
        <MensajeError mensaje={errores.desarrollador} />

        <input name="anio_lanzamiento" type="number" placeholder="Año" value={datos.anio_lanzamiento} onChange={cambiar} />
        <MensajeError mensaje={errores.anio_lanzamiento} />

        <input name="precio" type="number" placeholder="Precio (CLP)" value={datos.precio} onChange={cambiar} />
        <MensajeError mensaje={errores.precio} />

        <fieldset>
            <legend>Plataformas</legend>
            {plataformas.map((p) => (
            <label key={p.id}>
                <input type="checkbox" checked={seleccionadas.includes(p.id)} onChange={() => marcarPlataforma(p.id)} />
                {p.nombre} <small>({p.tipo_dispositivo_nombre})</small>
            </label>
            ))}
        </fieldset>
        <MensajeError mensaje={errores.plataformas_ids} />

        <label>
            Portada (jpg, png o webp, máx. 2 MB)
            <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={(e) => setPortada(e.target.files[0])} />
        </label>
        <MensajeError mensaje={errores.portada} />

        <MensajeError mensaje={errores.non_field_errors} />
        <button type="submit">Guardar</button>
        </form>
    );
}