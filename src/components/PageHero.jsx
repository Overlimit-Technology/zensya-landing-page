export default function PageHero({ eyebrow, title, subtitle, cta }) {
  return (
    <section className="pt-36 pb-16 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-mint-light text-mint-dark text-xs font-medium mb-6">
          {eyebrow}
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-heading mb-5">
          {title}
        </h1>
        {subtitle && (
          <p className="text-ink/55 text-base leading-relaxed max-w-xl mx-auto mb-8">
            {subtitle}
          </p>
        )}
        {cta && (
          <button className="px-6 py-3 rounded-full bg-mint text-heading font-medium text-sm hover:bg-mint-dark transition-colors">
            {cta}
          </button>
        )}
      </div>
    </section>
  );
}
