import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { PropertyPanel } from './components/PropertyPanel';
import { Toolbar } from './components/Toolbar';
import { TemplateRenderer } from './components/TemplateRenderer';
import { TemplatesGallery } from './components/TemplatesGallery';
import { templates, defaultContent } from './data/templates';
import { PostContent } from './types/template';
import { Toaster, toast } from 'sonner';

type View = 'editor' | 'gallery';

export default function App() {
  const [view, setView] = useState<View>('editor');
  const [selectedTemplateId, setSelectedTemplateId] = useState(1);
  const [content, setContent] = useState<PostContent>(defaultContent);

  const selectedTemplate = templates.find(t => t.id === selectedTemplateId) || templates[0];

  const handleNewPost = () => {
    setSelectedTemplateId(1);
    setContent(defaultContent);
    toast.success('New post created!');
  };

  const handleGenerateVariations = () => {
    const variations = [
      { ...content, title: 'Adventure Awaits You' },
      { ...content, title: 'Escape to Paradise' },
      { ...content, title: 'Your Dream Vacation' }
    ];
    
    const randomVariation = variations[Math.floor(Math.random() * variations.length)];
    setContent(randomVariation);
    toast.success('Generated new variation!');
  };

  if (view === 'gallery') {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors">
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--toast-background, #1f2937)',
              color: 'var(--toast-color, #fff)',
              border: '1px solid var(--toast-border, #374151)'
            }
          }}
        />
        
        <Header onNewPost={handleNewPost} onViewChange={setView} currentView={view} />
        <TemplatesGallery />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors">
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--toast-background, #1f2937)',
            color: 'var(--toast-color, #fff)',
            border: '1px solid var(--toast-border, #374151)'
          }
        }}
      />
      
      <Header onNewPost={handleNewPost} onViewChange={setView} currentView={view} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          selectedTemplateId={selectedTemplateId}
          onSelectTemplate={setSelectedTemplateId}
          content={content}
        />
        
        <Canvas template={selectedTemplate} content={content} />
        
        <PropertyPanel content={content} onContentChange={setContent} />
      </div>

      {/* Hidden renderer for export */}
      <div className="fixed -left-[9999px] -top-[9999px]">
        <div data-template-renderer>
          <TemplateRenderer template={selectedTemplate} content={content} scale={1} />
        </div>
      </div>
      
      <Toolbar
        template={selectedTemplate}
        content={content}
        onGenerateVariations={handleGenerateVariations}
      />
    </div>
  );
}
