// Estado en memoria de la demo: se reinicia con el botón "Reiniciar demo" y nunca sale del navegador.
import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import { crearCitas, crearLeads, crearPacientes, hoyDemo, iso } from './data';

const inicial = () => ({ citas: crearCitas(), pacientes: crearPacientes(), leads: crearLeads(), contador: 1000 });

function reducer(s, a) {
  switch (a.type) {
    case 'reset': return inicial();
    case 'cita/add': return { ...s, contador: s.contador + 1, citas: [...s.citas, { ...a.cita, id: `c${s.contador}` }] };
    case 'cita/patch': return { ...s, citas: s.citas.map((c) => (c.id === a.id ? { ...c, ...a.patch } : c)) };
    case 'lead/mover': return { ...s, leads: s.leads.map((l) => (l.id === a.id && l.etapa !== a.etapa ? { ...l, etapa: a.etapa, ultimo: iso(hoyDemo()), historial: [...l.historial, { fecha: iso(hoyDemo()), texto: `Movido a «${a.etiqueta}».` }] } : l)) };
    case 'lead/patch': return { ...s, leads: s.leads.map((l) => (l.id === a.id ? { ...l, ...a.patch } : l)) };
    case 'lead/nota': return { ...s, leads: s.leads.map((l) => (l.id === a.id ? { ...l, ultimo: iso(hoyDemo()), historial: [...l.historial, { fecha: iso(hoyDemo()), texto: a.texto }] } : l)) };
    case 'lead/add': return { ...s, contador: s.contador + 1, leads: [{ ...a.lead, id: `l${s.contador}`, ultimo: iso(hoyDemo()), historial: [{ fecha: iso(hoyDemo()), texto: 'Lead creado en la demo.' }] }, ...s.leads] };
    case 'atencion/add': return {
      ...s, contador: s.contador + 1,
      pacientes: s.pacientes.map((p) => (p.id === a.pacienteId ? { ...p, atenciones: [{ ...a.atencion, id: `a${s.contador}` }, ...p.atenciones] } : p)),
    };
    default: return s;
  }
}

const Ctx = createContext(null);

export function DemoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, inicial);
  const reset = useCallback(() => dispatch({ type: 'reset' }), []);
  const value = useMemo(() => ({ state, dispatch, reset }), [state, reset]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useDemo = () => useContext(Ctx);
