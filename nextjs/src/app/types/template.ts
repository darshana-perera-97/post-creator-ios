export type TemplateCategory = 
  | 'Instagram Square' 
  | 'Stories' 
  | 'Carousel' 
  | 'Quote Cards' 
  | 'Tourism Promo';

export interface Template {
  id: number;
  name: string;
  category: TemplateCategory;
  aspectRatio: 'square' | 'vertical' | 'horizontal';
  backgroundType: 'gradient' | 'image' | 'glassmorphism';
  gradient?: string;
  imageUrl?: string;
  textColor: string;
  accentColor?: string;
}

export interface PostContent {
  title: string;
  description: string;
  hashtags: string;
  backgroundColor: string;
  fontFamily: string;
}
