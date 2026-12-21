import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './UserMenu.css';
import {
    HiOutlineArrowLeftStartOnRectangle,
    HiOutlineUser,
} from 'react-icons/hi2';

const UserMenu = () => {
    const { user, loading, logout } = useAuth();

    if (loading) {
        return null;
    }
    if (user) {
        const nombre = user.displayName?.split(' ')[0];
        return (
            <div className='user-menu'>
                <div className='user-datos'>
                    <span className='user-saludo'>
                        {nombre ? `Hola, ${nombre}` : 'Hola!'}
                    </span>
                    <span className='user-email'>{user.email}</span>
                </div>
                <button type='button' className='user-logout' onClick={logout}>
                    <HiOutlineArrowLeftStartOnRectangle
                        aria-label='Cerrar sesión'
                        title='Cerrar sesión'
                    />
                </button>
            </div>
        );
    } else {
        return (
            <Link to='/login' className='user-login'>
                <HiOutlineUser
                    aria-label='Iniciar sesión'
                    title='Iniciar sesión'
                />
            </Link>
        );
    }
};

export default UserMenu;
