// Historial paciente: lista con búsqueda y ficha con las atenciones.
import { useMemo, useState } from 'react';
import { ChevronDown, Search, Stethoscope } from 'lucide-react';
import { MEDICOS, PREVISIONES } from '../data';
import { useDemo } from '../store';
import { Avatar, Btn, Card, PageTitle, SidePanel, fechaCorta, fieldCls, norm } from '../ui';

function Ficha({ paciente, onClose, onConsulta }) {
  const { state } = useDemo();
  const [abierta, setAbierta] = useState(paciente.atenciones[0]?.id);
  const citasFut = state.citas.filter((c) => c.pacienteId === paciente.id && c.estado !== 'CANCELLED' && c.estado !== 'COMPLETED').length;
  const med = (id) => MEDICOS.find((m) => m.id === id)?.nombre;
  return (
    <SidePanel titulo="Ficha del paciente" onClose={onClose}>
      <div className="flex items-center gap-3">
        <Avatar nombre={paciente.nombre} size={52} />
        <div><p className="text-base font-bold text-(--zd-text)">{paciente.nombre}</p><p className="text-[12px] text-(--zd-mute)">{paciente.edad} años · {paciente.sexo === 'F' ? 'Femenino' : 'Masculino'} · {paciente.rut}</p></div>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-(--zd-mist) p-3 text-[12px]">
        <div><dt className="text-(--zd-mute)">Previsión</dt><dd className="font-semibold text-(--zd-text)">{paciente.prevision}</dd></div>
        <div><dt className="text-(--zd-mute)">Teléfono</dt><dd className="font-semibold text-(--zd-text)">{paciente.telefono}</dd></div>
        <div><dt className="text-(--zd-mute)">Profesional</dt><dd className="font-semibold text-(--zd-text)">{med(paciente.medicoId)}</dd></div>
        <div><dt className="text-(--zd-mute)">Citas pendientes</dt><dd className="font-semibold text-(--zd-text)">{citasFut}</dd></div>
      </dl>
      <p className="mt-3 rounded-xl border border-(--zd-line) p-3 text-[12px] text-(--zd-text)"><span className="font-semibold">Nota clínica: </span>{paciente.nota}</p>
      <div className="mt-5 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold text-(--zd-text)">Atenciones ({paciente.atenciones.length})</h3>
        <Btn onClick={() => onConsulta(paciente.id)}><Stethoscope size={15} aria-hidden="true" />Nueva atención</Btn>
      </div>
      <ol className="mt-3 space-y-2 border-l-2 border-(--zd-line) pl-4">
        {paciente.atenciones.map((a) => (
          <li key={a.id} className="relative">
            <span className="absolute -left-[22px] top-3 h-2.5 w-2.5 rounded-full bg-[#19b3bc]" aria-hidden="true" />
            <button type="button" aria-expanded={abierta === a.id} onClick={() => setAbierta(abierta === a.id ? null : a.id)}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-(--zd-line) px-3 py-2 text-left hover:bg-(--zd-mist)">
              <span><span className="block text-[13px] font-semibold text-(--zd-text)">{a.motivo}</span><span className="block text-[11px] text-(--zd-mute)">{fechaCorta(a.fecha)} · {med(a.medicoId)}</span></span>
              <ChevronDown size={16} className={`shrink-0 text-(--zd-mute) transition-transform ${abierta === a.id ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {abierta === a.id && <p className="px-3 pb-1 pt-2 text-[12px] leading-relaxed text-(--zd-text)">{a.texto}</p>}
          </li>
        ))}
      </ol>
    </SidePanel>
  );
}

export default function Patients({ ir, abrirConsulta }) {
  const { state } = useDemo();
  const [q, setQ] = useState(''); const [prev, setPrev] = useState('todas'); const [sel, setSel] = useState(null);
  const lista = useMemo(() => state.pacientes.filter((p) => (prev === 'todas' || p.prevision === prev) && (!q || norm(`${p.nombre} ${p.rut}`).includes(norm(q)))), [state.pacientes, q, prev]);
  const actual = sel && state.pacientes.find((p) => p.id === sel);
  const med = (id) => MEDICOS.find((m) => m.id === id)?.nombre;
  const ultima = (p) => p.atenciones[0]?.fecha;
  return (
    <div>
      <PageTitle titulo="Historial paciente" sub="Busca un paciente y revisa su ficha y sus atenciones." />
      <div className="mb-3 flex flex-wrap gap-2">
        <div className="relative min-w-[200px] flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-(--zd-mute)" aria-hidden="true" />
          <input type="search" aria-label="Buscar paciente por nombre o RUT" placeholder="Buscar por nombre o RUT" value={q} onChange={(e) => setQ(e.target.value)} className={`${fieldCls} !pl-9`} />
        </div>
        <select aria-label="Filtrar por previsión" className={`${fieldCls} !w-auto`} value={prev} onChange={(e) => setPrev(e.target.value)}>
          <option value="todas">Todas las previsiones</option>{PREVISIONES.map((p) => <option key={p}>{p}</option>)}
        </select>
      </div>
      <Card className="overflow-hidden">
        <div className="hidden grid-cols-[2fr_1.2fr_1.4fr_1fr] gap-3 border-b border-(--zd-line) px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-(--zd-mute) md:grid">
          <span>Paciente</span><span>Previsión</span><span>Profesional</span><span>Última atención</span>
        </div>
        {lista.length === 0 && <p className="px-4 py-8 text-center text-[13px] text-(--zd-mute)" role="status">No hay pacientes que coincidan con la búsqueda.</p>}
        <ul className="divide-y divide-(--zd-line)">
          {lista.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => setSel(p.id)} className="grid w-full items-center gap-x-3 gap-y-1 px-4 py-3 text-left hover:bg-(--zd-mist) md:grid-cols-[2fr_1.2fr_1.4fr_1fr]">
                <span className="flex items-center gap-3"><Avatar nombre={p.nombre} size={34} /><span><span className="block text-[13px] font-semibold text-(--zd-text)">{p.nombre}</span><span className="block text-[11px] text-(--zd-mute)">{p.edad} años · {p.rut}</span></span></span>
                <span className="text-[12px] text-(--zd-text)">{p.prevision}</span>
                <span className="text-[12px] text-(--zd-text)">{med(p.medicoId)}</span>
                <span className="text-[12px] text-(--zd-mute)">{ultima(p) ? fechaCorta(ultima(p)) : '—'}</span>
              </button>
            </li>
          ))}
        </ul>
      </Card>
      {actual && <Ficha paciente={actual} onClose={() => setSel(null)} onConsulta={(id) => { abrirConsulta(null, id); setSel(null); ir('consulta'); }} />}
    </div>
  );
}
