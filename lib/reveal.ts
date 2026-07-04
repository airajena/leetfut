import type { Finish } from "@/lib/scoring/types";








export type RevealPhase = "rise" | "ignite" | "burst" | "freeze";

export interface RevealStep {
  phase: RevealPhase;
  at: number; 
}



const BURST_TIERS: ReadonlySet<Finish> = new Set<Finish>(["toty", "icon", "totw"]);

export function hasBurst(finish: Finish): boolean {
  return BURST_TIERS.has(finish);
}

export function sequenceFor(finish: Finish, reducedMotion: boolean): RevealStep[] {
  
  if (reducedMotion) return [{ phase: "freeze", at: 0 }];

  const steps: RevealStep[] = [
    { phase: "rise", at: 0 },
    { phase: "ignite", at: 620 },
  ];

  if (hasBurst(finish)) {
    steps.push({ phase: "burst", at: 1040 });
    steps.push({ phase: "freeze", at: 1560 });
  } else {
    steps.push({ phase: "freeze", at: 1180 });
  }

  return steps;
}



export function sequenceDuration(finish: Finish, reducedMotion: boolean): number {
  const steps = sequenceFor(finish, reducedMotion);
  return steps[steps.length - 1]?.at ?? 0;
}
