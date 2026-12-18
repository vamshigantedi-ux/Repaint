// Custom hooks for geofencing and location detection

import { useState, useEffect, useCallback } from "react";

export interface UserLocation {
  lat: number;
  lng: number;
  address?: string;
  city?: string;
  pincode?: string;
  accuracyMeters?: number;
}

type LocationStatus = "idle" | "loading" | "granted" | "denied" | "error";

/**
 * useGeolocation — detects user GPS location and optionally
 * reverse-geocodes it using the Google Maps Geocoding API.
 */
export function useGeolocation(options?: PositionOptions) {
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [status,   setStatus]   = useState<LocationStatus>("idle");
  const [error,    setError]    = useState<string | null>(null);

  const detect = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus("denied");
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setStatus("loading");
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc: UserLocation = {
          lat:            pos.coords.latitude,
          lng:            pos.coords.longitude,
          accuracyMeters: pos.coords.accuracy,
        };
        setLocation(loc);
        setStatus("granted");
      },
      (err) => {
        setStatus("denied");
        setError(err.message);
      },
      options ?? { enableHighAccuracy: true, timeout: 10_000, maximumAge: 60_000 },
    );
  }, []);

  useEffect(() => { detect(); }, [detect]);

  return { location, status, error, refetch: detect };
}

/**
 * useNearbyProviders — fetches painters/contractors/vendors
 * within radiusKm of the given coordinates.
 */
export function useNearbyProviders(
  lat: number | null,
  lng: number | null,
  { radiusKm = 25, type }: { radiusKm?: number; type?: string } = {},
) {
  const [data,    setData]    = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    if (!lat || !lng) return;

    setLoading(true);
    const params = new URLSearchParams({
      lat:    String(lat),
      lng:    String(lng),
      radius: String(radiusKm),
      ...(type ? { type } : {}),
    });

    fetch(`/api/providers/nearby?${params.toString()}`)
      .then((r) => r.json())
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [lat, lng, radiusKm, type]);

  return { data, loading, error };
}
