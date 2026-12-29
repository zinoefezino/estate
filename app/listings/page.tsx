import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PropertyCard, { type PropertyCardData } from "@/components/PropertyCard";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import Link from "next/link";
import { PROPERTY_TYPES } from "@/lib/format";
import { SAMPLE_PROPERTIES } from "@/lib/sample-listings";
import { whatsappLink } from "@/lib/site";

type SearchParams = Promise<{ location?: string; type?: string; listing?: string; beds?: string; maxPrice?: string; sort?: string }>;

export default async function ListingsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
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
    if (params.sort === "price-asc") properties.sort((a,b)=>a.price-b.price);
    if (params.sort === "price-desc") properties.sort((a,b)=>b.price-a.price);
  }
  const title = params.listing === "sale" ? "Homes for sale" : params.listing === "rent" ? "Homes for rent" : "All listings";
  const input = "w-full rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-base outline-none focus:border-copper";
  const label = "mb-1 block text-sm font-semibold text-navy/60";
  return (<>
    <Header solid />
    <main className="bg-white pb-20 pt-44"><div className="mx-auto max-w-7xl px-6 lg:px-10">
      <h1 className="text-4xl font-extrabold text-navy sm:text-5xl">{title}</h1>
      <p className="mt-3 text-lg text-navy/65">{properties.length} {properties.length===1?"home":"homes"} found in Warri, Effurun and Asaba. Prices in naira.</p>
      <div className="mt-8 flex gap-2">
        {[["","All"],["sale","Buy"],["rent","Rent"]].map(([v,l])=>(
          <Link key={l} href={v?`/listings?listing=${v}`:"/listings"} className={`rounded-full px-5 py-2.5 text-sm font-bold ${(params.listing||"")===v?"bg-navy text-white":"bg-white text-navy/65"}`}>{l}</Link>))}
      </div>
      <form className="mt-4 grid gap-3 rounded-3xl border border-navy/10 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6 lg:items-end">
        {params.listing && <input type="hidden" name="listing" value={params.listing} />}
        <div><label className={label}>Area</label><input name="location" defaultValue={params.location} placeholder="GRA, Effurun, Asaba" className={input}/></div>
        <div><label className={label}>Type</label><select name="type" defaultValue={params.type||""} className={input}><option value="">Any type</option>{PROPERTY_TYPES.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
        <div><label className={label}>Beds</label><select name="beds" defaultValue={params.beds||""} className={input}><option value="">Any</option>{[1,2,3,4,5].map(n=><option key={n} value={n}>{n}+</option>)}</select></div>
        <div><label className={label}>Max price ₦</label><input name="maxPrice" type="number" defaultValue={params.maxPrice} placeholder="e.g. 50000000" className={input}/></div>
        <div><label className={label}>Sort</label><select name="sort" defaultValue={params.sort||""} className={input}><option value="">Featured first</option><option value="price-asc">Price, low to high</option><option value="price-desc">Price, high to low</option></select></div>
        <button className="rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white hover:bg-copper">Apply</button>
      </form>
      {properties.length ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{properties.map(p=><PropertyCard key={p.id} property={p}/>)}</div>
      ) : (
        <div className="mt-10 rounded-3xl bg-white p-12 text-center">
          <h2 className="text-2xl font-extrabold text-navy">No home matches that yet.</h2>
          <p className="mx-auto mt-3 max-w-md text-navy/65">Tell us your area and budget on WhatsApp and we will look for you.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsappLink("Hello Haven Realty, I could not find a home on the website. My area and budget are:")} target="_blank" rel="noreferrer" className="rounded-full bg-copper px-6 py-3 font-bold text-white">Ask on WhatsApp</a>
            <Link href="/listings" className="rounded-full border border-navy bg-white px-6 py-3 font-bold text-navy hover:bg-navy hover:text-white">Clear filters</Link>
          </div></div>
      )}
    </div></main>
    <Footer /><WhatsAppButton />
  </>);
}
