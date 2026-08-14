import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Sparkles, MapPin, BedDouble } from 'lucide-react';

// Custom Leaflet Pin Icon
const createCustomIcon = (price, matchPct) => {
  return L.divIcon({
    className: 'custom-map-pin',
    html: `
      <div style="
        background: linear-gradient(135deg, #4f46e5, #0284c7);
        color: white;
        padding: 4px 8px;
        border-radius: 20px;
        font-weight: 800;
        font-size: 11px;
        border: 2px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
      ">
        <span>₹${(price/1000).toFixed(1)}k</span>
        <span style="background: rgba(255,255,255,0.25); padding: 1px 4px; border-radius: 10px; font-size: 9px;">${matchPct}%</span>
      </div>
    `,
    iconSize: [60, 30],
    iconAnchor: [30, 15]
  });
};

export default function MapView({ pgs, onSelectPg, onBookPg }) {
  // Center map on average lat/lng or default to Bangalore
  const centerLat = pgs.length > 0 ? pgs[0].lat || 12.9345 : 12.9345;
  const centerLng = pgs.length > 0 ? pgs[0].lng || 77.6264 : 77.6264;

  return (
    <div className="w-full h-full min-h-[500px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl relative">
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={11}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%', minHeight: '500px' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {pgs.map((pg) => (
          <Marker
            key={pg.id}
            position={[pg.lat || 12.9345, pg.lng || 77.6264]}
            icon={createCustomIcon(pg.price_monthly, pg.match_percentage || 85)}
          >
            <Popup>
              <div className="w-56 space-y-2 p-1">
                <img 
                  src={pg.images?.[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80'} 
                  alt={pg.name} 
                  className="w-full h-24 object-cover rounded-lg"
                />
                <div>
                  <h4 className="font-bold text-sm text-white line-clamp-1">{pg.name}</h4>
                  <p className="text-xs text-indigo-400 font-semibold">{pg.locality}, {pg.city}</p>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="font-bold text-emerald-400">₹{pg.price_monthly}/mo</span>
                  <span className="text-cyan-300 font-bold">{pg.match_percentage}% AI Match</span>
                </div>

                <button
                  onClick={() => onBookPg && onBookPg(pg)}
                  className="w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1 mt-2"
                >
                  <BedDouble className="h-3.5 w-3.5" /> Book Now
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
