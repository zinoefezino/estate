"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { IMAGES } from "@/lib/site";
const AREAS = [
  ["GRA, Warri","Duplexes and family homes in quiet streets.",IMAGES.duplex,"/listings?location=GRA"],
  ["Effurun","Flats and apartments close to work and schools.",IMAGES.apartment,"/listings?location=Effurun"],
  ["Asaba","Bungalows and duplexes with room to grow.",IMAGES.bungalow,"/listings?location=Asaba"],
] as const;
const STORIES = [
  ["We saw the duplex on Saturday, checked the documents, and moved in the next month. No stories, everything was clear from the first inspection.","Mrs Efe O.","Bought in GRA, Warri","https://images.pexels.com/photos/7579207/pexels-photo-7579207.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  ["Renting from Effurun was easy. The price on the website was the price we paid, and inspection was booked on WhatsApp the same day.","Mr Tega A.","Rented in Effurun","https://images.pexels.com/photos/4971239/pexels-photo-4971239.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  ["As a first time buyer in Asaba, I needed someone patient. They explained the survey and deed before I paid anything.","Miss Adaeze N.","Bought in Asaba","https://images.pexels.com/photos/7579205/pexels-photo-7579205.jpeg?auto=compress&cs=tinysrgb&w=1200"],
] as const;
export function Testimonials() {
  const [index,setIndex] = useState(0);
  const [quote,name,detail,src] = STORIES[index];
  const go = (dir:number) => setIndex((index + dir + STORIES.length) % STORIES.length);
  return <section id="testimonials" className="scroll-mt-28 bg-white px-6 py-24 lg:px-10"><div className="mx-auto max-w-7xl">
    <h2 className="max-w-xl text-4xl font-extrabold text-navy sm:text-5xl">People found homes without the usual stories.</h2>
    <div className="mt-12 grid overflow-hidden rounded-[2rem] bg-navy lg:grid-cols-2">
      <div className="relative h-72 sm:h-96 lg:h-auto lg:min-h-[30rem]">
        {STORIES.map((story,i)=>(
          <Image key={story[1]} src={story[3]} alt={story[1]} fill className={`object-cover transition-opacity duration-500 ${i===index?"opacity-100":"opacity-0"}`}/>
        ))}
        <div className="absolute inset-0 bg-linear-to-t from-navy/60 to-transparent lg:bg-linear-to-r"/>
      </div>
      <div className="flex flex-col justify-between p-8 text-white sm:p-12">
        <div key={name}>
          <div className="text-lg tracking-[0.3em] text-copper" aria-label="Five stars">★★★★★</div>
          <blockquote className="mt-6 text-2xl font-medium leading-snug sm:text-[2rem]">“{quote}”</blockquote>
          <p className="mt-8"><span className="block text-lg font-extrabold">{name}</span><span className="text-white/65">{detail}</span></p>
        </div>
        <div className="mt-12 flex items-center justify-between">
          <div className="flex gap-2">
            {STORIES.map((story,i)=>(
              <button key={story[1]} type="button" aria-label={`Show story ${i+1}`} onClick={()=>setIndex(i)} className={`h-2.5 rounded-full transition-all ${i===index?"w-10 bg-copper":"w-2.5 bg-white/35 hover:bg-white/60"}`}/>
            ))}
          </div>
          <div className="flex gap-3">
            <button type="button" aria-label="Previous story" onClick={()=>go(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-navy"><HugeiconsIcon icon={ArrowLeft01Icon} size={20}/></button>
            <button type="button" aria-label="Next story" onClick={()=>go(1)} className="flex h-12 w-12 items-center justify-center rounded-full bg-copper text-white transition-colors hover:bg-white hover:text-navy"><HugeiconsIcon icon={ArrowRight01Icon} size={20}/></button>
          </div>
        </div>
      </div>
    </div>
    <p className="mt-6 text-xs text-navy/50">Sample testimonials shown to demonstrate this website design.</p>
  </div></section>;
}
export default function Areas() {
  return <section className="bg-white px-6 py-24 lg:px-10"><div className="mx-auto max-w-7xl">
    <h2 className="text-4xl font-extrabold text-navy sm:text-5xl">Start with your area.</h2>
    <div className="mt-12 grid gap-6 lg:grid-cols-3">{AREAS.map(([name,desc,src,href],i)=>(
      <Link key={name} href={href} className={`group relative overflow-hidden rounded-3xl ${i===1?"lg:mt-12":""}`}>
        <div className="relative h-96"><Image src={src} alt={`${name} homes`} fill className="object-cover transition-transform duration-500 group-hover:scale-105"/>
        <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent"/></div>
        <div className="absolute bottom-0 p-7 text-white"><h3 className="text-3xl font-extrabold">{name}</h3><p className="mt-2 text-white/80">{desc}</p></div>
      </Link>))}</div>
  </div></section>;
}
