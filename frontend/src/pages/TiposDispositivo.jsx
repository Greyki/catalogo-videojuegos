import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import MensajeError from '../components/MensajeError';

const VACIO = { nombre: '', descripcion: '' };
const listar = () => api.get('/tipos-dispositivo/').then((r) => r.data);

export default function TiposDispositivo() {
    const { estaLogueado } = useAuth();
    const [tipos, setTipos] = useState([]);
    const [datos, setDatos] = useState(VACIO);
    const [editando, setEditando] = useState(null); // id del tipo en edición, o null si se crea uno nuevo
    const [errores, setErrores] = useState({});

    useEffect(() => { listar().then(setTipos); }, []);

    const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

    const limpiar = () => {
        setEditando(null);
        setDatos(VACIO);
        setErrores({});
    };

    const editar = (t) => {
        setEditando(t.id);
        setDatos({ nombre: t.nombre, descripcion: t.descripcion });
        setErrores({});
    };

    const guardar = async (e) => {
        e.preventDefault();
        setErrores({});
        try {
            if (editando) await api.put(`/tipos-dispositivo/${editando}/`, datos);
            else await api.post('/tipos-dispositivo/', datos);
            limpiar();
            setTipos(await listar());
        } catch (error) {
            if (error.response?.status === 400) setErrores(error.response.data);
        }
    };

    const eliminar = async (t) => {
        if (!confirm(`¿Eliminar "${t.nombre}"?`)) return;
        setErrores({});
        try {
            await api.delete(`/tipos-dispositivo/${t.id}/`);
            setTipos(await listar());
        } catch (error) {
            // 400 = tiene plataformas asociadas: { error: "..." }
            if (error.response?.status === 400) setErrores(error.response.data);
        }
    };

    return (
        <div>
            <h1>Tipos de dispositivo</h1>
            <MensajeError mensaje={errores.error} />

            <table>
                <thead>
                    <tr><th>Nombre</th><th>Descripción</th><th>Plataformas</th>{estaLogueado && <th />}</tr>
                </thead>
                <tbody>
                    {tipos.map((t) => (
                        <tr key={t.id}>
                            <td>{t.nombre}</td>
                            <td>{t.descripcion}</td>
                            <td>{t.cantidad_plataformas}</td>
                            {estaLogueado && (
                                <td>
                                    <button onClick={() => editar(t)}>Editar</button>
                                    <button onClick={() => eliminar(t)}>Eliminar</button>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>

            {estaLogueado && (
                <form onSubmit={guardar}>
                    <h2>{editando ? 'Editar tipo de dispositivo' : 'Nuevo tipo de dispositivo'}</h2>

                    <input name='nombre' placeholder='Nombre' value={datos.nombre} onChange={cambiar} />
                    <MensajeError mensaje={errores.nombre} />

                    <textarea name='descripcion' placeholder='Descripción' value={datos.descripcion} onChange={cambiar} />
                    <MensajeError mensaje={errores.descripcion} />

                    <button type='submit'>Guardar</button>
                    {editando && <button type='button' onClick={limpiar}>Cancelar</button>}
                </form>
            )}
        </div>
    );
}
