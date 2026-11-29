import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { config } from '../config';
import { content } from '../content';

const require = createRequire(import.meta.url);
const font = (w: number) => readFile(require.resolve(`@fontsource/inter/files/inter-latin-${w}-normal.woff`));

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

// Open Graph image (1200x630) generated at build time from the config and copy.
export const GET: APIRoute = async () => {
  const svg = await satori(
    h(
      'div',
      {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        boxSizing: 'border-box',
        background: '#0b0c0e',
        color: '#eceef1',
        fontFamily: 'Inter',
        backgroundImage: 'radial-gradient(circle at 85% 0%, rgba(243,181,69,0.18), transparent 55%)',
      },
      [
        h('div', { display: 'flex', fontSize: 34, fontWeight: 700 }, [
          config.name,
          h('span', { color: '#f3b545' }, '.'),
        ]),
        h(
          'div',
          {
            display: 'flex',
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            maxWidth: 1000,
          },
          content.hero.headline,
        ),
        h('div', { display: 'flex', fontSize: 28, color: '#b4b8c0', maxWidth: 1000 }, content.meta.ogLine),
      ],
    ) as never,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Inter', data: await font(400), weight: 400, style: 'normal' },
        { name: 'Inter', data: await font(700), weight: 700, style: 'normal' },
      ],
    },
  );
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
