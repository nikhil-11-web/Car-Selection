import React, { useState, useEffect } from "react";
import { Menu, X, Calendar, User, Mail, ChevronRight } from "lucide-react";

// --- 1. Premium BMW Logo SVG ---
// This represents the modern, flat digital identity of BMW (Blue/White/Black)
const BmwLogo = ({ className = "" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Outer Ring Background (Black for contrast or Transparent for modern) */}
    <circle cx="50" cy="50" r="48" fill="#111" stroke="currentColor" strokeWidth="1" />
    
    {/* Inner Border */}
    <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="2" opacity="0.9" />
    <circle cx="50" cy="50" r="32" stroke="white" strokeWidth="1" opacity="0.9" />

    {/* The Iconic Quadrants */}
    <path d="M50 50 L50 18 A32 32 0 0 1 82 50 Z" fill="#2E80D6" /> {/* Blue Top-Right */}
    <path d="M50 50 L18 50 A32 32 0 0 1 50 18 Z" fill="white" />   {/* White Top-Left */}
    <path d="M50 50 L50 82 A32 32 0 0 0 18 50 Z" fill="#2E80D6" /> {/* Blue Bottom-Left */}
    <path d="M50 50 L82 50 A32 32 0 0 0 50 82 Z" fill="white" />   {/* White Bottom-Right */}

    {/* B M W Letters (Simplified geometry for SVG) */}
    <path d="M50 8 V14" stroke="white" strokeWidth="2" /> {/* Top Marker */}
    {/* Small stylised markers representing text position */}
    <circle cx="28" cy="28" r="1.5" fill="white" opacity="0.8"/>
    <circle cx="72" cy="28" r="1.5" fill="white" opacity="0.8"/>
    <circle cx="50" cy="12" r="1.5" fill="white" opacity="0.8"/>
  </svg>
);

// --- 2. Booking Modal Component ---
const BookingModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative bg-[#0F0F0F] border border-[#C09F80]/20 w-full max-w-lg overflow-hidden shadow-2xl shadow-black animate-fade-in-up">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">
          <X size={20} />
        </button>

        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
             <span className="text-[#C09F80] text-[10px] font-bold tracking-[0.3em] uppercase mb-3 block">BMW Concierge</span>
             <h3 className="text-3xl font-['Montserrat',sans-serif] font-light text-white uppercase tracking-wide">Private Viewing</h3>
             <p className="text-gray-500 text-xs mt-3 font-light tracking-wide">Experience the Ultimate Driving Machine in person.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
             <div className="grid grid-cols-2 gap-5">
                <div className="relative group">
                   <User size={14} className="absolute left-0 top-3 text-[#C09F80]" />
                   <input type="text" placeholder="First Name" className="w-full bg-transparent border-b border-gray-800 py-2 pl-6 text-sm text-white focus:border-[#C09F80] outline-none transition-colors placeholder-gray-700 font-light" />
                </div>
                <div className="relative group">
                   <input type="text" placeholder="Last Name" className="w-full bg-transparent border-b border-gray-800 py-2 pl-2 text-sm text-white focus:border-[#C09F80] outline-none transition-colors placeholder-gray-700 font-light" />
                </div>
             </div>
             
             <div className="relative group">
                <Mail size={14} className="absolute left-0 top-3 text-[#C09F80]" />
                <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-gray-800 py-2 pl-6 text-sm text-white focus:border-[#C09F80] outline-none transition-colors placeholder-gray-700 font-light" />
             </div>

             <div className="relative group">
                <Calendar size={14} className="absolute left-0 top-3 text-[#C09F80]" />
                <input type="date" className="w-full bg-transparent border-b border-gray-800 py-2 pl-6 text-sm text-gray-500 focus:border-[#C09F80] outline-none transition-colors uppercase font-light" />
             </div>

             <button className="w-full bg-white text-black py-4 mt-6 uppercase text-[10px] font-bold tracking-[0.25em] hover:bg-[#C09F80] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group">
                Confirm Request <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
             </button>
          </form>
        </div>
      </div>
    </div>
  );
};


// --- 3. Main Navbar Component ---
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Scroll Listener
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Models", href: "#collection" },
    { name: "M Power", href: "#mpower" }, 
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header className="font-['Montserrat',sans-serif]">
        <nav
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
            isScrolled
              ? "py-3 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl"
              : "py-6 bg-transparent border-b border-transparent"
          }`}
        >
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex items-center justify-between">

              {/* --- Logo & Brand --- */}
              <a href="#home" className="flex items-center group gap-4">
                {/* Premium Animated Logo */}
                <div className="relative w-10 h-10 md:w-12 md:h-12 transition-transform duration-500 group-hover:rotate-180">
                    <BmwLogo className="w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]" />
                </div>
                
                <div className="flex flex-col">
                  {/* Brand Name */}
                  <h1 className="font-['Montserrat',sans-serif] text-lg md:text-xl font-bold tracking-[0.2em] uppercase text-white leading-none">
                    BMW <span className="font-light text-gray-400">MOTORS</span>
                  </h1>
                  {/* Slogan */}
                  <span className="text-[7px] md:text-[8px] text-[#C09F80] uppercase tracking-[0.35em] block mt-1.5 font-semibold group-hover:text-white transition-colors duration-300">
                    Sheer Driving Pleasure
                  </span>
                </div>
              </a>

              {/* --- Desktop Links --- */}
              <div className="hidden md:flex items-center space-x-12">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="relative text-[11px] font-bold tracking-[0.2em] uppercase text-gray-400 hover:text-white transition-colors duration-300 group py-2"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C09F80] transition-all duration-300 group-hover:w-full"></span>
                  </a>
                ))}
              </div>

              {/* --- Desktop Button --- */}
              <div className="hidden md:block">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="group relative px-6 py-2.5 overflow-hidden border border-white/20 hover:border-[#C09F80] text-white text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-300 bg-white/5 hover:bg-[#C09F80]"
                >
                   <span className="relative flex items-center gap-2">
                      Inquire <ChevronRight size={12} />
                   </span>
                </button>
              </div>

              {/* --- Mobile Toggle --- */}
              <button
                className={`md:hidden p-1 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-90 text-[#C09F80]' : 'text-white'}`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                style={{ zIndex: 60 }}
              >
                {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </nav>

        {/* --- Mobile Full Screen Overlay --- */}
        <div
          className={`fixed inset-0 z-40 bg-[#0A0A0A] md:hidden transition-all duration-700 cubic-bezier(0.7, 0, 0.3, 1) flex flex-col justify-center ${
            isMobileMenuOpen
              ? "opacity-100 pointer-events-auto clip-path-full"
              : "opacity-0 pointer-events-none clip-path-circle"
          }`}
        >
          {/* Background Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] opacity-[0.05] pointer-events-none animate-pulse">
            <BmwLogo className="w-full h-full grayscale" />
          </div>

          <div className="container mx-auto px-6 flex flex-col items-center space-y-10 text-center relative z-10">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="text-3xl font-['Montserrat',sans-serif] font-bold tracking-widest text-white hover:text-[#C09F80] transition-all duration-500 uppercase"
                style={{ 
                    opacity: isMobileMenuOpen ? 1 : 0,
                    transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(30px)',
                    transitionDelay: `${100 + (index * 100)}ms`
                }} 
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            
            <div 
               className="pt-12 w-full max-w-xs transition-all duration-700 delay-500"
               style={{ opacity: isMobileMenuOpen ? 1 : 0, transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(30px)' }}
            >
              <button 
                onClick={() => { setIsMobileMenuOpen(false); setIsModalOpen(true); }}
                className="w-full bg-white text-black hover:bg-[#C09F80] hover:text-white transition-colors uppercase tracking-[0.25em] text-xs px-10 py-5 font-bold"
              >
                  Book Private Viewing
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* --- Render Modal Outside Header --- */}
      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Navbar;