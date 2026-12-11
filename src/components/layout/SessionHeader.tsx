import { Navbar } from '@/components/layout/Navbar';
import { getServerSavedJobs, getServerSession } from '@/lib/server-api';
import { SessionHydrator } from '@/providers/AppProvider';

export async function SessionHeader() {
  const { user } = await getServerSession();
  const saved = user ? await getServerSavedJobs() : { savedIds: [] };

  return (
    <>
      <SessionHydrator user={user} savedIds={saved.savedIds} />
      <Navbar />
    </>
  );
}

export function NavbarSkeleton() {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#e4e4e7] bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="h-6 w-28 animate-pulse rounded bg-[#f4f4f5]" />
        <div className="hidden h-5 w-40 animate-pulse rounded bg-[#f4f4f5] md:block" />
        <div className="h-8 w-32 animate-pulse rounded-full bg-[#f4f4f5]" />
      </div>
    </header>
  );
}
