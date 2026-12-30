import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { useCart } from '../../features/cart/context/CartContext';
import './Toast.css';

const DURACION = 3500;

const Toast = () => {
    const { aviso, cerrarAviso } = useCart();

    useEffect(() => {
        if (!aviso) return;
        const timer = setTimeout(cerrarAviso, DURACION);
        return () => clearTimeout(timer);
    }, [aviso, cerrarAviso]);

    if (!aviso) return null;

    return (
        <div key={aviso.id} className='aviso-carrito' role='status'>
            <span className='toast-icono' aria-hidden='true'>
                <HiOutlineCheck strokeWidth={2} />
            </span>
            <span className='toast-texto'>{aviso.texto}</span>
            <Link to='/cart' className='toast-link' onClick={cerrarAviso}>
                Ver carrito
            </Link>
            <button
                type='button'
                className='toast-cerrar'
                aria-label='Cerrar aviso'
                onClick={cerrarAviso}>
                <HiOutlineXMark strokeWidth={2} />
            </button>
        </div>
    );
};

export default Toast;
