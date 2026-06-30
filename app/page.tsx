import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { Stats } from "@/components/sections/Stats";
import { Process } from "@/components/sections/Process";
import { CareClubTeaser } from "@/components/sections/CareClubTeaser";
import { Testimonials } from "@/components/sections/Testimonials";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { Faqs } from "@/components/sections/Faqs";
import { CtaSection } from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesBento />
      <div className="py-4">
        <Stats />
      </div>
      <Process />
      <CareClubTeaser />
      <Testimonials />
      <ServiceAreas />
      <Faqs />
      <CtaSection />
    </>
  );
}
