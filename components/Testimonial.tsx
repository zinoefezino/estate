import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/site";
const AREAS = [
  ["GRA, Warri","Duplexes and family homes in quiet streets.",IMAGES.duplex,"/listings?location=GRA"],
  ["Effurun","Flats and apartments close to work and schools.",IMAGES.apartment,"/listings?location=Effurun"],
  ["Asaba","Bungalows and duplexes with room to grow.",IMAGES.bungalow,"/listings?location=Asaba"],
] as const;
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
