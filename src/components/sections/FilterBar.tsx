import React from 'react';
import { 
  Search, 
  X, 
  LayoutGrid, 
  List, 
  Map as MapIcon, 
  MapPin, 
  ArrowUpDown 
} from 'lucide-react';
import { Vertical, Category, ViewMode, SortOption } from '../../types';
import { VERTICALS } from '../../data/verticals';

interface FilterBarProps {
  macroVertical: Vertical | 'all';
  onMacroVerticalChange: (v: Vertical | 'all') => void;
  activeCategory: Category | 'all';
  onCategoryChange: (c: Category | 'all') => void;
  scopedCategories: Category[];
  countsByVertical: Record<Vertical | 'all', number>;
  countsByCategory: Record<string, number>;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeArea: string;
  onAreaChange: (a: string) => void;
  uniqueAreas: string[];
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  viewMode: ViewMode;
  onViewModeChange: (m: ViewMode) => void;
  totalFilteredCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  macroVertical,
  onMacroVerticalChange,
  activeCategory,
  onCategoryChange,
  scopedCategories,
  countsByVertical,
  countsByCategory,
  searchQuery,
  onSearchChange,
  activeArea,
  onAreaChange,
  uniqueAreas,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  totalFilteredCount,
}) => {
  return (
    <div id="directory" className="sticky top-16 z-30 w-full bg-white/95 backdrop-blur-md border-y border-slate-200/80 shadow-2xs py-3.5 px-4 sm:px-6 lg:px-8 transition-all">
      <div className="max-w-7xl mx-auto space-y-3">
        
        {/* ROW 1: Macro Vertical Switcher Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none select-none">
          {/* "All" Tab */}
          <button
            onClick={() => {
              onMacroVerticalChange('all');
              onCategoryChange('all');
            }}
            className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-150 active:scale-95 whitespace-nowrap ${
              macroVertical === 'all'
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <span>All Entities</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                macroVertical === 'all'
                  ? 'bg-white/20 text-white'
                  : 'bg-white text-slate-600 border border-slate-200/60'
              }`}
            >
              {countsByVertical.all}
            </span>
          </button>

          {/* Vertical Tabs */}
          {Object.values(VERTICALS).map((v) => {
            const isSelected = macroVertical === v.id;
            const count = countsByVertical[v.id] || 0;

            return (
              <button
                key={v.id}
                onClick={() => {
                  onMacroVerticalChange(v.id);
                  onCategoryChange('all');
                }}
                className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-150 active:scale-95 whitespace-nowrap ${
                  isSelected
                    ? 'text-white shadow-2xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                style={isSelected ? { backgroundColor: v.color } : undefined}
              >
                <span>{v.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-white text-slate-600 border border-slate-200/60'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ROW 2: Granular Controls (Search + Scoped Categories + Area + Sort + View Mode) */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 pt-1 border-t border-slate-100">
          
          {/* Left: Debounced Search Input */}
          <div className="relative min-w-[260px] flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search name, area, founder, tags..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-50 hover:bg-slate-100/80 focus:bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pastel-blue-deep/20 focus:border-pastel-blue-deep transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Middle: Horizontally Scrollable Scoped Category Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none select-none">
            <button
              onClick={() => onCategoryChange('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-2xs font-bold'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              All Types
            </button>

            {scopedCategories.map((cat) => {
              const count = countsByCategory[cat] || 0;
              const isSelected = activeCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => onCategoryChange(cat)}
                  className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-2xs font-bold'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="text-[10px] opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Right: Area Dropdown + Sort + View Mode Switcher */}
          <div className="flex items-center justify-between sm:justify-end space-x-2 shrink-0">
            
            {/* Area Dropdown Filter */}
            <div className="relative flex items-center">
              <MapPin className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <select
                value={activeArea}
                onChange={(e) => onAreaChange(e.target.value)}
                className="pl-8 pr-7 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
              >
                <option value="all">All Areas</option>
                {uniqueAreas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="relative flex items-center">
              <ArrowUpDown className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="pl-8 pr-7 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="name">Name (A-Z)</option>
                <option value="area">Area</option>
              </select>
            </div>

            {/* 3-Way View Mode Switcher: [Grid | Split-Map | List] */}
            <div className="flex items-center space-x-1.5">
              <span className="text-[11px] text-slate-400 font-semibold hidden md:inline">({totalFilteredCount})</span>
              <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => onViewModeChange('split-map')}
                className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'split-map'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Split Map View"
              >
                <MapIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewModeChange('grid')}
                className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Bento Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewModeChange('list')}
                className={`p-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
                title="Linear Compact List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
