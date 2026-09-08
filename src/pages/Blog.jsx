import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CTABanner from "../components/CTABanner";
import { POSTS } from "../data/posts";

export default function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Ideas y Novedades Sobre Gestión Clínica"
        subtitle="Artículos para ayudarte a administrar tu consultorio de forma más simple y eficiente."
      />

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="bg-sky rounded-2xl p-6 flex flex-col hover:bg-sky/70 transition-colors"
            >
              <div className="h-32 rounded-xl bg-white/70 mb-5" />
              <span className="text-mint-dark text-xs font-medium mb-2">{post.category}</span>
              <h3 className="font-display font-semibold text-navy text-base leading-snug mb-2">
                {post.title}
              </h3>
              <p className="text-ink/50 text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
              <span className="text-ink/40 text-xs">{post.date}</span>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
