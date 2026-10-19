'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Mail, Phone, Youtube } from 'lucide-react';
import { activeSocials, loginUrl, site, type SocialKey } from '@/lib/site';

/* X y TikTok no existen en lucide-react, van como SVG inline. */
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

type IconProps = { className?: string };

const socialIcons: Record<SocialKey, React.ComponentType<IconProps>> = {
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  x: XIcon,
  youtube: Youtube,
  tiktok: TikTokIcon,
};

const footerLinks = {
  Producto: [
    { label: 'Módulos', href: '/#paginas' },
    { label: 'Precios', href: '/#precios' },
    { label: 'Comparar planes', href: '/#comparar-planes' },
    { label: 'Integraciones', href: '/#integraciones' },
  ],
  Empresa: [
    { label: 'Programa de Partnership', href: '/partnership' },
    { label: 'Beneficios', href: '/#beneficios' },
    { label: 'Testimonios', href: '/#testimonios' },
    { label: 'Contacto', href: '/#contacto' },
  ],
  Recursos: [
    { label: 'Preguntas frecuentes', href: '/#faq' },
    { label: 'Iniciar sesión', href: loginUrl, external: true },
    { label: 'Soporte', href: `mailto:${site.email.general}` },
    { label: 'Postular como partner', href: '/partnership#postular' },
  ],
  Legal: [
    { label: 'Política de privacidad', href: '/legal/privacidad' },
    { label: 'Términos y condiciones', href: '/legal/terminos' },
    { label: 'Política de cookies', href: '/legal/cookies' },
    { label: 'Protección de datos', href: `mailto:${site.email.privacy}` },
  ],
} as const;

function FooterLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  const isAbsolute = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');

  if (external || isAbsolute) {
    return (
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {label}
      </a>
    );
  }

  return <Link href={href}>{label}</Link>;
}

export default function Footer() {
  const socials = activeSocials();

  return (
    <footer className="footer-new">
      <div className="container mx-auto px-6">
        <div className="footer-grid-new">
          {/* Marca */}
          <div className="footer-brand-new">
            <Link href="/" aria-label="Zensya — ir al inicio">
              <Image
                src="/images/Mesa%20de%20trabajo%204.png"
                alt="Zensya"
                width={180}
                height={58}
                className="h-14 w-auto"
              />
            </Link>
            <p className="footer-tag-new">
              Plataforma de gestión clínica integral para equipos médicos modernos.
              Tecnología que simplifica tu operación.
            </p>

            {/* Contacto directo */}
            <div className="footer-contact-new">
              <a href={`mailto:${site.email.general}`} className="footer-mail-new">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {site.email.general}
              </a>

              {/* El teléfono sólo aparece si está configurado en lib/site.ts */}
              {site.phone.display && (
                <a href={`tel:${site.phone.e164}`} className="footer-mail-new">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {site.phone.display}
                </a>
              )}
            </div>

            {/* Redes sociales — sólo las que tienen URL configurada */}
            {socials.length > 0 && (
              <div className="footer-social-new">
                {socials.map(({ key, label, href }) => {
                  const Icon = socialIcons[key];
                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Zensya en ${label}`}
                      title={label}
                    >
                      <Icon className="h-[17px] w-[17px]" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Columnas de enlaces */}
          <div className="footer-cols-new">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <div className="footer-h-new">{category}</div>
                {links.map((link) => (
                  <FooterLink
                    key={link.label}
                    href={link.href}
                    label={link.label}
                    external={'external' in link ? link.external : undefined}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bot-new">
          <span>
            © {site.copyrightYear} {site.name}. Todos los derechos reservados.
          </span>
          <span className="footer-legal-new">
            <Link href="/legal/privacidad">Privacidad</Link>
            <Link href="/legal/terminos">Términos</Link>
            <Link href="/legal/cookies">Cookies</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
