'use client';

import React from 'react';
import Image from 'next/image';
import { Button, Card } from '@heroui/react';
import { useSession, signOut } from '@/lib/auth-client';
import { toast } from 'react-toastify';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const ProfilePage = () => {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const user = session?.user;

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success('সাইন আউট হয়েছে!');
      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Sign out failed:', error);
      toast.error('সাইন আউট করা যায়নি। আবার চেষ্টা করুন।');
    }
  };

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f0f5f0]">
        <p className="text-sm text-gray-600">প্রোফাইল লোড হচ্ছে...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#f0f5f0] px-4">
        <h1 className="text-xl font-bold text-[#253027]">
          আপনাকে সাইন ইন করতে হবে
        </h1>

        <p className="text-sm text-gray-600">
          আপনার প্রোফাইল দেখতে প্রথমে সাইন ইন করুন।
        </p>

        <Link href="/sign-in">
          <Button className="bg-green-700 text-white">সাইন ইন করুন</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f0f5f0] px-4 py-10 md:py-16">
      <div className="mx-auto max-w-2xl">
        {/* Page heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#253027]">আমার প্রোফাইল</h1>

          <p className="mt-1 text-sm text-[#69756c]">
            আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
          </p>
        </div>

        {/* User information card */}
        <Card className="border border-[#e1e9e1] bg-white shadow-none">
          <Card.Content>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || 'Profile picture'}
                    width={64}
                    height={64}
                    unoptimized
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-green-100 text-2xl font-bold text-green-800">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                )}

                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold text-[#253027]">
                    {user.name}
                  </h2>

                  <p className="break-all text-sm text-[#69756c]">
                    {user.email}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="shrink-0 border-red-300 text-red-600"
                onClick={handleSignOut}
              >
                সাইন আউট
              </Button>
            </div>
          </Card.Content>
        </Card>

        {/* Update information button */}
        <div className="mt-4">
          <Link href="/profile/update">
            <Button className="w-full bg-green-700 font-semibold text-white sm:w-auto">
              তথ্য আপডেট করুন
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ProfilePage;
