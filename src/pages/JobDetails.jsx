import { Link, useParams } from "react-router-dom";
import { JOBS } from "../data/jobs";
import CTABanner from "../components/CTABanner";

export default function JobDetails() {
  const { slug } = useParams();
  const job = JOBS.find((j) => j.slug === slug) ?? JOBS[0];

  return (
    <>
      <section className="pt-36 pb-12 px-6">
        <div className="mx-auto max-w-3xl">
          <Link to="/careers" className="text-mint-dark text-sm font-medium mb-6 inline-block">
            ← Volver a Carreras
          </Link>
          <span className="inline-block px-4 py-1.5 rounded-full bg-mint-light text-mint-dark text-xs font-medium mb-6">
            {job.department}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-navy mb-4">
            {job.title}
          </h1>
          <div className="flex flex-wrap gap-3 text-ink/40 text-sm mb-10">
            <span>{job.location}</span>
            <span>·</span>
            <span>{job.type}</span>
          </div>

          <p className="text-ink/65 text-base leading-relaxed mb-10">{job.description}</p>

          <div className="grid sm:grid-cols-2 gap-8 mb-10">
            <div>
              <h2 className="font-display font-semibold text-navy text-lg mb-4">Responsabilidades</h2>
              <ul className="space-y-3">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex gap-2 text-sm text-ink/60">
                    <span className="w-4 h-4 rounded-full bg-mint text-navy flex items-center justify-center text-[9px] shrink-0 mt-0.5">
                      ✓
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display font-semibold text-navy text-lg mb-4">Requisitos</h2>
              <ul className="space-y-3">
                {job.requirements.map((r) => (
                  <li key={r} className="flex gap-2 text-sm text-ink/60">
                    <span className="w-4 h-4 rounded-full bg-mint text-navy flex items-center justify-center text-[9px] shrink-0 mt-0.5">
                      ✓
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button className="px-6 py-3 rounded-full bg-mint text-navy font-medium text-sm hover:bg-mint-dark transition-colors">
            Postular a Esta Vacante
          </button>
        </div>
      </section>

      <CTABanner
        title="¿Conoces a Alguien Ideal Para Este Puesto?"
        subtitle="Compárteles esta vacante, siempre valoramos las recomendaciones."
      />
    </>
  );
}
