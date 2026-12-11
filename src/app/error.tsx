'use client';

import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#dc2626]">
        Error
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-[#09090b]">Something went wrong</h1>
      <p className="mt-2 text-sm text-[#52525b]">
        We could not load this page right now. Please try again.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[#09090b] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272a]"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-[#e4e4e7] bg-white px-5 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-[#f4f4f5]"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
