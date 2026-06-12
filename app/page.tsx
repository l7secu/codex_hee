import { Consultation } from "@/components/consultation";
import { DetectionDemo } from "@/components/detection-demo";
import { FeatureOverview } from "@/components/feature-overview";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ProofSection } from "@/components/proof-section";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeatureOverview />
        <DetectionDemo />
        <ProofSection />
        <Consultation />
      </main>
      <Footer />
    </>
  );
}
