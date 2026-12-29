import type { APIRoute } from 'astro';

const BASE = 'https://holsten-times.de';

export const GET: APIRoute = async () => {
  const pages = ['/', '/chronik/', '/beschwerde/', '/aemter/', '/beweise/', '/muell/', '/impressum/', '/datenschutz/'];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map((p) => `  <url>\n    <loc>${BASE}${p}</loc>\n  </url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
