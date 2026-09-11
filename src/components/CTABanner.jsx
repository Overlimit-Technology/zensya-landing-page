export default function CTABanner({
  title = "¿Listo Para Digitalizar la Gestión de Tu Clínica?",
  subtitle = "Únete a las clínicas y consultorios que ya optimizan su día a día con Zensya.",
}) {
  return (
    <section className="px-6 pt-10 pb-16">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-mint px-8 py-16 text-center">
          <span className="absolute top-8 left-10 text-navy/70 text-xl">✦</span>
          <span className="absolute bottom-10 right-14 text-navy/50 text-lg">✦</span>
          <div className="absolute inset-0 border-2 border-navy/10 rounded-[2.5rem] scale-110 pointer-events-none" />

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading mb-3 max-w-xl mx-auto">
            {title}
          </h2>
          <p className="text-navy/60 text-sm mb-8 max-w-md mx-auto">{subtitle}</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu Correo Electrónico"
              className="flex-1 px-5 py-3 rounded-full bg-white/90 text-sm outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-navy text-white text-sm font-medium hover:bg-navy-soft transition-colors"
            >
              Unirme
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
