import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, Facebook, Instagram, Linkedin, Compass } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onScrollToSection, activeSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Smooth scroll handler helper
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About Us', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Projects', id: 'projects' },
    { label: 'Estimator', id: 'estimator' },
    { label: 'Moodboard', id: 'moodboard' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact Us', id: 'contact' }
  ];

  const handleNavClick = (id: string) => {
    onScrollToSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="w-full z-40 relative">
      {/* Top Bar Announcement / Social Rail */}
      <div className="bg-[#1A1A1A] text-[#F0EFED] border-b border-[#E5E2DD]/10 py-2.5 px-4 sm:px-6 md:px-12 text-xs flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-6">
          <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-[#A39074] transition-colors">
            <Phone className="w-3.5 h-3.5 text-[#A39074]" />
            <span>+91 98765 43210</span>
          </a>
          <a href="mailto:info@mpconstruction.com" className="flex items-center gap-2 hover:text-[#A39074] transition-colors">
            <Mail className="w-3.5 h-3.5 text-[#A39074]" />
            <span>info@mpconstruction.com</span>
          </a>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-400">Connect:</span>
          <a href="#" className="hover:text-[#A39074] transition-colors" aria-label="Facebook"><Facebook className="w-3.5 h-3.5" /></a>
          <a href="#" className="hover:text-[#A39074] transition-colors" aria-label="Instagram"><Instagram className="w-3.5 h-3.5" /></a>
          <a href="#" className="hover:text-[#A39074] transition-colors" aria-label="LinkedIn"><Linkedin className="w-3.5 h-3.5" /></a>
        </div>
      </div>

      {/* Main Navbar Wrapper */}
      <div className={`w-full transition-all duration-500 z-40 ${
        isScrolled 
          ? 'fixed top-3 left-0 right-0 px-4 sm:px-6 md:px-8' 
          : 'relative px-4 sm:px-6 md:px-12'
      }`}>
        <nav className={`w-full transition-all duration-500 ${
          isScrolled 
            ? 'max-w-6xl mx-auto bg-[#F9F8F6]/95 backdrop-blur-md shadow-xl border border-[#E5E2DD] py-3.5 px-6' 
            : 'bg-[#F9F8F6] border-b border-[#E5E2DD] py-5'
        } relative z-40`}>
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            
            {/* Logo with Geometric Balance branding */}
            <button onClick={() => handleNavClick('home')} className="flex items-center gap-3 text-left group">
              <Logo className="w-10 h-10 text-[#1A1A1A] transition-transform group-hover:scale-105" />
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="font-sans font-bold text-base tracking-tighter uppercase text-[#1A1A1A] leading-none">MP</span>
                  <span className="text-gray-400 font-mono text-[9px] tracking-wider uppercase font-semibold">Construction</span>
                </div>
                <span className="text-[9px] text-[#A39074] block uppercase tracking-[0.25em] font-bold leading-none mt-1">Quality Building & Design</span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] font-semibold tracking-widest uppercase text-[#1A1A1A]">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`transition-all duration-300 relative py-2 group ${
                    activeSection === item.id
                      ? 'text-[#A39074] font-bold'
                      : 'text-[#1A1A1A] hover:text-[#A39074]'
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#A39074] transition-all duration-300 ${
                    activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-2/3'
                  }`}></span>
                </button>
              ))}
            </div>

            {/* Right Action Button & Mobile Burger */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleNavClick('contact')}
                className="hidden sm:inline-flex bg-[#1A1A1A] hover:bg-[#333] text-white font-bold text-xs tracking-widest uppercase px-6 py-3 rounded-none transition-all duration-300 border border-transparent shadow-sm"
              >
                Get a Quote
              </button>

              {/* Hamburger Icon */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-[#1A1A1A] hover:bg-[#E5E2DD]/30 rounded-none transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {isMobileMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-[#F9F8F6]/98 backdrop-blur-md border border-[#E5E2DD] shadow-2xl p-6 mt-2 space-y-4 z-50 animate-fade-in">
              <div className="flex flex-col gap-1.5">
                {navItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`py-2.5 px-4 text-left text-xs font-semibold tracking-widest uppercase rounded-none transition-all ${
                      activeSection === item.id
                        ? 'bg-[#EAE8E4] text-[#A39074] border-l-2 border-[#A39074]'
                        : 'text-[#1A1A1A] hover:bg-[#EAE8E4]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full bg-[#1A1A1A] text-white py-3.5 rounded-none font-bold text-xs tracking-widest uppercase transition-all shadow-sm hover:bg-[#333]"
              >
                Get a Quote
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
