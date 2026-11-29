import type { APIRoute } from 'astro';
import { config } from '../config';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', config.domain).href}\n`, {
    headers: { 'Content-Type': 'text/plain' },
  });
