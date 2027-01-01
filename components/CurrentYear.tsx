"use client";

import { useSyncExternalStore } from "react";

/**
 * Copyright year from the visitor's clock, so it rolls over on
 * 1 January without a redeploy. useSyncExternalStore hydrates with
 * the server snapshot (the build year baked into the prerender),
 * then React re-renders with the client snapshot after hydration,
 * so the footer shows the visitor's current year. The previous
 * useState + useEffect version never updated the DOM: the initial
 * client state already matched the effect's value, so React
 * bailed out and left the prerendered year on screen.
 */
const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

export default function CurrentYear() {
  const year = useSyncExternalStore(subscribe, getYear, getYear);
  return <span suppressHydrationWarning>{year}</span>;
}
