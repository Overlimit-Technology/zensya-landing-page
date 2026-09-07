function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-xl mb-12">
      <span className="inline-block px-4 py-1.5 rounded-full bg-mint-light text-mint-dark text-xs font-medium mb-5">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy leading-tight mb-4">
        {title}
      </h2>
      {subtitle && <p className="text-ink/55 text-sm leading-relaxed">{subtitle}</p>}
    </div>
  );
}

function AgendaMock() {
  return (
    <div className="bg-white rounded-xl p-3 mt-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] text-ink/40">Dr. Emilia Torres</span>
        <span className="text-[9px] px-2 py-0.5 rounded-full bg-mint-light text-mint-dark">Disponible</span>
      </div>
      <div className="h-1.5 rounded-full bg-sky overflow-hidden">
        <div className="h-full w-2/3 bg-mint" />
      </div>
    </div>
  );
}

function CitasMock() {
  return (
    <div className="bg-white rounded-xl p-3 mt-4">
      <div className="flex items-center justify-between mb-2 text-[10px] text-ink/40">
        <span>‹</span>
        <span className="font-medium text-navy">July, 2026</span>
        <span>›</span>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className={`text-[8px] w-4 h-4 flex items-center justify-center rounded-full ${
              i === 8 ? "bg-mint text-navy" : "text-ink/30"
            }`}
          >
            {i + 1}
          </span>
        ))}
      </div>
    </div>
  );
}

function EquipoMock() {
  return (
    <div className="bg-white rounded-xl p-3 mt-4 space-y-2">
      {["Dr. Esteban Ramírez", "Enf. Jacobo Jiménez"].map((name) => (
        <div key={name} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-sky" />
            <span className="text-[10px] text-ink/60">{name}</span>
          </div>
          <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-mint-light text-mint-dark">
            En turno
          </span>
        </div>
      ))}
    </div>
  );
}

function FichaMock() {
  return (
    <div className="grid grid-cols-2 gap-2 mt-4">
      {["Pathology Dept.", "Ophthalmology Dept."].map((d) => (
        <div key={d} className="bg-white rounded-xl p-2.5">
          <p className="text-[9px] font-medium text-navy mb-2">{d}</p>
          <div className="space-y-1.5">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-full bg-sky" />
                <span className="text-[8px] text-ink/40">Dr. Nombre</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const CARDS = [
  {
    title: "Agenda Médica Inteligente",
    desc: "Tus pacientes reservan citas en línea y tu equipo gestiona la disponibilidad de cada especialista en tiempo real.",
    mock: <AgendaMock />,
  },
  {
    title: "Gestiona Tus Citas y Recordatorios",
    desc: "Reduce el ausentismo con recordatorios automáticos por WhatsApp, SMS y correo electrónico.",
    mock: <CitasMock />,
  },
  {
    title: "Administra a Tu Equipo Clínico",
    desc: "Controla horarios, roles y desempeño de médicos, enfermería y personal administrativo desde un mismo panel.",
    mock: <EquipoMock />,
  },
  {
    title: "Ficha Clínica Centralizada por Departamento",
    desc: "Historia clínica segura, compartida entre todos los departamentos de tu institución.",
    mock: <FichaMock />,
  },
];

export default function Features() {
  return (
    <section className="px-6 py-20 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-start justify-between">
          <SectionHeader
            eyebrow="Funcionalidades"
            title="Ahorra Tiempo Con Todo en Una Sola Plataforma"
            subtitle="Ficha clínica, agenda, facturación y telemedicina conectados entre sí, sin hojas de cálculo ni sistemas separados."
          />
          <svg width="48" height="48" viewBox="0 0 24 24" className="hidden sm:block shrink-0">
            <path
              d="M12 2C12 6 8 6 8 10C8 12.5 9.8 14 12 14C14.2 14 16 12.5 16 10C16 6 12 6 12 2Z"
              fill="#1FD1A6"
            />
            <path
              d="M12 22C12 18 16 18 16 14C16 11.5 14.2 10 12 10C9.8 10 8 11.5 8 14C8 18 12 18 12 22Z"
              fill="#1FD1A6"
            />
            <path
              d="M2 12C6 12 6 8 10 8C12.5 8 14 9.8 14 12C14 14.2 12.5 16 10 16C6 16 6 12 2 12Z"
              fill="#1FD1A6"
              opacity="0.7"
            />
            <path
              d="M22 12C18 12 18 8 14 8C11.5 8 10 9.8 10 12C10 14.2 11.5 16 14 16C18 16 18 12 22 12Z"
              fill="#1FD1A6"
              opacity="0.7"
            />
          </svg>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {CARDS.map((c) => (
            <div key={c.title} className="bg-sky rounded-2xl p-6">
              <div className="flex items-start justify-between">
                <h3 className="font-display font-semibold text-navy text-lg max-w-[85%]">
                  {c.title}
                </h3>
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-navy text-xs shrink-0">
                  ↗
                </span>
              </div>
              <p className="text-ink/50 text-sm mt-2 leading-relaxed">{c.desc}</p>
              {c.mock}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
