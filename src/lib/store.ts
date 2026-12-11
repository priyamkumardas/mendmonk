import type { DateKey } from './dates';
import { firebaseEnabled } from './firebase';

export interface Profile {
  name: string;
  startDate: DateKey;
}

export interface DayLog {
  date: DateKey;
  completed: string[];
  mood?: number;
  note?: string;
}

export interface Store {
  kind: 'local' | 'cloud';
  loadProfile(): Promise<Profile | null>;
  saveProfile(profile: Profile): Promise<void>;
  loadLogs(): Promise<Record<DateKey, DayLog>>;
  saveLog(log: DayLog): Promise<void>;
  reset(): Promise<void>;
}

const PROFILE_KEY = 'mendmonk:profile';
const LOGS_KEY = 'mendmonk:logs';

export function createLocalStore(storage: Storage = localStorage): Store {
  const readLogs = (): Record<DateKey, DayLog> => JSON.parse(storage.getItem(LOGS_KEY) ?? '{}');
  return {
    kind: 'local',
    async loadProfile() {
      const raw = storage.getItem(PROFILE_KEY);
      return raw ? (JSON.parse(raw) as Profile) : null;
    },
    async saveProfile(profile) {
      storage.setItem(PROFILE_KEY, JSON.stringify(profile));
    },
    async loadLogs() {
      return readLogs();
    },
    async saveLog(log) {
      const logs = readLogs();
      logs[log.date] = log;
      storage.setItem(LOGS_KEY, JSON.stringify(logs));
    },
    async reset() {
      storage.removeItem(PROFILE_KEY);
      storage.removeItem(LOGS_KEY);
    },
  };
}

/** Uses Firestore with anonymous sign-in when Firebase is configured, otherwise this browser's storage. */
export async function createStore(): Promise<Store> {
  if (!firebaseEnabled) return createLocalStore();
  try {
    const { createCloudStore } = await import('./cloudStore');
    return await createCloudStore();
  } catch (err) {
    console.warn('MendMonk: cloud sync unavailable, using local mode.', err);
    return createLocalStore();
  }
}
