import React, { useState } from 'react';
import { ArrowRight, MapPin, Phone, Mail, Instagram, Twitter, Youtube, Facebook } from 'lucide-react';

const ContactFooter = () => {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '' });
  const [focusedField, setFocusedField] = useState(null);

  const navLinks = [
    { title: "Models", links: ["M3 Competition", "M4 Coupe", "M5 CS", "M8 Gran Coupe", "X5 M"] },
    { title: "Shopping", links: ["Build & Price", "Find a Dealer", "Financial Services", "BMW Individual"] },
    { title: "World of M", links: ["M Driving School", "Motorsport", "Concept Cars", "Heritage"] },
    { title: "Owners", links: ["My BMW", "Service & Warranty", "Accessories", "ConnectedDrive"] },
  ];

  return (
    <footer className="relative w-full bg-[#050505] text-white font-['Montserrat',sans-serif] border-t border-white/5">
      
      {/* --- SECTION 1: THE ACQUISITION FORM --- */}
      <div className="relative w-full flex flex-col lg:flex-row min-h-[80vh]">
         
         {/* LEFT: Cinematic Visual */}
         <div className="w-full lg:w-1/2 relative min-h-[50vh] lg:min-h-full overflow-hidden group">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[3s] ease-out group-hover:scale-105"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550600727-965a363b96f2?q=80&w=2670&auto=format&fit=crop')` }} // Dark Taillight
            ></div>
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700"></div>
            
            {/* Overlay Text */}
            <div className="absolute bottom-12 left-8 md:left-16 z-10">
               <span className="text-[#D92323] text-xs font-bold tracking-[0.3em] uppercase mb-2 block">
                  The Final Step
               </span>
               <h2 className="text-5xl md:text-7xl font-['Playfair_Display',serif] font-bold leading-none">
                  Own the <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Legend.</span>
               </h2>
            </div>
         </div>

         {/* RIGHT: The Form */}
         <div className="w-full lg:w-1/2 bg-[#0a0a0a] p-10 md:p-20 flex flex-col justify-center relative">
            
            {/* Background "M" Watermark */}
            <div className="absolute top-0 right-0 text-[20rem] font-black text-[#111] leading-none -mt-20 -mr-10 select-none pointer-events-none opacity-50">
               ///M
            </div>

            <div className="relative z-10 max-w-lg">
               <h3 className="text-2xl font-['Playfair_Display',serif] mb-8">Request Allocation</h3>
               
               <form className="space-y-8">
                  {['Name', 'Email', 'Phone'].map((field) => (
                     <div key={field} className="relative group">
                        <input 
                           type={field === 'Email' ? 'email' : 'text'}
                           className="w-full bg-transparent border-b border-gray-700 py-4 text-lg outline-none focus:border-[#D92323] transition-colors peer text-white placeholder-transparent"
                           placeholder={field}
                           onFocus={() => setFocusedField(field)}
                           onBlur={(e) => !e.target.value && setFocusedField(null)}
                        />
                        <label 
                           className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase text-xs tracking-widest font-bold ${
                              focusedField === field 
                              ? '-top-3 text-[#D92323] text-[10px]' 
                              : 'top-4 text-gray-500'
                           }`}
                        >
                           {field}
                        </label>
                     </div>
                  ))}

                  <div className="pt-8">
                     <button className="group relative w-full py-5 bg-white text-black font-bold uppercase text-xs tracking-[0.2em] overflow-hidden hover:text-white transition-colors duration-300">
                        <div className="absolute inset-0 w-0 bg-[#D92323] transition-all duration-[0.4s] ease-out group-hover:w-full"></div>
                        <span className="relative flex items-center justify-center gap-3">
                           Submit Request <ArrowRight size={16} />
                        </span>
                     </button>
                     <p className="text-[10px] text-gray-600 mt-4 text-center">
                        By clicking submit, you agree to be contacted by your local BMW Client Advisor.
                     </p>
                  </div>
               </form>
            </div>
         </div>
      </div>


      {/* --- SECTION 2: THE FOOTER LINKS --- */}
      <div className="container mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 border-t border-white/5">
         
         {/* Brand Column */}
         <div className="lg:col-span-1">
            <h4 className="text-2xl font-['Playfair_Display',serif] font-bold mb-6">BMW <span className="text-gray-500 font-light">M</span></h4>
            <div className="flex gap-4">
               {[<Instagram/>, <Twitter/>, <Youtube/>, <Facebook/>].map((icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#D92323] hover:bg-[#D92323] transition-all duration-300">
                     {React.cloneElement(icon, { size: 16 })}
                  </a>
               ))}
            </div>
         </div>

         {/* Link Columns */}
         {navLinks.map((section) => (
            <div key={section.title}>
               <h5 className="text-xs font-bold uppercase tracking-widest text-[#D92323] mb-6">{section.title}</h5>
               <ul className="space-y-4">
                  {section.links.map((link) => (
                     <li key={link}>
                        <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors hover:translate-x-2 inline-block duration-300">
                           {link}
                        </a>
                     </li>
                  ))}
               </ul>
            </div>
         ))}
      </div>


      {/* --- SECTION 3: LEGAL BAR --- */}
      <div className="border-t border-white/5 bg-black py-8">
         <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            
            <div className="flex items-center gap-6">
               <span className="text-[10px] text-gray-600">© 2024 BMW M GmbH</span>
               <div className="h-3 w-[1px] bg-gray-800"></div>
               <div className="flex items-center gap-2 text-gray-500">
                  <MapPin size={12} />
                  <span className="text-[10px] uppercase tracking-wider">Munich, Germany</span>
               </div>
            </div>

            <div className="flex gap-6 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
               <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-white transition-colors">Cookies</a>
               <a href="#" className="hover:text-white transition-colors">Legal Notice</a>
            </div>

         </div>
      </div>

    </footer>
  );
};

export default ContactFooter;