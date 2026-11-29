import type { APIRoute } from 'astro';
import { config } from '../config';

// Text-mark favicon built from the product name, so a rename updates it too.
export const GET: APIRoute = () =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0b0c0e"/><text x="32" y="45" font-family="Inter,Arial,sans-serif" font-size="38" font-weight="700" text-anchor="middle" fill="#f3b545">${config.name.charAt(0)}</text></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
