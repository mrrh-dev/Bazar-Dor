'use client';
import { Button, Card, Input, Label, TextField } from '@heroui/react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';
import React, { Suspense, useEffect, useRef, useState } from 'react';
import { signIn } from '@/lib/auth-client';
import { toast } from 'react-toastify';

const SignInForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('from') || '/';
  const wasRedirected = searchParams.get('redirected') === '1';

  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<
    'google' | 'github' | null
  >(null);
  const hasShownToast = useRef(false);

  // Show a toast when the user was sent here from a protected route.
  useEffect(() => {
    if (wasRedirected && !hasShownToast.current) {
      hasShownToast.current = true;
      toast.info('এই পেজ দেখতে প্রথমে সাইন ইন করুন।');
    }
  }, [wasRedirected]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    setIsLoading(true);

    try {
      const { error } = await signIn.email({
        email: String(data.email),
        password: String(data.password),
        rememberMe: true,
      });

      if (error) {
        console.error('Sign-in failed:', error);
        toast.error(error.message || 'সাইন ইন করা যায়নি।');
        return;
      }

      toast.success('সাইন ইন সফল হয়েছে!');
      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      console.error('Unexpected sign-in error:', error);
      toast.error('কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSignIn = async (provider: 'google' | 'github') => {
    const providerName = provider === 'google' ? 'Google' : 'GitHub';
    setSocialLoading(provider);

    try {
      const { error } = await signIn.social({
        provider,
        callbackURL: redirectTo,
      });

      if (error) {
        console.error(`${providerName} sign-in failed:`, error);
        toast.error(error.message || `${providerName} দিয়ে সাইন ইন করা যায়নি।`);
        setSocialLoading(null);
      }
    } catch (error) {
      console.error(`${providerName} sign-in error:`, error);
      toast.error('কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।');
      setSocialLoading(null);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center bg-[#f0f5f0] px-4 py-12">
      {/* Heading */}
      <h1 className="text-2xl font-bold text-[#253027]">সাইন ইন</h1>
      <p className="mb-6 mt-1 text-xs text-[#69756c]">
        বিস্তারিত দাম, বাজার তুলনা ও প্রোফাইল দেখতে অ্যাকাউন্টে ঢুকুন।
      </p>

      {/* Form card */}
      <Card className="w-full max-w-md">
        <Card.Content>
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <TextField name="email" type="email">
              <Label>ইমেইল</Label>
              <Input
                type="email"
                placeholder="you@example.com"
                className="w-full"
                required
              />
            </TextField>

            <TextField name="password" type="password">
              <Label>পাসওয়ার্ড</Label>
              <Input
                type="password"
                placeholder="আপনার পাসওয়ার্ড লিখুন"
                className="w-full"
                required
              />
            </TextField>

            <Button
              type="submit"
              isDisabled={isLoading}
              className="w-full bg-green-700 font-semibold text-white"
            >
              {isLoading ? 'সাইন ইন হচ্ছে...' : 'সাইন ইন'}
            </Button>
          </form>

          <p className="text-center text-xs text-[#69756c]">অথবা</p>

          <div className="grid grid-cols-2 gap-6">
            <Button
              type="button"
              onClick={() => handleSocialSignIn('google')}
              isDisabled={socialLoading !== null}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <FcGoogle />
              {socialLoading === 'google'
                ? 'অপেক্ষা করুন...'
                : 'Google দিয়ে চালিয়ে যান'}
            </Button>

            <Button
              type="button"
              onClick={() => handleSocialSignIn('github')}
              isDisabled={socialLoading !== null}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <FaGithub />
              {socialLoading === 'github'
                ? 'অপেক্ষা করুন...'
                : 'GitHub দিয়ে চালিয়ে যান'}
            </Button>
          </div>

          <p className="text-center text-xs text-[#69756c]">
            অ্যাকাউন্ট নেই?{' '}
            <Link href="/sign-up" className="font-medium text-green-700">
              সাইন আপ করুন
            </Link>
          </p>
        </Card.Content>
      </Card>
      <Link className="mt-6" href="/">
        <p className="text-sm text-gray-500">← হোম পেজে ফিরে যান</p>
      </Link>
    </main>
  );
};

const SignInPage = () => {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f0f5f0]">
          <p className="text-sm text-gray-600">লোড হচ্ছে...</p>
        </main>
      }
    >
      <SignInForm />
    </Suspense>
  );
};

export default SignInPage;
