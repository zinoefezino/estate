"use client";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { PlusSignIcon } from "@hugeicons/core-free-icons";
const FAQS = [
  ["What documents should I check before buying?","Ask for the Certificate of Occupancy or deed of assignment, the registered survey plan, and the title history. We show you what is available during inspection, before any payment."],
  ["How much is caution, legal and agency fee for rent?","It depends on the home and the landlord. The rent per year is on every listing, and we tell you the full caution, legal and agency figures on WhatsApp before inspection, no surprise after."],
  ["Can I inspect before paying anything?","Yes. Book an inspection on WhatsApp, see the home, the street, water and light situation, then decide. Never pay for a home you have not seen or verified."],
  ["How do I know land is not government land or in dispute?","Check the survey coordinates against the government chart, confirm the title at the land registry, and ask about community and family consent. We walk you through each check for land listings."],
  ["I am outside Nigeria. Can I still buy or rent?","Yes. We do video inspections on WhatsApp, send documents for your lawyer to review, and keep you updated at every step until keys or papers are handed over."],
  ["Do prices on the website include everything?","Sale prices and rent per year are shown as listed. Extra costs like legal, survey and agency are stated before you commit, so the final figure is clear from the start."],
] as const;
export default function Faq() {
  const [open,setOpen] = useState(0);
  return <section className="bg-white px-6 py-24 lg:px-10"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
    <div className="lg:sticky lg:top-32 lg:self-start">
      <h2 className="text-4xl font-extrabold text-navy sm:text-5xl">Questions Nigerians ask before paying.</h2>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-navy/65">Documents, fees, inspection and land checks, answered plainly. Anything else, ask on WhatsApp.</p>
    </div>
    <div className="divide-y divide-navy/10 border-y border-navy/10">
      {FAQS.map(([q,a],i)=>(
        <div key={q}>
          <button type="button" onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i} className="flex w-full items-center justify-between gap-6 py-6 text-left">
            <span className="text-lg font-bold text-navy sm:text-xl">{q}</span>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all ${open===i?"rotate-45 bg-copper text-white":"border border-navy/20 text-navy"}`}><HugeiconsIcon icon={PlusSignIcon} size={18}/></span>
          </button>
          {open===i && <p className="max-w-2xl pb-7 leading-relaxed text-navy/70">{a}</p>}
        </div>
      ))}
    </div>
  </div></section>;
}
