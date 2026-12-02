"use client";

import { useEffect, useRef } from "react";

/**
 * Moves focus to the page's main heading (or, without one, to the main landmark) when focus has
 * been lost to the document body. Used after a retry replaces the failure state that held the
 * focused "Try again" button (WCAG 2.4.3 Focus Order; Issue #19).
 */
export function focusMainHeadingIfFocusLost() {
  const active = document.activeElement;
  if (active && active !== document.body && active.isConnected) return;
  const main = document.getElementById("main-content");
  const heading = main?.querySelector<HTMLElement>("h1");
  const target = heading ?? main;
  if (!target) return;
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus();
}

/**
 * For a component that offers "Try again": call the returned `markRetry()` when a retry starts.
 * If the retry succeeds, the component unmounts with the new content and its focused button
 * disappears; focus then moves to the page's main heading instead of being lost. If the retry
 * fails again, the component stays mounted and focus stays on the button. Nothing else about the
 * retry (for example `router.refresh()`) changes.
 */
export function useFocusHeadingAfterRetry() {
  const state = useRef({ retrying: false });
  useEffect(() => {
    const current = state.current;
    // A fresh mount (including React's development double-mount) is not a retry.
    current.retrying = false;
    return () => {
      if (current.retrying) focusMainHeadingIfFocusLost();
    };
  }, []);
  return function markRetry() {
    state.current.retrying = true;
  };
}
