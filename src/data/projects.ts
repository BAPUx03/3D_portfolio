import work1 from '@/assets/work-1.jpg';
import work2 from '@/assets/work-2.jpg';
import work3 from '@/assets/work-3.jpg';
import work4 from '@/assets/work-4.jpg';

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  color: string;
  tags: string[];
  year: string;
  client?: string;
}

export const categories = [
  { id: 'all', label: 'All Work', color: '#00e5ff' },
  { id: 'video', label: 'Video Editing', color: '#00e5ff' },
  { id: 'motion', label: 'Motion Graphics', color: '#00ffcc' },
  { id: 'branding', label: 'Branding', color: '#9966cc' },
  { id: 'design', label: 'Graphic Design', color: '#ff66cc' },
  { id: 'social', label: 'Social Media', color: '#ffaa00' },
];

export const projects: Project[] = [
  {
    id: 'cinematic-brand-film',
    title: 'Cinematic Brand Film',
    category: 'video',
    image: work1,
    description: 'A cinematic brand story for a luxury automotive brand featuring dramatic visuals and emotional storytelling.',
    color: '#00e5ff',
    tags: ['Premiere Pro', 'After Effects', 'Color Grading'],
    year: '2025',
    client: 'Luxury Motors',
  },
  {
    id: 'premium-brand-identity',
    title: 'Premium Brand Identity',
    category: 'branding',
    image: work2,
    description: 'Complete visual identity for an emerging tech startup including logo, typography, and brand guidelines.',
    color: '#9966cc',
    tags: ['Illustrator', 'Photoshop', 'Figma'],
    year: '2025',
    client: 'TechVenture Inc',
  },
  {
    id: 'social-media-campaign',
    title: 'Social Media Campaign',
    category: 'motion',
    image: work3,
    description: 'Viral social media content that generated 2M+ views across platforms with dynamic motion graphics.',
    color: '#00ffcc',
    tags: ['After Effects', 'Premiere Pro', 'Instagram'],
    year: '2025',
    client: 'Viral Studios',
  },
  {
    id: 'film-poster-series',
    title: 'Film Poster Series',
    category: 'design',
    image: work4,
    description: 'Award-winning poster designs for independent films showcasing bold typography and visual metaphors.',
    color: '#ff66cc',
    tags: ['Photoshop', 'Illustrator', 'Typography'],
    year: '2024',
    client: 'Indie Films Co',
  },
  {
    id: 'product-launch-video',
    title: 'Product Launch Video',
    category: 'video',
    image: work1,
    description: 'High-energy product reveal video with 3D animations and kinetic typography for a tech launch.',
    color: '#00e5ff',
    tags: ['Premiere Pro', 'Cinema 4D', 'After Effects'],
    year: '2025',
    client: 'Apple Partner',
  },
  {
    id: 'music-video-edit',
    title: 'Music Video Edit',
    category: 'video',
    image: work3,
    description: 'Dynamic music video editing with seamless transitions, beat-synced cuts, and visual effects.',
    color: '#00e5ff',
    tags: ['Premiere Pro', 'DaVinci Resolve', 'VFX'],
    year: '2024',
    client: 'Universal Music',
  },
  {
    id: 'animated-logo-reveal',
    title: 'Animated Logo Reveal',
    category: 'motion',
    image: work2,
    description: 'Sleek 3D logo animation with particle effects and liquid motion for brand introduction.',
    color: '#00ffcc',
    tags: ['After Effects', 'Cinema 4D', 'Particular'],
    year: '2025',
    client: 'Nike Partner',
  },
  {
    id: 'restaurant-rebrand',
    title: 'Restaurant Rebrand',
    category: 'branding',
    image: work4,
    description: 'Complete restaurant identity overhaul including menu design, signage, and digital presence.',
    color: '#9966cc',
    tags: ['Illustrator', 'InDesign', 'Photography'],
    year: '2024',
    client: 'Gourmet Kitchen',
  },
  {
    id: 'youtube-thumbnails',
    title: 'YouTube Thumbnail Series',
    category: 'social',
    image: work1,
    description: 'Eye-catching thumbnail designs that increased click-through rates by 340% for a major creator.',
    color: '#ffaa00',
    tags: ['Photoshop', 'Figma', 'YouTube'],
    year: '2025',
    client: 'MrBeast Team',
  },
  {
    id: 'corporate-explainer',
    title: 'Corporate Explainer',
    category: 'motion',
    image: work2,
    description: 'Engaging 2D animated explainer video breaking down complex financial concepts simply.',
    color: '#00ffcc',
    tags: ['After Effects', 'Illustrator', 'Lottie'],
    year: '2024',
    client: 'Goldman Sachs',
  },
  {
    id: 'event-promo',
    title: 'Event Promo Video',
    category: 'video',
    image: work4,
    description: 'High-impact promotional video for a major music festival with drone footage integration.',
    color: '#00e5ff',
    tags: ['Premiere Pro', 'DaVinci Resolve', 'Drone'],
    year: '2025',
    client: 'Coachella',
  },
  {
    id: 'instagram-reels',
    title: 'Instagram Reels Pack',
    category: 'social',
    image: work3,
    description: 'Trendy Instagram Reels templates and edits optimized for maximum engagement and shares.',
    color: '#ffaa00',
    tags: ['After Effects', 'CapCut', 'Instagram'],
    year: '2025',
    client: 'Fashion Nova',
  },
];

export const getCategoryLabel = (categoryId: string): string => {
  const category = categories.find(c => c.id === categoryId);
  return category?.label || categoryId;
};

export const getCategoryColor = (categoryId: string): string => {
  const category = categories.find(c => c.id === categoryId);
  return category?.color || '#00e5ff';
};
