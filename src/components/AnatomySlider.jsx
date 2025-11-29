import React, { useState, useRef, useEffect } from 'react';
import { MoveHorizontal, Zap, Disc, Wind, ScanLine, Thermometer, Box, ChevronRight, X, Activity, Car, BatteryCharging } from 'lucide-react';

// --- DATA: The Garage (10 Cars Logic - using 5 high quality ones for demo) ---
const carModels = [
  {
    id: 'm4',
    name: 'M4 Competition',
    image: 'https://img.freepik.com/fotos-premium/bmw-de-varios-modelos_551707-84673.jpg?semt=ais_hybrid&w=740&q=80', // Side Profile
    type: 'coupe',
    hotspots: [
        { id: 'h1', x: 19, y: 66, icon: <Disc size={18}/>, title: "Carbon Ceramic", stat: "400mm", desc: "Fade-free stopping power." },
        { id: 'h2', x: 74, y: 48, icon: <Zap size={18}/>, title: "S58 Inline-6", stat: "503 HP", desc: "Twin-turbocharged 3.0-liter engine." },
        { id: 'h3', x: 92, y: 55, icon: <Wind size={18}/>, title: "Rear Diffuser", stat: "Carbon Fiber", desc: "Channels airflow for downforce." }
    ]
  },
  {
    id: 'm8',
    name: 'M8 Gran Coupe',
    image: 'https://cdn-ds.com/blogs-media/sites/169/2024/07/17065221/2025_BMW_M8_A1_O.jpg', // M5/M8 look
    type: 'sedan',
    hotspots: [
        { id: 'h1', x: 22, y: 65, icon: <Disc size={18}/>, title: "M Compound Brakes", stat: "6-Piston", desc: "High performance braking system." },
        { id: 'h2', x: 70, y: 50, icon: <Zap size={18}/>, title: "S63 V8 Engine", stat: "617 HP", desc: "4.4L V8 TwinPower Turbo." },
        { id: 'h3', x: 50, y: 40, icon: <Activity size={18}/>, title: "Carbon Roof", stat: "-20kg", desc: "Lowers center of gravity." }
    ]
  },
  {
    id: 'ix',
    name: 'iX M60',
    image: 'https://www.pngmart.com/files/22/BMW-M5-PNG-HD.png', // SUV Side
    type: 'electric',
    hotspots: [
        { id: 'h1', x: 50, y: 70, icon: <BatteryCharging size={18}/>, title: "High-Voltage Battery", stat: "111.5 kWh", desc: "Floor-mounted for low CoG." },
        { id: 'h2', x: 20, y: 55, icon: <Zap size={18}/>, title: "Dual eDrive Motors", stat: "610 HP", desc: "Instant torque vectoring." },
        { id: 'h3', x: 80, y: 40, icon: <Wind size={18}/>, title: "Drag Coefficient", stat: "0.25 Cd", desc: "Ultra-aerodynamic shape." }
    ]
  },
  {
    id: 'z4',
    name: 'Z4 M40i',
    image: 'https://media.getedealer.com/w_1920,h_1440,q_75,c_l,v1/trim/MHQDD6JUAVHB7DHFKAVZMANRAY.webp', // Convertible
    type: 'roadster',
    hotspots: [
        { id: 'h1', x: 50, y: 45, icon: <Wind size={18}/>, title: "Soft Top", stat: "10 sec", desc: "Opens at speeds up to 30mph." },
        { id: 'h2', x: 75, y: 55, icon: <Zap size={18}/>, title: "B58 Inline-6", stat: "382 HP", desc: "Legendary reliability and power." }
    ]
  },
   {
    id: 'm3',
    name: 'M3 Touring',
    image: 'https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M3/8048/1601093599918/front-view-118.jpg', // Wagon
    type: 'wagon',
    hotspots: [
        { id: 'h1', x: 85, y: 50, icon: <Box size={18}/>, title: "Cargo Capacity", stat: "1510 L", desc: "Track performance meets utility." },
        { id: 'h2', x: 25, y: 60, icon: <Disc size={18}/>, title: "M xDrive", stat: "AWD", desc: "Switchable RWD mode." }
    ]
  }
];

const AnatomySlider = () => {
  const [activeCarIndex, setActiveCarIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeMode, setActiveMode] = useState('blueprint'); 
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  
  const containerRef = useRef(null);
  const activeCar = carModels[activeCarIndex];

  // --- Logic: Movement ---
  const handleMove = (clientX) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
      setSliderPosition(percentage);
    }
  };

  const handleMouseMove = (e) => { if (isDragging) handleMove(e.clientX); };
  const handleTouchMove = (e) => { handleMove(e.touches[0].clientX); };
  
  const handleInteractionStart = (e) => {
    setIsDragging(true);
    setSelectedHotspot(null); 
    if (e.type === 'mousedown') handleMove(e.clientX);
  };

  const jumpToHotspot = (xPos, spotId) => {
    setSliderPosition(xPos + 5); 
    const spot = activeCar.hotspots.find(h => h.id === spotId);
    setSelectedHotspot(spot);
  };

  useEffect(() => {
    const stopDrag = () => setIsDragging(false);
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('touchend', stopDrag);
    return () => {
      window.removeEventListener('mouseup', stopDrag);
      window.removeEventListener('touchend', stopDrag);
    };
  }, []);

  return (
    <section className="relative w-full bg-[#050505] py-20 md:py-32 overflow-hidden font-['Montserrat',sans-serif]">
      
      {/* Background Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(50,50,50,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(50,50,50,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* --- Header & Vehicle Selector --- */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end mb-12 gap-8">
          <div>
            <span className="text-[#D92323] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-2 animate-pulse">
              <ScanLine size={16} /> Engineering Analysis
            </span>
            <h2 className="text-4xl md:text-6xl font-['Playfair_Display',serif] text-white font-bold leading-tight">
              Anatomy <span className="text-[#333] italic">of {activeCar.name}.</span>
            </h2>
          </div>

          {/* Controls Group */}
          <div className="flex flex-col md:flex-row gap-6 w-full xl:w-auto">
             
             {/* Car Switcher */}
             <div className="flex bg-[#111] p-1 rounded-lg border border-white/10 overflow-x-auto scrollbar-hide">
                {carModels.map((car, index) => (
                    <button
                        key={car.id}
                        onClick={() => { setActiveCarIndex(index); setSliderPosition(50); setSelectedHotspot(null); }}
                        className={`flex items-center gap-2 px-4 py-3 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${activeCarIndex === index ? 'bg-white text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
                    >
                        {car.id.toUpperCase()}
                    </button>
                ))}
             </div>

             {/* Mode Switcher */}
             <div className="flex bg-[#111] p-1 rounded-lg border border-white/10 shrink-0">
                <button 
                  onClick={() => setActiveMode('blueprint')}
                  className={`flex items-center gap-2 px-4 py-3 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${activeMode === 'blueprint' ? 'bg-[#D92323] text-white shadow-[0_0_15px_#D92323]' : 'text-gray-500 hover:text-white'}`}
                >
                   <Box size={14} /> Blueprint
                </button>
                <button 
                  onClick={() => setActiveMode('thermal')}
                  className={`flex items-center gap-2 px-4 py-3 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${activeMode === 'thermal' ? 'bg-orange-500 text-white shadow-[0_0_15px_orange]' : 'text-gray-500 hover:text-white'}`}
                >
                   <Thermometer size={14} /> Thermal
                </button>
             </div>

          </div>
        </div>

        {/* --- Main Interactive Canvas --- */}
        <div className="relative w-full max-w-7xl mx-auto">
          
          {/* Quick Jump Buttons (Desktop) */}
          <div className="hidden md:flex absolute -left-20 top-1/2 -translate-y-1/2 flex-col gap-4">
             {activeCar.hotspots.map(h => (
               <button 
                 key={h.id}
                 onClick={() => jumpToHotspot(h.x, h.id)}
                 className="w-10 h-10 rounded-full border border-white/10 bg-[#111] text-gray-500 hover:text-[#D92323] hover:border-[#D92323] flex items-center justify-center transition-all group relative"
               >
                  {h.icon}
                  <span className="absolute left-12 bg-black/90 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">
                    View {h.title}
                  </span>
               </button>
             ))}
          </div>

          <div 
            ref={containerRef}
            className="relative w-full aspect-[16/10] md:aspect-[21/9] border border-[#222] bg-[#0a0a0a] rounded-xl overflow-hidden shadow-2xl cursor-crosshair select-none group"
            onMouseDown={handleInteractionStart}
            onMouseMove={handleMouseMove}
            onTouchStart={handleInteractionStart}
            onTouchMove={handleTouchMove}
          >
            
            {/* --- LAYER 1: The X-Ray (Underneath) --- */}
            <div className="absolute inset-0 w-full h-full">
               <img 
                 key={activeCar.image + '-xray'} // Force re-render on car switch
                 src={activeCar.image} 
                 alt="X-Ray"
                 className="w-full h-full object-cover opacity-70 transition-all duration-500"
                 style={{ 
                   filter: activeMode === 'blueprint' 
                     ? 'grayscale(100%) invert(100%) contrast(150%) brightness(70%) sepia(100%) hue-rotate(300deg) saturate(300%)' 
                     : 'grayscale(100%) invert(100%) contrast(200%) brightness(60%) sepia(100%) hue-rotate(50deg) saturate(500%)'
                 }} 
               />
               
               {/* Grid Overlay */}
               <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

               {/* Hotspots */}
               {activeCar.hotspots.map((spot) => (
                  <button 
                    key={spot.id}
                    onClick={(e) => { e.stopPropagation(); setSelectedHotspot(spot); }}
                    className="absolute z-30 group/spot"
                    style={{ 
                      left: `${spot.x}%`, top: `${spot.y}%`,
                      opacity: sliderPosition > spot.x + 2 ? 1 : 0, 
                      pointerEvents: sliderPosition > spot.x + 2 ? 'auto' : 'none',
                      transition: 'opacity 0.3s, transform 0.3s'
                    }}
                  >
                     <div className={`relative flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors ${selectedHotspot?.id === spot.id ? 'bg-white border-white' : 'bg-black/50 border-[#D92323] hover:bg-[#D92323]'}`}>
                        <div className={`w-2 h-2 rounded-full ${selectedHotspot?.id === spot.id ? 'bg-black' : 'bg-white'}`}></div>
                        {selectedHotspot?.id !== spot.id && <div className="absolute inset-0 rounded-full border border-[#D92323] animate-ping opacity-75"></div>}
                     </div>
                  </button>
               ))}
            </div>

            {/* --- LAYER 2: The Real Car (On Top) --- */}
            <div 
              className="absolute inset-0 bg-[#050505] overflow-hidden border-l-2 border-[#D92323] shadow-[-10px_0_50px_rgba(0,0,0,0.8)]"
              style={{ left: `${sliderPosition}%` }} 
            >
               <img 
                 key={activeCar.image + '-real'}
                 src={activeCar.image} 
                 alt="Real Car"
                 className="absolute top-0 right-0 max-w-none h-full object-cover"
                 style={{ 
                   width: containerRef.current ? containerRef.current.clientWidth : '100%',
                   right: 0, left: 'auto'
                 }}
               />
            </div>

            {/* --- Slider Handle --- */}
            <div 
              className="absolute top-0 bottom-0 w-1 -ml-[2px] z-40 bg-[#D92323] shadow-[0_0_20px_#D92323] pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
               <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-black/90 border border-[#D92323] rounded-full flex items-center justify-center shadow-lg">
                  <MoveHorizontal size={20} className="text-white" />
               </div>
            </div>

            {/* --- Detail Card Overlay --- */}
            {selectedHotspot && (
               <div className="absolute bottom-6 left-6 md:left-auto md:right-6 md:bottom-auto md:top-6 z-50 w-[calc(100%-3rem)] md:w-80 bg-black/90 backdrop-blur-xl border border-white/20 p-6 rounded-lg shadow-2xl animate-fade-in-up">
                  <div className="flex justify-between items-start mb-4">
                     <div className="p-2 bg-[#D92323] rounded-md text-black">{selectedHotspot.icon}</div>
                     <button onClick={() => setSelectedHotspot(null)} className="text-gray-400 hover:text-white"><X size={20}/></button>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 font-['Playfair_Display',serif]">{selectedHotspot.title}</h3>
                  <p className="text-[#D92323] text-xs font-bold uppercase tracking-widest mb-4">{selectedHotspot.stat}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{selectedHotspot.desc}</p>
                  <button className="w-full py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase rounded transition-colors">
                     View Full Specs
                  </button>
               </div>
            )}

          </div>

          <p className="text-center text-gray-500 text-xs mt-6 uppercase tracking-widest flex items-center justify-center gap-2">
            <MoveHorizontal size={14} className="animate-bounce-x" /> Drag slider to analyze {activeCar.name}
          </p>

        </div>
      </div>
    </section>
  );
};

export default AnatomySlider