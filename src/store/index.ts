import { useSyncExternalStore } from 'react';
import type { Session } from '@/types';
import { STORAGE_KEYS } from '@/utils/constants';
import { safeStorage } from '@/utils/helpers';

/**
 * Minimal external store (no dependencies). Components subscribe with
 * `useStore(store, selector)`; non-React code (services) reads with
 * `store.getState()`.
 */
export interface Store<T> {
  getState: () => T;
  setState: (next: T | ((prev: T) => T)) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createStore<T>(initial: T, options?: { persistKey?: string }): Store<T> {
  let state: T = options?.persistKey ? safeStorage.get<T>(options.persistKey, initial) : initial;
  const listeners = new Set<() => void>();

  return {
    getState: () => state,
    setState: (next) => {
      const value = typeof next === 'function' ? (next as (prev: T) => T)(state) : next;
      if (Object.is(value, state)) return;
      state = value;
      if (options?.persistKey) {
        if (value === null || value === undefined) safeStorage.remove(options.persistKey);
        else safeStorage.set(options.persistKey, value);
      }
      listeners.forEach((l) => l());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

export function useStore<T, S>(store: Store<T>, selector: (state: T) => S): S {
  return useSyncExternalStore(
    store.subscribe,
    () => selector(store.getState()),
    () => selector(store.getState()),
  );
}

/** Signed-in session, persisted across reloads. */
export const sessionStore = createStore<Session | null>(null, { persistKey: STORAGE_KEYS.session });
