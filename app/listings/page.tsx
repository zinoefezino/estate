import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ListingsBrowser from "@/components/ListingsBrowser";
import { getListings, type ListingParams } from "@/lib/get-listings";

export const metadata: Metadata = { title: "All listings in Warri, Effurun and Asaba | Haven Realty", description: "Every home for sale and rent in Warri, Effurun and Asaba, prices in naira. Filter by area, type, beds and budget." };

export default async function ListingsPage({ searchParams }: { searchParams: Promise<ListingParams> }) {
  const params = await searchParams;
  const properties = await getListings(params);
  return (<>
    <Header solid />
    <main className="bg-white pb-20 pt-44"><div className="mx-auto max-w-7xl px-6 lg:px-10">
      <h1 className="text-4xl font-extrabold text-navy sm:text-5xl">All listings</h1>
      <p className="mt-3 text-lg text-navy/65">{properties.length} {properties.length === 1 ? "home" : "homes"} found in Warri, Effurun and Asaba. Prices in naira.</p>
      <ListingsBrowser properties={properties} params={params} basePath="/listings" />
    </div></main>
    <Footer />
  </>);
}
