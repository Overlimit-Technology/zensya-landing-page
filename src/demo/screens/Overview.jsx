// Vista General: tarjetas e indicadores calculados con los datos en memoria.
import { useMemo } from 'react';
import { CalendarCheck, Users, Inbox, Wallet } from 'lucide-react';
import { addDays, ESTADOS_CITA, hoyDemo, iso, lunesDe, MEDICOS, VALOR_CONSULTA } from '../data';
import { useDemo } from '../store';
import { Badge, Card, PageTitle, clp, fechaLarga } from '../ui';

function Stat({ label, valor, nota, icon: Icon, destacada }) {
  return (
    <div className={`rounded-2xl p-4 shadow-sm sm:p-5 ${destacada ? 'bg-gradient-to-br from-[#19b3bc] to-[#0b7a83] text-white' : 'border border-(--zd-line) bg-(--zd-card)'}`}>
      <div className="flex items-center justify-between">
        <p className={`text-[11px] font-semibold uppercase tracking-wide ${destacada ? 'text-white/90' : 'text-(--zd-mute)'}`}>{label}</p>
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${destacada ? 'bg-white/20' : 'bg-(--zd-mist) text-(--zd-brand-text)'}`}><Icon size={16} aria-hidden="true" /></span>
      </div>
      <p className={`mt-3 text-2xl font-bold ${destacada ? '' : 'text-(--zd-text)'}`}>{valor}</p>
      <p className={`mt-1 text-[11px] ${destacada ? 'text-white/85' : 'text-(--zd-mute)'}`}>{nota}</p>
    </div>
  );
}

function Barras({ datos }) {
  const max = Math.max(1, ...datos.map((d) => d.v));
  return (
    <div role="img" aria-label={`Citas por día: ${datos.map((d) => `${d.l} ${d.v}`).join(', ')}`} className="flex h-44 items-end gap-2 sm:gap-3">
      {datos.map((d) => (
        <div key={d.l} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
          <span className="text-[11px] font-semibold text-(--zd-text)">{d.v}</span>
          <div className="w-full rounded-t-lg bg-gradient-to-t from-[#0b7a83] to-[#19b3bc] transition-[height] duration-500" style={{ height: `${Math.max(4, (d.v / max) * 100)}%`, opacity: d.hoy ? 1 : 0.55 }} />
          <span className={`text-[11px] ${d.hoy ? 'font-bold text-(--zd-brand-text)' : 'text-(--zd-mute)'}`}>{d.l}</span>
        </div>
      ))}
    </div>
  );
}

function Dona({ partes }) {
  const total = partes.reduce((a, p) => a + p.v, 0) || 1;
  const R = 52; const C = 2 * Math.PI * R; let acc = 0;
  return (
    <div className="flex flex-wrap items-center gap-5">
      <svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label={`Estados de citas: ${partes.map((p) => `${p.l} ${p.v}`).join(', ')}`}>
        <circle cx="70" cy="70" r={R} fill="none" stroke="var(--zd-line)" strokeWidth="16" />
        {partes.filter((p) => p.v).map((p) => {
          const len = (p.v / total) * C; const off = -acc; acc += len;
          return <circle key={p.l} cx="70" cy="70" r={R} fill="none" stroke={p.c} strokeWidth="16" strokeDasharray={`${len} ${C - len}`} strokeDashoffset={off} transform="rotate(-90 70 70)" />;
        })}
        <text x="70" y="68" textAnchor="middle" className="fill-(--zd-text)" style={{ fontSize: 22, fontWeight: 700 }}>{total}</text>
        <text x="70" y="86" textAnchor="middle" className="fill-(--zd-mute)" style={{ fontSize: 10 }}>citas</text>
      </svg>
      <ul className="space-y-1.5 text-[12px]">
        {partes.map((p) => (
          <li key={p.l} className="flex items-center gap-2 text-(--zd-text)"><span className="h-2.5 w-2.5 rounded-full" style={{ background: p.c }} />{p.l}<span className="ml-auto pl-3 font-semibold">{p.v}</span></li>
        ))}
      </ul>
    </div>
  );
}

const COLORES = { SCHEDULED: '#0ea5e9', CONFIRMED: '#14b8a6', COMPLETED: '#10b981', CANCELLED: '#94a3b8', NO_SHOW: '#f43f5e' };

export default function Overview({ ir }) {
  const { state } = useDemo();
  const hoy = hoyDemo(); const hoyIso = iso(hoy);
  const k = useMemo(() => {
    const lunes = lunesDe(hoy); const sem = Array.from({ length: 6 }, (_, i) => iso(addDays(lunes, i)));
    const delaSemana = state.citas.filter((c) => sem.includes(c.fecha));
    const delMes = state.citas.filter((c) => c.fecha.slice(0, 7) === hoyIso.slice(0, 7) && c.estado === 'COMPLETED');
    return {
      hoy: state.citas.filter((c) => c.fecha === hoyIso).sort((a, b) => a.hora.localeCompare(b.hora)),
      barras: sem.map((f, i) => ({ l: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'][i], v: delaSemana.filter((c) => c.fecha === f && c.estado !== 'CANCELLED').length, hoy: f === hoyIso })),
      estados: Object.keys(ESTADOS_CITA).map((e) => ({ l: ESTADOS_CITA[e].label, v: delaSemana.filter((c) => c.estado === e).length, c: COLORES[e] })),
      ingresos: delMes.reduce((a, c) => a + (VALOR_CONSULTA[c.medicoId] || 30000), 0),
      leadsNuevos: state.leads.filter((l) => l.etapa === 'nuevo').length,
    };
  }, [state.citas, state.leads, hoy, hoyIso]);
  const pac = (id) => state.pacientes.find((p) => p.id === id);
  const med = (id) => MEDICOS.find((m) => m.id === id);
  const confirmadas = k.hoy.filter((c) => c.estado === 'CONFIRMED' || c.estado === 'COMPLETED').length;

  return (
    <div>
      <PageTitle titulo="Vista General" sub={`Resumen de tu clínica · ${fechaLarga(hoyIso)}`} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <Stat destacada label="Citas de hoy" valor={k.hoy.length} nota={`${confirmadas} confirmadas o completadas`} icon={CalendarCheck} />
        <Stat label="Pacientes" valor={state.pacientes.length} nota="Con ficha en la demo" icon={Users} />
        <Stat label="Leads nuevos" valor={k.leadsNuevos} nota="Pendientes de contactar" icon={Inbox} />
        <Stat label="Ingresos del mes" valor={clp(k.ingresos)} nota="Atenciones completadas" icon={Wallet} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <h2 className="mb-4 font-display text-sm font-bold text-(--zd-text)">Citas de la semana</h2>
          <Barras datos={k.barras} />
        </Card>
        <Card className="p-5">
          <h2 className="mb-4 font-display text-sm font-bold text-(--zd-text)">Estado de las citas</h2>
          <Dona partes={k.estados} />
        </Card>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-(--zd-text)">Agenda de hoy</h2>
            <button type="button" onClick={() => ir('agenda')} className="text-[12px] font-semibold text-(--zd-brand-text) hover:underline">Ver agenda</button>
          </div>
          {k.hoy.length === 0 ? <p className="text-[13px] text-(--zd-mute)">No hay citas para hoy.</p> : (
            <ul className="divide-y divide-(--zd-line)">
              {k.hoy.slice(0, 6).map((c) => (
                <li key={c.id} className="flex items-center gap-3 py-2.5">
                  <span className="w-12 text-[13px] font-bold text-(--zd-brand-text)">{c.hora}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-(--zd-text)">{pac(c.pacienteId)?.nombre}</p>
                    <p className="truncate text-[12px] text-(--zd-mute)">{c.motivo} · {med(c.medicoId)?.nombre}</p>
                  </div>
                  <Badge estado={c.estado} />
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="p-5">
          <h2 className="mb-3 font-display text-sm font-bold text-(--zd-text)">Ocupación por profesional (hoy)</h2>
          <ul className="space-y-3">
            {MEDICOS.map((m) => {
              const n = k.hoy.filter((c) => c.medicoId === m.id).length; const pct = Math.min(100, n * 22);
              return (
                <li key={m.id}>
                  <div className="mb-1 flex justify-between text-[12px]"><span className="truncate font-medium text-(--zd-text)">{m.nombre}</span><span className="text-(--zd-mute)">{n} citas</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-(--zd-mist)" role="presentation"><div className="h-full rounded-full bg-[#19b3bc]" style={{ width: `${pct}%` }} /></div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </div>
  );
}
