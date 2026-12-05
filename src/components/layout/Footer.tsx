import React from 'react';
import { ExternalLink } from 'lucide-react';

interface FooterProps {
  onOpenSubmit: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSubmit, onNavigate }) => {
  return (
    <footer className="w-full bg-white border-t border-slate-200/80 py-8 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        
        {/* Left: Brand */}
        <div className="flex items-center space-x-2">
          <span className="font-heading font-extrabold text-sm text-slate-900 tracking-tight">
            Naksha
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500 font-medium">
            Hyderabad Multi-Vertical Directory
          </span>
        </div>

        {/* Center: Quick Links */}
        <div className="flex items-center space-x-5 font-semibold text-slate-500">
          <button onClick={() => onNavigate('hero')} className="hover:text-slate-900 transition-colors">
            Top
          </button>
          <button onClick={() => onNavigate('directory')} className="hover:text-slate-900 transition-colors">
            Radar
          </button>
          <button onClick={() => onNavigate('outreach')} className="hover:text-slate-900 transition-colors">
            Export CRM
          </button>
          <button onClick={onOpenSubmit} className="hover:text-slate-900 transition-colors">
            Submit
          </button>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors flex items-center space-x-1"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>

        {/* Right: MIT License */}
        <div className="text-slate-400 font-medium">
          MIT License © 2026 Naksha
        </div>

      </div>
    </footer>
  );
};
