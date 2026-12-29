import Image from "next/image";
import Link from "next/link";
import { IMAGES, whatsappLink } from "@/lib/site";
export default function ConversionCta() {
  return <section className="bg-white px-6 pb-24 lg:px-10"><div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-navy">
    <Image src={IMAGES.hero} alt="Premium home with pool" fill className="object-cover"/>
    <div className="absolute inset-0 bg-navy/35" />
    <div className="relative px-5 py-10 sm:px-10 sm:py-14 lg:px-16">
      <div className="max-w-2xl rounded-3xl border border-white/35 bg-white/10 p-7 backdrop-blur-md sm:p-10">
        <h2 className="text-4xl font-extrabold text-white sm:text-5xl">Tell us your area and budget. We will show you homes.</h2>
        <p className="mt-4 text-lg text-white/85">Buying or renting in Warri, Effurun or Asaba, start with a WhatsApp message.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink("Hello Haven Realty, my area is ___ and my budget is ___. Please show me homes.")} target="_blank" rel="noreferrer" className="rounded-full bg-copper px-6 py-3.5 text-center font-bold text-white hover:bg-navy">Chat on WhatsApp</a>
          <Link href="/listings" className="rounded-full border border-navy bg-white px-6 py-3.5 text-center font-bold text-navy hover:bg-navy hover:text-white">Browse listings</Link>
        </div>
      </div>
    </div></div></section>;
}
