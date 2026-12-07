// Django devuelve un string o una lista de strings por campo
export default function MensajeError({ mensaje }) {
    return mensaje ? <div className='invalid-feedback d-block'>{[].concat(mensaje).join(' ')}</div> : null;
}
