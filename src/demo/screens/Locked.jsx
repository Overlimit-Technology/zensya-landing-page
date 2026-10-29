// Panel de las secciones que solo están en la versión completa.
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { site } from '../../lib/site';
import { SECCIONES_NO_DISPONIBLES } from '../data';
import { Btn, Card } from '../ui';

export default function Locked({ id, ir }) {
  const s = SECCIONES_NO_DISPONIBLES[id];
  return (
    <Card className="mx-auto mt-6 max-w-xl overflow-hidden text-center">
      <div className="bg-gradient-to-br from-[#19b3bc] to-[#0b7a83] px-6 py-8 text-white">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20"><Lock size={22} aria-hidden="true" /></span>
        <h1 className="mt-3 font-display text-xl font-bold">{s.titulo}</h1>
        <p className="mt-1 text-[13px] font-semibold text-white/90">Disponible en la versión completa</p>
      </div>
      <div className="px-6 py-6">
        <p className="text-[13px] leading-relaxed text-(--zd-text)">{s.texto}</p>
        <p className="mt-2 text-[12px] text-(--zd-mute)">Esta demo muestra solo las secciones principales, con datos de ejemplo.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link to={site.rutas.contacto} className="inline-flex items-center justify-center rounded-xl bg-(--zd-deep) px-4 py-2 text-[13px] font-semibold text-white hover:bg-(--zd-deeper)">Solicitar demo guiada</Link>
          <Btn variant="ghost" onClick={() => ir('resumen')}>Volver a Vista General</Btn>
        </div>
      </div>
    </Card>
  );
}
