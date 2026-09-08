import { useState } from 'react';
import { Link } from 'react-router-dom';
import CTABanner from '../components/CTABanner';
import { JOBS } from '../data/jobs';
import '../careers.css';

const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const TYPES = ['Tiempo Completo', 'Medio Tiempo', 'Remoto', 'Contrato', 'Freelance'];
const matchesType = (job, type) => type === 'Remoto' ? normalize(job.location).includes('remoto') : job.type === type;

function Icon({ name, ...props }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {name === 'search' && <><circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" /></>}
    {name === 'location' && <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>}
    {name === 'work' && <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 21V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v16M12 7v14" /></>}
    {name === 'clock' && <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>}
    {name === 'arrow' && <path d="M6 18 18 6M6 6h12v12" />}
  </svg>;
}

export default function Careers() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [types, setTypes] = useState([]);
  const departments = [...new Set(JOBS.map((job) => job.department))];
  const filtered = JOBS.filter((job) => normalize(`${job.title} ${job.department}`).includes(normalize(search.trim())) && normalize(job.location).includes(normalize(location.trim())) && (!category || category === job.department) && (!types.length || types.some((type) => matchesType(job, type))));
  const hasFilters = search || location || category || types.length > 0;
  function resetFilters() { setSearch(''); setLocation(''); setCategory(''); setTypes([]); }

  return <div className="careers-page">
    <section className="careers-hero careers-container">
      <div><span className="careers-eyebrow">Carreras</span><h1>Encuentra tu próximo<br className="careers-title-break" /> desafío en Zensya</h1><p>Construye el futuro de la salud digital junto a un equipo que quiere marcar la diferencia.</p><a className="careers-button" href="#vacantes" onClick={resetFilters}>Ver todas las vacantes</a></div>
      <svg className="careers-spark" viewBox="0 0 120 120" fill="currentColor" aria-hidden="true"><path d="M55 8Q60-3 65 8L75 33Q78 41 87 45L113 55Q124 60 113 65L87 75Q78 79 75 87L65 113Q60 124 55 113L45 87Q41 78 33 75L8 65Q-3 60 8 55L33 45Q41 41 45 33Z" /></svg>
    </section>
    <section className="careers-container careers-grid" id="vacantes" aria-label="Vacantes disponibles">
      <aside className="careers-filters" aria-label="Filtrar vacantes">
        <label className="careers-field careers-search"><Icon name="search" /><input type="search" aria-label="Buscar vacantes" placeholder="Buscar" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        <label className="careers-filter-heading" htmlFor="job-location">Ubicación</label>
        <div className="careers-field"><Icon name="location" /><input id="job-location" type="search" placeholder="Buscar ubicación" value={location} onChange={(event) => setLocation(event.target.value)} /></div>
        <label className="careers-filter-heading" htmlFor="job-category">Categoría</label>
        <div className="careers-field"><Icon name="work" /><select id="job-category" value={category} onChange={(event) => setCategory(event.target.value)}><option value="">Todas las categorías</option>{departments.map((department) => <option key={department}>{department}</option>)}</select></div>
        <fieldset className="careers-filter-group"><legend>Tipo de empleo</legend>{TYPES.map((type) => <label className="careers-checkbox" key={type}><input type="checkbox" checked={types.includes(type)} onChange={() => setTypes((current) => current.includes(type) ? current.filter((item) => item !== type) : [...current, type])} /><span>{type}</span><span>({JOBS.filter((job) => matchesType(job, type)).length})</span></label>)}</fieldset>
        <fieldset className="careers-filter-group careers-unavailable" disabled><legend>Rango salarial</legend><p>Salarios no publicados</p><input type="range" aria-label="Rango salarial no disponible" min="0" max="100" defaultValue="50" /><div className="careers-salary-fields"><input aria-label="Salario mínimo" placeholder="Desde" /><input aria-label="Salario máximo" placeholder="Hasta" /></div></fieldset>
        <div className="careers-filter-group"><h2>Nivel de experiencia</h2><p className="careers-filter-note">Consulta los requisitos de experiencia en el detalle de cada vacante.</p></div>
        {hasFilters && <button className="careers-reset" onClick={resetFilters}>Limpiar filtros ×</button>}
      </aside>
      <div className="careers-results">
        <h2 className="sr-only">Vacantes abiertas</h2>
        <p className="sr-only" role="status">{filtered.length} vacantes encontradas</p>
        {filtered.map((job) => <Link className="careers-job" to={`/careers/${job.slug}`} key={job.slug}><div><h3>{job.title}</h3><div className="careers-job-meta"><span><Icon name="clock" />{job.type}</span><span><Icon name="location" />{job.location}</span></div></div><span className="careers-job-arrow"><Icon name="arrow" /></span></Link>)}
        {!filtered.length && <div className="careers-empty"><h3>No encontramos vacantes</h3><p>Prueba otra búsqueda o cambia los filtros para ver más oportunidades.</p><button className="careers-button" onClick={resetFilters}>Ver todas las vacantes</button></div>}
      </div>
    </section>
    <div className="careers-cta"><CTABanner /></div>
  </div>;
}
