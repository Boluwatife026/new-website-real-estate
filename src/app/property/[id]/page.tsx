"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  Building2,
  Car,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Dumbbell,
  Landmark,
  Link2,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trees,
  Waves,
  Wifi,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { AmenityItem, Property } from "@/types/property";
import {
  buildCompanyWhatsAppUrl,
  buildPropertyShareUrl,
  COMPANY_CONTACT,
  copyTextToClipboard,
  findPropertyById,
  formatPrice,
  isCommercialOrLand,
} from "@/data/properties";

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

type PaymentOption = "full" | "monthly" | "deposit" | "custom";
type PaymentMethod = "transfer" | "card" | "ussd";

function StandalonePropertyShareContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const propertyId = typeof params?.id === "string" ? params.id : "";
  const sharedForParam = searchParams?.get("for") || "";

  const [property, setProperty] = useState<Property | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [imageIdx, setImageIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  // Payment Bottom Sheet State
  const [paymentSheetOpen, setPaymentSheetOpen] = useState(false);
  const [paymentOption, setPaymentOption] = useState<PaymentOption>("full");
  const [customAmount, setCustomAmount] = useState("500000");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("transfer");
  const [beneficiaryName, setBeneficiaryName] = useState(
    sharedForParam || "Boluwatife"
  );
  const [payerName, setPayerName] = useState("");
  const [payerEmail, setPayerEmail] = useState("");
  const [paymentReceiptRef, setPaymentReceiptRef] = useState<string | null>(
    null
  );
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    const found = findPropertyById(propertyId);
    setProperty(found);
    setIsLoaded(true);
    if (sharedForParam) {
      setBeneficiaryName(sharedForParam);
    }
  }, [propertyId, sharedForParam]);

  if (!isLoaded) {
    return (
      <div className="min-h-[100dvh] bg-[#F6F7F9] px-4 py-8">
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="h-14 rounded-2xl skeleton-shimmer" />
          <div className="aspect-[16/10] rounded-2xl skeleton-shimmer" />
          <div className="h-44 rounded-2xl skeleton-shimmer" />
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#F6F7F9] px-6 text-center">
        <div className="max-w-md rounded-2xl bg-[#FFFFFF] p-8 shadow-[0_4px_20px_rgba(17,19,21,0.06)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F6F7F9] text-[#111315]">
            <Building2 className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-[22px] font-bold tracking-[-0.02em] text-[#111315]">
            Property link unavailable
          </h1>
          <p className="mt-2 text-[16px] text-[#5E6470]">
            This property listing could not be found or is no longer active.
          </p>
        </div>
      </div>
    );
  }

  const isForSale = property.listingIntent === "sale";
  const fullSalePrice = property.salePrice ?? property.annualPrice * 12;
  const primaryPrice = isForSale ? fullSalePrice : property.annualPrice;
  const primarySuffix = isForSale ? "" : "/yr";

  const selectedPayAmount = (() => {
    if (paymentOption === "custom") {
      return Math.max(50000, Number(customAmount) || 50000);
    }
    if (isForSale) {
      return paymentOption === "deposit"
        ? Math.round(fullSalePrice * 0.1)
        : fullSalePrice;
    }
    return paymentOption === "monthly"
      ? property.monthlyPrice
      : property.annualPrice;
  })();

  const handleCopyShareLink = async () => {
    const url = buildPropertyShareUrl(property.id, beneficiaryName);
    await copyTextToClipboard(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCompletePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `KORA-PAY-${Math.floor(100000 + Math.random() * 900000)}`;
    setPaymentReceiptRef(ref);
  };

  const bedsLabel =
    property.beds === 0
      ? "Studio"
      : `${property.beds} ${property.beds === 1 ? "Bed" : "Beds"}`;

  return (
    <div className="min-h-[100dvh] bg-[#F6F7F9] pb-32 text-[#111315]">
      {/* Minimal Property-Only Top Bar (No Marketplace Distractions) */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-2xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#111315] text-[18px] font-bold text-[#FFFFFF]">
              K
            </span>
            <div>
              <p className="text-[16px] font-bold leading-tight text-[#111315]">
                Kora Verified Property
              </p>
              <p className="text-[14px] leading-tight text-[#0D7A5F] font-medium">
                Escrow Payment Link
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-4 text-[14px] font-semibold text-[#111315] hover:bg-[#F6F7F9]"
          >
            {copiedLink ? (
              <>
                <Check className="h-4 w-4 text-[#0D7A5F]" />
                <span className="text-[#0D7A5F]">Copied</span>
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4" />
                Copy Link
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Single-Property Card */}
      <main className="mx-auto max-w-2xl px-4 pt-4 sm:px-6 sm:pt-6">
        {/* Shared-For Notice Banner */}
        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#0D7A5F]/25 bg-[#FFFFFF] p-4 shadow-[0_2px_10px_rgba(17,19,21,0.04)]">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0D7A5F]/10 text-[#0D7A5F]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="text-[16px] font-semibold text-[#111315]">
              Shared for {beneficiaryName || "Property Payment"}
            </p>
            <p className="text-[14px] text-[#5E6470]">
              Review this verified Lagos property below and help complete
              payment securely via Kora Escrow.
            </p>
          </div>
        </div>

        <article className="overflow-hidden rounded-2xl bg-[#FFFFFF] shadow-[0_4px_20px_rgba(17,19,21,0.07)]">
          {/* Photo Gallery */}
          <div className="relative aspect-[16/10] w-full bg-[#E5E7EB]">
            <img
              src={property.images[imageIdx]}
              alt={property.title}
              className="h-full w-full object-cover"
            />

            <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-3.5 py-1 text-[14px] font-bold shadow-sm ${
                  isForSale
                    ? "bg-[#111315] text-[#FFFFFF]"
                    : "bg-[#FFFFFF]/95 text-[#111315]"
                }`}
              >
                {isForSale ? "For Sale" : "For Rent"}
              </span>
              {property.verified && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D7A5F] px-3.5 py-1 text-[14px] font-semibold text-[#FFFFFF] shadow-sm">
                  <BadgeCheck className="h-4 w-4" />
                  Verified
                </span>
              )}
            </div>

            {property.images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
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
                  aria-label="Next photo"
                  onClick={() =>
                    setImageIdx((i) =>
                      i === property.images.length - 1 ? 0 : i + 1
                    )
                  }
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#111315] shadow"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="absolute bottom-3 right-3 rounded-full bg-[#111315]/80 px-3.5 py-1 font-price text-[14px] font-semibold text-[#FFFFFF]">
                  {imageIdx + 1} / {property.images.length}
                </div>
              </>
            )}
          </div>

          {/* Property Details */}
          <div className="space-y-6 p-5 sm:p-6">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-price text-[24px] font-bold text-[#111315]">
                  {formatPrice(primaryPrice)}
                  {primarySuffix && (
                    <span className="font-sans text-[15px] font-medium text-[#5E6470]">
                      {primarySuffix}
                    </span>
                  )}
                </p>
                {!isForSale && (
                  <p className="font-price text-[15px] font-semibold text-[#0D7A5F]">
                    {formatPrice(property.monthlyPrice)}/mo
                  </p>
                )}
              </div>

              <h1 className="mt-2 text-[22px] font-bold tracking-[-0.02em] text-[#111315] sm:text-[24px]">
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
                  <p className="text-[14px] text-[#5E6470]">Status</p>
                  <p className="mt-0.5 text-[18px] font-semibold text-[#0D7A5F]">
                    {property.availableFrom}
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

            {/* Description */}
            <div>
              <h2 className="text-[19px] font-bold tracking-[-0.02em] text-[#111315]">
                Property Overview
              </h2>
              <p className="mt-2 text-[16px] leading-relaxed text-[#5E6470]">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-[19px] font-bold tracking-[-0.02em] text-[#111315]">
                Features &amp; Amenities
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

            {/* Verified Landlord */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] p-4">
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
                    ? "Verified Property Owner"
                    : "Property Owner"}{" "}
                  • Lagos, Nigeria
                </p>
              </div>
            </div>

            {/* Company Contact & WhatsApp Support */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-[18px] font-bold text-[#111315]">
                    {COMPANY_CONTACT.name}
                  </p>
                  <p className="text-[14px] text-[#5E6470]">
                    Need help verifying before paying? Contact our Lagos desk.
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
          </div>
        </article>
      </main>

      {/* Sticky Bottom Payment Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="font-price text-[20px] font-bold text-[#111315] sm:text-[22px]">
              {formatPrice(primaryPrice)}
              {primarySuffix && (
                <span className="font-sans text-[14px] font-medium text-[#5E6470]">
                  {primarySuffix}
                </span>
              )}
            </p>
            <p className="text-[14px] font-medium text-[#0D7A5F]">
              Pay for {beneficiaryName || "recipient"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setPaymentReceiptRef(null);
              setPaymentOption("full");
              setPaymentSheetOpen(true);
            }}
            className="min-h-[54px] rounded-2xl bg-[#111315] px-6 text-[16px] font-semibold text-[#FFFFFF] shadow-sm transition-transform active:scale-[0.98] hover:bg-[#111315]/90"
          >
            Help Make Payment
          </button>
        </div>
      </div>

      {/* Assist Payment Slide-Up Bottom Sheet */}
      {paymentSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#111315]/55 backdrop-blur-[2px] animate-fade-in md:items-center md:p-6"
          onClick={() => setPaymentSheetOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Help make payment"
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
                Complete Payment
              </h2>
              <button
                type="button"
                aria-label="Close payment sheet"
                onClick={() => setPaymentSheetOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F7F9] text-[#111315]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {paymentReceiptRef ? (
              <div className="space-y-4 px-6 py-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0D7A5F]/10 text-[#0D7A5F]">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#111315]">
                  Payment Confirmed in Escrow
                </h3>
                <p className="text-[16px] text-[#5E6470]">
                  You paid{" "}
                  <span className="font-price font-bold text-[#111315]">
                    {formatPrice(selectedPayAmount)}
                  </span>{" "}
                  for{" "}
                  <span className="font-semibold text-[#111315]">
                    {property.title}
                  </span>{" "}
                  on behalf of{" "}
                  <span className="font-semibold text-[#111315]">
                    {beneficiaryName || "the applicant"}
                  </span>
                  .
                </p>

                <div className="rounded-2xl bg-[#F6F7F9] p-4 text-left">
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="text-[#5E6470]">Escrow Reference</span>
                    <span className="font-price font-bold text-[#0D7A5F]">
                      {paymentReceiptRef}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[14px]">
                    <span className="text-[#5E6470]">Paid By</span>
                    <span className="font-semibold text-[#111315]">
                      {payerName || "Verified Sponsor"}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[14px]">
                    <span className="text-[#5E6470]">Status</span>
                    <span className="font-semibold text-[#0D7A5F]">
                      Held Safely in Kora Escrow
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={async () => {
                      await copyTextToClipboard(paymentReceiptRef);
                      setCopiedRef(true);
                      setTimeout(() => setCopiedRef(false), 1800);
                    }}
                    className="min-h-[52px] flex-1 rounded-2xl border border-[#E5E7EB] bg-[#FFFFFF] px-4 text-[15px] font-semibold text-[#111315]"
                  >
                    {copiedRef ? "Reference Copied" : "Copy Reference"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentSheetOpen(false)}
                    className="min-h-[52px] flex-1 rounded-2xl bg-[#111315] px-4 text-[16px] font-semibold text-[#FFFFFF]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleCompletePayment}
                className="flex-1 space-y-5 overflow-y-auto px-5 py-5"
              >
                {/* Payment Option Pills */}
                <div>
                  <p className="text-[15px] font-semibold text-[#111315]">
                    Choose Amount to Pay
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {isForSale ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setPaymentOption("full")}
                          className={`min-h-[48px] rounded-xl px-2 text-[14px] font-semibold ${
                            paymentOption === "full"
                              ? "bg-[#111315] text-[#FFFFFF]"
                              : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                          }`}
                        >
                          Full Price
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentOption("deposit")}
                          className={`min-h-[48px] rounded-xl px-2 text-[14px] font-semibold ${
                            paymentOption === "deposit"
                              ? "bg-[#111315] text-[#FFFFFF]"
                              : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                          }`}
                        >
                          10% Deposit
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentOption("custom")}
                          className={`min-h-[48px] rounded-xl px-2 text-[14px] font-semibold ${
                            paymentOption === "custom"
                              ? "bg-[#111315] text-[#FFFFFF]"
                              : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                          }`}
                        >
                          Custom (₦)
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setPaymentOption("full")}
                          className={`min-h-[48px] rounded-xl px-2 text-[14px] font-semibold ${
                            paymentOption === "full"
                              ? "bg-[#111315] text-[#FFFFFF]"
                              : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                          }`}
                        >
                          Annual Rent
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentOption("monthly")}
                          className={`min-h-[48px] rounded-xl px-2 text-[14px] font-semibold ${
                            paymentOption === "monthly"
                              ? "bg-[#111315] text-[#FFFFFF]"
                              : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                          }`}
                        >
                          Monthly Rent
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentOption("custom")}
                          className={`min-h-[48px] rounded-xl px-2 text-[14px] font-semibold ${
                            paymentOption === "custom"
                              ? "bg-[#111315] text-[#FFFFFF]"
                              : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                          }`}
                        >
                          Contribute (₦)
                        </button>
                      </>
                    )}
                  </div>

                  {paymentOption === "custom" && (
                    <div className="mt-3">
                      <label
                        htmlFor="custom-pay-amount"
                        className="block text-[14px] font-semibold text-[#5E6470]"
                      >
                        Enter Contribution Amount (₦)
                      </label>
                      <input
                        id="custom-pay-amount"
                        type="number"
                        min={50000}
                        step={50000}
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 font-price text-[16px] font-semibold text-[#111315] focus:border-[#111315] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Payment Method Pills */}
                <div>
                  <p className="text-[15px] font-semibold text-[#111315]">
                    Payment Method
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "transfer", label: "Bank Transfer", icon: Landmark },
                        { id: "card", label: "Debit Card", icon: CreditCard },
                        { id: "ussd", label: "USSD", icon: Smartphone },
                      ] as const
                    ).map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPaymentMethod(id)}
                        className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl px-2 text-[14px] font-semibold ${
                          paymentMethod === id
                            ? "bg-[#0D7A5F] text-[#FFFFFF]"
                            : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Beneficiary & Payer Info */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="beneficiary-name"
                      className="block text-[14px] font-semibold text-[#111315]"
                    >
                      Paying On Behalf Of
                    </label>
                    <input
                      id="beneficiary-name"
                      type="text"
                      required
                      value={beneficiaryName}
                      onChange={(e) => setBeneficiaryName(e.target.value)}
                      className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 text-[16px] text-[#111315] focus:border-[#111315] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="payer-name"
                      className="block text-[14px] font-semibold text-[#111315]"
                    >
                      Your Full Name
                    </label>
                    <input
                      id="payer-name"
                      type="text"
                      required
                      placeholder="e.g., Adewale Johnson"
                      value={payerName}
                      onChange={(e) => setPayerName(e.target.value)}
                      className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 text-[16px] text-[#111315] placeholder:text-[#5E6470] focus:border-[#111315] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="payer-email"
                    className="block text-[14px] font-semibold text-[#111315]"
                  >
                    Receipt Email or Phone
                  </label>
                  <input
                    id="payer-email"
                    type="text"
                    required
                    placeholder="you@example.com or 080..."
                    value={payerEmail}
                    onChange={(e) => setPayerEmail(e.target.value)}
                    className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F6F7F9] px-4 text-[16px] text-[#111315] placeholder:text-[#5E6470] focus:border-[#111315] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl bg-[#F6F7F9] p-3.5 text-[14px] text-[#5E6470]">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#0D7A5F]" />
                  <span>
                    Funds are held securely in Kora Escrow and released to the
                    landlord only after verification.
                  </span>
                </div>

                <button
                  type="submit"
                  className="min-h-[54px] w-full rounded-2xl bg-[#111315] px-5 font-price text-[16px] font-bold text-[#FFFFFF] transition-transform active:scale-[0.99] hover:bg-[#111315]/90"
                >
                  Pay {formatPrice(selectedPayAmount)} Now
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function StandalonePropertySharePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[100dvh] bg-[#F6F7F9] px-4 py-8">
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="h-14 rounded-2xl skeleton-shimmer" />
            <div className="aspect-[16/10] rounded-2xl skeleton-shimmer" />
            <div className="h-44 rounded-2xl skeleton-shimmer" />
          </div>
        </div>
      }
    >
      <StandalonePropertyShareContent />
    </Suspense>
  );
}
