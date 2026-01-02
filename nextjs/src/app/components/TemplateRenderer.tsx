import { Template } from '../types/template';
import { PostContent } from '../types/template';

interface TemplateRendererProps {
  template: Template;
  content: PostContent;
  scale?: number;
}

export function TemplateRenderer({ template, content, scale = 1 }: TemplateRendererProps) {
  const getBackgroundStyle = () => {
    if (template.backgroundType === 'gradient') {
      return { background: template.gradient };
    }
    if (template.backgroundType === 'image') {
      return {
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${template.imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      };
    }
    if (template.backgroundType === 'glassmorphism') {
      return {
        background: template.gradient,
        position: 'relative' as const
      };
    }
    return {};
  };

  const isStory = template.aspectRatio === 'vertical';
  const isTourismPromo = template.category === 'Tourism Promo';
  const isQuoteCard = template.category === 'Quote Cards';

  const containerClass = isStory
    ? 'w-[360px] h-[640px]'
    : 'w-[500px] h-[500px]';

  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-2xl"
      style={{
        ...getBackgroundStyle(),
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        fontFamily: content.fontFamily
      }}
    >
      <div className={`${containerClass} flex flex-col justify-between p-12 relative`}>
        {/* Glassmorphism overlay */}
        {template.backgroundType === 'glassmorphism' && (
          <div className="absolute inset-0 backdrop-blur-sm bg-white/10" />
        )}

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center flex-1">
          {/* Title */}
          <h1
            className="mb-6 leading-tight"
            style={{
              color: template.textColor,
              fontSize: isStory ? '3.5rem' : '3rem',
              textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
              letterSpacing: '-0.02em'
            }}
          >
            {content.title}
          </h1>

          {/* Description */}
          <p
            className="mb-8 leading-relaxed"
            style={{
              color: template.textColor,
              fontSize: isStory ? '1.25rem' : '1.5rem',
              opacity: 0.95,
              textShadow: '1px 1px 4px rgba(0,0,0,0.4)'
            }}
          >
            {content.description}
          </p>

          {/* CTA Button for Tourism Promo */}
          {isTourismPromo && (
            <button
              className="px-8 py-4 rounded-full transition-transform hover:scale-105 shadow-xl"
              style={{
                backgroundColor: template.accentColor,
                color: '#000',
                width: 'fit-content',
                fontSize: '1.125rem'
              }}
            >
              Book Now
            </button>
          )}

          {/* Quote decoration for Quote Cards */}
          {isQuoteCard && (
            <div
              className="text-9xl opacity-20 absolute top-0 left-0"
              style={{ color: template.accentColor }}
            >
              "
            </div>
          )}
        </div>

        {/* Hashtags */}
        <div className="relative z-10 mt-auto">
          <p
            className="opacity-90"
            style={{
              color: template.textColor,
              fontSize: '1.125rem',
              textShadow: '1px 1px 3px rgba(0,0,0,0.3)'
            }}
          >
            {content.hashtags}
          </p>
          
          {/* Decorative accent line */}
          <div
            className="h-1 w-20 mt-4 rounded-full"
            style={{ backgroundColor: template.accentColor }}
          />
        </div>
      </div>
    </div>
  );
}
