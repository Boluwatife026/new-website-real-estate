"use client";

import React from "react";
import { Heart, Search } from "lucide-react";
import { BillingCycle, Property } from "@/types/property";
import { PropertyCard } from "./PropertyCard";

interface SavedViewProps {
  properties: Property[];
  billingCycle: BillingCycle;
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onGoExplore: () => void;
}

export function SavedView({
  properties,
  billingCycle,
  savedIds,
  onToggleSave,
  onSelectProperty,
  onGoExplore,
}: SavedViewProps) {
  const savedProperties = properties.filter((p) => savedIds.has(p.id));

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-28 pt-5 sm:px-6 lg:pb-12">
      <div className="mb-5 flex items-baseline justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#111315]">
            Saved Homes
          </h1>
          <p className="mt-1 text-[16px] text-[#5E6470]">
            {savedProperties.length}{" "}
            {savedProperties.length === 1 ? "property" : "properties"} saved for
            quick comparison
          </p>
        </div>
      </div>

      {savedProperties.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-[#FFFFFF] px-6 py-16 text-center shadow-[0_2px_12px_rgba(17,19,21,0.05)]">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F6F7F9] text-[#111315]">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-[20px] font-bold tracking-[-0.02em] text-[#111315]">
            No saved homes yet
          </h2>
          <p className="mt-2 max-w-sm text-[16px] text-[#5E6470]">
            Tap the heart icon on any apartment or duplex while exploring to
            keep your favorites here.
          </p>
          <button
            type="button"
            onClick={onGoExplore}
            className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-[#111315] px-6 text-[16px] font-semibold text-[#FFFFFF] hover:bg-[#111315]/90"
          >
            <Search className="h-5 w-5" />
            Explore Homes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {savedProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              billingCycle={billingCycle}
              isSaved={true}
              onToggleSave={onToggleSave}
              onSelect={onSelectProperty}
            />
          ))}
        </div>
      )}
    </div>
  );
}
