'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Branch, Locale } from '@/types';
import { pickLocalized } from '@/lib/utils';

interface LeafletMapProps {
  branches: Branch[];
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  locale: Locale;
}

export function LeafletMap({
  branches,
  selectedBranchId,
  onSelectBranch,
  locale,
}: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());

  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const initial = branches.find((b) => b.id === selectedBranchId) ?? branches[0];
    const map = L.map(container, {
      center: [initial.coordinates.lat, initial.coordinates.lng],
      zoom: 11,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const markerMap = new Map<string, L.CircleMarker>();
    branches.forEach((branch) => {
      const active = branch.id === selectedBranchId;
      const marker = L.circleMarker([branch.coordinates.lat, branch.coordinates.lng], {
        radius: active ? 11 : 8,
        color: '#0A0A0B',
        weight: 2,
        fillColor: '#C6FF3D',
        fillOpacity: active ? 1 : 0.72,
      }).addTo(map);

      marker.bindTooltip(pickLocalized(branch.name, locale), { direction: 'top' });
      marker.on('click', () => onSelectBranch(branch.id));
      markerMap.set(branch.id, marker);
    });

    mapRef.current = map;
    markersRef.current = markerMap;

    return () => {
      map.remove();
      mapRef.current = null;
      markerMap.clear();
    };
  }, [branches, locale, onSelectBranch, selectedBranchId]);

  useEffect(() => {
    const map = mapRef.current;
    const activeBranch = branches.find((b) => b.id === selectedBranchId);
    if (!map || !activeBranch) return;

    map.flyTo([activeBranch.coordinates.lat, activeBranch.coordinates.lng], 13, {
      duration: 0.75,
    });

    markersRef.current.forEach((marker, id) => {
      const isSelected = id === selectedBranchId;
      marker.setRadius(isSelected ? 12 : 8);
      marker.setStyle({
        fillOpacity: isSelected ? 1 : 0.65,
      });
    });
  }, [branches, selectedBranchId]);

  return (
    <div
      ref={containerRef}
      className="h-[420px] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] lg:h-[520px]"
    />
  );
}
