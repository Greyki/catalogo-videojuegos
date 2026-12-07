import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import MensajeError from '../components/MensajeError';

const VACIO = { nombre: '', fabricante: '', tipo_dispositivo: '' };
const listar = () => api.get('/plataformas/').then((r) => r.data);

export default function Plataformas() {
    const { estaLogueado } = useAuth();
    const [plataformas, setPlataformas] = useState([]);
    const [tipos, setTipos] = useState([]);
    const [datos, setDatos] = useState(VACIO);
    const [logo, setLogo] = useState(null);
    const [editando, setEditando] = useState(null); // id de la plataforma en edición, o null si se crea una nueva
    const [errores, setErrores] = useState({});

    useEffect(() => {
        listar().then(setPlataformas);
        api.get('/tipos-dispositivo/').then((r) => setTipos(r.data));
    }, []);

    const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

    const limpiar = () => {
        setEditando(null);
        setDatos(VACIO);
        setLogo(null);
        setErrores({});
    };

    const editar = (p) => {
        setEditando(p.id);
        setDatos({ nombre: p.nombre, fabricante: p.fabricante, tipo_dispositivo: p.tipo_dispositivo });
        setLogo(null);
        setErrores({});
    };

    const guardar = async (e) => {
        e.preventDefault();
        const form = e.target;
        setErrores({});

        // FormData porque se puede enviar un archivo (el logo)
        const formData = new FormData();
        Object.entries(datos).forEach(([campo, valor]) => formData.append(campo, valor));
        if (logo) formData.append('logo', logo);

        try {
            if (editando) await api.patch(`/plataformas/${editando}/`, formData); // PATCH: no obliga a reenviar el logo
            else await api.post('/plataformas/', formData);
            form.reset(); // limpia el input de archivo
            limpiar();
            setPlataformas(await listar());
        } catch (error) {
            if (error.response?.status === 400) setErrores(error.response.data);
        }
    };

    const eliminar = async (p) => {
        if (!confirm(`¿Eliminar "${p.nombre}"?`)) return;
        setErrores({});
        try {
            await api.delete(`/plataformas/${p.id}/`);
            setPlataformas(await listar());
        } catch (error) {
            // 400 = tiene videojuegos asociados: { error: ["..."] }
            if (error.response?.status === 400) setErrores(error.response.data);
        }
    };

    return (
        <>
            <h1 className='h3 mb-3'>Plataformas</h1>
            {errores.error && <div className='alert alert-danger'>{[].concat(errores.error).join(' ')}</div>}

            <div className='row g-4'>
                <div className={estaLogueado ? 'col-lg-8' : 'col-12'}>
                    <div className='card shadow-sm table-responsive'>
                        <table className='table table-hover align-middle mb-0'>
                            <thead>
                                <tr><th style={{ width: 120 }}><span className='visually-hidden'>Logo</span></th><th>Nombre</th><th>Fabricante</th><th>Tipo de dispositivo</th>{estaLogueado && <th />}</tr>
                            </thead>
                            <tbody>
                                {plataformas.map((p) => (
                                    <tr key={p.id}>
                                        <td>{p.logo && <img src={p.logo} alt={p.nombre} className='logo' />}</td>
                                        <td>{p.nombre}</td>
                                        <td>{p.fabricante}</td>
                                        <td className='text-body-secondary'>{p.tipo_dispositivo_nombre}</td>
                                        {estaLogueado && (
                                            <td className='text-end text-nowrap'>
                                                <button onClick={() => editar(p)} className='btn btn-sm btn-outline-primary'>Editar</button>
                                                <button onClick={() => eliminar(p)} className='btn btn-sm btn-outline-danger ms-1'>Eliminar</button>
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
                            <h2 className='h5 mb-3'>{editando ? 'Editar plataforma' : 'Nueva plataforma'}</h2>

                            <div className='mb-3'>
                                <label htmlFor='nombre' className='form-label'>Nombre</label>
                                <input id='nombre' name='nombre' className='form-control' value={datos.nombre} onChange={cambiar} />
                                <MensajeError mensaje={errores.nombre} />
                            </div>

                            <div className='mb-3'>
                                <label htmlFor='fabricante' className='form-label'>Fabricante</label>
                                <input id='fabricante' name='fabricante' className='form-control' value={datos.fabricante} onChange={cambiar} />
                                <MensajeError mensaje={errores.fabricante} />
                            </div>

                            <div className='mb-3'>
                                <label htmlFor='tipo_dispositivo' className='form-label'>Tipo de dispositivo</label>
                                <select id='tipo_dispositivo' name='tipo_dispositivo' className='form-select' value={datos.tipo_dispositivo} onChange={cambiar}>
                                    <option value=''>Selecciona un tipo</option>
                                    {tipos.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
                                </select>
                                <MensajeError mensaje={errores.tipo_dispositivo} />
                            </div>

                            <div className='mb-3'>
                                <label htmlFor='logo' className='form-label'>Logo (jpg, png o webp, máx. 2 MB)</label>
                                <input id='logo' type='file' className='form-control' accept='.jpg,.jpeg,.png,.webp' onChange={(e) => setLogo(e.target.files[0])} />
                                <MensajeError mensaje={errores.logo} />
                            </div>

                            <div className='d-flex gap-2'>
                                <button type='submit' className='btn btn-primary'>Guardar</button>
                                {editando && <button type='button' onClick={(e) => { e.target.form.reset(); limpiar(); }} className='btn btn-outline-secondary'>Cancelar</button>}
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </>
    );
}
