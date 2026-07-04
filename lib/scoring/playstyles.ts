import { formatCount } from "../format";
import type { Playstyle, Signals } from "./types";





interface PlaystyleDef {
  name: string;
  icon: string; 
  noun: string;
  value: (s: Signals) => number;
  base: number;
  plus: number;
}

const CATALOG: PlaystyleDef[] = [
  { name: "Hard Mode", icon: "flame", noun: "hard problems solved", value: (s) => s.solved_hard, base: 50, plus: 500 },
  { name: "Century Club", icon: "star", noun: "problems solved", value: (s) => s.solved_total, base: 500, plus: 3_000 },
  { name: "Contest Grinder", icon: "zap", noun: "contests attended", value: (s) => s.contests_attended, base: 10, plus: 100 },
  { name: "Rapid Fire", icon: "fast-forward", noun: "problems solved this year", value: (s) => s.recent_solved, base: 100, plus: 1_000 },
  { name: "Marathoner", icon: "infinity", noun: "lifetime problems solved", value: (s) => s.solved_total, base: 1_000, plus: 5_000 },
  { name: "High Rated", icon: "shield", noun: "contest rating", value: (s) => s.contest_rating, base: 1_800, plus: 2_800 },
  { name: "Top Percentile", icon: "git-pull-request", noun: "top contest percentile", value: (s) => (s.contest_top_percentage ? Math.round(100 / s.contest_top_percentage) : 0), base: 10, plus: 1_000 },
  { name: "Reputable", icon: "users", noun: "reputation", value: (s) => s.reputation, base: 200, plus: 20_000 },
  { name: "Polyglot", icon: "languages", noun: "languages", value: (s) => s.languages, base: 5, plus: 9 },
  { name: "Badge Collector", icon: "folder-git", noun: "badges earned", value: (s) => s.badge_count, base: 5, plus: 20 },
  { name: "Veteran", icon: "clock", noun: "contests attended over time", value: (s) => s.contests_attended, base: 20, plus: 150 },
];

const MAX_SHOWN = 8;



export function derivePlaystyles(s: Signals): Playstyle[] {
  return CATALOG.map((def) => ({ def, val: def.value(s) }))
    .filter(({ def, val }) => val >= def.base)
    .sort((a, b) => {
      const ap = a.val >= a.def.plus;
      const bp = b.val >= b.def.plus;
      if (ap !== bp) return ap ? -1 : 1;
      return b.val / b.def.base - a.val / a.def.base;
    })
    .slice(0, MAX_SHOWN)
    .map(({ def, val }) => ({
      name: def.name,
      icon: def.icon,
      plus: val >= def.plus,
      reason: `${formatCount(val)} ${def.noun}${val >= def.plus ? " — elite tier" : ""}.`,
    }));
}
