import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { estaLogueado, logout } = useAuth();

    return (
        <nav>
            <Link to='/'>Catálogo</Link>
            <Link to='/plataformas'>Plataformas</Link>
            <Link to='/tipos-dispositivo'>Tipos de Dispositivos</Link>
            {estaLogueado ? (
                <>
                    <Link to='/juegos/nuevo'>+ Nuevo Juego</Link>
                    <button onClick={logout}>Cerrar Sesión</button>
                </>
            ) : (
                <Link to='/login'>Iniciar Sesión</Link>
            )}
        </nav>
    );
}