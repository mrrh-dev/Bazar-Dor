import React from 'react';

const ProductDetailsLoading = () => {
  return (
    <main className="bg-[#f0f5f0] px-4 py-4">
      <div className="container mx-auto animate-pulse space-y-4">
        {/* Product overview skeleton */}
        <div className="flex items-center gap-3 rounded-xl border border-[#e1e9e1] bg-[#fbfdfb] p-4">
          <div className="h-14 w-14 rounded-xl bg-gray-200" />
          <div className="flex-1 space-y-2">
            <div className="h-5 w-40 rounded bg-gray-200" />
            <div className="h-3 w-28 rounded bg-gray-200" />
            <div className="h-3 w-52 rounded bg-gray-200" />
          </div>
        </div>

        {/* Price summary skeleton */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="space-y-2 rounded-xl border border-[#e4ebe4] bg-white p-3"
            >
              <div className="h-3 w-20 rounded bg-gray-200" />
              <div className="h-5 w-24 rounded bg-gray-200" />
              <div className="h-2 w-32 rounded bg-gray-200" />
            </div>
          ))}
        </div>

        {/* Market table skeleton */}
        <div className="h-6 w-48 rounded bg-gray-200" />
        <div className="space-y-2 rounded-xl border border-[#e1e9e1] bg-white p-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-8 w-full rounded bg-gray-100" />
          ))}
        </div>
      </div>
    </main>
  );
};

export default ProductDetailsLoading;
