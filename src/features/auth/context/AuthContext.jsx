/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../../firebase/config';
import { registerUser, loginUser, logoutUser } from '../services/authService';

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (usuarioActual) => {
            setUser(usuarioActual);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const register = async (email, password, nombre, apellido) => {
        const usuario = await registerUser(email, password, nombre, apellido);
        setUser({ ...usuario });
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login: loginUser,
                logout: logoutUser,
            }}>
            {children}
        </AuthContext.Provider>
    );
}
