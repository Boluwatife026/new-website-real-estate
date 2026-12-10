"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  Compass,
  Heart,
  List,
  Map as MapIcon,
  MessageSquare,
  Search,
  SlidersHorizontal,
  User,
  X,
} from "lucide-react";
import {
  AppTab,
  ChatThread,
  FilterState,
  Property,
  PropertyCategory,
  ScheduledBooking,
} from "@/types/property";
import {
  getStoredUserProperties,
  INITIAL_PROPERTIES,
  INITIAL_THREADS,
  saveUserPropertyToStorage,
} from "@/data/properties";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyCardSkeleton } from "@/components/PropertyCardSkeleton";
import { InteractiveMapView } from "@/components/InteractiveMapView";
import { FilterBottomSheet } from "@/components/FilterBottomSheet";
import { PropertyDetailSheet } from "@/components/PropertyDetailSheet";
import { SavedView } from "@/components/SavedView";
import { MessagesView } from "@/components/MessagesView";
import { ProfileView } from "@/components/ProfileView";

const CATEGORIES: PropertyCategory[] = [
  "All",
  "Apartments",
  "Duplexes",
  "Studios",
  "Short-Let",
  "Land",
  "Warehouses",
  "Halls",
  "Shops",
  "Verified",
];

const DEFAULT_FILTERS: FilterState = {
  listingIntent: "all",
  minPrice: 200000,
  maxPrice: 3000000,
  beds: null,
  baths: null,
  verifiedOnly: false,
  billingCycle: "all",
};

export default function KoraMarketplaceApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("explore");
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<PropertyCategory>("All");
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  // Mobile toggle between List View & Interactive Map View
  const [mobileViewMode, setMobileViewMode] = useState<"list" | "map">("list");

  // Skeleton loading state for smooth native feel
  const [isLoadingFeed, setIsLoadingFeed] = useState(true);

  // Interactive selections
  const [selectedMapPinId, setSelectedMapPinId] = useState<string | null>(null);
  const [detailProperty, setDetailProperty] = useState<Property | null>(null);

  // Saved homes
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(["kora-101", "kora-102"])
  );

  // Messages
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(
    INITIAL_THREADS[0]?.id ?? null
  );

  // Bookings
  const [bookings, setBookings] = useState<ScheduledBooking[]>([]);

  useEffect(() => {
    const stored = getStoredUserProperties();
    if (stored.length > 0) {
      setProperties([...stored, ...INITIAL_PROPERTIES]);
    }
    const timer = setTimeout(() => setIsLoadingFeed(false), 380);
    return () => clearTimeout(timer);
  }, []);

  const triggerCategorySwitch = (cat: PropertyCategory) => {
    if (cat === selectedCategory) return;
    setSelectedCategory(cat);
    setIsLoadingFeed(true);
    setTimeout(() => setIsLoadingFeed(false), 220);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.listingIntent !== "all") count++;
    if (filters.minPrice > DEFAULT_FILTERS.minPrice) count++;
    if (filters.maxPrice < DEFAULT_FILTERS.maxPrice) count++;
    if (filters.beds !== null) count++;
    if (filters.baths !== null) count++;
    if (filters.verifiedOnly) count++;
    return count;
  }, [filters]);

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return properties.filter((p) => {
      if (q) {
        const intentLabel = p.listingIntent === "sale" ? "for sale buy" : "for rent";
        const matchText =
          p.title.toLowerCase().includes(q) ||
          p.neighborhood.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          intentLabel.includes(q);
        if (!matchText) return false;
      }

      if (
        filters.listingIntent !== "all" &&
        p.listingIntent !== filters.listingIntent
      ) {
        return false;
      }

      if (selectedCategory === "Apartments" && p.type !== "Apartment")
        return false;
      if (selectedCategory === "Duplexes" && p.type !== "Duplex") return false;
      if (selectedCategory === "Studios" && p.type !== "Studio") return false;
      if (selectedCategory === "Short-Let" && p.type !== "Short-Let")
        return false;
      if (selectedCategory === "Land" && p.type !== "Land") return false;
      if (selectedCategory === "Warehouses" && p.type !== "Warehouse")
        return false;
      if (selectedCategory === "Halls" && p.type !== "Hall") return false;
      if (selectedCategory === "Shops" && p.type !== "Shop") return false;
      if (selectedCategory === "Verified" && !p.verified) return false;

      if (
        p.listingIntent === "rent" &&
        (p.monthlyPrice < filters.minPrice || p.monthlyPrice > filters.maxPrice)
      ) {
        return false;
      }

      if (filters.beds !== null) {
        if (filters.beds === 4) {
          if (p.beds < 4) return false;
        } else if (p.beds !== filters.beds) {
          return false;
        }
      }

      if (filters.baths !== null && p.baths < filters.baths) return false;
      if (filters.verifiedOnly && !p.verified) return false;

      return true;
    });
  }, [properties, searchQuery, selectedCategory, filters]);

  const totalUnreadMessages = useMemo(
    () => threads.reduce((acc, t) => acc + t.unreadCount, 0),
    [threads]
  );

  const userListings = useMemo(
    () => properties.filter((p) => p.isUserListed),
    [properties]
  );

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleMessageLandlord = (property: Property) => {
    const existing = threads.find((t) => t.propertyId === property.id);
    if (existing) {
      setActiveThreadId(existing.id);
      setThreads((prev) =>
        prev.map((t) => (t.id === existing.id ? { ...t, unreadCount: 0 } : t))
      );
    } else {
      const newThread: ChatThread = {
        id: `thread-${Date.now()}`,
        propertyId: property.id,
        propertyTitle: property.title,
        propertyImage: property.images[0],
        propertyPrice:
          property.listingIntent === "sale"
            ? (property.salePrice ?? property.annualPrice * 12)
            : property.monthlyPrice,
        landlord: property.landlord,
        unreadCount: 0,
        messages: [
          {
            id: `m-${Date.now()}`,
            sender: "landlord",
            text: `Hi! Thanks for checking out ${property.title}. Let me know if you'd like to schedule an inspection or have any questions.`,
            timestamp: "Just now",
          },
        ],
      };
      setThreads((prev) => [newThread, ...prev]);
      setActiveThreadId(newThread.id);
    }
    setDetailProperty(null);
    setActiveTab("messages");
  };

  const handleSelectThread = (threadId: string | null) => {
    setActiveThreadId(threadId);
    if (threadId) {
      setThreads((prev) =>
        prev.map((t) => (t.id === threadId ? { ...t, unreadCount: 0 } : t))
      );
    }
  };

  const handleSendMessage = (threadId: string, text: string) => {
    const timeStr = new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: "user",
                  text,
                  timestamp: timeStr,
                },
              ],
            }
          : t
      )
    );

    // Realistic quick landlord acknowledgment
    setTimeout(() => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    id: `reply-${Date.now()}`,
                    sender: "landlord",
                    text: "Got it — thanks for reaching out! I'm available to confirm details or host an inspection at your preferred time.",
                    timestamp: new Date().toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                    }),
                  },
                ],
              }
            : t
        )
      );
    }, 900);
  };

  const handleConfirmBooking = (booking: ScheduledBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleAddProperty = (newProperty: Property) => {
    saveUserPropertyToStorage(newProperty);
    setProperties((prev) => [newProperty, ...prev]);
  };

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#F6F7F9] text-[#111315]">
      {/* Sticky Top App Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => setActiveTab("explore")}
            className="flex min-h-[44px] items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#111315] text-[18px] font-bold text-[#FFFFFF]">
              K
            </span>
            <span className="text-[20px] font-bold tracking-[-0.03em] text-[#111315]">
              Kora
            </span>
            <span className="hidden rounded-full bg-[#F6F7F9] px-3 py-1 text-[14px] font-semibold text-[#5E6470] sm:inline-flex">
              Lagos, NG
            </span>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1.5 md:flex"
          >
            {(
              [
                { id: "explore", label: "Explore", icon: Compass },
                { id: "saved", label: "Saved", icon: Heart },
                { id: "messages", label: "Messages", icon: MessageSquare },
                { id: "profile", label: "Profile", icon: User },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[15px] font-semibold transition-colors ${
                    active
                      ? "bg-[#111315] text-[#FFFFFF]"
                      : "text-[#5E6470] hover:bg-[#F6F7F9] hover:text-[#111315]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                  {id === "saved" && savedIds.size > 0 && (
                    <span
                      className={`font-price rounded-full px-2 py-0.5 text-[14px] font-bold ${
                        active
                          ? "bg-[#FFFFFF]/20 text-[#FFFFFF]"
                          : "bg-[#F6F7F9] text-[#111315]"
                      }`}
                    >
                      {savedIds.size}
                    </span>
                  )}
                  {id === "messages" && totalUnreadMessages > 0 && (
                    <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#0D7A5F] px-1.5 text-[14px] font-bold text-[#FFFFFF]">
                      {totalUnreadMessages}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Rent Rate Period Pill (All / Yearly / Daily / Per Hour) */}
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full bg-[#F6F7F9] p-1">
              {(
                [
                  { value: "all", label: "All" },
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
                      setFilters((prev) => ({
                        ...prev,
                        billingCycle: cycle.value,
                      }))
                    }
                    className={`min-h-[36px] rounded-full px-3 text-[14px] font-semibold transition-all ${
                      active
                        ? "bg-[#FFFFFF] text-[#111315] shadow-sm"
                        : "text-[#5E6470] hover:text-[#111315]"
                    }`}
                  >
                    {cycle.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === "explore" && (
          <div className="mx-auto w-full max-w-[1440px]">
            {/* Sticky Uber-Style Search Bar & Category Pills */}
            <div className="sticky top-16 z-20 border-b border-[#E5E7EB] bg-[#F6F7F9]/95 px-4 pb-3.5 pt-3.5 backdrop-blur-md sm:px-6">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                {/* Floating Search Bar */}
                <div className="flex w-full items-center gap-2.5 lg:max-w-xl">
                  <div className="flex min-h-[52px] flex-1 items-center gap-3 rounded-2xl bg-[#FFFFFF] px-4 shadow-[0_4px_16px_rgba(17,19,21,0.08)] ring-1 ring-[#E5E7EB] focus-within:ring-2 focus-within:ring-[#111315]">
                    <Search className="h-5 w-5 shrink-0 text-[#111315]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Where in Lagos do you want to live?"
                      aria-label="Where in Lagos do you want to live?"
                      className="w-full bg-transparent text-[16px] font-medium text-[#111315] placeholder:text-[#5E6470] focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => setSearchQuery("")}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F6F7F9] text-[#5E6470] hover:text-[#111315]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Filter Trigger Button */}
                  <button
                    type="button"
                    onClick={() => setFilterSheetOpen(true)}
                    aria-label="Open filters"
                    className={`relative flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-2xl px-4 text-[15px] font-semibold shadow-[0_4px_16px_rgba(17,19,21,0.08)] transition-colors ${
                      activeFilterCount > 0
                        ? "bg-[#111315] text-[#FFFFFF]"
                        : "bg-[#FFFFFF] text-[#111315] ring-1 ring-[#E5E7EB] hover:bg-[#111315] hover:text-[#FFFFFF]"
                    }`}
                  >
                    <SlidersHorizontal className="h-5 w-5" />
                    <span className="hidden sm:inline">Filters</span>
                    {activeFilterCount > 0 && (
                      <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#0D7A5F] px-1.5 font-price text-[14px] font-bold text-[#FFFFFF]">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>
                </div>

                {/* Horizontal Scrollable Category Pills + Quick Rent/Sale Toggle */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  <div className="inline-flex shrink-0 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] p-1">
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
                            setFilters((prev) => ({
                              ...prev,
                              listingIntent: opt.value,
                            }))
                          }
                          className={`min-h-[36px] rounded-full px-3.5 text-[14px] font-semibold transition-all ${
                            active
                              ? "bg-[#0D7A5F] text-[#FFFFFF] shadow-sm"
                              : "text-[#5E6470] hover:text-[#111315]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {CATEGORIES.map((category) => {
                    const isSelected = selectedCategory === category;
                    const isVerifiedPill = category === "Verified";
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => triggerCategorySwitch(category)}
                        className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-4 text-[15px] font-semibold transition-all ${
                          isSelected
                            ? isVerifiedPill
                              ? "bg-[#0D7A5F] text-[#FFFFFF] shadow-sm"
                              : "bg-[#111315] text-[#FFFFFF] shadow-sm"
                            : "border border-[#E5E7EB] bg-[#FFFFFF] text-[#111315] hover:bg-[#111315]/5"
                        }`}
                      >
                        {isVerifiedPill && (
                          <BadgeCheck
                            className={`h-4 w-4 ${
                              isSelected ? "text-[#FFFFFF]" : "text-[#0D7A5F]"
                            }`}
                          />
                        )}
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Explore Body: Split-Screen on Desktop (lg+), Toggleable List/Map on Mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-6 lg:px-6 lg:py-5">
              {/* Property Feed Pane */}
              <div
                className={`px-4 pb-32 pt-4 sm:px-6 lg:col-span-7 lg:px-0 lg:pb-12 lg:pt-0 xl:col-span-7 ${
                  mobileViewMode === "map" ? "hidden lg:block" : "block"
                }`}
              >
                <div className="mb-4 flex items-baseline justify-between gap-3">
                  <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[#111315] sm:text-[24px]">
                    {filters.listingIntent === "sale"
                      ? "Homes for Sale in Lagos"
                      : filters.listingIntent === "rent"
                        ? "Homes for Rent in Lagos"
                        : selectedCategory === "All"
                          ? "Homes in Lagos"
                          : `${selectedCategory} in Lagos`}
                  </h1>
                  <p className="text-[14px] font-semibold text-[#5E6470]">
                    {filteredProperties.length}{" "}
                    {filteredProperties.length === 1 ? "home" : "homes"}
                  </p>
                </div>

                {isLoadingFeed ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[1, 2, 3, 4].map((n) => (
                      <PropertyCardSkeleton key={n} />
                    ))}
                  </div>
                ) : filteredProperties.length === 0 ? (
                  <div className="rounded-2xl bg-[#FFFFFF] p-10 text-center shadow-[0_2px_12px_rgba(17,19,21,0.05)]">
                    <h2 className="text-[20px] font-bold text-[#111315]">
                      No matching homes found
                    </h2>
                    <p className="mt-2 text-[16px] text-[#5E6470]">
                      Try widening your budget or clearing active filters to see
                      more verified apartments and duplexes.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("All");
                        setFilters(DEFAULT_FILTERS);
                      }}
                      className="mt-5 min-h-[48px] rounded-2xl bg-[#111315] px-6 text-[16px] font-semibold text-[#FFFFFF]"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {filteredProperties.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        billingCycle={filters.billingCycle}
                        isSaved={savedIds.has(property.id)}
                        isSelected={selectedMapPinId === property.id}
                        onToggleSave={toggleSave}
                        onSelect={(p) => {
                          setSelectedMapPinId(p.id);
                          setDetailProperty(p);
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Interactive Map Pane (Sticky on Desktop, Full-bleed on Mobile when Map toggled) */}
              <div
                className={`lg:col-span-5 xl:col-span-5 ${
                  mobileViewMode === "map"
                    ? "block h-[calc(100dvh-225px)] min-h-[520px] px-4 pb-24 pt-3 sm:px-6"
                    : "hidden lg:block"
                }`}
              >
                <div className="h-full lg:sticky lg:top-[156px] lg:h-[calc(100dvh-180px)]">
                  <InteractiveMapView
                    properties={filteredProperties}
                    billingCycle={filters.billingCycle}
                    selectedPropertyId={selectedMapPinId}
                    savedIds={savedIds}
                    onSelectPin={setSelectedMapPinId}
                    onOpenDetail={(p) => setDetailProperty(p)}
                    onToggleSave={toggleSave}
                  />
                </div>
              </div>
            </div>

            {/* Mobile Floating Quick-Toggle Pill (List View <-> Map View) */}
            <div className="fixed bottom-24 left-1/2 z-30 -translate-x-1/2 lg:hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileViewMode((m) => (m === "list" ? "map" : "list"))
                }
                className="flex min-h-[48px] items-center gap-2 rounded-full bg-[#111315] px-5 text-[15px] font-semibold text-[#FFFFFF] shadow-[0_8px_24px_rgba(17,19,21,0.3)] transition-transform active:scale-95"
              >
                {mobileViewMode === "list" ? (
                  <>
                    <MapIcon className="h-5 w-5" />
                    Map View
                  </>
                ) : (
                  <>
                    <List className="h-5 w-5" />
                    List View
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {activeTab === "saved" && (
          <SavedView
            properties={properties}
            billingCycle={filters.billingCycle}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onSelectProperty={(p) => setDetailProperty(p)}
            onGoExplore={() => setActiveTab("explore")}
          />
        )}

        {activeTab === "messages" && (
          <MessagesView
            threads={threads}
            activeThreadId={activeThreadId}
            onSelectThread={handleSelectThread}
            onSendMessage={handleSendMessage}
          />
        )}

        {activeTab === "profile" && (
          <ProfileView
            savedCount={savedIds.size}
            bookings={bookings}
            userListings={userListings}
            onAddProperty={handleAddProperty}
            onSelectProperty={(p) => setDetailProperty(p)}
          />
        )}
      </main>

      {/* Fixed Native-Style Bottom Navigation Bar (Mobile & Tablet) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E7EB] bg-[#FFFFFF]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="grid h-[70px] grid-cols-4 px-2">
          {(
            [
              { id: "explore", label: "Explore", icon: Compass },
              { id: "saved", label: "Saved", icon: Heart },
              { id: "messages", label: "Messages", icon: MessageSquare },
              { id: "profile", label: "Profile", icon: User },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl transition-colors ${
                  active ? "text-[#111315]" : "text-[#5E6470]"
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`h-6 w-6 ${
                      active ? "stroke-[2.4]" : "stroke-[1.9]"
                    }`}
                  />
                  {id === "messages" && totalUnreadMessages > 0 && (
                    <span className="absolute -right-2 -top-1.5 h-3 w-3 rounded-full bg-[#0D7A5F] ring-2 ring-[#FFFFFF]" />
                  )}
                  {id === "saved" && savedIds.size > 0 && (
                    <span className="absolute -right-2 -top-1.5 h-2.5 w-2.5 rounded-full bg-[#0D7A5F] ring-2 ring-[#FFFFFF]" />
                  )}
                </div>
                <span
                  className={`text-[14px] leading-none ${
                    active ? "font-bold text-[#111315]" : "font-medium"
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Filter Bottom Sheet */}
      <FilterBottomSheet
        isOpen={filterSheetOpen}
        filters={filters}
        matchingCount={filteredProperties.length}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        onClose={() => setFilterSheetOpen(false)}
      />

      {/* Property Detail & Booking Sheet */}
      <PropertyDetailSheet
        property={detailProperty}
        billingCycle={filters.billingCycle}
        isSaved={detailProperty ? savedIds.has(detailProperty.id) : false}
        onClose={() => setDetailProperty(null)}
        onToggleSave={toggleSave}
        onMessageLandlord={handleMessageLandlord}
        onConfirmBooking={handleConfirmBooking}
      />
    </div>
  );
}
