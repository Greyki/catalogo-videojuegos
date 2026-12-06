import { createContext, useContext, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [estaLogueado, setEstaLogueado] = useState(!!localStorage.getItem('access'));

    const login = async (username, password) => {
        const respuesta = await api.post('/token/', { username, password });
        localStorage.setItem('access', respuesta.data.access);
        setEstaLogueado(true);
    };

    const logout = () => {
        localStorage.removeItem('access');
        setEstaLogueado(false);
    };

    return (
        <AuthContext.Provider value={{ estaLogueado, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);