// Domain types mirror internal/database/models on the Go backend.
// Field names use camelCase here; map snake_case <-> camelCase at the API
// client boundary once the real fetch layer replaces src/lib/mock-data.ts.

export type Difficulty = "easy" | "moderate" | "challenging";

export type GemStatus = "pending" | "approved" | "rejected";

export interface County {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string; // lucide-react icon name
}

export interface Activity {
  id: string;
  name: string;
  slug: string;
}

export interface Contributor {
  id: string;
  name: string;
  avatarUrl?: string;
  gemsSubmitted: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  body: string;
  createdAt: string;
}

export interface Gem {
  id: string;
  slug: string;
  name: string;
  county: County;
  category: Category;
  activities: Activity[];
  difficulty: Difficulty;
  status: GemStatus;
  heroImageUrl: string;
  galleryImageUrls: string[];
  shortDescription: string;
  about: string;
  history?: string;
  whyVisit: string;
  howToGetThere: string;
  roadCondition: "tarmac" | "murram" | "4x4-required";
  transportOptions: string[];
  distanceFromNairobiKm: number;
  altitudeMeters?: number;
  bestTimeToVisit: string;
  entryFeeKES: number;
  safetyWarnings: string[];
  packingList: string[];
  amenities: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  contributor: Contributor;
  latitude: number;
  longitude: number;
  createdAt: string;
}

export interface ExploreFilters {
  county?: string;
  activities: string[];
  difficulty?: Difficulty;
  maxEntryFeeKES?: number;
  amenities: string[];
  sort: "newest" | "top-rated" | "distance";
  query: string;
}
