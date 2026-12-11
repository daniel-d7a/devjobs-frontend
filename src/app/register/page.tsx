'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Form, Formik } from 'formik';
import { Terminal } from 'lucide-react';
import { toast } from 'sonner';
import { registerAction } from '@/app/actions';
import { FormInput } from '@/components/ui/FormFields';
import { registerSchema } from '@/lib/validation';
import { useSession } from '@/providers/AppProvider';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser } = useSession();

  const nextParam = searchParams.get('next');
  const nextUrl = nextParam && nextParam.startsWith('/') ? nextParam : '/dashboard';

  return (
    <div className="flex min-h-[calc(100vh-4.5rem)] flex-col items-center justify-center px-4 py-12">
      <Link href="/" className="mb-6 flex items-center gap-2.5 text-[#09090b]">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#09090b] text-white">
          <Terminal className="h-4 w-4" />
        </span>
        <span className="text-base font-semibold tracking-tight">DevJobs</span>
      </Link>

      <div className="w-full max-w-md rounded-xl border border-[#e4e4e7] bg-white p-7">
        <div className="text-center">
          <h1 className="text-xl font-semibold tracking-tight text-[#09090b]">
            Create your account
          </h1>
          <p className="mt-1 text-xs text-[#52525b]">
            Save roles and manage employer listings.
          </p>
        </div>

        <Formik
          initialValues={{ name: '', email: '', password: '', confirmPassword: '' }}
          validationSchema={registerSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              const result = await registerAction({
                name: values.name,
                email: values.email,
                password: values.password,
              });
              if (!result.ok) {
                toast.error(result.error);
                return;
              }
              setUser(result.data.user);
              toast.success('Account created!');
              router.push(nextUrl);
              router.refresh();
            } catch {
              toast.error('Could not create account');
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="mt-6 space-y-4" noValidate>
              <FormInput
                name="name"
                label="Name"
                type="text"
                autoComplete="name"
                placeholder="Alex Rivera"
              />
              <FormInput
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="alex@company.com"
              />
              <FormInput
                name="password"
                label="Password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
              />
              <FormInput
                name="confirmPassword"
                label="Confirm Password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full rounded-lg bg-[#09090b] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#27272a] disabled:opacity-60"
              >
                {isSubmitting ? 'Creating account...' : 'Create Account'}
              </button>
            </Form>
          )}
        </Formik>

        <p className="mt-5 text-center text-xs text-[#52525b]">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-[#2563eb] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
