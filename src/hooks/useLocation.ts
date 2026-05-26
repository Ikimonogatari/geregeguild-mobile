import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

export interface Coord { lat: number; lng: number; accuracy: number }

export function useLocation() {
  const [coord, setCoord] = useState<Coord | null>(null);
  const [status, setStatus] = useState<'idle' | 'requesting' | 'denied' | 'ready' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let sub: Location.LocationSubscription | null = null;
    (async () => {
      setStatus('requesting');
      const perm = await Location.requestForegroundPermissionsAsync();
      if (!mounted) return;
      if (perm.status !== 'granted') { setStatus('denied'); return; }
      try {
        sub = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.High, distanceInterval: 5, timeInterval: 5000 },
          (loc) => {
            setCoord({ lat: loc.coords.latitude, lng: loc.coords.longitude, accuracy: loc.coords.accuracy ?? 0 });
            setStatus('ready');
          },
        );
      } catch (e: any) {
        setError(e.message); setStatus('error');
      }
    })();
    return () => { mounted = false; sub?.remove(); };
  }, []);

  return { coord, status, error };
}
