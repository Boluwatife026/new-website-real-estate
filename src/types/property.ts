export type PropertyCategory =
  | "All"
  | "Apartments"
  | "Duplexes"
  | "Studios"
  | "Short-Let"
  | "Land"
  | "Warehouses"
  | "Halls"
  | "Shops"
  | "Verified";

export type PropertyType =
  | "Apartment"
  | "Duplex"
  | "Studio"
  | "Short-Let"
  | "Land"
  | "Warehouse"
  | "Hall"
  | "Shop";

export type ListingIntent = "rent" | "sale";

export type RentPeriod = "yearly" | "daily" | "hourly";

export type BillingCycle = "all" | RentPeriod;

export type AppTab = "explore" | "saved" | "messages" | "profile";

export interface Landlord {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  responseTime: string;
  listingsCount: number;
  memberSince: string;
}

export interface AmenityItem {
  id: string;
  label: string;
  icon:
    | "wifi"
    | "zap"
    | "shield"
    | "car"
    | "dumbbell"
    | "waves"
    | "wind"
    | "lock"
    | "trees"
    | "sparkles";
}

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  listingIntent: ListingIntent;
  neighborhood: string;
  city: string;
  address: string;
  monthlyPrice: number;
  annualPrice: number;
  dailyPrice?: number;
  hourlyPrice?: number;
  rentPeriod?: RentPeriod;
  salePrice?: number;
  beds: number;
  baths: number;
  sqft: number;
  specsSummary?: string;
  verified: boolean;
  availableFrom: string;
  images: string[];
  description: string;
  amenities: AmenityItem[];
  landlord: Landlord;
  coordinates: {
    x: number; // percentage 10-90 on interactive map
    y: number; // percentage 12-85 on interactive map
  };
  nearbyPlaces: { name: string; distance: string }[];
  isUserListed?: boolean;
}

export interface FilterState {
  listingIntent: "all" | ListingIntent;
  minPrice: number;
  maxPrice: number;
  beds: number | null; // null = Any, 0 = Studio, 1..4
  baths: number | null; // null = Any, 1..3
  verifiedOnly: boolean;
  billingCycle: BillingCycle;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "landlord";
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  propertyPrice: number;
  landlord: Landlord;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface ScheduledBooking {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  neighborhood: string;
  type: "In-Person Inspection" | "Video Tour" | "Instant Rent" | "Make Offer";
  date: string;
  time: string;
  price: number;
  status: "Confirmed";
}
