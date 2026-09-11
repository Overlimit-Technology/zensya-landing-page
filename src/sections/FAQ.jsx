import { useState } from "react";

const DEFAULT_QUESTIONS = [
  {
    q: "¿Puedo gestionar la agenda y los recordatorios de citas?",
    a: "Sí, Zensya sincroniza automáticamente la disponibilidad de cada especialista y envía recordatorios por WhatsApp, SMS y correo antes de cada cita.",
  },
  {
    q: "¿En qué se diferencia Zensya de otras plataformas de gestión clínica?",
    a: "Unificamos agenda, ficha clínica, facturación y telemedicina en un solo panel, sin necesidad de conectar sistemas separados.",
  },
  {
    q: "¿Qué tipo de soporte y mantenimiento incluye?",
    a: "Todos los planes incluyen soporte 24/7 por chat y correo, además de actualizaciones periódicas sin costo adicional.",
  },
  {
    q: "¿Mis datos y los de mis pacientes están seguros en Zensya?",
    a: "La información se almacena cifrada y cumplimos con los estándares de protección de datos clínicos de la región.",
  },
];

export default function FAQ({
  eyebrow = "Preguntas Frecuentes",
  title = "Resolvemos Tus Dudas Sobre Zensya",
  subtitle = "Si tienes otra pregunta, nuestro equipo de soporte está disponible para ayudarte.",
  questions = DEFAULT_QUESTIONS,
}) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-start justify-between mb-10">
          <div className="max-w-lg">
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

        <div className="divide-y divide-navy/10 border-t border-navy/10">
          {questions.map((item, i) => (
            <button
              key={item.q}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-start justify-between gap-6 py-6 text-left"
            >
              <div>
                <p className="font-display font-medium text-heading text-base mb-1">{item.q}</p>
                {openIndex === i && (
                  <p className="text-ink/50 text-sm leading-relaxed max-w-lg mt-2">{item.a}</p>
                )}
              </div>
              <span
                className={`w-9 h-9 rounded-full border border-navy/15 flex items-center justify-center shrink-0 text-heading transition-transform ${
                  openIndex === i ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
