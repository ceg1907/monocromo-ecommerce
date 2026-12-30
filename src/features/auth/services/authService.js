import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
} from 'firebase/auth';
import { auth } from '../../../firebase/config';

export const registerUser = async (email, password, nombre, apellido) => {
    const { user } = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
    );
    await updateProfile(user, { displayName: `${nombre} ${apellido}` });
    return user;
};

export const loginUser = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

export const logoutUser = () => signOut(auth);
