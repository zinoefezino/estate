import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { BedIcon, Bathtub01Icon, RulerDimensionLineIcon, Location01Icon, ArrowLeft01Icon, ShieldCheckIcon } from "@hugeicons/core-free-icons";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import InquiryForm from "@/components/InquiryForm";
import PropertyCard from "@/components/PropertyCard";
import PropertyGallery from "@/components/PropertyGallery";
import { prisma } from "@/lib/prisma";
import { formatPrice, formatSqft, listingBadge } from "@/lib/format";
import { SAMPLE_PROPERTIES, type SampleProperty } from "@/lib/sample-listings";
import { whatsappLink } from "@/lib/site";

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let property: SampleProperty | null = null;
  try { property = await prisma.property.findUnique({ where: { id }, include: { images: { orderBy: { sortOrder: "asc" } }, agent: { select: { name: true, email: true } } } }); } catch {}
  if (!property) property = SAMPLE_PROPERTIES.find(p => p.id === id) || null;
  if (!property) notFound();
  const badge = listingBadge(property.listingType, property.status);
  let similar: SampleProperty[] = [];
  try { similar = await prisma.property.findMany({ where: { status: "available", id: { not: id }, OR: [{ location: { contains: property.location.split(",")[0], mode: "insensitive" } }, { propertyType: property.propertyType }] }, include: { images: true, agent: { select: { name: true, email: true } } }, take: 3 }); } catch {}
  if (!similar.length) similar = SAMPLE_PROPERTIES.filter(p => p.id !== id).slice(0,3);
  return (<>
    <Header solid />
    <main className="bg-white pb-20 pt-44"><div className="mx-auto max-w-7xl px-6 lg:px-10">
      <Link href="/listings" className="mb-6 inline-flex items-center gap-1.5 font-semibold text-navy"><HugeiconsIcon icon={ArrowLeft01Icon} size={16}/>Back to listings</Link>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <PropertyGallery images={property.images} title={property.title} badge={badge} />
          <p className="mt-8 text-4xl font-extrabold text-navy">{formatPrice(property.price, property.listingType)}</p>
          <h1 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">{property.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-navy/60"><HugeiconsIcon icon={Location01Icon} size={16}/>{property.location}</p>
          <div className="mt-6 flex flex-wrap gap-6 border-y border-navy/10 py-5 text-sm text-navy/70">
            {property.beds>0 && <span className="flex items-center gap-2"><HugeiconsIcon icon={BedIcon} size={18}/>{property.beds} beds</span>}
            {property.baths>0 && <span className="flex items-center gap-2"><HugeiconsIcon icon={Bathtub01Icon} size={18}/>{property.baths} baths</span>}
            <span className="flex items-center gap-2"><HugeiconsIcon icon={RulerDimensionLineIcon} size={18}/>{formatSqft(property.sqft)} sqm</span>
            <span className="capitalize">{property.propertyType}</span>
            <span className="flex items-center gap-1.5 font-semibold text-navy"><HugeiconsIcon icon={ShieldCheckIcon} size={17} className="text-copper"/>Verified listing</span>
          </div>
          <h2 className="mt-8 text-2xl font-extrabold text-navy">About this home</h2>
          <p className="mt-3 whitespace-pre-wrap text-lg leading-relaxed text-navy/75">{property.description}</p>
          <p className="mt-8 text-sm text-navy/50">Listed by {property.agent.name}. Concept listing, confirm details at inspection.</p>
        </div>
        <aside className="h-fit rounded-3xl border border-navy/10 bg-white p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl font-extrabold text-navy">Book an inspection</h2>
          <p className="mt-2 text-navy/65">Pick a day, leave your phone number, we will confirm on WhatsApp.</p>
          <a href={whatsappLink(`Hello Haven Realty, I want to book an inspection for ${property.title} in ${property.location}.`)} target="_blank" rel="noreferrer" className="mt-5 block rounded-full bg-[#25d366] px-5 py-3.5 text-center font-bold text-white">Chat on WhatsApp</a>
          <div className="mt-6 border-t border-navy/10 pt-6"><InquiryForm propertyId={property.id} /></div>
        </aside>
      </div>
      <section className="mt-20">
        <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Similar homes</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{similar.map(p=><PropertyCard key={p.id} property={p}/>)}</div>
      </section>
    </div></main>
    <Footer /><WhatsAppButton />
  </>);
}
