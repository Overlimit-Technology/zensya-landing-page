const FOOTER_COLS = [
  { title: "Producto", links: [{ label: "Novedades", to: "/" }, { label: "Planes", to: "/pricing" }, { label: "Blog", to: "/blog" }] },
  { title: "Empresa", links: [{ label: "Sobre Nosotros", to: "/about-us" }, { label: "Carreras", to: "/careers" }, { label: "Contacto", to: "/contact-us" }] },
  { title: "Soporte", links: [{ label: "Centro de Ayuda", to: "/contact-us" }, { label: "Hablar con Soporte", to: "/contact-us" }, { label: "Estado del Sistema", to: "/" }] },
];

export default function Footer() {
  return (
    <footer className="px-6">
      <div className="mx-auto max-w-6xl pt-4 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path d="M12 2C12 6 8 6 8 10C8 12.5 9.8 14 12 14C14.2 14 16 12.5 16 10C16 6 12 6 12 2Z" fill="#1FD1A6" />
                <path d="M12 22C12 18 16 18 16 14C16 11.5 14.2 10 12 10C9.8 10 8 11.5 8 14C8 18 12 18 12 22Z" fill="#1FD1A6" opacity="0.6" />
              </svg>
              <span className="font-display font-semibold text-heading">Zensya</span>
            </div>
            <p className="text-ink/50 text-sm mb-1">+56 9 0000 0000</p>
            <p className="text-ink/50 text-sm mb-1">hola@zensya.com</p>
            <p className="text-ink/50 text-sm">Santiago, Chile</p>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <p className="font-display font-medium text-heading text-sm mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.to} className="text-ink/50 text-sm hover:text-heading transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-navy/10 text-ink/40 text-xs">
          <p>©2026 Zensya. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="X">✕</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
