import { useState } from 'react';
import { Link } from 'react-router-dom';
import CTABanner from '../components/CTABanner';
import { POSTS } from '../data/posts';
import { PostMeta } from '../components/BlogElements';
import '../blog.css';

const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function Blog() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const categories = [...new Set(POSTS.map((post) => post.category))];
  const filtered = POSTS.filter((post) => (!category || post.category === category) && normalize(`${post.title} ${post.excerpt}`).includes(normalize(search)));
  return (
    <div className="blog-page">
      <section className="blog-hero blog-container">
        <div>
          <span className="blog-eyebrow">Blog</span>
          <h1>Ideas para una mejor gestión y una atención más humana</h1>
          <p>Descubre nuevas formas de cuidar a tus pacientes y hacer crecer tu clínica.</p>
          <Link className="blog-button" to="/contact-us">Solicitar una demo</Link>
        </div>
        <svg className="blog-flower" viewBox="0 0 120 120" fill="currentColor" aria-hidden="true"><path d="M60 58C46 48 35 34 41 20C48 3 72 3 79 20C85 34 74 48 60 58ZM62 60C72 46 86 35 100 41C117 48 117 72 100 79C86 85 72 74 62 60ZM60 62C74 72 85 86 79 100C72 117 48 117 41 100C35 86 46 72 60 62ZM58 60C48 74 34 85 20 79C3 72 3 48 20 41C34 35 48 46 58 60Z" /></svg>
      </section>
      <section className="blog-container blog-grid" aria-label="Artículos del blog">
        <div className="blog-posts">
          {filtered.map((post) => (
            <article className="blog-card" key={post.slug}>
              <Link to={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true"><img className="blog-card-image" src={post.image} alt={post.imageAlt} loading="lazy" width="700" height="430" /></Link>
              <PostMeta post={post} />
              <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
              <p>{post.excerpt}</p>
              <Link className="blog-button" to={`/blog/${post.slug}`}>Leer más<span className="sr-only">: {post.title}</span></Link>
            </article>
          ))}
          {!filtered.length && <div className="blog-empty" role="status"><h2>No encontramos artículos</h2><p>Prueba otra búsqueda o consulta todas las categorías.</p><button className="blog-button" onClick={() => { setSearch(''); setCategory(''); }}>Ver todos los artículos</button></div>}
        </div>
        <aside className="blog-sidebar">
          <label className="blog-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" /></svg><input type="search" aria-label="Buscar artículos" placeholder="Buscar" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
          <h2>Categorías</h2>
          <ul className="blog-categories">{categories.map((item) => <li key={item}><button aria-pressed={category === item} onClick={() => setCategory(category === item ? '' : item)}>{item} <span>({POSTS.filter((post) => post.category === item).length})</span></button></li>)}</ul>
          {category && <button className="blog-clear" onClick={() => setCategory('')}>Ver todas las categorías ×</button>}
          <h2>Artículos recientes</h2>
          <div className="blog-recent">{POSTS.slice(0, 3).map((post) => <Link to={`/blog/${post.slug}`} key={post.slug}><img src={post.image} alt="" width="80" height="80" loading="lazy" /><div><h3>{post.title}</h3><span>{post.date}</span></div></Link>)}</div>
        </aside>
      </section>
      <CTABanner />
    </div>
  );
}
