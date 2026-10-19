/** @type {import('next').NextConfig} */

/**
 * Content-Security-Policy.
 *
 * `'unsafe-inline'` y `'unsafe-eval'` en script-src son necesarios para el
 * bootstrap del App Router y para GSAP/framer-motion. Para endurecerlo del todo
 * habría que migrar a nonces vía middleware, lo que queda como mejora futura.
 * Aun así, `frame-ancestors`, `object-src` y `base-uri` cierran clickjacking,
 * inyección de plugins y secuestro de URLs relativas.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  // Los dominios de imagen remota permitidos en `images.remotePatterns`.
  "img-src 'self' data: blob: https://i.imgur.com https://upload.wikimedia.org https://cdn-icons-png.flaticon.com https://raw.githubusercontent.com",
  "media-src 'self' data: blob:",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  // Los formularios no hacen POST a ningún sitio: abren WhatsApp o mailto.
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  // Clickjacking (legado; `frame-ancestors` lo cubre en navegadores modernos).
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig = {
  // No anunciar el framework ni su versión.
  poweredByHeader: false,
  reactStrictMode: true,

  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.imgur.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: 'cdn-icons-png.flaticon.com',
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
      },
    ],
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
