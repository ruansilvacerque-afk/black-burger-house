import { Header } from "../components/layout/Header";
import { Hero } from "../components/sections/Hero";
import { Menu } from "../components/sections/Menu";
import { About } from "../components/sections/AboutPremium";
import { Testimonials } from "../components/sections/Testimonials";
import { Contact } from "../components/sections/Contact";
import { Footer } from "../components/layout/Footer";
import { FloatingWhatsApp } from "../components/ui/FloatingWhatsApp";
export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Menu />
      <About/>
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      
    </>
  );
}