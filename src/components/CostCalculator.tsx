import React, { useState, useMemo } from 'react';
import { DollarSign, Cpu, Clock, HardHat, FileCheck, Layers } from 'lucide-react';
import { DesignStyle } from '../types';

interface CalculatorOption {
  id: string;
  label: string;
  basePricePerSqFt: number;
  defaultSize: number;
}

const ROOM_TYPES: CalculatorOption[] = [
  { id: 'full-home', label: 'Full Villa / Bungalow', basePricePerSqFt: 650, defaultSize: 2200 },
  { id: '3bhk', label: '3 BHK Premium Apartment', basePricePerSqFt: 550, defaultSize: 1500 },
  { id: '2bhk', label: '2 BHK Smart Apartment', basePricePerSqFt: 480, defaultSize: 1000 },
  { id: 'living', label: 'Luxury Living Room', basePricePerSqFt: 450, defaultSize: 450 },
  { id: 'kitchen', label: 'High-End Modular Kitchen', basePricePerSqFt: 750, defaultSize: 250 },
  { id: 'bedroom', label: 'Master Bedroom Suite', basePricePerSqFt: 400, defaultSize: 350 },
];

const THEMES: { id: DesignStyle; label: string; multiplier: number; desc: string; materials: string[] }[] = [
  {
    id: 'Modern Luxury',
    label: 'Modern Luxury',
    multiplier: 1.4,
    desc: 'Italian marble, custom metal profiles, walnut veneers, high-gloss finishes.',
    materials: ['Italian Carrara Marble', 'Walnut Wood Veneer', 'Gold Anodized Aluminium', 'Stain-guard Velvet']
  },
  {
    id: 'Minimalist',
    label: 'Sleek Minimalist',
    multiplier: 1.0,
    desc: 'Clean lines, hidden storage, handle-less cabinets, matte textures, soft neutral tones.',
    materials: ['PU Matte Paints', 'Concealed Handles', 'Quartz Stone', 'Eco-friendly Linen']
  },
  {
    id: 'Scandinavian',
    label: 'Warm Scandinavian',
    multiplier: 1.1,
    desc: 'Light birch wood, cozy rugs, botanical accents, layered lighting, organic textures.',
    materials: ['White Birch Veneer', 'Organic Jute', 'Terrazzo Tiles', 'Diffused Soft LEDs']
  },
  {
    id: 'Industrial Rustic',
    label: 'Industrial Bold',
    multiplier: 1.25,
    desc: 'Exposed structural beams, micro-concrete finishes, black powder metals, leather trims.',
    materials: ['Micro-concrete Screed', 'Powder-coated Black MS', 'Reclaimed Pine Wood', 'Genuine Leather Trims']
  }
];

const SCOPE_ITEMS = [
  { id: 'ceiling', label: 'False Ceiling & Cove Lights', multiplier: 0.12, icon: 'Grid', desc: 'Gypsum layered ceiling with premium warm dimmable lighting' },
  { id: 'flooring', label: 'Italian Marble/Wooden Flooring', multiplier: 0.20, icon: 'Square', desc: 'Laying high-gloss marble or premium seasoned hardwood' },
  { id: 'kitchen-fitting', label: 'Modular Kitchen Premium Soft-Close', multiplier: 0.25, icon: 'Flame', desc: 'Blum drawer setups, luxury pullouts, custom pantry tower' },
  { id: 'wardrobe', label: 'Premium Sliding Wardrobes', multiplier: 0.18, icon: 'Layers', desc: 'Automated LED drawers, glass tinted doors, soft-close sliding' },
  { id: 'smart-automation', label: 'Smart Home Automation & Security', multiplier: 0.10, icon: 'Cpu', desc: 'Smart switches, automated motor curtains, voice-controlled mood scenarios' },
  { id: 'civil-plumbing', label: 'Civil Alterations & Luxury Plumbing', multiplier: 0.15, icon: 'Wrench', desc: 'Wall demolition, plumbing lines shift, elite rain shower fixtures' }
];

interface CostCalculatorProps {
  onPreFillBooking: (details: { roomType: string; estimatedBudget: string }) => void;
}

export default function CostCalculator({ onPreFillBooking }: CostCalculatorProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('3bhk');
  const [selectedThemeId, setSelectedThemeId] = useState<DesignStyle>('Modern Luxury');
  const [size, setSize] = useState<number>(1500);
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['ceiling', 'flooring', 'wardrobe']);

  // Sync size when room type changes to default
  const handleRoomChange = (id: string) => {
    setSelectedRoomId(id);
    const matched = ROOM_TYPES.find(r => r.id === id);
    if (matched) {
      setSize(matched.defaultSize);
    }
  };

  const handleScopeToggle = (id: string) => {
    setSelectedScopes(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Calculations
  const calculations = useMemo(() => {
    const room = ROOM_TYPES.find(r => r.id === selectedRoomId) || ROOM_TYPES[1];
    const theme = THEMES.find(t => t.id === selectedThemeId) || THEMES[0];

    // Base cost calculation
    const rawBaseCost = size * room.basePricePerSqFt;

    // Apply theme multiplier
    const themeAdjustedCost = rawBaseCost * theme.multiplier;

    // Scope modifiers
    let scopeMultiplierSum = 1.0;
    selectedScopes.forEach(scId => {
      const matchedScope = SCOPE_ITEMS.find(s => s.id === scId);
      if (matchedScope) {
        scopeMultiplierSum += matchedScope.multiplier;
      }
    });

    const finalCost = Math.round(themeAdjustedCost * scopeMultiplierSum);

    // Approximate timeline in weeks
    const timelineWeeks = Math.max(3, Math.ceil((size / 350) + (selectedScopes.length * 1.2)));

    // Indian formatting helper
    const formatINR = (num: number) => {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(num);
    };

    return {
      finalCost,
      formattedCost: formatINR(finalCost),
      timelineWeeks,
      recommendedMaterials: theme.materials,
      luxuryLevel: Math.round(Math.min(100, 30 + (theme.multiplier * 30) + (selectedScopes.length * 8)))
    };
  }, [selectedRoomId, selectedThemeId, size, selectedScopes]);

  return (
    <div className="bg-[#1A1A1A] border border-[#E5E2DD]/15 rounded-none overflow-hidden p-6 md:p-10 shadow-none">
      <div className="mb-8">
        <span className="text-[#A39074] text-xs font-bold tracking-widest uppercase block mb-2">Estimate Generator</span>
        <h3 className="text-3xl font-display text-white font-light tracking-tight">Interactive Cost Estimator</h3>
        <p className="text-neutral-400 text-xs mt-2 max-w-2xl">
          Empower your space transformation dreams with our instant calculator. Toggle real-time design attributes and structural items to view instant estimates and timelines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        {/* Left Interactive Panel */}
        <div className="lg:col-span-7 space-y-8">
          {/* Room Selection */}
          <div>
            <label className="text-white text-xs font-bold tracking-wider uppercase block mb-3">1. Select Layout or Area Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {ROOM_TYPES.map(room => (
                <button
                  key={room.id}
                  onClick={() => handleRoomChange(room.id)}
                  className={`p-3.5 text-xs text-left rounded-none border transition-all duration-300 ${
                    selectedRoomId === room.id
                      ? 'bg-[#A39074] border-[#A39074] text-white font-semibold'
                      : 'bg-[#181818] border-neutral-800 text-neutral-300 hover:border-[#A39074]/30 hover:bg-[#1f1f1f]'
                  }`}
                >
                  <span className="block font-medium truncate">{room.label}</span>
                  <span className={`block mt-1 text-[10px] ${selectedRoomId === room.id ? 'text-white/80' : 'text-neutral-500'}`}>
                    Avg. {room.defaultSize} sq.ft.
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Slider */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-white text-xs font-bold tracking-wider uppercase">2. Adjust Carpet Area (Sq.Ft.)</label>
              <span className="text-[#A39074] font-mono font-semibold text-base">{size} sq.ft.</span>
            </div>
            <input
              type="range"
              min="150"
              max="6000"
              step="50"
              value={size}
              onChange={(e) => setSize(parseInt(e.target.value))}
              className="w-full accent-[#A39074] bg-neutral-800 h-2 rounded-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-500 font-mono mt-1">
              <span>150 SQ.FT.</span>
              <span>3,000 SQ.FT.</span>
              <span>6,000 SQ.FT.</span>
            </div>
          </div>

          {/* Theme Selection */}
          <div>
            <label className="text-white text-xs font-bold tracking-wider uppercase block mb-3">3. Choose Aesthetics & Finish Grade</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {THEMES.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => setSelectedThemeId(theme.id)}
                  className={`p-4 text-left rounded-none border transition-all duration-300 ${
                    selectedThemeId === theme.id
                      ? 'bg-[#A39074]/10 border-[#A39074] text-white shadow-none'
                      : 'bg-[#181818] border-neutral-800 text-neutral-300 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-xs tracking-wide uppercase text-white">{theme.label}</span>
                    <span className="text-[10px] bg-neutral-800 text-[#A39074] px-2 py-0.5 rounded-none border border-neutral-700 font-mono">
                      x{theme.multiplier}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">{theme.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Scope Checklist */}
          <div>
            <label className="text-white text-xs font-bold tracking-wider uppercase block mb-3">4. Custom Scope Inclusions</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SCOPE_ITEMS.map(scope => {
                const isActive = selectedScopes.includes(scope.id);
                return (
                  <button
                    key={scope.id}
                    onClick={() => handleScopeToggle(scope.id)}
                    className={`p-3.5 text-left rounded-none border flex gap-3 transition-all duration-300 items-start ${
                      isActive
                        ? 'bg-neutral-800/80 border-[#A39074]/40 text-white'
                        : 'bg-[#181818] border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <div className={`mt-0.5 w-4.5 h-4.5 rounded-none border flex items-center justify-center transition-all ${
                      isActive ? 'bg-[#A39074] border-[#A39074] text-white' : 'border-neutral-700'
                    }`}>
                      {isActive && (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-white leading-none mb-1">{scope.label}</span>
                      <span className="block text-[10px] text-neutral-400 leading-snug">{scope.desc}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Estimation Result Panel */}
        <div className="lg:col-span-5 bg-[#181818] border border-neutral-800 rounded-none p-6 flex flex-col justify-between shadow-none relative overflow-hidden">
          <div className="space-y-6 relative z-10">
            <div className="border-b border-neutral-800 pb-4">
              <span className="text-[#A39074] text-[10px] font-mono tracking-widest uppercase block mb-1">Estimated Capital</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl md:text-4xl font-sans font-light text-white tracking-tight">{calculations.formattedCost}</span>
                <span className="text-neutral-500 text-xs font-medium font-mono">INR*</span>
              </div>
              <span className="text-[10px] text-neutral-500 mt-1 block">*(Excludes local taxes. Custom plans differ)</span>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-neutral-900/60 p-3 rounded-none border border-neutral-800">
                <div className="flex items-center gap-2 text-[#A39074] mb-1.5">
                  <Clock className="w-4 h-4" />
                  <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-400">Timeline</span>
                </div>
                <span className="text-base text-white font-sans font-medium">{calculations.timelineWeeks} Weeks</span>
              </div>

              <div className="bg-neutral-900/60 p-3 rounded-none border border-neutral-800">
                <div className="flex items-center gap-2 text-[#A39074] mb-1.5">
                  <Layers className="w-4 h-4" />
                  <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-400">Luxury Level</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-base text-white font-sans font-medium">{calculations.luxuryLevel}%</span>
                  <span className="text-[9px] text-neutral-500 uppercase">Premium</span>
                </div>
              </div>
            </div>

            {/* Recommended Materials */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <HardHat className="w-4 h-4 text-[#A39074]" />
                <span className="text-xs text-white font-medium">Recommended Premium Materials</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {calculations.recommendedMaterials.map((mat, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-[#A39074]/10 text-[#A39074] border border-[#A39074]/20 px-2.5 py-1 rounded-none font-medium"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            {/* Inclusions summary */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#A39074]" />
                <span className="text-xs text-white font-medium">Included Scopes ({selectedScopes.length})</span>
              </div>
              <ul className="text-[11px] text-neutral-400 space-y-1 pl-6 list-disc">
                <li>Material and Craftsmanship guarantee</li>
                <li>Comprehensive 3D visualizations and blueprint plans</li>
                <li>Dedicated Site Supervisor and Interior Architect</li>
                {selectedScopes.map(id => {
                  const scope = SCOPE_ITEMS.find(s => s.id === id);
                  return scope ? <li key={id}>{scope.label}</li> : null;
                })}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-neutral-800/80 relative z-10">
            <button
              onClick={() => {
                const roomLabel = ROOM_TYPES.find(r => r.id === selectedRoomId)?.label || '3 BHK';
                onPreFillBooking({
                  roomType: `${roomLabel} (${selectedThemeId})`,
                  estimatedBudget: calculations.formattedCost
                });
              }}
              className="w-full bg-[#A39074] hover:bg-[#b0936c] text-white py-3.5 rounded-none font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-none"
            >
              <DollarSign className="w-4 h-4" />
              Lock Estimate & Book Survey
            </button>
            <p className="text-[10px] text-center text-neutral-500 mt-2.5">
              Clicking locks this config and fills your details in the form.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
