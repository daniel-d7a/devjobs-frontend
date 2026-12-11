'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, Menu, Terminal, X } from 'lucide-react';
import { toast } from 'sonner';
import { logoutAction } from '@/app/actions';
import { getInitials } from '@/lib/format';
import { useSession } from '@/providers/AppProvider';

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, savedIds, setUser, setSavedIds } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const savedCount = savedIds.length;

  const isAuthPage = pathname === '/login' || pathname === '/register';
  if (isAuthPage) return null;

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logoutAction();
      setUser(null);
      setSavedIds([]);
      toast.success('Signed out');
      router.push('/');
      router.refresh();
    } catch {
      toast.error('Failed to sign out');
    } finally {
      setLoggingOut(false);
      setMobileOpen(false);
    }
  }

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors ${
      active ? 'text-[#2563eb]' : 'text-[#52525b] hover:text-[#09090b]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e4e7] bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Brand */}
        <Link href="/" className="flex items-center gap-2.5 text-[#09090b]">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#09090b] text-white">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="text-base font-semibold tracking-tight">DevJobs</span>
        </Link>

        {/* Center: Primary Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link href="/jobs" className={navLinkClass(pathname.startsWith('/jobs'))}>
            Browse Jobs
          </Link>
          {user && (
            <Link href="/saved" className={navLinkClass(pathname === '/saved')}>
              Saved ({savedCount})
            </Link>
          )}
        </nav>

        {/* Right: Actions */}
        <div className="hidden items-center gap-4 md:flex">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className={navLinkClass(pathname.startsWith('/dashboard'))}
              >
                Dashboard
              </Link>
              <Link
                href="/post-job"
                className="rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272a]"
              >
                Post a Job
              </Link>
              <div className="flex items-center gap-2 rounded-md border border-[#e4e4e7] bg-white px-2.5 py-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f4f4f5] text-[11px] font-semibold text-[#09090b]">
                  {getInitials(user.name)}
                </span>
                <span className="max-w-[120px] truncate text-xs font-medium text-[#09090b]">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  title="Sign out"
                  aria-label="Sign out"
                  className="ml-1 rounded p-1 text-[#52525b] transition-colors hover:bg-[#f4f4f5] hover:text-[#09090b] disabled:opacity-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-[#52525b] transition-colors hover:text-[#09090b]"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272a]"
              >
                Create Account
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="rounded-md border border-[#e4e4e7] p-2 text-[#52525b] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#e4e4e7] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              href="/jobs"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass(pathname.startsWith('/jobs'))}
            >
              Browse Jobs
            </Link>
            {user && (
              <Link
                href="/saved"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass(pathname === '/saved')}
              >
                Saved ({savedCount})
              </Link>
            )}
            <div className="my-1 border-t border-[#e4e4e7]" />
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass(pathname.startsWith('/dashboard'))}
                >
                  Dashboard
                </Link>
                <Link
                  href="/post-job"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-fit rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white"
                >
                  Post a Job
                </Link>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-medium text-[#52525b]">
                    Signed in as {user.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#dc2626]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3 pt-1">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-[#e4e4e7] px-4 py-2 text-xs font-medium text-[#09090b]"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full bg-[#09090b] px-4 py-2 text-xs font-semibold text-white"
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
