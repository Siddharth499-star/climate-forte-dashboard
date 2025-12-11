// src/components/RegionalHeatmap.tsx
import React from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

// Fix default icon paths for Vite / bundlers
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

L.Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl,
});

const RegionalHeatmap: React.FC = () => {
  // Center over India as you mentioned previously
  const center: [number, number] = [20.5937, 78.9629];

  return (
    <div className="bg-white rounded-lg p-5 shadow-md border h-100">
      {/* MapContainer must fill parent: style height:100% */}
      <MapContainer
        center={center}
        zoom={5}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* example marker */}
        <Marker position={[28.7041, 77.1025]}>
          <Popup>Delhi — sample marker</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default RegionalHeatmap;
