import Image from "next/image";
import Link from "next/link";
import { FOOTER_PHOTOS, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="bg-navy px-6 pt-16 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="text-3xl font-extrabold">Haven <span className="text-copper">Realty</span></Link>
            <p className="mt-4 max-w-xs leading-relaxed text-white/70">Homes to buy and rent in Warri, Effurun and Asaba. See the price, book an inspection, ask for the documents.</p>
            <p className="mt-4 text-sm text-white/50">Concept website by Zee Web Studio. Listings shown are sample listings.</p>
          </div>
          <div><h2 className="font-bold text-stone">Explore</h2><ul className="mt-4 space-y-3 text-white/70">
            <li><Link href="/listings?listing=sale">Buy a home</Link></li><li><Link href="/listings?listing=rent">Rent a home</Link></li><li><Link href="/listings">All listings</Link></li></ul></div>
          <div><h2 className="font-bold text-stone">Areas</h2><ul className="mt-4 space-y-3 text-white/70">
            <li><Link href="/listings?location=GRA">GRA, Warri</Link></li><li><Link href="/listings?location=Effurun">Effurun</Link></li><li><Link href="/listings?location=Asaba">Asaba</Link></li></ul></div>
          <div id="contact"><h2 className="font-bold text-stone">Book an inspection</h2>
            <p className="mt-4 text-white/70">Message us the home you like and a day that works for you.</p>
            <a href={whatsappLink("Hello Haven Realty, I want to book an inspection.")} target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full bg-copper px-5 py-3 font-bold text-white hover:bg-white hover:text-navy">WhatsApp {WHATSAPP_DISPLAY}</a>
            <p className="mt-5 text-sm text-white/50"><Link href="/agent/login">Agent login</Link></p></div>
        </div>
        <p className="text-center text-[19vw] font-extrabold leading-[0.82] tracking-tight text-stone lg:text-[15rem]">HAVEN</p>
        <div className="mt-4 grid grid-cols-2 gap-3 pb-8 lg:grid-cols-4">
          {FOOTER_PHOTOS.map((src,i)=>(<div key={src} className="relative h-36 overflow-hidden rounded-2xl lg:h-44"><Image src={src} alt={i===2?"Premium home interior":"Premium home exterior"} fill className="object-cover"/></div>))}
        </div>
        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Haven Realty</span><span>Warri · Effurun · Asaba</span>
        </div>
      </div>
    </footer>
  );
}
