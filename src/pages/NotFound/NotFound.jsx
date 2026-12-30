import EstadoVacio from '../../components/EstadoVacio/EstadoVacio';

const NotFound = () => {
    return (
        <EstadoVacio
            visual={
                <span className='estado-vacio-numero' aria-hidden='true'>
                    404
                </span>
            }
            etiqueta='( Error 404 )'
            titulo={
                <>
                    Esta página <span>no existe</span>
                </>
            }
            texto='Puede que el link esté mal escrito o que la página se haya movido.'
            linkTo='/coleccion'
            linkTexto='Ir a la colección'
        />
    );
};

export default NotFound;
