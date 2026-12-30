import { useState } from 'react';
import './AuthForm.css';

const AuthForm = ({
    title,
    buttonText,
    onSubmit,
    error,
    loading,
    children,
    conNombre,
}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(email, password, nombre, apellido);
    };
    return (
        <main className='box-main'>
            <form className='auth-form' onSubmit={handleSubmit}>
                <h1>{title}</h1>

                {conNombre && (
                    <>
                        <label>
                            Nombre
                            <input
                                type='text'
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                required
                            />
                        </label>
                        <label>
                            Apellido
                            <input
                                type='text'
                                value={apellido}
                                onChange={(e) => setApellido(e.target.value)}
                                required
                            />
                        </label>
                    </>
                )}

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
