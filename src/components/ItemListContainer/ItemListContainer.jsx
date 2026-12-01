import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './ItemListContainer.css';
import { getProducts } from '../../mock/asyncMock';
import ItemList from '../ItemList/ItemList';

function ItemListContainer({ greeting }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { id } = useParams();

    useEffect(() => {
        const getData = async () => {
            try {
                setLoading(true);
                setError(null);
                const products = await getProducts();

                const productosFiltrados = id
                    ? products.filter((product) => product.category === id)
                    : products;

                setItems(productosFiltrados);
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
                <p>Cargando productos...</p>
            </main>
        );
    }
    if (error) {
        return (
            <main className='box-main'>
                <p>Ha ocurrido un error, intentá más tarde.</p>
            </main>
        );
    }

    return (
        <main className='box-main'>
            <h1>{greeting}</h1>
            {items.length === 0 ? (
                <p>No hay productos en esta categoría por ahora.</p>
            ) : (
                <ItemList items={items} />
            )}
        </main>
    );
}

export default ItemListContainer;
