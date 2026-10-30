// /demo: mini-aplicación con el aspecto del software real y datos de ejemplo en memoria.
// Se carga de forma diferida (lazy) desde App.jsx para no engordar el resto del sitio.
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Activity, Building2, CalendarDays, ClipboardList, ExternalLink, KanbanSquare, LayoutGrid, LogIn, Menu, MessageCircle,
  Lock, Moon, RotateCcw, Settings, Sun, Users, ArrowLeft, X,
} from 'lucide-react';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './demo.css';
import { site, loginUrl } from '../lib/site';
import { aplicarSeo } from '../lib/seo';
import { DemoProvider, useDemo } from './store';
import Overview from './screens/Overview';
import Agenda from './screens/Agenda';
import Patients from './screens/Patients';
import Crm from './screens/Crm';
import Consultation from './screens/Consultation';
import Locked from './screens/Locked';

// Los nombres del menú son los mismos del software (sin tildes, como en la app)
const GRUPOS = [
  { titulo: 'Escritorios', items: [['resumen', 'Vista General', LayoutGrid], ['agenda', 'Agenda', CalendarDays], ['crm', 'CRM', KanbanSquare]] },
  { titulo: 'Paginas', items: [['pacientes', 'Historial paciente', Users], ['seguimiento', 'Seguimiento', Activity], ['consulta', 'Cita clinica', ClipboardList], ['mensajeria', 'Mensajeria interna', MessageCircle], ['configuracion', 'Configuracion', Settings]] },
];
const PIE = [['clinica', 'Mi Clinica', Building2]];
const DISPONIBLES = ['resumen', 'agenda', 'crm', 'pacientes', 'consulta'];
const NOMBRES = Object.fromEntries([...GRUPOS.flatMap((g) => g.items), ...PIE].map(([id, n]) => [id, n]));

function useTema() {
  const leer = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const [tema, setTema] = useState(leer);
  useEffect(() => {
    const f = () => setTema(leer());
    window.addEventListener('fx-theme', f); window.addEventListener('storage', f);
    return () => { window.removeEventListener('fx-theme', f); window.removeEventListener('storage', f); };
  }, []);
  const alternar = () => {
    const next = leer() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('zensya-theme', next); } catch { /* sin almacenamiento: solo dura esta visita */ }
    window.dispatchEvent(new Event('fx-theme'));
  };
  return [tema, alternar];
}

function Menu_({ seccion, ir, onNavegar, embedded }) {
  const item = ([id, nombre, Icon]) => {
    const activo = seccion === id;
    return (
      <li key={id}>
        <button type="button" onClick={() => { ir(id); onNavegar?.(); }} aria-current={activo ? 'page' : undefined}
          className={`flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left text-[13px] font-medium leading-4 transition-colors ${activo ? 'bg-white text-[#0b7a83]' : 'text-white hover:bg-white/15'}`}>
          <Icon size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span className="flex-1">{nombre}</span>
          {!DISPONIBLES.includes(id) && <><Lock size={13} className="mt-0.5 shrink-0 opacity-80" aria-hidden="true" /><span className="sr-only">(versión completa)</span></>}
        </button>
      </li>
    );
  };
  return (
    <nav aria-label="Secciones de la demo" className="flex h-full flex-col px-2.5 py-3.5">
      <div className="flex items-center gap-2.5 px-1">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-[#0b7a83]" aria-hidden="true">Z</span>
        <div className="min-w-0"><p className="truncate text-[12px] font-semibold text-white">Zensya Demo</p><p className="text-[10px] text-white/85">Clínica de ejemplo</p></div>
      </div>
      {GRUPOS.map((g) => (
        <div key={g.titulo} className="mt-5">
          <p className="px-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/80">{g.titulo}</p>
          <ul className="mt-2 flex flex-col gap-1">{g.items.map(item)}</ul>
        </div>
      ))}
      <ul className="mt-auto flex flex-col gap-1 pt-4">
        {PIE.map(item)}
        {!embedded && <li><Link to="/" className="flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-[13px] font-medium text-white hover:bg-white/15"><ArrowLeft size={17} aria-hidden="true" />Volver al sitio</Link></li>}
      </ul>
    </nav>
  );
}

function Shell({ embedded = false }) {
  const [params, setParams] = useSearchParams();
  const [local, setLocal] = useState('resumen');
  const { reset } = useDemo();
  const [tema, alternar] = useTema();
  const [abierto, setAbierto] = useState(false);
  const [consulta, setConsulta] = useState(null); // { citaId } | { pacienteId }
  const main = useRef(null);
  const s = embedded ? local : params.get('s');
  const seccion = NOMBRES[s] ? s : 'resumen';
  const ir = (id) => (embedded ? setLocal(id) : setParams(id === 'resumen' ? {} : { s: id }, { replace: false }));
  const abrirConsulta = (citaId, pacienteId) => setConsulta(citaId ? { citaId } : { pacienteId });

  useEffect(() => { main.current?.scrollTo?.(0, 0); if (!embedded) document.title = `${NOMBRES[seccion]} · Demo de Zensya`; }, [seccion, embedded]);
  useEffect(() => {
    if (!abierto) return undefined;
    const f = (e) => { if (e.key === 'Escape') setAbierto(false); };
    document.addEventListener('keydown', f); return () => document.removeEventListener('keydown', f);
  }, [abierto]);

  const pantalla = {
    resumen: <Overview ir={ir} />,
    agenda: <Agenda ir={ir} abrirConsulta={abrirConsulta} />,
    crm: <Crm />,
    pacientes: <Patients ir={ir} abrirConsulta={abrirConsulta} />,
    consulta: <Consultation seleccion={consulta} setSeleccion={setConsulta} ir={ir} />,
  }[seccion] ?? <Locked id={seccion} ir={ir} />;

  const btnHeader = 'inline-flex items-center gap-1.5 rounded-xl border border-(--zd-line) bg-(--zd-card) px-3 py-2 text-[12px] font-semibold text-(--zd-text) hover:bg-(--zd-mist)';
  return (
    <div className={`zd flex bg-(--zd-bg) font-body text-(--zd-text) ${embedded ? 'h-[clamp(560px,calc(100vh-150px),760px)] overflow-hidden rounded-2xl border border-(--zd-line) shadow-xl' : 'h-dvh'}`}>
      <a href="#zd-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-[#0b7a83]">Saltar al contenido</a>
      <aside className="hidden w-60 shrink-0 overflow-y-auto bg-[#19b3bc] lg:block dark:bg-[#0b6970]"><Menu_ seccion={seccion} ir={ir} embedded={embedded} /></aside>
      {abierto && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="Cerrar menú" className="absolute inset-0 bg-black/50" onClick={() => setAbierto(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 max-w-[85%] overflow-y-auto bg-[#19b3bc] dark:bg-[#0b6970]">
            <button type="button" aria-label="Cerrar menú" onClick={() => setAbierto(false)} className="absolute right-2 top-3 rounded-lg p-2 text-white hover:bg-white/15"><X size={18} /></button>
            <Menu_ seccion={seccion} ir={ir} embedded={embedded} onNavegar={() => setAbierto(false)} />
          </aside>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center gap-2 border-b border-(--zd-line) bg-(--zd-card) px-3 py-2.5 sm:px-5">
          <button type="button" onClick={() => setAbierto(true)} aria-label="Abrir menú" aria-expanded={abierto} className={`${btnHeader} lg:hidden`}><Menu size={16} aria-hidden="true" /></button>
          <p className="hidden rounded-full bg-(--zd-mist) px-3 py-1 text-[11px] font-semibold text-(--zd-brand-text) sm:block" role="note">Demo con datos de ejemplo</p>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => { if (window.confirm('¿Reiniciar la demo? Se perderán los cambios que hiciste.')) { reset(); setConsulta(null); } }} className={btnHeader}><RotateCcw size={14} aria-hidden="true" /><span className="hidden sm:inline">Reiniciar demo</span><span className="sr-only sm:hidden">Reiniciar demo</span></button>
            <button type="button" onClick={alternar} aria-pressed={tema === 'dark'} aria-label={tema === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'} className={btnHeader}>{tema === 'dark' ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}</button>
            <Link to={site.rutas.contacto} className={`${btnHeader} max-md:!hidden`}>Solicitar demo guiada</Link>
            <a href={loginUrl} className="inline-flex items-center gap-1.5 rounded-xl bg-(--zd-deep) px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-(--zd-deeper)"><LogIn size={14} aria-hidden="true" />Ingresar<ExternalLink size={12} className="opacity-80" aria-hidden="true" /><span className="sr-only">(abre el software real)</span></a>
          </div>
        </header>
        <p className="border-b border-(--zd-line) bg-(--zd-mist) px-4 py-1.5 text-center text-[11px] font-semibold text-(--zd-brand-text) sm:hidden" role="note">Demo con datos de ejemplo</p>
        <main id="zd-main" ref={main} tabIndex={-1} className="flex-1 overflow-y-auto px-4 py-5 outline-none sm:px-6 sm:py-6">{pantalla}</main>
      </div>
    </div>
  );
}

export function DemoEmbed() {
  return <DemoProvider><Shell embedded /></DemoProvider>;
}

export default function DemoPage() {
  useEffect(() => { aplicarSeo({ path: '/demo' }); }, []);
  return <DemoProvider><Shell /></DemoProvider>;
}
