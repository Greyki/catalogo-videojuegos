import { Link } from "react-router-dom";

export default function TarjetaJuego({ juego }) {
    const precio = Number(juego.precio) === 0 ? 'Gratis'
        : `$${Number(juego.precio).toLocaleString('es-CL')}`;

        return (
            <Link to={`/juegos/${juego.id}`} className='tarjeta'>
                {juego.portada && <img src={juego.portada} alt={juego.titulo} />}
                <h3>{juego.titulo}</h3>
                <span className="etiqueta">{juego.disponibilidad_texto}</span>
                <p>{juego.genero} - {juego.anio_lanzamiento}</p>
                <strong>{precio}</strong>
            </Link>
        );
}