"use client";

import React, { useState } from "react";
import {
  BadgeCheck,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Link2,
  MapPin,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  ListingIntent,
  Property,
  PropertyType,
  RentPeriod,
  ScheduledBooking,
} from "@/types/property";
import {
  buildPropertyShareUrl,
  copyTextToClipboard,
  formatPrice,
  getPropertyDisplayPrice,
  isCommercialOrLand,
} from "@/data/properties";

interface ProfileViewProps {
  savedCount: number;
  bookings: ScheduledBooking[];
  userListings: Property[];
  onAddProperty: (property: Property) => void;
  onSelectProperty: (property: Property) => void;
}

const PROPERTY_TYPES: PropertyType[] = [
  "Apartment",
  "Duplex",
  "Studio",
  "Short-Let",
  "Land",
  "Warehouse",
  "Hall",
  "Shop",
];

const NEIGHBORHOODS = [
  "Victoria Island",
  "Ikoyi",
  "Lekki Phase 1",
  "Yaba",
  "Ikeja GRA",
  "Surulere",
  "Gbagada",
];

export function ProfileView({
  savedCount,
  bookings,
  userListings,
  onAddProperty,
  onSelectProperty,
}: ProfileViewProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [listingIntent, setListingIntent] = useState<ListingIntent>("rent");
  const [rentPeriod, setRentPeriod] = useState<RentPeriod>("yearly");
  const [title, setTitle] = useState("");
  const [type, setType] = useState<PropertyType>("Apartment");
  const [neighborhood, setNeighborhood] = useState(NEIGHBORHOODS[0]);
  const [priceInput, setPriceInput] = useState("7000000");
  const [beds, setBeds] = useState(2);
  const [baths, setBaths] = useState(2);
  const [sqft, setSqft] = useState("1150");
  const [justPublishedId, setJustPublishedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPropertyLink = async (
    propertyId: string,
    e?: React.MouseEvent
  ) => {
    e?.stopPropagation();
    const url = buildPropertyShareUrl(propertyId);
    await copyTextToClipboard(url);
    setCopiedId(propertyId);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const isForSale = listingIntent === "sale";
    const numericPrice = isForSale
      ? Math.max(10000000, Number(priceInput) || 150000000)
      : Math.max(20000, Number(priceInput) || 7000000);
    const numericSqft = Math.max(300, Number(sqft) || 1100);

    const derivedAnnual = isForSale
      ? Math.round(numericPrice / 14)
      : rentPeriod === "yearly"
        ? numericPrice
        : rentPeriod === "daily"
          ? numericPrice * 240
          : numericPrice * 1200;

    const derivedMonthly = Math.round(derivedAnnual / 11);

    const newProp: Property = {
      id: `kora-user-${Date.now()}`,
      title: title.trim() || `${neighborhood} Modern ${type}`,
      type,
      listingIntent,
      rentPeriod: isForSale ? undefined : rentPeriod,
      neighborhood,
      city: "Lagos, Nigeria",
      address: `${Math.floor(10 + Math.random() * 80)} Central Avenue, ${neighborhood}`,
      monthlyPrice: derivedMonthly,
      annualPrice: derivedAnnual,
      dailyPrice: !isForSale && rentPeriod === "daily" ? numericPrice : undefined,
      hourlyPrice: !isForSale && rentPeriod === "hourly" ? numericPrice : undefined,
      salePrice: isForSale ? numericPrice : undefined,
      beds: type === "Studio" || isCommercialOrLand(type) ? 0 : beds,
      baths: isCommercialOrLand(type) ? 1 : baths,
      sqft: numericSqft,
      specsSummary: isCommercialOrLand(type)
        ? `${numericSqft.toLocaleString("en-US")} sqft • ${type} • ${
            isForSale ? "Verified Title" : "Commercial Ready"
          }`
        : undefined,
      verified: true,
      availableFrom: "Available Now",
      images: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      ],
      description:
        "Newly listed modern rental residence featuring high-speed fiber, 24/7 power backup, smart security access, and clean contemporary finishes.",
      amenities: [
        { id: "u1", label: "Gigabit Fiber", icon: "wifi" },
        { id: "u2", label: "24/7 Power", icon: "zap" },
        { id: "u3", label: "24/7 Security", icon: "shield" },
        { id: "u4", label: "Parking", icon: "car" },
      ],
      landlord: {
        id: "user-host",
        name: "Boluwatife O.",
        avatar:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
        verified: true,
        responseTime: "Replies instantly",
        listingsCount: userListings.length + 1,
        memberSince: "2026",
      },
      coordinates: {
        x: Math.floor(25 + Math.random() * 55),
        y: Math.floor(22 + Math.random() * 55),
      },
      nearbyPlaces: [
        { name: `${neighborhood} Transit Hub`, distance: "4 min walk" },
        { name: "Central Business District", distance: "8 min drive" },
        { name: "Waterfront Park", distance: "6 min walk" },
      ],
      isUserListed: true,
    };

    onAddProperty(newProp);
    setJustPublishedId(newProp.id);
    setTitle("");
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5 px-4 pb-28 pt-5 sm:px-6 lg:pb-12">
      {/* User Identity Card */}
      <div className="rounded-2xl bg-[#FFFFFF] p-5 shadow-[0_2px_12px_rgba(17,19,21,0.06)]">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#111315] text-[22px] font-bold text-[#FFFFFF]">
            BO
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-[22px] font-bold tracking-[-0.02em] text-[#111315]">
                Boluwatife O.
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#0D7A5F]/10 px-2.5 py-0.5 text-[14px] font-semibold text-[#0D7A5F]">
                <BadgeCheck className="h-4 w-4" />
                Verified
              </span>
            </div>
            <p className="mt-0.5 text-[15px] text-[#5E6470]">
              Renter &amp; Verified Host • Lagos, Nigeria
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-[#F6F7F9] p-4 text-center">
          <div>
            <p className="font-price text-[20px] font-bold text-[#111315]">
              {savedCount}
            </p>
            <p className="text-[14px] text-[#5E6470]">Saved</p>
          </div>
          <div className="border-x border-[#E5E7EB]">
            <p className="font-price text-[20px] font-bold text-[#111315]">
              {bookings.length}
            </p>
            <p className="text-[14px] text-[#5E6470]">Bookings</p>
          </div>
          <div>
            <p className="font-price text-[20px] font-bold text-[#111315]">
              {userListings.length}
            </p>
            <p className="text-[14px] text-[#5E6470]">My Listings</p>
          </div>
        </div>

        {/* Primary Action: List a Property */}
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="mt-5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#111315] px-5 text-[16px] font-semibold text-[#FFFFFF] transition-transform active:scale-[0.99] hover:bg-[#111315]/90"
        >
          <Plus className="h-5 w-5" />
          List a Property
        </button>
      </div>

      {/* Upcoming Inspections & Bookings */}
      <section className="rounded-2xl bg-[#FFFFFF] p-5 shadow-[0_2px_12px_rgba(17,19,21,0.06)]">
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#111315]">
            Scheduled Inspections
          </h2>
          <span className="font-price text-[14px] font-semibold text-[#5E6470]">
            {bookings.length}
          </span>
        </div>

        {bookings.length === 0 ? (
          <div className="mt-4 flex items-center gap-3.5 rounded-2xl bg-[#F6F7F9] p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#111315]">
              <Calendar className="h-5 w-5" />
            </div>
            <p className="text-[15px] text-[#5E6470]">
              No inspections booked yet. Open any home to schedule a viewing or
              instant rent.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {bookings.map((bk) => (
              <div
                key={bk.id}
                className="flex items-center gap-3.5 rounded-2xl border border-[#E5E7EB] p-3.5"
              >
                <img
                  src={bk.propertyImage}
                  alt={bk.propertyTitle}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#0D7A5F]/10 px-2.5 py-0.5 text-[14px] font-semibold text-[#0D7A5F]">
                      {bk.type}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[17px] font-semibold text-[#111315]">
                    {bk.propertyTitle}
                  </p>
                  <p className="text-[14px] text-[#5E6470]">
                    {bk.date} • {bk.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* User's Published Listings */}
      <section className="rounded-2xl bg-[#FFFFFF] p-5 shadow-[0_2px_12px_rgba(17,19,21,0.06)]">
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#111315]">
            My Listings
          </h2>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="min-h-[44px] text-[14px] font-semibold text-[#0D7A5F] hover:underline"
          >
            + Add New
          </button>
        </div>

        {userListings.length === 0 ? (
          <div className="mt-3 flex items-center gap-3.5 rounded-2xl bg-[#F6F7F9] p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#111315]">
              <Building2 className="h-5 w-5" />
            </div>
            <p className="text-[15px] text-[#5E6470]">
              Have a house or apartment to rent? Publish it in under 30 seconds.
            </p>
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {userListings.map((prop) => (
              <div
                key={prop.id}
                onClick={() => onSelectProperty(prop)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProperty(prop);
                  }
                }}
                className="flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-[#E5E7EB] p-3.5 text-left hover:bg-[#F6F7F9]"
              >
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  className="h-16 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[17px] font-semibold text-[#111315]">
                    {prop.title}
                  </p>
                  <p className="flex items-center gap-1 text-[14px] text-[#5E6470]">
                    <MapPin className="h-4 w-4" />
                    {prop.neighborhood}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2">
                    <p className="font-price text-[15px] font-bold text-[#0D7A5F]">
                      {formatPrice(getPropertyDisplayPrice(prop, "all").amount)}
                      {getPropertyDisplayPrice(prop, "all").suffix}
                    </p>
                    <span className="rounded-full bg-[#F6F7F9] px-2.5 py-0.5 text-[14px] font-semibold text-[#111315]">
                      {prop.listingIntent === "sale"
                        ? "For Sale"
                        : `For Rent • ${
                            getPropertyDisplayPrice(prop, "all").periodLabel
                          }`}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleCopyPropertyLink(prop.id, e)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-3 text-[14px] font-semibold ${
                    copiedId === prop.id
                      ? "bg-[#0D7A5F]/10 text-[#0D7A5F]"
                      : "bg-[#F6F7F9] text-[#111315] hover:bg-[#E5E7EB]"
                  }`}
                >
                  {copiedId === prop.id ? (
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
                <ChevronRight className="hidden h-5 w-5 shrink-0 text-[#5E6470] sm:block" />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Verification & Trust Card */}
      <div className="flex items-center gap-3.5 rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0D7A5F]/10 text-[#0D7A5F]">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <p className="text-[16px] font-semibold text-[#111315]">
            Kora Rent Protection Active
          </p>
          <p className="text-[14px] text-[#5E6470]">
            Every verified booking includes escrow protection and full Kora
            Lagos concierge verification.
          </p>
        </div>
      </div>

      {/* List a Property Slide-Up Sheet */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#111315]/50 backdrop-blur-[2px] animate-fade-in md:items-center md:p-6"
          onClick={() => setSheetOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="List a Property"
        >
          <div
            className="animate-sheet-up flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-[#FFFFFF] shadow-2xl md:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center pt-3 pb-1 md:hidden">
              <div className="h-1.5 w-12 rounded-full bg-[#E5E7EB]" />
            </div>

            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#111315]">
                List a Property
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSheetOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F7F9] text-[#111315]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {justPublishedId ? (
              <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0D7A5F]/10 text-[#0D7A5F]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="mt-4 text-[22px] font-bold text-[#111315]">
                  Property Published Live
                </h3>
                <p className="mt-1.5 text-[16px] text-[#5E6470]">
                  Share this direct link so anyone can view only this property
                  and help complete payment.
                </p>
                <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleCopyPropertyLink(justPublishedId)}
                    className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#0D7A5F] px-5 text-[16px] font-semibold text-[#FFFFFF]"
                  >
                    {copiedId === justPublishedId ? (
                      <>
                        <Check className="h-5 w-5" />
                        Link Copied
                      </>
                    ) : (
                      <>
                        <Link2 className="h-5 w-5" />
                        Copy Property Link
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setJustPublishedId(null);
                      setSheetOpen(false);
                    }}
                    className="min-h-[52px] flex-1 rounded-2xl bg-[#111315] px-5 text-[16px] font-semibold text-[#FFFFFF]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handlePublish}
                className="flex-1 space-y-5 overflow-y-auto px-5 py-5"
              >
                <div>
                  <label className="block text-[15px] font-semibold text-[#111315]">
                    Listing Purpose
                  </label>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5 rounded-2xl bg-[#F6F7F9] p-1.5">
                    {(
                      [
                        { value: "rent", label: "For Rent" },
                        { value: "sale", label: "For Sale" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setListingIntent(opt.value);
                          setPriceInput(
                            opt.value === "sale"
                              ? "150000000"
                              : rentPeriod === "yearly"
                                ? "7000000"
                                : rentPeriod === "daily"
                                  ? "120000"
                                  : "150000"
                          );
                        }}
                        className={`min-h-[44px] rounded-xl text-[15px] font-semibold transition-all ${
                          listingIntent === opt.value
                            ? "bg-[#111315] text-[#FFFFFF] shadow-sm"
                            : "text-[#5E6470] hover:text-[#111315]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {listingIntent === "rent" && (
                  <div>
                    <label className="block text-[15px] font-semibold text-[#111315]">
                      Rent Duration
                    </label>
                    <div className="mt-2.5 grid grid-cols-3 gap-2 rounded-2xl bg-[#F6F7F9] p-1.5">
                      {(
                        [
                          { value: "yearly", label: "Yearly", def: "7000000" },
                          { value: "daily", label: "Daily", def: "120000" },
                          { value: "hourly", label: "Per Hour", def: "150000" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setRentPeriod(opt.value);
                            setPriceInput(opt.def);
                          }}
                          className={`min-h-[44px] rounded-xl text-[14px] font-semibold transition-all ${
                            rentPeriod === opt.value
                              ? "bg-[#0D7A5F] text-[#FFFFFF] shadow-sm"
                              : "text-[#5E6470] hover:text-[#111315]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[15px] font-semibold text-[#111315]">
                    Property Type
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PROPERTY_TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t)}
                        className={`min-h-[44px] rounded-full px-4 text-[14px] font-semibold ${
                          type === t
                            ? "bg-[#111315] text-[#FFFFFF]"
                            : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[15px] font-semibold text-[#111315]">
                    Neighborhood
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {NEIGHBORHOODS.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setNeighborhood(n)}
                        className={`min-h-[44px] rounded-full px-4 text-[14px] font-semibold ${
                          neighborhood === n
                            ? "bg-[#0D7A5F] text-[#FFFFFF]"
                            : "bg-[#F6F7F9] text-[#111315]"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="prop-title"
                    className="block text-[15px] font-semibold text-[#111315]"
                  >
                    Listing Title
                  </label>
                  <input
                    id="prop-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Horizon Corner 2-Bed Apartment"
                    className="mt-2 min-h-[48px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 text-[16px] text-[#111315] placeholder:text-[#5E6470] focus:border-[#111315] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="prop-price"
                      className="block text-[15px] font-semibold text-[#111315]"
                    >
                      {listingIntent === "sale"
                        ? "Sale Price (₦)"
                        : rentPeriod === "yearly"
                          ? "Yearly Rent (₦)"
                          : rentPeriod === "daily"
                            ? "Daily Rent (₦)"
                            : "Hourly Rent (₦)"}
                    </label>
                    <input
                      id="prop-price"
                      type="number"
                      min={listingIntent === "sale" ? 10000000 : 20000}
                      step={listingIntent === "sale" ? 5000000 : 10000}
                      value={priceInput}
                      onChange={(e) => setPriceInput(e.target.value)}
                      className="mt-2 min-h-[48px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 font-price text-[16px] font-semibold text-[#111315] focus:border-[#111315] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prop-sqft"
                      className="block text-[15px] font-semibold text-[#111315]"
                    >
                      Size (sqft)
                    </label>
                    <input
                      id="prop-sqft"
                      type="number"
                      min={300}
                      step={50}
                      value={sqft}
                      onChange={(e) => setSqft(e.target.value)}
                      className="mt-2 min-h-[48px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 font-price text-[16px] font-semibold text-[#111315] focus:border-[#111315] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                </div>

                {type !== "Studio" && !isCommercialOrLand(type) && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[15px] font-semibold text-[#111315]">
                        Bedrooms
                      </p>
                      <div className="mt-2 flex gap-2">
                        {[1, 2, 3, 4].map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setBeds(b)}
                            className={`h-11 w-11 rounded-full text-[15px] font-semibold ${
                              beds === b
                                ? "bg-[#111315] text-[#FFFFFF]"
                                : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-[#111315]">
                        Bathrooms
                      </p>
                      <div className="mt-2 flex gap-2">
                        {[1, 2, 3, 4].map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setBaths(b)}
                            className={`h-11 w-11 rounded-full text-[15px] font-semibold ${
                              baths === b
                                ? "bg-[#111315] text-[#FFFFFF]"
                                : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="min-h-[54px] w-full rounded-2xl bg-[#111315] text-[16px] font-semibold text-[#FFFFFF] hover:bg-[#111315]/90"
                >
                  Publish Listing Now
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
