import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import atlas from 'world-atlas/land-110m.json';
import type { Topology } from 'topojson-specification';
import sharp from 'sharp';

// Bake the land mask into a 1.5° lattice. Each dot needs just two byte coordinates.
// No map engine or coastline data needs to be loaded in the browser.
export async function GET() {
  const projection = geoEquirectangular()
    .scale(120 / Math.PI)
    .translate([120, 60]);
  const land = feature(atlas as unknown as Topology, 'land');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120"><path d="${geoPath(projection)(land)}"/></svg>`;
  const mask = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
  const dots: number[] = [];
  for (let y = 0; y < 120; y++) {
    const step = 1 / Math.cos(((y - 59.5) * Math.PI) / 120);
    for (let i = 0; i < 240; i += step) {
      const x = Math.floor(i);
      if (mask[y * 240 + x] > 110) dots.push(x, y);
    }
  }
  return new Response(new Uint8Array(dots), {
    headers: { 'Content-Type': 'application/octet-stream' },
  });
}
