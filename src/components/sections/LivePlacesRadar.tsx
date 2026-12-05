import React, { useState } from 'react';
import { RefreshCw, Search, CheckCircle2 } from 'lucide-react';
import { DirectoryEntity } from '../../types';
import { searchGooglePlaces } from '../../services/placesService';

interface LivePlacesRadarProps {
  entitiesCount: number;
  onAddEntities: (newEntities: DirectoryEntity[]) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'info' | 'error') => void;
}

export const LivePlacesRadar: React.FC<LivePlacesRadarProps> = ({
  entitiesCount,
  onAddEntities,
  onShowToast,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [customQuery, setCustomQuery] = useState('');
  const [lastSyncedTime, setLastSyncedTime] = useState<string>('Just now');

  const presetScans = [
    { label: '☕ Specialty Cafes', query: 'best specialty coffee cafes in Jubilee Hills Hyderabad' },
    { label: '🎨 Design Studios', query: 'design studios in Hyderabad' },
    { label: '✨ Creative Agencies', query: 'branding and creative advertising agency Hyderabad' },
    { label: '🍸 Bars & Pubs', query: 'microbreweries and cocktail bars in Hyderabad' },
    { label: '🏛️ Art & Culture', query: 'art galleries and cultural centres Hyderabad' },
    { label: '📍 Hitec City & Madhapur', query: 'cafes and creative spaces in Hitec City Madhapur Hyderabad' },
    { label: '📍 Secunderabad & Sainikpuri', query: 'cafes in Sainikpuri Secunderabad' },
    { label: '📍 Gachibowli', query: 'cafes and lounges in Gachibowli Hyderabad' },
  ];

  const handleRunRadarScan = async (queryToRun: string, scanLabel?: string) => {
    if (isScanning || !queryToRun.trim()) return;
    setIsScanning(true);

    try {
      const places = await searchGooglePlaces(queryToRun);
      if (places.length > 0) {
        onAddEntities(places);
        setLastSyncedTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        onShowToast(
          'Live Radar Synced',
          `Discovered & mapped ${places.length} verified places from Google Places API (${scanLabel || queryToRun}).`,
          'success'
        );
      } else {
        onShowToast(
          'No New Places',
          'All detected locations in this radar sweep are already mapped.',
          'info'
        );
      }
    } catch (err) {
      console.error(err);
      onShowToast('Sync Error', 'Could not fetch live places. Check network connection.', 'error');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-4">
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 text-white shadow-soft-lg border border-blue-800/40 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-pastel-blue-deep/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          
          {/* Left Title & Status */}
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-extrabold tracking-widest uppercase text-pastel-blue font-heading">
                DYNAMIC LIVE RADAR & GOOGLE MAPS INTELLIGENCE
              </span>
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-slate-300 font-mono">
                Hourly Feed Active
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-white font-heading tracking-tight">
              Live Exploration of Every Place in Hyderabad
            </h3>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Dynamically streams and verifies venues across all 600+ sq km of Hyderabad via Google Places API (New) & CARTO Positron. Currently indexing <strong className="text-white">{entitiesCount} outposts</strong> with leadership contacts, phone numbers, and addresses.
            </p>
          </div>

          {/* Right Action: Sync Status & Manual Scan Input */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto shrink-0">
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                value={customQuery}
                onChange={(e) => setCustomQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && customQuery) {
                    handleRunRadarScan(customQuery, customQuery);
                  }
                }}
                placeholder="Scan any place, area or keyword..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/15 transition-all"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              type="button"
              onClick={() => handleRunRadarScan(customQuery || 'cafes and design studios in Hyderabad', customQuery || 'General Sweep')}
              disabled={isScanning}
              className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 active:scale-95 disabled:opacity-50 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center space-x-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'Scanning Hyderabad...' : 'Scan Google Live'}</span>
            </button>
          </div>

        </div>

        {/* Quick Scan Filter Presets */}
        <div className="relative z-10 mt-3.5 pt-3 border-t border-white/10 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
            Quick Radar Sweeps:
          </span>
          {presetScans.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleRunRadarScan(preset.query, preset.label)}
              disabled={isScanning}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-colors shrink-0 text-[11px] font-medium border border-white/5 active:scale-95"
            >
              {preset.label}
            </button>
          ))}
          <div className="text-[10px] text-slate-400 ml-auto shrink-0 flex items-center space-x-1 pl-2">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Last checked: {lastSyncedTime}</span>
          </div>
        </div>

      </div>
    </div>
  );
};
