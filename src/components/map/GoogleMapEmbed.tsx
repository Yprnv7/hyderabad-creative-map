import React, { useState } from 'react';
import { MapPin, ExternalLink, Navigation } from 'lucide-react';
import { DirectoryEntity } from '../../types';

interface GoogleMapEmbedProps {
  entity: DirectoryEntity;
}

export const GoogleMapEmbed: React.FC<GoogleMapEmbedProps> = ({ entity }) => {
  const googleEmbedKey = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY || '';
  const [mapMode, setMapMode] = useState<'carto' | 'google'>('carto');

  // Google Maps direct URLs
  const googleMapsSearchUrl = entity.googleMapsUri || (entity.googlePlaceId
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(entity.name)}&query_place_id=${entity.googlePlaceId}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${entity.name}, ${entity.address || entity.area}, Hyderabad`)}`);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${entity.lat},${entity.lng}`;

  // CARTO Static / Voyager Tile URL or OpenStreetMap static preview
  // Also OpenStreetMap iframe embed for zero-error interactive view:
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${entity.lng - 0.008}%2C${entity.lat - 0.006}%2C${entity.lng + 0.008}%2C${entity.lat + 0.006}&layer=mapnik&marker=${entity.lat}%2C${entity.lng}`;

  const queryParam = entity.googlePlaceId
    ? `place_id:${entity.googlePlaceId}`
    : encodeURIComponent(`${entity.name}, ${entity.area || ''}, Hyderabad`);

  const googleIframeUrl = `https://www.google.com/maps/embed/v1/place?key=${googleEmbedKey}&q=${queryParam}&zoom=16`;

  return (
    <div className="space-y-2">
      {/* Map Display Card */}
      <div className="w-full h-56 rounded-xl overflow-hidden border border-slate-200 shadow-2xs relative bg-slate-100 group">
        {mapMode === 'carto' ? (
          <iframe
            title={`Interactive Map for ${entity.name}`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            src={osmEmbedUrl}
          />
        ) : googleEmbedKey ? (
          <iframe
            title={`Google Maps embed for ${entity.name}`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src={googleIframeUrl}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-slate-50 text-slate-600 text-xs space-y-2">
            <p className="font-semibold text-slate-800">Google Live Embed Not Configured</p>
            <p>Set <code className="px-1.5 py-0.5 bg-slate-200 rounded">VITE_GOOGLE_MAPS_EMBED_KEY</code> in <code className="px-1.5 py-0.5 bg-slate-200 rounded">.env</code> or use Open in Google Maps below.</p>
          </div>
        )}

        {/* Map Type Switcher Floating Badge */}
        <div className="absolute top-2.5 right-2.5 z-10 flex items-center bg-white/95 backdrop-blur-md rounded-lg p-0.5 border border-slate-200/80 shadow-xs text-[10px] font-bold">
          <button
            type="button"
            onClick={() => setMapMode('carto')}
            className={`px-2 py-1 rounded-md transition-colors ${
              mapMode === 'carto'
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            CARTO / OSM
          </button>
          <button
            type="button"
            onClick={() => setMapMode('google')}
            className={`px-2 py-1 rounded-md transition-colors ${
              mapMode === 'google'
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Google Live
          </button>
        </div>

        {/* Pin Location Badge */}
        <div className="absolute bottom-2.5 left-2.5 z-10 bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-mono font-medium px-2 py-0.5 rounded-md flex items-center space-x-1 shadow-sm">
          <MapPin className="w-3 h-3 text-red-400" />
          <span>{entity.lat.toFixed(4)}° N, {entity.lng.toFixed(4)}° E</span>
        </div>
      </div>

      {/* Direct Google Maps Actions */}
      <div className="grid grid-cols-2 gap-2">
        <a
          href={googleMapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-colors flex items-center justify-center space-x-1.5 shadow-2xs"
        >
          <MapPin className="w-3.5 h-3.5 text-red-400" />
          <span>Open on Google Maps</span>
          <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
        </a>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 px-3 rounded-xl bg-pastel-blue-deep/15 hover:bg-pastel-blue-deep/25 text-slate-800 text-xs font-bold border border-pastel-blue-light transition-colors flex items-center justify-center space-x-1.5 shadow-2xs"
        >
          <Navigation className="w-3.5 h-3.5 text-blue-600" />
          <span>Live Directions</span>
        </a>
      </div>
    </div>
  );
};
