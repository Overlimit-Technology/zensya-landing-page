// Agenda: semana (escritorio) o día (celular). Crear cita, cambiar estado y mover (arrastrando o desde el detalle).
import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Stethoscope } from 'lucide-react';
import { addDays, ESTADOS_CITA, hoyDemo, iso, lunesDe, MEDICOS, MOTIVOS, parseIso } from '../data';
import { useDemo } from '../store';
import { Badge, Btn, Field, Modal, PageTitle, fechaLarga, fieldCls, finCita } from '../ui';

const H0 = 8; const H1 = 19; const FILA = 40; // píxeles por 30 minutos
const SLOTS = Array.from({ length: (H1 - H0) * 2 }, (_, i) => `${String(H0 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`);
const minutos = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

const COLOR = {
  SCHEDULED: 'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-100',
  CONFIRMED: 'border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-400/40 dark:bg-teal-500/15 dark:text-teal-100',
  COMPLETED: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-100',
  CANCELLED: 'border-slate-300 bg-slate-100 text-slate-600 line-through dark:border-slate-500/40 dark:bg-slate-500/15 dark:text-slate-300',
  NO_SHOW: 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-400/40 dark:bg-rose-500/15 dark:text-rose-100',
};

function useCelular() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    const q = window.matchMedia('(max-width: 767px)'); const f = () => setM(q.matches);
    q.addEventListener('change', f); return () => q.removeEventListener('change', f);
  }, []);
  return m;
}

// Reparte en "carriles" las citas que se solapan dentro de un mismo día
function carriles(lista) {
  const orden = [...lista].sort((a, b) => minutos(a.hora) - minutos(b.hora));
  const fin = []; const res = new Map();
  for (const c of orden) {
    let i = fin.findIndex((f) => f <= minutos(c.hora));
    if (i < 0) { i = fin.length; }
    fin[i] = minutos(c.hora) + c.dur; res.set(c.id, i);
  }
  return { carril: res, total: Math.max(1, fin.length) };
}

function FormCita({ inicial, onGuardar, onCancelar }) {
  const { state } = useDemo();
  const [f, setF] = useState({ pacienteId: state.pacientes[0].id, medicoId: 'm1', fecha: inicial.fecha, hora: inicial.hora, dur: 30, motivo: MOTIVOS[0], ...inicial });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: k === 'dur' ? Number(e.target.value) : e.target.value }));
  const choque = state.citas.some((c) => c.fecha === f.fecha && c.medicoId === f.medicoId && c.estado !== 'CANCELLED' && minutos(c.hora) < minutos(f.hora) + f.dur && minutos(f.hora) < minutos(c.hora) + c.dur);
  return (
    <form onSubmit={(e) => { e.preventDefault(); onGuardar({ ...f, estado: 'SCHEDULED' }); }} className="grid gap-3 sm:grid-cols-2">
      <Field label="Paciente" className="sm:col-span-2"><select className={fieldCls} value={f.pacienteId} onChange={set('pacienteId')}>{state.pacientes.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}</select></Field>
      <Field label="Profesional"><select className={fieldCls} value={f.medicoId} onChange={set('medicoId')}>{MEDICOS.map((m) => <option key={m.id} value={m.id}>{m.nombre} · {m.esp}</option>)}</select></Field>
      <Field label="Motivo"><select className={fieldCls} value={f.motivo} onChange={set('motivo')}>{MOTIVOS.map((m) => <option key={m}>{m}</option>)}</select></Field>
      <Field label="Fecha"><input type="date" className={fieldCls} value={f.fecha} onChange={set('fecha')} required /></Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Hora"><select className={fieldCls} value={f.hora} onChange={set('hora')}>{SLOTS.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Duración"><select className={fieldCls} value={f.dur} onChange={set('dur')}>{[30, 45, 60].map((d) => <option key={d} value={d}>{d} min</option>)}</select></Field>
      </div>
      {choque && <p role="status" className="text-[12px] font-medium text-amber-700 sm:col-span-2 dark:text-amber-300">Ese profesional ya tiene una cita en ese horario. En la demo igual puedes guardarla.</p>}
      <div className="mt-1 flex justify-end gap-2 sm:col-span-2"><Btn variant="ghost" onClick={onCancelar}>Cancelar</Btn><Btn type="submit">Crear cita</Btn></div>
    </form>
  );
}

function Detalle({ cita, onClose, onConsulta }) {
  const { state, dispatch } = useDemo();
  const p = state.pacientes.find((x) => x.id === cita.pacienteId); const m = MEDICOS.find((x) => x.id === cita.medicoId);
  const [mover, setMover] = useState({ fecha: cita.fecha, hora: cita.hora });
  const cambiado = mover.fecha !== cita.fecha || mover.hora !== cita.hora;
  const patch = (x) => dispatch({ type: 'cita/patch', id: cita.id, patch: x });
  return (
    <Modal titulo="Detalle de la cita" onClose={onClose}>
      <div className="space-y-4">
        <div>
          <p className="text-base font-bold text-(--zd-text)">{p?.nombre}</p>
          <p className="text-[13px] text-(--zd-mute)">{cita.motivo} · {m?.nombre} · {m?.box}</p>
          <p className="mt-1 text-[13px] text-(--zd-text) first-letter:uppercase">{fechaLarga(cita.fecha)}, {cita.hora} a {finCita(cita.hora, cita.dur)}</p>
        </div>
        <div>
          <p className="mb-1.5 text-[12px] font-semibold text-(--zd-mute)">Estado</p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Cambiar estado">
            {Object.entries(ESTADOS_CITA).map(([k, v]) => (
              <button key={k} type="button" aria-pressed={cita.estado === k} onClick={() => patch({ estado: k })}
                className={`rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors ${cita.estado === k ? 'border-(--zd-deep) bg-(--zd-deep) text-white' : 'border-(--zd-line) text-(--zd-text) hover:bg-(--zd-mist)'}`}>{v.label}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-[12px] font-semibold text-(--zd-mute)">Mover a otro horario</p>
          <div className="flex flex-wrap items-end gap-2">
            <input type="date" aria-label="Nueva fecha" className={`${fieldCls} !w-auto`} value={mover.fecha} onChange={(e) => setMover((x) => ({ ...x, fecha: e.target.value }))} />
            <select aria-label="Nueva hora" className={`${fieldCls} !w-auto`} value={mover.hora} onChange={(e) => setMover((x) => ({ ...x, hora: e.target.value }))}>{SLOTS.map((s) => <option key={s}>{s}</option>)}</select>
            <Btn variant="ghost" disabled={!cambiado || !mover.fecha} onClick={() => { patch({ ...mover, estado: cita.estado === 'CANCELLED' ? 'SCHEDULED' : cita.estado }); onClose(); }}>Mover</Btn>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-(--zd-line) pt-3">
          <Btn variant="danger" onClick={() => { patch({ estado: 'CANCELLED' }); onClose(); }}>Cancelar cita</Btn>
          <Btn onClick={() => onConsulta(cita.id)}><Stethoscope size={15} aria-hidden="true" />Iniciar cita clínica</Btn>
        </div>
      </div>
    </Modal>
  );
}

export default function Agenda({ ir, abrirConsulta }) {
  const { state, dispatch } = useDemo();
  const celular = useCelular();
  const hoy = hoyDemo(); const hoyIso = iso(hoy);
  const [ancla, setAncla] = useState(hoyIso);
  const [medico, setMedico] = useState('todos');
  const [modal, setModal] = useState(null);
  const [arrastrando, setArrastrando] = useState(null);

  const lunes = lunesDe(parseIso(ancla));
  const dias = celular ? [parseIso(ancla)] : Array.from({ length: 6 }, (_, i) => addDays(lunes, i));
  const mueve = (n) => setAncla(iso(addDays(parseIso(ancla), celular ? n : n * 7)));
  const citas = useMemo(() => state.citas.filter((c) => medico === 'todos' || c.medicoId === medico), [state.citas, medico]);
  const pac = (id) => state.pacientes.find((p) => p.id === id)?.nombre ?? '';
  const titulo = celular ? fechaLarga(ancla) : `${dias[0].toLocaleDateString('es-CL', { day: 'numeric', month: 'short' })} – ${dias[5].toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' })}`;
  const sel = modal?.id ? state.citas.find((c) => c.id === modal.id) : null;

  const soltar = (fecha, hora) => {
    if (!arrastrando) return;
    dispatch({ type: 'cita/patch', id: arrastrando, patch: { fecha, hora } });
    setArrastrando(null);
  };

  return (
    <div>
      <PageTitle titulo="Agenda" sub="Crea, mueve y cambia el estado de las citas. Prueba arrastrando una cita a otro horario.">
        <Btn onClick={() => setModal({ tipo: 'nueva', fecha: hoyIso, hora: '09:00' })}><Plus size={16} aria-hidden="true" />Nueva cita</Btn>
      </PageTitle>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1">
          <button type="button" aria-label={celular ? 'Día anterior' : 'Semana anterior'} onClick={() => mueve(-1)} className="rounded-lg border border-(--zd-line) bg-(--zd-card) p-2 text-(--zd-text) hover:bg-(--zd-mist)"><ChevronLeft size={16} /></button>
          <button type="button" onClick={() => setAncla(hoyIso)} className="rounded-lg border border-(--zd-line) bg-(--zd-card) px-3 py-2 text-[12px] font-semibold text-(--zd-text) hover:bg-(--zd-mist)">Hoy</button>
          <button type="button" aria-label={celular ? 'Día siguiente' : 'Semana siguiente'} onClick={() => mueve(1)} className="rounded-lg border border-(--zd-line) bg-(--zd-card) p-2 text-(--zd-text) hover:bg-(--zd-mist)"><ChevronRight size={16} /></button>
        </div>
        <p className="text-[13px] font-semibold text-(--zd-text) first-letter:uppercase" aria-live="polite">{titulo}</p>
        <select aria-label="Filtrar por profesional" className={`${fieldCls} ml-auto !w-auto`} value={medico} onChange={(e) => setMedico(e.target.value)}>
          <option value="todos">Todos los profesionales</option>{MEDICOS.map((m) => <option key={m.id} value={m.id}>{m.nombre}</option>)}
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-(--zd-line) bg-(--zd-card)">
        <div className="min-w-[320px]" style={{ minWidth: celular ? undefined : 720 }}>
          <div className="grid border-b border-(--zd-line)" style={{ gridTemplateColumns: `48px repeat(${dias.length}, 1fr)` }}>
            <div />
            {dias.map((d) => {
              const esHoy = iso(d) === hoyIso;
              return <div key={iso(d)} className={`px-2 py-2 text-center text-[12px] font-semibold ${esHoy ? 'text-(--zd-brand-text)' : 'text-(--zd-mute)'}`}>{DIAS[(d.getDay() + 6) % 7]} <span className={`ml-0.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 ${esHoy ? 'bg-(--zd-deep) text-white' : 'text-(--zd-text)'}`}>{d.getDate()}</span></div>;
            })}
          </div>
          <div className="grid" style={{ gridTemplateColumns: `48px repeat(${dias.length}, 1fr)` }}>
            <div>{SLOTS.map((s, i) => <div key={s} style={{ height: FILA }} className="pr-1.5 text-right text-[10px] text-(--zd-mute)">{i % 2 === 0 ? s : ''}</div>)}</div>
            {dias.map((d) => {
              const fecha = iso(d);
              const delDia = citas.filter((c) => c.fecha === fecha);
              const { carril, total } = carriles(delDia);
              return (
                <div key={fecha} className="relative border-l border-(--zd-line)">
                  {SLOTS.map((s, i) => (
                    <button key={s} type="button" tabIndex={-1} aria-label={`Crear cita el ${fechaLarga(fecha)} a las ${s}`} style={{ height: FILA }}
                      onClick={() => setModal({ tipo: 'nueva', fecha, hora: s })}
                      onDragOver={(e) => { if (arrastrando) e.preventDefault(); }} onDrop={(e) => { e.preventDefault(); soltar(fecha, s); }}
                      className={`block w-full border-t ${i % 2 ? 'border-dashed' : ''} border-(--zd-line) hover:bg-(--zd-mist)`} />
                  ))}
                  {delDia.map((c) => {
                    const top = ((minutos(c.hora) - H0 * 60) / 30) * FILA; const h = (c.dur / 30) * FILA - 2; const w = 100 / total;
                    if (top < 0 || top >= SLOTS.length * FILA) return null;
                    return (
                      <button key={c.id} type="button" draggable onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', c.id); setArrastrando(c.id); }} onDragEnd={() => setArrastrando(null)}
                        onClick={() => setModal({ tipo: 'detalle', id: c.id })} aria-label={`${c.hora} ${pac(c.pacienteId)}, ${ESTADOS_CITA[c.estado].label}`}
                        style={{ top, height: h, left: `calc(${carril.get(c.id) * w}% + 2px)`, width: `calc(${w}% - 4px)` }}
                        className={`absolute cursor-grab overflow-hidden rounded-lg border px-1.5 py-1 text-left text-[11px] leading-tight shadow-sm transition-shadow hover:shadow-md active:cursor-grabbing ${COLOR[c.estado]} ${arrastrando === c.id ? 'opacity-40' : ''}`}>
                        <span className="block font-bold">{c.hora}</span><span className="block truncate font-medium">{pac(c.pacienteId)}</span>
                        {h > 40 && <span className="block truncate opacity-80">{c.motivo}</span>}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-3 text-[11px] text-(--zd-mute)">{Object.entries(ESTADOS_CITA).map(([k]) => <li key={k}><Badge estado={k} /></li>)}</ul>

      {modal?.tipo === 'nueva' && (
        <Modal titulo="Nueva cita" onClose={() => setModal(null)} ancho="max-w-xl">
          <FormCita inicial={{ fecha: modal.fecha, hora: modal.hora }} onCancelar={() => setModal(null)}
            onGuardar={(cita) => { dispatch({ type: 'cita/add', cita }); setAncla(cita.fecha); setModal(null); }} />
        </Modal>
      )}
      {sel && <Detalle cita={sel} onClose={() => setModal(null)} onConsulta={(id) => { setModal(null); abrirConsulta(id); ir('consulta'); }} />}
    </div>
  );
}
