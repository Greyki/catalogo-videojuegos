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
        e.preventDefault();
        try {
            await login(username, password);
            navigate('/');
        } catch {
            setError('Usuario o contraseña incorrectos');
        }
    };

    return (
        <form onSubmit={enviar} className='card card-body shadow-sm mx-auto mt-4' style={{ maxWidth: 400 }}>
            <h1 className='h4 mb-3'>Iniciar sesión</h1>
            <div className='mb-3'>
                <label htmlFor='usuario' className='form-label'>Usuario</label>
                <input id='usuario' className='form-control' autoComplete='username' value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div className='mb-3'>
                <label htmlFor='clave' className='form-label'>Contraseña</label>
                <input id='clave' type='password' className='form-control' autoComplete='current-password' value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && <div className='alert alert-danger py-2'>{error}</div>}
            <button type='submit' className='btn btn-primary'>Entrar</button>
        </form>
    );
}