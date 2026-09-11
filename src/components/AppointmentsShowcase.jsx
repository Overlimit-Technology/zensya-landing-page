import Reveal from './Reveal';

const WEEKDAYS = [
  { label: "Su", l: 51.55 }, { label: "Mo", l: 106.28 }, { label: "Tu", l: 163.78 }, { label: "We", l: 216.65 },
  { label: "Th", l: 276.01 }, { label: "Fr", l: 328.88 }, { label: "Sa", l: 379.9 },
];
const DATES = [
  { v: 1, l: 336.51, t: 185.95 }, { v: 2, l: 389.24, t: 185.95 },
  { v: 3, l: 61.82, t: 226.72 }, { v: 4, l: 117.47, t: 226.72 }, { v: 5, l: 172.19, t: 226.72 },
  { v: 6, l: 227.85, t: 226.72 }, { v: 7, l: 283.64, t: 226.72 }, { v: 8, l: 336.37, t: 226.72 }, { v: 9, l: 389.24, t: 226.72 },
  { v: 24, l: 61.1, t: 349.03 }, { v: 25, l: 117.68, t: 349.03 }, { v: 26, l: 172.4, t: 349.03 },
  { v: 27, l: 228.05, t: 349.03 }, { v: 28, l: 283.71, t: 349.03 }, { v: 29, l: 335.65, t: 349.03 }, { v: 30, l: 388.52, t: 349.03 },
];
const PLACEHOLDER_DOTS_ROW1 = [53, 108, 163, 218, 273, 328, 383];
const PLACEHOLDER_DOTS_ROW2 = [53, 108, 163, 218, 273, 328, 383];
const EVENT_MARKS = [
  { l: 166.57, t: 237.22 }, { l: 277.87, t: 237.22 },
  { l: 383.61, t: 359.53 }, { l: 278.8, t: 359.53 }, { l: 166.57, t: 359.53 }, { l: 55.26, t: 359.53 },
];

export default function AppointmentsShowcase() {
  return (
    <Reveal as="div" className="kf-card" delay={120}>
      <div className="kf-intro">
        <div className="kf-intro-text">
          <p className="kf-intro-title">Gestiona Tus Citas y Recordatorios</p>
          <p className="kf-intro-desc">Reduce el ausentismo con recordatorios automáticos por WhatsApp, SMS y correo electrónico.</p>
        </div>
        <div className="kf-intro-btn kf-intro-btn-ghost">
          <img src="/assets/figma/kf/icon-arrow-right-lg.svg" alt="" />
        </div>
      </div>

      <div className="kf-appt-wrap">
        <div className="kf-appt-bg" />
        <p className="kf-appt-title">Appointments</p>
        <div className="kf-appt-icon-btn">
          <img src="/assets/figma/kf/icon-calendar-badge.svg" alt="" width={22} height={22} />
        </div>
        <p className="kf-appt-month">July, 2023</p>

        {WEEKDAYS.map((w) => (
          <span key={w.label} className="kf-appt-weekday" style={{ left: `${w.l}px` }}>{w.label}</span>
        ))}
        {DATES.map((d) => (
          <span key={d.v} className="kf-appt-date" style={{ left: `${d.l}px`, top: `${d.t}px` }}>{d.v}</span>
        ))}
        {PLACEHOLDER_DOTS_ROW1.map((l, i) => (
          <img key={`r1-${i}`} className="kf-appt-placeholder-dot" style={{ left: `${l}px`, top: "258px" }} src="/assets/figma/kf/dot-gray-cal.svg" alt="" />
        ))}
        {PLACEHOLDER_DOTS_ROW2.map((l, i) => (
          <img key={`r2-${i}`} className="kf-appt-placeholder-dot" style={{ left: `${l}px`, top: "292px" }} src="/assets/figma/kf/dot-gray-cal.svg" alt="" />
        ))}
        {EVENT_MARKS.map((m, i) => (
          <img key={i} className="kf-appt-event-mark" style={{ left: `${m.l}px`, top: `${m.t}px` }} src="/assets/figma/kf/event-dot-a.svg" alt="" />
        ))}

        <div className="kf-appt-nav kf-appt-nav-prev">
          <img src="/assets/figma/kf/icon-arrow-left-cal.svg" alt="Previous month" width={17} height={17} />
        </div>
        <div className="kf-appt-nav kf-appt-nav-next">
          <img src="/assets/figma/kf/icon-arrow-left-cal.svg" alt="Next month" width={17} height={17} />
        </div>

        <div className="kf-appt-legend">
          <div className="kf-appt-legend-item">
            <img src="/assets/figma/kf/legend-dot-green.svg" alt="" />
            <span>Appointment</span>
          </div>
          <div className="kf-appt-legend-item">
            <img src="/assets/figma/kf/legend-dot-blue.svg" alt="" />
            <span>Meeting</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
