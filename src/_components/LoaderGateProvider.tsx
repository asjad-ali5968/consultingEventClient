"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const sessionKey = "first-visit-loader-shown";
const changes = new EventTarget();
let completed = false;

function subscribe(notify: () => void) {
  changes.addEventListener("change", notify);
  return () => changes.removeEventListener("change", notify);
}

function hasCompleted() {
  try {
    return completed || sessionStorage.getItem(sessionKey) === "1";
  } catch {
    return completed;
  }
}

function markLoaderComplete() {
  completed = true;
  try {
    sessionStorage.setItem(sessionKey, "1");
  } catch {
    // Still dismiss the loader in browsers that restrict storage.
  }
  changes.dispatchEvent(new Event("change"));
}

type LoaderGateContextValue = {
  contentVisible: boolean;
  markLoaderComplete: () => void;
};

const LoaderGateContext = createContext<LoaderGateContextValue | null>(null);

export function LoaderGateProvider({ children }: { children: ReactNode }) {
  const contentVisible = useSyncExternalStore(subscribe, hasCompleted, () => true);

  const value = useMemo(
    () => ({ contentVisible, markLoaderComplete }),
    [contentVisible],
  );

  return (
    <LoaderGateContext.Provider value={value}>
      {children}
    </LoaderGateContext.Provider>
  );
}

export function useLoaderGate() {
  const ctx = useContext(LoaderGateContext);
  if (!ctx) {
    throw new Error("useLoaderGate must be used within LoaderGateProvider");
  }
  return ctx;
}
