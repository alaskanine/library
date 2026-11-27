import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function LibraryMap({ center, label, zoom = 16 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const map = L.map(containerRef.current, { scrollWheelZoom: false }).setView(center, zoom);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
    }).addTo(map);
    L.circleMarker(center, { radius: 11, color: '#fff', weight: 3, fillColor: '#1f5c52', fillOpacity: 1 })
      .addTo(map)
      .bindPopup(label)
      .openPopup();
    return () => map.remove(); // прибираємо карту при виході зі сторінки
  }, [center, label, zoom]);

  return <div ref={containerRef} className="map" role="region" aria-label={`Карта: ${label}`} />;
}
