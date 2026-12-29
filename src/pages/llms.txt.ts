import type { APIRoute } from 'astro';
import { contact, content, route } from '../profile';

export const GET: APIRoute = ({ site }) => {
  const en = new URL(route('en'), site).href;
  const cs = new URL(route('cs'), site).href;
  const t = content.en;
  return new Response(
    [
      '# ' + contact.name,
      '> ' + t.description,
      '## Profile',
      `- [English profile](${en}#about). ${t.role} based in ${contact.city}, Czechia.`,
      `- [Český profil](${cs}). ${content.cs.description}`,
      `- [Experience](${en}#sectors). Petr worked at L&L Products from 2007 to 2026 before becoming independent.`,
      `- [Markets](${en}#region). Petr works across Europe and on selected international projects. He speaks Czech and English and can also negotiate in German and French.`,
      '## Services for industrial suppliers',
      ...t.services.map(([name, description]) => `- [${name}](${en}#services). "${description}"`),
      '## Contact',
      `- [Business enquiries](${en}#contact). Include your project, countries and timing.`,
      `- [LinkedIn](${contact.linkedin})`,
      '',
    ].join('\n\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
