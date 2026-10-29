// Piezas visuales compartidas de la demo.
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { addDays, ESTADOS_CITA, parseIso } from './data';

export const clp = (n) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(n);
export const fechaCorta = (s) => parseIso(s).toLocaleDateString('es-CL', { day: 'numeric', month: 'short' });
export const fechaLarga = (s) => parseIso(s).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' });
export const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export const iniciales = (n) => n.replace(/^(Dra?\.)\s+/, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
export const finCita = (hora, dur) => {
  const [h, m] = hora.split(':').map(Number); const t = h * 60 + m + dur;
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};
export { addDays };

const TONOS = {
  sky: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200',
  teal: 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-200',
  emerald: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200',
  slate: 'bg-slate-200 text-slate-700 dark:bg-slate-500/25 dark:text-slate-200',
  rose: 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200',
};
export const Badge = ({ estado }) => {
  const e = ESTADOS_CITA[estado];
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${TONOS[e.tone]}`}>{e.label}</span>;
};

export const Avatar = ({ nombre, size = 36 }) => (
  <span aria-hidden="true" style={{ width: size, height: size, fontSize: size * 0.36 }}
    className="inline-flex shrink-0 items-center justify-center rounded-full bg-(--zd-mist) font-semibold text-(--zd-brand-text)">{iniciales(nombre)}</span>
);

export const Card = ({ className = '', ...p }) => (
  <div className={`rounded-2xl border border-(--zd-line) bg-(--zd-card) shadow-sm ${className}`} {...p} />
);

export const Btn = ({ variant = 'primary', className = '', ...p }) => {
  const base = 'inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
  const v = {
    primary: 'bg-(--zd-deep) text-white hover:bg-(--zd-deeper)',
    ghost: 'border border-(--zd-line) bg-(--zd-card) text-(--zd-text) hover:bg-(--zd-mist)',
    danger: 'border border-rose-300 text-rose-700 hover:bg-rose-50 dark:border-rose-500/50 dark:text-rose-300 dark:hover:bg-rose-500/10',
  }[variant];
  return <button type="button" className={`${base} ${v} ${className}`} {...p} />;
};

export const fieldCls = 'w-full rounded-xl border border-(--zd-line) bg-(--zd-card) px-3 py-2 text-[13px] text-(--zd-text) placeholder:text-(--zd-mute)';
export const Field = ({ label, children, className = '' }) => (
  <label className={`block text-[12px] font-semibold text-(--zd-mute) ${className}`}>
    <span className="mb-1 block">{label}</span>{children}
  </label>
);

export const PageTitle = ({ titulo, sub, children }) => (
  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
    <div>
      <h1 className="font-display text-xl font-bold text-(--zd-text) sm:text-2xl">{titulo}</h1>
      {sub && <p className="mt-0.5 text-[13px] text-(--zd-mute)">{sub}</p>}
    </div>
    <div className="flex flex-wrap items-center gap-2">{children}</div>
  </div>
);

// Ventana modal con <dialog> nativo: atrapa el foco, cierra con Esc y devuelve el foco al abrirlo.
export function Modal({ titulo, onClose, children, ancho = 'max-w-lg' }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    return () => { if (d?.open) d.close(); };
  }, []);
  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-label={titulo} className={`zd-dialog m-auto w-[calc(100%-1.5rem)] ${ancho} rounded-2xl border border-(--zd-line) bg-(--zd-card) p-0 text-(--zd-text) shadow-2xl`}>
      <div className="flex items-center justify-between border-b border-(--zd-line) px-5 py-3.5">
        <h2 className="font-display text-base font-bold">{titulo}</h2>
        <button type="button" onClick={onClose} aria-label="Cerrar" className="rounded-lg p-1.5 text-(--zd-mute) hover:bg-(--zd-mist)"><X size={18} /></button>
      </div>
      <div className="max-h-[75vh] overflow-y-auto px-5 py-4">{children}</div>
    </dialog>
  );
}

// Panel lateral (detalle de lead / ficha). En celular ocupa todo el ancho.
export function SidePanel({ titulo, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    return () => { if (d?.open) d.close(); };
  }, []);
  return (
    <dialog ref={ref} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-label={titulo} className="zd-dialog zd-side ml-auto mr-0 mt-0 h-dvh max-h-dvh w-full max-w-md rounded-none border-l border-(--zd-line) bg-(--zd-card) p-0 text-(--zd-text) shadow-2xl">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-(--zd-line) px-5 py-3.5">
          <h2 className="font-display text-base font-bold">{titulo}</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="rounded-lg p-1.5 text-(--zd-mute) hover:bg-(--zd-mist)"><X size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </dialog>
  );
}
