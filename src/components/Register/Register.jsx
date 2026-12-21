import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import AuthForm from '../AuthForm/AuthForm';
import { getAuthErrorMessage } from '../../utils/authErrors';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleRegister = async (email, password) => {
        try {
            setLoading(true);
            setError(null);
            await register(email, password);
            navigate('/');
        } catch (err) {
            setError(getAuthErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };
    return (
        <AuthForm
            title='Crear cuenta'
            buttonText='Registrarme'
            onSubmit={handleRegister}
            error={error}
            loading={loading}>
            <p>
                ¿Ya tenés cuenta? <Link to='/login'>Iniciá sesión</Link>
            </p>
        </AuthForm>
    );
};

export default Register;
