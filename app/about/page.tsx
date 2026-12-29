import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhyChooseUs from "@/components/WhyChooseUs";
import ConversionCta from "@/components/ConversionCta";
import { IMAGES } from "@/lib/site";

export const metadata: Metadata = { title: "About Haven Realty | Warri, Effurun and Asaba", description: "Haven Realty helps Nigerians buy and rent homes in Warri, Effurun and Asaba with clear prices, real inspections and documents checked before payment." };

const AREAS = [["GRA, Warri", "/listings?location=GRA"], ["Effurun", "/listings?location=Effurun"], ["Asaba", "/listings?location=Asaba"]] as const;

export default function AboutPage() {
  return (<>
    <Header solid />
    <main className="bg-white">
      <section className="px-6 pb-20 pt-44 lg:px-10"><div className="mx-auto max-w-7xl">
        <h1 className="max-w-3xl text-4xl font-extrabold text-navy sm:text-6xl">Real estate without the usual stories.</h1>
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-relaxed text-navy/70">
            <p>Too many people pay for homes they have not seen, land with disputed papers, or rent with fees that appear after agreement. Haven Realty exists to remove that fear.</p>
            <p>Every home here shows its price in naira. You inspect before you commit. Documents are shown during inspection, not after payment. Extra costs are stated before you agree.</p>
            <p>We cover Warri, Effurun and Asaba only, areas we can actually take you to, street by street.</p>
          </div>
          <div className="relative h-90 overflow-hidden rounded-3xl lg:h-115"><Image src={IMAGES.interior} alt="Premium home interior" fill className="object-cover" /></div>
        </div>
      </div></section>
      <WhyChooseUs />
      <section className="px-6 py-24 lg:px-10"><div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-extrabold text-navy sm:text-5xl">Areas we cover.</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">{AREAS.map(([name, href]) => (
          <Link key={name} href={href} className="rounded-3xl border-2 border-navy/10 bg-white p-8 transition-colors hover:border-copper">
            <span className="text-2xl font-extrabold text-navy">{name}</span>
            <span className="mt-3 block font-semibold text-copper">See homes there</span>
          </Link>))}
        </div>
      </div></section>
      <ConversionCta />
    </main>
    <Footer />
  </>);
}
