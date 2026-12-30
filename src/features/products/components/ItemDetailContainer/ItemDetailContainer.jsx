import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../../services/productsService';
import ItemDetail from '../ItemDetail/ItemDetail';
import Cargando from '../../../../components/Cargando/Cargando';
import EstadoVacio from '../../../../components/EstadoVacio/EstadoVacio';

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
                <Cargando texto='Cargando producto...' />
            </main>
        );
    }
    if (error) {
        return (
            <EstadoVacio
                etiqueta='( Producto inexistente )'
                titulo={
                    <>
                        Producto no <span>encontrado</span>
                    </>
                }
                texto='El producto que buscás no existe o ya no está disponible.'
                linkTo='/coleccion'
                linkTexto='Volver al catálogo'
            />
        );
    }

    return (
        <main className='box-main'>
            <ItemDetail product={product} />
        </main>
    );
};

export default ItemDetailContainer;
