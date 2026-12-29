import Image from "next/image";
import HeroSearchBar from "./HeroSearchBar";
import { IMAGES } from "@/lib/site";
export default function Hero() {
  return (
    <section className="relative flex min-h-[94vh] items-center bg-navy">
      <div className="absolute inset-0 overflow-hidden">
        <Image src={IMAGES.hero} alt="Premium home with pool and palm trees" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-navy/95 via-navy/55 to-navy/35" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-44 pt-40 lg:px-10 lg:pb-48">
        <p className="mb-5 inline-flex rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-stone">Concept listings · Warri, Effurun and Asaba</p>
        <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">Find a home in Warri you can inspect this week.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">Duplexes, flats, bungalows and land in GRA, Effurun and Asaba. Rent from ₦1.5m a year. Homes for sale from ₦35m. Book an inspection on WhatsApp.</p>
      </div>
      <HeroSearchBar />
    </section>
  );
}
