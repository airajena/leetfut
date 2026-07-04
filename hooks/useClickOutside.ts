"use client";

import { useEffect, type RefObject } from "react";






export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  active: boolean,
  onOutside: () => void,
): void {
  useEffect(() => {
    if (!active) return;
    const handle = (e: Event) => {
      const el = ref.current;
      if (el && !el.contains(e.target as Node)) onOutside();
    };
    
    
    document.addEventListener("pointerdown", handle, true);
    document.addEventListener("focusin", handle, true);
    return () => {
      document.removeEventListener("pointerdown", handle, true);
      document.removeEventListener("focusin", handle, true);
    };
  }, [ref, active, onOutside]);
}
