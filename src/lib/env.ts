export const API_URL =
  process.env.NODE_ENV === 'production'
    ? (process.env.API_URL ?? 'https://devjobs-api.eyadabdou862.workers.dev')
    : (process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8787');

export const AUTH_COOKIE_NAME =
  process.env.AUTH_COOKIE_NAME ?? 'devjobs_token';

type FetcherLike = { fetch: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response> };

export async function apiFetch(input: string, init?: RequestInit): Promise<Response> {
  try {
    // @ts-expect-error cloudflare:workers is provided by workerd at runtime
    const mod = (await import(/* @vite-ignore */ /* webpackIgnore: true */ 'cloudflare:workers')) as {
      env?: { API?: FetcherLike };
    };
    if (mod?.env?.API) {
      const { cache: _cache, ...rest } = init ?? {};
      return mod.env.API.fetch(input, rest);
    }
  } catch {
    // Fallback to standard fetch outside Cloudflare Workers
  }
  return fetch(input, init);
}
