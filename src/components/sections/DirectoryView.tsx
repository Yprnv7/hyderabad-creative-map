import React from 'react';
import { DirectoryEntity, ViewMode, Vertical } from '../../types';
import { ItemCard } from '../ui/ItemCard';
import { MapCanvas } from '../map/MapCanvas';
import { EmptyState } from '../ui/EmptyState';

interface DirectoryViewProps {
  entities: DirectoryEntity[];
  viewMode: ViewMode;
  selectedEntity: DirectoryEntity | null;
  hoveredEntityId: string | null;
  activeVertical: Vertical | 'all';
  onSelectEntity: (entity: DirectoryEntity) => void;
  onOpenDrawer: (entity: DirectoryEntity) => void;
  onHoverEntity: (id: string | null) => void;
  onToggleVertical: (vertical: Vertical | 'all') => void;
  onResetFilters: () => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'info' | 'error') => void;
  activeFilterSummary?: string;
  searchQuery?: string;
  onSearchGoogle?: (q: string) => void;
}

export const DirectoryView: React.FC<DirectoryViewProps> = ({
  entities,
  viewMode,
  selectedEntity,
  hoveredEntityId,
  activeVertical,
  onSelectEntity,
  onOpenDrawer,
  onHoverEntity,
  onToggleVertical,
  onResetFilters,
  onShowToast,
  activeFilterSummary,
  searchQuery,
  onSearchGoogle,
}) => {
  if (entities.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <EmptyState
          onReset={onResetFilters}
          activeFilterSummary={activeFilterSummary}
          searchQuery={searchQuery}
          onSearchGoogle={onSearchGoogle}
        />
      </div>
    );
  }

  // 1. Split-Map Mode (Default on lg+ screens)
  if (viewMode === 'split-map') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column (5 Cols): Scrollable Directory Cards */}
          <div className="lg:col-span-5 space-y-4 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto pr-1 scrollbar-thin">
            <div className="flex items-center justify-between text-xs text-slate-500 pb-1">
              <span>Showing <strong>{entities.length}</strong> outposts</span>
              <span className="text-[11px] text-slate-400">Hover card to locate on radar</span>
            </div>

            {entities.map((entity) => (
              <ItemCard
                key={entity.id}
                entity={entity}
                isListMode={false}
                isSelected={selectedEntity?.id === entity.id}
                onSelect={onSelectEntity}
                onOpenDrawer={onOpenDrawer}
                onHover={onHoverEntity}
                onShowToast={onShowToast}
              />
            ))}
          </div>

          {/* Right Column (7 Cols): Sticky Rounded CARTO Positron Vector Map */}
          <div className="lg:col-span-7 sticky top-28 h-[500px] sm:h-[600px] lg:h-[calc(100vh-9rem)] rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm">
            <MapCanvas
              entities={entities}
              selectedEntity={selectedEntity}
              hoveredEntityId={hoveredEntityId}
              activeVertical={activeVertical}
              onSelectEntity={onSelectEntity}
              onOpenDrawer={onOpenDrawer}
              onToggleVertical={onToggleVertical}
            />
          </div>

        </div>
      </div>
    );
  }

  // 2. Linear List Mode
  if (viewMode === 'list') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-3">
        <div className="text-xs text-slate-500 pb-1">
          Showing <strong>{entities.length}</strong> outposts
        </div>

        {entities.map((entity) => (
          <ItemCard
            key={entity.id}
            entity={entity}
            isListMode={true}
            isSelected={selectedEntity?.id === entity.id}
            onSelect={onSelectEntity}
            onOpenDrawer={onOpenDrawer}
            onHover={onHoverEntity}
            onShowToast={onShowToast}
          />
        ))}
      </div>
    );
  }

  // 3. Grid Mode: 3-Col Bento Grid
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-xs text-slate-500 pb-3">
        Showing <strong>{entities.length}</strong> outposts
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {entities.map((entity) => (
          <ItemCard
            key={entity.id}
            entity={entity}
            isListMode={false}
            isSelected={selectedEntity?.id === entity.id}
            onSelect={onSelectEntity}
            onOpenDrawer={onOpenDrawer}
            onHover={onHoverEntity}
            onShowToast={onShowToast}
          />
        ))}
      </div>
    </div>
  );
};
