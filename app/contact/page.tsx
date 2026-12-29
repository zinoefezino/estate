import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { IMAGES, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Haven Realty | Book an inspection", description: "Message Haven Realty on WhatsApp to book an inspection in Warri, Effurun or Asaba. Tell us the home, your area and your budget." };

export default function ContactPage() {
  return (<>
    <Header solid />
    <main className="relative overflow-hidden bg-navy px-6 pb-28 pt-48 lg:px-10">
      <Image src={IMAGES.pool} alt="" fill className="object-cover brightness-[0.6]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold text-white sm:text-6xl">Talk to us before you pay anyone.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">Tell us the home you like, or your area and budget. We reply on WhatsApp and book your inspection.</p>
          <p className="mt-8 text-lg font-bold text-white">Warri · Effurun · Asaba</p>
        </div>
        <div className="rounded-3xl border border-white/40 bg-white/15 p-8 backdrop-blur-md sm:p-10">
          <h2 className="text-2xl font-extrabold text-white">Book an inspection</h2>
          <p className="mt-3 leading-relaxed text-white/85">Message us the home you like and a day that works for you. No payment before inspection.</p>
          <a href={whatsappLink("Hello Haven Realty, I want to book an inspection. The home I like is:")} target="_blank" rel="noreferrer" className="mt-7 block rounded-full bg-copper px-6 py-4 text-center font-bold text-white">WhatsApp {WHATSAPP_DISPLAY}</a>
          <a href={whatsappLink("Hello Haven Realty, I am looking for a home. My area and budget are:")} target="_blank" rel="noreferrer" className="mt-3 block rounded-full border-2 border-white bg-transparent px-6 py-4 text-center font-bold text-white">Tell us your area and budget</a>
          <p className="mt-6 text-sm text-white/75">Outside Nigeria? Ask for a video inspection and documents for your lawyer.</p>
        </div>
      </div>
    </main>
    <Footer />
  </>);
}
