import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import './EstadoVacio.css';

const EstadoVacio = ({
    visual,
    etiqueta,
    titulo,
    texto,
    linkTo,
    linkTexto,
    secundarioTo,
    secundarioTexto,
}) => {
    return (
        <main className='box-main estado-vacio'>
            <div className='estado-vacio-contenido reveal'>
                {visual}
                <span className='estado-vacio-etiqueta'>{etiqueta}</span>
                <h1 className='estado-vacio-titulo'>{titulo}</h1>
                <p className='estado-vacio-texto'>{texto}</p>
                <div className='estado-vacio-acciones'>
                    <Link to={linkTo} className='btn-circulo'>
                        {linkTexto}
                        <span className='btn-circulo-icono' aria-hidden='true'>
                            <HiOutlineArrowRight strokeWidth={2} />
                        </span>
                    </Link>
                    {secundarioTo && (
                        <Link
                            to={secundarioTo}
                            className='estado-vacio-secundario'>
                            {secundarioTexto}
                        </Link>
                    )}
                </div>
            </div>
        </main>
    );
};

export default EstadoVacio;
