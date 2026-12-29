import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ListingsBrowser from "@/components/ListingsBrowser";
import ConversionCta from "@/components/ConversionCta";
import { getListings, type ListingParams } from "@/lib/get-listings";
import { IMAGES } from "@/lib/site";

export const metadata: Metadata = { title: "Homes for sale in Warri, Effurun and Asaba | Haven Realty", description: "Duplexes, bungalows and land for sale in GRA Warri, Effurun and Asaba. See the price, inspect first, check the documents before you pay." };

const STEPS = [
  ["01", "Inspect first", "See the home, the street, water and light before any money moves."],
  ["02", "Check the documents", "C of O or deed, registered survey, title history. Shown during inspection."],
  ["03", "Agree the full cost", "Price plus legal, survey and agency, stated before you commit."],
  ["04", "Pay and collect papers", "Payment through proper channels, then deed and keys handed over."],
] as const;

export default async function BuyPage({ searchParams }: { searchParams: Promise<ListingParams> }) {
  const params = { ...(await searchParams), listing: "sale" };
  const properties = await getListings(params);
  return (<>
    <Header solid />
    <main className="bg-white">
      <section className="px-6 pb-16 pt-44 lg:px-10"><div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold text-navy sm:text-6xl">Buy a home you have actually seen.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy/65">Duplexes, bungalows and land in Warri, Effurun and Asaba, from ₦35m. Prices in naira, documents in the open.</p>
          <p className="mt-6 font-bold text-copper">{properties.length} {properties.length === 1 ? "home" : "homes"} for sale right now</p>
        </div>
        <div className="relative h-80 overflow-hidden rounded-3xl lg:h-115"><Image src={IMAGES.duplex} alt="Modern duplex for sale" fill className="object-cover" /></div>
      </div></section>
      <section className="px-6 pb-24 lg:px-10"><div className="mx-auto max-w-7xl">
        <ListingsBrowser properties={properties} params={params} basePath="/buy" showTabs={false} />
      </div></section>
      <section className="bg-navy px-6 py-24 lg:px-10"><div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-extrabold text-white sm:text-5xl">How buying works here.</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{STEPS.map(([n, t, d]) => (
          <div key={n} className="border-t-2 border-copper pt-6"><p className="text-4xl font-extrabold text-copper">{n}</p>
          <h3 className="mt-4 text-xl font-bold text-white">{t}</h3><p className="mt-2 leading-relaxed text-white/70">{d}</p></div>))}
        </div>
      </div></section>
      <ConversionCta />
    </main>
    <Footer />
  </>);
}
