import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import sharp from 'sharp';

const root = 'https://majkey25.github.io/petrteply/';
const read = (file) => readFileSync('dist/' + file, 'utf8');
const languages = { en: root, cs: root + 'cs/', 'x-default': root };
const pages = { en: read('index.html'), cs: read('cs/index.html') };

for (const [lang, html] of Object.entries(pages)) {
  test(lang + ' page preserves navigation and contact details without JavaScript', () => {
    assert.ok(html.includes(`<html lang="${lang}"`));
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, new Set(ids).size);
    for (const section of ['hero', 'about', 'services', 'sectors', 'region', 'contact']) {
      assert.ok(ids.includes(section + '-title'), section);
      assert.ok(html.includes('aria-labelledby="' + section + '-title"'), section);
    }
    for (const id of ['top', 'about', 'services', 'sectors', 'region', 'contact']) {
      assert.ok(ids.includes(id), id);
      assert.ok(html.includes('href="#' + id + '"'), id);
    }
    for (const link of [
      'mailto:petr.teply25@gmail.com',
      'tel:+420602696279',
      'https://www.linkedin.com/in/petr-teply-63b69326/',
    ]) {
      assert.ok(html.includes(`href="${link}"`));
    }
    assert.ok(html.includes('63446715'));
  });

  test(lang + ' exposes the right language, profile and sharing metadata', () => {
    assert.ok(html.includes(`rel="canonical" href="${languages[lang]}"`));
    for (const [code, url] of Object.entries(languages)) {
      assert.ok(html.includes(`hreflang="${code}" href="${url}"`));
    }
    const graph = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1],
    )['@graph'];
    const page = graph.find((entry) => entry['@type'] === 'ProfilePage');
    const person = graph.find((entry) => entry['@type'] === 'Person');
    assert.equal(page.mainEntity['@id'], person['@id']);
    assert.equal(page.inLanguage, lang);
    assert.equal(page.url, languages[lang]);
    assert.equal(person.name, 'Petr Teplý');
    assert.equal(person.makesOffer.length, 3);
    assert.ok(html.includes(`property="og:image" content="${root}social.jpg"`));
  });

  test(lang + ' keeps the interactive controls and fallbacks in sync', () => {
    // Astro combines component styles. A shared keyframe name silently replaces one animation.
    assert.match(html, /@keyframes sculpture-turn\s*\{/);
    assert.match(html, /@keyframes portrait-turn\s*\{/);
    assert.match(html, /<h1[^>]*aria-label="Petr Teplý"/);
    assert.ok(
      html.includes(
        'data-pause="' + (lang === 'cs' ? 'Pozastavit animace' : 'Pause animations') + '"',
      ),
    );
    assert.equal(html.match(/type="range"/g)?.length, 2);
    assert.ok(html.includes('data-solved="' + (lang === 'cs' ? 'Dohodnuto!' : 'Agreed!') + '"'));
    const years = [...html.matchAll(/href="#year-(\d{4})"/g)].map((m) => m[1]);
    assert.deepEqual(years, ['2026', '2015', '2012', '2007']);
    for (const year of years) assert.ok(html.includes('id="year-' + year + '"'));
    assert.match(html, /<svg class="globe"/);
    assert.equal(html.match(/<button\b[^>]*aria-pressed=/g)?.length, 4);
    assert.ok(html.includes('data-source="/petrteply/earth.bin"'));
  });

  test(lang + ' loads all assets from the project directory', () => {
    const refs = [
      ...html.matchAll(/\s(?:src|href|data-source)="([^"]+)"/g),
      ...html.matchAll(/url\(["']?([^"')]+)["']?\)/g),
    ].map((match) => match[1]);
    for (const match of html.matchAll(/srcset="([^"]+)"/g)) {
      refs.push(...match[1].split(',').map((item) => item.trim().split(' ')[0]));
    }
    for (const ref of refs) {
      if (
        ref.startsWith('#') ||
        /^(tel:|mailto:|https:\/\/(?:docs.github.com|www.linkedin.com)\/)/.test(ref)
      )
        continue;
      const link = new URL(ref, languages[lang]).href;
      assert.ok(link.startsWith(root), link);
      const path = link.slice(root.length);
      assert.ok(existsSync('dist/' + path + (link.endsWith('/') ? 'index.html' : '')), link);
    }
  });
}

test('the globe contains a plausible set of land points on the 240 by 120 grid', () => {
  const land = readFileSync('dist/earth.bin');
  assert.equal(land.length % 2, 0);
  assert.ok(land.length > 8000 && land.length < 15000);
  for (let i = 0; i < land.length; i += 2) {
    assert.ok(land[i] < 240 && land[i + 1] < 120);
  }
});

test('discovery files only point to the public site', () => {
  const sitemap = read('sitemap.xml');
  const summary = read('llms.txt');
  assert.deepEqual(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]),
    [root, root + 'cs/'],
  );
  for (const address of Object.values(languages)) assert.ok(summary.includes(address));
  assert.doesNotMatch(sitemap + summary, /localhost|workers\.dev/);
  assert.match(read('404.html'), /noindex/);
});

test('the vCard uses CRLF and preserves Czech names', () => {
  const card = read('petr-teply.vcf');
  assert.ok(card.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\nN:Teplý;Petr;;;\r\n'));
  assert.ok(card.includes('TEL;TYPE=WORK,VOICE:+420602696279\r\n'));
  assert.ok(card.endsWith('URL:' + root + '\r\nEND:VCARD\r\n'));
});

test('the production CSS keeps both scroll timelines out of the animation shorthand', () => {
  const styles = [...pages.en.matchAll(/<style[^>]*>(.*?)<\/style>/gs)].map((m) => m[1]).join('\n');
  assert.equal(styles.match(/[;{]\s*animation-timeline:\s*view\(\)/g)?.length, 2);
  assert.doesNotMatch(styles, /animation:[^;}]*view\(\)/);
});

test('sharing image matches Open Graph dimensions', async () => {
  const { width, height } = await sharp('dist/social.jpg').metadata();
  assert.deepEqual([width, height], [1200, 630]);
});
