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
    dentro,
}) => {
    const Titulo = dentro ? 'h2' : 'h1';

    const contenido = (
        <div className='estado-vacio-contenido reveal'>
            {visual}
            <span className='estado-vacio-etiqueta'>{etiqueta}</span>
            <Titulo className='estado-vacio-titulo'>{titulo}</Titulo>
            <p className='estado-vacio-texto'>{texto}</p>
            <div className='estado-vacio-acciones'>
                <Link to={linkTo} className='btn-circulo'>
                    {linkTexto}
                    <span className='btn-circulo-icono' aria-hidden='true'>
                        <HiOutlineArrowRight strokeWidth={2} />
                    </span>
                </Link>
                {secundarioTo && (
                    <Link to={secundarioTo} className='estado-vacio-secundario'>
                        {secundarioTexto}
                    </Link>
                )}
            </div>
        </div>
    );

    if (dentro) return contenido;

    return <main className='box-main estado-vacio'>{contenido}</main>;
};

export default EstadoVacio;
