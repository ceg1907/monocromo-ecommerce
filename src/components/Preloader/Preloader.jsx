import { useState } from 'react';
import './Preloader.css';

const yaSeVio = () => {
    try {
        const reducirMovimiento = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        return (
            reducirMovimiento || sessionStorage.getItem('telon-visto') === 'si'
        );
    } catch {
        return false;
    }
};

const marcarCargado = () => {
    document.documentElement.dataset.cargado = 'true';
};

const Preloader = () => {
    const [visible, setVisible] = useState(() => {
        const mostrar = !yaSeVio();
        if (!mostrar) marcarCargado();
        return mostrar;
    });

    const handleAnimationEnd = (e) => {
        if (e.animationName === 'preloader-telon') {
            marcarCargado();
            try {
                sessionStorage.setItem('telon-visto', 'si');
            } catch {
                // si el navegador no deja guardar, el telón aparece la próxima vez
            }
            setVisible(false);
        }
    };

    if (!visible) return null;

    return (
        <div
            className='preloader'
            aria-hidden='true'
            onAnimationEnd={handleAnimationEnd}>
            <span className='preloader-logo'>
                monocromo<span>®</span>
            </span>
            <div className='preloader-carga'>
                <span className='preloader-texto'>
                    Cargando la nueva colección
                </span>
                <span className='preloader-numero'></span>
                <div className='preloader-barra'></div>
            </div>
        </div>
    );
};

export default Preloader;
