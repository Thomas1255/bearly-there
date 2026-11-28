import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { AppState } from 'react-native';

import { closeStep, decodeProgress, emptyProgress, localDay, openStep, type Progress } from './progress';

export const progressStorageKey = 'bearly-there/prototype/v1';

type PrototypeStore = {
  progress: Progress | null;
  loadError: 'unavailable' | 'invalid' | null;
  retryLoad: () => void;
  today: string;
  saving: boolean;
  saveFailed: boolean;
  update: (edit: (progress: Progress) => Progress) => Promise<boolean>;
  completeStep: (day: string, openIfNeeded?: boolean) => Promise<boolean>;
  takeCelebration: (day: string) => boolean;
  resetProgress: () => Promise<boolean>;
};

const PrototypeContext = createContext<PrototypeStore | null>(null);

export function PrototypeProvider({ children }: PropsWithChildren) {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [loadError, setLoadError] = useState<PrototypeStore['loadError']>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [today, setToday] = useState(() => localDay(new Date()));
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const savedProgress = useRef<Progress | null>(null);
  const loadInFlight = useRef(true);
  const writeInFlight = useRef(false);
  const celebrationDay = useRef<string | null>(null);
  const takeCelebration = useCallback((day: string) => {
    if (celebrationDay.current !== day) return false;
    celebrationDay.current = null;
    return true;
  }, []);

  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem(progressStorageKey).then(
      (raw) => {
        if (!active) return;
        loadInFlight.current = false;
        try {
          const loaded = decodeProgress(raw);
          savedProgress.current = loaded;
          setProgress(loaded);
        } catch {
          setLoadError('invalid');
        }
      },
      () => {
        if (!active) return;
        loadInFlight.current = false;
        setLoadError('unavailable');
      },
    );

    return () => {
      active = false;
    };
  }, [loadAttempt]);

  useEffect(() => {
    const refreshDay = () => setToday(localDay(new Date()));
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refreshDay();
    });
    const calendarCheck = setInterval(refreshDay, 60_000);
    return () => {
      subscription.remove();
      clearInterval(calendarCheck);
    };
  }, []);

  function retryLoad() {
    if (loadInFlight.current || writeInFlight.current) return;
    loadInFlight.current = true;
    setLoadError(null);
    setLoadAttempt((last) => last + 1);
  }

  async function commit(next: Progress, persist: () => Promise<void>, completedDay?: string) {
    if (writeInFlight.current) return false;
    writeInFlight.current = true;
    setSaving(true);
    try {
      await persist();
      if (completedDay) celebrationDay.current = completedDay;
      savedProgress.current = next;
      setProgress(next);
      return true;
    } catch {
      return false;
    } finally {
      writeInFlight.current = false;
      setSaving(false);
    }
  }

  async function update(edit: (progress: Progress) => Progress, completedDay?: string) {
    const previous = savedProgress.current;
    if (!previous || writeInFlight.current) return false;
    const next = edit(previous);
    setSaveFailed(false);
    if (next === previous) return true;

    const saved = await commit(next, () => AsyncStorage.setItem(progressStorageKey, JSON.stringify(next)), completedDay);
    if (!saved) setSaveFailed(true);
    return saved;
  }

  function completeStep(day: string, openIfNeeded = false) {
    return update((current) => closeStep(openIfNeeded ? openStep(current, day) : current, day, 'completed'), day);
  }

  async function resetProgress() {
    if (loadInFlight.current || (!savedProgress.current && loadError !== 'invalid')) return false;
    const reset = await commit(emptyProgress, () => AsyncStorage.removeItem(progressStorageKey));
    if (reset) {
      celebrationDay.current = null;
      setLoadError(null);
      setSaveFailed(false);
    }
    return reset;
  }

  return (
    <PrototypeContext.Provider value={{
      progress, loadError, retryLoad, today, saving, saveFailed, update, resetProgress, completeStep, takeCelebration,
    }}>
      {children}
    </PrototypeContext.Provider>
  );
}

export function usePrototype() {
  const store = useContext(PrototypeContext);
  if (!store) throw new Error('PrototypeProvider is required');
  return store;
}
