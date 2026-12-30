import { HiOutlineArrowRight } from 'react-icons/hi2';
import './Hero.css';
import { Link } from 'react-router-dom';
import {
    ID_PRODUCTO_HERO,
    IMG_HERO,
    TEXTO_TEMPORADA,
    TITULO_HERO,
} from '../../data/heroContent';
import { useEffect, useState } from 'react';
import { getProductById } from '../../../products/services/productsService';

const Hero = () => {
    const [productHero, setProductHero] = useState(null);
    const [conTelon] = useState(
        () => !document.documentElement.dataset.cargado,
    );

    useEffect(() => {
        const getProduct = async () => {
            try {
                const saveProduct = await getProductById(ID_PRODUCTO_HERO);
                setProductHero(saveProduct);
            } catch (err) {
                err;
            }
        };
        getProduct();
    }, []);

    return (
        <section className={`hero ${conTelon ? 'hero-con-telon' : ''}`}>
            <img src={IMG_HERO} alt='' className='hero-img' />
            <div className='hero-contenido'>
                <span className='hero-temporada'>{TEXTO_TEMPORADA}</span>
                <h1 className='hero-titulo'>{TITULO_HERO}</h1>
                <div className='hero-acciones'>
                    <Link to='/coleccion' className='btn-circulo btn-claro'>
                        Ver colección
                        <span className='btn-circulo-icono' aria-hidden='true'>
                            <HiOutlineArrowRight strokeWidth={2} />
                        </span>
                    </Link>
                    {productHero && (
                        <Link
                            className='hero-destacado'
                            to={`/item/${ID_PRODUCTO_HERO}`}>
                            <img src={productHero.img} alt={productHero.name} />
                            <span className='hero-destacado-texto'>
                                <span className='hero-destacado-etiqueta'>
                                    Nuevo
                                </span>
                                <span className='hero-destacado-nombre'>
                                    {productHero.name}
                                </span>
                                <span className='serif hero-destacado-precio'>
                                    ${productHero.price.toLocaleString('es-AR')}
                                </span>
                            </span>
                        </Link>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Hero;
