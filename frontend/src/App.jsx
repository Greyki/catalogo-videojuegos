import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import RutaProtegida from './components/RutaProtegida';
import Login from './pages/Login';
import DetalleJuego from './pages/DetalleJuego';
import Catalogo from './pages/Catalogo';
import FormJuego from './pages/FormJuego';
import Plataformas from './pages/Plataformas';
import TiposDispositivo from './pages/TiposDispositivo';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className='container py-4'>
          <Routes>
            <Route path='/' element={<Catalogo />} />
            <Route path='/login' element={<Login />} />
            <Route path='/juegos/:id' element={<DetalleJuego />} />
            <Route path='/juegos/nuevo' element={<RutaProtegida> <FormJuego /> </RutaProtegida> } />
            <Route path='/juegos/:id/editar' element={<RutaProtegida> <FormJuego /> </RutaProtegida>} />
            <Route path='/plataformas' element={<Plataformas />} />
            <Route path='/tipos-dispositivo' element={<TiposDispositivo />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}