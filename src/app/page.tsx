import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Capabilities } from "@/components/sections/Capabilities";
import { DeliveryModes } from "@/components/sections/DeliveryModes";
import { Proctoring } from "@/components/sections/Proctoring";
import { Evaluation } from "@/components/sections/Evaluation";
import { Sectors } from "@/components/sections/Sectors";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Newsletter } from "@/components/sections/Newsletter";
import { ContactStrip } from "@/components/sections/ContactStrip";

export default function Home() {
  return (
    <>
      <FloatingWhatsApp />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Capabilities />
        <DeliveryModes />
        <Proctoring />
        <Evaluation />
        <Sectors />
        <Testimonials />
        <BlogPreview />
        <Newsletter />
        <ContactStrip />
      </main>
      <Footer />
    </>
  );
}
