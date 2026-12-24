"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const BUILD_YEAR = new Date().getFullYear();

/**
 * The current year. Pages are built ahead of time, so the server value is the
 * build year; the browser swaps in today's year, keeping the copyright line
 * current even if the site goes a long time without a rebuild.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
  return <>{year}</>;
}
