const DEFAULT_API_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://devjobs-api.eyadabdou862.workers.dev'
    : 'http://127.0.0.1:8787';

export const API_URL =
  process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL;

export const AUTH_COOKIE_NAME =
  process.env.AUTH_COOKIE_NAME ?? 'devjobs_token';
