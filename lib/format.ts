import { IMAGES } from "./site";
export function formatPrice(price: number, listingType: string): string {
  const formatted = "₦" + new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(price);
  return listingType === "rent" ? `${formatted} / year` : formatted;
}
export function formatSqft(sqft: number): string {
  return new Intl.NumberFormat("en-NG").format(Math.round(sqft / 10.764));
}
export function listingBadge(listingType: string, status: string): string {
  if (status === "sold") return "Sold";
  if (status === "rented") return "Rented";
  return listingType === "rent" ? "For Rent" : "For Sale";
}
export function primaryImage(images: { url: string; isPrimary: boolean }[] | undefined, fallback = IMAGES.duplex): string {
  if (!images?.length) return fallback;
  return images.find((img) => img.isPrimary)?.url || images[0].url;
}
export const PROPERTY_TYPES = [
  { value: "duplex", label: "Duplex" }, { value: "bungalow", label: "Bungalow" },
  { value: "flat", label: "Flat" }, { value: "apartment", label: "Apartment" },
  { value: "land", label: "Land" }, { value: "shop", label: "Shop" },
];
