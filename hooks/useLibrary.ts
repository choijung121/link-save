import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';
import { emptyLibrary, Library } from '../lib/library';
import { createLibraryWriter, loadLibrary } from '../lib/storage';

/** Owns loading and serialized persistence; publishes changes only after a successful save. */
export function useLibrary() {
  const [library, setLibrary] = useState<Library>(emptyLibrary);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reload, setReload] = useState(0);
  const writer = useRef<ReturnType<typeof createLibraryWriter> | null>(null);
  useEffect(() => {
    let alive = true;
    writer.current = null;
    setLoading(true);
    setLoadError(false);
    void loadLibrary(AsyncStorage)
      .then((data) => {
        if (!alive) return;
        setLibrary(data);
        writer.current = createLibraryWriter(AsyncStorage, data, (next) => {
          if (alive) setLibrary(next);
        });
      })
      .catch(() => {
        if (alive) setLoadError(true);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
      writer.current = null;
    };
  }, [reload]);
  const update = useCallback(async (change: (current: Library) => Library) => {
    if (!writer.current) throw new Error('Your library is still loading.');
    await writer.current(change);
  }, []);
  const retry = useCallback(() => setReload((value) => value + 1), []);
  return { library, loading, loadError, update, retry };
}
