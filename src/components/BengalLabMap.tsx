"use client";

import { useEffect, useRef } from "react";

export interface BengalLabPin {
  name: string;
  location: string;
  category: string;
  lat: number;
  lng: number;
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    L?: any;
  }
}

export function BengalLabMap({ labs }: { labs: BengalLabPin[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;

    const ensureCss = () => {
      if (document.getElementById("leaflet-css")) return;
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    };

    const loadScript = (): Promise<void> =>
      new Promise((resolve) => {
        if (window.L) {
          resolve();
          return;
        }
        const existing = document.getElementById("leaflet-js") as HTMLScriptElement | null;
        if (existing) {
          existing.addEventListener("load", () => resolve());
          return;
        }
        const script = document.createElement("script");
        script.id = "leaflet-js";
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.async = true;
        script.onload = () => resolve();
        document.body.appendChild(script);
      });

    ensureCss();
    loadScript().then(() => {
      if (cancelled || !containerRef.current || !window.L || mapRef.current) return;
      const L = window.L;

      const map = L.map(containerRef.current, {
        center: [22.0667, 87.925],
        zoom: 10,
        scrollWheelZoom: false,
      });

      // Standard OpenStreetMap tiles (100% free, zero API key required)
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 18,
      }).addTo(map);

      // Subtle warm editorial de-noising filter on the tile layer
      const tilePane = map.getPane("tilePane") as HTMLElement | undefined;
      if (tilePane) {
        tilePane.style.filter =
          "grayscale(88%) sepia(10%) brightness(1.04) contrast(0.92)";
      }

      const bounds: [number, number][] = [];

      labs.forEach((lab) => {
        bounds.push([lab.lat, lab.lng]);
        const icon = L.divIcon({
          className: "clarity-map-pin",
          html: `<div style="display:inline-flex;align-items:center;gap:6px;white-space:nowrap;background:#14367D;color:#FFFFFF;padding:5px 11px;border-radius:999px;font-size:11px;font-weight:600;border:1.5px solid #FFFFFF;box-shadow:0 4px 12px rgba(14,19,32,0.18);font-family:var(--font-roboto),system-ui,sans-serif;"><span style="width:6px;height:6px;border-radius:50%;background:#D97706;display:inline-block;"></span>${lab.name}</div>`,
          iconSize: [140, 28],
          iconAnchor: [70, 14],
        });

        L.marker([lab.lat, lab.lng], { icon })
          .addTo(map)
          .bindPopup(
            `<div style="font-family:var(--font-roboto),system-ui,sans-serif;font-size:12px;"><strong>${lab.name}</strong><br/>${lab.location}<br/><span style="color:#5C635F">${lab.category}</span></div>`
          );
      });

      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [48, 48] });
      }

      mapRef.current = map;
    });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [labs]);

  return (
    <div
      ref={containerRef}
      className="h-[400px] w-full overflow-hidden rounded-[10px] border border-outline bg-surface-subtle sm:h-[460px]"
      aria-label="OpenStreetMap showing illustrative Clarity Labs locations in Purba Medinipur, West Bengal"
    />
  );
}
