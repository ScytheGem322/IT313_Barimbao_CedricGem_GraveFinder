import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';
import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { DEMO_GRAVES, GraveRecord } from '@/data/graves';
import { AppearancePreference, ActiveGraveFinderTheme, DARK_GRAVEFINDER_COLORS, LIGHT_GRAVEFINDER_COLORS } from '@/constants/gravefinder-theme';

type Settings = {
  appearance: AppearancePreference;
  showSectionLabels: boolean;
  showNavigationPath: boolean;
  newRecordNotifications: boolean;
  reminders: boolean;
};

type PersistedAppState = {
  records: GraveRecord[];
  favorites: string[];
  settings: Settings;
  deletedRecordIds?: string[];
};

type GraveFinderContextValue = PersistedAppState & {
  ready: boolean;
  addRecord: (record: Omit<GraveRecord, 'id' | 'isDemo' | 'source' | 'latitude' | 'longitude'>) => GraveRecord;
  deleteRecord: (id: string) => void;
  toggleFavorite: (id: string) => void;
  updateSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  recordById: (id?: string) => GraveRecord | undefined;
};

const STORAGE_KEY = 'gravefinder.local-data.v1';
const DEFAULT_SETTINGS: Settings = {
  appearance: 'light',
  showSectionLabels: true,
  showNavigationPath: true,
  newRecordNotifications: true,
  reminders: false,
};

const GraveFinderContext = createContext<GraveFinderContextValue | null>(null);

function sameGravePlot(a: GraveRecord, b: GraveRecord) {
  const aGraveId = a.graveId.trim().toLowerCase();
  const bGraveId = b.graveId.trim().toLowerCase();
  if (aGraveId && bGraveId && aGraveId === bGraveId) return true;

  return Boolean(
    a.block && b.block && a.column != null && b.column != null && a.row != null && b.row != null &&
    a.block.trim().toLowerCase() === b.block.trim().toLowerCase() &&
    a.column === b.column &&
    a.row === b.row,
  );
}

export function GraveFinderProvider({ children }: PropsWithChildren) {
  const [records, setRecords] = useState<GraveRecord[]>(DEMO_GRAVES);
  const [favorites, setFavorites] = useState<string[]>(['demo-maria', 'demo-family', 'demo-pedro']);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [deletedRecordIds, setDeletedRecordIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<PersistedAppState>;
          if (active && Array.isArray(parsed.records)) {
            const deletedIds = Array.isArray(parsed.deletedRecordIds) ? parsed.deletedRecordIds : [];
            setDeletedRecordIds(deletedIds);
            const savedRecords = parsed.records as GraveRecord[];
            const savedById = new Map(savedRecords.map((record) => [record.id, record]));
            const builtIns = DEMO_GRAVES.filter((record) => !deletedIds.includes(record.id)).map((record) => {
              const saved = savedById.get(record.id);
              return saved
                ? { ...record, ...saved, name: record.name, aliases: record.aliases, graveId: record.graveId, photoAsset: record.photoAsset }
                : record;
            });
            const savedCustomRecords = savedRecords.filter((record, index) =>
              !deletedIds.includes(record.id) &&
              !DEMO_GRAVES.some((builtIn) => builtIn.id === record.id || sameGravePlot(builtIn, record)) &&
              !savedRecords.slice(0, index).some((earlier) => sameGravePlot(earlier, record)),
            );
            setRecords([...builtIns, ...savedCustomRecords]);
          }
          if (active && Array.isArray(parsed.favorites)) setFavorites(parsed.favorites);
          if (active && parsed.settings) setSettings({ ...DEFAULT_SETTINGS, ...parsed.settings });
        }
      } catch {
        // Keep the built-in demo data if saved data cannot be read.
      } finally {
        if (active) setReady(true);
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const value: PersistedAppState = { records, favorites, settings, deletedRecordIds };
    void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(value)).catch(() => undefined);
  }, [records, favorites, settings, deletedRecordIds, ready]);

  const addRecord = useCallback<GraveFinderContextValue['addRecord']>((record) => {
    const created: GraveRecord = {
      ...record,
      id: `user-${Date.now()}`,
      latitude: null,
      longitude: null,
      isDemo: false,
      source: 'user',
    };
    setRecords((current) => [created, ...current]);
    return created;
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [id, ...current]);
  }, []);

  const deleteRecord = useCallback((id: string) => {
    setRecords((current) => current.filter((record) => record.id !== id));
    setFavorites((current) => current.filter((favoriteId) => favoriteId !== id));
    setDeletedRecordIds((current) => current.includes(id) ? current : [...current, id]);
  }, []);

  const updateSetting = useCallback<GraveFinderContextValue['updateSetting']>((key, value) => {
    setSettings((current) => ({ ...current, [key]: value }));
  }, []);

  const recordById = useCallback((id?: string) => records.find((record) => record.id === id), [records]);

  const value = useMemo(() => ({ records, favorites, settings, ready, addRecord, deleteRecord, toggleFavorite, updateSetting, recordById }), [records, favorites, settings, ready, addRecord, deleteRecord, toggleFavorite, updateSetting, recordById]);

  return <GraveFinderContext.Provider value={value}>{children}</GraveFinderContext.Provider>;
}

export function useGraveFinder() {
  const context = useContext(GraveFinderContext);
  if (!context) throw new Error('useGraveFinder must be used inside GraveFinderProvider.');
  return context;
}

export function useAppTheme(): ActiveGraveFinderTheme {
  const { settings } = useGraveFinder();
  const systemScheme = useColorScheme();
  const isDark = settings.appearance === 'dark' || (settings.appearance === 'system' && systemScheme === 'dark');
  return useMemo(() => isDark ? { ...DARK_GRAVEFINDER_COLORS, isDark: true } : { ...LIGHT_GRAVEFINDER_COLORS, isDark: false }, [isDark]);
}
