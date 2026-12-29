import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MeetAgents from "@/components/MeetAgents";
import ConversionCta from "@/components/ConversionCta";

export const metadata: Metadata = { title: "Meet the agents | Haven Realty", description: "The Haven Realty agents who take you on inspection in Warri, Effurun and Asaba." };

export default function AgentsPage() {
  return (<>
    <Header solid />
    <main className="bg-white pt-32">
      <section className="px-6 pt-12 lg:px-10"><div className="mx-auto max-w-7xl">
        <h1 className="max-w-2xl text-4xl font-extrabold text-navy sm:text-6xl">The people who will show you the home.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy/65">Book an inspection and one of our agents meets you there, documents ready.</p>
      </div></section>
      <MeetAgents />
      <ConversionCta />
    </main>
    <Footer />
  </>);
}
