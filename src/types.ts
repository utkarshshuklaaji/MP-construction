export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Will map to a Lucide icon dynamically
  image: string;
  benefits: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'living' | 'bedroom' | 'kitchen' | 'office' | 'villa' | 'commercial';
  image: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  client: string;
  location: string;
  year: string;
  size: string;
  duration: string;
  style: string;
  scope: string[];
  materials: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  avatar: string;
  location: string;
  projectType: string;
}

export interface Designer {
  id: string;
  name: string;
  role: string;
  experience: string;
  avatar: string;
  specialty: string;
}

export interface ConsultationBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  roomType: string;
  budgetRange: string;
  preferredDate: string;
  preferredTime: string;
  designerId: string;
  notes?: string;
}

export type DesignStyle = 'Modern Luxury' | 'Minimalist' | 'Scandinavian' | 'Classic Victorian' | 'Industrial Rustic';

export interface MoodboardSelection {
  style: DesignStyle;
  primaryColor: string;
  secondaryColor: string;
  material: string;
  furnitureType: string;
  lightingType: string;
}
