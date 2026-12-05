import { Vertical, VerticalMeta } from '../types';

export const VERTICALS: Record<Vertical, VerticalMeta> = {
  'creative-design': {
    id: 'creative-design',
    label: 'Creative & Design',
    shortLabel: 'Creative',
    color: '#A855F7', // Soft Purple
    lightBg: 'rgba(168, 85, 247, 0.12)',
    categories: ['Creative Agency', 'Design Studio', 'Independent Designer'],
    icon: 'Sparkles',
  },
  'hospitality-nightlife': {
    id: 'hospitality-nightlife',
    label: 'Hospitality & Nightlife',
    shortLabel: 'Hospitality',
    color: '#EC4899', // Soft Pink
    lightBg: 'rgba(236, 72, 153, 0.12)',
    categories: ['Cafe', 'Bar & Pub', 'Resto-Bar'],
    icon: 'Wine',
  },
  'culture-spaces': {
    id: 'culture-spaces',
    label: 'Culture & Spaces',
    shortLabel: 'Culture',
    color: '#10B981', // Mint Green
    lightBg: 'rgba(16, 185, 129, 0.12)',
    categories: ['Concept Space'],
    icon: 'Compass',
  },
};

export const ALL_CATEGORIES = [
  'Creative Agency',
  'Design Studio',
  'Independent Designer',
  'Cafe',
  'Bar & Pub',
  'Resto-Bar',
  'Concept Space',
] as const;
