import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MissionSection } from "./components/MissionSection";
import { ProcessSection } from "./components/ProcessSection";
import { EmotionalSection } from "./components/EmotionalSection";
import { PetListing } from "./components/PetListing";
import { SuccessStories } from "./components/SuccessStories";
import { ContactSection } from "./components/ContactSection";
import { CtaSection } from "./components/CtaSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <MissionSection />
      <ProcessSection />
      <EmotionalSection />
      <PetListing />
      <SuccessStories />
      <ContactSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
