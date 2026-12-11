import Link from 'next/link';

export default function JobNotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#52525b]">
        404 — Job Not Found
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-[#09090b]">Listing unavailable</h1>
      <p className="mt-2 text-sm text-[#52525b]">
        This role may have been filled or removed by the employer.
      </p>
      <Link
        href="/jobs"
        className="mt-6 rounded-full bg-[#09090b] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#27272a]"
      >
        Browse open roles
      </Link>
    </div>
  );
}
