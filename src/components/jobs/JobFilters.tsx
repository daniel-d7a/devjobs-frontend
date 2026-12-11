'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { CATEGORY_LABELS, JOB_TYPE_LABELS } from '@/lib/format';
import type { JobCategory, JobType } from '@/types';

export function JobFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentQ = searchParams.get('q') ?? '';
  const currentCategory = searchParams.get('category') ?? '';
  const currentJobType = searchParams.get('jobType') ?? '';
  const currentRemote = searchParams.get('remote') === 'true';

  const [q, setQ] = useState(currentQ);

  useEffect(() => {
    setQ(currentQ);
  }, [currentQ]);

  function updateParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('page');
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    const qs = params.toString();
    router.replace(qs ? `/jobs?${qs}` : '/jobs');
  }

  useEffect(() => {
    if (q === currentQ) return;
    const timer = setTimeout(() => {
      updateParams({ q: q.trim() || null });
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const hasFilters = Boolean(currentQ || currentCategory || currentJobType || currentRemote);

  return (
    <div className="rounded-xl border border-[#e4e4e7] bg-white p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a1a1aa]" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search roles, stacks, or companies..."
            className="w-full rounded-lg border border-[#e4e4e7] bg-[#fafaf9] py-2 pl-9 pr-3 text-sm text-[#09090b] placeholder:text-[#a1a1aa] focus:border-[#2563eb] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter by category"
            value={currentCategory}
            onChange={(e) => updateParams({ category: e.target.value || null })}
            className="rounded-lg border border-[#e4e4e7] bg-[#fafaf9] px-3 py-2 text-xs font-medium text-[#09090b] focus:border-[#2563eb] focus:outline-none"
          >
            <option value="">All Categories</option>
            {(Object.entries(CATEGORY_LABELS) as [JobCategory, string][]).map(([val, label]) => (
              <option key={val} value={val}>
                {label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by job type"
            value={currentJobType}
            onChange={(e) => updateParams({ jobType: e.target.value || null })}
            className="rounded-lg border border-[#e4e4e7] bg-[#fafaf9] px-3 py-2 text-xs font-medium text-[#09090b] focus:border-[#2563eb] focus:outline-none"
          >
            <option value="">All Job Types</option>
            {(Object.entries(JOB_TYPE_LABELS) as [JobType, string][]).map(([val, label]) => (
              <option key={val} value={val}>
                {label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => updateParams({ remote: currentRemote ? null : 'true' })}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
              currentRemote
                ? 'border-[#2563eb] bg-[#eef0ff] text-[#2563eb]'
                : 'border-[#e4e4e7] bg-white text-[#52525b] hover:text-[#09090b]'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                currentRemote ? 'bg-[#2563eb]' : 'border border-[#a1a1aa]'
              }`}
            />
            Remote Only
          </button>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQ('');
                router.replace('/jobs');
              }}
              className="px-2 py-1.5 text-xs font-medium text-[#52525b] transition-colors hover:text-[#09090b]"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
