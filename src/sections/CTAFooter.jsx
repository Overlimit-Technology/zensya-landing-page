const FOOTER_COLS = [
  { title: "Producto", links: ["Novedades", "Seguridad", "App Móvil", "Extensión de Chrome", "Actualización iOS"] },
  { title: "Empresa", links: ["Sobre Nosotros", "Empleo", "Preguntas Frecuentes", "Aviso de Privacidad", "Términos y Condiciones"] },
  { title: "Soporte", links: ["Centro de Ayuda", "Hablar con Soporte", "Integraciones", "Estado del Sistema"] },
];

export default function CTAFooter() {
  return (
    <section className="px-6 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-mint px-8 py-16 text-center mb-16">
          <span className="absolute top-8 left-10 text-navy/70 text-xl">✦</span>
          <span className="absolute bottom-10 right-14 text-navy/50 text-lg">✦</span>
          <div className="absolute inset-0 border-2 border-navy/10 rounded-[2.5rem] scale-110 pointer-events-none" />

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy mb-3 max-w-xl mx-auto">
            ¿Listo Para Digitalizar la Gestión de Tu Clínica?
          </h2>
          <p className="text-navy/60 text-sm mb-8 max-w-md mx-auto">
            Únete a las clínicas y consultorios que ya optimizan su día a día con Zensya.
          </p>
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

        <footer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path d="M12 2C12 6 8 6 8 10C8 12.5 9.8 14 12 14C14.2 14 16 12.5 16 10C16 6 12 6 12 2Z" fill="#1FD1A6" />
                <path d="M12 22C12 18 16 18 16 14C16 11.5 14.2 10 12 10C9.8 10 8 11.5 8 14C8 18 12 18 12 22Z" fill="#1FD1A6" opacity="0.6" />
              </svg>
              <span className="font-display font-semibold text-navy">Zensya</span>
            </div>
            <p className="text-ink/50 text-sm mb-1">+56 9 0000 0000</p>
            <p className="text-ink/50 text-sm mb-1">hola@zensya.com</p>
            <p className="text-ink/50 text-sm">Santiago, Chile</p>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <p className="font-display font-medium text-navy text-sm mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-ink/50 text-sm hover:text-navy transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </footer>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-navy/10 text-ink/40 text-xs">
          <p>©2026 Zensya. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="X">✕</a>
          </div>
        </div>
      </div>
    </section>
  );
}
