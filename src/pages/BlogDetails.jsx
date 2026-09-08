import { Link, useParams } from "react-router-dom";
import { POSTS } from "../data/posts";
import CTABanner from "../components/CTABanner";

export default function BlogDetails() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug) ?? POSTS[0];
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="pt-36 pb-12 px-6">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-mint-light text-mint-dark text-xs font-medium mb-6">
            {post.category}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-navy mb-5">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-ink/40 text-sm mb-10">
            <span className="w-8 h-8 rounded-full bg-sky" />
            <span>{post.author}</span>
            <span>·</span>
            <span>{post.date}</span>
          </div>

          <div className="h-64 rounded-2xl bg-sky mb-10" />

          <div className="space-y-5">
            {post.content.map((p, i) => (
              <p key={i} className="text-ink/65 text-base leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-2xl font-bold text-navy mb-6">Más Artículos</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="bg-sky rounded-2xl p-5 hover:bg-sky/70 transition-colors"
              >
                <span className="text-mint-dark text-xs font-medium mb-2 block">{p.category}</span>
                <h3 className="font-display font-semibold text-navy text-sm leading-snug">{p.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
