import type { APIRoute } from 'astro';
import { languages, route } from '../profile';

export const GET: APIRoute = ({ site }) => {
  const links = languages.map((code) => new URL(route(code), site).href);
  const variants = [...languages, 'x-default']
    .map(
      (lang, i) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${links[i] ?? links[0]}"/>`,
    )
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${links
  .map(
    (url) => `  <url>
    <loc>${url}</loc>
${variants}
  </url>`,
  )
  .join('\n')}
</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
