"use client";

import React from "react";

export function PropertyCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#FFFFFF] shadow-[0_2px_12px_rgba(17,19,21,0.05)]">
      <div className="aspect-[16/10] w-full skeleton-shimmer" />
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div className="h-6 w-28 rounded-lg skeleton-shimmer" />
          <div className="h-5 w-24 rounded-lg skeleton-shimmer" />
        </div>
        <div className="h-6 w-3/4 rounded-lg skeleton-shimmer" />
        <div className="h-4 w-1/2 rounded-lg skeleton-shimmer" />
        <div className="border-t border-[#E5E7EB] pt-3">
          <div className="h-4 w-2/3 rounded-lg skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
