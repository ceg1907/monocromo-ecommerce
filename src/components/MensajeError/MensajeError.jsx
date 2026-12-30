import './MensajeError.css';

const MensajeError = ({ titulo, texto, onReintentar }) => {
    return (
        <div className='mensaje-error' role='alert'>
            <p className='mensaje-error-titulo'>{titulo}</p>
            <p className='mensaje-error-texto'>{texto}</p>
            {onReintentar && (
                <button
                    type='button'
                    className='mensaje-error-boton'
                    onClick={onReintentar}>
                    Reintentar
                </button>
            )}
        </div>
    );
};

export default MensajeError;
