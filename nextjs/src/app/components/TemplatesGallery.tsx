import { useState, useRef, useEffect } from 'react';
import { templates, defaultContent } from '../data/templates';
import { TemplateRenderer } from './TemplateRenderer';
import { Template, PostContent } from '../types/template';
import { Download, Grid, LayoutGrid } from 'lucide-react';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';
import { createRoot, Root } from 'react-dom/client';

export function TemplatesGallery() {
  const [content] = useState<PostContent>(defaultContent);
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const downloadContainerRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<Root | null>(null);

  useEffect(() => {
    // Create a hidden container for downloads
    const container = document.createElement('div');
    container.id = 'download-container';
    container.style.position = 'fixed';
    container.style.left = '-9999px';
    container.style.top = '0';
    container.style.width = '500px';
    container.style.height = '500px';
    document.body.appendChild(container);
    downloadContainerRef.current = container;
    rootRef.current = createRoot(container);

    return () => {
      if (rootRef.current) {
        rootRef.current.unmount();
      }
      if (downloadContainerRef.current && downloadContainerRef.current.parentNode) {
        downloadContainerRef.current.parentNode.removeChild(downloadContainerRef.current);
      }
    };
  }, []);

  const handleDownload = async (template: Template) => {
    try {
      setDownloadingId(template.id);
      toast.loading(`Downloading ${template.name}...`);

      if (!downloadContainerRef.current || !rootRef.current) {
        throw new Error('Download container not initialized');
      }

      const container = downloadContainerRef.current;
      container.style.width = template.aspectRatio === 'vertical' ? '360px' : '500px';
      container.style.height = template.aspectRatio === 'vertical' ? '640px' : '500px';

      // Render the template
      rootRef.current.render(
        <TemplateRenderer template={template} content={content} scale={1} />
      );

      // Wait for render and images to load
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Find the rendered element
      const renderedElement = container.querySelector('.relative.rounded-2xl') || container.firstElementChild;
      
      if (!renderedElement) {
        throw new Error('Template element not found');
      }

      const canvas = await html2canvas(renderedElement as HTMLElement, {
        backgroundColor: null,
        scale: 2,
        logging: false,
        useCORS: true,
        allowTaint: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${template.name.toLowerCase().replace(/\s+/g, '-')}-template.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success(`Downloaded ${template.name}!`);
      setDownloadingId(null);
    } catch (error) {
      toast.error(`Failed to download ${template.name}`);
      console.error('Download error:', error);
      setDownloadingId(null);
    }
  };

  const categories = Array.from(new Set(templates.map(t => t.category)));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-8 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <LayoutGrid className="w-8 h-8 text-purple-500 dark:text-purple-400" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">All Templates</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Browse and download all available post templates</p>
        </div>

        {categories.map(category => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-purple-500 rounded-full" />
              {category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {templates
                .filter(t => t.category === category)
                .map(template => (
                  <div
                    key={template.id}
                    className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:border-purple-500/50 dark:hover:border-purple-500/50 transition-all group"
                  >
                    <div className="mb-4">
                      <h3 className="text-gray-900 dark:text-white font-semibold mb-2 text-lg">{template.name}</h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400 capitalize mb-4">{template.category} • {template.aspectRatio}</p>
                    </div>
                    <div className="relative bg-gray-800 dark:bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center aspect-square">
                      <div className="w-full h-full flex items-center justify-center p-2">
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-full h-full" style={{ 
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <div className="w-full" style={{
                              aspectRatio: template.aspectRatio === 'vertical' ? '9/16' : '1/1'
                            }}>
                              <TemplateRenderer template={template} content={content} scale={1} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 dark:from-gray-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-6">
                        <button
                          onClick={() => handleDownload(template)}
                          disabled={downloadingId === template.id}
                          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all flex items-center gap-2 disabled:opacity-50 shadow-lg"
                        >
                          <Download className="w-5 h-5" />
                          {downloadingId === template.id ? 'Downloading...' : 'Download PNG'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

