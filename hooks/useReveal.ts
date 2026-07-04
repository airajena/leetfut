"use client";

import { useEffect, useState } from "react";
import type { Finish } from "@/lib/scoring/types";
import { type RevealPhase, sequenceFor } from "@/lib/reveal";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}




export function useReveal(finish: Finish): RevealPhase {
  
  const [phase, setPhase] = useState<RevealPhase>(
    () => sequenceFor(finish, false)[0]?.phase ?? "rise",
  );

  useEffect(() => {
    const steps = sequenceFor(finish, prefersReducedMotion());
    const timers = steps.slice(1).map((s) => setTimeout(() => setPhase(s.phase), s.at));
    return () => timers.forEach(clearTimeout);
  }, [finish]);

  return phase;
}
