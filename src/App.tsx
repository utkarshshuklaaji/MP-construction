import React, { useState, useRef, useEffect } from 'react';
import {
  Compass,
  Star,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Heart,
  Calendar,
  Users,
  Compass as CompassIcon,
  HelpCircle,
  Play,
  Hammer,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import * as Icons from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import CostCalculator from './components/CostCalculator';
import MoodboardCreator from './components/MoodboardCreator';
import ConsultationScheduler from './components/ConsultationScheduler';
import ProjectLightbox from './components/ProjectLightbox';

import { services, projects, testimonials, designers } from './data';
import { Project } from './types';

// Dynamic Icon rendering helper to load icons safely from lucide-react
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Compass className={className} />;
  return <IconComponent className={className} />;
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Sliding Hero Carousel State
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
      title: "Modern Custom Villa",
      location: "Mumbai, MH",
      stat: "Turnkey Handover"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      title: "Minimalist House Facade",
      location: "Pune, MH",
      stat: "Premium Framing"
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      title: "Architectural Cladding",
      location: "Bengaluru, KA",
      stat: "Strong Foundation"
    },
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      title: "Steel & Concrete Frames",
      location: "Delhi NCR",
      stat: "Quality Materials"
    }
  ];

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // States to hold parameters passed between calculator/moodboard and scheduler booking form
  const [preFillRoom, setPreFillRoom] = useState<string>('');
  const [preFillBudget, setPreFillBudget] = useState<string>('');
  const [preFillMoodboard, setPreFillMoodboard] = useState<string>('');

  // Interactive Construction Phase State & Data
  const [activePhase, setActivePhase] = useState<'foundation' | 'framing' | 'conduits' | 'handover'>('foundation');

  const progressPhases = [
    {
      id: 'foundation' as const,
      label: 'Foundation',
      title: 'Excavation & Foundations',
      desc: 'Deep foundation drilling and concrete casting for strong building structures.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
      stat: '01 / CIVIL'
    },
    {
      id: 'framing' as const,
      label: 'Structural',
      title: 'Seismic Column Framing',
      desc: 'Concrete pillars, steel frames, and heavy load-bearing beams.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
      stat: '02 / FRAMING'
    },
    {
      id: 'conduits' as const,
      label: 'Utility MEP',
      title: 'HVAC & MEP Grid Conduits',
      desc: 'Under-slab pipes, secure power grids, and central ventilation.',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
      stat: '03 / SYSTEMS'
    },
    {
      id: 'handover' as const,
      label: 'Handover',
      title: 'Bespoke Finished Homes',
      desc: 'Finished walls, marble floors, wood paneling, and clean turnkey delivery.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      stat: '04 / FINISH'
    }
  ];

  const currentPhaseData = progressPhases.find(p => p.id === activePhase) || progressPhases[0];

  // Refs for smooth navigation scrolling
  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    services: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    estimator: useRef<HTMLDivElement>(null),
    moodboard: useRef<HTMLDivElement>(null),
    testimonials: useRef<HTMLDivElement>(null),
    contact: useRef<HTMLDivElement>(null),
  };

  // Safe scroll driver
  const handleScrollToSection = (id: string) => {
    setActiveSection(id);
    const targetRef = (sectionRefs as any)[id];
    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Cross-component coordination: lock estimates/palette and scroll straight to scheduler
  const handlePreFillBooking = (details: { roomType: string; estimatedBudget: string }) => {
    setPreFillRoom(details.roomType);
    setPreFillBudget(details.estimatedBudget);
    
    // Smooth scroll down to scheduler booking form
    handleScrollToSection('contact');
  };

  const handleAttachMoodboard = (moodboardText: string) => {
    setPreFillMoodboard(moodboardText);
    handleScrollToSection('contact');
  };

  const handleClearPreFills = () => {
    setPreFillRoom('');
    setPreFillBudget('');
    setPreFillMoodboard('');
  };

  // Filters projects based on selected active tab
  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] font-sans selection:bg-[#A39074]/30 selection:text-neutral-900 overflow-x-hidden antialiased">
      
      {/* Universal Sticky Header */}
      <Header onScrollToSection={handleScrollToSection} activeSection={activeSection} />

      {/* --- HERO SECTION --- */}
      <section
        id="home"
        ref={sectionRefs.home}
        className="relative bg-[#1A1A1A] text-white pt-24 pb-20 md:py-32 px-4 sm:px-6 md:px-12 overflow-hidden"
      >
        {/* Decorative backdrop gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#A39074]/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neutral-900 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          
          {/* Hero text panel */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-none bg-white/5 border border-white/10 text-[#A39074] text-xs font-semibold uppercase tracking-widest leading-none">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Building Your Vision</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-light tracking-tight leading-tight">
                QUALITY <br />
                <span className="text-[#A39074] relative inline-block font-bold">
                  CONSTRUCTION
                  <span className="absolute left-0 bottom-1 w-full h-[2px] bg-[#A39074]/30"></span>
                </span>
              </h1>
              <p className="text-neutral-400 text-xs md:text-sm leading-relaxed max-w-xl font-sans">
                We construct custom houses, commercial buildings, and modern spaces. We focus on high-quality materials, expert design, and on-time delivery.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => handleScrollToSection('projects')}
                className="bg-[#A39074] hover:bg-white hover:text-neutral-950 text-white font-bold text-xs tracking-widest uppercase py-4 px-8 rounded-none transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore Our Work
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleScrollToSection('contact')}
                className="bg-transparent hover:bg-white/5 text-white font-bold text-xs tracking-widest uppercase py-4 px-8 rounded-none transition-all duration-300 border border-white/20 hover:border-white/40"
              >
                Book Consultation
              </button>
            </div>

            {/* Micro scroll down prompt */}
            <div className="pt-4 flex items-center gap-3 text-neutral-500 text-xs">
              <div className="w-6 h-10 rounded-full border border-neutral-800 flex justify-center p-1">
                <div className="w-1 h-2 bg-[#A39074] rounded-full animate-bounce"></div>
              </div>
              <span className="font-mono tracking-wider uppercase text-[10px]">Scroll to learn more</span>
            </div>
          </div>

          {/* Hero Sliding Carousel & Floating Stats */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-none overflow-hidden shadow-none border border-white/10 aspect-square sm:aspect-[4/3] lg:aspect-[3/4] bg-neutral-900 group">
              {/* Slide Images */}
              {heroSlides.map((slide, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    idx === currentHeroSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover brightness-90 transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
              
              {/* Elegant Bottom Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 pointer-events-none"></div>

              {/* Slide Text Description */}
              <div className="absolute bottom-4 left-4 right-20 z-20 flex flex-col pointer-events-none">
                <span className="text-[9px] font-mono text-[#A39074] font-bold uppercase tracking-widest">
                  {heroSlides[currentHeroSlide].stat}
                </span>
                <h4 className="text-sm font-display text-white font-light tracking-wide mt-1 truncate">
                  {heroSlides[currentHeroSlide].title}
                </h4>
                <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
                  {heroSlides[currentHeroSlide].location}
                </p>
              </div>

              {/* Sliding Controls */}
              <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-[#1A1A1A]/95 border border-white/10 p-1.5 z-20 shadow-lg">
                <button 
                  onClick={() => setCurrentHeroSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length)}
                  className="hover:bg-white/10 text-white hover:text-[#A39074] transition-all p-1"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-[9px] font-mono text-neutral-400 tracking-wider px-1">
                  {currentHeroSlide + 1}/{heroSlides.length}
                </span>
                <button 
                  onClick={() => setCurrentHeroSlide(prev => (prev + 1) % heroSlides.length)}
                  className="hover:bg-white/10 text-white hover:text-[#A39074] transition-all p-1"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Small Survey Live Badge */}
              <span className="absolute top-4 right-4 bg-white/95 text-neutral-900 font-mono text-[9px] uppercase font-bold px-2.5 py-1 border border-[#E5E2DD] z-20">
                Premium Showcase
              </span>
            </div>

            {/* Absolute overlaying stats cards */}
            <div className="absolute -bottom-6 -left-6 sm:bottom-6 sm:-left-12 bg-white text-[#1A1A1A] border border-[#E5E2DD] rounded-none p-5 shadow-none space-y-3.5 max-w-[240px] hidden sm:block z-20">
              <div className="flex gap-3 items-center">
                <div className="w-9 h-9 rounded-none bg-[#A39074]/10 border border-[#A39074]/30 flex items-center justify-center">
                  <Star className="w-4.5 h-4.5 text-[#A39074]" />
                </div>
                <div>
                  <span className="block text-xl font-sans font-light leading-none">10+ Years</span>
                  <span className="text-[10px] text-neutral-500 uppercase font-mono mt-0.5 block">Designing Trust</span>
                </div>
              </div>
              <div className="flex gap-3 items-center border-t border-[#E5E2DD] pt-3">
                <div className="w-9 h-9 rounded-none bg-[#A39074]/10 border border-[#A39074]/30 flex items-center justify-center">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#A39074]" />
                </div>
                <div>
                  <span className="block text-xl font-sans font-light leading-none">500+</span>
                  <span className="text-[10px] text-neutral-500 uppercase font-mono mt-0.5 block">Completed Works</span>
                </div>
              </div>
            </div>

            {/* Secondary Floating Card */}
            <div className="absolute -top-6 -right-6 bg-[#1A1A1A]/90 backdrop-blur-md text-white border border-white/10 rounded-none p-4 shadow-none max-w-[170px] text-center hidden md:block z-20">
              <span className="block text-2xl font-sans font-light text-[#A39074]">99%</span>
              <span className="text-[9px] text-neutral-400 uppercase tracking-widest font-semibold font-mono block mt-1">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- VALUE PILLARS STRIP --- */}
      <section className="bg-[#1A1A1A] text-white border-y border-neutral-800 py-10 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {[
            { title: 'Quality Materials', icon: 'ShieldCheck', desc: 'Sourced from trusted wood and marble suppliers.' },
            { title: 'Innovative Designs', icon: 'Sparkles', desc: 'Custom 3D walkthroughs before starting.' },
            { title: 'Expert Architects', icon: 'Users', desc: 'Built under experienced engineers.' },
            { title: 'Strict Timelines', icon: 'Clock', desc: 'On-time delivery guaranteed.' }
          ].map((pillar, idx) => (
            <div key={idx} className="space-y-2.5">
              <div className="flex items-center gap-2 text-[#A39074]">
                <DynamicIcon name={pillar.icon} className="w-5 h-5" />
                <h3 className="font-sans text-xs uppercase tracking-wider font-bold text-white">{pillar.title}</h3>
              </div>
              <p className="text-neutral-400 text-xs leading-relaxed max-w-[220px]">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- ABOUT US SECTION --- */}
      <section
        id="about"
        ref={sectionRefs.about}
        className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-white border-b border-[#E5E2DD]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Dynamic Visual Site Progress Selector */}
          <div className="lg:col-span-6 space-y-5">
            <span className="text-neutral-400 text-[10px] font-mono tracking-widest uppercase block">Interactive Builder Feed</span>
            
            <div className="relative rounded-none overflow-hidden shadow-none border border-[#E5E2DD] aspect-[4/3] group bg-neutral-900">
              <img
                src={currentPhaseData.image}
                alt={currentPhaseData.title}
                className="w-full h-full object-cover transition-all duration-700 brightness-95 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Luxury Text Info Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                <span className="text-[#A39074] font-mono font-bold text-[9px] uppercase tracking-wider">{currentPhaseData.stat}</span>
                <h4 className="text-white text-base font-display font-light mt-1">{currentPhaseData.title}</h4>
                <p className="text-neutral-300 text-[11px] leading-relaxed mt-1.5 max-w-md hidden sm:block">
                  {currentPhaseData.desc}
                </p>
              </div>

              {/* Small Phase Indicator badge */}
              <span className="absolute top-4 right-4 bg-white/95 text-neutral-900 font-mono text-[9px] uppercase font-bold px-2.5 py-1 border border-[#E5E2DD]">
                Live Survey Reference
              </span>
            </div>

            {/* Selector tabs row */}
            <div className="grid grid-cols-4 gap-2 bg-[#F9F8F6] p-1.5 border border-[#E5E2DD]">
              {progressPhases.map((phase) => (
                <button
                  key={phase.id}
                  onClick={() => setActivePhase(phase.id)}
                  className={`py-2 text-center text-[10px] sm:text-xs font-mono tracking-tight transition-all duration-300 ${
                    activePhase === phase.id
                      ? 'bg-[#A39074] text-white font-bold'
                      : 'bg-white text-neutral-600 hover:text-neutral-900 border border-[#E5E2DD] hover:border-neutral-400'
                  }`}
                >
                  {phase.label}
                </button>
              ))}
            </div>
          </div>

          {/* About us text details */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8">
            <div className="space-y-3">
              <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block">About Our Team</span>
              <h2 className="text-3xl md:text-4xl font-display text-neutral-900 font-light tracking-tight">
                We Build With Precision, <br />
                You Live With Comfort
              </h2>
            </div>
 
            <div className="space-y-4 text-neutral-600 text-xs sm:text-sm leading-relaxed">
              <p>
                We provide high-quality building and architectural design services. We work closely with you to match your needs, using durable materials, strong structural engineering, and professional finishing.
              </p>
              <p>
                Whether you need a custom home construction, corporate office contracting, or modular kitchen fittings, our expert team ensures on-time completion with high standards of safety and aesthetics.
              </p>
            </div>

            {/* Interactive bullets */}
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-neutral-800 font-sans">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#A39074]" />
                <span>Certified Teakwood Crafts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#A39074]" />
                <span>Italian Marble Laying</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#A39074]" />
                <span>Häfele Soft-Close Units</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#A39074]" />
                <span>Lutron Smart Automation</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => handleScrollToSection('contact')}
                className="bg-[#1A1A1A] hover:bg-[#A39074] text-white font-bold text-xs tracking-widest uppercase px-8 py-3.5 rounded-none transition-all duration-300 shadow-none flex items-center justify-center gap-2"
              >
                Know More About Us
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section
        id="services"
        ref={sectionRefs.services}
        className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-[#F9F8F6] border-t border-[#E5E2DD]"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Section header copy */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block">Our Capabilities</span>
            <h2 className="text-3xl md:text-4xl font-display text-neutral-900 font-light tracking-tight">
              Our Services
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm">
              We provide complete building and custom design services under a single timeline. Explore our areas of expertise:
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white border border-[#E5E2DD] rounded-none overflow-hidden shadow-none hover:border-[#A39074]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Service Image Header */}
                  <div className="relative overflow-hidden aspect-[16/10] bg-neutral-100 border-b border-[#E5E2DD]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-neutral-950/10 group-hover:bg-neutral-950/20 transition-colors"></div>
                    {/* Floating Icon */}
                    <div className="absolute bottom-3 left-3 w-8 h-8 rounded-none bg-white text-[#A39074] border border-[#E5E2DD] flex items-center justify-center shadow-sm">
                      <DynamicIcon name={service.iconName} className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="text-sm font-bold text-neutral-900 font-sans tracking-wide leading-none">{service.title}</h3>
                    <p className="text-neutral-500 text-[11px] leading-relaxed font-sans">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Hover list inclusions */}
                <div className="px-5 pb-5 pt-3 border-t border-[#E5E2DD] space-y-1">
                  <span className="text-[9px] uppercase font-bold tracking-wider font-mono text-[#A39074]">Includes</span>
                  <ul className="space-y-0.5">
                    {service.benefits.slice(0, 2).map((benefit, bIdx) => (
                      <li key={bIdx} className="text-[10px] text-neutral-600 truncate flex items-center gap-1.5">
                        <span className="w-1 h-1 bg-[#A39074] rounded-full shrink-0"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PORTFOLIO GALLERY SECTION --- */}
      <section
        id="projects"
        ref={sectionRefs.projects}
        className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-white"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block">Our Projects</span>
            <h2 className="text-3xl md:text-4xl font-display text-neutral-900 font-light tracking-tight">
              Featured Projects
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm">
              Explore our recently completed custom construction and interior design projects. Click a card to view details.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold tracking-wider uppercase font-mono">
            {[
              { label: 'All Projects', id: 'all' },
              { label: 'Living Room', id: 'living' },
              { label: 'Bedroom', id: 'bedroom' },
              { label: 'Modular Kitchen', id: 'kitchen' },
              { label: 'Executive Office', id: 'office' },
              { label: 'Coastal Villa', id: 'villa' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4.5 py-2.5 rounded-none border transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-[#A39074] border-[#A39074] text-white font-bold shadow-none'
                    : 'bg-white text-neutral-600 border-[#E5E2DD] hover:border-neutral-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="bg-white border border-[#E5E2DD] rounded-none overflow-hidden shadow-none hover:border-[#A39074]/50 cursor-pointer transition-all duration-300 group flex flex-col justify-between"
              >
                {/* Image panel */}
                <div className="relative overflow-hidden aspect-[4/3] bg-neutral-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent"></div>
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 bg-white/95 text-neutral-950 font-mono font-bold text-[9px] uppercase px-2.5 py-1 rounded-none border border-[#E5E2DD] shadow-none">
                    {project.category}
                  </span>
                </div>

                {/* Copy panel */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[#A39074] text-[10px] font-bold uppercase tracking-widest block font-mono">
                      {project.style}
                    </span>
                    <h3 className="text-base font-sans text-neutral-900 font-light leading-tight group-hover:text-[#A39074] transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  
                  <p className="text-neutral-500 text-xs font-sans leading-relaxed truncate">
                    {project.description}
                  </p>

                  <div className="flex justify-between items-center border-t border-[#E5E2DD] pt-4 text-[11px] font-mono font-medium text-neutral-400">
                    <span>Size: <strong className="text-neutral-700">{project.size}</strong></span>
                    <span className="text-[#A39074] font-semibold hover:underline flex items-center gap-1 group/btn">
                      View details
                      <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Inspiration Lookbook Slider */}
          <div className="pt-10 pb-4 space-y-6">
            <div className="flex items-center justify-between border-b border-[#E5E2DD] pb-3">
              <div>
                <span className="text-[#A39074] text-[10px] font-mono tracking-widest uppercase block">Visual Catalog</span>
                <h3 className="text-base font-display text-neutral-900 uppercase font-bold tracking-tight">Material & Structural Lookbook</h3>
              </div>
              <span className="text-[10px] text-neutral-400 font-mono hidden sm:inline">Swipe or scroll horizontally to explore materials →</span>
            </div>
            
            {/* Horizontal Scroll Area */}
            <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin scrollbar-thumb-neutral-200 scrollbar-track-transparent">
              {[
                { title: 'Statuario Marble', type: 'FLOORING & CLADDING', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80' },
                { title: 'Teak Joinery', type: 'ARTISANAL CABINETRY', img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80' },
                { title: 'Seismic Columns', type: 'CIVIL STRUCTURAL FRAME', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80' },
                { title: 'Lutron Lighting', type: 'SMART AUTOMATION & GRID', img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80' },
                { title: 'Minimalist Fluted Oak', type: 'BESPOKE WALL LINING', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80' },
                { title: 'Modern Facade Structural', type: 'GLASS & TIMBER FACADES', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80' }
              ].map((slide, sIdx) => (
                <div key={sIdx} className="min-w-[240px] sm:min-w-[280px] snap-start bg-neutral-50 border border-[#E5E2DD] p-2 flex flex-col group">
                  <div className="relative overflow-hidden aspect-[4/3] bg-neutral-100">
                    <img
                      src={slide.img}
                      alt={slide.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="pt-3 pb-1 px-1 flex flex-col justify-between">
                    <span className="text-[8px] font-mono font-bold text-[#A39074] tracking-widest">{slide.type}</span>
                    <span className="text-xs font-semibold text-neutral-800 font-sans mt-0.5">{slide.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 text-center">
            <button
              onClick={() => handleScrollToSection('contact')}
              className="bg-[#1A1A1A] hover:bg-[#A39074] text-white font-bold text-xs tracking-widest uppercase px-10 py-4 rounded-none transition-all duration-300 inline-flex items-center gap-2"
            >
              View All Projects
              <Hammer className="w-4 h-4 text-[#A39074]" />
            </button>
          </div>
        </div>
      </section>

      {/* --- DESIGN STUDIO INTERACTIVE SUITE (COST ESTIMATOR & MOODBOARD) --- */}
      <section
        id="estimator"
        ref={sectionRefs.estimator}
        className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-[#1A1A1A] text-white relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#A39074]/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          
          {/* Bento-styled intro block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block">Interactive Suite</span>
              <h2 className="text-3xl md:text-4xl font-display text-white font-light tracking-tight">
                Cost Calculator & Moodboard
              </h2>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-xl">
                Use our interactive digital tools to plan your budget, select materials, and calculate costs instantly.
              </p>
            </div>
            
            {/* Split Switcher helper */}
            <div className="lg:col-span-6 flex gap-3 lg:justify-end">
              <button
                onClick={() => handleScrollToSection('estimator')}
                className="bg-[#A39074] hover:bg-white hover:text-[#1A1A1A] text-white font-bold text-xs tracking-wider uppercase px-5 py-3 rounded-none shadow-none transition-all duration-300"
              >
                Estimate Pricing
              </button>
              <button
                onClick={() => handleScrollToSection('moodboard')}
                className="bg-[#1A1A1A] text-white border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900 font-bold text-xs tracking-wider uppercase px-5 py-3 rounded-none transition-all duration-300"
              >
                Design Moodboard
              </button>
            </div>
          </div>

          {/* Cost Calculator Section */}
          <div className="border-t border-neutral-800 pt-12">
            <CostCalculator onPreFillBooking={handlePreFillBooking} />
          </div>

          {/* Moodboard section separator */}
          <div id="moodboard" ref={sectionRefs.moodboard} className="border-t border-neutral-800 pt-20">
            <MoodboardCreator onAttachMoodboard={handleAttachMoodboard} />
          </div>

        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section
        id="testimonials"
        ref={sectionRefs.testimonials}
        className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-[#F9F8F6] border-b border-[#E5E2DD]"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-display text-neutral-900 font-light tracking-tight">
              What Our Clients Say
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm">
              Read about the experiences of our clients who built their homes and offices with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-white border border-[#E5E2DD] rounded-none p-6 shadow-none flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Rating */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#A39074] text-[#A39074]" />
                    ))}
                  </div>
                  <p className="text-neutral-600 text-xs sm:text-sm italic leading-relaxed">
                    "{test.review}"
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E2DD] flex items-center gap-3.5">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-10 h-10 rounded-none object-cover border border-[#E5E2DD]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="block text-xs font-bold text-neutral-900 leading-none">{test.name}</span>
                    <span className="text-[10px] text-neutral-400 mt-1 block font-mono">{test.role} | {test.location}</span>
                    <span className="text-[9px] text-[#A39074] font-mono tracking-wider font-semibold uppercase mt-0.5 block">{test.projectType}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- OUR DESIGNERS --- */}
      <section className="py-20 px-4 sm:px-6 md:px-12 bg-white border-b border-[#E5E2DD]">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-display text-neutral-900 font-light tracking-tight">
              Meet Our Team
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm">
              Our projects are designed and built by certified site engineers and registered structural architects.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {designers.map((des) => (
              <div
                key={des.id}
                className="bg-[#F9F8F6] border border-[#E5E2DD] rounded-none overflow-hidden p-5 shadow-none hover:border-[#A39074]/50 transition-all text-center space-y-4"
              >
                <div className="w-24 h-24 rounded-none overflow-hidden mx-auto border border-[#E5E2DD] relative">
                  <img
                    src={des.avatar}
                    alt={des.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-neutral-900">{des.name}</h3>
                  <span className="text-[10px] text-neutral-400 block font-mono uppercase tracking-wide">{des.role}</span>
                  <span className="text-[10px] text-[#A39074] block font-semibold">{des.experience} Experience</span>
                </div>

                <div className="pt-2 border-t border-[#E5E2DD]">
                  <span className="text-[10px] text-neutral-500 block">SPECIALTY</span>
                  <span className="text-xs text-neutral-800 font-medium block mt-0.5">{des.specialty}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- SCHEDULER & BOOKING (CONTACT US) --- */}
      <section
        id="contact"
        ref={sectionRefs.contact}
        className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-[#F9F8F6] border-b border-[#E5E2DD] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#A39074]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <ConsultationScheduler
            preFilledRoomType={preFillRoom}
            preFilledBudget={preFillBudget}
            preFilledMoodboard={preFillMoodboard}
            onClearPreFill={handleClearPreFills}
          />
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 px-4 sm:px-6 md:px-12 bg-white border-b border-[#E5E2DD]">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block">FAQ</span>
            <h2 className="text-3xl font-display text-neutral-900 font-light tracking-tight">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'What is the payment schedule for projects?',
                a: 'We follow a milestone-based payment structure: 10% on architectural plans, 30% on foundation, 30% on brickwork & structure, 20% on plumbing & electrical systems, and 10% on final handover.'
              },
              {
                q: 'Are initial site surveys and budget estimates free?',
                a: 'Yes, our initial site survey consultations and material cost estimates are free.'
              },
              {
                q: 'Do you handle local municipal building permits?',
                a: 'Yes, we manage all local municipal approvals, building permits, and clearance papers before we start construction.'
              },
              {
                q: 'What structural warranties do you provide?',
                a: 'We provide a 10-year structural stability guarantee on foundation and framing, and a 5-year warranty on joinery, cabinets, and custom interiors.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-[#F9F8F6] rounded-none p-5 border border-[#E5E2DD]">
                <div className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded-none bg-[#A39074]/15 flex items-center justify-center text-[#A39074] shrink-0 mt-0.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug">{faq.q}</h3>
                    <p className="text-neutral-500 text-xs mt-2.5 leading-relaxed font-sans">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Universal Footer */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Portfolio Lightbox overlay */}
      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </div>
  );
}
