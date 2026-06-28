import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

interface Store {
  id: string;
  city: string;
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
}

interface StoreMapProps {
  stores: Store[];
  city: string;
}

export default function StoreMap({ stores, city }: StoreMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const openStores = stores.filter((s) => s.city === city);
    if (openStores.length === 0) return;

    // Calculate bounds for all markers
    const bounds = L.latLngBounds(
      openStores.map((store) => [store.latitude, store.longitude])
    );

    // Initialize map
    if (!map.current) {
      map.current = L.map(mapContainer.current).fitBounds(bounds, { padding: [50, 50] });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map.current);
    } else {
      map.current.fitBounds(bounds, { padding: [50, 50] });
    }

    // Clear existing markers
    map.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.current!.removeLayer(layer);
      }
    });

    // Create custom icon
    const icon = L.icon({
      iconUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%232222bf" width="32" height="32"%3E%3Cpath d="M12 0C7.03 0 3 4.03 3 9c0 5.25 9 15 9 15s9-9.75 9-15c0-4.97-4.03-9-9-9zm0 12c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/%3E%3C/svg%3E',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });

    // Add markers for all stores
    openStores.forEach((store) => {
      const marker = L.marker([store.latitude, store.longitude], { icon }).addTo(map.current!);
      marker.bindPopup(`
        <div style="font-family: Arial, sans-serif; max-width: 200px;">
          <h4 style="margin: 0 0 8px 0; color: #2222bf;">${store.address}</h4>
          <p style="margin: 4px 0; font-size: 12px;">${store.phone}</p>
        </div>
      `);
    });

    return () => {
      // Cleanup is handled by Leaflet
    };
  }, [stores, city]);

  return <div ref={mapContainer} className="w-full h-96 bg-brand-gray rounded-lg" />;
}
