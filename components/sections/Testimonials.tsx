'use client';

import Reveal from './Reveal';
import ScrollReveal from './ScrollReveal';

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3 7 7 .6-5.3 4.6L18 21l-6-3.6L6 21l1.3-6.8L2 9.6 9 9z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

const miniTestimonials = [
  { q: 'Las funciones son potentes y fáciles de usar. Crecimos más rápido con esta solución.', n: 'Henry Williams', r: 'Ops Manager, MediCenter' },
  { q: 'Su enfoque innovador agilizó nuestros procesos y aumentó la eficiencia. Súper recomendado.', n: 'Grace Johnson', r: 'VP Engineering, Vectra' },
  { q: 'Servicio impecable de principio a fin. Entregaron exactamente lo que necesitábamos.', n: 'James Thompson', r: 'Analyst, Realty Health' },
];

export default function Testimonials() {
  return (
    <section className="sec" id="testimonios">
      <div className="container mx-auto px-6">
        <div className="sec-head">
          <ScrollReveal>
            <div className="eyebrow"><span className="dot" />Testimonios</div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <h2 className="sec-title">
              Lo que dicen <em className="serif-italic">nuestros clientes</em>.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.16}>
            <p className="sec-intro">Más de 1.200 clínicas en LATAM confían en Zensya cada día.</p>
          </ScrollReveal>
        </div>

        <div className="tests">
          {/* Big card */}
          <Reveal className="t-big">
            <figure>
              <div className="t-avatar">CM</div>
              <div className="t-stars">
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              </div>
              <blockquote className="t-quote">
                Zensya cambió la forma en que operamos. La eficiencia subió 300% y los pacientes están más satisfechos que nunca. La mejor inversión tecnológica que hemos hecho.
              </blockquote>
              <figcaption className="t-cap">
                <div>
                  <div className="t-name">Dr. Carlos Mendoza</div>
                  <div className="t-role">Director, Clínica San Rafael</div>
                </div>
                <a href="#contacto" className="t-link">
                  Leer el caso <ArrowIcon />
                </a>
              </figcaption>
            </figure>
          </Reveal>

          {/* Mini column */}
          <div className="t-mini-col">
            {miniTestimonials.map((t, i) => (
              <Reveal key={i} delay={i * 80} className="t-mini">
                <figure>
                  <div className="t-stars">
                    {[...Array(5)].map((_, j) => <StarIcon key={j} />)}
                  </div>
                  <blockquote>{t.q}</blockquote>
                  <figcaption>
                    <div className="t-name">{t.n}</div>
                    <div className="t-role">{t.r}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
