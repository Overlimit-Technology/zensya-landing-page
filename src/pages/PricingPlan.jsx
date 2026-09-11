import { PLANS } from '../sections/Pricing';
import Reveal from '../components/Reveal';
import RevealText from '../components/RevealText';
import CTABanner from '../components/CTABanner';
import './PricingPlan.css';

export default function PricingPlan() {
  return (
    <div className="platform-pricing">
      <section className="platform-pricing-intro">
        <div>
          <Reveal eager className="platform-pricing-badge">Nuestro Plan de Precios</Reveal>
          <RevealText as="h1" eager text="Explora Nuestras Soluciones de Precios" step={30} />
          <Reveal eager delay={120} as="p">
            Planes flexibles que se adaptan al tamaño de tu clínica o consultorio,
            sin contratos forzosos ni costos ocultos.
          </Reveal>
          <Reveal eager delay={220}>
            <a className="platform-pricing-button" href="#planes">Explorar Todos los Planes</a>
          </Reveal>
        </div>
        <svg className="platform-pricing-flower" viewBox="0 0 160 160" aria-hidden="true">
          {[0, 90, 180, 270].map((angle) => (
            <path key={angle} d="M80 80C36 80 0 44 0 0C44 0 80 36 80 80Z" fill="currentColor" transform={`rotate(${angle} 80 80)`} />
          ))}
        </svg>
      </section>
      <section id="planes" aria-label="Planes disponibles" className="platform-pricing-grid">
        {PLANS.map((plan, index) => (
          <Reveal as="article" key={plan.name} delay={index * 100} className="platform-pricing-card">
            <h2>{plan.name}</h2>
            <p className="platform-pricing-description">{plan.desc}</p>
            <p className="platform-pricing-price">
              <strong>{plan.price}</strong>{plan.period && <span>{plan.period}</span>}
            </p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m8 12 3 3 5-6" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a className="platform-pricing-button" href="/contact-us">Unirme Ahora</a>
          </Reveal>
        ))}
      </section>
      <div className="platform-pricing-cta"><CTABanner /></div>
    </div>
  );
}
