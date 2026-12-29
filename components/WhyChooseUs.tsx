import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ShieldCheckIcon, Calendar03Icon, File01Icon, Location01Icon } from "@hugeicons/core-free-icons";
import { IMAGES } from "@/lib/site";
const FEATURES = [
  [ShieldCheckIcon,"Checked before listing","Photos, price and location are confirmed before a home is shown as verified."],
  [Calendar03Icon,"Inspection first","See the home, the street and the water and light situation before you commit."],
  [File01Icon,"Documents in the open","Ask for survey, deed and title details during inspection. No stories after payment."],
  [Location01Icon,"Local areas only","GRA Warri, Effurun and Asaba. Areas we can actually take you to."],
] as const;
export default function WhyChooseUs() {
  return <section id="about" className="bg-navy px-6 py-24 lg:px-10"><div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
    <div className="relative h-105 overflow-hidden rounded-3xl lg:h-130"><Image src={IMAGES.interior} alt="Premium living room interior" fill className="object-cover"/></div>
    <div><h2 className="max-w-md text-4xl font-extrabold text-white sm:text-5xl">Buy or rent without the usual stories.</h2>
    <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">Clear prices, real inspection, documents checked before money moves.</p>
    <div className="mt-10 grid gap-8 sm:grid-cols-2">{FEATURES.map(([icon,title,desc])=>(
      <div key={title}><span className="flex h-11 w-11 items-center justify-center rounded-full bg-copper text-white"><HugeiconsIcon icon={icon} size={22}/></span>
      <h3 className="mt-4 font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-white/70">{desc}</p></div>))}</div></div>
  </div></section>;
}
