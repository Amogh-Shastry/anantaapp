import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * Storage abstraction. Secrets (auth tokens, encryption keys) go through
 * `secureStorage`, which uses the device keychain/keystore on native and
 * falls back to localStorage on web (where SecureStore is unavailable).
 * Non-sensitive cache uses `appStorage` (AsyncStorage).
 */
export interface KeyValueStore {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
}

export const appStorage: KeyValueStore = {
  get: (key) => AsyncStorage.getItem(key),
  set: (key, value) => AsyncStorage.setItem(key, value),
  remove: (key) => AsyncStorage.removeItem(key),
};

const webSecureFallback: KeyValueStore = {
  async get(key) {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(key);
  },
  async set(key, value) {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  },
  async remove(key) {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  },
};

export const secureStorage: KeyValueStore =
  Platform.OS === 'web'
    ? webSecureFallback
    : {
        get: (key) => SecureStore.getItemAsync(key),
        set: (key, value) => SecureStore.setItemAsync(key, value),
        remove: (key) => SecureStore.deleteItemAsync(key),
      };

export const StorageKeys = {
  accessToken: 'ananta.auth.access',
  refreshToken: 'ananta.auth.refresh',
  language: 'ananta.prefs.language',
  theme: 'ananta.prefs.theme',
  onboarding: 'ananta.onboarding',
  journalKey: 'ananta.journal.key',
} as const;
