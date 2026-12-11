'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bookmark } from 'lucide-react';
import { toast } from 'sonner';
import { toggleSaveJobAction } from '@/app/actions';
import { useSession } from '@/providers/AppProvider';

interface SaveJobButtonProps {
  jobId: string;
  variant?: 'icon' | 'button';
}

export function SaveJobButton({ jobId, variant = 'icon' }: SaveJobButtonProps) {
  const router = useRouter();
  const { user, savedIds, setSavedIds } = useSession();
  const [pending, setPending] = useState(false);

  if (!user) {
    return null;
  }

  const isSaved = savedIds.includes(jobId);

  async function handleToggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (pending) return;
    setPending(true);
    try {
      const result = await toggleSaveJobAction(jobId, isSaved);
      if (!result.ok) {
        if (result.unauthorized) {
          toast.error(result.error);
          router.push('/login');
          router.refresh();
          return;
        }
        toast.error(result.error);
        return;
      }
      if (isSaved) {
        setSavedIds(savedIds.filter((id) => id !== jobId));
        toast.success('Removed from saved jobs');
      } else {
        setSavedIds([jobId, ...savedIds]);
        toast.success('Job saved');
      }
      router.refresh();
    } catch {
      toast.error('Could not update saved job');
    } finally {
      setPending(false);
    }
  }

  if (variant === 'button') {
    return (
      <button
        type="button"
        onClick={handleToggle}
        disabled={pending}
        className={`flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-60 ${
          isSaved
            ? 'border-[#2563eb] bg-[#eef0ff] text-[#2563eb]'
            : 'border-[#e4e4e7] bg-white text-[#09090b] hover:bg-[#f4f4f5]'
        }`}
      >
        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        {isSaved ? 'Saved' : 'Save Job'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={pending}
      aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'}
      title={isSaved ? 'Remove from saved jobs' : 'Save job'}
      className={`rounded-md p-1.5 transition-colors disabled:opacity-60 ${
        isSaved
          ? 'text-[#2563eb] hover:bg-[#eef0ff]'
          : 'text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#09090b]'
      }`}
    >
      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
    </button>
  );
}
