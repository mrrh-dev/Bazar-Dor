'use client';

import React, { useState } from 'react';
import { Button, Card, Input, Label, TextField } from '@heroui/react';
import { useSession, updateUser } from '@/lib/auth-client';
import { toast } from 'react-toastify';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const UpdateProfilePage = () => {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  const user = session?.user;

  const handleUpdateProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const newName = String(formData.get('name') || '').trim();

    if (!newName) {
      toast.error('নাম লিখুন।');
      return;
    }

    setIsSaving(true);

    try {
      const { error } = await updateUser({
        name: newName,
      });

      if (error) {
        toast.error(error.message || 'নাম আপডেট করা যায়নি।');
        return;
      }

      toast.success('তথ্য সফলভাবে আপডেট হয়েছে!');
      router.push('/profile');
      router.refresh();
    } catch (error) {
      console.error('Profile update failed:', error);
      toast.error('কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setIsSaving(false);
    }
  };

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f0f5f0]">
        <p className="text-sm text-gray-600">লোড হচ্ছে...</p>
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
          আপনার তথ্য আপডেট করতে প্রথমে সাইন ইন করুন।
        </p>

        <Link href="/sign-in">
          <Button className="bg-green-700 text-white">সাইন ইন করুন</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f0f5f0] px-4 py-10 md:py-16">
      <div className="mx-auto max-w-md">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#253027]">
            তথ্য আপডেট করুন
          </h1>
          <p className="mt-1 text-sm text-[#69756c]">
            আপনার নাম পরিবর্তন করে সেভ করুন।
          </p>
        </div>

        <Card className="border border-[#e1e9e1] bg-white shadow-none">
          <Card.Content>
            <form
              onSubmit={handleUpdateProfile}
              className="flex flex-col gap-4"
            >
              <TextField name="name">
                <Label className="mb-1 text-sm text-[#253027]">নাম</Label>

                <Input
                  defaultValue={user.name || ''}
                  placeholder="আপনার নাম লিখুন"
                  className="w-full"
                  required
                />
              </TextField>

              <Button
                type="submit"
                isDisabled={isSaving}
                className="w-full bg-green-700 font-semibold text-white"
              >
                {isSaving ? 'আপডেট হচ্ছে...' : 'তথ্য আপডেট করুন'}
              </Button>
            </form>
          </Card.Content>
        </Card>

        <Link className="mt-6 inline-block" href="/profile">
          <p className="text-sm text-gray-500">← প্রোফাইলে ফিরে যান</p>
        </Link>
      </div>
    </main>
  );
};

export default UpdateProfilePage;
