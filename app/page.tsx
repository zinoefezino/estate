export const dynamic = "force-dynamic";

import AgentConsultation from "@/components/AgentConsultation";
import ConversionCta from "@/components/ConversionCta";
import Faq from "@/components/Faq";
import FeaturedListings from "@/components/FeaturedListing";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MeetAgents from "@/components/MeetAgents";
import Areas, { Testimonials } from "@/components/Testimonial";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="pt-60 sm:pt-28">
          <FeaturedListings />
        </div>
        <WhyChooseUs />
        <Areas />
        <Testimonials />
        <MeetAgents />
        <AgentConsultation />
        <Faq />
        <ConversionCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
