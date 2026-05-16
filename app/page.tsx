import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DiySection from "@/components/DiySection";
import InStock from "@/components/InStock";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <DiySection />
      <InStock />
      <Footer />
    </main>
  );
}