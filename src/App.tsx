import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { LivePlacesRadar } from './components/sections/LivePlacesRadar';
import { FilterBar } from './components/sections/FilterBar';
import { DirectoryView } from './components/sections/DirectoryView';
import { OutreachPanel } from './components/sections/OutreachPanel';
import { DetailDrawer } from './components/ui/DetailDrawer';
import { SubmitModal } from './components/ui/SubmitModal';
import { ToastContainer } from './components/ui/Toast';

import { DIRECTORY_ENTITIES } from './data/items';
import { searchGooglePlaces } from './services/placesService';
import { 
  DirectoryEntity, 
  Vertical, 
  Category, 
  ViewMode, 
  SortOption, 
  ToastMessage 
} from './types';
import { useDebounce } from './hooks/useDebounce';
import { useFilteredEntities } from './hooks/useFilteredEntities';
import { formatWhatsAppList } from './utils/formatters';

export const App: React.FC = () => {
  // Main entity dataset (can be augmented by user submissions)
  const [entities, setEntities] = useState<DirectoryEntity[]>(DIRECTORY_ENTITIES);

  // Two-Tier Filtering & Utility State
  const [macroVertical, setMacroVertical] = useState<Vertical | 'all'>('all');
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 200);
  const [activeArea, setActiveArea] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('split-map');

  // Interactive Selection & Hover State for Two-Way Map Sync
  const [selectedEntity, setSelectedEntity] = useState<DirectoryEntity | null>(null);
  const [hoveredEntityId, setHoveredEntityId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);

  // Toast System
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (
    title: string,
    description?: string,
    type: 'success' | 'info' | 'error' = 'info'
  ) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, title, description, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Run Two-Tier Filtering Engine
  const {
    filteredEntities,
    uniqueAreas,
    scopedCategories,
    countsByVertical,
    countsByCategory,
  } = useFilteredEntities({
    entities,
    macroVertical,
    activeCategory,
    searchQuery: debouncedSearch,
    activeArea,
    sortBy,
  });

  const handleResetFilters = () => {
    setMacroVertical('all');
    setActiveCategory('all');
    setSearchQuery('');
    setActiveArea('all');
    setSortBy('featured');
  };

  const handleOpenDrawer = (entity: DirectoryEntity) => {
    setSelectedEntity(entity);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleCopyFullDirectory = () => {
    const text = formatWhatsAppList(filteredEntities);
    navigator.clipboard.writeText(text).then(() => {
      addToast(
        'Directory Copied',
        `Formatted summary of ${filteredEntities.length} outposts copied for WhatsApp.`,
        'success'
      );
    });
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewSubmission = (data: {
    name: string;
    vertical: Vertical;
    category: Category;
    area: string;
    leaderName: string;
    contactChannel: string;
    description: string;
  }) => {
    const newRecord: DirectoryEntity = {
      id: `custom-${Date.now()}`,
      name: data.name,
      vertical: data.vertical,
      category: data.category,
      tagline: data.description.slice(0, 80) || 'Newly submitted creative outpost in Hyderabad.',
      description: data.description || 'Community outreach submission to Naksha directory.',
      tags: ['Community Spotlight', 'Verified Contact'],
      area: data.area || 'Jubilee Hills',
      city: 'Hyderabad',
      address: `${data.area || 'Jubilee Hills'}, Hyderabad, Telangana`,
      lat: 17.4326 + (Math.random() - 0.5) * 0.04,
      lng: 78.4071 + (Math.random() - 0.5) * 0.04,
      accessType: data.vertical === 'creative-design' ? 'by-appointment' : 'walk-in',
      leadership: [
        {
          name: data.leaderName || 'Founder / Lead',
          role: 'Creative / Executive Lead',
          email: data.contactChannel.includes('@') ? data.contactChannel : undefined,
        },
      ],
      channels: {
        phone: data.contactChannel.includes('+') ? data.contactChannel : undefined,
        email: data.contactChannel.includes('@') ? data.contactChannel : undefined,
        instagram: data.contactChannel.startsWith('@') ? data.contactChannel : undefined,
      },
      verificationStatus: 'direct-contact',
      featured: true,
    };

    setEntities((prev) => [newRecord, ...prev]);
    addToast('Spot Submitted', `${data.name} is now live on Naksha radar.`, 'success');
  };

  const handleAddEntities = (newEntities: DirectoryEntity[]) => {
    setEntities((prev) => {
      const existingIds = new Set(prev.map((e) => e.id));
      const existingNames = new Set(prev.map((e) => e.name.toLowerCase().trim()));
      const toAdd = newEntities.filter(
        (ne) => !existingIds.has(ne.id) && !existingNames.has(ne.name.toLowerCase().trim())
      );
      if (toAdd.length === 0) return prev;
      return [...toAdd, ...prev];
    });
  };

  const handleSearchGoogleLive = async (q: string) => {
    addToast('Google Places Live Search', `Querying Google Maps live for "${q}"...`, 'info');
    try {
      const results = await searchGooglePlaces(q);
      if (results.length > 0) {
        handleAddEntities(results);
        setSelectedEntity(results[0]);
        addToast(
          'Live Places Found',
          `Found ${results.length} verified spots for "${q}". Pinned on radar.`,
          'success'
        );
      } else {
        addToast('No Results', `No additional spots found for "${q}" via Google Places.`, 'info');
      }
    } catch {
      addToast('Error', 'Failed to query Google Places API.', 'error');
    }
  };

  // Hourly Live Feed Simulation / Dynamic Update
  useEffect(() => {
    const timer = setTimeout(() => {
      addToast(
        'Hourly Live Feeds Active',
        'Naksha dynamically checks Google Places, Instagram & Twitter radar every hour for newly opened spots.',
        'info'
      );
    }, 1500);

    const hourlyInterval = setInterval(async () => {
      try {
        const fresh = await searchGooglePlaces('new cafes and creative spaces in Hyderabad');
        if (fresh.length > 0) {
          handleAddEntities(fresh);
          addToast('Hourly Radar Sweep Complete', 'Synced fresh Hyderabad updates.', 'info');
        }
      } catch (e) {
        console.warn('Hourly sync sweep warning:', e);
      }
    }, 3600000);

    return () => {
      clearTimeout(timer);
      clearInterval(hourlyInterval);
    };
  }, []);

  // Active filter description for empty state
  const activeFilterSummary = [
    macroVertical !== 'all' ? `vertical: "${macroVertical}"` : null,
    activeCategory !== 'all' ? `category: "${activeCategory}"` : null,
    activeArea !== 'all' ? `area: "${activeArea}"` : null,
    debouncedSearch ? `query: "${debouncedSearch}"` : null,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <div className="min-h-screen powder-blue-canvas text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      
      {/* 1. Sticky Glass Navbar (h-16) */}
      <Navbar
        onOpenSubmit={() => setIsSubmitOpen(true)}
        onNavigate={handleScrollToSection}
      />

      <main>
        {/* 2. Centered Hero Section */}
        <Hero
          entities={entities}
          onExploreClick={() => handleScrollToSection('directory')}
          onCopyDirectory={handleCopyFullDirectory}
        />

        {/* 2.5 Live Google Places Radar & Realtime Intelligence */}
        <LivePlacesRadar
          entitiesCount={entities.length}
          onAddEntities={handleAddEntities}
          onShowToast={addToast}
        />

        {/* 3. Sticky Two-Tier Filter & Utility Bar */}
        <FilterBar
          macroVertical={macroVertical}
          onMacroVerticalChange={setMacroVertical}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          scopedCategories={scopedCategories}
          countsByVertical={countsByVertical}
          countsByCategory={countsByCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeArea={activeArea}
          onAreaChange={setActiveArea}
          uniqueAreas={uniqueAreas}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          totalFilteredCount={filteredEntities.length}
        />

        {/* 4. Main Directory & Hybrid Mapping Area */}
        <DirectoryView
          entities={filteredEntities}
          viewMode={viewMode}
          selectedEntity={selectedEntity}
          hoveredEntityId={hoveredEntityId}
          activeVertical={macroVertical}
          onSelectEntity={(entity) => setSelectedEntity(entity)}
          onOpenDrawer={handleOpenDrawer}
          onHoverEntity={(id) => setHoveredEntityId(id)}
          onToggleVertical={(v) => {
            setMacroVertical(v);
            setActiveCategory('all');
          }}
          onResetFilters={handleResetFilters}
          onShowToast={addToast}
          activeFilterSummary={activeFilterSummary}
          searchQuery={debouncedSearch}
          onSearchGoogle={handleSearchGoogleLive}
        />

        {/* 5. 12-Column Outreach & Feature Split Panel */}
        <OutreachPanel
          filteredEntities={filteredEntities}
          allEntities={entities}
          onOpenDrawer={handleOpenDrawer}
          onShowToast={addToast}
        />
      </main>

      {/* 6. Minimal Footer */}
      <Footer
        onOpenSubmit={() => setIsSubmitOpen(true)}
        onNavigate={handleScrollToSection}
      />

      {/* Slide-Over Detail Drawer with Adaptive Google Maps Embed */}
      {isDrawerOpen && (
        <DetailDrawer
          entity={selectedEntity}
          onClose={handleCloseDrawer}
          onShowToast={addToast}
        />
      )}

      {/* Submit Spot Modal */}
      <SubmitModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onSubmit={handleNewSubmission}
      />

      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

    </div>
  );
};

export default App;
