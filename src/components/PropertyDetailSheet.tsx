"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Dumbbell,
  ExternalLink,
  Heart,
  Link2,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Share2,
  Shield,
  Sparkles,
  Trees,
  Waves,
  Wifi,
  Wind,
  X,
  Zap,
} from "lucide-react";
import {
  AmenityItem,
  BillingCycle,
  Property,
  ScheduledBooking,
} from "@/types/property";
import {
  buildCompanyWhatsAppUrl,
  buildPropertyShareUrl,
  COMPANY_CONTACT,
  copyTextToClipboard,
  formatPrice,
  getPropertyDisplayPrice,
  isCommercialOrLand,
} from "@/data/properties";

interface PropertyDetailSheetProps {
  property: Property | null;
  billingCycle: BillingCycle;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (propertyId: string) => void;
  onMessageLandlord: (property: Property) => void;
  onConfirmBooking: (booking: ScheduledBooking) => void;
}

const DATE_SLOTS = [
  "Tomorrow, Dec 11",
  "Fri, Dec 12",
  "Sat, Dec 13",
  "Mon, Dec 15",
];

const TIME_SLOTS = ["10:00 AM", "12:30 PM", "3:00 PM", "5:00 PM"];

function AmenityIcon({ icon }: { icon: AmenityItem["icon"] }) {
  const cls = "h-5 w-5 text-[#111315]";
  switch (icon) {
    case "wifi":
      return <Wifi className={cls} />;
    case "zap":
      return <Zap className={cls} />;
    case "shield":
      return <Shield className={cls} />;
    case "car":
      return <Car className={cls} />;
    case "dumbbell":
      return <Dumbbell className={cls} />;
    case "waves":
      return <Waves className={cls} />;
    case "wind":
      return <Wind className={cls} />;
    case "lock":
      return <Lock className={cls} />;
    case "trees":
      return <Trees className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
  }
}

export function PropertyDetailSheet({
  property,
  billingCycle,
  isSaved,
  onClose,
  onToggleSave,
  onMessageLandlord,
  onConfirmBooking,
}: PropertyDetailSheetProps) {
  const [imageIdx, setImageIdx] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState<ScheduledBooking["type"]>(
    "In-Person Inspection"
  );
  const [selectedDate, setSelectedDate] = useState(DATE_SLOTS[0]);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!property) return null;

  const { amount: displayPrice, suffix } = getPropertyDisplayPrice(
    property,
    billingCycle
  );
  const isForSale = property.listingIntent === "sale";

  const handleShare = async () => {
    const shareUrl = buildPropertyShareUrl(property.id);
    await copyTextToClipboard(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSubmitBooking = () => {
    const newBooking: ScheduledBooking = {
      id: `bk-${Date.now()}`,
      propertyId: property.id,
      propertyTitle: property.title,
      propertyImage: property.images[0],
      neighborhood: property.neighborhood,
      type: bookingType,
      date: selectedDate,
      time: selectedTime,
      price: displayPrice,
      status: "Confirmed",
    };
    onConfirmBooking(newBooking);
    setBookingSuccess(true);
  };

  const bedsLabel =
    property.beds === 0
      ? "Studio"
      : `${property.beds} ${property.beds === 1 ? "Bed" : "Beds"}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#111315]/55 backdrop-blur-[2px] animate-fade-in md:items-center md:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={property.title}
    >
      <div
        className="animate-sheet-up relative flex h-[100dvh] w-full max-w-2xl flex-col overflow-hidden bg-[#FFFFFF] md:h-[90vh] md:rounded-3xl md:shadow-[0_24px_60px_rgba(17,19,21,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pb-28">
          {/* Full-width Photo Gallery */}
          <div className="relative aspect-[16/11] w-full bg-[#E5E7EB] sm:aspect-[16/10]">
            <img
              src={property.images[imageIdx]}
              alt={property.title}
              className="h-full w-full object-cover"
            />

            {/* Floating Top App Controls */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                aria-label="Back"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF]/95 text-[#111315] shadow-md backdrop-blur-sm hover:bg-[#FFFFFF]"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Copy property payment link"
                  className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#FFFFFF]/95 px-3.5 text-[14px] font-semibold text-[#111315] shadow-md backdrop-blur-sm hover:bg-[#FFFFFF]"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4 text-[#0D7A5F]" />
                      <span className="text-[#0D7A5F]">Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      Copy Link
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSave(property.id)}
                  aria-label={isSaved ? "Remove saved" : "Save property"}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF]/95 text-[#111315] shadow-md backdrop-blur-sm hover:bg-[#FFFFFF]"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isSaved
                        ? "fill-[#0D7A5F] text-[#0D7A5F]"
                        : "text-[#111315]"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Gallery Arrows */}
            {property.images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setImageIdx((i) =>
                      i === 0 ? property.images.length - 1 : i - 1
                    )
                  }
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#111315] shadow"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setImageIdx((i) =>
                      i === property.images.length - 1 ? 0 : i + 1
                    )
                  }
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#111315] shadow"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                <div className="absolute bottom-4 right-4 rounded-full bg-[#111315]/80 px-3.5 py-1.5 font-price text-[14px] font-semibold text-[#FFFFFF]">
                  {imageIdx + 1} / {property.images.length}
                </div>
              </>
            )}
          </div>

          {/* Details Body */}
          <div className="space-y-6 px-5 pt-5 sm:px-6">
            {/* Title & Badges */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[14px] font-bold ${
                    isForSale
                      ? "bg-[#111315] text-[#FFFFFF]"
                      : "border border-[#E5E7EB] bg-[#F6F7F9] text-[#111315]"
                  }`}
                >
                  {isForSale ? "For Sale" : "For Rent"}
                </span>
                {property.verified && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D7A5F] px-3 py-1 text-[14px] font-semibold text-[#FFFFFF]">
                    <BadgeCheck className="h-4 w-4" />
                    Verified Listing
                  </span>
                )}
                <span className="rounded-full bg-[#F6F7F9] px-3 py-1 text-[14px] font-medium text-[#111315]">
                  {property.type}
                </span>
                <span className="rounded-full bg-[#F6F7F9] px-3 py-1 text-[14px] font-medium text-[#0D7A5F]">
                  {property.availableFrom}
                </span>
              </div>

              <h1 className="mt-3 text-[24px] font-bold tracking-[-0.02em] text-[#111315]">
                {property.title}
              </h1>

              <p className="mt-1.5 flex items-center gap-1.5 text-[15px] text-[#5E6470]">
                <MapPin className="h-4 w-4 shrink-0" />
                {property.address}, {property.city}
              </p>
            </div>

            {/* Key Specs Bar */}
            {isCommercialOrLand(property.type) ? (
              <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#F6F7F9] p-4">
                <div>
                  <p className="text-[14px] text-[#5E6470]">Category</p>
                  <p className="mt-0.5 text-[18px] font-semibold text-[#111315]">
                    {property.type}
                  </p>
                </div>
                <div className="border-x border-[#E5E7EB] px-3">
                  <p className="text-[14px] text-[#5E6470]">Total Size</p>
                  <p className="mt-0.5 text-[18px] font-semibold text-[#111315]">
                    {property.sqft.toLocaleString("en-US")} sqft
                  </p>
                </div>
                <div className="pl-1">
                  <p className="text-[14px] text-[#5E6470]">Listing</p>
                  <p className="mt-0.5 text-[18px] font-semibold text-[#111315]">
                    {isForSale ? "For Sale" : "For Rent"}
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#F6F7F9] p-4">
                <div>
                  <p className="text-[14px] text-[#5E6470]">Bedrooms</p>
                  <p className="mt-0.5 text-[18px] font-semibold text-[#111315]">
                    {bedsLabel}
                  </p>
                </div>
                <div className="border-x border-[#E5E7EB] px-3">
                  <p className="text-[14px] text-[#5E6470]">Bathrooms</p>
                  <p className="mt-0.5 text-[18px] font-semibold text-[#111315]">
                    {property.baths} {property.baths === 1 ? "Bath" : "Baths"}
                  </p>
                </div>
                <div className="pl-1">
                  <p className="text-[14px] text-[#5E6470]">Floor Area</p>
                  <p className="mt-0.5 text-[18px] font-semibold text-[#111315]">
                    {property.sqft.toLocaleString("en-US")} sqft
                  </p>
                </div>
              </div>
            )}

            {/* Share Property-Only Payment Link Card */}
            <div className="rounded-2xl border border-[#0D7A5F]/25 bg-[#0D7A5F]/5 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[16px] font-semibold text-[#111315]">
                    Need someone to help pay?
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#5E6470]">
                    Send a private link showing only this property so they can
                    review and pay securely.
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#111315] px-4 text-[14px] font-semibold text-[#FFFFFF] hover:bg-[#111315]/90"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Link2 className="h-4 w-4" />
                        Copy Pay Link
                      </>
                    )}
                  </button>
                  <a
                    href={`/property/${encodeURIComponent(property.id)}?for=Boluwatife`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open standalone property link"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315] hover:bg-[#F6F7F9]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#111315]">
                About this home
              </h2>
              <p className="mt-2 text-[16px] leading-relaxed text-[#5E6470]">
                {property.description}
              </p>
            </div>

            {/* Visual Amenity Grid */}
            <div>
              <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#111315]">
                Amenities
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.amenities.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F6F7F9]">
                      <AmenityIcon icon={item.icon} />
                    </div>
                    <span className="text-[14px] font-semibold text-[#111315]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Landlord Card */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <img
                    src={property.landlord.avatar}
                    alt={property.landlord.name}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-[#FFFFFF]"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-[18px] font-semibold text-[#111315]">
                        {property.landlord.name}
                      </p>
                      {property.landlord.verified && (
                        <BadgeCheck className="h-5 w-5 text-[#0D7A5F]" />
                      )}
                    </div>
                    <p className="text-[14px] text-[#5E6470]">
                      {property.landlord.verified
                        ? "Verified Landlord"
                        : "Property Owner"}{" "}
                      • {property.landlord.responseTime}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onMessageLandlord(property)}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] px-4 text-[14px] font-semibold text-[#111315] hover:bg-[#111315] hover:text-[#FFFFFF] transition-colors"
                >
                  <MessageSquare className="h-4 w-4" />
                  Message
                </button>
              </div>
            </div>

            {/* Company Contact & WhatsApp Desk */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-4 shadow-[0_2px_10px_rgba(17,19,21,0.04)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-[18px] font-bold text-[#111315]">
                    {COMPANY_CONTACT.name}
                  </p>
                  <p className="text-[14px] text-[#5E6470]">
                    {COMPANY_CONTACT.officeHours}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[14px] font-medium text-[#111315]">
                    <a
                      href={COMPANY_CONTACT.phoneHref}
                      className="inline-flex items-center gap-1.5 hover:text-[#0D7A5F]"
                    >
                      <Phone className="h-4 w-4 text-[#0D7A5F]" />
                      {COMPANY_CONTACT.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${COMPANY_CONTACT.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-[#0D7A5F]"
                    >
                      <Mail className="h-4 w-4 text-[#0D7A5F]" />
                      {COMPANY_CONTACT.email}
                    </a>
                  </div>
                </div>

                <a
                  href={buildCompanyWhatsAppUrl(property)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0D7A5F] px-4 text-[15px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D7A5F]/90"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Neighborhood Map Preview */}
            <div>
              <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#111315]">
                Neighborhood
              </h2>
              <div className="mt-3 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F2F4F7]">
                <div className="relative h-44 w-full">
                  <svg
                    className="h-full w-full"
                    viewBox="0 0 600 200"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <rect width="600" height="200" fill="#F2F4F7" />
                    <path
                      d="M 0 140 Q 200 120 400 145 T 600 130 L 600 200 L 0 200 Z"
                      fill="#DDE6EE"
                    />
                    <g stroke="#E5E8EE" strokeWidth="2">
                      <line x1="100" y1="0" x2="100" y2="200" />
                      <line x1="220" y1="0" x2="220" y2="200" />
                      <line x1="340" y1="0" x2="340" y2="200" />
                      <line x1="460" y1="0" x2="460" y2="200" />
                      <line x1="0" y1="65" x2="600" y2="65" />
                      <line x1="0" y1="120" x2="600" y2="120" />
                    </g>
                    <path
                      d="M 20 90 Q 250 70 580 95"
                      stroke="#FFFFFF"
                      strokeWidth="7"
                      fill="none"
                    />
                  </svg>
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="flex items-center gap-1.5 rounded-full bg-[#0D7A5F] px-4 py-2 text-[14px] font-bold text-[#FFFFFF] shadow-lg ring-4 ring-[#0D7A5F]/20">
                      <MapPin className="h-4 w-4" />
                      {property.neighborhood}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] bg-[#FFFFFF] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {property.nearbyPlaces.map((place) => (
                    <div key={place.name} className="p-3.5">
                      <p className="text-[14px] font-semibold text-[#111315]">
                        {place.name}
                      </p>
                      <p className="text-[14px] text-[#5E6470]">
                        {place.distance}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Booking Bar */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 border-t border-[#E5E7EB] bg-[#FFFFFF]/95 px-5 py-4 backdrop-blur-md sm:px-6">
          <div>
            <p className="font-price text-[20px] font-bold text-[#111315] sm:text-[22px]">
              {formatPrice(displayPrice)}
              {suffix && (
                <span className="font-sans text-[14px] font-medium text-[#5E6470]">
                  {suffix}
                </span>
              )}
            </p>
            <p className="text-[14px] font-medium text-[#0D7A5F]">
              {isForSale ? "Outright purchase • Verified title" : "Zero hidden fees"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setBookingSuccess(false);
              setBookingType("In-Person Inspection");
              setBookingOpen(true);
            }}
            className="min-h-[52px] rounded-2xl bg-[#111315] px-5 text-[16px] font-semibold text-[#FFFFFF] shadow-sm transition-transform active:scale-[0.98] hover:bg-[#111315]/90 sm:px-7"
          >
            {isForSale ? "Book Inspection / Offer" : "Book Inspection / Rent"}
          </button>
        </div>

        {/* Bottom-Anchored Booking Action Sheet */}
        {bookingOpen && (
          <div
            className="absolute inset-0 z-30 flex items-end bg-[#111315]/45 backdrop-blur-[1px] animate-fade-in"
            onClick={() => setBookingOpen(false)}
          >
            <div
              className="animate-sheet-up w-full rounded-t-3xl bg-[#FFFFFF] p-5 shadow-[0_-12px_36px_rgba(17,19,21,0.22)] sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#E5E7EB]" />

              {bookingSuccess ? (
                <div className="py-4 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0D7A5F]/10 text-[#0D7A5F]">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-4 text-[22px] font-bold tracking-[-0.02em] text-[#111315]">
                    {bookingType} Confirmed
                  </h3>
                  <p className="mt-2 text-[16px] text-[#5E6470]">
                    {property.title} • {selectedDate} at {selectedTime}
                  </p>
                  <p className="mt-1 text-[14px] text-[#5E6470]">
                    Added to your Profile &amp; {property.landlord.name} has
                    been notified.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingOpen(false);
                      onClose();
                    }}
                    className="mt-6 min-h-[52px] w-full rounded-2xl bg-[#111315] text-[16px] font-semibold text-[#FFFFFF]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#111315]">
                      Schedule or Rent
                    </h3>
                    <button
                      type="button"
                      onClick={() => setBookingOpen(false)}
                      aria-label="Close booking sheet"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F7F9] text-[#111315]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Option Type Pills */}
                  <div className="grid grid-cols-3 gap-2">
                    {(isForSale
                      ? ([
                          "In-Person Inspection",
                          "Video Tour",
                          "Make Offer",
                        ] as const)
                      : ([
                          "In-Person Inspection",
                          "Video Tour",
                          "Instant Rent",
                        ] as const)
                    ).map((opt) => {
                      const active = bookingType === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setBookingType(opt)}
                          className={`min-h-[48px] rounded-xl px-2.5 text-[14px] font-semibold transition-all ${
                            active
                              ? "bg-[#111315] text-[#FFFFFF]"
                              : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                          }`}
                        >
                          {opt.replace(" Inspection", "")}
                        </button>
                      );
                    })}
                  </div>

                  {/* Date Pills */}
                  <div>
                    <p className="flex items-center gap-1.5 text-[14px] font-semibold text-[#5E6470]">
                      <Calendar className="h-4 w-4" />
                      Select Date
                    </p>
                    <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar pb-1">
                      {DATE_SLOTS.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setSelectedDate(d)}
                          className={`min-h-[44px] shrink-0 rounded-full px-4 text-[14px] font-semibold ${
                            selectedDate === d
                              ? "bg-[#0D7A5F] text-[#FFFFFF]"
                              : "bg-[#F6F7F9] text-[#111315]"
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Pills */}
                  <div>
                    <p className="flex items-center gap-1.5 text-[14px] font-semibold text-[#5E6470]">
                      <Clock className="h-4 w-4" />
                      Select Time
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {TIME_SLOTS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTime(t)}
                          className={`min-h-[44px] rounded-xl text-[14px] font-semibold ${
                            selectedTime === t
                              ? "bg-[#111315] text-[#FFFFFF]"
                              : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmitBooking}
                    className="min-h-[54px] w-full rounded-2xl bg-[#111315] text-[16px] font-semibold text-[#FFFFFF] transition-transform active:scale-[0.99]"
                  >
                    Confirm {bookingType}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
