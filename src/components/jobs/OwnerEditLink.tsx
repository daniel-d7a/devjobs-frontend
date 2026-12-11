'use client';

import Link from 'next/link';
import { useSession } from '@/providers/AppProvider';

interface OwnerEditLinkProps {
  jobId: string;
  jobUserId: string;
}

export function OwnerEditLink({ jobId, jobUserId }: OwnerEditLinkProps) {
  const { user } = useSession();

  if (user?.id !== jobUserId) return null;

  return (
    <div className="mt-5 flex items-center justify-between border-t border-[#e4e4e7] pt-4 text-xs">
      <span className="text-[#52525b]">Manage this post?</span>
      <Link
        href={`/dashboard/edit/${jobId}`}
        className="font-medium text-[#2563eb] underline-offset-2 hover:underline"
      >
        Edit Listing
      </Link>
    </div>
  );
}
