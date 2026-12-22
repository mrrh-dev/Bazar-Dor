import Link from 'next/link';
import React from 'react';

const Not_found = () => {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#f0f5f0] px-4 py-16">
      <div className="flex max-w-md flex-col items-center rounded-xl border border-[#e0e8e0] bg-[#fbfdfb] p-8 text-center">
        <p className="text-5xl">🔍</p>
        <h1 className="mt-4 text-3xl font-bold text-[#253027]">
          ৪০৪ — পেজটি পাওয়া যায়নি
        </h1>
        <p className="mt-2 text-sm text-[#788179]">
          আপনি যে পেজটি খুঁজছেন সেটি নেই বা লিংকটি ভুল।
        </p>
        <Link
          href="/"
          className="mt-6 rounded-lg bg-green-700 px-5 py-2 text-sm font-semibold text-white hover:bg-green-800"
        >
          হোম পেজে ফিরে যান
        </Link>
      </div>
    </main>
  );
};

export default Not_found;
