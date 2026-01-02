import { Template, PostContent } from '../types/template';
import { TemplateRenderer } from './TemplateRenderer';
import { Type, AlignLeft, Hash } from 'lucide-react';

interface CanvasProps {
  template: Template;
  content: PostContent;
}

export function Canvas({ template, content }: CanvasProps) {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950 overflow-auto flex flex-col items-center justify-center p-12 transition-colors">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <h2 className="text-2xl text-gray-900 dark:text-white">{template.name}</h2>
          <span className="px-3 py-1 bg-purple-500/20 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 rounded-full text-sm">
            {template.category}
          </span>
        </div>
      </div>

      {/* Template Preview */}
      <div className="mb-8">
        <TemplateRenderer template={template} content={content} scale={1} />
      </div>

      {/* Quick Edit Hints */}
      <div className="flex gap-4 text-gray-600 dark:text-gray-500 text-sm">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4" />
          <span>Edit text in panel →</span>
        </div>
        <div className="flex items-center gap-2">
          <AlignLeft className="w-4 h-4" />
          <span>Customize style</span>
        </div>
        <div className="flex items-center gap-2">
          <Hash className="w-4 h-4" />
          <span>Add hashtags</span>
        </div>
      </div>
    </div>
  );
}
