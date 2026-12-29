import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import type { PropertyCardData } from "@/components/PropertyCard";
import { SAMPLE_PROPERTIES } from "@/lib/sample-listings";

export type ListingParams = { location?: string; type?: string; listing?: string; beds?: string; maxPrice?: string; sort?: string };

export async function getListings(params: ListingParams): Promise<PropertyCardData[]> {
  const where: Prisma.PropertyWhereInput = { status: "available" };
  if (params.location) where.location = { contains: params.location, mode: "insensitive" };
  if (params.type) where.propertyType = params.type;
  if (params.listing) where.listingType = params.listing;
  if (params.beds && Number.isFinite(Number(params.beds))) where.beds = { gte: Number(params.beds) };
  if (params.maxPrice && Number.isFinite(Number(params.maxPrice))) where.price = { lte: Number(params.maxPrice) };
  const orderBy: Prisma.PropertyOrderByWithRelationInput[] =
    params.sort === "price-asc" ? [{ price: "asc" }] : params.sort === "price-desc" ? [{ price: "desc" }] : [{ featured: "desc" }, { createdAt: "desc" }];

  let properties: PropertyCardData[] = [];
  try { properties = await prisma.property.findMany({ where, include: { images: true }, orderBy }); } catch { properties = []; }
  if (!properties.length) {
    properties = SAMPLE_PROPERTIES.filter(p =>
      (!params.location || p.location.toLowerCase().includes(params.location.toLowerCase())) &&
      (!params.type || p.propertyType === params.type) &&
      (!params.listing || p.listingType === params.listing) &&
      (!params.beds || p.beds >= Number(params.beds)) &&
      (!params.maxPrice || p.price <= Number(params.maxPrice)));
    if (params.sort === "price-asc") properties.sort((a, b) => a.price - b.price);
    if (params.sort === "price-desc") properties.sort((a, b) => b.price - a.price);
  }
  return properties;
}
