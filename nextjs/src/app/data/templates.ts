import { Template } from '../types/template';

export const templates: Template[] = [
  // Instagram Square (1-4)
  {
    id: 1,
    name: 'Sunset Vibes',
    category: 'Instagram Square',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 2,
    name: 'Beach Paradise',
    category: 'Instagram Square',
    aspectRatio: 'square',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1631535152690-ba1a85229136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bnNldCUyMHRyb3BpY2FsfGVufDF8fHx8MTc2NzI0NDUyMHww&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#ff6b9d'
  },
  {
    id: 3,
    name: 'Neon Dreams',
    category: 'Instagram Square',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    textColor: '#ffffff',
    accentColor: '#00f5ff'
  },
  {
    id: 4,
    name: 'Tropical Fusion',
    category: 'Instagram Square',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    textColor: '#1a1a1a',
    accentColor: '#ff6b35'
  },
  
  // Stories (5-8)
  {
    id: 5,
    name: 'City Lights',
    category: 'Stories',
    aspectRatio: 'vertical',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1513563326940-e76e4641069e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMG5pZ2h0fGVufDF8fHx8MTc2NzI0NDUyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 6,
    name: 'Glitch Effect',
    category: 'Stories',
    aspectRatio: 'vertical',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)',
    textColor: '#ffffff',
    accentColor: '#00ff9f'
  },
  {
    id: 7,
    name: 'Mountain View',
    category: 'Stories',
    aspectRatio: 'vertical',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjcyMTIzNDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#ff5e3a'
  },
  {
    id: 8,
    name: 'Bold Statement',
    category: 'Stories',
    aspectRatio: 'vertical',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)',
    textColor: '#ffffff',
    accentColor: '#ffe259'
  },
  
  // Carousel (9-12)
  {
    id: 9,
    name: 'Ocean Waves',
    category: 'Carousel',
    aspectRatio: 'square',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1754413941444-508fe968e845?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzJTIwdHJvcGljYWx8ZW58MXx8fHwxNzY3MjQ0NTIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#00d4ff'
  },
  {
    id: 10,
    name: 'Minimal Teal',
    category: 'Carousel',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #13547a 0%, #80d0c7 100%)',
    textColor: '#ffffff',
    accentColor: '#ff6b35'
  },
  {
    id: 11,
    name: 'Desert Sunset',
    category: 'Carousel',
    aspectRatio: 'square',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1684275749334-bc7bd3281f94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBsYW5kc2NhcGUlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzY3MTcwODA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#ffa500'
  },
  {
    id: 12,
    name: 'Duotone Orange',
    category: 'Carousel',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    textColor: '#1a1a1a',
    accentColor: '#4a5568'
  },
  
  // Quote Cards (13-15)
  {
    id: 13,
    name: 'Glass Morph',
    category: 'Quote Cards',
    aspectRatio: 'square',
    backgroundType: 'glassmorphism',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 14,
    name: 'Forest Quote',
    category: 'Quote Cards',
    aspectRatio: 'square',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBuYXR1cmV8ZW58MXx8fHwxNzY3MjAwMjYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#4ade80'
  },
  {
    id: 15,
    name: 'Gradient Glass',
    category: 'Quote Cards',
    aspectRatio: 'square',
    backgroundType: 'glassmorphism',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    textColor: '#ffffff',
    accentColor: '#00f5ff'
  },
  
  // Tourism Promo (16-20)
  {
    id: 16,
    name: 'Luxury Hotel',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1729717949780-46e511489c3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJlc29ydHxlbnwxfHx8fDE3NjcxNzA4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 17,
    name: 'Travel Asia',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1663255073574-30b6e5e7c4f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBkZXN0aW5hdGlvbiUyMGFzaWF8ZW58MXx8fHwxNzY3MjQ0NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#ff6b9d'
  },
  {
    id: 18,
    name: 'Book Now Gold',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 19,
    name: 'Beach Resort',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1631535152690-ba1a85229136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bnNldCUyMHRyb3BpY2FsfGVufDF8fHx8MTc2NzI0NDUyMHww&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 20,
    name: 'Adventure Awaits',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjcyMTIzNDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    textColor: '#ffffff',
    accentColor: '#ff5e3a'
  },

  // Additional Instagram Square (21-25)
  {
    id: 21,
    name: 'Midnight Blue',
    category: 'Instagram Square',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 22,
    name: 'Coral Sunset',
    category: 'Instagram Square',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)',
    textColor: '#ffffff',
    accentColor: '#1a1a1a'
  },
  {
    id: 23,
    name: 'Lavender Fields',
    category: 'Instagram Square',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
    textColor: '#1a1a1a',
    accentColor: '#667eea'
  },
  {
    id: 24,
    name: 'Emerald Green',
    category: 'Instagram Square',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 25,
    name: 'Golden Hour',
    category: 'Instagram Square',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    textColor: '#1a1a1a',
    accentColor: '#8b4513'
  },

  // Additional Stories (26-30)
  {
    id: 26,
    name: 'Aurora Borealis',
    category: 'Stories',
    aspectRatio: 'vertical',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #00c9ff 0%, #92fe9d 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 27,
    name: 'Purple Rain',
    category: 'Stories',
    aspectRatio: 'vertical',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 28,
    name: 'Fire & Ice',
    category: 'Stories',
    aspectRatio: 'vertical',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)',
    textColor: '#ffffff',
    accentColor: '#00f5ff'
  },
  {
    id: 29,
    name: 'Ocean Breeze',
    category: 'Stories',
    aspectRatio: 'vertical',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 30,
    name: 'Cherry Blossom',
    category: 'Stories',
    aspectRatio: 'vertical',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    textColor: '#1a1a1a',
    accentColor: '#d63384'
  },

  // Additional Carousel (31-35)
  {
    id: 31,
    name: 'Sunset Glow',
    category: 'Carousel',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    textColor: '#ffffff',
    accentColor: '#1a1a1a'
  },
  {
    id: 32,
    name: 'Electric Blue',
    category: 'Carousel',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 33,
    name: 'Forest Green',
    category: 'Carousel',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 34,
    name: 'Rose Gold',
    category: 'Carousel',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)',
    textColor: '#1a1a1a',
    accentColor: '#8b4513'
  },
  {
    id: 35,
    name: 'Cosmic Purple',
    category: 'Carousel',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    textColor: '#1a1a1a',
    accentColor: '#667eea'
  },

  // Additional Quote Cards (36-40)
  {
    id: 36,
    name: 'Minimalist White',
    category: 'Quote Cards',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    textColor: '#1a1a1a',
    accentColor: '#667eea'
  },
  {
    id: 37,
    name: 'Dark Elegance',
    category: 'Quote Cards',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 38,
    name: 'Soft Pink',
    category: 'Quote Cards',
    aspectRatio: 'square',
    backgroundType: 'glassmorphism',
    gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    textColor: '#1a1a1a',
    accentColor: '#d63384'
  },
  {
    id: 39,
    name: 'Ocean Depth',
    category: 'Quote Cards',
    aspectRatio: 'square',
    backgroundType: 'glassmorphism',
    gradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    textColor: '#ffffff',
    accentColor: '#00d4ff'
  },
  {
    id: 40,
    name: 'Warm Earth',
    category: 'Quote Cards',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    textColor: '#1a1a1a',
    accentColor: '#8b4513'
  },

  // Additional Tourism Promo (41-45)
  {
    id: 41,
    name: 'Tropical Escape',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 42,
    name: 'Mountain Peak',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 43,
    name: 'Desert Oasis',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    textColor: '#ffffff',
    accentColor: '#1a1a1a'
  },
  {
    id: 44,
    name: 'Coastal Vibes',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 45,
    name: 'Urban Night',
    category: 'Tourism Promo',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },

  // New Category: Business (46-50)
  {
    id: 46,
    name: 'Professional Blue',
    category: 'Business',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    textColor: '#ffffff',
    accentColor: '#ffd700'
  },
  {
    id: 47,
    name: 'Corporate Gray',
    category: 'Business',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
    textColor: '#ffffff',
    accentColor: '#3498db'
  },
  {
    id: 48,
    name: 'Modern Minimal',
    category: 'Business',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    textColor: '#1a1a1a',
    accentColor: '#667eea'
  },
  {
    id: 49,
    name: 'Tech Gradient',
    category: 'Business',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    textColor: '#ffffff',
    accentColor: '#00f5ff'
  },
  {
    id: 50,
    name: 'Executive Gold',
    category: 'Business',
    aspectRatio: 'square',
    backgroundType: 'gradient',
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    textColor: '#1a1a1a',
    accentColor: '#8b4513'
  }
];

export const defaultContent = {
  title: 'Discover Paradise',
  description: 'Experience the journey of a lifetime with breathtaking views',
  hashtags: '#travel #adventure #wanderlust',
  backgroundColor: '#667eea',
  fontFamily: 'Inter'
};

export const fontOptions = [
  'Inter',
  'Playfair Display',
  'Montserrat',
  'Roboto',
  'Lato',
  'Poppins'
];
