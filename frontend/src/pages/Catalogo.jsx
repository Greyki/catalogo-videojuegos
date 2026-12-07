import { useEffect, useState } from 'react';
import api from '../api/client';
import TarjetaJuego from '../components/TarjetaJuego';

export default function Catalogo() {
    const [juegos, setJuegos] = useState([]);
    const [tiposDispositivo, setTiposDispositivo] = useState([]);
    const [plataforma, setPlataforma] = useState([]);
    const [filtros, setFiltros] = useState({ search: '', tipo_dispositivo: '', plataforma: '', disponibilidad: ''});
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        api.get('/tipos-dispositivo/').then((r) => setTiposDispositivo(r.data));
        api.get('/plataformas/').then((r) => setPlataforma(r.data));
    }, [])

    useEffect(() => {
        const params = Object.fromEntries(Object.entries(filtros).filter(([, v]) => v !== ''));
        api.get('/videojuegos/', { params })
            .then((r) => { setJuegos(r.data); setError(''); })
            .catch(() => setError('No se pudo conectar con el servidor'))
            .finally(() => setCargando(false));
    }, [filtros]);

    const cambiar = (e) => {
        setCargando(true);
        setFiltros({ ...filtros, [e.target.name]: e.target.value });
    };

    const plataformasVisibles = filtros.tipo_dispositivo
        ? plataforma.filter((p) => String(p.tipo_dispositivo) === filtros.tipo_dispositivo)
        : plataforma;

    return (
        <div>
            <h1>Catálogo de videojuegos</h1>
            <div className='filtros'>
                <input name='search' placeholder='Buscar por título, género o desarrollador' value={filtros.search} onChange={cambiar} />

                <select name='tipo_dispositivo' value={filtros.tipo_dispositivo} onChange={cambiar}>
                    <option value="">Todos los tipos de dispositivo</option>
                    {tiposDispositivo.map((d) => <option key={d.id} value={d.id}>{d.nombre}</option>)}
                </select>

                <select name='plataforma' value={filtros.plataforma} onChange={cambiar}>
                    <option value="">Todos los tipos de plataforma</option>
                    {plataformasVisibles.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                </select>

                <select name='disponibilidad' value={filtros.disponibilidad} onChange={cambiar}>
                    <option value="">Toda la disponibilidad</option>
                    <option value="MULTI">Multiplataforma</option>
                    <option value="EXCL_CONSOLA">Exclusivo de consola</option>
                    <option value="EXCL_TOTAL">Exclusivo total</option>
                </select>
            </div>

            {cargando ? <p>Cargando...</p> : error ? <p className='error'>{error}</p> : (
                juegos.length === 0 ? <p>No se encontraron juegos</p> : (
                    <div className='grilla'>
                        {juegos.map((j) => <TarjetaJuego key={j.id} juego={j} />)}
                    </div>
                )
            )}
        </div>
    );
}