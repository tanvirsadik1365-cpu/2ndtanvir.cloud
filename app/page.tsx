import AboutSection from "@/components/AboutSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import MonthlyGrowthSection from "@/components/MonthlyGrowthSection";
import Navbar from "@/components/Navbar";
import ProblemSection from "@/components/ProblemSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import TechStackSection from "@/components/TechStackSection";
import TrackingSection from "@/components/TrackingSection";
import WorkSection from "@/components/WorkSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <ServicesSection />
        <WorkSection />
        <TrackingSection />
        <TechStackSection />
        <ProcessSection />
        <MonthlyGrowthSection />
        <AboutSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
