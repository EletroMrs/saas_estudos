import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Benefits } from "@/components/landing/Benefits";
import { Footer } from "@/components/landing/Footer";

import { PageTransition } from "@/components/ui/page-transition";

export default function LandingPage() {
  return (
    <PageTransition>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Benefits />
      </main>
      <Footer />
    </PageTransition>
  );
}
