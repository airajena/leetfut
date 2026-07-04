import { formatCount } from "../format";
import { STATS } from "./constants";
import type { Metric, Signals, Stats, WorkRateLevel } from "./types";




const Lg = (x: number) => Math.log10(Math.max(0, x) + 1);
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));


const score99 = (value: number, ref: number) =>
  value <= 0 ? 0 : clamp(Math.round(99 * (Lg(value) / Lg(ref))), 1, 99);


export function deriveSkillMoves(s: Signals): { value: number; reason: string } {
  let value = s.languages >= 10 ? 5 : s.languages >= 7 ? 4 : s.languages >= 4 ? 3 : s.languages >= 2 ? 2 : 1;
  const bonus = s.solved_total >= 500 && value < 5;
  if (bonus) value += 1;
  const reason = `Technical range: ${s.languages} language${s.languages === 1 ? "" : "s"}${
    bonus ? ` across ${formatCount(s.solved_total)} solved` : ""
  }.`;
  return { value, reason };
}



export function deriveWeakFoot(stats: Stats): { value: number; reason: string } {
  const sorted = STATS.map((k) => stats[k]).sort((a, b) => a - b);
  const weakSide = Math.round((sorted[0] + sorted[1] + sorted[2]) / 3);
  const value = weakSide >= 72 ? 5 : weakSide >= 63 ? 4 : weakSide >= 54 ? 3 : weakSide >= 45 ? 2 : 1;
  return { value, reason: `Off-foot: your three weakest stats average ${weakSide}/99.` };
}

const rate = (v: number): WorkRateLevel => (v >= 68 ? "High" : v >= 50 ? "Med" : "Low");


export function deriveWorkRate(stats: Stats): { attack: WorkRateLevel; defense: WorkRateLevel; reason: string } {
  const attack = rate(Math.round((stats.pac + stats.sho) / 2));
  const defense = rate(stats.def);
  return {
    attack,
    defense,
    reason: `Attack ${attack} from solving output (recent pace, hard problems); defense ${defense} from acceptance rate & reputation.`,
  };
}


export function deriveStyle(s: Signals): { value: string; reason: string } {
  if (s.recent_spike) return { value: "Explosive", reason: "A recent burst well above your usual pace." };
  if (s.badge_count >= 8 && s.recent_solved >= 100)
    return { value: "Relentless", reason: "A long badge shelf, still solving all year round." };
  if (s.badge_count >= 5 && s.contests_attended >= 10)
    return { value: "Controlled", reason: "A long, steady track record across contests." };
  if (s.contest_rating >= 2200 && s.recent_solved < 50)
    return { value: "Clinical", reason: "A high rating from past contests, quiet lately." };
  if (s.recent_solved >= 50) return { value: "Industrious", reason: "Steadily solving this year." };
  return { value: "Measured", reason: "Light recent activity." };
}

interface MetricDef {
  label: string;
  unit: string;
  ref: number; 
  value: (s: Signals) => number;
}


const CORE_METRICS: MetricDef[] = [
  { label: "Problems solved", unit: "solved", ref: 3_000, value: (s) => s.solved_total },
  { label: "Hard solved", unit: "hard", ref: 800, value: (s) => s.solved_hard },
  { label: "Contest rating", unit: "rating", ref: 3_000, value: (s) => Math.round(s.contest_rating) },
  { label: "Contests attended", unit: "contests", ref: 200, value: (s) => s.contests_attended },
  { label: "Languages", unit: "languages", ref: 15, value: (s) => s.languages },
  { label: "Reputation", unit: "rep", ref: 100_000, value: (s) => s.reputation },
  { label: "Badges", unit: "badges", ref: 25, value: (s) => s.badge_count },
  { label: "Recent solved", unit: "solved", ref: 1_500, value: (s) => s.recent_solved },
];



const OPTIONAL_METRICS: MetricDef[] = [
  { label: "Easy solved", unit: "easy", ref: 900, value: (s) => s.solved_easy },
  { label: "Medium solved", unit: "medium", ref: 2_000, value: (s) => s.solved_medium },
  {
    label: "Acceptance rate",
    unit: "%",
    ref: 100,
    value: (s) => Math.round((s.solved_total / Math.max(s.submissions_total, 1)) * 100),
  },
  { label: "Global rank", unit: "rank", ref: 4_000_000, value: (s) => Math.max(0, 4_000_000 - s.ranking) },
];

const toMetric = (def: MetricDef, s: Signals): Metric => {
  const value = def.value(s);
  return { label: def.label, value, unit: def.unit, score: score99(value, def.ref) };
};




export function deriveMetrics(s: Signals): Metric[] {
  const core = CORE_METRICS.map((d) => toMetric(d, s));
  const shown = core.filter((m) => m.value > 0); 
  const fillerCount = Math.max(0, core.length - shown.length - 1);
  const fillers = OPTIONAL_METRICS.map((d) => toMetric(d, s))
    .filter((m) => m.value > 0)
    .slice(0, fillerCount);
  return [...shown, ...fillers];
}
