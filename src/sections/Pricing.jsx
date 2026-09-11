export const PLANS = [
  {
    name: "Freemium Plan",
    desc: "Ideal para consultorios pequeños que están empezando a digitalizar su gestión.",
    price: "Gratis",
    period: "",
    features: [
      "1 Colaborador",
      "1 Reunión por Semana",
      "Soporte 24/7",
      "Sin Actualizaciones",
      "Admin No Incluido",
    ],
    highlight: false,
  },
  {
    name: "Premium Plan",
    desc: "Para clínicas en crecimiento que necesitan más colaboración y soporte.",
    price: "$25",
    period: "/Mes",
    features: [
      "5 Colaboradores",
      "5 Reuniones por Semana",
      "Soporte 24/7",
      "3 Actualizaciones Incluidas",
      "Admin Incluido",
    ],
    highlight: true,
  },
  {
    name: "Organization Plan",
    desc: "Para instituciones con múltiples sedes y equipos administrativos grandes.",
    price: "$50",
    period: "/Mes",
    features: [
      "Colaboradores Ilimitados",
      "Reuniones Ilimitadas",
      "Soporte 24/7",
      "Actualizaciones Ilimitadas",
      "Admin y Super Admin",
    ],
    highlight: false,
  },
];

export default function Pricing({
  eyebrow = "Nuestros Planes",
  title = "Elige el Plan Ideal Para Tu Consultorio",
  subtitle = "Planes flexibles que se adaptan al tamaño de tu clínica o consultorio, sin contratos forzosos.",
  hideHeader = false,
}) {
  return (
    <section className="px-6 py-20 bg-sky/60">
      <div className="mx-auto max-w-6xl">
        {!hideHeader && (
          <div className="max-w-xl mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-mint-light text-mint-dark text-xs font-medium mb-5">
              {eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-heading leading-tight mb-4">
              {title}
            </h2>
            <p className="text-ink/55 text-sm">{subtitle}</p>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-5">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-7 flex flex-col ${
                plan.highlight ? "bg-navy" : "bg-page"
              }`}
            >
              <h3
                className={`font-display font-semibold text-lg mb-2 ${
                  plan.highlight ? "text-white" : "text-heading"
                }`}
              >
                {plan.name}
              </h3>
              <p className={`text-sm mb-5 ${plan.highlight ? "text-white/50" : "text-ink/50"}`}>
                {plan.desc}
              </p>
              <p className="mb-6">
                <span
                  className={`font-display text-3xl font-bold ${
                    plan.highlight ? "text-mint" : "text-heading"
                  }`}
                >
                  {plan.price}
                </span>
                <span className={plan.highlight ? "text-white/50" : "text-ink/50"}>
                  {plan.period}
                </span>
              </p>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-center gap-2 text-sm ${
                      plan.highlight ? "text-white/80" : "text-ink/70"
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-mint text-heading flex items-center justify-center text-[9px] shrink-0">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-full font-medium text-sm transition-colors ${
                  plan.highlight
                    ? "bg-mint text-heading hover:bg-mint-dark"
                    : "bg-navy text-white hover:bg-navy-soft"
                }`}
              >
                Unirme Ahora
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
