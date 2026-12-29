import Link from "next/link";
import PropertyCard, { type PropertyCardData } from "@/components/PropertyCard";
import { PROPERTY_TYPES } from "@/lib/format";
import type { ListingParams } from "@/lib/get-listings";
import { whatsappLink } from "@/lib/site";

export default function ListingsBrowser({ properties, params, basePath, showTabs = true }: {
  properties: PropertyCardData[]; params: ListingParams; basePath: string; showTabs?: boolean;
}) {
  const input = "w-full rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-base outline-none focus:border-copper";
  const label = "mb-1 block text-sm font-semibold text-navy/60";
  return (
    <>
      {showTabs && (
        <div className="mt-8 flex gap-2">
          {[["", "All", "/listings"], ["sale", "Buy", "/buy"], ["rent", "Rent", "/rent"]].map(([v, l, href]) => (
            <Link key={l} href={href} className={`rounded-full px-5 py-2.5 text-sm font-bold ${(params.listing || "") === v ? "bg-navy text-white" : "border border-navy/15 bg-white text-navy/65"}`}>{l}</Link>))}
        </div>
      )}
      <form action={basePath} className="mt-4 grid gap-3 rounded-3xl border border-navy/10 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6 lg:items-end">
        <div><label className={label}>Area</label><input name="location" defaultValue={params.location} placeholder="GRA, Effurun, Asaba" className={input} /></div>
        <div><label className={label}>Type</label><select name="type" defaultValue={params.type || ""} className={input}><option value="">Any type</option>{PROPERTY_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
        <div><label className={label}>Beds</label><select name="beds" defaultValue={params.beds || ""} className={input}><option value="">Any</option>{[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}+</option>)}</select></div>
        <div><label className={label}>Max price ₦</label><input name="maxPrice" type="number" defaultValue={params.maxPrice} placeholder="e.g. 50000000" className={input} /></div>
        <div><label className={label}>Sort</label><select name="sort" defaultValue={params.sort || ""} className={input}><option value="">Featured first</option><option value="price-asc">Price, low to high</option><option value="price-desc">Price, high to low</option></select></div>
        <button className="rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white hover:bg-copper">Apply</button>
      </form>
      {properties.length ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{properties.map(p => <PropertyCard key={p.id} property={p} />)}</div>
      ) : (
        <div className="mt-10 rounded-3xl border border-navy/10 bg-white p-12 text-center">
          <h2 className="text-2xl font-extrabold text-navy">No home matches that yet.</h2>
          <p className="mx-auto mt-3 max-w-md text-navy/65">Tell us your area and budget on WhatsApp and we will look for you.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={whatsappLink("Hello Haven Realty, I could not find a home on the website. My area and budget are:")} target="_blank" rel="noreferrer" className="rounded-full bg-copper px-6 py-3 font-bold text-white">Ask on WhatsApp</a>
            <Link href={basePath} className="rounded-full border border-navy bg-white px-6 py-3 font-bold text-navy hover:bg-navy hover:text-white">Clear filters</Link>
          </div>
        </div>
      )}
    </>
  );
}
