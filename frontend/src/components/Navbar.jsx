import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { estaLogueado, logout } = useAuth();

    // NavLink agrega la clase "active" al link de la página actual
    return (
        <nav className='navbar navbar-expand bg-body-tertiary border-bottom'>
            <div className='container flex-wrap gap-2'>
                <Link to='/' className='navbar-brand'>Videojuegos</Link>
                <div className='navbar-nav flex-wrap'>
                    <NavLink to='/' end className='nav-link'>Catálogo</NavLink>
                    <NavLink to='/plataformas' className='nav-link'>Plataformas</NavLink>
                    <NavLink to='/tipos-dispositivo' className='nav-link'>Tipos de dispositivo</NavLink>
                </div>
                <div className='ms-auto d-flex gap-2'>
                    {estaLogueado ? (
                        <>
                            <Link to='/juegos/nuevo' className='btn btn-primary btn-sm'>+ Nuevo juego</Link>
                            <button onClick={logout} className='btn btn-outline-secondary btn-sm'>Cerrar sesión</button>
                        </>
                    ) : (
                        <Link to='/login' className='btn btn-primary btn-sm'>Iniciar sesión</Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
