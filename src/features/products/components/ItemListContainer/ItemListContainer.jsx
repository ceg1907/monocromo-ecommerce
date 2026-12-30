import { useEffect, useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import './ItemListContainer.css';
import { getProducts } from '../../services/productsService';
import ItemList from '../ItemList/ItemList';
import { categorias } from '../../../../data/categorias';
import ProductSkeleton from '../ProductSkeleton/ProductSkeleton';
import EstadoVacio from '../../../../components/EstadoVacio/EstadoVacio';
import MensajeError from '../../../../components/MensajeError/MensajeError';

const CANTIDAD_VISTA_PREVIA = 4;

function ItemListContainer({ vistaPrevia }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [intento, setIntento] = useState(0);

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
    }, [id, intento]);

    if (loading) {
        return (
            <main className='box-main box-cargando'>
                <ProductSkeleton
                    cantidad={vistaPrevia ? CANTIDAD_VISTA_PREVIA : 8}
                />
            </main>
        );
    }
    if (error) {
        return (
            <main className='box-main box-cargando'>
                <MensajeError
                    titulo='No pudimos cargar los productos.'
                    texto='Revisá tu conexión e intentá de nuevo. Tu carrito sigue intacto.'
                    onReintentar={() => setIntento(intento + 1)}
                />
            </main>
        );
    }

    const productosAMostrar = vistaPrevia
        ? items.slice(0, CANTIDAD_VISTA_PREVIA)
        : items;

    const nombreCategoria = id
        ? id.charAt(0).toUpperCase() + id.slice(1)
        : 'la colección';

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
                <EstadoVacio
                    dentro
                    etiqueta='( Categoría vacía )'
                    titulo={
                        <>
                            Nada por acá <span>todavía</span>
                        </>
                    }
                    texto={`No hay productos en ${nombreCategoria} por ahora. Mirá el resto de la colección.`}
                    linkTo='/coleccion'
                    linkTexto='Ver todo'
                />
            ) : (
                <ItemList items={productosAMostrar} />
            )}
        </main>
    );
}

export default ItemListContainer;
