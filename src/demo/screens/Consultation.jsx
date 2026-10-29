// Cita clínica: flujo por etapas simplificado. Al finalizar se agrega la atención a la ficha del paciente.
import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Stethoscope } from 'lucide-react';
import { ETAPAS_CONSULTA, hoyDemo, iso, MEDICOS, VALOR_CONSULTA } from '../data';
import { useDemo } from '../store';
import { Badge, Btn, Card, Field, PageTitle, clp, fieldCls } from '../ui';

const VACIO = { motivo: '', alergias: '', pa: '', fc: '', temp: '', sat: '', peso: '', examen: '', evolucion: '', diagnostico: '', indicaciones: '', pago: 'Tarjeta' };

function Lista({ onElegir, citas, pac }) {
  return (
    <>
      <PageTitle titulo="Cita clínica" sub="Elige una cita de hoy para iniciar la atención por etapas." />
      <Card className="divide-y divide-(--zd-line)">
        {citas.length === 0 && <p className="p-6 text-center text-[13px] text-(--zd-mute)">No hay citas pendientes hoy. Crea una en la Agenda.</p>}
        {citas.map((c) => (
          <div key={c.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
            <span className="w-12 text-[13px] font-bold text-(--zd-brand-text)">{c.hora}</span>
            <div className="min-w-0 flex-1"><p className="truncate text-[13px] font-semibold text-(--zd-text)">{pac(c.pacienteId)?.nombre}</p><p className="truncate text-[12px] text-(--zd-mute)">{c.motivo} · {MEDICOS.find((m) => m.id === c.medicoId)?.nombre}</p></div>
            <Badge estado={c.estado} />
            <Btn onClick={() => onElegir(c)}><Stethoscope size={15} aria-hidden="true" />Iniciar</Btn>
          </div>
        ))}
      </Card>
    </>
  );
}

export default function Consultation({ seleccion, setSeleccion, ir }) {
  const { state, dispatch } = useDemo();
  const hoyIso = iso(hoyDemo());
  const [etapa, setEtapa] = useState(0); const [f, setF] = useState(VACIO); const [fin, setFin] = useState(false);
  const pac = (id) => state.pacientes.find((p) => p.id === id);
  const pendientes = useMemo(() => state.citas.filter((c) => c.fecha === hoyIso && (c.estado === 'SCHEDULED' || c.estado === 'CONFIRMED')).sort((a, b) => a.hora.localeCompare(b.hora)), [state.citas, hoyIso]);
  const cita = seleccion?.citaId ? state.citas.find((c) => c.id === seleccion.citaId) : null;
  const paciente = pac(cita?.pacienteId ?? seleccion?.pacienteId);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const empezar = (c) => { setF({ ...VACIO, motivo: c.motivo }); setEtapa(0); setFin(false); setSeleccion({ citaId: c.id }); };

  if (!paciente) {
    // Si llegó desde la ficha del paciente sin cita, se crea una atención sin cita previa
    return <Lista citas={pendientes} pac={pac} onElegir={empezar} />;
  }
  const medico = MEDICOS.find((m) => m.id === (cita?.medicoId ?? paciente.medicoId));
  const valor = VALOR_CONSULTA[medico.id];
  const terminar = () => {
    dispatch({ type: 'atencion/add', pacienteId: paciente.id, atencion: { fecha: hoyIso, medicoId: medico.id, motivo: f.motivo || 'Consulta', texto: [f.evolucion, f.diagnostico && `Diagnóstico: ${f.diagnostico}.`, f.indicaciones && `Indicaciones: ${f.indicaciones}`].filter(Boolean).join(' ') || 'Atención registrada en la demo.' } });
    if (cita) dispatch({ type: 'cita/patch', id: cita.id, patch: { estado: 'COMPLETED' } });
    setFin(true);
  };

  if (fin) {
    return (
      <Card className="mx-auto max-w-lg p-8 text-center">
        <CheckCircle2 className="mx-auto text-emerald-500" size={48} aria-hidden="true" />
        <h1 className="mt-3 font-display text-xl font-bold text-(--zd-text)">Atención finalizada</h1>
        <p className="mt-1 text-[13px] text-(--zd-mute)" role="status">La atención de {paciente.nombre} se agregó a su ficha{cita ? ' y la cita quedó como completada' : ''}. Cobro registrado: {clp(valor)} ({f.pago.toLowerCase()}).</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Btn variant="ghost" onClick={() => { setSeleccion(null); setFin(false); }}>Atender otra cita</Btn>
          <Btn onClick={() => { setSeleccion(null); ir('pacientes'); }}>Ver historial</Btn>
        </div>
      </Card>
    );
  }

  const et = ETAPAS_CONSULTA[etapa];
  return (
    <div>
      <PageTitle titulo="Cita clínica" sub={`${paciente.nombre} · ${medico.nombre}${cita ? ` · ${cita.hora}` : ''}`}>
        <Btn variant="ghost" onClick={() => setSeleccion(null)}>Salir sin guardar</Btn>
      </PageTitle>
      <nav aria-label="Etapas de la atención" className="mb-4 overflow-x-auto">
        <ol className="flex min-w-max gap-2">
          {ETAPAS_CONSULTA.map((e, i) => (
            <li key={e.id}>
              <button type="button" onClick={() => setEtapa(i)} aria-current={i === etapa ? 'step' : undefined}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[12px] font-semibold ${i === etapa ? 'border-(--zd-deep) bg-(--zd-deep) text-white' : 'border-(--zd-line) bg-(--zd-card) text-(--zd-text) hover:bg-(--zd-mist)'}`}>
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${i === etapa ? 'bg-white/25' : i < etapa ? 'bg-emerald-500 text-white' : 'bg-(--zd-mist) text-(--zd-brand-text)'}`}>{i < etapa ? <Check size={12} aria-hidden="true" /> : i + 1}</span>{e.label}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <Card className="p-5">
        <h2 className="font-display text-base font-bold text-(--zd-text)">{et.label}</h2>
        <p className="mb-4 text-[13px] text-(--zd-mute)">{et.caption}</p>
        {et.id === 'recepcion' && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Motivo de consulta" className="sm:col-span-2"><input className={fieldCls} value={f.motivo} onChange={set('motivo')} /></Field>
            <Field label="Alergias"><input className={fieldCls} value={f.alergias} onChange={set('alergias')} placeholder="Ej: ninguna conocida" /></Field>
            <div className="rounded-xl bg-(--zd-mist) p-3 text-[12px] text-(--zd-text)"><p className="font-semibold">{paciente.nombre}</p><p className="text-(--zd-mute)">{paciente.edad} años · {paciente.prevision}</p><p className="mt-1">{paciente.nota}</p></div>
          </div>
        )}
        {et.id === 'vitales' && (
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Presión arterial (mmHg)"><input className={fieldCls} value={f.pa} onChange={set('pa')} placeholder="120/80" /></Field>
            <Field label="Frecuencia cardíaca (lpm)"><input className={fieldCls} inputMode="numeric" value={f.fc} onChange={set('fc')} placeholder="72" /></Field>
            <Field label="Temperatura (°C)"><input className={fieldCls} inputMode="decimal" value={f.temp} onChange={set('temp')} placeholder="36,6" /></Field>
            <Field label="Saturación (%)"><input className={fieldCls} inputMode="numeric" value={f.sat} onChange={set('sat')} placeholder="98" /></Field>
            <Field label="Peso (kg)"><input className={fieldCls} inputMode="decimal" value={f.peso} onChange={set('peso')} placeholder="70" /></Field>
          </div>
        )}
        {et.id === 'evaluacion' && (
          <div className="grid gap-3">
            <Field label="Examen físico"><textarea rows={3} className={fieldCls} value={f.examen} onChange={set('examen')} /></Field>
            <Field label="Evolución"><textarea rows={3} className={fieldCls} value={f.evolucion} onChange={set('evolucion')} /></Field>
          </div>
        )}
        {et.id === 'diagnostico' && (
          <div className="grid gap-3">
            <Field label="Diagnóstico"><input className={fieldCls} value={f.diagnostico} onChange={set('diagnostico')} /></Field>
            <Field label="Indicaciones y tratamiento"><textarea rows={3} className={fieldCls} value={f.indicaciones} onChange={set('indicaciones')} /></Field>
          </div>
        )}
        {et.id === 'cierre' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <dl className="space-y-1.5 text-[13px]">
              {[['Paciente', paciente.nombre], ['Profesional', medico.nombre], ['Motivo', f.motivo || '—'], ['Signos vitales', [f.pa && `PA ${f.pa}`, f.fc && `FC ${f.fc}`, f.temp && `${f.temp} °C`].filter(Boolean).join(' · ') || '—'], ['Diagnóstico', f.diagnostico || '—']].map(([k, v]) => (
                <div key={k} className="flex gap-2"><dt className="w-28 shrink-0 text-(--zd-mute)">{k}</dt><dd className="font-medium text-(--zd-text)">{v}</dd></div>
              ))}
            </dl>
            <div className="rounded-xl bg-(--zd-mist) p-4">
              <p className="text-[12px] text-(--zd-mute)">Valor de la atención</p><p className="text-2xl font-bold text-(--zd-text)">{clp(valor)}</p>
              <Field label="Medio de pago" className="mt-3"><select className={fieldCls} value={f.pago} onChange={set('pago')}>{['Tarjeta', 'Efectivo', 'Transferencia', 'Bono Fonasa'].map((p) => <option key={p}>{p}</option>)}</select></Field>
            </div>
          </div>
        )}
        <div className="mt-6 flex justify-between gap-2 border-t border-(--zd-line) pt-4">
          <Btn variant="ghost" disabled={etapa === 0} onClick={() => setEtapa(etapa - 1)}>Anterior</Btn>
          {etapa < ETAPAS_CONSULTA.length - 1 ? <Btn onClick={() => setEtapa(etapa + 1)}>Siguiente</Btn> : <Btn onClick={terminar}><Check size={16} aria-hidden="true" />Finalizar atención</Btn>}
        </div>
      </Card>
    </div>
  );
}
