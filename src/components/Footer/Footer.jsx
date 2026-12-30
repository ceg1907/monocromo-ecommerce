import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className='footer reveal'>
            <div className='footer-columnas'>
                <p className='footer-frase'>
                    Vestir en <span>escala de grises.</span>
                </p>

                <div className='footer-columna'>
                    <span className='footer-titulo'>Tienda</span>
                    <Link to='/coleccion'>Catálogo</Link>
                    <Link to='/looks'>Looks</Link>
                    <Link to='/cart'>Carrito</Link>
                    <Link to='/login'>Mi cuenta</Link>
                </div>

                <div className='footer-columna'>
                    <span className='footer-titulo'>Ayuda</span>
                    <span>Envíos y cambios</span>
                    <span>Guía de talles</span>
                    <span>Contacto</span>
                </div>
            </div>

            <div className='footer-base'>
                <span className='footer-logo'>
                    monocromo<span>®</span>
                </span>
                <span className='footer-copy'>
                    © 2026 · Proyecto final React
                </span>
            </div>
        </footer>
    );
};

export default Footer;
