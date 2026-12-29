import Link from "next/link";
const STEPS = [["01","Pick a home","Filter by area, type and budget. Prices are in naira, rent per year."],["02","Book inspection","Message on WhatsApp with the home and a day that works for you."],["03","Check documents","See the survey, deed and title details before any payment."]];
export default function AgentConsultation() {
  return <section className="bg-white px-6 py-24 lg:px-10"><div className="mx-auto max-w-7xl">
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div><h2 className="text-4xl font-extrabold text-navy sm:text-5xl">From search to inspection, in three steps.</h2>
      <Link href="/listings" className="mt-8 inline-flex rounded-full bg-navy px-6 py-3.5 font-bold text-white hover:bg-copper">Browse homes</Link></div>
      <div className="divide-y divide-navy/10 border-y border-navy/10">{STEPS.map(([n,t,d])=>(
        <div key={n} className="grid gap-3 py-7 sm:grid-cols-[80px_1fr_1.4fr] sm:items-baseline">
          <span className="text-4xl font-extrabold text-copper">{n}</span><h3 className="text-xl font-bold text-navy">{t}</h3><p className="leading-relaxed text-navy/65">{d}</p></div>))}</div>
    </div></div></section>;
}
