import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Highlights from '@/components/Highlights';
import HowItWorks from '@/components/HowItWorks';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FAQ from '@/components/FAQ';
import RealiseValue from '@/components/RealiseValue';
import ExperienceIndia from '@/pages/ExperienceIndia';
import Landowners from '@/pages/Landowners';
import Investors from '@/pages/Investors';
import HotelBrands from '@/pages/HotelBrands';
import FinancialPartners from '@/pages/FinancialPartners';
import Team from '@/pages/Team';
import ProjectDetail from '@/pages/ProjectDetail';
import OurStory from '@/pages/OurStory';
import Perspective from '@/pages/Perspective';
import { useReveal } from '@/hooks/useReveal';
import { useScrollProgress } from '@/hooks/useScrollProgress';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function RevealManager() {
  const { pathname } = useLocation();
  useReveal(pathname);
  return null;
}

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Highlights />
      <HowItWorks />
      <Projects />
      <RealiseValue />
      <FAQ />
      <Contact />
    </main>
  );
}

export default function App() {
  const progress = useScrollProgress();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <RevealManager />
      <div className="min-h-screen bg-sand-50">
        {/* Scroll progress indicator */}
        <div className="fixed left-0 right-0 top-0 z-[60] h-0.5 bg-transparent">
          <div
            className="scroll-progress h-full bg-gradient-to-r from-forest-500 via-forest-600 to-forest-800"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience-india" element={<main><ExperienceIndia /></main>} />
          <Route path="/partner-with-us/landowners" element={<main><Landowners /></main>} />
          <Route path="/partner-with-us/investors" element={<main><Investors /></main>} />
          <Route path="/partner-with-us/hotel-brands" element={<main><HotelBrands /></main>} />
          <Route path="/partner-with-us/financial-strategic-partners" element={<main><FinancialPartners /></main>} />
          <Route path="/team" element={<main><Team /></main>} />
          <Route path="/our-story" element={<main><OurStory /></main>} />
          <Route path="/perspective" element={<main><Perspective /></main>} />
          <Route path="/projects/:slug" element={<main><ProjectDetail /></main>} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
