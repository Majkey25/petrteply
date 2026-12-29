import type { APIRoute } from 'astro';
import { contact, tel, base } from '../profile';

export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Teplý;Petr;;;',
      'FN:' + contact.name,
      'TEL;TYPE=WORK,VOICE:' + tel,
      'EMAIL;TYPE=INTERNET,WORK:' + contact.email,
      `ADR;TYPE=WORK:;;${contact.street};${contact.city};;${contact.zip};Czechia`,
      'URL:' + new URL(base, site).href,
      'END:VCARD',
      '',
    ].join('\r\n'),
    { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } },
  );
