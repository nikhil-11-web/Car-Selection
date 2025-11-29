import React, { useState, useRef, useEffect } from 'react';
import { Music, Wind, Zap, Navigation, Award, ChevronRight, X, Scan, Move } from 'lucide-react';

const InteriorSection = () => {
  const [activeFeature, setActiveFeature] = useState(null);
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [is360Open, setIs360Open] = useState(false);
  
  // --- 360 Logic States ---
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [panPosition, setPanPosition] = useState({ x: 50, y: 50 }); // Center (50%, 50%)
  const [isDragging, setIsDragging] = useState(false);

  const currentId = hoveredFeature || activeFeature;
  const interiorImage = "public/image/interior-bg.jpg"; 

  const features = [
    { id: 'seats', title: 'M Carbon Bucket Seats', desc: 'Structured for track, sculpted for comfort.', icon: <Wind size={18} />, position: { top: '60%', left: '35%' } },
    { id: 'screen', title: 'Curved Display', desc: 'One continuous glass surface.', icon: <Navigation size={18} />, position: { top: '35%', left: '55%' } },
    { id: 'console', title: 'Carbon Fiber Console', desc: 'High-gloss carbon finishes.', icon: <Zap size={18} />, position: { top: '75%', left: '50%' } },
    { id: 'sound', title: 'Bowers & Wilkins', desc: 'Diamond Surround Sound System.', icon: <Music size={18} />, position: { top: '50%', left: '85%' } },
  ];

  // --- 360 Drag Handlers ---
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    // Calculate distance moved
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    
    // Update pan position (Reverse direction for natural feel)
    // Slower speed (0.1) for smoother feel
    setPanPosition(prev => ({
        x: Math.max(0, Math.min(100, prev.x - dx * 0.1)),
        y: Math.max(0, Math.min(100, prev.y - dy * 0.1))
    }));

    // Reset start point for next frame
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <section className="relative w-full min-h-screen bg-[#0B0F19] text-[#E0E0E0] font-['Montserrat',sans-serif] py-12 md:py-20 flex flex-col md:flex-row items-center overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#1f293a_0%,#0B0F19_70%)] pointer-events-none"></div>
      
      {/* LEFT: INTERIOR VIEW */}
      <div className="w-full md:w-[65%] h-[50vh] md:h-screen relative flex items-center justify-center overflow-hidden border-r border-white/5 bg-black group">
         
         <div className="relative w-full h-full">
            <img 
                src={interiorImage} 
                alt="BMW M Interior" 
                className={`w-full h-full object-cover transition-transform duration-[2s] ease-out ${currentId ? 'scale-110' : 'scale-100'}`}
                onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML += '<div class="absolute inset-0 flex items-center justify-center text-red-500 font-bold">Image Missing</div>'; }}
            />
            <div className={`absolute inset-0 bg-black/30 transition-opacity duration-500 ${currentId ? 'bg-black/50' : 'bg-black/30'}`}></div>

            {/* Highlighters & Dots */}
            {features.map((item) => (
                <React.Fragment key={item.id}>
                    <div 
                        className="absolute rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-700"
                        style={{ 
                            top: item.position.top, left: item.position.left,
                            width: currentId === item.id ? '250px' : '0px', height: currentId === item.id ? '250px' : '0px',
                            background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0) 70%)', opacity: currentId === item.id ? 1 : 0
                        }}
                    ></div>
                    <button
                        onClick={() => setActiveFeature(activeFeature === item.id ? null : item.id)}
                        className="absolute -translate-x-1/2 -translate-y-1/2 group outline-none"
                        style={{ top: item.position.top, left: item.position.left }}
                    >
                        <span className={`absolute inset-0 rounded-full border border-[#C19A6B] opacity-0 transition-all duration-1000 ${currentId === item.id ? 'animate-ping opacity-100 h-full w-full' : 'h-0 w-0'}`}></span>
                        <div className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${currentId === item.id ? 'bg-[#C19A6B] border-white scale-125' : 'bg-black/50 border-[#C19A6B] hover:bg-[#C19A6B]'}`}></div>
                    </button>
                </React.Fragment>
            ))}
         </div>
      </div>

      {/* RIGHT: CONTROL PANEL */}
      <div className="w-full md:w-[35%] relative z-10 px-6 md:px-12 flex flex-col justify-center h-full py-12 bg-[#0B0F19]">
         <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
               <Award size={16} className="text-[#C19A6B]" />
               <span className="text-[#C19A6B] text-xs font-bold tracking-[0.25em] uppercase">M Interior</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-['Playfair_Display',serif] leading-tight text-white">Driver Focused <br/> <span className="italic text-[#C19A6B]">Architecture.</span></h2>
         </div>

         <div className="space-y-3">
            {features.map((item) => (
               <div 
                  key={item.id}
                  onClick={() => setActiveFeature(activeFeature === item.id ? null : item.id)}
                  onMouseEnter={() => setHoveredFeature(item.id)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  className={`group p-4 rounded-lg border transition-all duration-300 cursor-pointer relative overflow-hidden ${currentId === item.id ? 'bg-[#C19A6B]/10 border-[#C19A6B]' : 'bg-transparent border-white/5 hover:border-white/20'}`}
               >
                  <div className="relative flex items-start gap-4">
                     <div className={`p-2 rounded-md transition-colors ${currentId === item.id ? 'bg-[#C19A6B] text-black' : 'bg-[#1a202c] text-gray-400'}`}>{item.icon}</div>
                     <div>
                        <h4 className={`text-sm font-bold uppercase tracking-wide transition-colors ${currentId === item.id ? 'text-white' : 'text-gray-300'}`}>{item.title}</h4>
                        <p className={`text-xs mt-1 leading-relaxed transition-colors ${currentId === item.id ? 'text-gray-200' : 'text-gray-500'}`}>{item.desc}</p>
                     </div>
                  </div>
               </div>
            ))}
         </div>

         <div className="mt-10 pt-6 border-t border-white/10">
             <button 
                onClick={() => { setIs360Open(true); setPanPosition({x:50, y:50}); }}
                className="w-full py-4 bg-white text-[#0B0F19] font-bold uppercase text-xs tracking-widest hover:bg-[#C19A6B] transition-colors flex items-center justify-center gap-2 group rounded-sm"
             >
                <Scan size={16} /> Enter 360° Experience
             </button>
         </div>
      </div>

      {/* =======================
          360° MODAL (Fixed Drag Logic)
      ======================= */}
      {is360Open && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center animate-fade-in">
           
           <button onClick={() => setIs360Open(false)} className="absolute top-6 right-6 z-50 text-white hover:text-[#C19A6B] transition-colors flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full border border-white/20">
              <span className="text-xs font-bold uppercase tracking-widest">Exit View</span>
              <X size={20} />
           </button>

           <div 
             className="relative w-full h-full cursor-grab active:cursor-grabbing overflow-hidden"
             onMouseDown={handleMouseDown}
             onMouseMove={handleMouseMove}
             onMouseUp={handleMouseUp}
             onMouseLeave={handleMouseUp}
           >
               {/* THE IMAGE SCALES UP SO WE CAN PAN AROUND IT */}
               <img 
                 src={interiorImage} 
                 alt="360 View" 
                 className="w-full h-full object-cover"
                 style={{ 
                    transform: `scale(1.6) translate(${panPosition.x - 50}px, ${panPosition.y - 50}px)`, 
                    transition: isDragging ? 'none' : 'transform 0.5s ease-out'
                 }}
               />
               
               {/* Controls Overlay */}
               <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 pointer-events-none">
                  <div className="bg-black/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 text-white text-xs font-bold uppercase tracking-widest flex items-center gap-3">
                     <Move className="animate-pulse text-[#C19A6B]" size={16} /> 
                     Click & Drag to Look Around
                  </div>
               </div>

               {/* Virtual Compass (Visual Feedback) */}
               <div className="absolute top-10 left-10 w-20 h-20 rounded-full border-2 border-white/10 flex items-center justify-center pointer-events-none">
                  <div 
                    className="w-2 h-2 bg-[#C19A6B] rounded-full"
                    style={{ 
                        transform: `translate(${(panPosition.x - 50) * 0.8}px, ${(panPosition.y - 50) * 0.8}px)` 
                    }}
                  ></div>
               </div>
           </div>
        </div>
      )}

    </section>
  );
};

export default InteriorSection;