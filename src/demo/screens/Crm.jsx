// CRM: tablero kanban de leads (arrastrar y soltar) con detalle del lead.
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CANALES, COLUMNAS_CRM, PRIORIDADES, parseIso } from '../data';
import { useDemo } from '../store';
import { Btn, Card, Field, Modal, PageTitle, SidePanel, clp, fechaCorta, fieldCls } from '../ui';

const diasDesde = (s) => Math.max(0, Math.round((Date.now() - parseIso(s).getTime()) / 864e5));
const hace = (s) => { const d = diasDesde(s); return d === 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`; };
const CANAL_SIGLA = { instagram: 'IG', whatsapp: 'WA', web: 'WEB', referido: 'REF', telefono: 'TEL' };

function Tarjeta({ lead, color, onAbrir, onDrag, onEnd, arrastrando, onMover }) {
  const idx = COLUMNAS_CRM.findIndex((c) => c.id === lead.etapa);
  return (
    <div draggable onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', lead.id); onDrag(); }} onDragEnd={onEnd}
      className={`group relative overflow-hidden rounded-xl border border-(--zd-line) bg-(--zd-card) p-3.5 pl-4 shadow-sm transition hover:shadow-md ${arrastrando ? 'opacity-40' : ''}`}>
      <span className="absolute left-0 top-0 h-full w-1" style={{ background: color }} aria-hidden="true" />
      <button type="button" onClick={onAbrir} className="block w-full text-left">
        <span className="flex items-start justify-between gap-2">
          <span className="text-[13px] font-semibold leading-snug text-(--zd-text)">{lead.nombre}</span>
          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: PRIORIDADES[lead.prioridad].color }} title={`Prioridad ${PRIORIDADES[lead.prioridad].label.toLowerCase()}`} />
        </span>
        <span className="mt-0.5 block text-[12px] text-(--zd-mute)">{lead.interes}</span>
        <span className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="rounded bg-(--zd-mist) px-1.5 py-0.5 text-[10px] font-bold text-(--zd-brand-text)">{CANAL_SIGLA[lead.canal]}</span>
          {lead.etiquetas.map((t) => <span key={t} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-500/25 dark:text-slate-200">{t}</span>)}
        </span>
        <span className="mt-2 flex items-center justify-between text-[11px] text-(--zd-mute)"><span>{clp(lead.presupuesto)}</span><span>{hace(lead.ultimo)}</span></span>
      </button>
      <div className="mt-2 flex gap-1.5 border-t border-(--zd-line) pt-2 lg:hidden">
        <button type="button" disabled={idx === 0} onClick={() => onMover(COLUMNAS_CRM[idx - 1])} className="flex-1 rounded-lg border border-(--zd-line) py-1 text-[11px] font-semibold text-(--zd-text) disabled:opacity-40">← Anterior</button>
        <button type="button" disabled={idx === COLUMNAS_CRM.length - 1} onClick={() => onMover(COLUMNAS_CRM[idx + 1])} className="flex-1 rounded-lg border border-(--zd-line) py-1 text-[11px] font-semibold text-(--zd-text) disabled:opacity-40">Siguiente →</button>
      </div>
    </div>
  );
}

function Detalle({ lead, onClose }) {
  const { dispatch } = useDemo();
  const [nota, setNota] = useState('');
  const col = COLUMNAS_CRM.find((c) => c.id === lead.etapa);
  return (
    <SidePanel titulo="Detalle del lead" onClose={onClose}>
      <p className="text-lg font-bold text-(--zd-text)">{lead.nombre}</p>
      <p className="text-[13px] text-(--zd-mute)">{lead.interes}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Field label="Etapa"><select className={fieldCls} value={lead.etapa} onChange={(e) => dispatch({ type: 'lead/mover', id: lead.id, etapa: e.target.value, etiqueta: COLUMNAS_CRM.find((c) => c.id === e.target.value).label })}>{COLUMNAS_CRM.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</select></Field>
        <Field label="Prioridad"><select className={fieldCls} value={lead.prioridad} onChange={(e) => dispatch({ type: 'lead/patch', id: lead.id, patch: { prioridad: e.target.value } })}>{Object.entries(PRIORIDADES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></Field>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-3 rounded-xl bg-(--zd-mist) p-3 text-[12px]">
        <div><dt className="text-(--zd-mute)">Canal</dt><dd className="font-semibold text-(--zd-text)">{CANALES[lead.canal]}</dd></div>
        <div><dt className="text-(--zd-mute)">Presupuesto estimado</dt><dd className="font-semibold text-(--zd-text)">{clp(lead.presupuesto)}</dd></div>
        <div><dt className="text-(--zd-mute)">Último contacto</dt><dd className="font-semibold text-(--zd-text)">{hace(lead.ultimo)}</dd></div>
        <div><dt className="text-(--zd-mute)">Estado actual</dt><dd className="font-semibold" style={{ color: col.color }}>{col.label}</dd></div>
      </dl>
      <h3 className="mb-2 mt-5 font-display text-sm font-bold text-(--zd-text)">Historial</h3>
      <ol className="space-y-2.5 border-l-2 border-(--zd-line) pl-4">
        {[...lead.historial].reverse().map((h, i) => (
          <li key={i} className="relative text-[12px]"><span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-[#19b3bc]" aria-hidden="true" /><span className="block text-(--zd-mute)">{fechaCorta(h.fecha)}</span><span className="text-(--zd-text)">{h.texto}</span></li>
        ))}
      </ol>
      <form className="mt-5 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (nota.trim()) { dispatch({ type: 'lead/nota', id: lead.id, texto: nota.trim() }); setNota(''); } }}>
        <input className={fieldCls} aria-label="Agregar una nota" placeholder="Agregar una nota…" value={nota} onChange={(e) => setNota(e.target.value)} maxLength={200} />
        <Btn type="submit" disabled={!nota.trim()}>Agregar</Btn>
      </form>
    </SidePanel>
  );
}

function NuevoLead({ onClose }) {
  const { dispatch } = useDemo();
  const [f, setF] = useState({ nombre: '', interes: '', canal: 'whatsapp', prioridad: 'media', presupuesto: 40000 });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  return (
    <Modal titulo="Nuevo lead" onClose={onClose}>
      <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); dispatch({ type: 'lead/add', lead: { ...f, presupuesto: Number(f.presupuesto) || 0, etapa: 'nuevo', etiquetas: [] } }); onClose(); }}>
        <Field label="Nombre" className="sm:col-span-2"><input className={fieldCls} value={f.nombre} onChange={set('nombre')} required maxLength={60} /></Field>
        <Field label="Interés" className="sm:col-span-2"><input className={fieldCls} value={f.interes} onChange={set('interes')} placeholder="Ej: Control pediátrico" required maxLength={80} /></Field>
        <Field label="Canal"><select className={fieldCls} value={f.canal} onChange={set('canal')}>{Object.entries(CANALES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
        <Field label="Prioridad"><select className={fieldCls} value={f.prioridad} onChange={set('prioridad')}>{Object.entries(PRIORIDADES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></Field>
        <div className="mt-1 flex justify-end gap-2 sm:col-span-2"><Btn variant="ghost" onClick={onClose}>Cancelar</Btn><Btn type="submit">Crear lead</Btn></div>
      </form>
    </Modal>
  );
}

export default function Crm() {
  const { state, dispatch } = useDemo();
  const [drag, setDrag] = useState(null); const [sobre, setSobre] = useState(null);
  const [sel, setSel] = useState(null); const [nuevo, setNuevo] = useState(false);
  const mover = (id, col) => dispatch({ type: 'lead/mover', id, etapa: col.id, etiqueta: col.label });
  const actual = sel && state.leads.find((l) => l.id === sel);
  const total = state.leads.reduce((a, l) => a + l.presupuesto, 0);
  return (
    <div>
      <PageTitle titulo="CRM" sub={`${state.leads.length} leads · ${clp(total)} en oportunidades. Arrastra las tarjetas entre columnas.`}>
        <Btn onClick={() => setNuevo(true)}><Plus size={16} aria-hidden="true" />Nuevo lead</Btn>
      </PageTitle>
      <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
        {COLUMNAS_CRM.map((col) => {
          const items = state.leads.filter((l) => l.etapa === col.id);
          return (
            <section key={col.id} aria-label={`${col.label}: ${items.length} leads`}
              onDragOver={(e) => { if (drag) { e.preventDefault(); setSobre(col.id); } }} onDragLeave={() => setSobre((s) => (s === col.id ? null : s))}
              onDrop={(e) => { e.preventDefault(); if (drag) mover(drag, col); setDrag(null); setSobre(null); }}
              className={`w-[270px] shrink-0 snap-start rounded-2xl border p-2.5 transition-colors lg:min-w-0 lg:flex-1 ${sobre === col.id ? 'border-[#19b3bc] bg-(--zd-mist)' : 'border-(--zd-line) bg-(--zd-bg-soft)'}`}>
              <h2 className="mb-2.5 flex items-center gap-2 px-1.5 text-[12px] font-bold text-(--zd-text)"><span className="h-2.5 w-2.5 rounded-full" style={{ background: col.color }} />{col.label}<span className="ml-auto rounded-full bg-(--zd-card) px-2 py-0.5 text-[11px] font-semibold text-(--zd-mute)">{items.length}</span></h2>
              <div className="space-y-2.5">
                {items.map((l) => <Tarjeta key={l.id} lead={l} color={col.color} arrastrando={drag === l.id} onAbrir={() => setSel(l.id)} onDrag={() => setDrag(l.id)} onEnd={() => { setDrag(null); setSobre(null); }} onMover={(c) => mover(l.id, c)} />)}
                {items.length === 0 && <Card className="border-dashed px-3 py-6 text-center text-[12px] text-(--zd-mute)">Suelta un lead aquí</Card>}
              </div>
            </section>
          );
        })}
      </div>
      {actual && <Detalle lead={actual} onClose={() => setSel(null)} />}
      {nuevo && <NuevoLead onClose={() => setNuevo(false)} />}
    </div>
  );
}
