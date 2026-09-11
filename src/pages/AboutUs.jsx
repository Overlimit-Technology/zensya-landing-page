import FeatureStrip from "../sections/FeatureStrip";
import StatsLaptop from "../sections/StatsLaptop";
import Testimonials from "../sections/Testimonials";
import Pricing from "../sections/Pricing";
import FAQ from "../sections/FAQ";
import CTABanner from "../components/CTABanner";

const ABOUT_TESTIMONIALS = [
  {
    quote: "Trabajo Fenomenal… Estoy Realmente Impresionado.",
    desc: "El equipo de Zensya entendió exactamente lo que necesitábamos desde la primera reunión.",
    name: "Emily Mate",
    role: "Dueña y Fundadora",
  },
  {
    quote: "Esta Es la Mejor Plataforma Para Gestionar la Salud.",
    desc: "Comparamos varias opciones y ninguna se sentía tan completa como Zensya.",
    name: "Steve Smith",
    role: "Presidente de Ventas",
  },
  {
    quote: "Excelente Trabajo del Equipo… Me Encanta.",
    desc: "La implementación fue rápida y el soporte respondió cada duda que tuvimos en el camino.",
    name: "Jacobo Jiménez",
    role: "Coordinador de Marketing",
  },
  {
    quote: "No Tengo Palabras Para Explicar Lo Útil Que Es.",
    desc: "Desde que la usamos, dejamos de perder tiempo coordinando cosas por WhatsApp.",
    name: "Jerónimo Bell",
    role: "Asistente Médico",
  },
];

const ABOUT_FAQ = [
  {
    q: "¿Puedo gestionar la agenda y los recordatorios de citas?",
    a: "Sí, Zensya sincroniza automáticamente la disponibilidad de cada especialista y envía recordatorios por WhatsApp, SMS y correo antes de cada cita.",
  },
  {
    q: "¿En qué se diferencia esta plataforma de otras?",
    a: "Unificamos agenda, ficha clínica, facturación y telemedicina en un solo panel, sin necesidad de conectar sistemas separados.",
  },
  {
    q: "¿Qué tipo de soporte y mantenimiento está disponible?",
    a: "Todos los planes incluyen soporte 24/7 por chat y correo, además de actualizaciones periódicas sin costo adicional.",
  },
  {
    q: "¿Mis datos de pacientes están seguros usando este panel médico?",
    a: "La información se almacena cifrada y cumplimos con los estándares de protección de datos clínicos de la región.",
  },
];

export default function AboutUs() {
  return (
    <>
      <section className="pt-36 pb-20 px-6">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-mint-light text-mint-dark text-xs font-medium mb-6">
              Sobre Nosotros
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-heading mb-6">
              Dile Adiós al Papeleo, Conoce a Zensya
            </h1>
            <p className="text-ink/60 text-base leading-relaxed max-w-md mb-8">
              Nacimos porque un consultorio no debería perder horas
              coordinando agendas en hojas de cálculo. Hoy ayudamos a
              clínicas de toda Latinoamérica a centralizar su operación
              clínica y administrativa en un solo lugar.
            </p>
            <button className="px-6 py-3 rounded-full bg-mint text-heading font-medium text-sm hover:bg-mint-dark transition-colors">
              Solicitar Demo
            </button>
          </div>
          <svg width="64" height="64" viewBox="0 0 24 24" className="hidden lg:block justify-self-end">
            <path d="M12 2C12 6 8 6 8 10C8 12.5 9.8 14 12 14C14.2 14 16 12.5 16 10C16 6 12 6 12 2Z" fill="#1FD1A6" />
            <path d="M12 22C12 18 16 18 16 14C16 11.5 14.2 10 12 10C9.8 10 8 11.5 8 14C8 18 12 18 12 22Z" fill="#1FD1A6" />
            <path d="M2 12C6 12 6 8 10 8C12.5 8 14 9.8 14 12C14 14.2 12.5 16 10 16C6 16 6 12 2 12Z" fill="#1FD1A6" />
            <path d="M22 12C18 12 18 8 14 8C11.5 8 10 9.8 10 12C10 14.2 11.5 16 14 16C18 16 18 12 22 12Z" fill="#1FD1A6" />
          </svg>
        </div>

        <div className="mx-auto max-w-6xl mt-12">
          <div className="rounded-2xl bg-mint p-5 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div className="flex items-center gap-4 text-[11px] text-navy/60">
                <span className="font-medium text-heading bg-white/60 px-3 py-1.5 rounded-full">
                  Overview
                </span>
                <span className="hidden sm:inline">Patients</span>
                <span className="hidden sm:inline">Appointments</span>
                <span className="hidden sm:inline">Doctors</span>
                <span className="hidden md:inline">Departments</span>
              </div>
              <div className="flex items-center gap-2 text-heading text-xs font-medium">
                <span className="w-7 h-7 rounded-full bg-white/60" />
                Johnson Deo
              </div>
            </div>

            <p className="text-heading font-display font-semibold text-lg mb-1">Hello Johnson 👋</p>
            <p className="text-navy/50 text-xs mb-5">Good Morning</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              {[
                ["250", "Total Doctors"],
                ["1240", "Total Patients"],
                ["145", "Total Appointments"],
                ["$238,901", "Total Earnings"],
              ].map(([value, label]) => (
                <div key={label} className="bg-navy rounded-xl p-3">
                  <p className="text-white font-display text-xl font-bold">{value}</p>
                  <p className="text-white/40 text-[10px]">{label}</p>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2 bg-navy rounded-xl p-3">
                <p className="text-white/40 text-[10px] mb-2">Patient Statistics</p>
                <svg viewBox="0 0 200 50" className="w-full h-12">
                  <polyline
                    points="0,35 25,20 50,30 75,10 100,22 125,8 150,18 175,5 200,15"
                    fill="none"
                    stroke="#1FD1A6"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div className="bg-navy rounded-xl p-3">
                <p className="text-white/40 text-[10px] mb-2">Appointments · July</p>
                <div className="grid grid-cols-7 gap-0.5">
                  {Array.from({ length: 21 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-[7px] w-3.5 h-3.5 flex items-center justify-center rounded-full ${
                        i === 15 ? "bg-mint text-heading" : "text-white/30"
                      }`}
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeatureStrip />
      <StatsLaptop />

      <Testimonials
        eyebrow="Testimonios"
        title="La Experiencia y Opinión de Nuestros Clientes"
        subtitle="Clínicas y consultorios de toda Latinoamérica ya gestionan su día a día con Zensya."
        items={ABOUT_TESTIMONIALS}
      />

      <Pricing
        eyebrow="Nuestro Plan de Precios"
        title="Explora Nuestras Soluciones de Precios"
        subtitle="Planes flexibles que se adaptan al tamaño de tu clínica o consultorio, sin contratos forzosos."
      />

      <FAQ
        eyebrow="Preguntas Frecuentes"
        title="Preguntas Que Nos Hacen Seguido"
        subtitle="Si tienes otra pregunta, nuestro equipo de soporte está disponible para ayudarte."
        questions={ABOUT_FAQ}
      />

      <CTABanner />
    </>
  );
}
