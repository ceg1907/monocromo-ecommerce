import { useEffect } from 'react';

const RevealOnScroll = () => {
    useEffect(() => {
        const vigia = new IntersectionObserver(
            (entradas) => {
                entradas.forEach((entrada) => {
                    if (entrada.isIntersecting) {
                        entrada.target.classList.add('visible');
                        vigia.unobserve(entrada.target);
                    }
                });
            },
            { threshold: 0.15 },
        );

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

    return null;
};

export default RevealOnScroll;
