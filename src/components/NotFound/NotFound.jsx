import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <main className='box-main'>
            <h1>Página no encontrada</h1>
            <p>La página que buscás no existe o fue movida.</p>
            <Link to='/' className='btn-volver'>
                Volver al catálogo
            </Link>
        </main>
    );
};

export default NotFound;
