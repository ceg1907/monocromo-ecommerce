import { Link } from 'react-router-dom';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import { categoriasDestacadas } from '../../../../data/categorias';
import './CategoryGrid.css';

const CategoryGrid = () => {
    return (
        <section className='categorias' aria-labelledby='categorias-titulo'>
            <div className='categorias-encabezado'>
                <h2 id='categorias-titulo' className='categorias-titulo'>
                    Categorías
                </h2>
                <span className='categorias-bajada'>
                    Elegí por dónde empezar
                </span>
            </div>

            <div className='categorias-grilla'>
                {categoriasDestacadas.map((categoria, index) => (
                    <Link
                        key={categoria.id}
                        to={`/category/${categoria.id}`}
                        className={`categoria-tile reveal ${index === 0 ? 'categoria-tile-grande' : ''}`}>
                        <img
                            src={categoria.img}
                            alt=''
                            className='categoria-img'
                        />
                        <span className='categoria-numero'>
                            ( {String(index + 1).padStart(2, '0')} )
                        </span>
                        <span className='categoria-pie'>
                            <span className='categoria-nombre'>
                                {categoria.id}
                            </span>
                            <span
                                className='categoria-flecha'
                                aria-hidden='true'>
                                <HiOutlineArrowRight strokeWidth={2} />
                            </span>
                        </span>
                    </Link>
                ))}

                <Link
                    to='/coleccion'
                    className='categoria-tile categoria-tile-oscura reveal'>
                    <span className='categoria-frase'>
                        y también
                        <br />
                        accesorios
                    </span>
                    <span className='categoria-pie'>
                        <span className='categoria-nombre'>Ver todo</span>
                        <span className='categoria-flecha' aria-hidden='true'>
                            <HiOutlineArrowRight strokeWidth={2} />
                        </span>
                    </span>
                </Link>
            </div>
        </section>
    );
};

export default CategoryGrid;
