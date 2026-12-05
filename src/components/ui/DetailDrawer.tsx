import React, { useEffect } from 'react';
import { 
  X, 
  User, 
  Phone, 
  Mail, 
  Instagram, 
  Globe, 
  Briefcase, 
  Navigation, 
  Copy, 
  Share2, 
  ShieldCheck 
} from 'lucide-react';
import { DirectoryEntity } from '../../types';
import { VERTICALS } from '../../data/verticals';
import { GoogleMapEmbed } from '../map/GoogleMapEmbed';
import { useClipboard } from '../../hooks/useClipboard';

interface DetailDrawerProps {
  entity: DirectoryEntity | null;
  onClose: () => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'info' | 'error') => void;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({
  entity,
  onClose,
  onShowToast,
}) => {
  const { copy } = useClipboard();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Prevent background scroll when drawer is open
  useEffect(() => {
    if (entity) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [entity]);

  if (!entity) return null;

  const vertMeta = VERTICALS[entity.vertical] || VERTICALS['creative-design'];

  const handleCopySingle = (label: string, value: string) => {
    copy(value);
    onShowToast(`${label} Copied`, `${value}`, 'success');
  };

  const handleCopyWhatsAppCard = () => {
    const leader = entity.leadership[0];
    const leaderStr = leader ? `${leader.name} (${leader.role})` : 'Public Channel';
    const text = `*${entity.name}* [${entity.category}]
📍 *Location:* ${entity.address}
👤 *Key Contact:* ${leaderStr}
📞 *Phone:* ${entity.channels.phone || 'N/A'}
✉️ *Email:* ${entity.channels.email || 'N/A'}
🌐 *Web:* ${entity.channels.website || 'N/A'}
📸 *Instagram:* ${entity.channels.instagram || 'N/A'}
🏷️ *Tags:* ${entity.tags.join(', ')}

_Curated via Naksha (Hyderabad Multi-Vertical Directory)_`;

    copy(text);
    onShowToast('WhatsApp Card Copied', 'Outreach card formatted for WhatsApp pasting.', 'success');
  };

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${entity.lat},${entity.lng}`;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-200"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col justify-between">
          
          {/* Header Bar */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-10">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-heading">
                DIRECTORY OUTPOST
              </span>
              <div className="flex items-center space-x-2 mt-1">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
                  style={{ backgroundColor: vertMeta.lightBg, color: vertMeta.color }}
                >
                  {entity.category}
                </span>

                <span className="text-[11px] text-slate-500 font-semibold flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span className="capitalize">{entity.verificationStatus}</span>
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors"
              title="Close Drawer (ESC)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 font-sans">
            
            {/* Title & Description */}
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 font-heading tracking-tight leading-tight">
                {entity.name}
              </h2>
              <p className="text-xs font-semibold text-slate-500 mt-1">
                {entity.area}, {entity.city} • <span className="capitalize">{entity.accessType}</span>
              </p>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {entity.description}
              </p>
            </div>

            {/* Zero-Cost Action Row */}
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 shadow-2xs"
              >
                <Navigation className="w-3.5 h-3.5 text-blue-300" />
                <span>Get Directions</span>
              </a>

              <button
                onClick={handleCopyWhatsAppCard}
                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 shadow-2xs"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>WhatsApp Card</span>
              </button>
            </div>

            {/* Adaptive Location Block: Google Maps Embed (Zero-Cost Unlimited) */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-heading">
                SPATIAL PIN & LOCATION
              </h4>
              <GoogleMapEmbed entity={entity} />
              <p className="text-[11px] text-slate-500 leading-snug">
                📍 {entity.address}
              </p>
            </div>

            {/* Leadership & Key Contacts */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-heading">
                LEADERSHIP & OUTREACH
              </h4>

              {entity.leadership.map((person, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {person.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {person.role}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 shrink-0">
                    {person.email && (
                      <button
                        onClick={() => handleCopySingle('Email', person.email!)}
                        className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-white rounded-lg transition-colors"
                        title="Copy Email"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {person.instagram && (
                      <a
                        href={`https://instagram.com/${person.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-slate-400 hover:text-pink-600 hover:bg-white rounded-lg transition-colors"
                        title="View Instagram"
                      >
                        <Instagram className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Channels */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-heading">
                DIRECT VERIFIED CHANNELS
              </h4>

              <div className="grid grid-cols-1 gap-2 text-xs">
                {entity.channels.phone && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 bg-white">
                    <div className="flex items-center space-x-2 truncate">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <a href={`tel:${entity.channels.phone}`} className="font-semibold text-slate-800 hover:underline">
                        {entity.channels.phone}
                      </a>
                    </div>
                    <button
                      onClick={() => handleCopySingle('Phone', entity.channels.phone!)}
                      className="text-slate-400 hover:text-slate-700 p-1"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {entity.channels.email && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 bg-white">
                    <div className="flex items-center space-x-2 truncate">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <a href={`mailto:${entity.channels.email}`} className="font-semibold text-slate-800 hover:underline truncate">
                        {entity.channels.email}
                      </a>
                    </div>
                    <button
                      onClick={() => handleCopySingle('Email', entity.channels.email!)}
                      className="text-slate-400 hover:text-slate-700 p-1"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {entity.channels.website && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 bg-white">
                    <div className="flex items-center space-x-2 truncate">
                      <Globe className="w-3.5 h-3.5 text-slate-400" />
                      <a href={entity.channels.website} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline truncate">
                        {entity.channels.website}
                      </a>
                    </div>
                    <button
                      onClick={() => handleCopySingle('Website', entity.channels.website!)}
                      className="text-slate-400 hover:text-slate-700 p-1"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {entity.channels.instagram && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 bg-white">
                    <div className="flex items-center space-x-2 truncate">
                      <Instagram className="w-3.5 h-3.5 text-slate-400" />
                      <a href={`https://instagram.com/${entity.channels.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-pink-600 hover:underline truncate">
                        {entity.channels.instagram}
                      </a>
                    </div>
                    <button
                      onClick={() => handleCopySingle('Instagram', entity.channels.instagram!)}
                      className="text-slate-400 hover:text-slate-700 p-1"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                )}

                {entity.channels.portfolio && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 bg-white">
                    <div className="flex items-center space-x-2 truncate">
                      <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                      <a href={entity.channels.portfolio} target="_blank" rel="noopener noreferrer" className="font-semibold text-purple-600 hover:underline truncate">
                        {entity.channels.portfolio}
                      </a>
                    </div>
                    <button
                      onClick={() => handleCopySingle('Portfolio', entity.channels.portfolio!)}
                      className="text-slate-400 hover:text-slate-700 p-1"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Tags & Disciplines */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-heading">
                DISCIPLINES & TAGS
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {entity.tags.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Status */}
          <div className="p-4 border-t border-slate-100 bg-slate-50 text-[11px] text-slate-400 flex items-center justify-between">
            <span className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Verified Outreach Record</span>
            </span>
            <span>MIT © 2026 Naksha</span>
          </div>

        </div>
      </div>
    </div>
  );
};
