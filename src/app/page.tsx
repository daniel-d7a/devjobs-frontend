import Link from 'next/link';
import { Cpu, Globe, Layers, LayoutGrid, Server, Smartphone } from 'lucide-react';
import { HeroSearch } from '@/components/jobs/HeroSearch';
import { JobCard } from '@/components/jobs/JobCard';
import { getServerJobs } from '@/lib/server-api';
import type { JobCategory } from '@/types';

const CATEGORIES: { value: JobCategory; label: string; icon: typeof LayoutGrid }[] = [
  { value: 'frontend', label: 'Frontend', icon: LayoutGrid },
  { value: 'backend', label: 'Backend', icon: Server },
  { value: 'fullstack', label: 'Fullstack', icon: Layers },
  { value: 'mobile', label: 'Mobile', icon: Smartphone },
  { value: 'devops', label: 'DevOps', icon: Globe },
  { value: 'ai-ml', label: 'AI/ML', icon: Cpu },
];

export default async function HomePage() {
  const { jobs } = await getServerJobs({ page: 1, limit: 6 });

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6">
      {/* Hero Section */}
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-[#09090b] sm:text-[44px] sm:leading-[1.12]">
          Where serious engineers
          <br />
          find their next craft
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#52525b] sm:text-base">
          A curated board for product-minded developers, systems architects, and
          engineering-led teams. Transparent compensation on every role.
        </p>

        <HeroSearch />

        {/* Category Quick Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map(({ value, label, icon: Icon }) => (
            <Link
              key={value}
              href={`/jobs?category=${value}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-white px-4 py-1.5 text-xs font-medium text-[#09090b] transition-colors hover:border-[#a1a1aa] hover:bg-[#f4f4f5]"
            >
              <Icon className="h-3.5 w-3.5 text-[#52525b]" />
              {label}
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Opportunities */}
      <section className="mt-16">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight text-[#09090b]">
            Latest Opportunities
          </h2>
          <Link
            href="/jobs"
            className="text-xs font-medium text-[#2563eb] transition-colors hover:underline"
          >
            View all roles
          </Link>
        </div>

        {jobs.length === 0 ? (
          <div className="mt-6 rounded-xl border border-[#e4e4e7] bg-white p-12 text-center">
            <p className="text-sm font-medium text-[#09090b]">No jobs published yet</p>
            <p className="mt-1 text-xs text-[#52525b]">
              Check back soon or post the first developer role.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
