import Hero from "@/components/Hero";
import PlotsAndPricing from "@/components/PlotsAndPricing";
import InstallmentCalculator from "@/components/InstallmentCalculator";
import AboutConsultant from "@/components/AboutConsultant";
import ConstructionServices from "@/components/ConstructionServices";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-600 selection:text-white relative">
      <Hero />
      <PlotsAndPricing />
      <InstallmentCalculator />
      <AboutConsultant />
      <ConstructionServices />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
