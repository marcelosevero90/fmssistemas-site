import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Specialties } from "@/components/Specialties";
import { Products } from "@/components/Products";
import { Clients } from "@/components/Clients";
import { About } from "@/components/About";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloating } from "@/components/WhatsAppFloating";

export default function HomePage() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-fms-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo">
        <Hero />
        <Specialties />
        <Products />
        <Clients />
        <About />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppFloating />
    </>
  );
}
