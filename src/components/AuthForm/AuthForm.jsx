import { useState } from 'react';
import './AuthForm.css';

const AuthForm = ({
    title,
    buttonText,
    onSubmit,
    error,
    loading,
    children,
}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(email, password);
    };
    return (
        <main className='box-main'>
            <form className='auth-form' onSubmit={handleSubmit}>
                <h1>{title}</h1>

                <label>
                    Email
                    <input
                        type='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </label>
                <label>
                    Contraseña
                    <input
                        type='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </label>

                {error && <p className='auth-error'>{error}</p>}

                <button type='submit' className='btn-volver' disabled={loading}>
                    {loading ? 'Procesando...' : buttonText}
                </button>

                {children}
            </form>
        </main>
    );
};

export default AuthForm;
