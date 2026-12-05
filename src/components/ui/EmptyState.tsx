import React from 'react';
import { SearchX, RotateCcw, Sparkles } from 'lucide-react';

interface EmptyStateProps {
  onReset: () => void;
  activeFilterSummary?: string;
  searchQuery?: string;
  onSearchGoogle?: (query: string) => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  onReset,
  activeFilterSummary,
  searchQuery,
  onSearchGoogle,
}) => {
  return (
    <div className="w-full p-12 bg-white rounded-2xl border border-slate-200/80 text-center flex flex-col items-center justify-center space-y-4 shadow-2xs">
      <div className="w-14 h-14 rounded-2xl bg-powder-blue/20 text-slate-700 flex items-center justify-center">
        <SearchX className="w-7 h-7 text-slate-500" />
      </div>

      <div className="max-w-sm">
        <h3 className="font-heading font-extrabold text-base text-slate-900 mb-1">
          No matching local spots found
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          {activeFilterSummary
            ? `No records found matching ${activeFilterSummary}.`
            : 'No records found matching your active filter criteria.'}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
        {searchQuery && onSearchGoogle && (
          <button
            onClick={() => onSearchGoogle(searchQuery)}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-2xs active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-200" />
            <span>Search &quot;{searchQuery}&quot; Live on Google Places</span>
          </button>
        )}

        <button
          onClick={onReset}
          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all shadow-2xs active:scale-95"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters</span>
        </button>
      </div>
    </div>
  );
};
