import { PostContent } from '../types/template';
import { fontOptions } from '../data/templates';
import { Type, Palette, Hash as HashIcon } from 'lucide-react';

interface PropertyPanelProps {
  content: PostContent;
  onContentChange: (content: PostContent) => void;
}

export function PropertyPanel({ content, onContentChange }: PropertyPanelProps) {
  const handleChange = (field: keyof PostContent, value: string) => {
    onContentChange({ ...content, [field]: value });
  };

  return (
    <aside className="w-[350px] bg-gray-900 border-l border-gray-800 overflow-y-auto">
      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-xl text-white mb-2">Properties</h2>
          <p className="text-sm text-gray-400">Customize your post content and style</p>
        </div>

        {/* Title Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm text-gray-300">
            <Type className="w-4 h-4" />
            Post Title
          </label>
          <input
            type="text"
            value={content.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
            placeholder="Enter post title..."
          />
        </div>

        {/* Description Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm text-gray-300">
            <Type className="w-4 h-4" />
            Description
          </label>
          <textarea
            value={content.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={4}
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none"
            placeholder="Enter description..."
          />
        </div>

        {/* Hashtags Input */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm text-gray-300">
            <HashIcon className="w-4 h-4" />
            Hashtags
          </label>
          <input
            type="text"
            value={content.hashtags}
            onChange={(e) => handleChange('hashtags', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
            placeholder="#example #hashtags"
          />
        </div>

        {/* Font Selector */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm text-gray-300">
            <Type className="w-4 h-4" />
            Font Family
          </label>
          <select
            value={content.fontFamily}
            onChange={(e) => handleChange('fontFamily', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 text-white rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all cursor-pointer"
          >
            {fontOptions.map(font => (
              <option key={font} value={font} style={{ fontFamily: font }}>
                {font}
              </option>
            ))}
          </select>
        </div>

        {/* Background Color */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm text-gray-300">
            <Palette className="w-4 h-4" />
            Background Color
          </label>
          <div className="flex gap-3 items-center">
            <input
              type="color"
              value={content.backgroundColor}
              onChange={(e) => handleChange('backgroundColor', e.target.value)}
              className="w-16 h-16 rounded-xl cursor-pointer bg-gray-800 border border-gray-700"
            />
            <input
              type="text"
              value={content.backgroundColor}
              onChange={(e) => handleChange('backgroundColor', e.target.value)}
              className="flex-1 px-4 py-3 bg-gray-800 text-white rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              placeholder="#667eea"
            />
          </div>
        </div>

        {/* Tips */}
        <div className="p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20">
          <h3 className="text-sm text-purple-300 mb-2">💡 Pro Tips</h3>
          <ul className="text-xs text-gray-400 space-y-1">
            <li>• Keep titles short and impactful</li>
            <li>• Use 3-5 relevant hashtags</li>
            <li>• Match font to your brand</li>
            <li>• Test different color combinations</li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
