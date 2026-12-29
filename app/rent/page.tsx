import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ListingsBrowser from "@/components/ListingsBrowser";
import ConversionCta from "@/components/ConversionCta";
import { getListings, type ListingParams } from "@/lib/get-listings";
import { IMAGES } from "@/lib/site";

export const metadata: Metadata = { title: "Homes for rent in Warri, Effurun and Asaba | Haven Realty", description: "Flats and apartments for rent in Warri, Effurun and Asaba from ₦1.5m a year. Rent, caution, legal and agency stated before inspection." };

const COSTS = [
  ["Rent per year", "On every listing. No hidden figure."],
  ["Caution deposit", "Refundable. Amount told before inspection."],
  ["Legal and agency", "Stated upfront, so your total is clear from the start."],
] as const;

export default async function RentPage({ searchParams }: { searchParams: Promise<ListingParams> }) {
  const params = { ...(await searchParams), listing: "rent" };
  const properties = await getListings(params);
  return (<>
    <Header solid />
    <main className="bg-white">
      <section className="relative overflow-hidden bg-navy px-6 pb-20 pt-48 lg:px-10">
        <Image src={IMAGES.living} alt="" fill className="object-cover brightness-[0.55]" />
        <div className="relative mx-auto max-w-7xl">
          <h1 className="max-w-2xl text-4xl font-extrabold text-white sm:text-6xl">Rent without surprise fees.</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">Flats and apartments in Warri, Effurun and Asaba from ₦1.5m a year. Inspect first, then decide.</p>
          <p className="mt-6 font-bold text-white">{properties.length} {properties.length === 1 ? "home" : "homes"} for rent right now</p>
        </div>
      </section>
      <section className="px-6 py-20 lg:px-10"><div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">What you actually pay.</h2>
        <div className="mt-8 divide-y divide-navy/10 border-y border-navy/10">{COSTS.map(([t, d]) => (
          <div key={t} className="grid gap-1 py-6 sm:grid-cols-2"><h3 className="text-xl font-bold text-navy">{t}</h3><p className="text-navy/65">{d}</p></div>))}
        </div>
      </div></section>
      <section className="px-6 pb-24 lg:px-10"><div className="mx-auto max-w-7xl">
        <ListingsBrowser properties={properties} params={params} basePath="/rent" showTabs={false} />
      </div></section>
      <ConversionCta />
    </main>
    <Footer />
  </>);
}
