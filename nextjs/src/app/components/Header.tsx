import { Sparkles, Plus, LayoutGrid, Edit } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

type View = 'editor' | 'gallery';

interface HeaderProps {
  onNewPost: () => void;
  onViewChange?: (view: View) => void;
  currentView?: View;
}

export function Header({ onNewPost, onViewChange, currentView = 'editor' }: HeaderProps) {
  return (
    <header className="h-20 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-gray-900 dark:to-gray-800 border-b border-gray-700 dark:border-gray-700 px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl text-white dark:text-white">PostCraft</h1>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        {onViewChange && (
          <button
            onClick={() => onViewChange(currentView === 'editor' ? 'gallery' : 'editor')}
            className="px-4 py-2 bg-gray-800 dark:bg-gray-800 text-white dark:text-white rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700 transition-all flex items-center gap-2 border border-gray-700 dark:border-gray-700"
          >
            {currentView === 'editor' ? (
              <>
                <LayoutGrid className="w-4 h-4" />
                View All Templates
              </>
            ) : (
              <>
                <Edit className="w-4 h-4" />
                Back to Editor
              </>
            )}
          </button>
        )}
        <button
          onClick={onNewPost}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all flex items-center gap-2 shadow-lg hover:shadow-purple-500/50"
        >
          <Plus className="w-5 h-5" />
          New Post
        </button>
      </div>
    </header>
  );
}
