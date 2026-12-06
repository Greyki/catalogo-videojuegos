import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const {login} = useAuth();
    const navigate = useNavigate();

    const enviar = async (e) => {
        e.preventDefalult();
        try {
            await login(username, password);
            navigate('/');
        } catch {
            setError('Usuario o contraseña incorrectos');
        }
    };

    return (
        <form onSubmit={enviar}>
            <h2>Iniciar Sesión</h2>
            <input placeholder='Usuario' value={username} onChange={(e) => setUsername(e.target.value)} />
            <input type='password' placeholder='Contraseña' value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p className='error'>{error}</p>}
            <button type='submit'>Entrar</button>
        </form>
    );
}