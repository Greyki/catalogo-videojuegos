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
        <>
            <h1 className='h3 mb-3'>Catálogo de videojuegos</h1>
            <div className='row g-2 mb-4'>
                <div className='col-md-5'>
                    <input name='search' className='form-control' aria-label='Buscar' placeholder='Buscar por título, género o desarrollador' value={filtros.search} onChange={cambiar} />
                </div>
                <div className='col-md'>
                    <select name='tipo_dispositivo' className='form-select' aria-label='Tipo de dispositivo' value={filtros.tipo_dispositivo} onChange={cambiar}>
                        <option value="">Todos los tipos de dispositivo</option>
                        {tiposDispositivo.map((d) => <option key={d.id} value={d.id}>{d.nombre}</option>)}
                    </select>
                </div>
                <div className='col-md'>
                    <select name='plataforma' className='form-select' aria-label='Plataforma' value={filtros.plataforma} onChange={cambiar}>
                        <option value="">Todas las plataformas</option>
                        {plataformasVisibles.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                    </select>
                </div>
                <div className='col-md'>
                    <select name='disponibilidad' className='form-select' aria-label='Disponibilidad' value={filtros.disponibilidad} onChange={cambiar}>
                        <option value="">Toda la disponibilidad</option>
                        <option value="MULTI">Multiplataforma</option>
                        <option value="EXCL_CONSOLA">Exclusivo de consola</option>
                        <option value="EXCL_TOTAL">Exclusivo total</option>
                    </select>
                </div>
            </div>

            {cargando ? <p className='text-body-secondary'>Cargando...</p> : error ? <div className='alert alert-danger'>{error}</div> : (
                juegos.length === 0 ? <p className='text-body-secondary'>No se encontraron juegos</p> : (
                    <div className='row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3'>
                        {juegos.map((j) => <div key={j.id} className='col'><TarjetaJuego juego={j} /></div>)}
                    </div>
                )
            )}
        </>
    );
}