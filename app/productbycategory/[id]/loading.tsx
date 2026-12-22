import React from 'react';

const CategoryLoading = () => {
  return (
    <main className="container mx-auto px-4 py-4">
      <div className="animate-pulse space-y-4">
        {/* Category header skeleton */}
        <div className="flex items-center gap-3 rounded-xl border border-[#e0e8e0] bg-[#fbfdfb] px-4 py-3">
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-gray-200" />
            <div className="h-3 w-48 rounded bg-gray-200" />
          </div>
        </div>

        {/* Product cards skeleton */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-[#e0e8e0] bg-[#fbfdfb] p-3"
            >
              <div className="mb-3 flex items-center gap-2">
                <div className="h-9 w-9 rounded-full bg-gray-200" />
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded bg-gray-200" />
                  <div className="h-2 w-16 rounded bg-gray-200" />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div className="space-y-2">
                  <div className="h-2 w-14 rounded bg-gray-200" />
                  <div className="h-4 w-20 rounded bg-gray-200" />
                </div>
                <div className="h-5 w-12 rounded-full bg-gray-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default CategoryLoading;
