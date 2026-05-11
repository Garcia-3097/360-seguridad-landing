import Navbar from "@/app/sections/Navbar";
import Hero from "@/app/sections/Hero";
import Services from "@/app/sections/Services";
import Trust from "@/app/sections/Trust";
import LeadCapture from "@/app/sections/LeadCapture";
import Footer from "@/app/sections/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#25275c] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Trust />
      <LeadCapture />
      <Footer />
    </main>
  );
}