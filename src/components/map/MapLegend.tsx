import React from 'react';
import { Vertical } from '../../types';
import { VERTICALS } from '../../data/verticals';

interface MapLegendProps {
  activeVertical: Vertical | 'all';
  onToggleVertical: (vertical: Vertical | 'all') => void;
}

export const MapLegend: React.FC<MapLegendProps> = ({
  activeVertical,
  onToggleVertical,
}) => {
  const items = Object.values(VERTICALS);

  return (
    <div className="absolute bottom-3 left-3 z-20 bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-200/80 shadow-soft-sm flex items-center space-x-3 text-xs select-none">
      <span className="font-bold text-[10px] uppercase tracking-wider text-slate-400">
        Radar:
      </span>

      <div className="flex items-center space-x-2">
        {items.map((item) => {
          const isSelected = activeVertical === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onToggleVertical(isSelected ? 'all' : item.id)}
              className={`flex items-center space-x-1.5 px-2 py-0.5 rounded-lg text-[11px] font-semibold transition-all ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-700 hover:bg-slate-100/80'
              }`}
              title={`Click to filter by ${item.label}`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0 shadow-2xs"
                style={{ backgroundColor: item.color }}
              />
              <span className="whitespace-nowrap">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
