import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const UserMenu = () => {
    const { user, loading, logout } = useAuth();

    if (loading) {
        return null;
    }
    if (user) {
        return (
            <div className='user-menu'>
                <span className='user-email'>{user.email}</span>
                <button type='button' className='user-logout' onClick={logout}>
                    salir
                </button>
            </div>
        );
    } else {
        return <Link to='/login'>Ingresar</Link>;
    }
};

export default UserMenu;
