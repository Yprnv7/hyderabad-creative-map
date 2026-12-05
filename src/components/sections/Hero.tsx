import React from 'react';
import { ArrowRight, Copy, Sparkles, Building2, Wine } from 'lucide-react';
import { DirectoryEntity } from '../../types';

interface HeroProps {
  entities: DirectoryEntity[];
  onExploreClick: () => void;
  onCopyDirectory: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  entities,
  onExploreClick,
  onCopyDirectory,
}) => {
  // Live dynamic counts computed from dataset
  const totalCount = entities.length;
  const creativeCount = entities.filter((e) => e.vertical === 'creative-design').length;
  const hospitalityCount = entities.filter((e) => e.vertical === 'hospitality-nightlife' || e.vertical === 'culture-spaces').length;

  return (
    <section id="hero" className="relative w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden select-none">
      
      {/* Ambient Powder Blue & Soft Accent Mesh Gradient strictly behind Hero */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-blue-100/60 via-powder-blue/40 to-transparent blur-3xl rounded-full" />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-200/30 blur-3xl rounded-full" />
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-pink-200/30 blur-3xl rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-80 h-80 bg-emerald-100/30 blur-3xl rounded-full" />
      </div>

      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200/80 shadow-2xs mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-pastel-blue-deep" />
          <span className="text-xs font-bold text-slate-800 tracking-wide font-heading">
            Hyderabad Multi-Vertical Directory
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
        </div>

        {/* H1 Display Heading */}
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.12] mb-5">
          Curated radar of studios, cafés, bars & culture spaces.
        </h1>

        {/* Crisp 1–2 Line Subtext */}
        <p className="max-w-2xl text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-8">
          A unified, verified directory spanning creative agencies, independent designers, specialty roasteries, resto-bars, and cultural pavilions across the Deccan plateau.
        </p>

        {/* Primary CTA + Secondary CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-10">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-black text-white text-xs sm:text-sm font-bold shadow-soft-sm hover:shadow-soft-md transition-all duration-150 group active:scale-95"
          >
            <span>Explore the Map</span>
            <ArrowRight className="w-4 h-4 text-powder-blue group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onCopyDirectory}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold border border-slate-200 shadow-2xs transition-all duration-150 active:scale-95"
          >
            <Copy className="w-4 h-4 text-slate-500" />
            <span>Copy Directory</span>
          </button>
        </div>

        {/* Live 3-Stat Strip Dynamically Computed from Dataset */}
        <div className="w-full max-w-xl grid grid-cols-3 divide-x divide-slate-200/80 bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl py-3.5 px-2 shadow-2xs text-center">
          <div className="px-2">
            <span className="block font-heading font-extrabold text-slate-900 text-sm sm:text-base">
              {totalCount} Verified
            </span>
            <span className="block text-[11px] text-slate-500 font-medium">Total Entities</span>
          </div>

          <div className="px-2">
            <span className="block font-heading font-extrabold text-purple-700 text-sm sm:text-base flex items-center justify-center space-x-1">
              <Building2 className="w-3.5 h-3.5 text-purple-600 inline" />
              <span>{creativeCount} Creative</span>
            </span>
            <span className="block text-[11px] text-slate-500 font-medium">Agencies & Studios</span>
          </div>

          <div className="px-2">
            <span className="block font-heading font-extrabold text-pink-700 text-sm sm:text-base flex items-center justify-center space-x-1">
              <Wine className="w-3.5 h-3.5 text-pink-600 inline" />
              <span>{hospitalityCount} Spaces</span>
            </span>
            <span className="block text-[11px] text-slate-500 font-medium">Cafés, Bars & Culture</span>
          </div>
        </div>

      </div>
    </section>
  );
};
