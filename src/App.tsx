import { useEffect } from "react";
import { analytics } from "../lib/firebase";
import Header from "../components/Header";
import Hero from "../components/Hero";
import ReadingGuide from "../components/ReadingGuide";
import About from "../components/About";
import Experience from "../components/Experience";
import JogaanStory from "../components/JogaanStory";
import DigitalGuardian from "../components/DigitalGuardian";
import WomenAndMarketAccess from "../components/WomenAndMarketAccess";
import FasholERP from "../components/FasholERP";
import Projects from "../components/Projects";
import HighlightedApps from "../components/HighlightedApps";
import Education from "../components/Education";
import References from "../components/References";
import Contact from "../components/Contact";

export default function App() {
  useEffect(() => {
    // Firebase Analytics is automatically initialized when imported
    // You can add custom analytics events here if needed
    if (analytics) {
      console.log("Firebase Analytics initialized successfully");
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main id="main-content">
      <Hero />
      <ReadingGuide />
      <FasholERP />
      <JogaanStory />
      <WomenAndMarketAccess />
      <DigitalGuardian />
      <Projects />
      <HighlightedApps />
      <About />
      <Experience />
      <Education />
      <References />
      <Contact />
      </main>
    </div>
  );
}
