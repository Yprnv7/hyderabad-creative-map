import React, { useState } from 'react';
import { 
  Sparkles, 
  Download, 
  FileSpreadsheet, 
  Share2, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  RefreshCw 
} from 'lucide-react';
import { DirectoryEntity } from '../../types';
import { VERTICALS } from '../../data/verticals';
import { formatWhatsAppList, exportJSON, exportCSV } from '../../utils/formatters';

interface OutreachPanelProps {
  filteredEntities: DirectoryEntity[];
  allEntities: DirectoryEntity[];
  onOpenDrawer: (entity: DirectoryEntity) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'info' | 'error') => void;
}

export const OutreachPanel: React.FC<OutreachPanelProps> = ({
  filteredEntities,
  allEntities,
  onOpenDrawer,
  onShowToast,
}) => {
  const [featuredIdx, setFeaturedIdx] = useState(0);

  const featuredList = allEntities.filter((e) => e.featured);
  const activeSpotlight = featuredList[featuredIdx] || allEntities[0];

  const handleNextSpotlight = () => {
    setFeaturedIdx((prev) => (prev + 1) % featuredList.length);
  };

  const handleCopyWhatsApp = () => {
    if (filteredEntities.length === 0) {
      onShowToast('No Entities to Export', 'Adjust filters to include entities.', 'error');
      return;
    }
    const text = formatWhatsAppList(filteredEntities);
    navigator.clipboard.writeText(text).then(() => {
      onShowToast(
        'WhatsApp List Copied',
        `Formatted ${filteredEntities.length} verified records for WhatsApp.`,
        'success'
      );
    });
  };

  const handleExportJSON = () => {
    if (filteredEntities.length === 0) {
      onShowToast('No Entities to Export', 'Adjust filters to include entities.', 'error');
      return;
    }
    exportJSON(filteredEntities);
    onShowToast('JSON Exported', `Downloaded ${filteredEntities.length} records.`, 'success');
  };

  const handleExportCSV = () => {
    if (filteredEntities.length === 0) {
      onShowToast('No Entities to Export', 'Adjust filters to include entities.', 'error');
      return;
    }
    exportCSV(filteredEntities);
    onShowToast('CSV Exported', `Downloaded CRM sheet with ${filteredEntities.length} outposts.`, 'success');
  };

  const spotVertical = VERTICALS[activeSpotlight.vertical] || VERTICALS['creative-design'];
  const spotLeader = activeSpotlight.leadership[0];

  return (
    <section id="outreach" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 select-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column (7 Cols): Featured Spotlight Card */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle Ambient Glow */}
          <div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{ backgroundColor: spotVertical.color }}
          />

          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: spotVertical.color }}
                >
                  Featured • {activeSpotlight.category}
                </span>
                <span className="text-xs text-slate-500 font-semibold">
                  {activeSpotlight.area}, {activeSpotlight.city}
                </span>
              </div>

              <button
                onClick={handleNextSpotlight}
                className="flex items-center space-x-1 text-xs text-slate-600 hover:text-slate-900 font-semibold px-2 py-1 rounded-lg hover:bg-slate-50 transition-colors"
                title="Shuffle through featured outposts"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Next Spotlight</span>
              </button>
            </div>

            {/* Title & Tagline */}
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-snug mb-2">
              {activeSpotlight.name}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
              {activeSpotlight.description}
            </p>

            {/* Leadership & Location Mini-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Key Leadership
                </span>
                <span className="font-bold text-slate-900 block">
                  {spotLeader ? spotLeader.name : 'Public Channel'}
                </span>
                <span className="text-[11px] text-slate-500">
                  {spotLeader?.role}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Primary Outreach
                </span>
                <span className="font-semibold text-slate-800 truncate block">
                  {activeSpotlight.channels.email || activeSpotlight.channels.phone || 'Direct in-person'}
                </span>
                <span className="text-[11px] text-slate-400 truncate block">
                  {activeSpotlight.channels.website || activeSpotlight.channels.instagram}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">
              Verified Hyderabad Outreach Asset
            </span>

            <button
              onClick={() => onOpenDrawer(activeSpotlight)}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all shadow-2xs active:scale-95"
            >
              <span>Inspect Full Dossier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Right Column (5 Cols): Smart Outreach Actions Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-soft-lg flex flex-col justify-between">
          
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Sparkles className="w-4 h-4 text-powder-blue" />
              <span className="text-xs uppercase font-extrabold tracking-widest text-powder-blue">
                Outreach Export Engine
              </span>
            </div>

            <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-2">
              Dispatch & Export CRM
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              Export the <strong>{filteredEntities.length} currently filtered outposts</strong> directly to formatted WhatsApp messages, raw JSON for integrations, or CSV for Google Sheets / CRM.
            </p>

            {/* Action Buttons */}
            <div className="space-y-3 mb-8">
              <button
                onClick={handleCopyWhatsApp}
                className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-bold transition-all backdrop-blur-md active:scale-98"
              >
                <div className="flex items-center space-x-2.5">
                  <Share2 className="w-4 h-4 text-emerald-400" />
                  <span>Copy Filtered WhatsApp List</span>
                </div>
                <span className="text-[10px] text-slate-300 uppercase tracking-wider font-semibold">
                  {filteredEntities.length} Items
                </span>
              </button>

              <button
                onClick={handleExportCSV}
                className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-bold transition-all backdrop-blur-md active:scale-98"
              >
                <div className="flex items-center space-x-2.5">
                  <FileSpreadsheet className="w-4 h-4 text-powder-blue" />
                  <span>Export Filtered CSV (Sheets / CRM)</span>
                </div>
                <span className="text-[10px] text-slate-300 uppercase tracking-wider font-semibold">
                  .CSV
                </span>
              </button>

              <button
                onClick={handleExportJSON}
                className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-bold transition-all backdrop-blur-md active:scale-98"
              >
                <div className="flex items-center space-x-2.5">
                  <Download className="w-4 h-4 text-purple-400" />
                  <span>Export Filtered JSON</span>
                </div>
                <span className="text-[10px] text-slate-300 uppercase tracking-wider font-semibold">
                  .JSON
                </span>
              </button>
            </div>
          </div>

          {/* Telemetry Footer */}
          <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-300">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Verified Leadership Contacts & Coordinates</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-powder-blue shrink-0" />
              <span>Hybrid CARTO Vector Basemap + Google Maps Embed</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
