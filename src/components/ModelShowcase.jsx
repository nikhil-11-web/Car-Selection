import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Plus, Zap, ChevronRight } from 'lucide-react';

const ModelShowcase = () => {
  const sectionRef = useRef(null);
  const carRef = useRef(null);
  const bgTextRef = useRef(null);
  const lightRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Use a known working high-res image URL
  const carImage = "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop";

  useEffect(() => {
    const section = sectionRef.current;

    const handleMouseMove = (e) => {
      // Calculate mouse position (-1 to 1)
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      const ctx = gsap.context(() => {
        
        // 1. The Car: Heavier, slower movement for premium feel
        gsap.to(carRef.current, {
          rotationY: x * 8, 
          rotationX: -y * 5,
          x: -x * 15, 
          y: -y * 15,
          duration: 1.2,
          ease: "power2.out"
        });

        // 2. Background Text: Parallax effect (moves opposite to mouse)
        gsap.to(bgTextRef.current, {
            x: x * 40,
            y: y * 20,
            duration: 1.5,
            ease: "power2.out"
        });

        // 3. Dynamic Light: Follows mouse
        gsap.to(lightRef.current, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.8,
            ease: "power2.out"
        });

      }, section);
    };

    // Only enable on desktop for performance
    if (window.innerWidth > 768) {
        window.addEventListener('mousemove', handleMouseMove);
    }
    
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[90vh] md:min-h-screen w-full bg-[#050505] overflow-hidden flex flex-col justify-center font-['Montserrat',sans-serif] perspective-container pt-20 md:pt-0"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      
      {/* 1. Dynamic Spotlight (Follows Mouse) */}
      <div 
        ref={lightRef}
        className="absolute w-[400px] h-[400px] md:w-[1000px] md:h-[1000px] bg-[#C09F80] rounded-full blur-[150px] md:blur-[250px] opacity-10 pointer-events-none -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 will-change-transform z-0"
      />

      {/* 2. Film Grain & Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-0 mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
      <div className="absolute inset-0 opacity-5 md:opacity-10 pointer-events-none z-0" 
           style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '80px 80px' }}>
      </div>

      {/* 3. Parallax Background Text */}
      <div ref={bgTextRef} className="absolute z-0 text-center pointer-events-none select-none top-1/3 md:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform hidden md:block">
        <h2 className="text-[20vw] font-['Playfair_Display',serif] font-black text-[#0A0A0A] leading-none tracking-tighter uppercase opacity-90 mix-blend-difference filter blur-[2px]">
          M4 CSL
        </h2>
      </div>

      {/* =======================
          MAIN CONTENT CONTAINER
      ======================= */}
      <div className="container mx-auto px-6 md:px-12 h-full flex flex-col md:flex-row items-center relative z-20">

        {/* Left Side: Mobile Header / Desktop Specs */}
        <div className="w-full md:w-1/3 order-1 md:order-1 flex flex-col justify-start md:justify-center pb-8 md:pb-0">
             {/* Mobile Title */}
             <div className="md:hidden mb-6">
                <span className="text-[#C09F80] text-xs font-bold uppercase tracking-[0.3em] flex items-center gap-2 mb-2">
                    <Zap size={14}/> Model Showcase
                </span>
                <h1 className="text-4xl font-['Playfair_Display',serif] text-white font-bold">M4 CSL</h1>
             </div>

             {/* Desktop Spec Card */}
             <div className="hidden md:block bg-[#0A0A0A]/80 backdrop-blur-xl border border-white/5 p-8 max-w-xs transform transition-all duration-500 hover:border-[#C09F80]/50 group">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-[#C09F80] text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-3">
                      <Zap size={14} className="animate-pulse"/> Lightweight
                    </span>
                    <Plus size={16} className="text-[#EAEAEA]/50 group-hover:rotate-90 transition-transform duration-500" />
                </div>
                <p className="text-[#EAEAEA] text-sm leading-relaxed font-light">
                    Carbon fiber hood, roof, and trunk lid remove 240 lbs of weight for maximum agility.
                </p>
            </div>
        </div>

        {/* Center: The Car (3D Canvas) */}
        <div className="w-full md:w-1/3 order-2 md:order-2 flex justify-center items-center py-4 md:py-0">
          <div 
              ref={carRef} 
              className="relative w-full aspect-[16/9] md:aspect-square flex items-center justify-center transform-style-3d will-change-transform cursor-grab active:cursor-grabbing"
          >
              <img 
                src={carImage}
                alt="BMW M4 CSL" 
                className="w-[110%] md:w-[130%] h-auto object-cover md:object-contain transition-transform duration-700 hover:scale-105 mask-image-fade-bottom"
                style={{ filter: 'contrast(1.1) saturate(1.1)' }}
              />
              {/* Gloss Reflection Effect */}
              <div className={`absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none transition-opacity duration-700 ${isHovered ? 'opacity-100' : 'opacity-0'}`} style={{ mixBlendMode: 'overlay' }} />
          </div>
        </div>

        {/* Right Side: Stats & CTA */}
        <div className="w-full md:w-1/3 order-3 md:order-3 flex flex-col justify-end items-start md:items-end h-full pb-12 md:pb-0">
           <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              <div className="h-1 bg-[#C09F80] w-16 md:w-[1px] md:h-24"></div>
              <div className="text-left md:text-right">
                  <h3 className="text-4xl md:text-6xl font-['Playfair_Display',serif] text-white mb-1 font-medium leading-none">
                    543 <span className="text-lg md:text-xl text-[#C09F80] font-sans font-bold">HP</span>
                  </h3>
                  <p className="text-gray-400 text-[10px] md:text-xs uppercase tracking-[0.3em] font-bold mt-2">Twin-Turbo Inline-6</p>
              </div>
              <button className="md:ml-8 mt-4 md:mt-0 w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-[#C09F80] hover:bg-[#C09F80] hover:text-[#0A0A0A] transition-all duration-500 group">
                  <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform"/>
              </button>
           </div>

           {/* Mobile CTA */}
           <button className="md:hidden mt-10 w-full py-4 bg-[#C09F80] text-[#0A0A0A] uppercase text-xs font-bold tracking-[0.2em] flex items-center justify-center gap-2">
              View Specs <ChevronRight size={16} />
           </button>
        </div>

      </div>
    </section>
  );
};

export default ModelShowcase;