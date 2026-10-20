// Animaciones de entrada que usan las páginas nuevas (mismas curvas que /planes y /partnership).
// Se aplican con data-fx-inview={…}; fx.js las ejecuta al montar la página.
import { createElement } from 'react';

export const TEXT_FX = '{"text":true,"trigger":"appear","initial":{"opacity":0,"y":10,"blur":5},"transition":{"type":"spring","stiffness":80,"damping":30,"mass":1,"delay":0.2},"stagger":0.1}';
export const BLOQUE = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 150 }, transition: { type: 'spring', stiffness: 70, damping: 25, mass: 2, delay } });
export const TARJETA = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 100 }, transition: { type: 'spring', stiffness: 80, damping: 30, mass: 2, delay } });

const OCULTA = { display: 'inline-block', opacity: 0.001, filter: 'blur(5px)', transform: 'translateY(10px)' };
// Parte un texto en palabras para la animación palabra por palabra (TEXT_FX)
export const words = (t, oculta = true) => t.split(' ').flatMap((w, i) => [i ? ' ' : null, createElement('span', { key: i, style: oculta ? OCULTA : { display: 'inline-block' } }, w)]);

// Clases y piezas de Framer que comparten las páginas internas (navbar y footer de la Home)
export const RAIZ_CLASES = 'framer-C5kXV framer-jZ0Z2 framer-XlBxb framer-gfeq5 framer-evy3j framer-0hgPJ framer-Ip3pK framer-72rtr7';
export const BREAKPOINTS = { tablet: 'y1d3ms', mobile: '1lq1kow' };
