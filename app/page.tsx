import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { BeforeAfter } from "@/components/landing/before-after";
import { Bento } from "@/components/landing/bento";
import { Trust } from "@/components/landing/trust";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { MotionProvider, NoScriptReveal } from "@/components/landing/motion-provider";

export default function Home() {
  return (
    <MotionProvider>
      <NoScriptReveal />
      <Hero />
      <HowItWorks />
      <BeforeAfter />
      <Bento />
      <Trust />
      <Faq />
      <FinalCta />
    </MotionProvider>
  );
}
