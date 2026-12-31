import Image from "next/image";
import Link from "next/link";
import { FOOTER_PHOTOS, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import CurrentYear from "./CurrentYear";
export default function Footer() {
  return (
    <footer className="bg-navy pt-16 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="text-3xl font-extrabold">Haven <span className="text-copper">Realty</span></Link>
            <p className="mt-4 max-w-xs leading-relaxed text-white/70">Homes to buy and rent in Warri, Effurun and Asaba. See the price, book an inspection, ask for the documents.</p>
          </div>
          <div><h2 className="font-bold text-white">Explore</h2><ul className="mt-4 space-y-3 text-white/70">
            <li><Link href="/buy">Buy a home</Link></li><li><Link href="/rent">Rent a home</Link></li><li><Link href="/listings">All listings</Link></li><li><Link href="/agents">Meet the agents</Link></li><li><Link href="/about">About Haven Realty</Link></li><li><Link href="/contact">Contact</Link></li></ul></div>
          <div><h2 className="font-bold text-white">Areas</h2><ul className="mt-4 space-y-3 text-white/70">
            <li><Link href="/listings?location=GRA">GRA, Warri</Link></li><li><Link href="/listings?location=Effurun">Effurun</Link></li><li><Link href="/listings?location=Asaba">Asaba</Link></li></ul></div>
          <div><h2 className="font-bold text-white">Book an inspection</h2>
            <p className="mt-4 text-white/70">Message us the home you like and a day that works for you.</p>
            <p className="mt-4"><a href={whatsappLink("Hello Haven Realty, I want to book an inspection.")} target="_blank" rel="noreferrer" className="font-semibold text-copper">WhatsApp {WHATSAPP_DISPLAY}</a></p>
            <p className="mt-5 text-sm text-white/50"><Link href="/agent/login">Agent login</Link></p></div>
        </div>
        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/50 sm:flex-row sm:justify-between">
          <span>© <CurrentYear /> Haven Realty</span><span>Sample website by <a href="https://www.zeewebstudio.com" target="_blank" rel="noreferrer" className="text-copper">Zee Web Studio</a></span><span>Warri · Effurun · Asaba</span>
        </div>
      </div>
      <div className="relative w-full overflow-hidden">
        <Image src={FOOTER_PHOTOS[0]} alt="" fill className="object-cover"/>
        <div className="absolute inset-0 bg-navy/55"/>
        <p className="relative px-2 pb-2 pt-14 text-center text-[24vw] font-extrabold leading-[0.78] tracking-tight text-white lg:pt-20 lg:text-[21rem]">HAVEN</p>
      </div>
    </footer>
  );
}
