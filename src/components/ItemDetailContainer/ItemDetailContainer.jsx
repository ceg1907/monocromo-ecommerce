import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../../mock/asyncMock';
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
            <main className='box-main'>
                <p>Cargando producto...</p>
            </main>
        );
    }
    if (error) {
        return (
            <main className='box-main'>
                <p>{error}</p>
                <Link to='/'>Volver al catálogo</Link>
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
