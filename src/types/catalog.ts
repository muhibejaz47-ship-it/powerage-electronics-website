export type PageRoute =
  | 'home'
  | 'about'
  | 'products'
  | 'product-detail'
  | 'brands'
  | 'projects'
  | 'contact';

export type CategoryId =
  | 'industrial-ups'
  | 'domestic-ups'
  | 'online-ups'
  | 'voltage-stabilizers'
  | 'solar-systems'
  | 'solar-inverters'
  | 'batteries'
  | 'ats'
  | 'pdu'
  | 'power-conditioning'
  | 'line-conditioners';

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  indexLabel: string;
  featuredImage?: string;
}

export interface Brand {
  id: string;
  name: string;
  tagline: string;
  description: string;
  featured: boolean;
  logoImage?: string;
  wordmarkColor: string;
  accentColor: string;
  countryOrigin?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  model: string;
  categories: CategoryId[];
  primaryCategory: CategoryId;
  images: string[];
  description: string;
  specs: ProductSpec[];
  availability: 'In Stock' | 'Available on Order' | 'Contact for Availability';
  price?: string;
  featured?: boolean;
  isUserAdded?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Exhibition & Showcase' | 'Industrial Supply' | 'Data Center & Rack Power' | 'Energy Storage';
  location: string;
  summary: string;
  image: string;
  details: string[];
}
