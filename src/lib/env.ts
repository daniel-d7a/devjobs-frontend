export const API_URL =
  process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8787';

export const AUTH_COOKIE_NAME =
  process.env.AUTH_COOKIE_NAME ?? 'devjobs_token';
