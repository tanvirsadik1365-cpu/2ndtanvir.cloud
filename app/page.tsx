import AboutSection from "@/components/AboutSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://tanvir.cloud/#business",
    name: "Tanvir.cloud",
    url: "https://tanvir.cloud",
    email: "infotanvir.uk@gmail.com",
    telephone: "+8801763982903",
    sameAs: ["https://www.linkedin.com/in/mr-tanvir10/"],
    description:
      "Websites, web applications, backend systems, technical SEO, analytics and conversion tracking for growing businesses.",
    founder: { "@type": "Person", name: "Tanvir" },
    areaServed: "Worldwide",
    serviceType: [
      "Website design and development",
      "Web application development",
      "Backend and API development",
      "Technical SEO",
      "Analytics and conversion tracking",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content">
        <Hero />
        <ProblemSection />
        <ServicesSection />
        <WorkSection />
        <TrackingSection />
        <TechStackSection />
        <ProcessSection />
        <MonthlyGrowthSection />
        <AboutSection />
        <FaqSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
