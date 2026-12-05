import React from 'react';
import { 
  Copy, 
  ArrowUpRight, 
  User, 
  Phone, 
  Mail, 
  Instagram, 
  MapPin 
} from 'lucide-react';
import { DirectoryEntity } from '../../types';
import { VERTICALS } from '../../data/verticals';
import { useClipboard } from '../../hooks/useClipboard';

interface ItemCardProps {
  entity: DirectoryEntity;
  isListMode?: boolean;
  isSelected?: boolean;
  onSelect: (entity: DirectoryEntity) => void;
  onOpenDrawer: (entity: DirectoryEntity) => void;
  onHover?: (id: string | null) => void;
  onShowToast: (title: string, description?: string, type?: 'success' | 'info' | 'error') => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({
  entity,
  isListMode = false,
  isSelected = false,
  onSelect,
  onOpenDrawer,
  onHover,
  onShowToast,
}) => {
  const { copy } = useClipboard();
  const vertMeta = VERTICALS[entity.vertical] || VERTICALS['creative-design'];
  const leader = entity.leadership[0];

  const handleCopyContact = (e: React.MouseEvent) => {
    e.stopPropagation();
    const leaderStr = leader ? `${leader.name} (${leader.role})` : 'Public Channel';
    const primaryContact = entity.channels.phone || entity.channels.email || entity.channels.instagram || 'N/A';
    const text = `${entity.name} (${entity.category})
📍 ${entity.area}, ${entity.city}
👤 Contact: ${leaderStr}
📞 Channel: ${primaryContact}
🌐 Web: ${entity.channels.website || 'N/A'}`;

    copy(text);
    onShowToast('Contact Copied', `Outreach details for ${entity.name} copied to clipboard.`, 'success');
  };

  // Verification indicator dot
  const verificationColor =
    entity.verificationStatus === 'verified'
      ? 'bg-emerald-500'
      : entity.verificationStatus === 'direct-contact'
      ? 'bg-blue-500'
      : 'bg-amber-400';

  if (isListMode) {
    return (
      <div
        onClick={() => {
          onSelect(entity);
          onOpenDrawer(entity);
        }}
        onMouseEnter={() => onHover && onHover(entity.id)}
        onMouseLeave={() => onHover && onHover(null)}
        className={`group p-4 bg-white rounded-xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs hover:shadow-soft-sm ${
          isSelected ? 'border-slate-900 ring-2 ring-slate-900/10' : 'border-slate-200/90 hover:border-slate-300'
        }`}
      >
        <div className="flex items-start sm:items-center space-x-3.5 min-w-0 flex-1">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 text-white"
            style={{ backgroundColor: vertMeta.color }}
          >
            {entity.name.charAt(0)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center space-x-2">
              <span className="font-heading font-extrabold text-sm text-slate-900 truncate">
                {entity.name}
              </span>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase"
                style={{ backgroundColor: vertMeta.lightBg, color: vertMeta.color }}
              >
                {entity.category}
              </span>
            </div>

            <p className="text-xs text-slate-500 truncate mt-0.5">
              {entity.area} • {entity.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
          <button
            onClick={handleCopyContact}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-1"
            title="Copy Contact"
          >
            <Copy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Copy</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDrawer(entity);
            }}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-black text-white text-xs font-bold transition-colors flex items-center space-x-1"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  // Bento Card Layout (Grid Mode & Split-Map Left Column)
  return (
    <div
      onClick={() => onSelect(entity)}
      onMouseEnter={() => onHover && onHover(entity.id)}
      onMouseLeave={() => onHover && onHover(null)}
      className={`group bg-white rounded-2xl border p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-2xs hover:shadow-soft-md ${
        isSelected
          ? 'border-slate-900 ring-2 ring-slate-900/10'
          : 'border-slate-200/90 hover:border-slate-300'
      }`}
    >
      <div>
        {/* Top Row: Category Pill + Access/Verification Dot */}
        <div className="flex items-center justify-between mb-3">
          <span
            className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
            style={{ backgroundColor: vertMeta.lightBg, color: vertMeta.color }}
          >
            {entity.category}
          </span>

          <div className="flex items-center space-x-1.5" title={`Status: ${entity.verificationStatus} (${entity.accessType})`}>
            <span className={`w-2 h-2 rounded-full ${verificationColor}`} />
            <span className="text-[10px] uppercase font-bold text-slate-400">
              {entity.accessType === 'walk-in' ? 'Walk-in' : 'Studio'}
            </span>
          </div>
        </div>

        {/* Entity Title & Area Tagline */}
        <h3 className="font-heading font-extrabold text-base text-slate-900 group-hover:text-black leading-snug mb-1">
          {entity.name}
        </h3>

        <div className="flex items-center space-x-1.5 text-xs text-slate-500 mb-2">
          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="font-semibold text-slate-700">{entity.area}</span>
          <span className="text-slate-300">•</span>
          <span className="truncate">{entity.tagline}</span>
        </div>

        {/* Micro-tags (2-3) */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {entity.tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-100"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100 pt-3 mb-4 space-y-1 text-xs">
          {/* Key Leadership */}
          <div className="flex items-center space-x-2 text-slate-700">
            <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">
              {leader ? (
                <>
                  <strong className="text-slate-900">{leader.name}</strong> • {leader.role}
                </>
              ) : (
                <span className="text-slate-400 italic">Public Channel Only</span>
              )}
            </span>
          </div>

          {/* Primary Channel */}
          <div className="flex items-center space-x-2 text-[11px] text-slate-500">
            {entity.channels.email ? (
              <>
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{entity.channels.email}</span>
              </>
            ) : entity.channels.phone ? (
              <>
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{entity.channels.phone}</span>
              </>
            ) : (
              <>
                <Instagram className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{entity.channels.instagram || 'Website contact'}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
        <button
          onClick={handleCopyContact}
          className="flex items-center space-x-1 text-xs font-semibold text-slate-500 hover:text-slate-900 px-2 py-1 rounded-lg hover:bg-slate-50 transition-colors"
          title="Copy outreach card"
        >
          <Copy className="w-3.5 h-3.5" />
          <span>Copy</span>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenDrawer(entity);
          }}
          className="flex items-center space-x-1 text-xs font-bold text-slate-900 hover:text-black group-hover:translate-x-0.5 transition-all"
        >
          <span>Details</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900" />
        </button>
      </div>
    </div>
  );
};
