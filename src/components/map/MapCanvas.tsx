import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Plus, Minus, Maximize2, Layers } from 'lucide-react';
import { DirectoryEntity, Vertical } from '../../types';
import { VERTICALS } from '../../data/verticals';
import { MapLegend } from './MapLegend';

interface MapCanvasProps {
  entities: DirectoryEntity[];
  selectedEntity: DirectoryEntity | null;
  hoveredEntityId: string | null;
  activeVertical: Vertical | 'all';
  onSelectEntity: (entity: DirectoryEntity) => void;
  onOpenDrawer: (entity: DirectoryEntity) => void;
  onToggleVertical: (vertical: Vertical | 'all') => void;
}

export const MapCanvas: React.FC<MapCanvasProps> = ({
  entities,
  selectedEntity,
  hoveredEntityId,
  activeVertical,
  onSelectEntity,
  onOpenDrawer,
  onToggleVertical,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<{ [id: string]: L.Marker }>({});

  const [basemapTheme, setBasemapTheme] = useState<'voyager' | 'positron'>('voyager');

  const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY?.trim() || '';

  const getTileUrl = (theme: 'voyager' | 'positron') => {
    if (!cartoApiKey) {
      return 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
    }
    const tileType = theme === 'voyager' ? 'voyager' : 'light_all';
    return `https://{s}.basemaps.cartocdn.com/rastertiles/${tileType}/{z}/{x}/{y}{r}.png?key=${cartoApiKey}`;
  };

  const getAttribution = () =>
    cartoApiKey
      ? '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions" target="_blank">CARTO</a>'
      : '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors';

  // 1. Initialize Leaflet Map Instance
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [17.4326, 78.4071], // Hyderabad Central Creative Corridor
      zoom: 13,
      zoomControl: false,
      attributionControl: true,
    });

    const tileLayer = L.tileLayer(getTileUrl('voyager'), {
      attribution: getAttribution(),
      ...(cartoApiKey ? { subdomains: 'abcd' } : {}),
      maxZoom: 20,
    }).addTo(map);

    tileLayerRef.current = tileLayer;
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // 2. Change Tile Layer on Theme Switch
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const newLayer = L.tileLayer(getTileUrl(basemapTheme), {
      attribution: getAttribution(),
      ...(cartoApiKey ? { subdomains: 'abcd' } : {}),
      maxZoom: 20,
    }).addTo(map);

    tileLayerRef.current = newLayer;
  }, [basemapTheme]);

  // 3. Render Markers for All Entities
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear previous markers
    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};

    entities.forEach((entity) => {
      const vertMeta = VERTICALS[entity.vertical] || VERTICALS['creative-design'];
      const pinColor = vertMeta.color;
      const isSelected = selectedEntity?.id === entity.id;

      const iconHtml = `
        <div class="naksha-leaflet-pin cursor-pointer group relative flex flex-col items-center" id="map-pin-${entity.id}">
          <div class="pin-halo absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" style="background-color: ${pinColor}40; transform: scale(2);"></div>
          <div class="w-6 h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white text-[10px] font-bold transition-transform duration-200 group-hover:scale-120 ${isSelected ? 'ring-2 ring-black scale-125' : ''}" style="background-color: ${pinColor};">
            <span>${entity.name.charAt(0)}</span>
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'naksha-marker-icon-wrapper',
        html: iconHtml,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -14],
      });

      const marker = L.marker([entity.lat, entity.lng], {
        icon: customIcon,
        zIndexOffset: isSelected ? 1000 : 10,
      }).addTo(map);

      // Popup Content
      const popupHtml = `
        <div class="p-3 font-sans max-w-[240px] space-y-1.5 select-text">
          <div class="flex items-center justify-between gap-1">
            <span class="text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider" style="background-color: ${vertMeta.lightBg}; color: ${vertMeta.color};">
              ${entity.category}
            </span>
            <span class="text-[10px] font-bold text-slate-400 capitalize">${entity.area}</span>
          </div>
          <div>
            <h4 class="font-bold text-xs text-slate-900 leading-tight">${entity.name}</h4>
            <p class="text-[11px] text-slate-500 line-clamp-2 mt-0.5">${entity.tagline}</p>
          </div>
          ${entity.channels.phone ? `<div class="text-[10px] font-semibold text-slate-700">📞 ${entity.channels.phone}</div>` : ''}
          <div class="pt-1.5 flex items-center justify-between border-t border-slate-100">
            <span class="text-[9px] font-semibold text-emerald-600 flex items-center space-x-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
              <span>Verified</span>
            </span>
            <button id="leaflet-popup-btn-${entity.id}" class="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-black text-white text-[10px] font-bold transition-all shadow-xs cursor-pointer">
              Details &rarr;
            </button>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml, {
        closeButton: false,
        className: 'naksha-leaflet-popup-container',
      });

      marker.on('click', () => {
        onSelectEntity(entity);
      });

      marker.on('popupopen', () => {
        setTimeout(() => {
          const btn = document.getElementById(`leaflet-popup-btn-${entity.id}`);
          if (btn) {
            btn.onclick = () => {
              onOpenDrawer(entity);
            };
          }
        }, 30);
      });

      markersRef.current[entity.id] = marker;
    });
  }, [entities, onSelectEntity, onOpenDrawer, selectedEntity]);

  // 4. Synchronize External Selection & Card Click
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedEntity) return;

    map.flyTo([selectedEntity.lat, selectedEntity.lng], 15, {
      duration: 0.8,
    });

    const targetMarker = markersRef.current[selectedEntity.id];
    if (targetMarker) {
      targetMarker.openPopup();
    }
  }, [selectedEntity]);

  // 5. Synchronize Card Hover Highlight
  useEffect(() => {
    if (!hoveredEntityId) {
      document.querySelectorAll('.naksha-leaflet-pin').forEach((el) => {
        el.classList.remove('scale-130', 'z-50');
      });
      return;
    }

    const pinEl = document.getElementById(`map-pin-${hoveredEntityId}`);
    if (pinEl) {
      pinEl.classList.add('scale-130', 'z-50');
    }

    return () => {
      if (pinEl) {
        pinEl.classList.remove('scale-130', 'z-50');
      }
    };
  }, [hoveredEntityId]);

  // 6. Control Handlers
  const handleZoomIn = () => {
    mapRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapRef.current?.zoomOut();
  };

  const handleFitBounds = () => {
    const map = mapRef.current;
    if (!map || entities.length === 0) return;

    const bounds = L.latLngBounds(entities.map((e) => [e.lat, e.lng]));
    map.fitBounds(bounds, {
      padding: [40, 40],
      maxZoom: 15,
      animate: true,
    });
  };

  return (
    <div className="relative w-full h-full bg-[#EBF3FA] overflow-hidden select-none">
      {/* Leaflet Map DOM Node */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Floating Glass Legend Overlay (Bottom-Left) */}
      <MapLegend
        activeVertical={activeVertical}
        onToggleVertical={onToggleVertical}
      />

      {/* Floating Control Buttons (Bottom-Right) */}
      <div className="absolute bottom-3 right-3 z-[1000] flex flex-col space-y-1.5">
        {/* CARTO Style Switcher */}
        <button
          onClick={() => setBasemapTheme((t) => (t === 'voyager' ? 'positron' : 'voyager'))}
          className="w-8 h-8 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 text-slate-700 hover:text-slate-900 shadow-soft-sm flex items-center justify-center transition-all hover:bg-white active:scale-95 cursor-pointer"
          title={`Switch CARTO Style (Current: ${basemapTheme === 'voyager' ? 'Voyager' : 'Positron'})`}
        >
          <Layers className="w-4 h-4 text-blue-600" />
        </button>

        <button
          onClick={handleZoomIn}
          className="w-8 h-8 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 text-slate-700 hover:text-slate-900 shadow-soft-sm flex items-center justify-center transition-all hover:bg-white active:scale-95 cursor-pointer"
          title="Zoom In"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="w-8 h-8 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 text-slate-700 hover:text-slate-900 shadow-soft-sm flex items-center justify-center transition-all hover:bg-white active:scale-95 cursor-pointer"
          title="Zoom Out"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          onClick={handleFitBounds}
          className="w-8 h-8 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 text-slate-700 hover:text-slate-900 shadow-soft-sm flex items-center justify-center transition-all hover:bg-white active:scale-95 cursor-pointer"
          title="Fit All Outposts"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
