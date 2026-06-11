import { useEffect, useState } from "react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import Booking from "@/components/site/Booking";
import About from "@/components/site/About";
import Testimonials from "@/components/site/Testimonials";
import Footer from "@/components/site/Footer";
import WhatsappFloat from "@/components/site/WhatsappFloat";
import Loader from "@/components/site/Loader";
import scissorsComb from "@/assets/scissors-comb.png";

const Index = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Malangute Curtheir — Barbearia moderna em Moçambique";
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-20 opacity-[0.04] bg-repeat"
        style={{ backgroundImage: `url(${scissorsComb})`, backgroundSize: "260px" }}
      />
      <Header />
      <main>
        <Hero />
        <Services />
        <Booking />
        <About />
        <Testimonials />
      </main>
      <Footer />
      <WhatsappFloat />
    </div>
  );
};

export default Index;
