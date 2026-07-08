import React from 'react';
import { X, MapPin, Calendar, Layers, CheckCircle2, Sliders } from 'lucide-react';
import { Project } from '../types';
import BeforeAfterSlider from './BeforeAfterSlider';

interface ProjectLightboxProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/90 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-5xl bg-white rounded-none overflow-hidden shadow-none border border-[#E5E2DD] max-h-[90vh] flex flex-col lg:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2.5 bg-black/60 hover:bg-[#A39074] rounded-none text-white transition-all duration-300"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Interactive Before / After Slider */}
        <div className="w-full lg:w-3/5 bg-neutral-950 flex flex-col justify-center p-4 md:p-6 border-b lg:border-b-0 lg:border-r border-[#E5E2DD]">
          <div className="mb-4">
            <span className="text-[#A39074] text-[10px] font-mono tracking-widest uppercase block">Interactive Transformation</span>
            <h4 className="text-white font-display text-lg font-light mt-1">{project.title}</h4>
          </div>
          
          <BeforeAfterSlider
            beforeImage={project.beforeImage}
            afterImage={project.afterImage}
            beforeLabel="Before Construction"
            afterLabel="Bespoke Design Finished"
          />
          <p className="text-[11px] text-neutral-400 mt-3 text-center flex items-center justify-center gap-1.5 font-sans">
            <Sliders className="w-3 h-3 text-[#A39074]" />
            Slide the handle horizontally to compare raw space versus our finished luxury design.
          </p>
        </div>

        {/* Right Side: Specifications & Details */}
        <div className="w-full lg:w-2/5 p-6 md:p-8 overflow-y-auto max-h-[40vh] lg:max-h-[90vh] space-y-6">
          <div>
            <span className="text-[#A39074] text-[10px] font-bold tracking-widest uppercase bg-[#A39074]/10 border border-[#A39074]/30 px-3 py-1 rounded-none">
              {project.style}
            </span>
            <h3 className="text-2xl font-display text-neutral-900 font-light tracking-tight mt-3">{project.title}</h3>
            <div className="flex items-center gap-1.5 text-neutral-500 text-xs mt-2 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#A39074]" />
              <span>{project.location}</span>
            </div>
          </div>

          <p className="text-neutral-600 text-xs leading-relaxed font-sans border-t border-neutral-100 pt-4">
            {project.description}
          </p>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 gap-4 border-t border-b border-neutral-100 py-4 text-xs">
            <div>
              <span className="text-neutral-400 block uppercase font-mono tracking-wide text-[10px]">Client</span>
              <span className="text-neutral-800 font-bold">{project.client}</span>
            </div>
            <div>
              <span className="text-neutral-400 block uppercase font-mono tracking-wide text-[10px]">Area Size</span>
              <span className="text-neutral-800 font-bold">{project.size}</span>
            </div>
            <div>
              <span className="text-neutral-400 block uppercase font-mono tracking-wide text-[10px]">Duration</span>
              <span className="text-neutral-800 font-bold">{project.duration}</span>
            </div>
            <div>
              <span className="text-neutral-400 block uppercase font-mono tracking-wide text-[10px]">Project Year</span>
              <span className="text-neutral-800 font-bold flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#A39074]" />
                {project.year}
              </span>
            </div>
          </div>

          {/* Scope of Work */}
          <div className="space-y-2">
            <span className="text-neutral-700 text-xs font-bold uppercase tracking-wider block">Completed Scope</span>
            <ul className="space-y-1.5 pl-0.5">
              {project.scope.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-neutral-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Material Specs */}
          <div className="space-y-2.5">
            <span className="text-neutral-700 text-xs font-bold uppercase tracking-wider block flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#A39074]" />
              Material Palette Details
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.materials.map((mat, idx) => (
                <span
                  key={idx}
                  className="text-[10px] bg-[#F9F8F6] text-neutral-700 border border-[#E5E2DD] px-2.5 py-1 rounded-none font-medium"
                >
                  {mat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
