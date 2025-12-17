import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useTheme } from '../../context/ThemeContext';

const createIcon = (color) => new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const MapView = ({ issues = [] }) => {
  const { theme } = useTheme();
  const position = [6.4973, 3.3577]; 
  
  // Use Bright tiles for Light mode, Dark Matter for Dark mode
  const tileUrl = theme === 'dark' 
    ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden border border-gray-200 dark:border-slate-700 relative z-0">
      <MapContainer center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer attribution='&copy; OpenStreetMap & CARTO' url={tileUrl} />
        {issues.map((issue) => (
          <Marker key={issue.id} position={issue.coords || position} icon={createIcon(issue.isSecurityThreat ? 'red' : 'gold')}>
            <Popup>{issue.title}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
export default MapView;