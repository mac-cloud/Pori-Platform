import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Standard shadcn-style class merger: clsx handles conditionals,
// twMerge resolves conflicting Tailwind utilities (e.g. "p-4 p-6" -> "p-6").
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Formats a KES amount for entry fees, e.g. 500 -> "KES 500", 0 -> "Free entry"
export function formatKES(amount: number): string {
  if (amount === 0) return "Free entry";
  return `KES ${amount.toLocaleString("en-KE")}`;
}

// Formats distance in km from Nairobi, e.g. 312 -> "312 km from Nairobi"
export function formatDistance(km: number): string {
  return `${km.toLocaleString("en-KE")} km from Nairobi`;
}
