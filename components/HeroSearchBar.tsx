"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, Location01Icon } from "@hugeicons/core-free-icons";
import { PROPERTY_TYPES } from "@/lib/format";
export default function HeroSearchBar() {
  const router = useRouter();
  const [listing, setListing] = useState("sale");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams({ listing });
    if (location.trim()) p.set("location", location.trim());
    if (type) p.set("type", type);
    if (maxPrice.trim()) p.set("maxPrice", maxPrice.replace(/[^0-9]/g, ""));
    router.push(`/listings?${p.toString()}`);
  }
  const input = "w-full rounded-xl border border-navy/10 bg-white px-4 py-3 text-base text-navy outline-none focus:border-copper";
  return (
    <form onSubmit={onSubmit} className="absolute inset-x-0 bottom-0 z-20 translate-y-[64%] px-6 sm:translate-y-1/2 lg:px-10">
      <div className="mx-auto max-w-5xl rounded-3xl border border-navy/10 bg-white p-4 sm:p-5">
        <div className="mb-4 grid grid-cols-2 gap-2 rounded-full bg-navy/5 p-1 sm:w-64">
          {[["sale","Buy"],["rent","Rent"]].map(([v,l]) => (
            <button key={v} type="button" onClick={() => setListing(v)} className={`rounded-full py-2.5 text-sm font-bold ${listing===v ? "bg-navy text-white" : "text-navy/60"}`}>{l}</button>
          ))}
        </div>
        <div className="grid gap-3 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
          <label className="relative block"><HugeiconsIcon icon={Location01Icon} size={18} className="absolute left-4 top-3.5 text-copper" /><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="GRA, Effurun, Asaba" className={`${input} pl-11`} /></label>
          <select value={type} onChange={e=>setType(e.target.value)} className={input}><option value="">Any type</option>{PROPERTY_TYPES.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</select>
          <input value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} inputMode="numeric" placeholder={listing==="rent" ? "Max ₦ per year" : "Max price ₦"} className={input} />
          <button className="flex items-center justify-center gap-2 rounded-xl bg-copper px-7 py-3 font-bold text-white hover:bg-navy"><HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={2.2}/>Search</button>
        </div>
      </div>
    </form>
  );
}
