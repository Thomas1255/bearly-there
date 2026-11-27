import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { AppState } from 'react-native';

import { decodeProgress, localDay, type Progress } from './progress';

export const progressStorageKey = 'bearly-there/prototype/v1';

type PrototypeStore = {
  progress: Progress | null;
  loadFailed: boolean;
  retryLoad: () => void;
  today: string;
  saving: boolean;
  saveFailed: boolean;
  update: (edit: (progress: Progress) => Progress) => Promise<boolean>;
};

const PrototypeContext = createContext<PrototypeStore | null>(null);

export function PrototypeProvider({ children }: PropsWithChildren) {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [today, setToday] = useState(() => localDay(new Date()));
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const savedProgress = useRef<Progress | null>(null);
  const writeInFlight = useRef(false);

  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem(progressStorageKey)
      .then(decodeProgress)
      .then((loaded) => {
        if (!active) return;
        savedProgress.current = loaded;
        setProgress(loaded);
      })
      .catch(() => {
        if (active) setLoadFailed(true);
      });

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
    setLoadFailed(false);
    setLoadAttempt((last) => last + 1);
  }

  async function update(edit: (progress: Progress) => Progress) {
    const previous = savedProgress.current;
    if (!previous || writeInFlight.current) return false;
    const next = edit(previous);
    setSaveFailed(false);
    if (next === previous) return true;

    writeInFlight.current = true;
    setSaving(true);
    try {
      await AsyncStorage.setItem(progressStorageKey, JSON.stringify(next));
      savedProgress.current = next;
      setProgress(next);
      return true;
    } catch {
      setSaveFailed(true);
      return false;
    } finally {
      writeInFlight.current = false;
      setSaving(false);
    }
  }

  return (
    <PrototypeContext.Provider value={{ progress, loadFailed, retryLoad, today, saving, saveFailed, update }}>
      {children}
    </PrototypeContext.Provider>
  );
}

export function usePrototype() {
  const store = useContext(PrototypeContext);
  if (!store) throw new Error('PrototypeProvider is required');
  return store;
}
