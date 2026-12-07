import { Link } from "react-router-dom";
import EtiquetaDisponibilidad from "./EtiquetaDisponibilidad";

export default function TarjetaJuego({ juego }) {
    const precio = Number(juego.precio) === 0 ? 'Gratis'
        : `$${Number(juego.precio).toLocaleString('es-CL')}`;

    return (
        <Link to={`/juegos/${juego.id}`} className='card h-100 text-decoration-none text-body shadow-sm'>
            {juego.portada
                ? <img src={juego.portada} alt={juego.titulo} className='card-img-top portada' />
                : <div className='card-img-top portada bg-secondary-subtle text-secondary d-flex align-items-center justify-content-center'>Sin portada</div>}
            <div className='card-body'>
                <h3 className='h6 card-title mb-1'>{juego.titulo}</h3>
                <p className='small text-body-secondary mb-2'>{juego.genero} · {juego.anio_lanzamiento}</p>
                <EtiquetaDisponibilidad juego={juego} />
            </div>
            <div className='card-footer bg-transparent fw-semibold'>{precio}</div>
        </Link>
    );
}
