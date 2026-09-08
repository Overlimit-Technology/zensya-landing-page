import Pricing from "../sections/Pricing";
import CTABanner from "../components/CTABanner";

export default function PricingPlan() {
  return (
    <>
      <section className="pt-36 pb-16 px-6">
        <div className="mx-auto max-w-7xl flex items-start justify-between gap-10">
          <div className="max-w-xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-mint-light text-mint-dark text-xs font-medium mb-6">
              Nuestro Plan de Precios
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy mb-5">
              Explora Nuestras Soluciones de Precios
            </h1>
            <p className="text-ink/55 text-base leading-relaxed max-w-md mb-8">
              Planes flexibles que se adaptan al tamaño de tu clínica o
              consultorio, sin contratos forzosos ni costos ocultos.
            </p>
            <button className="px-6 py-3 rounded-full bg-mint text-navy font-medium text-sm hover:bg-mint-dark transition-colors">
              Explorar Todos los Planes
            </button>
          </div>
          <svg width="90" height="90" viewBox="0 0 24 24" className="hidden lg:block shrink-0">
            <path d="M12 2C12 6 8 6 8 10C8 12.5 9.8 14 12 14C14.2 14 16 12.5 16 10C16 6 12 6 12 2Z" fill="#1FD1A6" />
            <path d="M12 22C12 18 16 18 16 14C16 11.5 14.2 10 12 10C9.8 10 8 11.5 8 14C8 18 12 18 12 22Z" fill="#1FD1A6" />
            <path d="M2 12C6 12 6 8 10 8C12.5 8 14 9.8 14 12C14 14.2 12.5 16 10 16C6 16 6 12 2 12Z" fill="#1FD1A6" />
            <path d="M22 12C18 12 18 8 14 8C11.5 8 10 9.8 10 12C10 14.2 11.5 16 14 16C18 16 18 12 22 12Z" fill="#1FD1A6" />
          </svg>
        </div>
      </section>

      <Pricing hideHeader />

      <CTABanner />
    </>
  );
}
