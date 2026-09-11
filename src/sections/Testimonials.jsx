const DEFAULT_TESTIMONIALS = [
  {
    quote: "Zensya transformó por completo la manera en que gestionamos la clínica.",
    desc: "Desde que implementamos Zensya redujimos el tiempo administrativo a la mitad y mejoramos la experiencia de nuestros pacientes.",
    name: "Dra. Emilia Torres",
    role: "Directora Médica, Clínica San Rafael",
  },
  {
    quote: "La mejor plataforma para gestionar la salud de nuestros pacientes.",
    desc: "La agenda y la ficha clínica digital nos permiten atender más pacientes sin perder calidad de atención.",
    name: "Dr. Esteban Ramírez",
    role: "Director Médico",
  },
  {
    quote: "Excelente trabajo del equipo… nos encanta la plataforma.",
    desc: "El soporte técnico es rápido y la plataforma es muy intuitiva para todo el personal de la clínica.",
    name: "Enf. Jacobo Jiménez",
    role: "Coordinador de Enfermería",
  },
  {
    quote: "No tengo palabras para explicar lo útil que es esta plataforma.",
    desc: "Zensya nos ayudó a digitalizar procesos que antes hacíamos en papel, ahorrando horas cada semana.",
    name: "Dr. Jerónimo Beltrán",
    role: "Asistente Médico",
  },
];

export default function Testimonials({
  eyebrow = "Testimonios",
  title = "La Experiencia de Quienes Ya Confían en Zensya",
  subtitle = "Clínicas y consultorios de toda Latinoamérica ya gestionan su día a día con Zensya.",
  items = DEFAULT_TESTIMONIALS,
}) {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-start justify-between mb-12">
          <div className="max-w-xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-mint-light text-mint-dark text-xs font-medium mb-5">
              {eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-heading leading-tight mb-4">
              {title}
            </h2>
            <p className="text-ink/55 text-sm">{subtitle}</p>
          </div>
          <svg width="56" height="56" viewBox="0 0 24 24" className="hidden sm:block shrink-0">
            <path d="M12 2C12 6 8 6 8 10C8 12.5 9.8 14 12 14C14.2 14 16 12.5 16 10C16 6 12 6 12 2Z" fill="#1FD1A6" />
            <path d="M12 22C12 18 16 18 16 14C16 11.5 14.2 10 12 10C9.8 10 8 11.5 8 14C8 18 12 18 12 22Z" fill="#1FD1A6" />
            <path d="M2 12C6 12 6 8 10 8C12.5 8 14 9.8 14 12C14 14.2 12.5 16 10 16C6 16 6 12 2 12Z" fill="#1FD1A6" />
            <path d="M22 12C18 12 18 8 14 8C11.5 8 10 9.8 10 12C10 14.2 11.5 16 14 16C18 16 18 12 22 12Z" fill="#1FD1A6" />
          </svg>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {items.map((t) => (
            <div key={t.name} className="bg-sky rounded-2xl p-6">
              <div className="flex gap-0.5 text-mint mb-3 text-sm">{"★★★★★"}</div>
              <p className="font-display font-semibold text-heading text-base mb-2 leading-snug">
                "{t.quote}"
              </p>
              <p className="text-ink/50 text-sm leading-relaxed mb-5">{t.desc}</p>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-page" />
                <div>
                  <p className="text-sm font-medium text-heading">{t.name}</p>
                  <p className="text-[11px] text-ink/40">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
