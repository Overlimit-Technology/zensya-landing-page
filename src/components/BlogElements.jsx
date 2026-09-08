import { useState } from 'react';

export function PostMeta({ post }) {
  return <div className="blog-meta"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 11h18" /></svg>{post.date}</span><span>{post.category}</span></div>;
}

export function BlogReviews({ slug }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  function submitReview(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name').trim();
    const text = data.get('review').trim();
    if (!name || !text) return;
    setReviews([...reviews, { name, text, rating, id: `${slug}-${Date.now()}` }]);
    event.currentTarget.reset();
    setRating(5);
  }
  return <section className="blog-reviews" aria-labelledby="reviews-heading">
    <h2 id="reviews-heading">Opiniones de los lectores</h2>
    {reviews.length === 0 && <p className="blog-review-empty">Comparte tu opinión y empieza la conversación.</p>}
    <div aria-live="polite">{reviews.map((review) => <article className="blog-review" key={review.id}><div className="blog-review-person"><span className="blog-avatar">{review.name.charAt(0).toUpperCase()}</span><div><h3>{review.name}</h3><span className="blog-stars" aria-label={`${review.rating} de 5 estrellas`}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span></div></div><p>{review.text}</p></article>)}</div>
    <form className="blog-review-form" onSubmit={submitReview}>
      <h2>Escribe tu opinión</h2>
      <p className="blog-form-note">Tu opinión se muestra solo en esta sesión. Aún no se publica ni se envía.</p>
      <label htmlFor="review-name">Nombre</label><input id="review-name" name="name" autoComplete="name" placeholder="Tu nombre" required maxLength={80} />
      <label htmlFor="review-email">Correo electrónico</label><input id="review-email" name="email" type="email" autoComplete="email" placeholder="nombre@ejemplo.com" required />
      <fieldset><legend>Tu valoración</legend><div className="blog-rating">{[1, 2, 3, 4, 5].map((value) => <label key={value}><input type="radio" name="rating" value={value} checked={rating === value} onChange={() => setRating(value)} /><span aria-hidden="true">{value <= rating ? '★' : '☆'}</span><span className="sr-only">{value} de 5 estrellas</span></label>)}</div></fieldset>
      <label htmlFor="review-text">Tu opinión</label><textarea id="review-text" name="review" placeholder="Escribe tu opinión" required rows={5} maxLength={3000} />
      <button className="blog-button" type="submit">Añadir opinión</button>
    </form>
  </section>;
}
