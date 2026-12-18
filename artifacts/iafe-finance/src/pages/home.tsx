import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BankLogos from "@/components/BankLogos";
import HowItWorksSection from "@/components/HowItWorksSection";
import FehSection from "@/components/FehSection";
import PanelSection from "@/components/PanelSection";
import FeaturesSection from "@/components/FeaturesSection";
import SecuritySection from "@/components/SecuritySection";
import PlansSection from "@/components/PlansSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  // Âncoras internas: rola até a seção por script (funciona também em quadros isolados)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^=\"#\"]") as HTMLAnchorElement | null;
      const id = a?.getAttribute("href")?.slice(1);
      if (!a || !id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      <Navbar />
      <main>
        <HeroSection />
        <BankLogos />
        <HowItWorksSection />
        <FehSection />
        <PanelSection />
        <FeaturesSection />
        <SecuritySection />
        <PlansSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
