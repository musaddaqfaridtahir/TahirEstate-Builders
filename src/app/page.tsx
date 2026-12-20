import Hero from "@/components/Hero";
import PlotsAndPricing from "@/components/PlotsAndPricing";
import InstallmentCalculator from "@/components/InstallmentCalculator";
import MasterPlanSection from "@/components/MasterPlanSection";
import DevelopmentVideos from "@/components/DevelopmentVideos";
import LocationAndProcess from "@/components/LocationAndProcess";
import AboutConsultant from "@/components/AboutConsultant";
import ConstructionServices from "@/components/ConstructionServices";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="min-h-screen bg-ivory-50 text-navy-900 font-sans relative">
      <Hero />
      <PlotsAndPricing />
      <InstallmentCalculator />
      <MasterPlanSection />
      <DevelopmentVideos />
      <LocationAndProcess />
      <AboutConsultant />
      <ConstructionServices />
      <FAQSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
