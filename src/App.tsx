import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ScrollStory from "./components/ScrollStory";
import { HowItWorks, Features, Specs, CTASection, Footer } from "./components/sections";

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream text-ink2" style={{ overflowX: "clip" }}>
      {/* ambient page wash */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-mint/[0.06] blur-[120px]" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <ScrollStory />
        <HowItWorks />
        <Features />
        <Specs />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
