'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export function HeroSearch() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/jobs?q=${encodeURIComponent(trimmed)}` : '/jobs');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-xl border border-[#e4e4e7] bg-white p-1.5 shadow-xs"
    >
      <Search className="ml-3 h-4 w-4 shrink-0 text-[#a1a1aa]" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search roles, stacks, or companies..."
        className="w-full bg-transparent px-2 py-2 text-sm text-[#09090b] placeholder:text-[#a1a1aa] focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-lg bg-[#09090b] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#27272a]"
      >
        Find Jobs
      </button>
    </form>
  );
}
