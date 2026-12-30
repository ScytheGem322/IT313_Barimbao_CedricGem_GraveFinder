import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

export type Coordinates = { latitude: number; longitude: number };

export function useDeviceLocation(watch = true) {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'denied' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    let subscription: Location.LocationSubscription | null = null;

    async function start() {
      try {
        const permission = await Location.requestForegroundPermissionsAsync();
        if (!active) return;
        if (permission.status !== 'granted') {
          setStatus('denied');
          return;
        }

        const first = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        if (!active) return;
        setCoordinates({ latitude: first.coords.latitude, longitude: first.coords.longitude });
        setAccuracy(first.coords.accuracy ?? null);
        setStatus('ready');

        if (watch) {
          subscription = await Location.watchPositionAsync(
            { accuracy: Location.Accuracy.Balanced, distanceInterval: 5, timeInterval: 3000 },
            (update) => {
              if (!active) return;
              setCoordinates({ latitude: update.coords.latitude, longitude: update.coords.longitude });
              setAccuracy(update.coords.accuracy ?? null);
            },
          );
        }
      } catch {
        if (active) setStatus('error');
      }
    }

    void start();
    return () => {
      active = false;
      subscription?.remove();
    };
  }, [watch]);

  return { coordinates, accuracy, status };
}
