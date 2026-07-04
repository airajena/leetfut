import { countryForLogin } from "../geo";
import { topLanguageLogo } from "../leetcode/languages";
import { deriveMetrics, deriveSkillMoves, deriveStyle, deriveWeakFoot, deriveWorkRate } from "./attributes";
import { ATTACK_STATS, FINISH_LABELS, K, STATS, WEIGHTS } from "./constants";
import { derivePlaystyles } from "./playstyles";
import type {
  Archetype,
  Card,
  Family,
  Finish,
  Position,
  Profile,
  Signals,
  StatKey,
  Stats,
} from "./types";

const Lg = (x: number) => Math.log10(Math.max(0, x) + 1);
const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));
const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length;
const vals = (s: Profile) => STATS.map((k) => s[k]);


function rawStats(s: Signals): Stats {
  const acceptance = s.solved_total / Math.max(s.submissions_total, 1); 
  const o: Stats = {
    
    pac: 36 + 13 * Lg(s.recent_solved),
    
    
    sho: 36 + 12 * Lg(s.solved_total) + 8 * Lg(s.solved_hard),
    
    
    pas: 40 + 11 * Lg(s.contests_attended) + 9 * Lg(s.contest_rating),
    
    
    
    dri: 58 + 7 * Math.sqrt(s.languages),
    
    
    def: 40 + 30 * acceptance + 8 * Lg(s.reputation),
    
    
    phy: 40 + 9 * Lg(s.solved_total) + 2.4 * Math.min(s.badge_count, 15),
  };
  for (const k of STATS) o[k] = clamp(Math.round(o[k]), 1, 99);
  return o;
}


function center(s: Signals): number {
  const { w1, w2, w3, w4, b, lo, hi } = K.magnitude;
  const M = sigmoid(
    w1 * Lg(s.solved_total) +
      w2 * Lg(s.contest_rating) +
      w3 * Lg(s.reputation) +
      w4 * Math.min(s.badge_count, 15) +
      b,
  );
  return lerp(lo, hi, M);
}


function zscore(raw: Stats): Profile {
  const v = vals(raw);
  const m = mean(v);
  const sd = Math.sqrt(mean(v.map((x) => (x - m) ** 2))) || 1;
  const p = {} as Profile;
  STATS.forEach((k, i) => (p[k] = (v[i] - m) / sd));
  return p;
}


function applyTension(p: Profile): Profile {
  const out = { ...p };
  for (const [a, b] of K.tension.pairs) {
    const overlap = Math.max(0, Math.min(out[a], out[b]));
    const weaker = out[a] <= out[b] ? a : b;
    out[weaker] -= K.tension.alpha * overlap;
  }
  return out;
}


function spike(p: Profile, c: number): Stats {
  const v = vals(p);
  const lop = clamp((Math.max(...v) - Math.min(...v)) / 4, 0, 1);
  const spread = K.spike.base * (1 + lop);
  const m = mean(v);
  const raw = {} as Stats;
  STATS.forEach((k) => (raw[k] = c + spread * (p[k] - m)));
  
  
  
  
  const am = mean(ATTACK_STATS.map((k) => raw[k]));
  ATTACK_STATS.forEach((k) => (raw[k] = am + K.spike.cohesion * (raw[k] - am)));
  const stats = {} as Stats;
  STATS.forEach((k) => (stats[k] = clamp(Math.round(raw[k]), 1, 99)));
  return stats;
}

function positionFromShape(st: Stats): { position: Position; family: Family } {
  const fam: Record<Family, number> = {
    Forward: st.sho + st.pac,
    Playmaker: st.pas + st.dri,
    Anchor: st.def + st.phy,
  };
  const family = (Object.keys(fam) as Family[]).sort((a, b) => fam[b] - fam[a])[0];
  const position: Position =
    family === "Forward"
      ? st.pac > st.sho
        ? "RW"
        : "ST"
      : family === "Playmaker"
        ? st.pas > st.dri
          ? "CM"
          : "CAM"
        : st.def > st.phy
          ? "CB"
          : "CDM";
  return { position, family };
}


function weightedOVR(stats: Stats, family: Family): number {
  const w = WEIGHTS[family];
  const ovr = STATS.reduce((s, k) => s + stats[k] * w[k], 0);
  return Math.min(Math.round(ovr), K.ovrCap);
}





function legacyScore(s: Signals): number {
  const { a, b, c, d, e, f, activeCap } = K.legacy;
  const z =
    a * Math.log(s.badge_count + 1) +
    b * Math.min(s.contests_attended / 10, activeCap) +
    c * Lg(s.contest_rating) +
    d * Lg(s.reputation) +
    e * Lg(s.solved_total) -
    f;
  return sigmoid(z);
}

function pickFinish(overall: number, L: number, recentSpike: boolean): Finish {
  if (overall >= K.finish.iconMin) return "icon";
  if (overall >= K.finish.totyMin && L >= K.finish.totyLegacy) return "toty";
  if (recentSpike && overall >= K.finish.silverMin) return "totw";
  if (overall >= K.finish.goldMin) return "gold";
  if (overall >= K.finish.silverMin) return "silver";
  return "bronze";
}

function archetypeFromShape(st: Stats, finish: Finish): Archetype {
  if (finish === "icon")
    return { name: "Grandmaster", blurb: "hall-of-fame solver — high and balanced, earned over years" };
  const top = [...STATS].sort((a, b) => st[b] - st[a]);
  const peak = st[top[0]];
  const top2 = top.slice(0, 2);
  const has = (a: StatKey, b: StatKey) => top2.includes(a) && top2.includes(b);
  if (top[0] === "sho" && st.def < peak - 18 && st.pas < peak - 12)
    return { name: "Hard Closer", blurb: "clinical on the hard problems — a pure high-volume finisher" };
  if (top[0] === "pas" && top2.includes("def"))
    return { name: "Contest Strategist", blurb: "deep tactician — consistent, rated, and reads the field" };
  if (top[0] === "def" && top2.includes("pas"))
    return { name: "Precision Solver", blurb: "high acceptance rate — clean submissions, few wasted attempts" };
  if (top[0] === "dri")
    return { name: "Polyglot", blurb: "the generalist — fluent across many languages and paradigms" };
  if (has("phy", "sho")) return { name: "Volume Grinder", blurb: "a prolific solver whose output keeps climbing" };
  if (has("phy", "pac") || has("pac", "dri"))
    return { name: "Daily Grinder", blurb: "the engine — a relentless, consistent daily solver" };
  if (top[0] === "def")
    return { name: "Precision Solver", blurb: "high acceptance rate — clean submissions, few wasted attempts" };
  if (top[0] === "sho")
    return { name: "Hard Closer", blurb: "clinical on the hard problems — a pure high-volume finisher" };
  return { name: "Daily Grinder", blurb: "the engine — a relentless, consistent daily solver" };
}

export function buildCard(s: Signals): Card {
  const stats = spike(applyTension(zscore(rawStats(s))), center(s));
  const { position, family } = positionFromShape(stats);
  const baseOVR = weightedOVR(stats, family);
  const L = legacyScore(s);
  const overall = clamp(baseOVR + Math.round(K.legacy.bonusMax * L), 1, 99);
  const finish: Finish = pickFinish(overall, L, s.recent_spike);
  const archetype = archetypeFromShape(stats, finish);
  const skill = deriveSkillMoves(s);
  const weak = deriveWeakFoot(stats);
  const work = deriveWorkRate(stats);
  const style = deriveStyle(s);
  
  
  const languageLogo = topLanguageLogo(s.rankedLanguages ?? []);
  return {
    login: s.login,
    name: s.name,
    avatarUrl: s.avatarUrl,
    country: countryForLogin(s.location) ?? "",
    club: finish === "icon" ? "legends" : "neutral",
    stats,
    position,
    family,
    baseOVR,
    overall,
    finish,
    finishLabel: FINISH_LABELS[finish],
    archetype: archetype.name,
    archetypeBlurb: archetype.blurb,
    topLanguage: s.topLanguage ?? null,
    languageLogo,
    legacy: { L },
    report: {
      skillMoves: skill.value,
      weakFoot: weak.value,
      workRate: { attack: work.attack, defense: work.defense },
      style: style.value,
      reasons: {
        skillMoves: skill.reason,
        weakFoot: weak.reason,
        workRate: work.reason,
        style: style.reason,
      },
      playstyles: derivePlaystyles(s),
      metrics: deriveMetrics(s),
    },
  };
}
