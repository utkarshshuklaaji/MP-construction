import { Service, Project, Testimonial, Designer } from './types';

export const services: Service[] = [
  {
    id: 'residential',
    title: 'Custom Home Construction',
    description: 'We build high-quality custom houses, villas, and modern bungalows from foundation to finish.',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    benefits: ['Architectural plans', 'Concrete framing', 'Quality materials', 'Turnkey handover']
  },
  {
    id: 'commercial',
    title: 'Commercial Contracting',
    description: 'We construct durable corporate offices, retail spaces, and commercial buildings.',
    iconName: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    benefits: ['Structural design', 'Safety compliance', 'HVAC integration', 'Layout planning']
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Fitting',
    description: 'We design and install modern modular kitchens with premium cabinets and storage.',
    iconName: 'Utensils',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    benefits: ['Soft-close drawers', 'Granite countertops', 'Smart pantry units', 'Appliance fitting']
  },
  {
    id: 'wardrobe',
    title: 'Bespoke Fit-out Solutions',
    description: 'We build custom walk-in closets, sliding doors, and wooden wall paneling.',
    iconName: 'Layers',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80',
    benefits: ['Timber frameworks', 'LED sensor lights', 'Glass sliding doors', 'Custom drawers']
  },
  {
    id: 'false-ceiling',
    title: 'Structural Ceilings & HVAC',
    description: 'We install premium gypsum, acoustic ceiling systems, and central ventilation.',
    iconName: 'Grid',
    image: 'https://images.unsplash.com/photo-1565538810844-1e1194fa0966?auto=format&fit=crop&w=800&q=80',
    benefits: ['Sound insulation', 'LED lighting grids', 'Timber ceilings', 'Clean air systems']
  },
  {
    id: 'lighting',
    title: 'Electrification & Automation',
    description: 'We set up secure wiring, automatic lighting controls, and safety grids.',
    iconName: 'Lightbulb',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
    benefits: ['Secure copper wiring', 'Automatic controls', 'Lighting layout', 'Circuit safety']
  },
  {
    id: 'furniture',
    title: 'Artisanal Joinery Works',
    description: 'We craft high-grade wood cabinets, custom doors, and hand-finished furniture.',
    iconName: 'Armchair',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    benefits: ['Teakwood doors', 'Stain-guard polish', 'Bespoke cabinets', 'Durable assembly']
  },
  {
    id: '3d-visualization',
    title: 'BIM & 3D Site Modeling',
    description: 'We create clear 3D architectural plans and digital tours before we start building.',
    iconName: 'Tv',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    benefits: ['3D digital tours', 'Accurate plans', 'Color tests', 'Instant feedback']
  }
];

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'The Zenith Luxury Penthouse',
    category: 'living',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    description: 'A modern high-rise apartment updated with walnut panels, minimal furniture, and a smart fireplace.',
    client: 'Aditya & Ritu Sen',
    location: 'Worli, Mumbai',
    year: '2025',
    size: '3,800 sq.ft.',
    duration: '4 Months',
    style: 'Modern Luxury',
    scope: ['Civil re-alignment', 'Warm indirect lights', 'Custom upholstery', 'Marble flooring'],
    materials: ['Italian Marble', 'Walnut Wood', 'Premium Fabrics', 'Smart Lighting']
  },
  {
    id: 'project-2',
    title: 'Serene Sanctuary Bedroom',
    category: 'bedroom',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    description: 'A cozy bedroom designed with soft beige colors, custom headboard, and hidden storage spaces.',
    client: 'Vikram & Natasha Khanna',
    location: 'Bandra West, Mumbai',
    year: '2025',
    size: '550 sq.ft.',
    duration: '3 Weeks',
    style: 'Minimalist',
    scope: ['Acoustic wall panels', 'Bed automation', 'Walk-in closet', 'Warm task lighting'],
    materials: ['Fluted MDF Panels', 'Linen Fabrics', 'Wool Rug', 'Automatic Curtains']
  },
  {
    id: 'project-3',
    title: 'The Culinary Atelier',
    category: 'kitchen',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'A spacious kitchen remodel featuring an 11-foot marble island and hidden storage cabinets.',
    client: 'Chef Tarun Kapoor',
    location: 'GK-II, New Delhi',
    year: '2026',
    size: '320 sq.ft.',
    duration: '6 Weeks',
    style: 'Modern Luxury',
    scope: ['Plumbing relocation', 'Modular cabinets', 'Waterfall island fitting', 'Safety circuits'],
    materials: ['Quartz Countertops', 'Matte Laminates', 'Soft-close Drawer Gears', 'Integrated Cooktop']
  },
  {
    id: 'project-4',
    title: 'Monarch Tech Headquarters',
    category: 'office',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    description: 'A modern corporate workspace with glass dividers, soundproof booths, and open desks.',
    client: 'Monarch Digital Solutions',
    location: 'Sector 62, Noida',
    year: '2025',
    size: '12,500 sq.ft.',
    duration: '6 Months',
    style: 'Industrial',
    scope: ['Zonal workstation plan', 'Acoustic ceiling grids', 'Pantry & kitchen construction', 'Water wall entry'],
    materials: ['Structural Steel', 'Microconcrete', 'Preserved Green Walls', 'Ergonomic Seating']
  },
  {
    id: 'project-5',
    title: 'The Azure Coast Villa',
    category: 'villa',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'A Mediterranean style beach house built with natural stone walls and a poolside lounge.',
    client: 'The Singhal Family',
    location: 'Alibaug, Maharashtra',
    year: '2026',
    size: '6,200 sq.ft.',
    duration: '8 Months',
    style: 'Scandinavian',
    scope: ['Exterior & interior match', 'Pergola & poolside deck', 'Double-height lounge', 'Outdoor furniture'],
    materials: ['Local Stone', 'Weatherproof Wood', 'Stucco Wall Textures', 'Aluminum Frames']
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Rohan & Priya Sharma',
    role: 'Homeowners',
    review: 'MP Construction built our home beautifully. The final construction matches the 3D plans we approved.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    location: 'Andheri, Mumbai',
    projectType: 'Custom Villa'
  },
  {
    id: 'test-2',
    name: 'Ananya Goel',
    role: 'Business Owner',
    review: 'We hired them for our office space. The building structure is solid, lighting is perfect, and they finished on schedule.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    location: 'Jubilee Hills, Hyderabad',
    projectType: 'Commercial Office'
  },
  {
    id: 'test-3',
    name: 'Devansh Singhania',
    role: 'VP, Monarch FinTech',
    review: 'They finished our corporate office exactly on time and stayed strictly within the approved budget. Great work.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    location: 'BKC, Mumbai',
    projectType: 'Corporate HQ'
  }
];

export const designers: Designer[] = [
  {
    id: 'des-1',
    name: 'Meera Patel',
    role: 'Principal Architect & Founder',
    experience: '12+ Years',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    specialty: 'Home Layouts & Approvals'
  },
  {
    id: 'des-2',
    name: 'Kabir Verma',
    role: 'Senior Site Engineer',
    experience: '8 Years',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    specialty: 'Site Execution & Safety Standards'
  },
  {
    id: 'des-3',
    name: 'Sana Khan',
    role: 'Lead MEP Coordinator',
    experience: '6 Years',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    specialty: 'Wiring grids & HVAC ventilation'
  }
];
