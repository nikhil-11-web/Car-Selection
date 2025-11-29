import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Zap, AlertCircle, Gauge, Power, Volume2, VolumeX } from 'lucide-react';

const EngineSound = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [hasAudioError, setHasAudioError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const containerRef = useRef(null);
  const barsRef = useRef([]);
  const rpmRef = useRef(null);
  const audioRef = useRef(null);

  // --- 1. Audio Initialization ---
  useEffect(() => {
    // Ensure file exists at: /public/sound/m5-engine.mp3
    audioRef.current = new Audio('public/sound/m5-engine.mp3.mp3');
    audioRef.current.loop = true; 
    audioRef.current.volume = 0.6;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
        audioRef.current.muted = !isMuted;
        setIsMuted(!isMuted);
    }
  };

  const toggleEngine = () => {
    if (isRunning) {
      // STOP
      setIsRunning(false);
      gsap.to(audioRef.current, { volume: 0, duration: 1, onComplete: () => audioRef.current.pause() });
      gsap.to(".audio-bar", { scaleY: 0.05, duration: 0.5, ease: "power2.out", overwrite: true });
      gsap.to(rpmRef.current, { textContent: 0, duration: 1.5, roundProps: "textContent", ease: "power4.out" });

    } else {
      // START
      setIsRunning(true);
      setHasAudioError(false);
      
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => { audioRef.current.volume = 0.6; })
        .catch(() => setHasAudioError(true));
      }

      barsRef.current.forEach((bar) => {
        gsap.to(bar, {
            scaleY: () => Math.random() * 0.9 + 0.1, 
            duration: 0.08, repeat: -1, yoyo: true, 
            ease: "rough({ template: none.out, strength: 1, points: 20, taper: 'none', randomize: true, clamp: false})"
        });
      });

      const tl = gsap.timeline();
      tl.to(rpmRef.current, { textContent: 7200, duration: 0.8, roundProps: "textContent", ease: "power2.in" })
        .to(rpmRef.current, { textContent: 950, duration: 1.2, roundProps: "textContent", ease: "elastic.out(1, 0.3)" });
    }
  };

  return (
    <section ref={containerRef} className="relative w-full h-screen min-h-[800px] bg-[#050505] overflow-hidden flex flex-col items-center justify-center font-['Montserrat',sans-serif]">
      
      {/* --- 1. BACKGROUND IMAGE FIX --- */}
      <div className="absolute inset-0 z-0">
          
          {/* The Image (Using <img> tag for reliability) */}
          <img 
            src="https://www.hdwallpapers.in/download/bmw_supercar_concept_art_4k-HD.jpg" 
            alt="BMW M5 Background"
            className={`w-full h-full rounded-full object-cover transition-all duration-[2s] ease-out ${isRunning ? 'scale-20 opacity-70' : 'scale-100 opacity-50'}`}
          />

          {/* Gradient Overlay (Lighter now, so image shows) */}
          {/* Top fade */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] opacity-90"></div>
          
          {/* Darken slightly to make text pop, but keep car visible */}
          <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* --- 2. Floating Interface --- */}
      <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center">
        
        {/* Status Bar */}
        <div className="mb-10 flex items-center gap-4">
           <div className="bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${isRunning ? 'bg-[#D92323] animate-pulse shadow-[0_0_10px_#D92323]' : 'bg-gray-500'}`}></div>
              <span className="text-gray-300 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">
                  {isRunning ? "M5 Competition • Active" : "Ignition Standby"}
              </span>
           </div>

           <button 
             onClick={toggleMute}
             className={`p-2 rounded-full border border-white/10 bg-black/40 text-gray-400 hover:text-white transition-all ${isRunning ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
           >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
           </button>
        </div>

        {/* RPM Dashboard */}
        <div className="relative mb-16 w-full flex justify-center items-end h-40">
            <div className="hidden md:flex items-end gap-1 h-full opacity-60 mr-8">
                {[...Array(6)].map((_, i) => (
                    <div key={`l-${i}`} ref={el => barsRef.current[i] = el} className="audio-bar w-2 bg-gradient-to-t from-[#D92323]/0 to-[#D92323] rounded-sm transition-all h-2"></div>
                ))}
            </div>

            <div className="text-center relative z-20">
                <h1 className="text-[7rem] md:text-[12rem] leading-[0.8] font-['Playfair_Display',serif] font-black text-white tabular-nums tracking-tighter drop-shadow-2xl">
                    <span ref={rpmRef}>0</span>
                </h1>
                <div className="flex justify-center items-center gap-4 mt-4 opacity-90">
                    <span className="text-[#D92323] text-sm md:text-xl font-black tracking-widest uppercase shadow-black drop-shadow-md">RPM</span>
                    <span className="text-gray-400 text-[10px] md:text-sm font-mono border border-gray-600 px-2 rounded bg-black/50">x1000</span>
                </div>
            </div>

             <div className="hidden md:flex items-end gap-1 h-full opacity-60 ml-8 flex-row-reverse">
                {[...Array(6)].map((_, i) => (
                    <div key={`r-${i}`} ref={el => barsRef.current[i+6] = el} className="audio-bar w-2 bg-gradient-to-t from-[#D92323]/0 to-[#D92323] rounded-sm transition-all h-2"></div>
                ))}
            </div>
        </div>

        {/* Start/Stop Button */}
        <button 
          onClick={toggleEngine}
          className="group relative w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center bg-[#111] border border-[#333] hover:border-[#D92323] hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl"
        >
          <div className={`absolute inset-0 rounded-full border-2 border-[#D92323] opacity-0 scale-90 transition-all duration-500 ${isRunning ? 'opacity-100 scale-110 animate-pulse' : ''}`}></div>
          <div className={`absolute inset-0 rounded-full bg-[#D92323] opacity-0 blur-xl transition-opacity duration-500 ${isRunning ? 'opacity-30' : 'group-hover:opacity-10'}`}></div>

          <div className="relative z-10 flex flex-col items-center">
             {isRunning ? (
                <>
                   <Power size={32} className="text-[#D92323] drop-shadow-[0_0_10px_#D92323]" />
                   <span className="text-[#D92323] text-[8px] uppercase tracking-widest mt-1 font-bold">Stop</span>
                </>
             ) : (
                <>
                  <span className="text-white text-[10px] md:text-xs font-bold tracking-widest uppercase mb-1 opacity-50">Engine</span>
                  <span className="text-[#D92323] text-sm md:text-lg font-black tracking-widest uppercase group-hover:text-white transition-colors">Start</span>
                </>
             )}
          </div>
        </button>
        
        {hasAudioError && (
            <div className="mt-6 text-red-500 bg-red-950/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-red-500/20 text-xs flex items-center gap-2">
                <AlertCircle size={14} /> 
                <span>Audio file missing, but engine is running visually.</span>
            </div>
        )}

      </div>

      {/* --- 3. Footer Stats --- */}
      <div className="absolute bottom-0 w-full border-t border-white/5 bg-[#050505]/60 backdrop-blur-xl">
         <div className="container mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-x-0 md:divide-x divide-white/10">
            <div className="text-center group cursor-pointer">
               <div className="flex items-center justify-center gap-2 mb-1 transform group-hover:-translate-y-1 transition-transform">
                   <Gauge size={16} className="text-[#D92323]" />
                   <span className="text-white text-2xl md:text-3xl font-bold font-['Playfair_Display',serif]">617</span>
               </div>
               <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] group-hover:text-[#D92323] transition-colors">Horsepower</p>
            </div>
            <div className="text-center group cursor-pointer">
               <p className="text-white text-2xl md:text-3xl font-bold font-['Playfair_Display',serif] mb-1 transform group-hover:-translate-y-1 transition-transform">2.9s</p>
               <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] group-hover:text-[#D92323] transition-colors">0-60 MPH</p>
            </div>
            <div className="text-center group cursor-pointer">
               <p className="text-white text-2xl md:text-3xl font-bold font-['Playfair_Display',serif] mb-1 transform group-hover:-translate-y-1 transition-transform">V8</p>
               <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] group-hover:text-[#D92323] transition-colors">Twin Turbo</p>
            </div>
            <div className="text-center group cursor-pointer">
               <p className="text-white text-2xl md:text-3xl font-bold font-['Playfair_Display',serif] mb-1 transform group-hover:-translate-y-1 transition-transform">190</p>
               <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] group-hover:text-[#D92323] transition-colors">Top Speed</p>
            </div>
         </div>
      </div>

    </section>
  );
};

export default EngineSound;