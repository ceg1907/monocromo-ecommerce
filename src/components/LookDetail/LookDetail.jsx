import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { looks } from '../../data/looks';
import { getProductById } from '../../services/productsService';
import ProductCard from '../ProductCard/ProductCard';
import './LookDetail.css';
import { useCart } from '../../context/CartContext';
import { HiOutlineArrowRight } from 'react-icons/hi2';

const LookDetail = () => {
    const { addItem } = useCart();
    const { id } = useParams();
    const [prendas, setPrendas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const look = looks.find((l) => l.id === id);
    const numero = looks.findIndex((l) => l.id === id) + 1;

    useEffect(() => {
        if (!look) return;

        const getData = async () => {
            try {
                setLoading(true);
                setError(null);
                const productos = await Promise.all(
                    look.productos.map((productoId) =>
                        getProductById(productoId),
                    ),
                );
                setPrendas(productos);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };
        getData();
    }, [look]);

    if (!look) {
        return (
            <main className='box-main'>
                <h1>Look no encontrado</h1>
                <p>El look que buscás no existe o ya no está disponible.</p>
                <Link to='/' className='btn-volver'>
                    Volver al inicio
                </Link>
            </main>
        );
    }

    const totalLook = prendas.reduce((acc, prenda) => acc + prenda.price, 0);
    const prendasConStock = prendas.filter((prenda) => prenda.stock > 0);

    const handleComprarLook = () => {
        prendasConStock.forEach((prenda) => addItem(prenda, 1));
    };
    return (
        <main className='look-detalle'>
            <img
                src={look.img}
                alt={look.nombre}
                className='look-detalle-img reveal'
            />

            <div className='look-detalle-info reveal'>
                <span className='look-detalle-numero'>
                    ( Look {String(numero).padStart(2, '0')} )
                </span>
                <h1 className='look-detalle-titulo'>{look.nombre}</h1>

                {loading && <p>Cargando prendas...</p>}

                {error && (
                    <p>No pudimos cargar las prendas, intentá más tarde.</p>
                )}

                {!loading && !error && (
                    <>
                        <div className='look-detalle-prendas'>
                            {prendas.map((prenda) => (
                                <ProductCard key={prenda.id} item={prenda} />
                            ))}
                        </div>
                        <div className='look-detalle-total'>
                            <span>Total del look</span>
                            <span className='look-detalle-precio'>
                                ${totalLook.toLocaleString('es-AR')}
                            </span>
                        </div>
                        <button
                            type='button'
                            className='btn-circulo'
                            onClick={handleComprarLook}
                            disabled={prendasConStock.length === 0}>
                            Comprar el look
                            <span
                                className='btn-circulo-icono'
                                aria-hidden='true'>
                                <HiOutlineArrowRight strokeWidth={2} />
                            </span>
                        </button>
                    </>
                )}
            </div>
        </main>
    );
};

export default LookDetail;
