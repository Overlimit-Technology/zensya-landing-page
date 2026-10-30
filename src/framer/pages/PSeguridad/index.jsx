// Página de Seguridad (/seguridad): página de confianza, en tono claro y comercial. Cómo protegemos los datos.
// Cada afirmación se revisó contra el código de la plataforma (octubre 2026) y coincide con la Política de privacidad
// (secciones 7 a 11), el Acuerdo de tratamiento de datos (cláusulas 9 y 11, Anexos 1 y 2) y los Términos (secciones 12 y 13).
// Si cambia la plataforma o un proveedor, actualiza esta página y esos documentos a la vez.
// No declara certificaciones (ISO 27001, SOC 2, HIPAA…): Zensya no tiene ninguna vigente.
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ArrowUpRight, Check, Mail, X } from 'lucide-react';
import PaginaInterna from '../../PaginaInterna';
import Completar from '../../Completar';
import { BLOQUE, TARJETA, TEXT_FX, words } from '../../fx-presets';
import { site } from '../../../lib/site';
import './seguridad.css';

const Ico = ({ n, s = 22 }) => { const C = Icons[n] || Icons.Shield; return <C size={s} strokeWidth={1.8} aria-hidden="true" />; };

const RESUMEN = [
  { icon: 'LockKeyhole', titulo: 'Cifrado', texto: <>HTTPS en cada conexión y <span className="sg-nw">AES-256</span> en la base de datos.</> },
  { icon: 'DatabaseBackup', titulo: 'Respaldos automáticos', texto: 'Con restauración a un momento anterior.' },
  { icon: 'UserCog', titulo: 'Acceso por rol y sede', texto: 'Cada persona ve solo lo que su rol permite.' },
  { icon: 'Scale', titulo: 'Normativa chilena', texto: 'Leyes 19.628, 21.719, 20.584 y 21.663.' },
];

const SECCIONES = [
  ['cifrado', 'Cifrado'], ['accesos', 'Accesos'], ['roles', 'Roles'], ['respaldos', 'Respaldos'], ['ia', 'Inteligencia artificial'],
  ['infraestructura', 'Infraestructura'], ['incidentes', 'Incidentes'], ['tus-datos', 'Tus datos'], ['cumplimiento', 'Cumplimiento'],
  ['tu-parte', 'Tu parte'], ['reportar', 'Reportar un problema'],
];

// Permisos de cada rol en la plataforma (los aplica la API de app.zensya.cl)
const ROLES = [
  {
    rol: 'Profesional', icon: 'Stethoscope',
    puede: ['Ver y editar la ficha clínica', 'Iniciar y cerrar consultas', 'Usar los borradores de evolución con IA', 'Ver su agenda y sus indicadores'],
    no: ['Crear usuarios ni cambiar roles', 'Cambiar la configuración de la clínica'],
  },
  {
    rol: 'Recepción', icon: 'CalendarCheck',
    puede: ['Agendar, mover y cancelar citas, y marcar llegadas', 'Registrar pacientes y sus datos de contacto', 'Manejar la caja diaria y los pagos', 'Atender el inbox del CRM'],
    no: ['Leer la ficha clínica o el detalle de las consultas', 'Crear usuarios ni cambiar roles'],
  },
  {
    rol: 'Administración', icon: 'Building2',
    puede: ['Crear y dar de baja usuarios, y asignar roles', 'Configurar la clínica, la agenda en línea, las plantillas y las integraciones', 'Ver reportes, caja y pagos a profesionales', 'Consultar las fichas clínicas'],
    no: ['Editar la ficha clínica', 'Ver datos de clínicas a las que no pertenece'],
  },
];

// Los mismos de la sección 8 de la Política de privacidad y del Anexo 2 del Acuerdo de tratamiento de datos
const PROVEEDORES = [
  ['Vercel', 'Hosting de la plataforma y del sitio web', 'Estados Unidos'],
  ['Neon', 'Base de datos principal (PostgreSQL)', 'Estados Unidos'],
  ['MongoDB Atlas', 'Bandeja de mensajería del CRM', 'Región informada a solicitud'],
  ['Cloudinary', 'Archivos e imágenes', 'Estados Unidos'],
  ['Google', 'Correo transaccional e IA (API de Gemini)', 'Estados Unidos y otros países'],
  ['Meta Platforms', 'WhatsApp, Instagram y Messenger, si los conectas', 'Estados Unidos y otros países'],
];

// Cláusula 9 del Acuerdo de tratamiento de datos
const INCIDENTE = [
  ['Contenemos', 'Cortamos el problema de inmediato y guardamos la evidencia.'],
  ['Te avisamos', 'Primer aviso al administrador de tu clínica a más tardar 24 horas después de confirmarlo.'],
  ['Te informamos', 'Qué pasó, qué datos y cuántas personas se vieron afectadas, y qué medidas tomamos.'],
  ['Cerramos', 'Seguimiento hasta resolverlo e informe final del incidente.'],
];

// Calendario de salida: sección 12 de los Términos y cláusula 11 del Acuerdo de tratamiento de datos
const SALIDA = [
  ['Día 0', 'Termina el servicio y la cuenta queda en solo lectura.'],
  ['Días 0 a 60', 'Exportas toda tu información. Te lo recordamos los días 0, 30 y 55.'],
  ['Día 60', 'Eliminamos los datos de la plataforma.'],
  ['Día 150', 'Los datos ya no quedan en ningún respaldo.'],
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

// Lista de pasos (incidentes, numerados, y calendario de salida)
const Pasos = ({ items, etiqueta, numerado = false }) => (
  <ol className={`sg-steps${numerado ? ' is-num' : ''}`} aria-label={etiqueta}>
    {items.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
  </ol>
);

function Contenido() {
  return (
    <section className="sg" data-framer-name="Seguridad">
      <header className="sg-hero">
        <div className="fx-int-tag sg-tag" data-fx-inview={TEXT_FX}><p className="framer-text">{words('Seguridad')}</p></div>
        <h1 className="sg-title" data-fx-inview={TEXT_FX}>{words('Los datos de tus pacientes, protegidos')}</h1>
        <p className="sg-sub" data-fx-inview={BLOQUE(0.2)}>
          La información de salud es un <b>dato sensible</b>: exige más cuidado que cualquier otro. Por eso viaja y se guarda
          cifrada, se respalda de forma automática y cada persona de tu equipo ve solo lo que su rol le permite. Aquí te
          contamos cómo lo hacemos, qué estamos mejorando y qué hacemos si algo sale mal.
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
              <div className="sg-point"><h3>En tránsito</h3><p>Toda la comunicación entre tu navegador y Zensya viaja cifrada por HTTPS. Las conexiones entre la plataforma y sus proveedores, como la base de datos, también van cifradas.</p></div>
              <div className="sg-point"><h3>En reposo</h3><p>La base de datos y los archivos se guardan cifrados con AES-256 en la infraestructura de nuestros proveedores.</p></div>
            </div>
            <p>Las contraseñas nunca se guardan tal cual: se almacenan con <b>bcrypt</b>, un algoritmo que impide recuperarlas, incluso para nuestro equipo.</p>
          </Seccion>

          <Seccion id="accesos" icon="KeyRound" titulo="Cuentas, sesiones y registro de actividad">
            <ul className="sg-list">
              <li><b>Una cuenta por persona.</b> Al crear un usuario, la plataforma genera una contraseña temporal, la envía por correo y pide cambiarla en el primer ingreso.</li>
              <li><b>Sesiones que vencen solas</b> a las 8 horas. La sesión vive en una cookie protegida que solo viaja por conexiones seguras y que el código de la página no puede leer.</li>
              <li><b>Registro de auditoría</b> de los eventos clínicos relevantes: quién y cuándo inicia o cierra una consulta, anula o elimina una cita, o consulta datos por la API FHIR.</li>
              <li><b>Acceso interno restringido.</b> En Zensya solo un grupo reducido del equipo tiene acceso de administración a la plataforma, con deber de confidencialidad, y lo usa para operar el servicio y darte soporte.</li>
            </ul>
          </Seccion>

          <Seccion id="roles" icon="UserCog" titulo="Control de acceso por roles">
            <p>Cada persona entra con su propio usuario y un rol que define qué puede ver y hacer. El acceso queda además limitado a la clínica y a las sedes a las que pertenece.</p>
            <div className="sg-roles">
              {ROLES.map((r) => (
                <article key={r.rol} className="sg-role">
                  <h3><span className="sg-ico is-sm"><Ico n={r.icon} s={18} /></span>{r.rol}</h3>
                  <ul>{r.puede.map((t) => <li key={t} className="is-yes"><Check size={15} strokeWidth={2.6} aria-hidden="true" /><span className="sg-sr">Puede: </span>{t}</li>)}</ul>
                  <ul>{r.no.map((t) => <li key={t} className="is-no"><X size={15} strokeWidth={2.6} aria-hidden="true" /><span className="sg-sr">No puede: </span>{t}</li>)}</ul>
                </article>
              ))}
            </div>
          </Seccion>

          <Seccion id="respaldos" icon="DatabaseBackup" titulo="Respaldos y continuidad">
            <p>La base de datos principal guarda un <b>historial continuo de cambios</b>, que nos permite restaurarla a un momento anterior ante una falla o un error.</p>
            <ul className="sg-list">
              <li>Objetivos ante una falla grave: perder como máximo la <b>última hora</b> de información y volver a operar dentro de <b>24 horas</b>.</li>
              <li>Disponibilidad objetivo del <b>99,5 % mensual</b>. Las mantenciones se avisan con 48 horas de anticipación y, en lo posible, se hacen de noche.</li>
              <li>Los datos que eliminas desaparecen también de los respaldos dentro de 90 días.</li>
              <li>Cuando eliminas un paciente que tiene información clínica, Zensya lo <b>desactiva</b> en vez de borrarlo, para que su ficha no se pierda.</li>
            </ul>
          </Seccion>

          <Seccion id="ia" icon="Sparkles" titulo="Inteligencia artificial con resguardos">
            <p>Los módulos de IA son opcionales y solo envían datos al proveedor de IA cuando alguien los usa. En ese caso:</p>
            <ul className="sg-checks">
              <li>Antes de enviar un texto, la plataforma oculta automáticamente RUT, correos, teléfonos y números largos.</li>
              <li>En el dictado por voz, el audio se envía completo, con la instrucción de reemplazar nombres y datos de contacto por marcadores. Después volvemos a limpiar la transcripción.</li>
              <li>Usamos el servicio pagado de la API de Gemini, de Google, cuyas condiciones impiden usar estos datos para entrenar sus modelos.</li>
              <li><b>La IA propone y una persona decide:</b> nada se envía, se agenda ni se guarda en la ficha sin que alguien de tu equipo lo revise.</li>
            </ul>
            <p>Qué se envía en cada módulo está detallado en la sección 7 de la <Link to={site.rutas.privacidad}>Política de privacidad</Link>.</p>
          </Seccion>

          <Seccion id="infraestructura" icon="Server" titulo="Infraestructura y proveedores">
            <p>Zensya funciona sobre proveedores de nube especializados. Cada uno accede solo a lo necesario para su función y trata los datos según sus condiciones de protección de datos.</p>
            <ul className="sg-prov" aria-label="Proveedores">
              {PROVEEDORES.map(([p, uso, donde]) => <li key={p}><b>{p}</b><span>{uso}</span><small>{donde}</small></li>)}
            </ul>
            <p>Los datos de cada clínica están separados de los de las demás: en cada solicitud la plataforma valida a qué clínica y sede pertenece el usuario. Cómo se respalda la transferencia internacional de datos está en la sección 9 de la <Link to={site.rutas.privacidad}>Política de privacidad</Link>.</p>
          </Seccion>

          <Seccion id="incidentes" icon="Siren" titulo="Si ocurre un incidente">
            <p>Si detectamos una vulneración que afecte datos de tu clínica (una filtración, una pérdida o un acceso no autorizado), seguimos estos pasos:</p>
            <Pasos items={INCIDENTE} etiqueta="Qué hacemos ante un incidente" numerado />
            <p>Te entregamos la información que necesitas para informar a la Agencia de Protección de Datos Personales y, cuando corresponda, a tus pacientes. Si tu clínica es un prestador institucional de salud, la Ley 21.663 la considera un servicio esencial: te ayudamos a reportar al CSIRT Nacional dentro de los plazos que esa ley exige.</p>
          </Seccion>

          <Seccion id="tus-datos" icon="FolderOutput" titulo="Tus datos son tuyos">
            <p>Puedes exportar tu información cuando quieras: las fichas y los datos de pacientes en PDF, y los datos estructurados con la <b>API FHIR R4</b>, el estándar internacional de interoperabilidad en salud. Si dejas Zensya, este es el calendario:</p>
            <Pasos items={SALIDA} etiqueta="Calendario de salida" />
            <p>Si lo pides, te entregamos una constancia de eliminación. La ficha clínica debe conservarse al menos 15 años: por eso te devolvemos todo antes de borrar.</p>
          </Seccion>

          <Seccion id="cumplimiento" icon="Scale" titulo="Cumplimiento normativo en Chile">
            <div className="sg-grid2">
              <div className="sg-point"><h3>Leyes 19.628 y 21.719</h3><p>La Ley 19.628 protege hoy los datos personales y trata los de salud como sensibles. La Ley 21.719 la reforma, con vigencia prevista para el 1 de diciembre de 2026: crea la Agencia de Protección de Datos Personales, amplía los derechos de las personas y exige medidas de seguridad y aviso de vulneraciones. Nuestros documentos ya siguen sus reglas.</p></div>
              <div className="sg-point"><h3>Leyes 20.584 y 21.668</h3><p>Regulan los derechos de los pacientes y la ficha clínica: su reserva, quién puede verla y su conservación. La Ley 21.668 sumó la interoperabilidad entre prestadores, y por eso Zensya ofrece una API con el estándar HL7 FHIR R4.</p></div>
              <div className="sg-point"><h3>Ley 21.663 de ciberseguridad</h3><p>Obliga a los servicios esenciales, entre ellos los prestadores institucionales de salud, a gestionar sus riesgos y reportar incidentes. Te apoyamos con la información que necesites.</p></div>
              <div className="sg-point"><h3>Acuerdo de tratamiento de datos</h3><p>Cada clínica contrata con un acuerdo que fija qué podemos hacer con los datos de sus pacientes, como exige el artículo 15 bis de la Ley 21.719. <Link to={site.rutas.tratamiento}>Léelo aquí</Link>.</p></div>
            </div>
            <div className="sg-split">
              <div><b>Tu clínica</b><span>Es la <em>responsable</em> de los datos de sus pacientes: decide para qué se usan.</span></div>
              <div><b>Zensya</b><span>Es el <em>encargado del tratamiento</em>: trata esos datos solo para prestarte el servicio y según tus instrucciones.</span></div>
            </div>
            <p className="sg-note">Hoy no contamos con certificaciones externas como ISO 27001 o SOC 2. Preferimos contarte exactamente lo que hacemos; cuando obtengamos una, la publicaremos aquí.</p>
          </Seccion>

          <Seccion id="tu-parte" icon="Users" titulo="Tu parte: buenas prácticas para tu equipo">
            <p>La seguridad se construye entre los dos. Desde tu clínica puedes:</p>
            <ul className="sg-checks">
              <li>Usar contraseñas largas y únicas, y no compartir usuarios entre personas.</li>
              <li>Dar de baja el mismo día el usuario de quien deja tu equipo.</li>
              <li>Asignar a cada persona solo el rol que necesita.</li>
              <li>Cerrar sesión en computadores compartidos y mantener los equipos actualizados.</li>
              <li>Obtener los consentimientos de tus pacientes, por ejemplo, el de su representante legal cuando son menores de edad.</li>
            </ul>
            <div className="sg-soon">
              <b>En camino</b>
              <span>Estamos trabajando en el segundo factor de autenticación, el límite de intentos de inicio de sesión y la recuperación de contraseña por correo. Mientras tanto, si alguien de tu equipo olvida su contraseña, escríbenos por soporte y te ayudamos a restablecer el acceso.</span>
            </div>
          </Seccion>

          <Seccion id="reportar" icon="Bug" titulo="Cómo reportar un problema de seguridad">
            <p>Si encontraste una vulnerabilidad o crees que alguien accedió a datos que no debía, escríbenos de inmediato. Cuéntanos qué viste, dónde y cómo repetirlo.</p>
            <ul className="sg-list">
              <li>No accedas a datos de terceros ni los modifiques, y no lo publiques antes de que lo resolvamos.</li>
              <li>No hagas pruebas que afecten el servicio, como ataques de denegación de servicio, ni uses ingeniería social con nuestro equipo o con las clínicas.</li>
              <li>Te respondemos dentro de <b>2 días hábiles</b> y te mantenemos al tanto hasta resolverlo. Si actúas de buena fe y sigues estas reglas, no tomaremos acciones legales en tu contra.</li>
            </ul>
            <a className="sg-btn" href={`mailto:${site.email.security}?subject=${encodeURIComponent('Reporte de seguridad')}`}><Mail size={18} aria-hidden="true" />{site.email.security}</a>
          </Seccion>
        </div>
      </div>

      <div className="sg-end" data-fx-inview={BLOQUE(0.1)}>
        <div>
          <h2>¿Buscas el detalle legal?</h2>
          <p>Qué datos tratamos, con quién los compartimos y cómo ejercer tus derechos está en la Política de privacidad. Las obligaciones con cada clínica, en el Acuerdo de tratamiento de datos.</p>
        </div>
        <div className="sg-end-actions">
          <Link className="sg-btn" to={site.rutas.privacidad}>Política de privacidad <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link className="sg-btn is-ghost" to={site.rutas.tratamiento}>Tratamiento de datos</Link>
          <Link className="sg-btn is-ghost" to={site.rutas.ayuda}>Centro de ayuda</Link>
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
