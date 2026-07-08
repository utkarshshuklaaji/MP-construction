import React, { useState } from 'react';
import { Compass, Phone, Mail, MapPin, Send, Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#F0EFED] pt-16 pb-8 px-4 sm:px-6 md:px-12 relative overflow-hidden border-t border-[#E5E2DD]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#E5E2DD]/10 relative z-10">
        
        {/* Brand Profile Column */}
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-3 text-left">
            <Logo className="w-10 h-10 text-white" />
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-sans font-bold text-base tracking-tighter uppercase text-white leading-none">MP</span>
                <span className="text-gray-400 font-mono text-[9px] tracking-wider uppercase font-semibold">Construction</span>
              </div>
              <span className="text-[9px] text-[#A39074] block uppercase tracking-[0.25em] font-bold leading-none mt-1">Quality Building & Design</span>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-gray-400 font-sans">
            At MP Construction, we provide professional building and architectural design services. Our team of experienced builders, architects, and structural engineers turns raw land into beautiful, durable, and modern spaces.
          </p>
          <div className="flex gap-2.5">
            {['facebook', 'instagram', 'linkedin'].map((social) => (
              <a
                key={social}
                href="#"
                className="w-8 h-8 rounded-none bg-[#2A2A2A] hover:bg-[#A39074] hover:text-white flex items-center justify-center border border-[#E5E2DD]/10 transition-all text-gray-400"
                aria-label={social}
              >
                {social === 'facebook' && <Facebook className="w-4 h-4" />}
                {social === 'instagram' && <Instagram className="w-4 h-4" />}
                {social === 'linkedin' && <Linkedin className="w-4 h-4" />}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A39074] font-mono">Quick Links</h4>
          <ul className="space-y-2.5 text-xs">
            {[
              { label: 'Home', id: 'home' },
              { label: 'About Us', id: 'about' },
              { label: 'Our Services', id: 'services' },
              { label: 'Portfolio Works', id: 'projects' },
              { label: 'Cost Calculator', id: 'estimator' },
              { label: 'Client Reviews', id: 'testimonials' }
            ].map((link, idx) => (
              <li key={idx}>
                <button
                  onClick={() => onScrollToSection(link.id)}
                  className="hover:text-white hover:underline transition-all text-gray-400 text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services Column */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A39074] font-mono">Our Capabilities</h4>
          <ul className="space-y-2.5 text-xs text-gray-400">
            <li>Bespoke Custom Villas & Bungalows</li>
            <li>Premium Commercial Civil Contracting</li>
            <li>Smart Soft-Close Modular Kitchen Fits</li>
            <li>Custom Joinery & Structural Paneling</li>
            <li>Integrated HVAC & Gypsum Ceiling Grids</li>
            <li>Smart Grid Electrification & Lighting</li>
            <li>BIM Coordinate Planning & Approvals</li>
          </ul>
        </div>

        {/* Contact & Newsletter Column */}
        <div className="lg:col-span-3 space-y-5">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#A39074] font-mono">Contact & News</h4>
          <div className="space-y-3 text-xs text-gray-400 font-sans">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#A39074] shrink-0" />
              <span>123, Build Arcade, Bandra Link Road, Mumbai, Maharashtra - 400050</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#A39074]" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#A39074]" />
              <span>info@mpconstruction.com</span>
            </div>
          </div>

          <div className="pt-2">
            <span className="text-[10px] text-gray-400 block mb-2 font-mono uppercase tracking-wide">Subscribe to updates</span>
            {subscribed ? (
              <div className="bg-[#EAE8E4] border border-[#E5E2DD] text-[#1A1A1A] p-2 text-[11px] rounded-none">
                Thank you! You are now subscribed to our luxury catalogs.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-1">
                <input
                  type="email"
                  required
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#2A2A2A] border border-[#E5E2DD]/10 text-white rounded-none px-3 py-2 text-xs focus:outline-none focus:border-[#A39074] flex-grow"
                />
                <button
                  type="submit"
                  className="bg-[#A39074] hover:bg-[#b0936c] text-white px-3.5 py-2 rounded-none transition-colors flex items-center justify-center shrink-0"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Copyright Rail */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 relative z-10 font-mono">
        <div>
          <span>© {new Date().getFullYear()} MP Construction. All Rights Reserved.</span>
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
          <span>|</span>
          <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
        </div>
        <button
          onClick={handleBackToTop}
          className="p-2 bg-[#2A2A2A] hover:bg-[#A39074] hover:text-white text-gray-400 rounded-none transition-all border border-[#E5E2DD]/10 flex items-center gap-1 group"
          title="Back to Top"
        >
          <span className="text-[9px] uppercase font-bold tracking-widest pl-1">Top</span>
          <ArrowUp className="w-3.5 h-3.5 group-hover:animate-bounce" />
        </button>
      </div>
    </footer>
  );
}
