"use client";

import React, { useState } from "react";
import {
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Link2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BillingCycle, Property } from "@/types/property";
import {
  buildCompanyWhatsAppUrl,
  buildPropertyShareUrl,
  COMPANY_CONTACT,
  copyTextToClipboard,
  formatPrice,
  getPropertyDisplayPrice,
  isCommercialOrLand,
} from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  billingCycle: BillingCycle;
  isSaved: boolean;
  isSelected?: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (property: Property) => void;
}

export function PropertyCard({
  property,
  billingCycle,
  isSaved,
  isSelected = false,
  onToggleSave,
  onSelect,
}: PropertyCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = buildPropertyShareUrl(property.id);
    await copyTextToClipboard(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const {
    amount: displayPrice,
    suffix: priceSuffix,
    periodLabel,
  } = getPropertyDisplayPrice(property, billingCycle);
  const isForSale = property.listingIntent === "sale";

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const bedsLabel =
    property.beds === 0
      ? "Studio"
      : `${property.beds} ${property.beds === 1 ? "Bed" : "Beds"}`;
  const bathsLabel = `${property.baths} ${
    property.baths === 1 ? "Bath" : "Baths"
  }`;

  return (
    <article
      onClick={() => onSelect(property)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(property);
        }
      }}
      className={`group cursor-pointer overflow-hidden rounded-2xl bg-[#FFFFFF] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#111315] ${
        isSelected
          ? "ring-2 ring-[#0D7A5F] shadow-[0_8px_28px_rgba(13,122,95,0.12)]"
          : "shadow-[0_2px_12px_rgba(17,19,21,0.06)] hover:shadow-[0_8px_24px_rgba(17,19,21,0.1)]"
      }`}
    >
      {/* 16:10 Image Carousel */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5E7EB]">
        <img
          src={property.images[imageIndex]}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Top row: For Sale / For Rent, Verified badge & Save button */}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-[14px] font-bold shadow-sm ${
                isForSale
                  ? "bg-[#111315] text-[#FFFFFF]"
                  : "bg-[#FFFFFF]/95 text-[#111315] backdrop-blur-sm"
              }`}
            >
              {isForSale ? "For Sale" : `For Rent • ${periodLabel}`}
            </span>
            {property.verified && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D7A5F] px-3 py-1 text-[14px] font-semibold text-[#FFFFFF] shadow-sm">
                <BadgeCheck className="h-4 w-4 shrink-0" />
                Verified
              </span>
            )}
          </div>

          <button
            type="button"
            aria-label={isSaved ? "Remove from saved" : "Save home"}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(property.id);
            }}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF]/95 text-[#111315] shadow-sm backdrop-blur-sm transition-transform active:scale-90 hover:bg-[#FFFFFF]"
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                isSaved
                  ? "fill-[#0D7A5F] text-[#0D7A5F]"
                  : "text-[#111315]"
              }`}
            />
          </button>
        </div>

        {/* Carousel Navigation Arrows */}
        {property.images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={handlePrev}
              className="absolute left-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#111315] opacity-90 shadow-sm transition-opacity hover:bg-[#FFFFFF] md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={handleNext}
              className="absolute right-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#111315] opacity-90 shadow-sm transition-opacity hover:bg-[#FFFFFF] md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#111315]/55 px-2.5 py-1.5 backdrop-blur-sm">
              {property.images.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === imageIndex
                      ? "w-4 bg-[#FFFFFF]"
                      : "w-1.5 bg-[#FFFFFF]/55"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-price text-[20px] font-bold tracking-tight text-[#111315]">
            {formatPrice(displayPrice)}
            {priceSuffix && (
              <span className="font-sans text-[14px] font-medium text-[#5E6470]">
                {priceSuffix}
              </span>
            )}
          </p>
          <span className="text-[14px] font-medium text-[#0D7A5F]">
            {property.availableFrom}
          </span>
        </div>

        <h3 className="mt-1.5 truncate text-[19px] font-semibold leading-snug text-[#111315]">
          {property.title}
        </h3>

        <div className="mt-1 flex items-center gap-1.5 text-[14px] text-[#5E6470]">
          <MapPin className="h-4 w-4 shrink-0 text-[#5E6470]" />
          <span className="truncate">
            {property.neighborhood}, {property.city}
          </span>
        </div>

        <div className="mt-3 border-t border-[#E5E7EB] pt-3">
          <div className="flex min-w-0 items-center gap-2 truncate text-[14px] font-medium text-[#111315]">
            {isCommercialOrLand(property.type) ? (
              <span className="truncate">
                {property.specsSummary ??
                  `${property.type} • ${property.sqft.toLocaleString("en-US")} sqft`}
              </span>
            ) : (
              <>
                <span>{bedsLabel}</span>
                <span className="text-[#5E6470]" aria-hidden="true">
                  •
                </span>
                <span>{bathsLabel}</span>
                <span className="text-[#5E6470]" aria-hidden="true">
                  •
                </span>
                <span>{property.sqft.toLocaleString("en-US")} sqft</span>
              </>
            )}
          </div>

          {/* Contact Info, Company WhatsApp & Copy Share Link */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a
              href={buildCompanyWhatsAppUrl(property)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Chat on WhatsApp about ${property.title}`}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0D7A5F] px-3 text-[14px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D7A5F]/90"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              WhatsApp
            </a>

            <a
              href={COMPANY_CONTACT.phoneHref}
              onClick={(e) => e.stopPropagation()}
              aria-label={`Call ${COMPANY_CONTACT.phoneDisplay}`}
              title={COMPANY_CONTACT.phoneDisplay}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] px-3 text-[14px] font-semibold text-[#111315] transition-colors hover:bg-[#F6F7F9]"
            >
              <Phone className="h-4 w-4 shrink-0" />
              Call
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              aria-label={`Copy shareable payment link for ${property.title}`}
              className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 text-[14px] font-semibold transition-colors ${
                copiedLink
                  ? "bg-[#0D7A5F]/10 text-[#0D7A5F]"
                  : "bg-[#F6F7F9] text-[#111315] hover:bg-[#E5E7EB]"
              }`}
            >
              {copiedLink ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
