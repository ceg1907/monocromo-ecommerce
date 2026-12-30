import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import AuthForm from '../AuthForm/AuthForm';
import { getAuthErrorMessage } from '../../utils/authErrors';

const Login = () => {
    const { login } = useAuth();
    const location = useLocation();
    const destino = location.state?.from?.pathname ?? '/';
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (email, password) => {
        try {
            setLoading(true);
            setError(null);
            await login(email, password);
            navigate(destino);
        } catch (err) {
            setError(getAuthErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };
    return (
        <AuthForm
            title='Iniciar sesión'
            buttonText='Ingresar'
            onSubmit={handleLogin}
            error={error}
            loading={loading}>
            <p>
                ¿No tenés cuenta?{' '}
                <Link to='/register' state={location.state}>
                    Registrate
                </Link>
            </p>
        </AuthForm>
    );
};

export default Login;
