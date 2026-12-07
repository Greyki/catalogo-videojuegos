// Color de la etiqueta según la disponibilidad
const CLASES = {
    MULTI: 'text-bg-primary',
    EXCL_CONSOLA: 'bg-info-subtle text-info-emphasis',
    EXCL_TOTAL: 'bg-warning-subtle text-warning-emphasis',
};

export default function EtiquetaDisponibilidad({ juego }) {
    return <span className={`badge ${CLASES[juego.disponibilidad]}`}>{juego.disponibilidad_texto}</span>;
}
