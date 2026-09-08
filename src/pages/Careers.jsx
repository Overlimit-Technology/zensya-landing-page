import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CTABanner from "../components/CTABanner";
import { JOBS } from "../data/jobs";

const PERKS = [
  { title: "100% Remoto", desc: "Trabaja desde donde estés más cómodo, en cualquier país de Latinoamérica." },
  { title: "Horario Flexible", desc: "Nos importa lo que entregas, no cuántas horas estás frente a la pantalla." },
  { title: "Salud Cubierta", desc: "Plan de salud privado para ti y tu familia directa." },
  { title: "Aprendizaje Continuo", desc: "Presupuesto anual para cursos, libros y conferencias." },
];

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Carreras"
        title="Construye el Futuro de la Salud Digital"
        subtitle="Somos un equipo pequeño resolviendo un problema real para miles de clínicas. Únete."
      />

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PERKS.map((p) => (
            <div key={p.title} className="bg-sky rounded-2xl p-6">
              <h3 className="font-display font-semibold text-navy text-base mb-2">{p.title}</h3>
              <p className="text-ink/50 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy mb-8">
            Vacantes Abiertas
          </h2>
          <div className="divide-y divide-navy/10 border-t border-b border-navy/10">
            {JOBS.map((job) => (
              <Link
                key={job.slug}
                to={`/careers/${job.slug}`}
                className="flex flex-wrap items-center justify-between gap-3 py-6 hover:opacity-70 transition-opacity"
              >
                <div>
                  <h3 className="font-display font-medium text-navy text-base mb-1">{job.title}</h3>
                  <p className="text-ink/40 text-sm">
                    {job.department} · {job.location}
                  </p>
                </div>
                <span className="text-xs px-3 py-1.5 rounded-full bg-mint-light text-mint-dark font-medium">
                  {job.type}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="¿No Ves un Puesto Para Ti?"
        subtitle="Escríbenos y cuéntanos en qué te gustaría aportar. Siempre estamos abiertos a conocer talento."
      />
    </>
  );
}
