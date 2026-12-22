'use client';
import React, { useState } from 'react';
import Link from 'next/link';

type SortOption = 'default' | 'low' | 'high';

interface Product {
  id: number;
  nameBn: string;
  category: string;
  categoryNameBn: string;
  categoryIcon?: string;
  image: string;
  unit: string;
  today: number;
  yesterday: number;
  lastWeek: number;
  lastMonth: number;
  change: {
    dir: string;
    pct: number;
  };
}

interface Props {
  products: Product[];
  categoryId: string;
}

const unitMap: Record<string, string> = {
  kg: 'কেজি',
  g: 'গ্রাম',
  lbs: 'পাউন্ড',
  pcs: 'টি',
  litre: 'লিটার',
  dozen: 'ডজন',
  piece: 'পিস',
};

const formatUnit = (unit: string) => {
  return unitMap[unit.toLowerCase()] || unit;
};

const formatBengaliNumber = (amount: number) => {
  return new Intl.NumberFormat('bn-BD').format(amount);
};

const ProductList = ({ products, categoryId }: Props) => {
  // Sorting
  const [sortBy, setSortBy] = useState<SortOption>('default');

  // Sort products (copy first so the original order is kept for "default")
  const sortedList = [...products].sort((a, b) => {
    if (sortBy === 'low') {
      return a.today - b.today;
    }

    if (sortBy === 'high') {
      return b.today - a.today;
    }

    return 0;
  });

  const first = products[0];
  const categoryName = first?.categoryNameBn ?? categoryId;
  const icon = first?.categoryIcon ?? first?.image;

  // Empty state for invalid or empty categories
  if (products.length === 0) {
    return (
      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-xl border border-[#e0e8e0] bg-[#fbfdfb] p-8 text-center">
          <p className="text-5xl">🔍</p>
          <h1 className="mt-4 text-2xl font-bold text-[#253027]">
            ৪০৪ — ক্যাটাগরি পাওয়া যায়নি
          </h1>
          <p className="mt-2 text-sm text-[#788179]">
            এই ক্যাটাগরিতে কোনো পণ্য নেই বা লিংকটি সঠিক নয়।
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
  }

  return (
    <main className="container mx-auto py-2 px-4">
      <div className=" space-y-4">
        {/* Category Header */}
        <section className=" flex items-center gap-3 rounded-xl border border-[#e0e8e0] bg-[#fbfdfb] px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f3ee] text-2xl">
            {icon}
          </div>

          <div>
            <h1 className="text-lg font-bold text-[#253027]">{categoryName}</h1>
            <p className="text-xs text-[#788179]">
              {formatBengaliNumber(products.length)}টি পণ্যের আজকের দাম ও
              পরিবর্তন
            </p>
          </div>
        </section>

        {/* Sorting Bar */}
        <section className="flex min-h-[42px] items-center justify-end rounded-xl border border-[#e0e8e0] bg-[#fbfdfb] px-3">
          <label htmlFor="sort" className="mr-2 text-xs text-[#788179]">
            সাজান
          </label>

          <div className="relative">
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="appearance-none rounded-md border border-[#dce3dc] bg-transparent py-1 pl-2 pr-7 text-xs text-[#354037] outline-none"
            >
              <option value="default">ডিফল্ট</option>
              <option value="low">দাম: কম থেকে বেশি</option>
              <option value="high">দাম: বেশি থেকে কম</option>
            </select>
            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-[#354037]">
              ⌄
            </span>
          </div>
        </section>

        {/* Product Count */}
        <p className="text-xs text-[#788179]">
          মোট {formatBengaliNumber(products.length)}টি পণ্য দেখানো হচ্ছে
        </p>

        {/* Product Cards (uses sortedList) */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sortedList.map((item) => {
            const isUp = item.change?.dir === 'up';
            const isDown = item.change?.dir === 'down';

            return (
              <Link key={item.id} href={`/productdetails/${item.id}`}>
                <article className="h-full rounded-xl border border-[#e0e8e0] bg-[#fbfdfb] p-3 transition-shadow hover:shadow-sm">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f0f3ee] text-xl">
                      {item.image}
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-[#29342b]">
                        {item.nameBn}
                      </h2>
                      <p className="text-[10px] text-[#788179]">
                        প্রতি {formatUnit(item.unit)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="mb-1 text-[10px] text-[#788179]">
                        আজকের দাম
                      </p>
                      <p className="text-sm font-bold text-[#202b23]">
                        {formatBengaliNumber(item.today)} টাকা
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                        isUp
                          ? 'bg-[#e8f7ed] text-[#159653]'
                          : isDown
                            ? 'bg-[#fff0ed] text-[#e34f40]'
                            : 'bg-[#eef1ed] text-[#69736b]'
                      }`}
                    >
                      {isUp ? '▲' : isDown ? '▼' : '—'}{' '}
                      {formatBengaliNumber(Math.abs(item.change?.pct ?? 0))}%
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
};

export default ProductList;
