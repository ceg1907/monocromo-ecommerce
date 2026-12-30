import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../../services/productsService';
import ItemDetail from '../ItemDetail/ItemDetail';

const ItemDetailContainer = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { id } = useParams();

    useEffect(() => {
        const getData = async () => {
            try {
                setLoading(true);
                setError(null);
                const productoEncontrado = await getProductById(id);
                setProduct(productoEncontrado);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };
        getData();
    }, [id]);

    if (loading) {
        return (
            <main className='box-main box-cargando'>
                <p>Cargando producto...</p>
            </main>
        );
    }
    if (error) {
        return (
            <main className='box-main'>
                <h1>Producto no encontrado</h1>
                <p>El producto que buscás no existe o ya no está disponible.</p>
                <Link to='/coleccion' className='btn-volver'>
                    Volver al catálogo
                </Link>
            </main>
        );
    }

    return (
        <main className='box-main'>
            <ItemDetail product={product} />
        </main>
    );
};

export default ItemDetailContainer;
