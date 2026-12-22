import type { APIRoute } from 'astro';

export const prerender = false;

/**
 * Replaces Astro's on-demand image endpoint in production builds.
 * All images are generated at build time, so no request needs it.
 */
export const GET: APIRoute = () => new Response('Not Found', { status: 404 });
