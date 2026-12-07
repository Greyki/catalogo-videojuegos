import axios from 'axios';

// En Vercel se define VITE_API_URL (la URL del backend en PythonAnywhere); en tu PC se usa la local
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (respuesta) => respuesta,
    (error) => {
        // En /token/ un 401 es "credenciales incorrectas": lo maneja Login, no se redirige
        if (error.response?.status === 401 && error.config.url !== '/token/') {
            localStorage.removeItem('access');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;