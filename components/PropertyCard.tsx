import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { BedIcon, Bathtub01Icon, RulerDimensionLineIcon, Location01Icon, ShieldCheckIcon } from "@hugeicons/core-free-icons";
import { formatPrice, formatSqft, listingBadge, primaryImage } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
export type PropertyCardData = { id: string; title: string; location: string; price: number; beds: number; baths: number; sqft: number; listingType: string; status: string; propertyType?: string; images: { url: string; isPrimary: boolean }[] };
export default function PropertyCard({ property }: { property: PropertyCardData }) {
  const badge = listingBadge(property.listingType, property.status);
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white">
      <Link href={`/listings/${property.id}`} className="relative block h-64 overflow-hidden">
        <Image src={primaryImage(property.images)} alt={property.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">{badge}</span>
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-navy"><HugeiconsIcon icon={ShieldCheckIcon} size={14} className="text-copper"/>Verified</span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-2xl font-extrabold text-navy">{formatPrice(property.price, property.listingType)}</p>
        <div><Link href={`/listings/${property.id}`} className="text-lg font-bold text-navy hover:text-copper">{property.title}</Link>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-navy/60"><HugeiconsIcon icon={Location01Icon} size={15}/>{property.location}</p></div>
        <div className="flex flex-wrap gap-4 border-t border-navy/10 pt-4 text-sm text-navy/70">
          {property.beds>0 && <span className="flex items-center gap-1.5"><HugeiconsIcon icon={BedIcon} size={16}/>{property.beds} beds</span>}
          {property.baths>0 && <span className="flex items-center gap-1.5"><HugeiconsIcon icon={Bathtub01Icon} size={16}/>{property.baths} baths</span>}
          <span className="flex items-center gap-1.5"><HugeiconsIcon icon={RulerDimensionLineIcon} size={16}/>{formatSqft(property.sqft)} sqm</span>
        </div>
        <a href={whatsappLink(`Hello Haven Realty, I want to book an inspection for ${property.title} in ${property.location}.`)} target="_blank" rel="noreferrer" className="mt-auto rounded-full bg-copper px-5 py-3 text-center text-sm font-bold text-white hover:bg-navy">Book inspection</a>
      </div>
    </article>
  );
}
