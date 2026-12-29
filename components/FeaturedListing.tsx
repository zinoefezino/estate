import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import PropertyCard, { type PropertyCardData } from "@/components/PropertyCard";
import { prisma } from "@/lib/prisma";
import { SAMPLE_PROPERTIES } from "@/lib/sample-listings";
export default async function FeaturedListings() {
  let properties: PropertyCardData[] = [];
  try {
    properties = await prisma.property.findMany({ where: { featured: true, status: "available" }, include: { images: true }, orderBy: { createdAt: "desc" }, take: 6 });
    if (!properties.length) properties = await prisma.property.findMany({ where: { status: "available" }, include: { images: true }, orderBy: { createdAt: "desc" }, take: 6 });
  } catch { properties = []; }
  if (!properties.length) properties = SAMPLE_PROPERTIES;
  return (
    <section className="bg-white px-6 py-24 lg:px-10"><div className="mx-auto max-w-7xl">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div><h2 className="max-w-xl text-4xl font-extrabold text-navy sm:text-5xl">Homes ready for inspection</h2>
        <p className="mt-4 max-w-lg text-lg text-navy/65">Prices in naira. Rent shown per year. Tap a home to see photos, then book your inspection.</p></div>
        <Link href="/listings" className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 font-bold text-white">View all listings <HugeiconsIcon icon={ArrowRight01Icon} size={18}/></Link>
      </div>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{properties.map(p=><PropertyCard key={p.id} property={p}/>)}</div>
    </div></section>
  );
}
