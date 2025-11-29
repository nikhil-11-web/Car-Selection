import React from 'react';

// --- Import all Components ---
import Navbar from './components/Navbar';
import Hero from './components/Hero'; // Make sure you have this file
import ModelShowcase from './components/ModelShowcase';
 // Added this to Home section
import FeaturesGrid from './components/FeaturesGrid';
import AnatomySlider from './components/AnatomySlider';
import EngineSound from './components/EngineSound';
import InteriorSection from './components/InteriorSection';
import BespokeConfigurator from './components/BespokeConfigurator';
import ContactFooter from './components/ContactFooter'; // Make sure you have this file
import VideoGallery from './components/VideoGallery';
import HeroAndCollection from './components/HeroAndCollection';

const App = () => {
  return (
    <div className="bg-[#050505] min-h-screen text-white overflow-x-hidden">
      
      {/* 1. Navigation (Fixed Top) */}
      <Navbar />

      <main>
        
        {/* === SECTION 1: HOME (Visuals) === */}
        {/* ID="home" matches Navbar link */}
        <div id="home">
          <Hero />
          <HeroAndCollection/>
          <ModelShowcase />
          {/* The 3D Underbody View */}
        </div>

        {/* === SECTION 2: MODELS (Details) === */}
        {/* ID="collection" matches Navbar link */}
        <div id="collection" className="relative z-10">
          <FeaturesGrid />
          
          {/* Grouping these with borders for separation */}
          <div className="border-t border-white/5">
             <AnatomySlider />
          </div>

          <div className='border-t border-purple-400/5'>
            <VideoGallery/>
          </div>

          <div className="border-t border-white/5">
             <EngineSound />
          </div>

          <div className="border-t border-white/5">
             <InteriorSection />
          </div>
        </div>

        {/* === SECTION 3: INDIVIDUAL (Configurator) === */}
        {/* ID="individual" matches Navbar link */}
        <div id="individual" className="border-t border-white/5">
          <BespokeConfigurator />
        </div>

        {/* === SECTION 4: CONTACT (Footer) === */}
        {/* ID="contact" matches Navbar link */}
        <div id="contact" className="border-t border-white/5">
          <ContactFooter />
        </div>

      </main>

    </div>
  );
};

export default App;