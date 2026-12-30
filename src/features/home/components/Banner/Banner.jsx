import './Banner.css';

const cualidades = [
    'Telas nobles',
    'Cortes atemporales',
    'Para combinar con todo',
];

const Banner = () => {
    return (
        <section className='banner reveal' aria-labelledby='banner-titulo'>
            <img src='/img/banner.jpg' alt='' className='banner-img' />
            <div className='banner-contenido'>
                <ul className='banner-cualidades'>
                    {cualidades.map((cualidad) => (
                        <li key={cualidad} className='banner-cualidad'>
                            {cualidad}
                        </li>
                    ))}
                </ul>
                <h2 id='banner-titulo' className='banner-titulo'>
                    Hecho para <span>durar</span>
                </h2>
            </div>
        </section>
    );
};

export default Banner;
