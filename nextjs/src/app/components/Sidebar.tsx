import { Template, TemplateCategory } from '../types/template';
import { templates } from '../data/templates';
import { PostContent } from '../types/template';

interface SidebarProps {
  selectedTemplateId: number;
  onSelectTemplate: (id: number) => void;
  content: PostContent;
}

export function Sidebar({ selectedTemplateId, onSelectTemplate, content }: SidebarProps) {
  const categories: TemplateCategory[] = [
    'Instagram Square',
    'Stories',
    'Carousel',
    'Quote Cards',
    'Tourism Promo'
  ];

  const getTemplatesByCategory = (category: TemplateCategory) => {
    return templates.filter(t => t.category === category);
  };

  const renderThumbnail = (template: Template) => {
    const getBackgroundStyle = () => {
      if (template.backgroundType === 'gradient') {
        return { background: template.gradient };
      }
      if (template.backgroundType === 'image') {
        return {
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${template.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        };
      }
      if (template.backgroundType === 'glassmorphism') {
        return { background: template.gradient };
      }
      return {};
    };

    const isSelected = template.id === selectedTemplateId;

    return (
      <button
        key={template.id}
        onClick={() => onSelectTemplate(template.id)}
        className={`
          relative rounded-xl overflow-hidden transition-all cursor-pointer
          ${isSelected ? 'ring-4 ring-purple-500 ring-offset-2 ring-offset-gray-900 scale-105' : 'hover:ring-2 hover:ring-purple-400 hover:scale-102'}
        `}
        style={{ ...getBackgroundStyle() }}
      >
        <div className="w-[200px] h-[280px] p-6 flex flex-col justify-between">
          {template.backgroundType === 'glassmorphism' && (
            <div className="absolute inset-0 backdrop-blur-sm bg-white/10" />
          )}
          
          <div className="relative z-10 flex flex-col h-full justify-center">
            <h3
              className="text-lg mb-2 line-clamp-2"
              style={{
                color: template.textColor,
                textShadow: '1px 1px 4px rgba(0,0,0,0.5)'
              }}
            >
              {content.title}
            </h3>
            <p
              className="text-xs opacity-80 line-clamp-2"
              style={{
                color: template.textColor,
                textShadow: '1px 1px 3px rgba(0,0,0,0.4)'
              }}
            >
              {content.description}
            </p>
          </div>
          
          <div className="relative z-10">
            <p
              className="text-xs opacity-70"
              style={{ color: template.textColor }}
            >
              {content.hashtags}
            </p>
          </div>
        </div>
        
        {isSelected && (
          <div className="absolute top-2 right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </button>
    );
  };

  return (
    <aside className="w-[300px] bg-gray-900 border-r border-gray-800 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-xl text-white mb-6">Templates</h2>
        
        <div className="space-y-8">
          {categories.map(category => {
            const categoryTemplates = getTemplatesByCategory(category);
            return (
              <div key={category}>
                <h3 className="text-sm text-gray-400 mb-4 uppercase tracking-wider">
                  {category}
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {categoryTemplates.map(template => renderThumbnail(template))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
