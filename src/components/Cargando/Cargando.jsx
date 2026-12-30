import './Cargando.css';

const Cargando = ({ texto }) => {
    return (
        <div className='cargando' role='status'>
            <span className='cargando-circulo' aria-hidden='true'></span>
            <p className='cargando-texto'>{texto}</p>
        </div>
    );
};

export default Cargando;
