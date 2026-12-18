"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import type { GeoLocation } from "@/types";

interface MapPin {
  id: string;
  position: { lat: number; lng: number };
  title: string;
  type: "PAINTER" | "CONTRACTOR" | "VENDOR" | "CUSTOMER";
  rating?: number;
  onClick?: () => void;
}

interface NearbyMapProps {
  center?: { lat: number; lng: number };
  pins?: MapPin[];
  radiusKm?: number;
  onLocationChange?: (location: GeoLocation) => void;
  height?: string;
}

const PIN_COLORS: Record<MapPin["type"], string> = {
  PAINTER:    "#f97316", // orange
  CONTRACTOR: "#1e40af", // navy
  VENDOR:     "#16a34a", // green
  CUSTOMER:   "#dc2626", // red
};

const PIN_LABELS: Record<MapPin["type"], string> = {
  PAINTER:    "🖌️",
  CONTRACTOR: "🏗️",
  VENDOR:     "🏪",
  CUSTOMER:   "📍",
};

export function NearbyMap({
  center = { lat: 12.9716, lng: 77.5946 }, // default: Bangalore
  pins = [],
  radiusKm = 25,
  onLocationChange,
  height = "500px",
}: NearbyMapProps) {
  const mapRef        = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const [isLoaded, setIsLoaded]   = useState(false);
  const [userPos, setUserPos]     = useState(center);

  // ── Load Google Maps ──────────────────────────────────────────────────────
  useEffect(() => {
    const loader = new Loader({
      apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "",
      version: "weekly",
      libraries: ["places", "geometry"],
    });

    loader.load().then(() => setIsLoaded(true));
  }, []);

  // ── Geolocation: auto-detect customer location ────────────────────────────
  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserPos(loc);
        // Reverse geocode to get address
        const geocoder = new google.maps.Geocoder();
        geocoder.geocode({ location: loc }, (results, status) => {
          if (status === "OK" && results?.[0] && onLocationChange) {
            const r = results[0];
            const getComp = (type: string) =>
              r.address_components.find((c) => c.types.includes(type))?.long_name ?? "";
            onLocationChange({
              lat: loc.lat,
              lng: loc.lng,
              address: r.formatted_address,
              city: getComp("locality"),
              state: getComp("administrative_area_level_1"),
              pincode: getComp("postal_code"),
              country: getComp("country"),
            });
          }
        });
      },
      () => {}, // fail silently, use default center
    );
  }, [isLoaded]);

  // ── Render Map ────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isLoaded || !mapRef.current) return;

    const map = new google.maps.Map(mapRef.current, {
      center: userPos,
      zoom: 12,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
      styles: [
        { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
      ],
    });
    mapInstanceRef.current = map;

    // Service radius circle
    new google.maps.Circle({
      map,
      center: userPos,
      radius: radiusKm * 1000,
      fillColor: "#f97316",
      fillOpacity: 0.05,
      strokeColor: "#f97316",
      strokeOpacity: 0.4,
      strokeWeight: 2,
    });

    // Customer / User pin
    new google.maps.Marker({
      map,
      position: userPos,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: "#dc2626",
        fillOpacity: 1,
        strokeColor: "#fff",
        strokeWeight: 3,
        scale: 12,
      },
      title: "Your Location",
      zIndex: 1000,
    });

    // Service provider pins
    pins.forEach((pin) => {
      const marker = new google.maps.Marker({
        map,
        position: pin.position,
        title: pin.title,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          fillColor: PIN_COLORS[pin.type],
          fillOpacity: 0.9,
          strokeColor: "#fff",
          strokeWeight: 2,
          scale: 10,
        },
      });

      // Info window
      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="padding:10px; min-width:160px; font-family:Inter,sans-serif;">
            <div style="font-size:18px; margin-bottom:4px;">${PIN_LABELS[pin.type]}</div>
            <div style="font-weight:600; font-size:14px;">${pin.title}</div>
            ${pin.rating ? `<div style="color:#f97316;">⭐ ${pin.rating.toFixed(1)}</div>` : ""}
            <div style="color:#6b7280; font-size:12px; text-transform:capitalize;">${pin.type.toLowerCase()}</div>
          </div>
        `,
      });

      marker.addListener("click", () => {
        infoWindow.open(map, marker);
        pin.onClick?.();
      });
    });

    return () => {
      mapInstanceRef.current = null;
    };
  }, [isLoaded, userPos, pins, radiusKm]);

  if (!isLoaded) {
    return (
      <div
        className="flex items-center justify-center bg-gray-100 rounded-xl animate-pulse"
        style={{ height }}
      >
        <span className="text-gray-400 text-sm">Loading map…</span>
      </div>
    );
  }

  return (
    <div className="relative rounded-xl overflow-hidden shadow-md">
      <div ref={mapRef} style={{ height }} className="w-full" />
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg shadow p-3 flex flex-col gap-1 text-xs">
        {Object.entries(PIN_LABELS).map(([type, emoji]) => (
          <div key={type} className="flex items-center gap-2">
            <span style={{ color: PIN_COLORS[type as MapPin["type"]] }}>●</span>
            <span>
              {emoji} {type.charAt(0) + type.slice(1).toLowerCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
