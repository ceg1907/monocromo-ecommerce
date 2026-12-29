import { Link } from 'react-router-dom';
import { looks } from '../../data/looks';
import './LooksStrip.css';

const LooksStrip = () => {
    return (
        <section className='looks' aria-labelledby='looks-titulo'>
            <div className='looks-encabezado'>
                <h2 id='looks-titulo' className='looks-titulo'>
                    Comprá el <span>look</span>
                </h2>
                <span className='looks-cantidad'>
                    ( {String(looks.length).padStart(2, '0')} looks )
                </span>
            </div>

            <div className='looks-tira'>
                {looks.map((look, index) => (
                    <Link
                        key={look.id}
                        to={`/look/${look.id}`}
                        className='look-tile reveal'>
                        <img
                            src={look.img}
                            alt={look.nombre}
                            className='look-img'
                        />
                        <span className='look-etiqueta'>
                            Look {String(index + 1).padStart(2, '0')} ·{' '}
                            {look.nombre}
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default LooksStrip;
