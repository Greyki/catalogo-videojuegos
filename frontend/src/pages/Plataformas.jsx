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
        <div>
            <h1>Plataformas</h1>
            <MensajeError mensaje={errores.error} />

            <table>
                <thead>
                    <tr><th /><th>Nombre</th><th>Fabricante</th><th>Tipo de dispositivo</th>{estaLogueado && <th />}</tr>
                </thead>
                <tbody>
                    {plataformas.map((p) => (
                        <tr key={p.id}>
                            <td>{p.logo && <img src={p.logo} alt={p.nombre} className='logo' />}</td>
                            <td>{p.nombre}</td>
                            <td>{p.fabricante}</td>
                            <td>{p.tipo_dispositivo_nombre}</td>
                            {estaLogueado && (
                                <td>
                                    <button onClick={() => editar(p)}>Editar</button>
                                    <button onClick={() => eliminar(p)}>Eliminar</button>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>

            {estaLogueado && (
                <form onSubmit={guardar}>
                    <h2>{editando ? 'Editar plataforma' : 'Nueva plataforma'}</h2>

                    <input name='nombre' placeholder='Nombre' value={datos.nombre} onChange={cambiar} />
                    <MensajeError mensaje={errores.nombre} />

                    <input name='fabricante' placeholder='Fabricante' value={datos.fabricante} onChange={cambiar} />
                    <MensajeError mensaje={errores.fabricante} />

                    <select name='tipo_dispositivo' value={datos.tipo_dispositivo} onChange={cambiar}>
                        <option value=''>Selecciona un tipo de dispositivo</option>
                        {tipos.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}
                    </select>
                    <MensajeError mensaje={errores.tipo_dispositivo} />

                    <label>
                        Logo (jpg, png o webp, máx. 2 MB)
                        <input type='file' accept='.jpg,.jpeg,.png,.webp' onChange={(e) => setLogo(e.target.files[0])} />
                    </label>
                    <MensajeError mensaje={errores.logo} />

                    <button type='submit'>Guardar</button>
                    {editando && <button type='button' onClick={(e) => { e.target.form.reset(); limpiar(); }}>Cancelar</button>}
                </form>
            )}
        </div>
    );
}
