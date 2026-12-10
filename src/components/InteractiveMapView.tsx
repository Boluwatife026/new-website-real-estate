"use client";

import React, { useState } from "react";
import {
  BadgeCheck,
  Heart,
  LocateFixed,
  Minus,
  Plus,
  X,
} from "lucide-react";
import { BillingCycle, Property } from "@/types/property";
import {
  formatCompactPrice,
  formatPrice,
  getPropertyDisplayPrice,
} from "@/data/properties";

interface InteractiveMapViewProps {
  properties: Property[];
  billingCycle: BillingCycle;
  selectedPropertyId: string | null;
  savedIds: Set<string>;
  onSelectPin: (propertyId: string | null) => void;
  onOpenDetail: (property: Property) => void;
  onToggleSave: (propertyId: string) => void;
}

export function InteractiveMapView({
  properties,
  billingCycle,
  selectedPropertyId,
  savedIds,
  onSelectPin,
  onOpenDetail,
  onToggleSave,
}: InteractiveMapViewProps) {
  const [zoom, setZoom] = useState(1);

  const activeProperty =
    properties.find((p) => p.id === selectedPropertyId) ?? null;

  return (
    <div className="relative h-full min-h-[540px] w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#ECEFF3] select-none">
      {/* Subtle Uber-inspired Monochrome Cartography Canvas */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `scale(${zoom})` }}
        onClick={() => onSelectPin(null)}
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Base land */}
          <rect width="800" height="600" fill="#F2F4F7" />

          {/* Lagoon / Water channels */}
          <path
            d="M 0 330 Q 190 295 360 335 T 800 315 L 800 390 Q 590 410 380 390 T 0 415 Z"
            fill="#DDE6EE"
          />
          <path
            d="M 0 515 Q 280 485 520 530 T 800 500 L 800 600 L 0 600 Z"
            fill="#DDE6EE"
          />

          {/* Subtle green parks */}
          <rect x="405" y="175" width="95" height="68" rx="18" fill="#E3ECE8" />
          <rect x="135" y="95" width="85" height="58" rx="16" fill="#E3ECE8" />
          <rect x="590" y="395" width="80" height="54" rx="16" fill="#E3ECE8" />

          {/* Secondary street grid */}
          <g stroke="#E5E8EE" strokeWidth="2.5">
            <line x1="90" y1="0" x2="90" y2="600" />
            <line x1="180" y1="0" x2="180" y2="600" />
            <line x1="270" y1="0" x2="270" y2="600" />
            <line x1="360" y1="0" x2="360" y2="600" />
            <line x1="450" y1="0" x2="450" y2="600" />
            <line x1="540" y1="0" x2="540" y2="600" />
            <line x1="630" y1="0" x2="630" y2="600" />
            <line x1="720" y1="0" x2="720" y2="600" />

            <line x1="0" y1="90" x2="800" y2="90" />
            <line x1="0" y1="180" x2="800" y2="180" />
            <line x1="0" y1="270" x2="800" y2="270" />
            <line x1="0" y1="450" x2="800" y2="450" />
          </g>

          {/* Primary Arterial Roads / Bridges */}
          <g stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" fill="none">
            <path d="M 40 120 Q 250 155 460 120 T 780 165" />
            <path d="M 180 20 L 210 560" />
            <path d="M 430 40 L 415 540" />
            <path d="M 555 240 Q 610 340 650 470" />
            <path d="M 60 445 Q 320 420 760 445" />
          </g>
        </svg>

        {/* Subtle District Labels */}
        <span className="pointer-events-none absolute left-[38%] top-[13%] text-[14px] font-semibold tracking-wide text-[#5E6470]/80 uppercase">
          Ikeja GRA
        </span>
        <span className="pointer-events-none absolute left-[16%] top-[24%] text-[14px] font-semibold tracking-wide text-[#5E6470]/80 uppercase">
          Yaba
        </span>
        <span className="pointer-events-none absolute left-[48%] top-[34%] text-[14px] font-semibold tracking-wide text-[#5E6470]/80 uppercase">
          Ikoyi
        </span>
        <span className="pointer-events-none absolute left-[6%] top-[59%] text-[14px] font-medium italic tracking-wide text-[#5E6470]/70">
          Lagos Lagoon
        </span>
        <span className="pointer-events-none absolute left-[24%] top-[69%] text-[14px] font-semibold tracking-wide text-[#5E6470]/80 uppercase">
          Victoria Island
        </span>
        <span className="pointer-events-none absolute left-[68%] top-[56%] text-[14px] font-semibold tracking-wide text-[#5E6470]/80 uppercase">
          Lekki Phase 1
        </span>

        {/* Interactive Price Pins */}
        {properties.map((property) => {
          const isActive = property.id === selectedPropertyId;
          const { amount } = getPropertyDisplayPrice(property, billingCycle);
          const pinPrice = formatCompactPrice(amount);

          return (
            <button
              key={property.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectPin(property.id);
              }}
              style={{
                left: `${property.coordinates.x}%`,
                top: `${property.coordinates.y}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-full font-price text-[14px] font-bold transition-all duration-150 flex items-center justify-center gap-1 shadow-[0_4px_14px_rgba(17,19,21,0.18)] ${
                isActive
                  ? "z-30 scale-110 bg-[#0D7A5F] text-[#FFFFFF] ring-4 ring-[#0D7A5F]/25"
                  : "z-20 bg-[#111315] text-[#FFFFFF] hover:scale-105 hover:bg-[#0D7A5F]"
              }`}
              aria-label={`${property.title} - ${pinPrice}`}
            >
              {pinPrice}
            </button>
          );
        })}
      </div>

      {/* Top-right Map Controls */}
      <div className="absolute right-4 top-4 z-30 flex flex-col gap-2">
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#111315] shadow-[0_2px_10px_rgba(17,19,21,0.12)] hover:bg-[#F6F7F9]"
        >
          <Plus className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#111315] shadow-[0_2px_10px_rgba(17,19,21,0.12)] hover:bg-[#F6F7F9]"
        >
          <Minus className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Reset map view"
          onClick={() => {
            setZoom(1);
            onSelectPin(null);
          }}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#111315] shadow-[0_2px_10px_rgba(17,19,21,0.12)] hover:bg-[#F6F7F9]"
        >
          <LocateFixed className="h-5 w-5" />
        </button>
      </div>

      {/* Top-left Active Count Pill */}
      <div className="pointer-events-none absolute left-4 top-4 z-30 rounded-full bg-[#FFFFFF]/95 px-4 py-2 text-[14px] font-semibold text-[#111315] shadow-[0_2px_10px_rgba(17,19,21,0.1)] backdrop-blur-sm">
        {properties.length} {properties.length === 1 ? "home" : "homes"} in Lagos
      </div>

      {/* Floating Bottom Property Preview Card when a pin is tapped */}
      {activeProperty && (
        <div className="animate-sheet-up absolute inset-x-3 bottom-3 z-40 sm:inset-x-4 sm:bottom-4">
          <div
            onClick={() => onOpenDetail(activeProperty)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenDetail(activeProperty);
              }
            }}
            className="mx-auto flex max-w-lg cursor-pointer items-center gap-3.5 rounded-2xl bg-[#FFFFFF] p-3 shadow-[0_12px_36px_rgba(17,19,21,0.2)] ring-1 ring-[#E5E7EB]"
          >
            <img
              src={activeProperty.images[0]}
              alt={activeProperty.title}
              className="h-24 w-28 shrink-0 rounded-xl object-cover"
            />

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-price text-[18px] font-bold text-[#111315]">
                    {formatPrice(
                      getPropertyDisplayPrice(activeProperty, billingCycle)
                        .amount
                    )}
                    {getPropertyDisplayPrice(activeProperty, billingCycle)
                      .suffix && (
                      <span className="font-sans text-[14px] font-medium text-[#5E6470]">
                        {
                          getPropertyDisplayPrice(activeProperty, billingCycle)
                            .suffix
                        }
                      </span>
                    )}
                  </p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[14px] font-semibold ${
                      activeProperty.listingIntent === "sale"
                        ? "bg-[#111315] text-[#FFFFFF]"
                        : "bg-[#F6F7F9] text-[#111315]"
                    }`}
                  >
                    {activeProperty.listingIntent === "sale"
                      ? "For Sale"
                      : `For Rent • ${
                          getPropertyDisplayPrice(activeProperty, billingCycle)
                            .periodLabel
                        }`}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Save property"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(activeProperty.id);
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-[#F6F7F9]"
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        savedIds.has(activeProperty.id)
                          ? "fill-[#0D7A5F] text-[#0D7A5F]"
                          : "text-[#111315]"
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    aria-label="Close preview"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPin(null);
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-[#5E6470] hover:bg-[#F6F7F9]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <h4 className="truncate text-[18px] font-semibold text-[#111315]">
                {activeProperty.title}
              </h4>

              <div className="mt-0.5 flex items-center gap-2 text-[14px] text-[#5E6470]">
                <span className="truncate">{activeProperty.neighborhood}</span>
                {activeProperty.verified && (
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0D7A5F]">
                    <BadgeCheck className="h-4 w-4" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
