import {
    collection,
    doc,
    getDoc,
    getDocs,
    query,
    where,
} from 'firebase/firestore';
import { db } from '../../../firebase/config';

const productsRef = collection(db, 'products');

const mapDoc = (snapshot) => ({ id: snapshot.id, ...snapshot.data() });

export const getProducts = async (categoryId) => {
    const consulta = categoryId
        ? query(productsRef, where('category', '==', categoryId))
        : productsRef;

    const snapshot = await getDocs(consulta);
    return snapshot.docs.map(mapDoc);
};

export const getProductById = async (productId) => {
    const snapshot = await getDoc(doc(db, 'products', productId));

    if (!snapshot.exists()) {
        throw new Error('Producto no encontrado.');
    }

    return mapDoc(snapshot);
};
