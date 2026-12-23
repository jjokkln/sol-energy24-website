import type { NextConfig } from "next";

// Sicherheits-Header für jede Antwort. Die Seite lädt nichts von fremden Domains;
// Mailversand und MeisterTask laufen über den Server. Neuer Dienst im Browser → in die CSP.
// 'unsafe-inline' bleibt wegen der Inline-Skripte von Next; 'unsafe-eval' nur im Dev-Server.
const istDev = process.env.NODE_ENV === 'development';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${istDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  // Nur live: Lokal (http://localhost) würde der Browser Umleitungen auf https umbiegen.
  ...(istDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const sicherheitsHeader = [
  { key: 'Content-Security-Policy', value: csp },
  // Ohne includeSubDomains: Unter der Domain können weitere Dienste ohne https laufen.
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
];

const nextConfig: NextConfig = {
  // Eigenständiger Server unter .next/standalone, startet mit `npm start`.
  output: 'standalone',
  // Der Projektordner ist die Wurzel, auch wenn darüber eine weitere package-lock.json liegt.
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  images: {
    qualities: [75, 90, 100],
  },
  reactCompiler: true,
  async headers() {
    return [{ source: '/:path*', headers: sicherheitsHeader }];
  },
  async redirects() {
    return [
      { source: '/referenzen', destination: '/', permanent: true },
      // Adressen der alten WordPress-Seite auf sol-energy24.de.
      { source: '/beratung', destination: '/konfigurator', permanent: true },
      { source: '/anfrage-privat', destination: '/konfigurator', permanent: true },
      { source: '/anfrage-gewerblich', destination: '/gewerbe', permanent: true },
      { source: '/kjw-foerderung-442', destination: '/foerderung', permanent: true },
      { source: '/danke-kfw', destination: '/foerderung', permanent: true },
      { source: '/contacts', destination: '/', permanent: true },
      { source: '/portfolio-carousel', destination: '/', permanent: true },
      { source: '/portfolio/:pfad*', destination: '/', permanent: true },
      { source: '/portfolio_group/:pfad*', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
