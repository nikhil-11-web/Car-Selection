import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, Play, X, Zap, Wind } from 'lucide-react';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const M_MODELS = [
  {
    id: 1,
    name: "M4 Competition",
    type: "Coupe",
    hp: "503",
    accel: "3.4s",
    price: "$78,600",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "M3 Sedan",
    type: "Sedan",
    hp: "473",
    accel: "3.9s",
    price: "$76,000",
    image: "https://images.unsplash.com/photo-1603386329425-e828304a2667?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "M5 CS",
    type: "Performance",
    hp: "627",
    accel: "2.9s",
    price: "$142,000",
    image: "https://images.unsplash.com/photo-1623091411315-04b28e854c8b?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "M8 Gran Coupe",
    type: "Luxury",
    hp: "617",
    accel: "3.0s",
    price: "$134,100",
    image: "https://images.unsplash.com/photo-1556189250-72ba954e62a3?q=80&w=2668&auto=format&fit=crop"
  }
];

const HeroAndCollection = () => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const videoBtnRef = useRef(null);
  const modalRef = useRef(null);
  
  // State for Video Modal
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // 1. Initial Load & Scroll Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // --- HERO ANIMATIONS ---
      // Background Zoom
      gsap.to(".hero-bg", {
        scale: 1.15,
        duration: 15,
        ease: "none",
        repeat: -1,
        yoyo: true
      });

      // Text Reveal
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-text-line", { y: 80, opacity: 0, duration: 1.2, stagger: 0.15, delay: 0.2 })
        .from(videoBtnRef.current, { scale: 0.8, opacity: 0, duration: 1, ease: "elastic.out(1, 0.5)" }, "-=0.8")
        .from(".stat-item", { x: 50, opacity: 0, duration: 1, stagger: 0.2 }, "-=1");


      // --- COLLECTION SCROLL ANIMATIONS ---
      // Header Fade In
      gsap.from(".collection-header", {
        scrollTrigger: {
          trigger: "#collection",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Cards Stagger
      gsap.from(".model-card", {
        scrollTrigger: {
          trigger: "#collection-grid",
          start: "top 85%",
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 2. Video Modal Animation
  useEffect(() => {
    if (isVideoOpen && modalRef.current) {
      gsap.fromTo(modalRef.current, 
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }
      );
    }
  }, [isVideoOpen]);

  const scrollToModels = () => {
    const element = document.getElementById('collection');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="bg-[#050505]">
      {/* Font Imports */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,700&display=swap');
      `}</style>

      {/* ================= HERO SECTION ================= */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden font-['Montserrat',sans-serif]">
        
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="hero-bg absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1555215695-3004980adade?q=80&w=2670&auto=format&fit=crop')` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#050505]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
          <div className="max-w-4xl pt-10 md:pt-0">
            <div className="hero-text-line flex items-center gap-3 mb-4 md:mb-6">
               <div className="w-8 md:w-12 h-[2px] bg-[#D92323]"></div>
               <span className="text-[#D92323] text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">The M Collection</span>
            </div>
            <h1 className="hero-text-line text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-['Playfair_Display',serif] text-white font-bold leading-[1.1] mb-6 md:mb-8">
              Defy <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 italic pr-4">Convention.</span>
            </h1>
            <p className="hero-text-line text-gray-300 text-sm md:text-base leading-relaxed max-w-lg mb-8 md:mb-10 border-l border-white/20 pl-6">
              Experience the pinnacle of German engineering. Where luxury meets raw, unadulterated power.
            </p>
            <div className="hero-text-line flex flex-col sm:flex-row gap-5 items-start sm:items-center">
               <button 
                 onClick={scrollToModels}
                 className="group relative px-8 py-4 bg-white text-black font-bold uppercase text-xs tracking-widest overflow-hidden hover:text-white transition-colors w-full sm:w-auto"
               >
                  <div className="absolute inset-0 w-full h-full bg-[#D92323] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out -z-10"></div>
                  <span className="flex items-center justify-center gap-2">Explore Models <ArrowRight size={16} /></span>
               </button>
               <button 
                 ref={videoBtnRef}
                 onClick={() => setIsVideoOpen(true)}
                 className="flex items-center gap-4 group cursor-pointer sm:ml-4"
               >
                  <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300 backdrop-blur-sm">
                     <Play size={16} className="ml-1 fill-current" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-white group-hover:text-[#D92323] transition-colors">Watch Film</span>
               </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button onClick={scrollToModels} className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce cursor-pointer z-20">
           <ChevronDown size={32} strokeWidth={1} />
        </button>

        {/* Hero Stats */}
        <div className="absolute right-6 bottom-24 md:right-12 md:bottom-12 z-20 flex flex-col gap-6 items-end">
           <div className="stat-item text-right group cursor-default">
              <span className="block text-2xl md:text-3xl font-bold text-white font-['Playfair_Display',serif] group-hover:text-[#D92323] transition-colors">503</span>
              <span className="text-[10px] text-gray-400 group-hover:text-white uppercase tracking-widest font-bold">Horsepower</span>
           </div>
           <div className="stat-item w-8 md:w-16 h-[1px] bg-white/20"></div>
           <div className="stat-item text-right group cursor-default">
              <span className="block text-2xl md:text-3xl font-bold text-white font-['Playfair_Display',serif] group-hover:text-[#D92323] transition-colors">3.8s</span>
              <span className="text-[10px] text-gray-400 group-hover:text-white uppercase tracking-widest font-bold">0-60 MPH</span>
           </div>
        </div>
      </section>


      {/* ================= COLLECTION SECTION ================= */}
      <section id="collection" className="min-h-screen py-24 bg-[#0a0a0a] relative font-['Montserrat',sans-serif]">
        
        {/* Section Header */}
        <div className="container mx-auto px-6 mb-16">
           <div className="collection-header flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-8">
              <div>
                 <span className="text-[#D92323] text-xs font-bold tracking-[0.3em] uppercase mb-2 block">Our Lineup</span>
                 <h2 className="text-4xl md:text-5xl font-['Playfair_Display',serif] text-white font-bold">The Collection</h2>
              </div>
              <p className="text-gray-400 max-w-sm text-sm text-right md:text-left">
                Engineered for the track, designed for the road. Choose your machine.
              </p>
           </div>
        </div>

        {/* Cards Grid */}
        <div id="collection-grid" className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
           
           {M_MODELS.map((model) => (
              <div key={model.id} className="model-card group relative h-[500px] w-full overflow-hidden cursor-pointer">
                 
                 {/* Background Image */}
                 <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{ backgroundImage: `url('${model.image}')` }}
                 ></div>
                 
                 {/* Dark Overlay Gradient */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-75"></div>

                 {/* Content */}
                 <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    
                    {/* Badge */}
                    <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-md px-3 py-1 border border-white/20">
                       <span className="text-white text-[10px] font-bold tracking-widest uppercase">{model.type}</span>
                    </div>

                    {/* Car Name */}
                    <h3 className="text-3xl font-['Playfair_Display',serif] text-white font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {model.name}
                    </h3>
                    
                    {/* Price */}
                    <p className="text-[#D92323] text-sm font-bold tracking-widest mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                       Starting at {model.price}
                    </p>

                    {/* Specs Divider */}
                    <div className="w-full h-[1px] bg-white/20 mb-6 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 delay-100"></div>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 gap-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-150">
                       <div className="flex items-center gap-3">
                          <Zap size={18} className="text-gray-400" />
                          <div>
                             <span className="block text-white font-bold">{model.hp} HP</span>
                             <span className="text-[10px] text-gray-400 uppercase">Power</span>
                          </div>
                       </div>
                       <div className="flex items-center gap-3">
                          <Wind size={18} className="text-gray-400" />
                          <div>
                             <span className="block text-white font-bold">{model.accel}</span>
                             <span className="text-[10px] text-gray-400 uppercase">0-60 mph</span>
                          </div>
                       </div>
                    </div>

                    {/* CTA Button */}
                    <div className="mt-8 flex items-center gap-2 text-white text-xs font-bold tracking-widest uppercase opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-200">
                       Configure <ArrowRight size={14} className="text-[#D92323]" />
                    </div>

                 </div>
              </div>
           ))}

        </div>
      </section>


      {/* ================= VIDEO MODAL ================= */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-12">
          <button 
            onClick={() => setIsVideoOpen(false)}
            className="absolute top-6 right-6 text-white/70 hover:text-white hover:rotate-90 transition-all duration-300 z-60"
          >
            <X size={40} strokeWidth={1} />
          </button>
          <div ref={modalRef} className="w-full max-w-6xl aspect-video rounded-lg overflow-hidden shadow-2xl shadow-red-900/20 border border-white/10 bg-black">
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/vH7V_uWq-N4?autoplay=1&mute=0&controls=1&modestbranding=1" 
              title="BMW M Commercial" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroAndCollection;