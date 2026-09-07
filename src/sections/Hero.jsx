export default function Hero() {
  return (
    <section className="pt-36 pb-20 px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block px-4 py-1.5 rounded-full bg-mint-light text-mint-dark text-xs font-medium mb-6">
            Estamos aquí para cuidar tu salud
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy mb-6">
            La Gestión Clínica Inteligente Para Tu Consultorio
          </h1>
          <p className="text-ink/60 text-base leading-relaxed max-w-md mb-8">
            En Zensya creemos que administrar un consultorio no debería ser
            complicado. Centralizamos historia clínica, agenda y
            telemedicina en un solo lugar, para que dediques más tiempo a
            tus pacientes.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-3 rounded-full bg-mint text-navy font-medium text-sm hover:bg-mint-dark transition-colors">
              Probar Demo
            </button>
            <button className="px-6 py-3 rounded-full border border-navy/15 text-navy font-medium text-sm hover:border-navy/40 transition-colors">
              Agendar Demo
            </button>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          {/* Dashboard card */}
          <div className="w-full max-w-md rounded-2xl bg-navy p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-white text-sm font-medium">Hello Johnson</p>
                <p className="text-white/40 text-xs">Good Morning</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-mint/30" />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-navy-soft rounded-xl p-3">
                <p className="text-mint text-xl font-display font-bold">250</p>
                <p className="text-white/40 text-[11px]">Total Patients</p>
              </div>
              <div className="bg-mint rounded-xl p-3">
                <p className="text-navy text-xl font-display font-bold">1240</p>
                <p className="text-navy/60 text-[11px]">Appointments</p>
              </div>
            </div>
            <div className="bg-navy-soft rounded-xl p-3">
              <p className="text-white/40 text-[11px] mb-2">Patient History</p>
              <svg viewBox="0 0 200 60" className="w-full h-14">
                <polyline
                  points="0,45 30,30 60,38 90,15 120,25 150,10 180,20 200,8"
                  fill="none"
                  stroke="#1FD1A6"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          {/* Floating mobile calendar card */}
          <div className="hidden sm:block absolute -bottom-8 -left-4 w-40 rounded-2xl bg-white shadow-xl p-4">
            <p className="text-navy text-xs font-medium mb-3">May, 2026</p>
            <div className="grid grid-cols-7 gap-1 text-center">
              {Array.from({ length: 21 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-[9px] w-4 h-4 flex items-center justify-center rounded-full ${
                    i === 12 ? "bg-mint text-navy" : "text-ink/40"
                  }`}
                >
                  {i + 1}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
