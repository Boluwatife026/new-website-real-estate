"use client";

import React from "react";
import { BadgeCheck, RotateCcw, X } from "lucide-react";
import { FilterState } from "@/types/property";
import { formatPrice } from "@/data/properties";

interface FilterBottomSheetProps {
  isOpen: boolean;
  filters: FilterState;
  matchingCount: number;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  onClose: () => void;
}

const BED_OPTIONS: { label: string; value: number | null }[] = [
  { label: "Any", value: null },
  { label: "Studio", value: 0 },
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4+", value: 4 },
];

const BATH_OPTIONS: { label: string; value: number | null }[] = [
  { label: "Any", value: null },
  { label: "1+", value: 1 },
  { label: "2+", value: 2 },
  { label: "3+", value: 3 },
];

export function FilterBottomSheet({
  isOpen,
  filters,
  matchingCount,
  onChange,
  onReset,
  onClose,
}: FilterBottomSheetProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#111315]/50 backdrop-blur-[2px] animate-fade-in md:items-center md:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Filter properties"
    >
      <div
        className="animate-sheet-up flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-[#FFFFFF] shadow-[0_-12px_40px_rgba(17,19,21,0.2)] md:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle */}
        <div className="flex justify-center pt-3 pb-1 md:hidden">
          <div className="h-1.5 w-12 rounded-full bg-[#E5E7EB]" />
        </div>

        {/* Sheet Header */}
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#111315]">
            Filters
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 text-[14px] font-semibold text-[#5E6470] hover:bg-[#F6F7F9] hover:text-[#111315]"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F7F9] text-[#111315] hover:bg-[#E5E7EB]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Filter Controls */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6">
          {/* Listing Intent (All / For Rent / For Sale) */}
          <div>
            <p className="text-[16px] font-semibold text-[#111315]">
              Listing Type
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-[#F6F7F9] p-1.5">
              {(
                [
                  { value: "all", label: "All" },
                  { value: "rent", label: "For Rent" },
                  { value: "sale", label: "For Sale" },
                ] as const
              ).map((opt) => {
                const active = filters.listingIntent === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      onChange({ ...filters, listingIntent: opt.value })
                    }
                    className={`min-h-[44px] rounded-xl text-[15px] font-semibold transition-all ${
                      active
                        ? "bg-[#111315] text-[#FFFFFF] shadow-sm"
                        : "text-[#5E6470] hover:text-[#111315]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Billing Cycle */}
          {filters.listingIntent !== "sale" && (
            <div>
              <p className="text-[16px] font-semibold text-[#111315]">
                Rent Rate Period
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl bg-[#F6F7F9] p-1.5 sm:grid-cols-4">
                {(
                  [
                    { value: "all", label: "All Rates" },
                    { value: "yearly", label: "Yearly" },
                    { value: "daily", label: "Daily" },
                    { value: "hourly", label: "Per Hour" },
                  ] as const
                ).map((cycle) => {
                  const active = filters.billingCycle === cycle.value;
                  return (
                    <button
                      key={cycle.value}
                      type="button"
                      onClick={() =>
                        onChange({ ...filters, billingCycle: cycle.value })
                      }
                      className={`min-h-[44px] rounded-xl text-[14px] font-semibold transition-all ${
                        active
                          ? "bg-[#111315] text-[#FFFFFF] shadow-sm"
                          : "text-[#5E6470] hover:text-[#111315]"
                      }`}
                    >
                      {cycle.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Price Range Sliders */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[16px] font-semibold text-[#111315]">
                Monthly Budget
              </p>
              <p className="font-price text-[16px] font-bold text-[#0D7A5F]">
                {formatPrice(filters.minPrice)} – {formatPrice(filters.maxPrice)}
              </p>
            </div>

            <div className="mt-4 space-y-5 rounded-2xl bg-[#F6F7F9] p-4">
              <div>
                <div className="mb-2 flex items-center justify-between text-[14px] text-[#5E6470]">
                  <span>Minimum</span>
                  <span className="font-price font-semibold text-[#111315]">
                    {formatPrice(filters.minPrice)}/mo
                  </span>
                </div>
                <input
                  type="range"
                  min={200000}
                  max={2800000}
                  step={50000}
                  value={filters.minPrice}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onChange({
                      ...filters,
                      minPrice: Math.min(val, filters.maxPrice - 100000),
                    });
                  }}
                  className="kora-slider"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-[14px] text-[#5E6470]">
                  <span>Maximum</span>
                  <span className="font-price font-semibold text-[#111315]">
                    {formatPrice(filters.maxPrice)}/mo
                  </span>
                </div>
                <input
                  type="range"
                  min={300000}
                  max={3000000}
                  step={50000}
                  value={filters.maxPrice}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onChange({
                      ...filters,
                      maxPrice: Math.max(val, filters.minPrice + 100000),
                    });
                  }}
                  className="kora-slider"
                />
              </div>
            </div>
          </div>

          {/* Bedrooms Pill Selector */}
          <div>
            <p className="text-[16px] font-semibold text-[#111315]">Bedrooms</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {BED_OPTIONS.map((opt) => {
                const selected = filters.beds === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => onChange({ ...filters, beds: opt.value })}
                    className={`min-h-[44px] min-w-[56px] rounded-full px-4 text-[15px] font-semibold transition-all ${
                      selected
                        ? "bg-[#111315] text-[#FFFFFF]"
                        : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315] hover:bg-[#F6F7F9]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bathrooms Pill Selector */}
          <div>
            <p className="text-[16px] font-semibold text-[#111315]">Bathrooms</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {BATH_OPTIONS.map((opt) => {
                const selected = filters.baths === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => onChange({ ...filters, baths: opt.value })}
                    className={`min-h-[44px] min-w-[64px] rounded-full px-4 text-[15px] font-semibold transition-all ${
                      selected
                        ? "bg-[#111315] text-[#FFFFFF]"
                        : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315] hover:bg-[#F6F7F9]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Verified Only Toggle */}
          <button
            type="button"
            onClick={() =>
              onChange({ ...filters, verifiedOnly: !filters.verifiedOnly })
            }
            className={`flex w-full min-h-[64px] items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-colors ${
              filters.verifiedOnly
                ? "border-[#0D7A5F] bg-[#0D7A5F]/5"
                : "border-[#E5E7EB] bg-[#FFFFFF]"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  filters.verifiedOnly
                    ? "bg-[#0D7A5F] text-[#FFFFFF]"
                    : "bg-[#F6F7F9] text-[#111315]"
                }`}
              >
                <BadgeCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[16px] font-semibold text-[#111315]">
                  Verified Homes Only
                </p>
                <p className="text-[14px] text-[#5E6470]">
                  Physically inspected and title-verified by Kora Lagos
                </p>
              </div>
            </div>

            <div
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                filters.verifiedOnly ? "bg-[#0D7A5F]" : "bg-[#E5E7EB]"
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-[#FFFFFF] shadow transition-transform ${
                  filters.verifiedOnly ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </div>
          </button>
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:p-5">
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[54px] w-full items-center justify-center rounded-2xl bg-[#111315] px-6 text-[16px] font-semibold text-[#FFFFFF] transition-transform active:scale-[0.99] hover:bg-[#111315]/90"
          >
            Show {matchingCount} {matchingCount === 1 ? "Home" : "Homes"}
          </button>
        </div>
      </div>
    </div>
  );
}
