import React, { useState } from 'react';
import { Palette, Layers, Sparkles, Check, Download } from 'lucide-react';
import { DesignStyle } from '../types';

interface MoodboardPalette {
  name: string;
  colors: string[]; // hex or color codes
  colorNames: string[];
}

interface VibePreset {
  style: DesignStyle;
  description: string;
  palettes: MoodboardPalette[];
  materials: string[];
  furniture: string[];
  lighting: string[];
}

const VIBE_PRESETS: VibePreset[] = [
  {
    style: 'Modern Luxury',
    description: 'Bespoke elegance. Features high-contrast marble, luxury warm woods, and precious metal details.',
    palettes: [
      { name: 'Gilded Onyx', colors: ['#1A1A1A', '#A39074', '#FFFFFF', '#ECE3D5'], colorNames: ['Pitch Black', 'Champagne Gold', 'Carrara White', 'Warm Alabaster'] },
      { name: 'Royal Emerald', colors: ['#0A2E24', '#A39074', '#D1C2A5', '#F5F5F3'], colorNames: ['Deep Forest', 'Brushed Gold', 'Soft Taupe', 'Premium Chalk'] }
    ],
    materials: ['Statuario Italian Marble', 'Dark Walnut Veneer', 'Brushed Brass Inlays'],
    furniture: ['Cream Bouclé Sofa', 'Marble Coffee Table', 'Velvet Accent Chair'],
    lighting: ['Pendant Chandelier', 'Concealed LED Cove Lights', 'Warm Brass Sconces']
  },
  {
    style: 'Minimalist',
    description: 'Calming, neat, and clutter-free. Focuses on pure geometry, organic textures, and absolute utility.',
    palettes: [
      { name: 'Warm Charcoal', colors: ['#2B2B2A', '#7A7571', '#D4D0C9', '#F9F8F6'], colorNames: ['Charcoal Gray', 'Muted Silt', 'Light Greige', 'Pure Bone'] },
      { name: 'Desert Clay', colors: ['#8C6354', '#D4B895', '#EFE9E1', '#FFFFFF'], colorNames: ['Terracotta Clay', 'Warm Sand', 'Soft Cream', 'Absolute White'] }
    ],
    materials: ['Seamless Microconcrete', 'Matte White Polyurethane', 'Natural Raw Oak'],
    furniture: ['Low-profile Linen Sectional', 'Monolithic Plinth Table', 'Sleek Rimless Shelves'],
    lighting: ['Recessed Spotlights', 'Indirect Floor Washer', 'Slim Magnetic Tracks']
  },
  {
    style: 'Scandinavian',
    description: 'Inviting, light, and cozy. Emphasizes soft natural light, light wood timbers, and lush botanical accents.',
    palettes: [
      { name: 'Sage & Timber', colors: ['#7A8D80', '#EAE0D5', '#D6C5B3', '#FFFFFF'], colorNames: ['Muted Sage', 'Light Timber', 'Woven Cord', 'Soft Daybreak'] },
      { name: 'Nordic Sky', colors: ['#3F5866', '#E4DFD9', '#C3BDB3', '#F4F7F6'], colorNames: ['Slate Blue', 'Oatmeal Tweed', 'Flaxen Fiber', 'Pure Ice'] }
    ],
    materials: ['Blonde Birch Timbers', 'Moroccan Terrazzo', 'Textured Soft Plasters'],
    furniture: ['Light Oak Woven Armchair', 'Curved Sandstone Sofa', 'Floating Timber Credenza'],
    lighting: ['Paper Pendant Lantern', 'Diffused Corner Lamps', 'Slatted Wood Sconces']
  }
];

interface MoodboardCreatorProps {
  onAttachMoodboard: (moodboardText: string) => void;
}

export default function MoodboardCreator({ onAttachMoodboard }: MoodboardCreatorProps) {
  const [selectedVibe, setSelectedVibe] = useState<VibePreset>(VIBE_PRESETS[0]);
  const [selectedPaletteIdx, setSelectedPaletteIdx] = useState<number>(0);
  const [selectedMaterial, setSelectedMaterial] = useState<string>(VIBE_PRESETS[0].materials[0]);
  const [selectedFurniture, setSelectedFurniture] = useState<string>(VIBE_PRESETS[0].furniture[0]);
  const [selectedLighting, setSelectedLighting] = useState<string>(VIBE_PRESETS[0].lighting[0]);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const activePalette = selectedVibe.palettes[selectedPaletteIdx] || selectedVibe.palettes[0];

  const handleVibeChange = (vibe: VibePreset) => {
    setSelectedVibe(vibe);
    setSelectedPaletteIdx(0);
    setSelectedMaterial(vibe.materials[0]);
    setSelectedFurniture(vibe.furniture[0]);
    setSelectedLighting(vibe.lighting[0]);
    setIsSaved(false);
  };

  const handleSaveMoodboard = () => {
    const summaryText = `Moodboard Vibe: ${selectedVibe.style} | Palette: ${activePalette.name} (${activePalette.colors.join(', ')}) | Material: ${selectedMaterial} | Furniture: ${selectedFurniture} | Lighting: ${selectedLighting}`;
    onAttachMoodboard(summaryText);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="bg-[#1A1A1A] border border-[#E5E2DD]/15 rounded-none p-6 md:p-10 shadow-none relative">
      <div className="mb-8">
        <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block mb-2">Design Workspace</span>
        <h3 className="text-3xl font-display text-white font-light tracking-tight">Interactive Moodboard Creator</h3>
        <p className="text-neutral-400 text-xs mt-2 max-w-2xl">
          Unleash your architectural vision. Curate your custom color story, structural flooring materials, signature lighting conduits, and custom details. Watch your spatial collage develop live!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Left Control Panel */}
        <div className="lg:col-span-6 space-y-6">
          {/* Vibe Presets */}
          <div>
            <label className="text-white text-xs font-bold tracking-wider uppercase block mb-3">1. Select Aesthetic Vibe</label>
            <div className="flex flex-col gap-2.5">
              {VIBE_PRESETS.map((vibe, idx) => (
                <button
                  key={idx}
                  onClick={() => handleVibeChange(vibe)}
                  className={`p-4 rounded-none border text-left transition-all duration-300 ${
                    selectedVibe.style === vibe.style
                      ? 'bg-[#A39074]/10 border-[#A39074] text-white shadow-none'
                      : 'bg-[#181818] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                  }`}
                >
                  <span className="font-sans font-bold text-xs uppercase tracking-wider text-white block mb-1">{vibe.style}</span>
                  <span className="text-[11px] text-neutral-400 leading-relaxed block">{vibe.description}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Color Palettes */}
          <div>
            <label className="text-white text-xs font-bold tracking-wider uppercase block mb-3">2. Choose Color Palette</label>
            <div className="grid grid-cols-2 gap-3">
              {selectedVibe.palettes.map((pal, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedPaletteIdx(idx);
                    setIsSaved(false);
                  }}
                  className={`p-3 rounded-none border text-left transition-all ${
                    selectedPaletteIdx === idx
                      ? 'bg-neutral-800 border-[#A39074]'
                      : 'bg-[#181818] border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <span className="text-[11px] font-semibold text-white block mb-2">{pal.name}</span>
                  <div className="flex gap-1.5">
                    {pal.colors.map((color, cIdx) => (
                      <div
                        key={cIdx}
                        className="w-5 h-5 rounded-none border border-neutral-800 shadow-inner"
                        style={{ backgroundColor: color }}
                        title={pal.colorNames[cIdx]}
                      />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Materials */}
          <div>
            <label className="text-white text-xs font-bold tracking-wider uppercase block mb-2.5">3. Signature Material Focus</label>
            <div className="flex flex-wrap gap-2">
              {selectedVibe.materials.map((mat, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedMaterial(mat);
                    setIsSaved(false);
                  }}
                  className={`px-3.5 py-2 text-[11px] font-medium rounded-none border transition-all ${
                    selectedMaterial === mat
                      ? 'bg-[#A39074] text-white border-[#A39074] font-semibold'
                      : 'bg-[#181818] text-neutral-300 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  {mat}
                </button>
              ))}
            </div>
          </div>

          {/* Furniture */}
          <div>
            <label className="text-white text-xs font-bold tracking-wider uppercase block mb-2.5">4. Core Furniture Anchor</label>
            <div className="flex flex-wrap gap-2">
              {selectedVibe.furniture.map((furn, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedFurniture(furn);
                    setIsSaved(false);
                  }}
                  className={`px-3.5 py-2 text-[11px] font-medium rounded-none border transition-all ${
                    selectedFurniture === furn
                      ? 'bg-[#A39074] text-white border-[#A39074] font-semibold'
                      : 'bg-[#181818] text-neutral-300 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  {furn}
                </button>
              ))}
            </div>
          </div>

          {/* Lighting */}
          <div>
            <label className="text-white text-xs font-bold tracking-wider uppercase block mb-2.5">5. Signature Lighting Style</label>
            <div className="flex flex-wrap gap-2">
              {selectedVibe.lighting.map((light, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedLighting(light);
                    setIsSaved(false);
                  }}
                  className={`px-3.5 py-2 text-[11px] font-medium rounded-none border transition-all ${
                    selectedLighting === light
                      ? 'bg-[#A39074] text-white border-[#A39074] font-semibold'
                      : 'bg-[#181818] text-neutral-300 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  {light}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Live Collage Render */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div className="bg-[#181818] border border-neutral-800 rounded-none p-6 shadow-none relative overflow-hidden flex-grow flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2 text-white">
                <Palette className="w-4 h-4 text-[#A39074]" />
                <span className="text-xs font-bold uppercase tracking-wider">Live Collage Canvas</span>
              </div>
              <span className="text-[10px] bg-neutral-800 text-neutral-400 border border-neutral-700 px-2 py-0.5 rounded-none font-mono">
                {selectedVibe.style}
              </span>
            </div>

            {/* Simulated Material Collage */}
            <div className="grid grid-cols-12 gap-4 flex-grow items-center justify-center min-h-[220px]">
              {/* Main color block */}
              <div
                className="col-span-5 h-36 rounded-none shadow-none border border-white/5 relative group overflow-hidden flex flex-col justify-end p-3 transition-transform duration-500 hover:scale-[1.02]"
                style={{ backgroundColor: activePalette.colors[0] }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <span className="text-white font-mono text-[9px] tracking-wide relative z-10 truncate">{activePalette.colorNames[0]}</span>
              </div>

              {/* Texture Circles & Side stack */}
              <div className="col-span-7 grid grid-cols-2 gap-3">
                {/* Secondary color block */}
                <div
                  className="h-16 rounded-none border border-white/5 p-2 flex flex-col justify-end relative"
                  style={{ backgroundColor: activePalette.colors[1] }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <span className="text-white font-mono text-[8px] relative z-10 truncate">{activePalette.colorNames[1]}</span>
                </div>

                {/* Accent color block */}
                <div
                  className="h-16 rounded-none border border-white/5 p-2 flex flex-col justify-end relative"
                  style={{ backgroundColor: activePalette.colors[2] }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <span className="text-neutral-900 font-mono text-[8px] font-bold relative z-10 truncate" style={{ color: activePalette.colors[0] }}>
                    {activePalette.colorNames[2]}
                  </span>
                </div>

                {/* Micro block */}
                <div
                  className="h-16 rounded-none border border-white/5 p-2 flex flex-col justify-end relative"
                  style={{ backgroundColor: activePalette.colors[3] }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <span className="text-neutral-700 font-mono text-[8px] relative z-10 truncate">{activePalette.colorNames[3]}</span>
                </div>

                {/* Material Texture Preview */}
                <div className="h-16 rounded-none bg-neutral-900 border border-neutral-800 p-2 flex flex-col justify-center items-center text-center">
                  <Layers className="w-3.5 h-3.5 text-[#A39074] mb-1" />
                  <span className="text-[9px] text-neutral-300 leading-tight font-medium truncate w-full px-1">{selectedMaterial}</span>
                </div>
              </div>
            </div>

            {/* List of elements summary */}
            <div className="mt-6 pt-4 border-t border-neutral-800/80 space-y-2">
              <div className="grid grid-cols-3 gap-2 text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                <span>Material</span>
                <span>Furniture</span>
                <span>Lighting</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs text-white font-medium">
                <span className="truncate" title={selectedMaterial}>{selectedMaterial}</span>
                <span className="truncate" title={selectedFurniture}>{selectedFurniture}</span>
                <span className="truncate" title={selectedLighting}>{selectedLighting}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              onClick={handleSaveMoodboard}
              className={`flex-1 py-3 px-4 rounded-none font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                isSaved
                  ? 'bg-emerald-600 text-white'
                  : 'bg-neutral-800 hover:bg-neutral-700 text-[#A39074] border border-[#A39074]/30'
              }`}
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4" />
                  Moodboard Attached!
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Attach to Consultation
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
