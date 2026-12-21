import { HeroSection } from "@/components/hero-section";
import { ActivitiesMarquee } from "@/components/activities-marquee";
import { ProgramSection } from "@/components/program-section";
import { ActivitiesSection } from "@/components/activities-section";
import { GallerySection } from "@/components/gallery-section";
import { ImpactSection } from "@/components/impact-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { CtaSection } from "@/components/cta-section";

export default function HomePage() {
  return <>
    <HeroSection />
    <ActivitiesMarquee />
    <ProgramSection />
    <ActivitiesSection />
    <GallerySection />
    <ImpactSection />
    <HowItWorksSection />
    <TestimonialsSection />
    <FaqSection />
    <CtaSection />
  </>;
}
