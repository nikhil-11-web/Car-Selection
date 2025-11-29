import React, { useState, useMemo } from 'react';
import { Check, Palette, Sun, Moon, ChevronRight, RotateCcw } from 'lucide-react';

// --- 1. Real BMW Paint Codes ---
const paintLibrary = [
  // --- Uni (Solid) ---
  { name: 'Alpine White', type: 'Uni', hex: '#FFFFFF', price: 0 },
  { name: 'Sao Paulo Yellow', type: 'Uni', hex: '#D6E032', price: 550 },
  { name: 'Voodoo Blue', type: 'Uni', hex: '#0066CC', price: 4500 },
  { name: 'Fire Orange', type: 'Uni', hex: '#FF6600', price: 4500 },
  { name: 'Java Green', type: 'Uni', hex: '#288A28', price: 4500 },
  { name: 'Imola Red', type: 'Uni', hex: '#990000', price: 4500 },
  { name: 'Nardo Grey', type: 'Uni', hex: '#6C7174', price: 4500 },
  { name: 'Fashion Grey', type: 'Uni', hex: '#9E9E9E', price: 4500 },
  { name: 'Twilight Purple', type: 'Uni', hex: '#4B0082', price: 4500 },
  { name: 'British Racing Green', type: 'Uni', hex: '#004225', price: 4500 },

  // --- Metallic ---
  { name: 'Black Sapphire', type: 'Metallic', hex: '#0F0F0F', price: 650 }, 
  { name: 'Toronto Red', type: 'Metallic', hex: '#D92323', price: 650 },
  { name: 'Isle of Man Green', type: 'Metallic', hex: '#004225', price: 650 },
  { name: 'Brooklyn Grey', type: 'Metallic', hex: '#888888', price: 650 },
  { name: 'Portimao Blue', type: 'Metallic', hex: '#002266', price: 650 },
  { name: 'Tanzanite Blue II', type: 'Metallic', hex: '#0E112B', price: 1950 },
  { name: 'Dravit Grey', type: 'Metallic', hex: '#3D3D3D', price: 1950 },
  { name: 'Aventurin Red', type: 'Metallic', hex: '#4A0404', price: 1950 },
  { name: 'Marina Bay Blue', type: 'Metallic', hex: '#003399', price: 650 },
  { name: 'San Marino Blue', type: 'Metallic', hex: '#1C39BB', price: 4500 },
  { name: 'Carbon Black', type: 'Metallic', hex: '#111111', price: 650 },

  // --- Frozen (Matte) ---
  { name: 'Frozen Black', type: 'Frozen', hex: '#151515', price: 3600 },
  { name: 'Frozen White', type: 'Frozen', hex: '#F0F0F0', price: 3600 },
  { name: 'Frozen Deep Grey', type: 'Frozen', hex: '#222222', price: 3600 },
  { name: 'Frozen Red', type: 'Frozen', hex: '#880000', price: 4500 },
  { name: 'Frozen Portimao', type: 'Frozen', hex: '#28385E', price: 3600 },
];

const BespokeConfigurator = () => {
  const [activePaint, setActivePaint] = useState(paintLibrary[2]); // Default Voodoo Blue
  const [lighting, setLighting] = useState('day'); 
  const [filterType, setFilterType] = useState('All'); 

  // Make sure 'base-car.png' (The transparent white car) is in /public/ folder
  const carImageUrl = "public/image/base-car.png.png"; 

  const visiblePaints = useMemo(() => {
    if (filterType === 'All') return paintLibrary;
    return paintLibrary.filter(p => p.type === filterType);
  }, [filterType]);

  const basePrice = 78000; 
  const totalPrice = basePrice + activePaint.price;

  return (
    <section className="relative w-full min-h-screen bg-[#F0F0F0] font-['Montserrat',sans-serif] text-[#111] overflow-hidden flex flex-col md:flex-row">
      
      {/* =======================
          LEFT: CANVAS 
      ======================= */}
      <div className={`w-full md:w-[70%] relative flex flex-col items-center justify-center transition-colors duration-700 h-[50vh] md:h-screen ${lighting === 'night' ? 'bg-[#1a1a1a]' : 'bg-[#E5E5E5]'}`}>
        
        {/* Environment Controls */}
        <div className="absolute top-6 left-6 z-20 flex gap-2 bg-white/20 backdrop-blur-md p-1 rounded-full border border-white/10 shadow-lg">
           <button onClick={() => setLighting('day')} className={`p-2 rounded-full transition-all ${lighting === 'day' ? 'bg-white shadow text-black' : 'text-gray-500 hover:text-white'}`}><Sun size={16}/></button>
           <button onClick={() => setLighting('night')} className={`p-2 rounded-full transition-all ${lighting === 'night' ? 'bg-[#222] text-white shadow' : 'text-gray-500 hover:text-black'}`}><Moon size={16}/></button>
        </div>

        {/* Dynamic Floor Gradient */}
        <div className={`absolute bottom-0 w-full h-[60%] bg-gradient-to-t ${lighting === 'night' ? 'from-black via-black/50' : 'from-[#ccc] via-[#ccc]/50'} to-transparent opacity-80 pointer-events-none`}></div>

        {/* === THE CAR COMPOSITOR (3-Layer Logic) === */}
        <div className="relative w-full max-w-7xl aspect-[16/9] flex items-center justify-center p-4">
            
            {/* 1. SHADOW/BASE LAYER */}
            {/* The base car image. We increase contrast slightly to make sure shadows punch through the paint. */}
            <img 
              src={carImageUrl} 
              alt="Base Layer"
              className="relative z-10 w-[90%] md:w-[85%] h-auto object-contain"
              style={{ filter: 'contrast(1.1) brightness(1.1)' }}
            />

            {/* 2. COLOR LAYER (The Digital Dye) */}
            {/* This div is the exact color of the paint. 'Multiply' blends it into the white car. */}
            {/* We mask it to the shape of the car image so the background doesn't change color. */}
            <div 
               className="absolute z-20 top-0 left-0 w-full h-full pointer-events-none transition-colors duration-500 ease-in-out"
               style={{ 
                  backgroundColor: activePaint.hex,
                  mixBlendMode: 'multiply', 
                  opacity: 0.9, // Adjust this: 1.0 is very dark, 0.8 is very light. 0.9 is sweet spot.
                  maskImage: `url(${carImageUrl})`,
                  WebkitMaskImage: `url(${carImageUrl})`,
                  maskSize: 'contain',
                  WebkitMaskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskPosition: 'center',
                  WebkitMaskPosition: 'center'
               }}
            ></div>

            {/* 3. REFLECTION LAYER (The Gloss) */}
            {/* We stack the car image AGAIN on top. 'Soft-light' blends the highlights back in. */}
            <img 
               src={carImageUrl} 
               alt="Reflection Layer"
               className={`absolute z-30 top-0 left-0 w-[90%] md:w-[85%] h-auto object-contain pointer-events-none mix-blend-soft-light transition-opacity duration-300 left-[5%] md:left-[7.5%] ${activePaint.type === 'Frozen' ? 'opacity-30' : 'opacity-80'}`}
               style={{ 
                 // If it's Frozen paint, we kill the contrast on the reflection layer to make it look matte
                 filter: activePaint.type === 'Frozen' ? 'contrast(0.8)' : 'contrast(1.2)' 
               }}
            />

        </div>

        {/* Text Watermark */}
        <div className={`absolute bottom-4 left-4 md:bottom-20 md:left-20 text-[10vw] md:text-[5rem] font-['Playfair_Display',serif] font-black leading-none opacity-5 pointer-events-none select-none uppercase ${lighting === 'night' ? 'text-white' : 'text-black'}`}>
           {activePaint.name}
        </div>

      </div>


      {/* =======================
          RIGHT: CONTROLS 
      ======================= */}
      <div className="w-full md:w-[30%] bg-white border-l border-gray-200 h-[50vh] md:h-screen overflow-hidden flex flex-col z-30 shadow-2xl relative">
         
         {/* Header */}
         <div className="p-6 md:p-8 border-b border-gray-100 bg-white z-10 sticky top-0">
            <div className="flex items-center justify-between mb-2">
               <div className="flex items-center gap-2">
                  <Palette size={14} className="text-[#D92323]" />
                  <span className="text-[#D92323] text-[10px] font-bold tracking-[0.3em] uppercase">M Studio</span>
               </div>
               <button className="text-gray-400 hover:text-black transition-colors" title="Reset Configuration">
                  <RotateCcw size={14} />
               </button>
            </div>
            
            <h2 className="text-3xl font-['Playfair_Display',serif] font-bold italic tracking-tight text-black">
                BMW <span className="not-italic text-gray-400 font-light">Individual</span>
            </h2>
         </div>

         {/* Filter Tabs */}
         <div className="flex border-b border-gray-100 overflow-x-auto scrollbar-hide shrink-0 bg-gray-50/50">
            {['All', 'Uni', 'Metallic', 'Frozen'].map(type => (
               <button 
                 key={type}
                 onClick={() => setFilterType(type)}
                 className={`px-6 py-3 text-[10px] md:text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors border-b-2 ${filterType === type ? 'border-black text-black bg-white' : 'border-transparent text-gray-400 hover:text-black'}`}
               >
                  {type}
               </button>
            ))}
         </div>

         {/* Paint Grid */}
         <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar bg-white">
            <div className="grid grid-cols-4 gap-3 md:gap-4">
               {visiblePaints.map((paint) => (
                  <button 
                    key={paint.name}
                    onClick={() => setActivePaint(paint)}
                    className="group relative flex flex-col items-center gap-2 outline-none"
                    title={paint.name}
                  >
                     <div 
                        className={`w-12 h-12 md:w-14 md:h-14 rounded-full shadow-sm transition-all duration-300 group-hover:scale-105 flex items-center justify-center relative overflow-hidden border ${activePaint.name === paint.name ? 'ring-2 ring-offset-2 ring-black scale-105 border-transparent' : 'border-gray-200'}`}
                        style={{ backgroundColor: paint.hex }}
                     >
                        {/* Effect Overlays for Grid Icons */}
                        {paint.type === 'Frozen' && <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px]"></div>}
                        {paint.type === 'Metallic' && <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>}
                        
                        {activePaint.name === paint.name && <Check size={16} className={['#FFFFFF','#F2F2F2','#F0F0F0'].includes(paint.hex) ? 'text-black' : 'text-white'} />}
                     </div>
                  </button>
               ))}
            </div>
         </div>

         {/* Footer */}
         <div className="p-6 md:p-8 border-t border-gray-100 bg-gray-50 z-10">
            <div className="flex justify-between items-end mb-4">
               <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Paintwork</p>
                  <p className="text-sm font-bold text-black">{activePaint.name}</p>
               </div>
               <div className="text-right">
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Price</p>
                   <p className="text-2xl font-['Playfair_Display',serif] font-bold">${totalPrice.toLocaleString()}</p>
               </div>
            </div>
            <button className="w-full bg-black text-white py-4 uppercase text-[10px] font-bold tracking-[0.2em] hover:bg-[#D92323] transition-colors flex items-center justify-center gap-2 group shadow-lg">
               Save Configuration <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform"/>
            </button>
         </div>

      </div>
    </section>
  );
};

export default BespokeConfigurator;