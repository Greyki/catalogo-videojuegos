export default function MensajeError({ mensaje }) {
    return mensaje ? <p className="error">{[].concat(mensaje).join(' ')}</p> : null;
}
