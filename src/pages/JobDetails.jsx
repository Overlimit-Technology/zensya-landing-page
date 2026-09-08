import { Link, useParams } from 'react-router-dom';
import { JOBS } from '../data/jobs';
import CTABanner from '../components/CTABanner';
import '../careers.css';
import '../job-details.css';

function CheckList({ items }) {
  return <ul className="job-detail-list">{items.map((item) => <li key={item}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" /></svg><span>{item}</span></li>)}</ul>;
}

export default function JobDetails() {
  const { slug } = useParams();
  const job = JOBS.find((item) => item.slug === slug);

  if (!job) return <section className="careers-page job-detail job-detail-missing"><h1>Vacante no encontrada</h1><p>Consulta las oportunidades disponibles para encontrar tu próximo desafío.</p><Link className="careers-button" to="/careers">Volver a Carreras</Link></section>;

  const applicationHref = `mailto:hola@zensya.com?subject=${encodeURIComponent(`Postulación: ${job.title}`)}&body=${encodeURIComponent(`Hola, equipo Zensya:\n\nMe interesa postular a la vacante de ${job.title}.\n\nNombre:\nEnlace a mi CV o portafolio:\n\nMuchas gracias.`)}`;

  return <div className="careers-page">
    <article className="job-detail">
      <div className="job-detail-heading">
        <h1>{job.title}</h1>
        <div className="careers-job-meta">
          <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" strokeLinecap="round" /></svg>{job.type}</span>
          <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 9c0 5-7 11-7 11S5 14 5 9a7 7 0 1 1 14 0Z" /><circle cx="12" cy="9" r="2.5" /><path d="M7 23h10" strokeLinecap="round" /></svg>{job.location}</span>
        </div>
      </div>
      <section className="job-detail-section" aria-labelledby="job-description-heading">
        <h2 id="job-description-heading">Descripción del puesto</h2>
        <p>{job.description}</p>
        <h3 className="job-detail-requirements">Requisitos</h3>
        <CheckList items={job.requirements} />
      </section>
      <section className="job-detail-section" aria-labelledby="job-responsibilities-heading">
        <h2 id="job-responsibilities-heading">Responsabilidades</h2>
        <CheckList items={job.responsibilities} />
      </section>
      <div className="job-detail-actions">
        <a className="careers-button" href={applicationHref} aria-describedby="job-apply-hint">Postular ahora</a>
        <p id="job-apply-hint">Se abrirá tu aplicación de correo para enviar tu CV.</p>
      </div>
    </article>
    <div className="careers-cta"><CTABanner /></div>
  </div>;
}
