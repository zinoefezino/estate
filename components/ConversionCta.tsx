import Image from "next/image";
import Link from "next/link";
import { IMAGES, whatsappLink } from "@/lib/site";
export default function ConversionCta() {
  return <section className="bg-cream px-6 pb-24 lg:px-10"><div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-navy">
    <Image src={IMAGES.hero} alt="Premium home with pool" fill className="object-cover opacity-60"/>
    <div className="absolute inset-0 bg-linear-to-r from-navy/95 via-navy/75 to-navy/35" />
    <div className="relative px-7 py-16 sm:px-12 lg:px-16">
      <h2 className="max-w-2xl text-4xl font-extrabold text-white sm:text-5xl">Tell us your area and budget. We will show you homes.</h2>
      <p className="mt-4 max-w-xl text-lg text-white/80">Buying or renting in Warri, Effurun or Asaba, start with a WhatsApp message.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={whatsappLink("Hello Haven Realty, my area is ___ and my budget is ___. Please show me homes.")} target="_blank" rel="noreferrer" className="rounded-full bg-copper px-6 py-3.5 text-center font-bold text-white">Chat on WhatsApp</a>
        <Link href="/listings" className="rounded-full border border-white/40 px-6 py-3.5 text-center font-bold text-white">Browse listings</Link>
      </div></div></div></section>;
}
