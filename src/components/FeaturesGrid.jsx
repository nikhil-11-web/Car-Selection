import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Cpu, Layers, ArrowRight, X, ChevronRight, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- 1. Data Source ---
const featuresData = [
  {
    id: 'interior',
    title: "M Carbon Bucket Seats",
    subtitle: "Interior",
    description: "Track-ready geometry meets long-distance comfort. Illuminated M badges and multi-point harness compatibility.",
    details: "Merino Leather with Alcantara inserts. 10kg lighter than standard seats.",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2670&auto=format&fit=crop",
    className: "md:col-span-2 row-span-2"
  },
  {
    id: 'tech',
    title: "Track Mode UI",
    subtitle: "Technology",
    description: "Switch to M Mode to minimize distractions. The digital cluster focuses purely on RPM, tire pressure, and G-force data.",
    details: "Includes Drift Analyzer and Laptimer integrated into the HUD.",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2670&auto=format&fit=crop",
    className: "md:col-span-2 row-span-1"
  },
  {
    id: 'wheels',
    title: "Orbit Grey Forged",
    subtitle: "Exterior",
    description: "Staggered setup (19\" front / 20\" rear) for optimal grip on corner exit.",
    details: "Style 826M wheels with Michelin Pilot Sport 4S tires.",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop",
    className: "col-span-1 row-span-1"
  },
  {
    id: 'chassis',
    title: "Active M Differential",
    subtitle: "Performance",
    description: "Distributes torque between rear wheels for maximum traction during dynamic driving.",
    details: "0-100% lock variability in milliseconds.",
    image: null, 
    className: "col-span-1 row-span-1"
  }
];

// --- 2. Modal Component (Redesigned) ---
const FeatureModal = ({ feature, onClose }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(modalRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
    );
  }, []);

  if (!feature) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Red tinted backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>

      <div ref={modalRef} className="relative bg-[#0f0f0f] border-t-2 border-[#D92323] w-full max-w-3xl overflow-hidden shadow-[0_0_50px_rgba(217,35,35,0.1)]">
        
        <button 
          onClick={onClose}
          className="absolute top-0 right-0 z-20 p-4 text-gray-500 hover:text-[#D92323] transition-colors"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col md:flex-row h-full">
          {feature.image && (
            <div className="w-full md:w-5/12 h-64 md:h-auto bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-700" 
                 style={{ backgroundImage: `url(${feature.image})` }} />
          )}

          <div className={`p-8 md:p-12 flex flex-col justify-center ${feature.image ? 'md:w-7/12' : 'w-full'}`}>
            <span className="text-[#D92323] text-[10px] font-bold tracking-[0.3em] uppercase mb-3 flex items-center gap-2">
               <span className="w-2 h-2 bg-[#D92323] rounded-full"></span>
               {feature.subtitle}
            </span>
            <h3 className="text-3xl md:text-4xl font-sans font-bold text-white mb-6 uppercase italic tracking-tighter">
              {feature.title}
            </h3>
            <p className="text-gray-400 text-sm leading-7 mb-8 border-l border-white/10 pl-4">
              {feature.description}
            </p>
            
            <div className="bg-[#1a1a1a] p-4 rounded-sm border border-white/5 mb-8">
               <span className="text-white text-xs font-bold block mb-1">SPECIFICATIONS</span>
               <span className="text-gray-500 text-xs font-mono">{feature.details}</span>
            </div>

            <button className="group w-full border border-white/20 hover:border-[#D92323] text-white py-4 uppercase text-xs font-bold tracking-widest transition-all flex items-center justify-center gap-2 hover:bg-[#D92323]">
              Configure Now <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 3. Main Grid Component ---
const FeaturesGrid = () => {
  const containerRef = useRef(null);
  const [activeFeature, setActiveFeature] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bento-card", {
        scrollTrigger: { trigger: containerRef.current, start: "top 85%" },
        y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: "expo.out"
      });
      
      // Image scale effect
      gsap.utils.toArray(".bento-img").forEach((img) => {
        gsap.to(img, {
            scrollTrigger: { trigger: img.parentElement, scrub: true },
            scale: 1.1, ease: "none"
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full bg-[#050505] py-24 md:py-32 px-4 md:px-8 font-['Montserrat',sans-serif] overflow-hidden">
      
      {activeFeature && <FeatureModal feature={activeFeature} onClose={() => setActiveFeature(null)} />}

      {/* Background Ambience (Red Glow) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D92323] rounded-full blur-[200px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row justify-between items-end border-b border-[#222] pb-8">
          <div>
            <span className="text-[#D92323] text-xs font-bold tracking-[0.2em] uppercase mb-2 flex items-center gap-2">
               <Zap size={14} fill="#D92323" /> Performance Parts
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tight italic">
              Engineered <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">Speed.</span>
            </h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[320px] gap-3">
          
          {/* Card 1: Interior (Big) */}
          <div 
            onClick={() => setActiveFeature(featuresData[0])}
            className={`bento-card group relative overflow-hidden bg-[#111] cursor-pointer ${featuresData[0].className}`}
          >
            <div className="absolute inset-0 overflow-hidden">
                <div className="bento-img w-full h-full bg-cover bg-center transition-all duration-700 grayscale group-hover:grayscale-0"
                     style={{ backgroundImage: `url('${featuresData[0].image}')` }}></div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90"></div>
            
            {/* Hover Frame */}
            <div className="absolute inset-0 border border-transparent group-hover:border-[#D92323]/50 transition-colors duration-300 pointer-events-none"></div>

            <div className="absolute bottom-0 left-0 p-8 w-full">
               <div className="bg-[#D92323] w-fit px-2 py-1 mb-3">
                  <span className="text-black text-[10px] uppercase tracking-bold font-extrabold">Interior</span>
               </div>
               <h3 className="text-2xl font-bold text-white uppercase italic mb-1">{featuresData[0].title}</h3>
               <div className="h-[2px] w-0 bg-[#D92323] group-hover:w-12 transition-all duration-300"></div>
            </div>
          </div>

          {/* Card 2: Tech (Medium) */}
          <div 
            onClick={() => setActiveFeature(featuresData[1])}
            className={`bento-card group relative overflow-hidden bg-[#111] cursor-pointer ${featuresData[1].className}`}
          >
             <div className="absolute inset-0 overflow-hidden">
                <div className="bento-img w-full h-full bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500" 
                     style={{ backgroundImage: `url('${featuresData[1].image}')` }}></div>
            </div>
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/30 transition-colors"></div>
            
            <button className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md flex items-center justify-center rounded-full text-white group-hover:bg-[#D92323] transition-colors">
               <ArrowRight size={16} className="-rotate-45 group-hover:rotate-0 transition-transform" />
            </button>

            <div className="absolute bottom-0 left-0 p-8">
               <Cpu className="text-[#D92323] mb-3" size={24} />
               <h3 className="text-xl font-bold text-white uppercase">{featuresData[1].title}</h3>
            </div>
          </div>

          {/* Card 3: Wheel (Small) */}
          <div 
            onClick={() => setActiveFeature(featuresData[2])}
            className={`bento-card group relative overflow-hidden bg-[#111] cursor-pointer ${featuresData[2].className}`}
          >
            <div className="absolute inset-0 overflow-hidden">
                <div className="bento-img w-full h-full bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500" 
                     style={{ backgroundImage: `url('${featuresData[2].image}')` }}></div>
            </div>
            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
            
            {/* Corner Accent */}
            <div className="absolute top-0 right-0 p-4">
                <div className="w-2 h-2 bg-[#D92323] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            
            <div className="absolute bottom-6 left-6">
               <p className="text-white text-lg font-bold">Orbit Grey</p>
               <p className="text-gray-400 text-xs uppercase tracking-wider">Forged Alloy</p>
            </div>
          </div>

          {/* Card 4: Chassis (Text) */}
          <div 
             onClick={() => setActiveFeature(featuresData[3])}
             className={`bento-card group relative bg-[#0a0a0a] border border-[#222] p-8 flex flex-col justify-between hover:border-[#D92323] transition-colors duration-300 cursor-pointer ${featuresData[3].className}`}
          >
             <div>
                <Layers className="text-[#D92323] mb-4" size={24} />
                <h3 className="text-xl text-white mb-2 font-bold uppercase">{featuresData[3].title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{featuresData[3].description}</p>
             </div>
             
             <div className="flex items-center gap-2 text-white text-[10px] uppercase tracking-widest mt-4 font-bold">
                View Specs <div className="w-4 h-[1px] bg-[#D92323] group-hover:w-8 transition-all"></div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;