import { useEffect, useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import './ItemListContainer.css';
import { getProducts } from '../../services/productsService';
import ItemList from '../ItemList/ItemList';
import { categorias } from '../../data/categorias';

const CANTIDAD_VISTA_PREVIA = 4;

function ItemListContainer({ vistaPrevia }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { id } = useParams();

    useEffect(() => {
        const getData = async () => {
            try {
                setLoading(true);
                setError(null);
                const products = await getProducts(id);

                setItems(products);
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
                <p>Cargando productos...</p>
            </main>
        );
    }
    if (error) {
        return (
            <main className='box-main box-cargando'>
                <p>Ha ocurrido un error, intentá más tarde.</p>
            </main>
        );
    }

    const productosAMostrar = vistaPrevia
        ? items.slice(0, CANTIDAD_VISTA_PREVIA)
        : items;

    return (
        <main className='box-main'>
            <div className='coleccion-encabezado'>
                <h2 className='coleccion-titulo'>
                    La <span>colección</span>
                </h2>
                {vistaPrevia ? (
                    <Link to='/coleccion' className='coleccion-ver-todo'>
                        Ver toda la colección
                        <HiOutlineArrowRight
                            strokeWidth={2}
                            aria-hidden='true'
                        />
                    </Link>
                ) : (
                    <nav
                        className='coleccion-filtros'
                        aria-label='Filtrar por categoría'>
                        <NavLink to='/coleccion' className='coleccion-filtro'>
                            Todo
                        </NavLink>
                        {categorias.map((categoria) => (
                            <NavLink
                                key={categoria}
                                to={`/category/${categoria}`}
                                className='coleccion-filtro'>
                                {categoria}
                            </NavLink>
                        ))}
                    </nav>
                )}
            </div>

            {productosAMostrar.length === 0 ? (
                <p>No hay productos en esta categoría por ahora.</p>
            ) : (
                <ItemList items={productosAMostrar} />
            )}
        </main>
    );
}

export default ItemListContainer;
