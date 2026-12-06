import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { estadoLogueado, logout } = useAuth();

    return (
        <nav>
            <Link to='/'>Catálogo</Link>
            <Link to='/plataformas'>Plataformas</Link>
            <Link to='/tipos-dispositivos'>Tipos de Dispositivos</Link>
            {estadoLogueado ? (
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