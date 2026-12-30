import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Cargando from '../../../../components/Cargando/Cargando';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <main className='box-main box-cargando'>
                <Cargando texto='Verificando sesión...' />
            </main>
        );
    }

    if (!user) {
        return <Navigate to='/login' replace state={{ from: location }} />;
    }

    return children;
};

export default ProtectedRoute;
