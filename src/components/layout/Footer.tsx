import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-[#e4e4e7] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-[#52525b] sm:flex-row sm:px-6">
        <p>© 2026 DevJobs. Curated for serious engineers.</p>
        <div className="flex items-center gap-6">
          <Link href="/jobs" className="transition-colors hover:text-[#09090b]">
            Browse Jobs
          </Link>
          <Link href="/saved" className="transition-colors hover:text-[#09090b]">
            Saved Roles
          </Link>
          <Link href="/post-job" className="transition-colors hover:text-[#09090b]">
            Post a Job
          </Link>
          <Link href="/dashboard" className="transition-colors hover:text-[#09090b]">
            Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
