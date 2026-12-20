import { defineConfig, type Plugin } from 'vitest/config';
import { loadEnv, type HtmlTagDescriptor } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

/**
 * SEO com o endereço do site (VITE_SITE_URL, em .env.production: https://mewmewdevart.online/).
 * Com ele, o build põe canonical, og:url e og:image absolutos e gera robots.txt e sitemap.xml.
 * Sem ele, o build continua funcionando, só sem as URLs absolutas.
 */
function seo(siteUrl: string | undefined): Plugin {
  const base = siteUrl ? siteUrl.replace(/\/?$/, '/') : '';
  return {
    name: 'ponto-seguro-seo',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = [
        { tag: 'meta', attrs: { property: 'og:image', content: `${base || './'}og-1200x630.png` }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${base || './'}og-1200x630.png` }, injectTo: 'head' },
      ];
      if (base) {
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: base }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: base }, injectTo: 'head' },
        );
      }
      return tags;
    },
    generateBundle() {
      const robots = `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}sitemap.xml\n` : ''}`;
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (base) {
        const hoje = new Date().toISOString().slice(0, 10);
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}</loc><lastmod>${hoje}</lastmod></url>\n</urlset>\n`,
        });
      }
    },
  };
}

/** A mesma CSP do public/.htaccess, para o `npm run preview` se comportar como a HostGator. */
const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; " +
  "connect-src 'self' https://viacep.com.br https://brasilapi.com.br https://geocoding-api.open-meteo.com https://api.open-meteo.com " +
  "https://air-quality-api.open-meteo.com https://apiprevmet3.inmet.gov.br; worker-src 'self'; manifest-src 'self'; object-src 'none'; " +
  "base-uri 'self'; form-action 'self'; frame-ancestors 'none'";

export default defineConfig(({ mode }) => ({
  base: './',
  preview: {
    headers: { 'Content-Security-Policy': CSP, 'X-Frame-Options': 'DENY', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' },
  },
  plugins: [
    seo(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL),
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'favicon-16x16.png', 'favicon-32x32.png', 'icone-apple-180x180.png', 'logo.svg'],
      manifest: {
        name: 'Ponto Seguro — Calma, nós temos um plano.',
        short_name: 'Ponto Seguro',
        description:
          'Prepare sua família com antecedência para enchente, deslizamento, vendaval, calor, frio, seca e queimadas. Funciona sem internet.',
        lang: 'pt-BR',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'any',
        background_color: '#f5f6f2',
        theme_color: '#4d5382',
        id: './',
        categories: ['health', 'utilities'],
        // Atalhos: aparecem ao clicar com o botão direito no ícone (computador) ou ao segurar o ícone (Android).
        shortcuts: [
          { name: 'Emergência', short_name: 'Emergência', description: 'Números 192, 193, 199 e 190', url: './#/emergencia' },
          { name: 'Estou fora de casa', short_name: 'Fora de casa', description: 'O que fazer na rua, no carro ou no transporte', url: './#/fora' },
          { name: 'O que fazer', short_name: 'O que fazer', description: 'Guias de antes, durante e depois', url: './#/guias' },
        ],
        // Prints na janela de instalação: largo para computador, estreito para celular.
        screenshots: [
          { src: 'screenshots/computador-meu-plano.png', sizes: '1440x900', type: 'image/png', form_factor: 'wide', label: 'Meu plano no computador' },
          { src: 'screenshots/celular-meu-plano.png', sizes: '780x1688', type: 'image/png', form_factor: 'narrow', label: 'Meu plano no celular' },
        ],
        icons: [
          { src: 'android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icone-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,ico,webmanifest,json,woff2}'],
        navigateFallback: 'index.html',
        globIgnores: ['**/og-1200x630.png', '**/screenshots/**', '**/site.webmanifest'],
      },
    }),
  ],
  test: {
    environment: 'node',
  },
}));
