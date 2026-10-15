import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const LINKS = [
  { label: "Inicio", to: "/" },
  { label: "Soluciones", to: "/soluciones" },
  { label: "Planes", to: "/pricing" },
  { label: "Blog", to: "/blog" },
  { label: "Carreras", to: "/careers" },
  { label: "Contacto", to: "/contact-us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-navy">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C12 6 8 6 8 10C8 12.5 9.8 14 12 14C14.2 14 16 12.5 16 10C16 6 12 6 12 2Z" fill="#1FD1A6" />
            <path d="M12 22C12 18 16 18 16 14C16 11.5 14.2 10 12 10C9.8 10 8 11.5 8 14C8 18 12 18 12 22Z" fill="#1FD1A6" opacity="0.6" />
          </svg>
          <span className="text-white font-display font-semibold text-lg">Zensya</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-2">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm px-3 py-1.5 rounded-full transition-colors ${
                pathname === link.to
                  ? "text-navy bg-mint"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button className="px-5 py-2 text-sm text-white/90 border border-white/25 rounded-full hover:border-white/50 transition-colors">
            Login
          </button>
          <button className="px-5 py-2 text-sm text-navy bg-mint rounded-full font-medium hover:bg-mint-dark transition-colors">
            Let's Talk
          </button>
        </div>

        <button className="lg:hidden text-white" onClick={() => setOpen(!open)} aria-label="Abrir menú">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-navy-soft px-6 py-6 flex flex-col gap-4">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="text-white/80 text-sm">
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 pt-2">
            <button className="flex-1 px-4 py-2 text-sm text-white border border-white/25 rounded-full">Login</button>
            <button className="flex-1 px-4 py-2 text-sm text-navy bg-mint rounded-full font-medium">Let's Talk</button>
          </div>
        </div>
      )}
    </header>
  );
}
