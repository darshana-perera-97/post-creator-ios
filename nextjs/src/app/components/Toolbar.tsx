import { Download, Eye, Wand2, Share2, Instagram, Facebook, Twitter } from 'lucide-react';
import html2canvas from 'html2canvas';
import { Template, PostContent } from '../types/template';
import { toast } from 'sonner';

interface ToolbarProps {
  template: Template;
  content: PostContent;
  onGenerateVariations: () => void;
}

export function Toolbar({ template, content, onGenerateVariations }: ToolbarProps) {
  const handleDownload = async () => {
    try {
      // Find the template renderer element
      const element = document.querySelector('[data-template-renderer]');
      if (!element) {
        toast.error('Template not found');
        return;
      }

      toast.loading('Generating PNG...');
      
      const canvas = await html2canvas(element as HTMLElement, {
        backgroundColor: null,
        scale: 2,
        logging: false
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `${template.name.toLowerCase().replace(/\s+/g, '-')}-post.png`;
      link.href = dataUrl;
      link.click();

      toast.success('Downloaded successfully!');
    } catch (error) {
      toast.error('Failed to download');
      console.error(error);
    }
  };

  const handleShare = (platform: string) => {
    toast.info(`Share to ${platform} - Coming soon!`);
  };

  return (
    <div className="h-20 bg-gray-900 border-t border-gray-800 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={handleDownload}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all flex items-center gap-2 shadow-lg hover:shadow-purple-500/50"
        >
          <Download className="w-5 h-5" />
          Download PNG
        </button>

        <button
          onClick={onGenerateVariations}
          className="px-6 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-all flex items-center gap-2 border border-gray-700"
        >
          <Wand2 className="w-5 h-5" />
          Generate Variations
        </button>

        <button className="px-6 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-all flex items-center gap-2 border border-gray-700">
          <Eye className="w-5 h-5" />
          Preview
        </button>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-400 mr-2">Share to:</span>
        
        <button
          onClick={() => handleShare('Instagram')}
          className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
          title="Share to Instagram"
        >
          <Instagram className="w-5 h-5 text-white" />
        </button>

        <button
          onClick={() => handleShare('Facebook')}
          className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
          title="Share to Facebook"
        >
          <Facebook className="w-5 h-5 text-white" />
        </button>

        <button
          onClick={() => handleShare('Twitter')}
          className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
          title="Share to Twitter"
        >
          <Twitter className="w-5 h-5 text-white" />
        </button>

        <button
          className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center hover:scale-110 transition-transform"
          title="More options"
        >
          <Share2 className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}
