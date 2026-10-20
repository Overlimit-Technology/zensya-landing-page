// Página de Seguridad (/seguridad): página de confianza, en tono claro y comercial. Cómo protegemos los datos.
// Coherente con las FAQ ("Seguridad de datos": AES-256, respaldos diarios, roles) y con la sección 6 de la
// Política de privacidad. No declara certificaciones (ISO 27001, SOC 2, HIPAA…): Zensya no tiene ninguna vigente.
// Los datos que faltan van como [COMPLETAR: …] y se ven resaltados en la página.
import * as Icons from 'lucide-react';
import { ArrowUpRight, Check, Mail, X } from 'lucide-react';
import PaginaInterna from '../../PaginaInterna';
import Completar from '../../Completar';
import { BLOQUE, TARJETA, TEXT_FX, words } from '../../fx-presets';
import { completar, site } from '../../../lib/site';
import './seguridad.css';

const Ico = ({ n, s = 22 }) => { const C = Icons[n] || Icons.Shield; return <C size={s} strokeWidth={1.8} aria-hidden="true" />; };

const RESUMEN = [
  { icon: 'LockKeyhole', titulo: 'Cifrado AES-256', texto: 'En los servidores y HTTPS en cada conexión.' },
  { icon: 'DatabaseBackup', titulo: 'Respaldos diarios', texto: 'Automáticos, para no perder información.' },
  { icon: 'UserCog', titulo: 'Acceso por roles', texto: 'Cada persona ve solo lo que necesita.' },
  { icon: 'Scale', titulo: 'Ley 19.628 y 21.719', texto: 'Trabajamos con la normativa chilena.' },
];

const SECCIONES = [
  ['cifrado', 'Cifrado'], ['respaldos', 'Respaldos'], ['roles', 'Roles'], ['infraestructura', 'Infraestructura'],
  ['cumplimiento', 'Cumplimiento'], ['tu-parte', 'Tu parte'], ['reportar', 'Reportar un problema'],
];

const ROLES = [
  {
    rol: 'Profesional (médico)', icon: 'Stethoscope',
    puede: ['Ver y editar la ficha clínica de sus pacientes', 'Registrar evoluciones, recetas y documentos', 'Ver su propia agenda'],
    no: ['Crear usuarios ni cambiar permisos', 'Cambiar la configuración de la clínica'],
  },
  {
    rol: 'Recepción', icon: 'CalendarCheck',
    puede: ['Agendar, mover y cancelar citas', 'Registrar pacientes y sus datos de contacto', 'Registrar pagos'],
    no: ['Leer el detalle clínico de las fichas', 'Crear usuarios ni cambiar permisos'],
  },
  {
    rol: 'Administración', icon: 'Building2',
    puede: ['Crear, desactivar y asignar roles a los usuarios', 'Configurar sedes, prestaciones e integraciones', 'Ver reportes de la clínica'],
    no: ['Ver datos de otras clínicas'],
  },
];

function Seccion({ id, icon, titulo, children }) {
  return (
    <section className="sg-sec" id={id} aria-labelledby={`${id}-t`} data-fx-inview={BLOQUE(0.1)}>
      <div className="sg-sec-head">
        <span className="sg-ico"><Ico n={icon} /></span>
        <h2 id={`${id}-t`}>{titulo}</h2>
      </div>
      <div className="sg-sec-body"><Completar>{children}</Completar></div>
    </section>
  );
}

function Contenido() {
  return (
    <section className="sg" data-framer-name="Seguridad">
      <header className="sg-hero">
        <div className="fx-int-tag sg-tag" data-fx-inview={TEXT_FX}><p className="framer-text">{words('Seguridad')}</p></div>
        <h1 className="sg-title" data-fx-inview={TEXT_FX}>{words('Los datos de tus pacientes, protegidos')}</h1>
        <p className="sg-sub" data-fx-inview={BLOQUE(0.2)}>
          La información de salud es un <b>dato sensible</b>: exige más cuidado que cualquier otro. Por eso la ciframos,
          la respaldamos todos los días y dejamos que cada persona de tu equipo vea solo lo que necesita para trabajar.
        </p>
        <div className="sg-shield" aria-hidden="true">
          <span className="sg-ring" /><span className="sg-ring is-2" /><span className="sg-ring is-3" />
          <span className="sg-shield-core"><Ico n="ShieldCheck" s={44} /></span>
        </div>
      </header>

      <ul className="sg-summary" aria-label="Resumen">
        {RESUMEN.map((r, i) => (
          <li key={r.titulo} data-fx-inview={TARJETA(i * 0.1)}>
            <span className="sg-ico"><Ico n={r.icon} /></span>
            <b>{r.titulo}</b><span>{r.texto}</span>
          </li>
        ))}
      </ul>

      <div className="sg-layout">
        <nav className="sg-toc" aria-label="En esta página">
          <p>En esta página</p>
          <ul>{SECCIONES.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ul>
        </nav>

        <div className="sg-content">
          <Seccion id="cifrado" icon="LockKeyhole" titulo="Cifrado en tránsito y en reposo">
            <div className="sg-grid2">
              <div className="sg-point"><h3>En tránsito</h3><p>Toda la comunicación entre tu navegador y Zensya viaja cifrada por HTTPS. La sesión se guarda en una cookie protegida que solo viaja por conexiones seguras y que el código de la página no puede leer.</p></div>
              <div className="sg-point"><h3>En reposo</h3><p>La información se almacena en servidores con cifrado AES-256. Las credenciales de las integraciones (por ejemplo, la conexión con WhatsApp) se cifran además dentro de la aplicación.</p></div>
            </div>
            <p>Las contraseñas nunca se guardan tal cual: se almacenan con <b>bcrypt</b>, un algoritmo que impide recuperarlas incluso para nuestro equipo.</p>
          </Seccion>

          <Seccion id="respaldos" icon="DatabaseBackup" titulo="Respaldos automáticos">
            <p>Hacemos <b>respaldos diarios automáticos</b> de la información de tu clínica, para que no pierdas datos ante un imprevisto.</p>
            <ul className="sg-list">
              <li>Tiempo que se conserva cada respaldo: {completar('retención de los respaldos')}</li>
              <li>Tiempo de recuperación ante una falla: {completar('plan y tiempo de recuperación')}</li>
            </ul>
            <p>Además, cuando eliminas un paciente que tiene información clínica, Zensya lo <b>desactiva</b> en vez de borrarlo, para que su historial no se pierda.</p>
          </Seccion>

          <Seccion id="roles" icon="UserCog" titulo="Control de acceso por roles">
            <p>Cada persona entra con su propio usuario y un rol que define qué puede ver y hacer. El acceso queda además limitado a la sede que le corresponde. Así funcionan los roles en una clínica típica:</p>
            <div className="sg-roles">
              {ROLES.map((r) => (
                <article key={r.rol} className="sg-role">
                  <h3><span className="sg-ico is-sm"><Ico n={r.icon} s={18} /></span>{r.rol}</h3>
                  <ul>{r.puede.map((t) => <li key={t} className="is-yes"><Check size={15} strokeWidth={2.6} aria-hidden="true" /><span className="sg-sr">Puede: </span>{t}</li>)}</ul>
                  <ul>{r.no.map((t) => <li key={t} className="is-no"><X size={15} strokeWidth={2.6} aria-hidden="true" /><span className="sg-sr">No puede: </span>{t}</li>)}</ul>
                </article>
              ))}
            </div>
            <p className="sg-note">{completar('confirmar los permisos exactos de cada rol en la plataforma')}</p>
          </Seccion>

          <Seccion id="infraestructura" icon="Server" titulo="Infraestructura y hosting">
            <p>Zensya funciona sobre proveedores de nube especializados para el hosting de la aplicación, la base de datos y el almacenamiento de archivos, con servidores principalmente en <b>Estados Unidos</b>. Cada proveedor accede solo a lo necesario para cumplir su función.</p>
            <p>Revisa la lista completa de proveedores y cómo se respalda la transferencia internacional de datos en la <a href={`${site.rutas.privacidad}#4-con-quien-compartimos-datos`}>Política de privacidad</a>.</p>
          </Seccion>

          <Seccion id="cumplimiento" icon="Scale" titulo="Cumplimiento normativo en Chile">
            <div className="sg-grid2">
              <div className="sg-point"><h3>Ley 19.628</h3><p>Es la ley vigente sobre protección de la vida privada. Trata los datos de salud como datos sensibles y exige resguardarlos con especial cuidado.</p></div>
              <div className="sg-point"><h3>Ley 21.719</h3><p>La nueva ley de protección de datos personales, cuya vigencia está prevista para el 1 de diciembre de 2026. Crea la Agencia de Protección de Datos Personales, amplía los derechos de las personas y refuerza los deberes de seguridad. Estamos preparando nuestros procesos para cumplirla.</p></div>
            </div>
            <div className="sg-split">
              <div><b>Tu clínica</b><span>Es la <em>responsable</em> de los datos de sus pacientes: decide para qué se usan.</span></div>
              <div><b>Zensya</b><span>Es el <em>encargado del tratamiento</em>: trata esos datos solo para prestarte el servicio.</span></div>
            </div>
            <p className="sg-note">{completar('procedimiento de notificación de brechas de seguridad')}</p>
          </Seccion>

          <Seccion id="tu-parte" icon="Users" titulo="Tu parte: buenas prácticas para tu equipo">
            <p>La seguridad se construye entre los dos. Desde tu clínica puedes:</p>
            <ul className="sg-checks">
              <li>Usar contraseñas largas y únicas, y no compartir usuarios entre personas.</li>
              <li>Desactivar el mismo día el usuario de quien deja tu equipo.</li>
              <li>Asignar a cada persona solo el rol que necesita.</li>
              <li>Cerrar sesión en computadores compartidos y mantener los equipos actualizados.</li>
              <li>Obtener los consentimientos de tus pacientes, por ejemplo, el de su representante legal cuando son menores de edad.</li>
            </ul>
            <div className="sg-soon">
              <b>En camino</b>
              <span>Estamos trabajando en el segundo factor de autenticación, el límite de intentos de inicio de sesión y la recuperación de contraseña. Mientras tanto, las contraseñas las restablece el administrador de tu clínica.</span>
            </div>
          </Seccion>

          <Seccion id="reportar" icon="Bug" titulo="Cómo reportar un problema de seguridad">
            <p>Si encontraste una vulnerabilidad o crees que alguien accedió a datos que no debía, escríbenos de inmediato. Incluye qué viste, dónde y cómo repetirlo. Por favor, no accedas a datos de terceros ni lo publiques antes de que lo resolvamos.</p>
            <p>Plazo de primera respuesta: {completar('plazo de respuesta a reportes de seguridad')}</p>
            <a className="sg-btn" href={`mailto:${site.email.security}?subject=${encodeURIComponent('Reporte de seguridad')}`}><Mail size={18} aria-hidden="true" />{site.email.security}</a>
          </Seccion>
        </div>
      </div>

      <div className="sg-end" data-fx-inview={BLOQUE(0.1)}>
        <div>
          <h2>¿Buscas el detalle legal?</h2>
          <p>Qué datos tratamos, con quién los compartimos y cómo ejercer tus derechos está en la Política de privacidad.</p>
        </div>
        <div className="sg-end-actions">
          <a className="sg-btn" href={site.rutas.privacidad}>Política de privacidad <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="sg-btn is-ghost" href={site.rutas.ayuda}>Centro de ayuda</a>
        </div>
      </div>
    </section>
  );
}

export default function PSeguridad() {
  return (
    <PaginaInterna>
      <Contenido />
    </PaginaInterna>
  );
}
