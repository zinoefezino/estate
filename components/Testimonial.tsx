import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/site";
const AREAS = [
  ["GRA, Warri","Duplexes and family homes in quiet streets.",IMAGES.duplex,"/listings?location=GRA"],
  ["Effurun","Flats and apartments close to work and schools.",IMAGES.apartment,"/listings?location=Effurun"],
  ["Asaba","Bungalows and duplexes with room to grow.",IMAGES.bungalow,"/listings?location=Asaba"],
] as const;
const STORIES = [
  ["We saw the duplex on Saturday, checked the documents, and moved in the next month. No stories, everything was clear from the first inspection.","Mrs Efe O.","Bought in GRA, Warri"],
  ["Renting from Effurun was easy. The price on the website was the price we paid, and inspection was booked on WhatsApp the same day.","Mr Tega A.","Rented in Effurun"],
  ["As a first time buyer in Asaba, I needed someone patient. They explained the survey and deed before I paid anything.","Miss Adaeze N.","Bought in Asaba"],
] as const;
export function Testimonials() {
  return <section id="testimonials" className="scroll-mt-28 bg-cream px-6 py-24 lg:px-10"><div className="mx-auto max-w-7xl">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <h2 className="max-w-xl text-4xl font-extrabold text-navy sm:text-5xl">People found homes without the usual stories.</h2>
      <span className="rounded-full bg-stone px-4 py-1.5 text-sm font-semibold text-navy">Sample stories</span>
    </div>
    <div className="mt-12 grid gap-6 lg:grid-cols-3">{STORIES.map(([quote,name,detail],i)=>(
      <figure key={name} className={`rounded-3xl p-8 ${i===1?"bg-navy text-white lg:-mt-6 lg:mb-[-1.5rem]":"bg-white text-ink"}`}>
        <div className="text-lg tracking-[0.3em] text-copper" aria-label="Five stars">★★★★★</div>
        <blockquote className={`mt-5 text-lg leading-relaxed ${i===1?"text-white/90":"text-ink/75"}`}>“{quote}”</blockquote>
        <figcaption className="mt-7"><span className="block font-extrabold">{name}</span><span className={i===1?"text-white/65":"text-ink/55"}>{detail}</span></figcaption>
      </figure>))}</div>
    <p className="mt-10 text-sm text-ink/50">Sample testimonials for this concept website. Your real client stories would go here.</p>
  </div></section>;
}
export default function Areas() {
  return <section className="bg-stone px-6 py-24 lg:px-10"><div className="mx-auto max-w-7xl">
    <h2 className="text-4xl font-extrabold text-navy sm:text-5xl">Start with your area.</h2>
    <div className="mt-12 grid gap-6 lg:grid-cols-3">{AREAS.map(([name,desc,src,href],i)=>(
      <Link key={name} href={href} className={`group relative overflow-hidden rounded-3xl ${i===1?"lg:mt-12":""}`}>
        <div className="relative h-96"><Image src={src} alt={`${name} homes`} fill className="object-cover transition-transform duration-500 group-hover:scale-105"/>
        <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent"/></div>
        <div className="absolute bottom-0 p-7 text-white"><h3 className="text-3xl font-extrabold">{name}</h3><p className="mt-2 text-white/80">{desc}</p></div>
      </Link>))}</div>
  </div></section>;
}
