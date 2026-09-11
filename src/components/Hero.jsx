import Reveal from './Reveal';
import RevealText from './RevealText';

const DATES = [
  { v: 3, l: 19.39, t: 533.65 }, { v: 10, l: 18.93, t: 559.66 }, { v: 17, l: 19.02, t: 585.68 }, { v: 24, l: 18.93, t: 611.69 },
  { v: 1, l: 194.65, t: 507.64 },
  { v: 4, l: 54.89, t: 533.65 }, { v: 11, l: 54.62, t: 559.66 }, { v: 18, l: 54.53, t: 585.68 }, { v: 25, l: 55.03, t: 611.69 },
  { v: 2, l: 228.29, t: 507.64 },
  { v: 5, l: 89.81, t: 533.65 }, { v: 12, l: 89.44, t: 559.66 }, { v: 19, l: 89.44, t: 585.68 }, { v: 26, l: 89.94, t: 611.69 },
  { v: 6, l: 125.32, t: 533.65 }, { v: 13, l: 125.54, t: 559.66 }, { v: 20, l: 124.86, t: 585.68 }, { v: 27, l: 125.45, t: 611.69 },
  { v: 7, l: 160.92, t: 533.65 }, { v: 14, l: 161.55, t: 559.66 }, { v: 21, l: 161.64, t: 585.68 }, { v: 28, l: 160.96, t: 611.69 },
  { v: 8, l: 194.56, t: 533.65 }, { v: 15, l: 194.19, t: 559.66 }, { v: 22, l: 194.1, t: 585.68 }, { v: 29, l: 194.1, t: 611.69 },
  { v: 9, l: 228.29, t: 533.65 }, { v: 16, l: 227.92, t: 559.66 }, { v: 23, l: 228.42, t: 585.68 }, { v: 30, l: 227.83, t: 611.69 },
];

const WEEKDAYS = [
  { label: "Su", l: 12.84 }, { label: "Mo", l: 47.75 }, { label: "Tu", l: 84.44 }, { label: "We", l: 118.17 },
  { label: "Th", l: 156.05 }, { label: "Fr", l: 189.78 }, { label: "Sa", l: 222.33 },
];

const EVENT_DOTS = [
  { l: 86.22, t: 540.35 }, { l: 157.23, t: 540.35 }, { l: 121.72, t: 566.36 }, { l: 15.2, t: 566.36 },
  { l: 51.3, t: 592.38 }, { l: 86.22, t: 592.38 }, { l: 121.13, t: 592.38 }, { l: 224.7, t: 592.38 },
  { l: 224.7, t: 618.39 }, { l: 157.82, t: 618.39 }, { l: 86.22, t: 618.39 }, { l: 15.2, t: 618.39 },
];

export default function Hero() {
  return (
    <div className="hero-row">
      <div className="hero-copy">
        <div className="hero-copy-top">
          <RevealText as="div" className="hero-tagline" text="Estamos aquí para cuidar tu salud" eager startDelay={0} step={30} />
          <div className="hero-headline-wrap">
            <RevealText
              as="div"
              className="hero-headline"
              text="La Gestión Clínica Inteligente Para Tu Consultorio"
              eager
              startDelay={150}
              step={40}
            />
            <RevealText
              as="div"
              className="hero-subtext"
              text="En Zensya creemos que administrar una clínica no debería ser complicado. Centralizamos historia clínica, agenda y telemedicina en un solo lugar, para que dediques más tiempo a tus pacientes."
              eager
              startDelay={450}
              step={15}
            />
          </div>
        </div>
        <Reveal className="hero-ctas" eager delay={750}>
          <div className="hero-cta-primary">Probar Gratis</div>
          <div className="hero-cta-secondary">Agendar Demo</div>
        </Reveal>
      </div>

      <div className="hero-visual-frame">
      <div className="hero-visual">
       <div className="hero-visual-zoom">
        <Reveal as="div" className="hero-visual-laptop-wrap" eager slow delay={150}>
          <img className="hero-visual-laptop" src="/assets/figma/macbook-air-15.png" alt="Prinstin dashboard preview" />
        </Reveal>
       </div>

        <Reveal as="div" className="hero-calendar-group" eager slow delay={950}>
          <div className="hero-calendar-bg" />

          <p className="hero-calendar-title">Appointments</p>
          <div className="hero-calendar-icon-btn">
            <img src="/assets/figma/icon-calendar-01.svg" alt="" width={14} height={14} />
          </div>
          <p className="hero-calendar-month">July, 2023</p>

          {WEEKDAYS.map((w) => (
            <span key={w.label} className="hero-calendar-weekday" style={{ left: `${w.l}px` }}>
              {w.label}
            </span>
          ))}
          {DATES.map((d) => (
            <span key={d.v} className="hero-calendar-date" style={{ left: `${d.l}px`, top: `${d.t}px` }}>
              {d.v}
            </span>
          ))}
          {EVENT_DOTS.map((dot, i) => (
            <img
              key={i}
              className="hero-calendar-dot"
              src="/assets/figma/date-dot.svg"
              alt=""
              style={{ left: `${dot.l}px`, top: `${dot.t}px` }}
            />
          ))}

          <div className="hero-calendar-nav hero-calendar-nav-prev">
            <img src="/assets/figma/icon-arrow-left.svg" alt="Previous month" width={11} height={11} />
          </div>
          <div className="hero-calendar-nav hero-calendar-nav-next">
            <img src="/assets/figma/icon-arrow-left.svg" alt="Next month" width={11} height={11} />
          </div>

          <div className="hero-calendar-legend">
            <div className="hero-calendar-legend-item">
              <img src="/assets/figma/dot-appointment.svg" alt="" />
              <span>Appointment</span>
            </div>
            <div className="hero-calendar-legend-item">
              <img src="/assets/figma/dot-meeting.svg" alt="" />
              <span>Meeting</span>
            </div>
          </div>
        </Reveal>
      </div>
      </div>
    </div>
  );
}
