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
        <>
            <h1 className='h3 mb-3'>Tipos de dispositivo</h1>
            {errores.error && <div className='alert alert-danger'>{[].concat(errores.error).join(' ')}</div>}

            <div className='row g-4'>
                <div className={estaLogueado ? 'col-lg-8' : 'col-12'}>
                    <div className='card shadow-sm table-responsive'>
                        <table className='table table-hover align-middle mb-0'>
                            <thead>
                                <tr><th>Nombre</th><th>Descripción</th><th>Plataformas</th>{estaLogueado && <th />}</tr>
                            </thead>
                            <tbody>
                                {tipos.map((t) => (
                                    <tr key={t.id}>
                                        <td>{t.nombre}</td>
                                        <td className='text-body-secondary'>{t.descripcion}</td>
                                        <td>{t.cantidad_plataformas}</td>
                                        {estaLogueado && (
                                            <td className='text-end text-nowrap'>
                                                <button onClick={() => editar(t)} className='btn btn-sm btn-outline-primary'>Editar</button>
                                                <button onClick={() => eliminar(t)} className='btn btn-sm btn-outline-danger ms-1'>Eliminar</button>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {estaLogueado && (
                    <div className='col-lg-4'>
                        <form onSubmit={guardar} className='card card-body shadow-sm'>
                            <h2 className='h5 mb-3'>{editando ? 'Editar tipo de dispositivo' : 'Nuevo tipo de dispositivo'}</h2>

                            <div className='mb-3'>
                                <label htmlFor='nombre' className='form-label'>Nombre</label>
                                <input id='nombre' name='nombre' className='form-control' value={datos.nombre} onChange={cambiar} />
                                <MensajeError mensaje={errores.nombre} />
                            </div>

                            <div className='mb-3'>
                                <label htmlFor='descripcion' className='form-label'>Descripción</label>
                                <textarea id='descripcion' name='descripcion' className='form-control' rows={3} value={datos.descripcion} onChange={cambiar} />
                                <MensajeError mensaje={errores.descripcion} />
                            </div>

                            <div className='d-flex gap-2'>
                                <button type='submit' className='btn btn-primary'>Guardar</button>
                                {editando && <button type='button' onClick={limpiar} className='btn btn-outline-secondary'>Cancelar</button>}
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </>
    );
}
