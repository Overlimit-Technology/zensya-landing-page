// Elementos del sitio que se pueden cambiar en un test A/B desde el dashboard, sin tocar código.
// Para sumar uno: agrega data-ab="mi-elemento" al elemento en el código y una entrada aquí.
// También se puede usar cualquier selector CSS escribiéndolo a mano en el dashboard (ej: ".pl-title").
export const ELEMENTOS = [
  { id: 'home-titulo', pagina: '/', nombre: 'Home · Título principal', original: 'Zensya piensa en lo operativo. Tú, en tus pacientes.' },
  { id: 'home-subtitulo', pagina: '/', nombre: 'Home · Texto bajo el título', original: 'Horas, mensajes, cobros, honorarios y cuadres de caja. Todo lo que hoy tu equipo tiene que recordar, Zensya lo recuerda y lo resuelve en un solo lugar.' },
  { id: 'home-boton-principal', pagina: '/', nombre: 'Home · Botón principal', original: 'Comenzar' },
  { id: 'home-boton-secundario', pagina: '/', nombre: 'Home · Botón secundario', original: 'Solicitar demo' },
  { id: 'planes-titulo', pagina: '/planes', nombre: 'Planes · Título', selector: '.pl-title', original: 'Elige cuánto quieres dejar en manos de Zensya' },
  { id: 'planes-bajada', pagina: '/planes', nombre: 'Planes · Texto bajo el título', selector: '.pl-sub', original: 'Empieza con lo esencial y sube cuando tu centro crezca. Cada plan suma más trabajo operativo que tu equipo deja de hacer a mano.' },
];

export const selectorDe = (elemento) => {
  const e = ELEMENTOS.find((x) => x.id === elemento);
  if (e) return e.selector || `[data-ab="${e.id}"]`;
  return elemento; // selector CSS escrito a mano
};

// Objetivos que cuentan como conversión (los registra src/lib/medicion.js)
export const OBJETIVOS = [
  { id: 'cualquiera', nombre: 'Cualquier conversión' },
  { id: 'whatsapp', nombre: 'Abre WhatsApp' },
  { id: 'email', nombre: 'Escribe por correo' },
  { id: 'telefono', nombre: 'Llama por teléfono' },
  { id: 'ticket', nombre: 'Envía un ticket de soporte' },
  { id: 'vsl_cta', nombre: 'Botón de una landing / VSL' },
  { id: 'partnership', nombre: 'Postula a Partnership' },
];
