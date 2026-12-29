import './Manifesto.css';

const Manifesto = () => {
    return (
        <section className='manifiesto'>
            <p className='manifiesto-texto reveal'>
                Pocas prendas,
                <span className='manifiesto-serif'> bien hechas, </span>
                <img
                    src='/img/editorial.jpg'
                    alt=''
                    className='manifiesto-foto'
                />{' '}
                en todos los tonos entre el
                <span className='manifiesto-serif'> blanco </span>
                <span
                    className='manifiesto-punto manifiesto-punto-blanco'
                    aria-hidden='true'></span>{' '}
                y el <span className='manifiesto-serif'> negro </span>
                <span
                    className='manifiesto-punto manifiesto-punto-negro'
                    aria-hidden='true'></span>
            </p>
        </section>
    );
};

export default Manifesto;
