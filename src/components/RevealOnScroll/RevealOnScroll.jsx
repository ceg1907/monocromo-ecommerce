import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const RevealOnScroll = () => {
    const vigiaRef = useRef(null);
    const { pathname } = useLocation();

    useEffect(() => {
        const vigia = new IntersectionObserver(
            (entradas) => {
                entradas
                    .filter((entrada) => entrada.isIntersecting)
                    .forEach((entrada, i) => {
                        entrada.target.style.transitionDelay = `${Math.min(i, 4) * 0.1}s`;
                        entrada.target.classList.add('visible');
                        vigia.unobserve(entrada.target);
                    });
            },
            { threshold: 0.15 },
        );
        vigiaRef.current = vigia;

        const observar = (raiz) => {
            raiz.querySelectorAll('.reveal:not(.visible)').forEach((el) =>
                vigia.observe(el),
            );
        };

        observar(document);

        const atento = new MutationObserver((cambios) => {
            cambios.forEach((cambio) => {
                cambio.addedNodes.forEach((nodo) => {
                    if (nodo.nodeType !== 1) return;
                    if (nodo.matches('.reveal')) vigia.observe(nodo);
                    observar(nodo);
                });
            });
        });

        atento.observe(document.body, { childList: true, subtree: true });

        return () => {
            vigia.disconnect();
            atento.disconnect();
        };
    }, []);

    useEffect(() => {
        const vigia = vigiaRef.current;
        const footer = document.querySelector('.footer.reveal');
        if (!vigia || !footer) return;

        footer.classList.remove('visible');
        footer.style.transitionDelay = '0s';
        vigia.observe(footer);
    }, [pathname]);

    return null;
};

export default RevealOnScroll;
