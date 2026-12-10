import {
  BillingCycle,
  ChatThread,
  Property,
  PropertyType,
  RentPeriod,
} from "@/types/property";

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: "kora-101",
    title: "The Mercer Glass Residence",
    type: "Apartment",
    listingIntent: "rent",
    neighborhood: "Victoria Island",
    city: "Lagos, Nigeria",
    address: "14 Adeola Odeku Street, Victoria Island",
    monthlyPrice: 1250000,
    annualPrice: 13500000,
    beds: 2,
    baths: 2,
    sqft: 1240,
    verified: true,
    availableFrom: "Available Now",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Floor-to-ceiling architectural glass apartment in the heart of Victoria Island. Features Band A + 24/7 generator & inverter backup, treated water supply, fitted quartz kitchen, and smart keyless access.",
    amenities: [
      { id: "a1", label: "Fiber & Starlink", icon: "wifi" },
      { id: "a2", label: "24/7 Power", icon: "zap" },
      { id: "a3", label: "Armed Security", icon: "shield" },
      { id: "a4", label: "Covered Parking", icon: "car" },
      { id: "a5", label: "Residents Gym", icon: "dumbbell" },
      { id: "a6", label: "Smart Lock", icon: "lock" },
    ],
    landlord: {
      id: "l-1",
      name: "Tunde Adeyemi",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~10 mins",
      listingsCount: 8,
      memberSince: "2022",
    },
    coordinates: { x: 34, y: 66 },
    nearbyPlaces: [
      { name: "Eko Atlantic Boulevard", distance: "6 min drive" },
      { name: "Landmark Beachfront", distance: "8 min drive" },
      { name: "Civic Towers VI", distance: "4 min walk" },
    ],
  },
  {
    id: "kora-102",
    title: "Bourdillon Courtyard Duplex",
    type: "Duplex",
    listingIntent: "sale",
    neighborhood: "Ikoyi",
    city: "Lagos, Nigeria",
    address: "8 Glover Close, Old Ikoyi",
    monthlyPrice: 2500000,
    annualPrice: 28000000,
    salePrice: 380000000,
    beds: 4,
    baths: 4,
    sqft: 2850,
    verified: true,
    availableFrom: "C of O Verified",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Minimalist double-height 4-bedroom terrace duplex with BQ for outright purchase in Old Ikoyi. Comes with Governor's Consent, private plunge pool, dedicated study, solar-inverter hybrid power, and two-car driveway.",
    amenities: [
      { id: "a1", label: "Private Pool", icon: "waves" },
      { id: "a2", label: "24/7 Power", icon: "zap" },
      { id: "a3", label: "Gated Estate", icon: "shield" },
      { id: "a4", label: "2-Car Garage", icon: "car" },
      { id: "a5", label: "Central AC", icon: "wind" },
      { id: "a6", label: "Private Garden", icon: "trees" },
    ],
    landlord: {
      id: "l-2",
      name: "Amara Okafor",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~15 mins",
      listingsCount: 12,
      memberSince: "2021",
    },
    coordinates: { x: 52, y: 40 },
    nearbyPlaces: [
      { name: "Ikoyi Club 1938", distance: "5 min drive" },
      { name: "Falomo Bridge", distance: "4 min drive" },
      { name: "Bourdillon Road", distance: "3 min walk" },
    ],
  },
  {
    id: "kora-103",
    title: "Admiralty Loft Studio",
    type: "Studio",
    listingIntent: "rent",
    neighborhood: "Lekki Phase 1",
    city: "Lagos, Nigeria",
    address: "22 Admiralty Way, Lekki Phase 1",
    monthlyPrice: 450000,
    annualPrice: 4800000,
    beds: 0,
    baths: 1,
    sqft: 580,
    verified: true,
    availableFrom: "Available Jan 1",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Sunlit open-plan serviced studio right off Admiralty Way. Built for remote professionals with fast fiber Wi-Fi, 24/7 inverter & estate power, ergonomic desk, and walking distance to cafes and gyms.",
    amenities: [
      { id: "a1", label: "Fiber Internet", icon: "wifi" },
      { id: "a2", label: "24/7 Power", icon: "zap" },
      { id: "a3", label: "Split AC", icon: "wind" },
      { id: "a4", label: "Smart Lock", icon: "lock" },
      { id: "a5", label: "Estate Security", icon: "shield" },
      { id: "a6", label: "Weekly Clean", icon: "sparkles" },
    ],
    landlord: {
      id: "l-3",
      name: "Chinedu Eze",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~5 mins",
      listingsCount: 5,
      memberSince: "2023",
    },
    coordinates: { x: 74, y: 62 },
    nearbyPlaces: [
      { name: "Lekki-Ikoyi Link Bridge", distance: "5 min drive" },
      { name: "Admiralty Waterfront", distance: "3 min walk" },
      { name: "Prince Ebeano Mart", distance: "6 min walk" },
    ],
  },
  {
    id: "kora-104",
    title: "Akin Adesola Executive Short-Let",
    type: "Short-Let",
    listingIntent: "rent",
    neighborhood: "Victoria Island",
    city: "Lagos, Nigeria",
    address: "41 Akin Adesola Street, Victoria Island",
    monthlyPrice: 950000,
    annualPrice: 10500000,
    dailyPrice: 120000,
    rentPeriod: "daily",
    beds: 1,
    baths: 1,
    sqft: 820,
    verified: true,
    availableFrom: "Instant Move-In",
    images: [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Turnkey serviced 1-bedroom residence in Victoria Island with rooftop pool access, Starlink Wi-Fi, 24/7 uninterrupted power, concierge desk, and flexible monthly or multi-month stays.",
    amenities: [
      { id: "a1", label: "Starlink Wi-Fi", icon: "wifi" },
      { id: "a2", label: "Rooftop Pool", icon: "waves" },
      { id: "a3", label: "Housekeeping", icon: "sparkles" },
      { id: "a4", label: "Residents Gym", icon: "dumbbell" },
      { id: "a5", label: "24/7 Power", icon: "zap" },
      { id: "a6", label: "Valet Parking", icon: "car" },
    ],
    landlord: {
      id: "l-1",
      name: "Tunde Adeyemi",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~10 mins",
      listingsCount: 8,
      memberSince: "2022",
    },
    coordinates: { x: 26, y: 74 },
    nearbyPlaces: [
      { name: "Eko Hotel & Suites", distance: "4 min drive" },
      { name: "Red Door Gallery", distance: "5 min walk" },
      { name: "Silverbird Galleria", distance: "7 min drive" },
    ],
  },
  {
    id: "kora-105",
    title: "The Veranda 3-Bed Flat",
    type: "Apartment",
    listingIntent: "rent",
    neighborhood: "Yaba",
    city: "Lagos, Nigeria",
    address: "11 Herbert Macaulay Way, Yaba",
    monthlyPrice: 350000,
    annualPrice: 3800000,
    beds: 3,
    baths: 3,
    sqft: 1520,
    verified: false,
    availableFrom: "Available Now",
    images: [
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Bright, freshly renovated 3-bedroom flat in Yaba's tech corridor with fast access to Third Mainland Bridge. Features en-suite rooms, prepaid meter, inverter wiring, and quiet gated compound.",
    amenities: [
      { id: "a1", label: "Fiber Ready", icon: "wifi" },
      { id: "a2", label: "Inverter Ready", icon: "zap" },
      { id: "a3", label: "Gated Compound", icon: "shield" },
      { id: "a4", label: "2 Parking Spots", icon: "car" },
      { id: "a5", label: "Split AC Units", icon: "wind" },
      { id: "a6", label: "Courtyard", icon: "trees" },
    ],
    landlord: {
      id: "l-4",
      name: "Seyi Balogun",
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      verified: false,
      responseTime: "Replies in ~45 mins",
      listingsCount: 3,
      memberSince: "2024",
    },
    coordinates: { x: 24, y: 26 },
    nearbyPlaces: [
      { name: "CcHUB Tech District", distance: "4 min walk" },
      { name: "Third Mainland Bridge", distance: "6 min drive" },
      { name: "University of Lagos", distance: "8 min drive" },
    ],
  },
  {
    id: "kora-106",
    title: "Parkview Contemporary Duplex",
    type: "Duplex",
    listingIntent: "sale",
    neighborhood: "Ikoyi",
    city: "Lagos, Nigeria",
    address: "19 Gerard Road, Parkview Estate, Ikoyi",
    monthlyPrice: 1850000,
    annualPrice: 20000000,
    salePrice: 285000000,
    beds: 3,
    baths: 3,
    sqft: 2240,
    verified: true,
    availableFrom: "Governor's Consent",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Clean-lined 3-bedroom semi-detached duplex for sale in prestigious Parkview Estate, Ikoyi. Offers double-volume living area, treated borehole water, 24/7 estate patrol, and private courtyard.",
    amenities: [
      { id: "a1", label: "Fiber Internet", icon: "wifi" },
      { id: "a2", label: "24/7 Power", icon: "zap" },
      { id: "a3", label: "Estate Patrol", icon: "shield" },
      { id: "a4", label: "Private Drive", icon: "car" },
      { id: "a5", label: "Central AC", icon: "wind" },
      { id: "a6", label: "Smart Lock", icon: "lock" },
    ],
    landlord: {
      id: "l-2",
      name: "Amara Okafor",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~15 mins",
      listingsCount: 12,
      memberSince: "2021",
    },
    coordinates: { x: 64, y: 30 },
    nearbyPlaces: [
      { name: "Banana Island Gate", distance: "5 min drive" },
      { name: "Parkview Waterfront", distance: "6 min walk" },
      { name: "Ikoyi Golf Course", distance: "9 min drive" },
    ],
  },
  {
    id: "kora-107",
    title: "Freedom Way Minimalist 2-Bed",
    type: "Apartment",
    listingIntent: "rent",
    neighborhood: "Lekki Phase 1",
    city: "Lagos, Nigeria",
    address: "7 Freedom Way, Lekki Phase 1",
    monthlyPrice: 650000,
    annualPrice: 7000000,
    beds: 2,
    baths: 2,
    sqft: 1100,
    verified: true,
    availableFrom: "Available Now",
    images: [
      "https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Crisp monochrome 2-bedroom apartment off Freedom Way with matte black fixtures, flood-free paved access, 24/7 power, and direct landlord lease with zero hidden agent fees.",
    amenities: [
      { id: "a1", label: "Fiber Internet", icon: "wifi" },
      { id: "a2", label: "24/7 Power", icon: "zap" },
      { id: "a3", label: "Access Control", icon: "shield" },
      { id: "a4", label: "Allocated Bay", icon: "car" },
      { id: "a5", label: "Fitness Studio", icon: "dumbbell" },
      { id: "a6", label: "Smart Lock", icon: "lock" },
    ],
    landlord: {
      id: "l-3",
      name: "Chinedu Eze",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~5 mins",
      listingsCount: 5,
      memberSince: "2023",
    },
    coordinates: { x: 82, y: 50 },
    nearbyPlaces: [
      { name: "Lekki-Ikoyi Link Bridge", distance: "6 min drive" },
      { name: "Nike Art Gallery", distance: "7 min drive" },
      { name: "Lekki Expressway", distance: "4 min drive" },
    ],
  },
  {
    id: "kora-108",
    title: "Isaac John Garden Short-Let",
    type: "Short-Let",
    listingIntent: "rent",
    neighborhood: "Ikeja GRA",
    city: "Lagos, Nigeria",
    address: "16 Isaac John Street, Ikeja GRA",
    monthlyPrice: 750000,
    annualPrice: 8200000,
    dailyPrice: 95000,
    rentPeriod: "daily",
    beds: 2,
    baths: 2,
    sqft: 1050,
    verified: true,
    availableFrom: "Instant Move-In",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Quiet tree-lined serviced 2-bedroom apartment in Ikeja GRA, 10 minutes from Murtala Muhammed Airport. Fully furnished with Starlink Wi-Fi, 24/7 power, washer-dryer, and estate security.",
    amenities: [
      { id: "a1", label: "Starlink Wi-Fi", icon: "wifi" },
      { id: "a2", label: "24/7 Power", icon: "zap" },
      { id: "a3", label: "Housekeeping", icon: "sparkles" },
      { id: "a4", label: "Garden Lounge", icon: "trees" },
      { id: "a5", label: "Covered Parking", icon: "car" },
      { id: "a6", label: "24/7 Security", icon: "shield" },
    ],
    landlord: {
      id: "l-5",
      name: "Ngozi Nwosu",
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~12 mins",
      listingsCount: 6,
      memberSince: "2022",
    },
    coordinates: { x: 42, y: 18 },
    nearbyPlaces: [
      { name: "Murtala Muhammed Airport", distance: "10 min drive" },
      { name: "Ikeja City Mall", distance: "8 min drive" },
      { name: "GRA Park & Cafe", distance: "2 min walk" },
    ],
  },
  {
    id: "kora-109",
    title: "Lekki Palms 4-Bed Smart Terrace",
    type: "Duplex",
    listingIntent: "sale",
    neighborhood: "Lekki Phase 1",
    city: "Lagos, Nigeria",
    address: "31 Fola Osibo Road, Lekki Phase 1",
    monthlyPrice: 1400000,
    annualPrice: 15500000,
    salePrice: 165000000,
    beds: 4,
    baths: 4,
    sqft: 2450,
    verified: true,
    availableFrom: "Ready for Transfer",
    images: [
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Brand-new 4-bedroom smart terrace duplex for sale in Lekki Phase 1 with verified title documents, cinema lounge, fitted Bosch kitchen, solar inverter system, and stamped concrete compound.",
    amenities: [
      { id: "a1", label: "Fiber Internet", icon: "wifi" },
      { id: "a2", label: "Solar & Power", icon: "zap" },
      { id: "a3", label: "Gated Estate", icon: "shield" },
      { id: "a4", label: "3-Car Parking", icon: "car" },
      { id: "a5", label: "Smart Lock", icon: "lock" },
      { id: "a6", label: "Residents Gym", icon: "dumbbell" },
    ],
    landlord: {
      id: "l-3",
      name: "Chinedu Eze",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~5 mins",
      listingsCount: 5,
      memberSince: "2023",
    },
    coordinates: { x: 77, y: 74 },
    nearbyPlaces: [
      { name: "Admiralty Way", distance: "3 min drive" },
      { name: "Lekki-Ikoyi Link Bridge", distance: "5 min drive" },
      { name: "Circle Mall", distance: "9 min drive" },
    ],
  },
  {
    id: "kora-110",
    title: "Lekki Scheme 2 Dry Residential Land",
    type: "Land",
    listingIntent: "sale",
    neighborhood: "Lekki Phase 1",
    city: "Lagos, Nigeria",
    address: "Plot 14, Lekki-Epe Express Corridor, Lagos",
    monthlyPrice: 800000,
    annualPrice: 9000000,
    salePrice: 95000000,
    beds: 0,
    baths: 0,
    sqft: 6458,
    specsSummary: "600 sqm • Dry Land • C of O",
    verified: true,
    availableFrom: "C of O Verified",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Fenced and gated 600 sqm dry residential land in a fast-appreciating Lekki corridor. Paved access roads, drainage installed, electricity poles connected, and instant physical allocation.",
    amenities: [
      { id: "a1", label: "C of O Title", icon: "shield" },
      { id: "a2", label: "Paved Roads", icon: "car" },
      { id: "a3", label: "Perimeter Fence", icon: "lock" },
      { id: "a4", label: "Power Grid", icon: "zap" },
      { id: "a5", label: "Dry Table Land", icon: "trees" },
      { id: "a6", label: "Estate Security", icon: "shield" },
    ],
    landlord: {
      id: "l-2",
      name: "Amara Okafor",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~15 mins",
      listingsCount: 12,
      memberSince: "2021",
    },
    coordinates: { x: 86, y: 66 },
    nearbyPlaces: [
      { name: "Lekki-Epe Expressway", distance: "4 min drive" },
      { name: "Novare Mall Sangotedo", distance: "10 min drive" },
      { name: "Victoria Garden City", distance: "8 min drive" },
    ],
  },
  {
    id: "kora-111",
    title: "Ikeja Industrial Logistics Warehouse",
    type: "Warehouse",
    listingIntent: "rent",
    neighborhood: "Ikeja GRA",
    city: "Lagos, Nigeria",
    address: "28 Oba Akran Industrial Avenue, Ikeja",
    monthlyPrice: 2200000,
    annualPrice: 24000000,
    beds: 0,
    baths: 2,
    sqft: 12500,
    specsSummary: "12,500 sqft • High Bay • Trailer Dock",
    verified: true,
    availableFrom: "Available Now",
    images: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Clear-span 12,500 sqft commercial logistics warehouse with 9m eave height, heavy-duty reinforced concrete floor, 3-phase industrial transformer, administrative offices, and wide 40ft container turning bay.",
    amenities: [
      { id: "a1", label: "3-Phase Power", icon: "zap" },
      { id: "a2", label: "Trailer Bay", icon: "car" },
      { id: "a3", label: "24/7 Security", icon: "shield" },
      { id: "a4", label: "Fiber Internet", icon: "wifi" },
      { id: "a5", label: "Access Control", icon: "lock" },
      { id: "a6", label: "Office AC", icon: "wind" },
    ],
    landlord: {
      id: "l-5",
      name: "Ngozi Nwosu",
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~12 mins",
      listingsCount: 6,
      memberSince: "2022",
    },
    coordinates: { x: 32, y: 16 },
    nearbyPlaces: [
      { name: "Oba Akran Road", distance: "2 min drive" },
      { name: "Murtala Muhammed Cargo", distance: "12 min drive" },
      { name: "Lagos-Ibadan Express", distance: "14 min drive" },
    ],
  },
  {
    id: "kora-112",
    title: "The Civic Pavilion Event Hall",
    type: "Hall",
    listingIntent: "rent",
    neighborhood: "Victoria Island",
    city: "Lagos, Nigeria",
    address: "9 Ozumba Mbadiwe Avenue, Victoria Island",
    monthlyPrice: 1600000,
    annualPrice: 18000000,
    dailyPrice: 1200000,
    hourlyPrice: 185000,
    rentPeriod: "hourly",
    beds: 0,
    baths: 6,
    sqft: 6200,
    specsSummary: "450 Guests • 6,200 sqft • Event Hall",
    verified: true,
    availableFrom: "Available Now",
    images: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Acoustic-treated 450-capacity multipurpose event hall and conference venue on Ozumba Mbadiwe. Equipped with central cooling, dual standby soundproof generators, VIP green room, and 80-car valet lot.",
    amenities: [
      { id: "a1", label: "Central AC", icon: "wind" },
      { id: "a2", label: "Dual Generators", icon: "zap" },
      { id: "a3", label: "80-Car Parking", icon: "car" },
      { id: "a4", label: "Event Security", icon: "shield" },
      { id: "a5", label: "High-Speed Wi-Fi", icon: "wifi" },
      { id: "a6", label: "VIP Suite", icon: "sparkles" },
    ],
    landlord: {
      id: "l-1",
      name: "Tunde Adeyemi",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~10 mins",
      listingsCount: 8,
      memberSince: "2022",
    },
    coordinates: { x: 42, y: 72 },
    nearbyPlaces: [
      { name: "Five Cowries Creek", distance: "2 min walk" },
      { name: "Falomo Roundabout", distance: "5 min drive" },
      { name: "Victoria Island CBD", distance: "3 min drive" },
    ],
  },
  {
    id: "kora-113",
    title: "Admiralty Plaza Corner Retail Shop",
    type: "Shop",
    listingIntent: "rent",
    neighborhood: "Lekki Phase 1",
    city: "Lagos, Nigeria",
    address: "18 Admiralty Way, Lekki Phase 1",
    monthlyPrice: 480000,
    annualPrice: 5200000,
    beds: 0,
    baths: 1,
    sqft: 850,
    specsSummary: "850 sqft • Glass Front • High Traffic",
    verified: true,
    availableFrom: "Available Now",
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Ground-floor corner retail shop with floor-to-ceiling display glazing right on Admiralty Way. Ideal for boutique fashion, flagship showroom, pharmacy, or specialty cafe with heavy daily footfall.",
    amenities: [
      { id: "a1", label: "24/7 Power", icon: "zap" },
      { id: "a2", label: "Customer Parking", icon: "car" },
      { id: "a3", label: "Mall Security", icon: "shield" },
      { id: "a4", label: "Fiber Ready", icon: "wifi" },
      { id: "a5", label: "Split AC", icon: "wind" },
      { id: "a6", label: "CCTV & Lock", icon: "lock" },
    ],
    landlord: {
      id: "l-3",
      name: "Chinedu Eze",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~5 mins",
      listingsCount: 5,
      memberSince: "2023",
    },
    coordinates: { x: 69, y: 58 },
    nearbyPlaces: [
      { name: "Admiralty Way", distance: "1 min walk" },
      { name: "Lekki Phase 1 Gate", distance: "5 min drive" },
      { name: "Waterfront Promenade", distance: "4 min walk" },
    ],
  },
  {
    id: "kora-114",
    title: "Yaba Commercial Plaza Shop (For Sale)",
    type: "Shop",
    listingIntent: "sale",
    neighborhood: "Yaba",
    city: "Lagos, Nigeria",
    address: "44 Commercial Avenue, Sabo, Yaba",
    monthlyPrice: 300000,
    annualPrice: 3200000,
    salePrice: 68000000,
    beds: 0,
    baths: 1,
    sqft: 620,
    specsSummary: "620 sqft • Ground Floor • Retail",
    verified: true,
    availableFrom: "Verified Title",
    images: [
      "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Own a prime ground-floor commercial shop in a newly built Yaba plaza near major tech hubs and universities. High rental yield potential with steady foot traffic and dedicated customer parking.",
    amenities: [
      { id: "a1", label: "Verified Title", icon: "shield" },
      { id: "a2", label: "Backup Power", icon: "zap" },
      { id: "a3", label: "Plaza Parking", icon: "car" },
      { id: "a4", label: "Fiber Ready", icon: "wifi" },
      { id: "a5", label: "Access Control", icon: "lock" },
      { id: "a6", label: "AC Installed", icon: "wind" },
    ],
    landlord: {
      id: "l-4",
      name: "Seyi Balogun",
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      verified: true,
      responseTime: "Replies in ~20 mins",
      listingsCount: 4,
      memberSince: "2024",
    },
    coordinates: { x: 20, y: 34 },
    nearbyPlaces: [
      { name: "Sabo Yaba Hub", distance: "2 min walk" },
      { name: "Tejuosho Market", distance: "5 min drive" },
      { name: "Herbert Macaulay Way", distance: "1 min walk" },
    ],
  },
];

export const INITIAL_THREADS: ChatThread[] = [
  {
    id: "thread-1",
    propertyId: "kora-101",
    propertyTitle: "The Mercer Glass Residence",
    propertyImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80",
    propertyPrice: 1250000,
    landlord: INITIAL_PROPERTIES[0].landlord,
    unreadCount: 1,
    messages: [
      {
        id: "m-1",
        sender: "user",
        text: "Hi Kora Lagos, is The Mercer Glass Residence in VI available for inspection this week?",
        timestamp: "10:14 AM",
      },
      {
        id: "m-2",
        sender: "landlord",
        text: "Hello! Yes, it is available right now. Our concierge team has open slots tomorrow at 11:00 AM or 3:00 PM — both physical inspection and live video tour work.",
        timestamp: "10:19 AM",
      },
    ],
  },
  {
    id: "thread-2",
    propertyId: "kora-102",
    propertyTitle: "Bourdillon Courtyard Duplex",
    propertyImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80",
    propertyPrice: 380000000,
    landlord: INITIAL_PROPERTIES[1].landlord,
    unreadCount: 0,
    messages: [
      {
        id: "m-3",
        sender: "user",
        text: "Hi Kora Lagos, are the title documents (Governor's Consent / C of O) ready for verification on the Old Ikoyi duplex?",
        timestamp: "Yesterday",
      },
      {
        id: "m-4",
        sender: "landlord",
        text: "Yes, full Governor's Consent and survey plan are verified by our legal desk and ready for inspection during your viewing.",
        timestamp: "Yesterday",
      },
    ],
  },
];

export function formatPrice(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function formatCompactPrice(amount: number): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    return `₦${Number(millions.toFixed(millions >= 10 ? 0 : 2))}M`;
  }
  if (amount >= 1_000) {
    return `₦${Math.round(amount / 1_000)}k`;
  }
  return `₦${amount}`;
}

export function isCommercialOrLand(type: PropertyType): boolean {
  return (
    type === "Land" ||
    type === "Warehouse" ||
    type === "Hall" ||
    type === "Shop"
  );
}

export function getRentPeriodLabel(period: RentPeriod): string {
  switch (period) {
    case "yearly":
      return "Yearly";
    case "daily":
      return "Daily";
    case "hourly":
      return "Per Hour";
  }
}

export function getPropertyDisplayPrice(
  property: Property,
  billingCycle: BillingCycle
): { amount: number; suffix: string; periodLabel: string } {
  if (property.listingIntent === "sale") {
    return {
      amount: property.salePrice ?? property.annualPrice * 12,
      suffix: "",
      periodLabel: "For Sale",
    };
  }

  const effectivePeriod: RentPeriod =
    billingCycle === "all" ? (property.rentPeriod ?? "yearly") : billingCycle;

  if (effectivePeriod === "hourly") {
    const hourly =
      property.hourlyPrice ?? Math.max(25000, Math.round(property.monthlyPrice / 120));
    return { amount: hourly, suffix: "/hr", periodLabel: "Per Hour" };
  }

  if (effectivePeriod === "daily") {
    const daily =
      property.dailyPrice ?? Math.max(40000, Math.round(property.monthlyPrice / 20));
    return { amount: daily, suffix: "/day", periodLabel: "Daily" };
  }

  return {
    amount: property.annualPrice,
    suffix: "/yr",
    periodLabel: "Yearly",
  };
}

const USER_PROPERTIES_STORAGE_KEY = "kora_user_properties_v1";

export function getStoredUserProperties(): Property[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USER_PROPERTIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Property[]) : [];
  } catch {
    return [];
  }
}

export function saveUserPropertyToStorage(property: Property): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getStoredUserProperties();
    const updated = [
      property,
      ...existing.filter((item) => item.id !== property.id),
    ];
    window.localStorage.setItem(
      USER_PROPERTIES_STORAGE_KEY,
      JSON.stringify(updated)
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function findPropertyById(id: string): Property | null {
  const fromInitial = INITIAL_PROPERTIES.find((p) => p.id === id);
  if (fromInitial) return fromInitial;
  const fromUser = getStoredUserProperties().find((p) => p.id === id);
  return fromUser ?? null;
}

export const COMPANY_CONTACT = {
  name: "Kora Lagos Concierge",
  phoneDisplay: "+234 809 555 0194",
  phoneHref: "tel:+2348095550194",
  whatsappNumber: "2348095550194",
  email: "concierge@koralagos.ng",
  officeHours: "Mon – Sun, 8:00 AM – 8:00 PM WAT",
} as const;

export function buildCompanyWhatsAppUrl(property: Property): string {
  const { amount, suffix, periodLabel } = getPropertyDisplayPrice(
    property,
    "all"
  );
  const intent =
    property.listingIntent === "sale"
      ? "For Sale"
      : `For Rent (${periodLabel})`;
  const priceText = `${formatPrice(amount)}${suffix}`;
  const message = `Hello ${COMPANY_CONTACT.name}, I'm interested in "${property.title}" (${intent}) in ${property.neighborhood}, Lagos listed at ${priceText}. Could you share more details or help me proceed?`;
  return `https://wa.me/${COMPANY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildPropertyShareUrl(
  propertyId: string,
  beneficiaryName = "Boluwatife"
): string {
  const origin =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  return `${origin}/property/${encodeURIComponent(
    propertyId
  )}?for=${encodeURIComponent(beneficiaryName)}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document !== "undefined") {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

