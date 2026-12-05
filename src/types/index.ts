export type Vertical = 'creative-design' | 'hospitality-nightlife' | 'culture-spaces';

export type Category = 
  | 'Creative Agency'
  | 'Design Studio'
  | 'Independent Designer'
  | 'Cafe'
  | 'Bar & Pub'
  | 'Resto-Bar'
  | 'Concept Space';

export type AccessType = 'walk-in' | 'by-appointment' | 'remote-hybrid';

export type VerificationStatus = 'verified' | 'direct-contact' | 'public-listing';

export interface ContactPerson {
  name: string;
  role: string;
  email?: string;
  instagram?: string;
  linkedin?: string;
}

export interface DirectoryEntity {
  id: string;
  name: string;
  vertical: Vertical;
  category: Category;
  tagline: string;
  description: string;
  tags: string[];
  area: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  googlePlaceId?: string;
  accessType: AccessType;
  leadership: ContactPerson[];
  channels: {
    phone?: string;
    email?: string;
    website?: string;
    instagram?: string;
    portfolio?: string;
  };
  verificationStatus: VerificationStatus;
  featured?: boolean;
  rating?: number;
  userRatingCount?: number;
  openingHours?: string[];
  googleMapsUri?: string;
  whatsapp?: string;
  insiderTip?: string;
  source?: 'curated' | 'live-google-places';
}

export type ViewMode = 'grid' | 'split-map' | 'list';

export type SortOption = 'featured' | 'name' | 'area';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'error';
}

export interface VerticalMeta {
  id: Vertical;
  label: string;
  shortLabel: string;
  color: string;
  lightBg: string;
  categories: Category[];
  icon: string;
}
