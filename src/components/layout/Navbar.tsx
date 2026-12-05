import React, { useState } from 'react';
import { Plus, Menu, X, LogOut, UserCheck } from 'lucide-react';

interface NavbarProps {
  onOpenSubmit: () => void;
  onNavigate: (sectionId: string) => void;
  currentUser?: { username: string; label: string } | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSubmit,
  onNavigate,
  currentUser,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/70 transition-all">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: Brand Mark + Title */}
        <div
          onClick={() => onNavigate('hero')}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-soft-sm group-hover:bg-black transition-colors">
            <span className="text-powder-blue text-sm">✦</span>
          </div>
          <div className="flex items-baseline space-x-1.5">
            <span className="font-heading font-extrabold text-xl text-slate-900 tracking-tight">
              Naksha
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              HYD
            </span>
          </div>
        </div>

        {/* Center: 3 Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold text-slate-600">
          <button
            onClick={() => onNavigate('directory')}
            className="hover:text-slate-900 transition-colors cursor-pointer"
          >
            Explore
          </button>
          <button
            onClick={() => onNavigate('directory')}
            className="hover:text-slate-900 transition-colors cursor-pointer"
          >
            Map Radar
          </button>
          <button
            onClick={() => onNavigate('outreach')}
            className="hover:text-slate-900 transition-colors cursor-pointer"
          >
            Outreach Export
          </button>
        </nav>

        {/* Right: User Badge + Primary CTA */}
        <div className="hidden sm:flex items-center space-x-3">
          {currentUser && (
            <div className="flex items-center space-x-2 pl-2 pr-1 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-slate-700 font-bold capitalize flex items-center space-x-1">
                <UserCheck className="w-3.5 h-3.5 text-slate-500" />
                <span>{currentUser.label}</span>
              </span>
              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  title="Lock / Sign Out"
                  className="p-1 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          <button
            onClick={onOpenSubmit}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all shadow-2xs hover:shadow-soft-sm active:scale-95 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Submit a Spot</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center space-x-2">
          {currentUser && onLogout && (
            <button
              onClick={onLogout}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onOpenSubmit}
            className="p-1.5 rounded-full bg-slate-900 text-white text-xs"
            title="Submit Spot"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 space-y-2 shadow-lg animate-fadeIn">
          {currentUser && (
            <div className="px-3 py-1.5 rounded-lg bg-slate-50 text-xs font-bold text-slate-700 flex items-center justify-between">
              <span>Member: {currentUser.label}</span>
              <span className="text-[10px] text-emerald-600">● Active</span>
            </div>
          )}
          <div className="grid grid-cols-1 gap-1 text-xs font-semibold text-slate-700">
            <button
              onClick={() => {
                onNavigate('directory');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-left rounded-lg hover:bg-slate-50"
            >
              Explore Directory
            </button>
            <button
              onClick={() => {
                onNavigate('directory');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-left rounded-lg hover:bg-slate-50"
            >
              Map Radar
            </button>
            <button
              onClick={() => {
                onNavigate('outreach');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-left rounded-lg hover:bg-slate-50"
            >
              Outreach Export
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
