
import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronDown, Play, X, Zap, Gauge } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const videoBtnRef = useRef(null);
  const modalRef = useRef(null);
  const statsRef = useRef(null);

  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // --- Animations ---
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Ken Burns Background Effect
      gsap.to(".hero-bg", {
        scale: 1.15,
        duration: 20,
        ease: "none",
        repeat: -1,
        yoyo: true
      });

      // 2. Main Entrance Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-line", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        delay: 0.2,
        skewY: 2
      })
      .from(videoBtnRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      }, "-=0.5")
      .from(statsRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
      }, "-=0.8");

    }, heroRef);

    return () => ctx.revert();
  }, []);

  // --- Video Modal Animation ---
  useEffect(() => {
    if (isVideoOpen && modalRef.current) {
      gsap.fromTo(modalRef.current,
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "expo.out" }
      );
    }
  }, [isVideoOpen]);

  const scrollToModels = () => {
    const element = document.getElementById('collection');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-[#050505] font-['Montserrat',sans-serif] text-white">

        {/* --- 1. Background Layers --- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Image */}
          <div
            className="hero-bg absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1607853202273-797f1c22a38e?q=80&w=2664&auto=format&fit=crop')` }}
          ></div>
          
          {/* Gradient Overlays for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-black/10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/40"></div>
          
          {/* Cinematic Grain Texture */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        </div>

        {/* --- 2. Main Content Grid --- */}
        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            
            {/* Left Column: Text */}
            <div ref={textRef} className="lg:col-span-8 flex flex-col justify-center">
              
              {/* M Badge */}
              <div className="hero-line flex items-center gap-3 mb-6 overflow-hidden">
                <div className="flex h-3 md:h-4 w-1 bg-white/10"> {/* M Stripes */}
                    <div className="w-1 md:w-1.5 h-full bg-[#5E8BBC]"></div> {/* Light Blue */}
                    <div className="w-1 md:w-1.5 h-full bg-[#203460]"></div> {/* Dark Blue */}
                    <div className="w-1 md:w-1.5 h-full bg-[#D92323]"></div> {/* Red */}
                </div>
                <span className="text-white/80 text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase">
                  The Competition Series
                </span>
              </div>

              {/* Headlines */}
              <div className="hero-line overflow-hidden">
                <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[8rem] font-['Playfair_Display',serif] font-medium leading-[0.9] tracking-tighter text-white">
                  Sheer
                </h1>
              </div>
              <div className="hero-line overflow-hidden mb-8">
                <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[8rem] font-['Playfair_Display',serif] font-medium leading-[0.9] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-600">
                  <span className="italic font-light mr-4">Driving</span> Pleasure
                </h1>
              </div>

              {/* Subtext */}
              <p className="hero-line text-gray-400 text-sm md:text-lg font-light leading-relaxed max-w-xl mb-10 border-l border-white/10 pl-6">
                Engineered for those who refuse to compromise. Experience the perfect synthesis of high-performance racing technology and luxury.
              </p>

              {/* Buttons */}
              <div className="hero-line flex flex-wrap gap-6 items-center">
                <button
                  onClick={scrollToModels}
                  className="group relative px-8 py-4 bg-white text-black font-bold uppercase text-xs tracking-[0.2em] overflow-hidden hover:text-white transition-colors duration-300"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Discover Collection <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-[#D92323] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out"></div>
                </button>

                <div className="flex items-center gap-4">
                  <span className="w-12 h-[1px] bg-white/20 hidden sm:block"></span>
                  <button
                    ref={videoBtnRef}
                    onClick={() => setIsVideoOpen(true)}
                    className="group flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white hover:text-[#D92323] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#D92323] group-hover:scale-110 transition-all duration-300">
                        <Play size={12} fill="currentColor" />
                    </div>
                    Watch Film
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Floating Stats (Desktop) or Bottom (Mobile) */}
            <div className="lg:col-span-4 lg:flex lg:justify-end">
                 <div ref={statsRef} className="w-full lg:w-80 bg-white/5 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-none md:rounded-lg">
                    <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                        <span className="text-[10px] uppercase tracking-widest text-gray-400">Specifications</span>
                        <div className="flex gap-1">
                            <div className="w-1 h-1 bg-[#5E8BBC] rounded-full"></div>
                            <div className="w-1 h-1 bg-[#203460] rounded-full"></div>
                            <div className="w-1 h-1 bg-[#D92323] rounded-full"></div>
                        </div>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="flex items-end justify-between group">
                            <div>
                                <span className="block text-3xl font-['Playfair_Display',serif] text-white">503</span>
                                <span className="text-[10px] uppercase tracking-wider text-gray-500 group-hover:text-white transition-colors">Horsepower</span>
                            </div>
                            <Zap className="text-gray-600 group-hover:text-[#D92323] transition-colors" size={20} strokeWidth={1} />
                        </div>
                        
                        <div className="flex items-end justify-between group">
                            <div>
                                <span className="block text-3xl font-['Playfair_Display',serif] text-white">3.4s</span>
                                <span className="text-[10px] uppercase tracking-wider text-gray-500 group-hover:text-white transition-colors">0-60 MPH</span>
                            </div>
                            <Gauge className="text-gray-600 group-hover:text-[#5E8BBC] transition-colors" size={20} strokeWidth={1} />
                        </div>
                    </div>
                 </div>
            </div>

          </div>
        </div>

        {/* --- 3. Scroll Indicator --- */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50 z-20 pointer-events-none">
            <span className="text-[8px] uppercase tracking-widest">Scroll</span>
            <ChevronDown size={20} />
        </div>

        {/* --- 4. Video Modal --- */}
        {isVideoOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-12">
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-6 right-6 text-white/50 hover:text-white hover:rotate-90 transition-all duration-300 z-50"
            >
              <X size={40} strokeWidth={1} />
            </button>

            <div ref={modalRef} className="w-full max-w-7xl aspect-video rounded-sm overflow-hidden shadow-2xl shadow-[#D92323]/10 border border-white/10 bg-black relative">
               {/* M Stripe Accent on Modal */}
               <div className="absolute top-0 left-0 w-1 h-full flex flex-col z-10">
                    <div className="h-1/3 w-full bg-[#5E8BBC]"></div>
                    <div className="h-1/3 w-full bg-[#203460]"></div>
                    <div className="h-1/3 w-full bg-[#D92323]"></div>
               </div>

              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/vH7V_uWq-N4?autoplay=1&mute=0&controls=1&modestbranding=1&rel=0"
                title="BMW M Commercial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="relative z-0"
              ></iframe>
            </div>
          </div>
        )}

      </section>
    </>
  );
};

export default Hero;