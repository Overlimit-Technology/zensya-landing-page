const STATS = [
  {
    value: "95%",
    label: "Precisión en Datos",
    desc: "Nuestros reportes clínicos se generan a partir de información validada en tiempo real.",
  },
  {
    value: "2020",
    label: "Año de Fundación",
    desc: "Llevamos más de cinco años ayudando a clínicas a dejar atrás el papeleo.",
  },
  {
    value: "250+",
    label: "Empresas Satisfechas",
    desc: "Clínicas y consultorios de toda Latinoamérica confían hoy en Zensya.",
  },
];

const ROWS = [
  { id: "#023410", name: "Leslie Watson", date: "25 Jul" },
  { id: "#980623", name: "Kristin Watson", date: "25 Jul" },
  { id: "#452301", name: "Courtney Henry", date: "25 Jul" },
  { id: "#425138", name: "Robert Fox", date: "24 Jul" },
  { id: "#490029", name: "Eleanor Pena", date: "24 Jul" },
];

export default function StatsLaptop() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl font-bold text-heading mb-1">{s.value}</p>
              <p className="font-display font-medium text-heading text-base mb-1">{s.label}</p>
              <p className="text-ink/50 text-sm leading-relaxed max-w-sm">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="relative">
          <div className="rounded-2xl bg-navy p-4 shadow-2xl">
            <div className="flex items-center gap-4 mb-4 text-[10px] text-white/40">
              <span className="text-mint font-medium">Overview</span>
              <span className="text-mint font-medium bg-navy-soft px-2 py-1 rounded-md">Appointments</span>
              <span>Doctors</span>
              <span className="hidden sm:inline">Departments</span>
              <span className="hidden sm:inline">Employees</span>
            </div>

            <p className="text-white text-sm font-medium mb-3">Appointments</p>

            <div className="bg-navy-soft rounded-xl p-3 overflow-hidden">
              <div className="grid grid-cols-3 text-[9px] text-white/30 pb-2 mb-2 border-b border-white/10">
                <span>Appointment Date</span>
                <span>Patient Name</span>
                <span className="text-right">Date</span>
              </div>
              {ROWS.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-3 items-center text-[10px] text-white/60 py-1.5"
                >
                  <span>{row.id}</span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-mint/40 shrink-0" />
                    {row.name}
                  </span>
                  <span className="text-right text-white/30">{row.date}</span>
                </div>
              ))}
            </div>
          </div>
          {/* laptop base */}
          <div className="mx-auto w-[80%] h-3 bg-navy-soft rounded-b-xl -mt-1" />
        </div>
      </div>
    </section>
  );
}
