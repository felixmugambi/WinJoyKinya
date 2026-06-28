import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import AcademicAchievement from "./components/sections/AcademicAchievement";
import Projects from "./components/sections/Projects";
import SkillsDashboard from "./components/sections/SkillsDashboard";
import Extracurricular from "./components/sections/Extracurricular";
import DigitalGallery from "./components/sections/DigitalGallery";
import LearningJourney from "./components/sections/LearningJourney";
import CommunityImpact from "./components/sections/CommunityImpact";
import FutureGoals from "./components/sections/FutureGoals";
import Testimonials from "./components/sections/Testimonials";
import Contact from "./components/sections/Contact";
import JourneyTimeline from "./components/sections/JourneyTimeline";

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary-500 focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <SkillsDashboard />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
