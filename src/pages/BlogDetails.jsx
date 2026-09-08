import { Link, useParams } from 'react-router-dom';
import { POSTS } from '../data/posts';
import CTABanner from '../components/CTABanner';
import { BlogReviews, PostMeta } from '../components/BlogElements';
import '../blog.css';

export default function BlogDetails() {
  const { slug } = useParams();
  const post = POSTS.find((item) => item.slug === slug);
  if (!post) return <div className="blog-page blog-not-found"><h1>Artículo no encontrado</h1><Link className="blog-button" to="/blog">Volver al blog</Link></div>;
  return <div className="blog-page">
    <article className="blog-detail">
      <img className="blog-detail-image" src={post.image} alt={post.imageAlt} width="1000" height="550" fetchPriority="high" />
      <PostMeta post={post} />
      <h1>{post.title}</h1>
      <p className="blog-intro">{post.excerpt}</p>
      <div className="blog-author"><span className="blog-avatar" aria-hidden="true">Z</span><div><p>{post.author}</p><span>Gestión y tecnología para tu clínica</span></div></div>
      <div className="blog-content">{post.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      <ul className="blog-highlights">{post.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true">✓</span>{highlight}</li>)}</ul>
      <BlogReviews key={slug} slug={slug} />
      <Link className="blog-back" to="/blog">← Volver al blog</Link>
    </article>
    <CTABanner />
  </div>;
}
