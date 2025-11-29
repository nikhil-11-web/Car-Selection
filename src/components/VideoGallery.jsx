import React, { useState, useRef, useEffect } from 'react';
import { Play, Film, Zap, Clock, BarChart2, Volume2, Pause } from 'lucide-react';
import gsap from 'gsap';

// --- 1. AUDIO/IMAGE DATABASE ---
// Replaced YouTube IDs with Image URLs and Audio placeholder URLs
const carCollection = [
   {
      id: 'm4_pennzoil',
      title: 'M4: The Ultimate Joyride',
      category: 'Drift',
      duration: '02:45',
      // High Res Image
      image: 'https://i.ytimg.com/vi/Gl71RlGotFQ/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGDIgXShyMA8=&rs=AOn4CLBZ2K9SMS2-YyGQFMRfPtJ_Vj6ypw',
      // Thumbnail for playlist
      thumbnail: 'https://i.ytimg.com/vi/Gl71RlGotFQ/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGDIgXShyMA8=&rs=AOn4CLBZ2K9SMS2-YyGQFMRfPtJ_Vj6ypw',
      // Placeholder Audio (Replace with real engine .mp3 files)
      audio: 'public/sound/Bmw-m4.mp3'
   },
   {
      id: 'm5_cs_harris',
      title: 'M5 CS: Physics Defied',
      category: 'Review',
      duration: '09:20',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc6xFQoIoejS9Ih28qitECIl0eGsoUakZjpLHaiP5ilr7PxFw4YIxtm1LVfhrBjbjJndk&usqp=CAU',
      thumbnail: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc6xFQoIoejS9Ih28qitECIl0eGsoUakZjpLHaiP5ilr7PxFw4YIxtm1LVfhrBjbjJndk&usqp=CAU',
      audio: 'public/sound/m5-engine.mp3.mp3'
   },
   {
      id: 'm4_csl_nurb',
      title: 'M4 CSL: Nürburgring Record',
      category: 'Track',
      duration: '07:17',
      image: 'https://i.pinimg.com/736x/6c/fa/45/6cfa45b7ca2ddc4c2df74c9e82f39099.jpg',
      thumbnail: 'https://i.pinimg.com/736x/6c/fa/45/6cfa45b7ca2ddc4c2df74c9e82f39099.jpg',
      audio: 'public/sound/Bmw-m4-1.mp3'
   },
   {
      id: 'm8_gumball',
      title: 'M3 Touring: The Unicorn',
      category: 'Street',
      duration: '04:15',
      image: 'https://www.bmw.co.id/content/dam/bmw/common/topics/fascination-bmw/concept-vehicles/concept-m8/bmw-f93-cv-onepager-m-dna-sd.jpg',
      thumbnail: 'https://www.bmw.co.id/content/dam/bmw/common/topics/fascination-bmw/concept-vehicles/concept-m8/bmw-f93-cv-onepager-m-dna-sd.jpg',
      audio: 'public/sound/Bmw-m8.mp3'
   },
   {
      id: 'm2_drift',
      title: 'M4 GT3: Sim vs Real',
      category: 'Racing',
      duration: '02:15',
      image: 'https://visor.ph/wp-content/uploads/2022/06/BMW-thumbnail.jpg',
      thumbnail: 'https://visor.ph/wp-content/uploads/2022/06/BMW-thumbnail.jpg',
      audio: 'public/sound/Bmw-m2.mp3'
   }
];

// --- 2. Visualizer Component ---
const Equalizer = () => (
   <div className="flex gap-[2px] items-end h-3">
      <div className="w-[2px] bg-[#D92323] animate-[bounce_1s_infinite] h-full"></div>
      <div className="w-[2px] bg-[#D92323] animate-[bounce_1.2s_infinite] h-2/3"></div>
      <div className="w-[2px] bg-[#D92323] animate-[bounce_0.8s_infinite] h-full"></div>
   </div>
);

const VideoGallery = () => {
   const [activeCar, setActiveCar] = useState(carCollection[0]);
   const [filter, setFilter] = useState('All');
   const [isPlaying, setIsPlaying] = useState(false);
   const audioRef = useRef(null); // Reference to hold the Audio object
   const containerRef = useRef(null);

   const filteredCars = filter === 'All'
      ? carCollection
      : carCollection.filter(v => v.category === filter);

   // Animation Effect
   useEffect(() => {
      const ctx = gsap.context(() => {
         gsap.fromTo(".main-player-content",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
         );
      }, containerRef);
      return () => ctx.revert();
   }, [activeCar]);

   // Audio Management Effect
   useEffect(() => {
      // Stop previous audio if it exists
      if (audioRef.current) {
         audioRef.current.pause();
         audioRef.current.currentTime = 0;
      }
      
      // Load new audio
      audioRef.current = new Audio(activeCar.audio);
      audioRef.current.onended = () => setIsPlaying(false);
      setIsPlaying(false);

      return () => {
         if (audioRef.current) audioRef.current.pause();
      };
   }, [activeCar]);

   const toggleAudio = () => {
      if (!audioRef.current) return;

      if (isPlaying) {
         audioRef.current.pause();
      } else {
         audioRef.current.play().catch(e => console.log("Audio play failed", e));
      }
      setIsPlaying(!isPlaying);
   };

   return (
      <section ref={containerRef} className="relative w-full bg-[#050505] py-20 md:py-32 px-4 md:px-8 font-['Montserrat',sans-serif] overflow-hidden">

         {/* Background Texture */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#111_0%,#050505_50%)]"></div>

         <div className="max-w-7xl mx-auto relative z-10">

            {/* --- Header --- */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 pb-8 border-b border-white/5 gap-6">
               <div>
                  <span className="text-[#D92323] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
                     <Volume2 size={16} /> M Sound Studio
                  </span>
                  <h2 className="text-4xl md:text-5xl font-['Playfair_Display',serif] font-bold text-white leading-tight">
                     Performance <span className="italic text-gray-600">Unleashed.</span>
                  </h2>
               </div>

               <div className="w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
                  <div className="flex gap-2">
                     {['All', 'Track', 'Street', 'Drift', 'Racing'].map((cat) => (
                        <button
                           key={cat}
                           onClick={() => setFilter(cat)}
                           className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all whitespace-nowrap ${filter === cat ? 'bg-white text-black border-white shadow-lg' : 'bg-transparent text-gray-500 border-white/10 hover:border-white/50 hover:text-white'}`}
                        >
                           {cat}
                        </button>
                     ))}
                  </div>
               </div>
            </div>

            {/* --- Content Grid --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:h-[600px]">

               {/* LEFT: Main Image Player */}
               <div className="lg:col-span-2 flex flex-col h-full relative group">

                  <div
                     className="player-glow absolute -inset-4 bg-cover bg-center blur-3xl opacity-20 -z-10 transition-all duration-1000"
                     style={{ backgroundImage: `url(${activeCar.image})` }}
                  ></div>

                  {/* REPLACED IFRAME WITH IMAGE TAG */}
                  <div 
                     className="main-player-content relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10 z-10 cursor-pointer group"
                     onClick={toggleAudio}
                  >
                     <img 
                        src={activeCar.image} 
                        alt={activeCar.title}
                        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${isPlaying ? 'scale-105' : 'scale-100'}`}
                     />
                     
                     {/* Overlay Play Button */}
                     <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                        <div className={`w-20 h-20 rounded-full border-2 border-white/50 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${isPlaying ? 'bg-[#D92323] border-[#D92323]' : 'bg-black/50 hover:bg-[#D92323] hover:border-[#D92323]'}`}>
                           {isPlaying ? (
                              <Pause size={32} fill="white" className="text-white" />
                           ) : (
                              <Play size={32} fill="white" className="text-white ml-1" />
                           )}
                        </div>
                     </div>
                     
                     {/* Visualizer Overlay */}
                     {isPlaying && (
                        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                            <span className="text-white text-xs font-bold uppercase tracking-widest animate-pulse">Engine Running...</span>
                            <Equalizer />
                        </div>
                     )}
                  </div>

                  {/* Active Info */}
                  <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                     <div>
                        <div className="flex items-center gap-3 mb-2">
                           <span className="bg-[#D92323] text-white text-[9px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest">
                              {activeCar.category}
                           </span>
                           <span className="text-gray-500 text-xs font-mono flex items-center gap-1">
                              <Zap size={12} className="text-yellow-500" /> V8 TWIN TURBO
                           </span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-white leading-tight flex items-center gap-3">
                           {activeCar.title}
                        </h3>
                     </div>
                  </div>
               </div>

               {/* RIGHT: Playlist */}
               <div className="lg:col-span-1 h-full flex flex-col bg-[#0a0a0a] rounded-xl border border-white/5 overflow-hidden">
                  <div className="p-4 border-b border-white/5 bg-[#0a0a0a]/90 backdrop-blur-md sticky top-0 z-20 flex justify-between items-center">
                     <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <BarChart2 size={14} className="text-[#D92323]" /> Garage
                     </h4>
                  </div>

                  <div className="flex-1 overflow-y-auto p-2 custom-scrollbar space-y-2">
                     {filteredCars.map((car) => (
                        <div
                           key={car.id}
                           onClick={() => setActiveCar(car)}
                           className={`group flex gap-3 p-2 rounded-lg border cursor-pointer transition-all duration-300 ${activeCar.id === car.id ? 'bg-white/10 border-[#D92323]' : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/10'}`}
                        >
                           <div className="relative w-28 h-16 shrink-0 rounded-md overflow-hidden bg-gray-900">
                              <img
                                 src={car.thumbnail}
                                 alt={car.title}
                                 className={`w-full h-full object-cover transition-transform duration-500 ${activeCar.id === car.id ? 'scale-110 opacity-50' : 'group-hover:scale-110'}`}
                              />
                              {activeCar.id === car.id && isPlaying && (
                                 <div className="absolute inset-0 flex items-center justify-center">
                                    <Equalizer />
                                 </div>
                              )}
                           </div>

                           <div className="flex flex-col justify-center w-full">
                              <div className="flex justify-between items-start">
                                 <span className={`text-[9px] font-bold uppercase mb-1 ${activeCar.id === car.id ? 'text-[#D92323]' : 'text-gray-500'}`}>
                                    {car.category}
                                 </span>
                                 <span className="text-[9px] text-gray-600 flex items-center gap-1">
                                    <Clock size={10} /> {car.duration}
                                 </span>
                              </div>
                              <h5 className={`text-xs font-bold leading-snug line-clamp-2 ${activeCar.id === car.id ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                                 {car.title}
                              </h5>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

            </div>

         </div>
      </section>
   );
};

export default VideoGallery;