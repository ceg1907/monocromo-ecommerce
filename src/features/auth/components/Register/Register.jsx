import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import AuthForm from '../AuthForm/AuthForm';
import { getAuthErrorMessage } from '../../utils/authErrors';

const Register = () => {
    const { register } = useAuth();
    const location = useLocation();
    const destino = location.state?.from?.pathname ?? '/';
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleRegister = async (email, password, nombre, apellido) => {
        try {
            setLoading(true);
            setError(null);
            await register(email, password, nombre, apellido);
            navigate(destino);
        } catch (err) {
            setError(getAuthErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };
    return (
        <AuthForm
            conNombre
            title='Crear cuenta'
            buttonText='Registrarme'
            onSubmit={handleRegister}
            error={error}
            loading={loading}>
            <p>
                ¿Ya tenés cuenta? <Link to='/login'> Iniciá sesión</Link>
            </p>
        </AuthForm>
    );
};

export default Register;
