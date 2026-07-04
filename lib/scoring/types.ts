export type StatKey = "pac" | "sho" | "pas" | "dri" | "def" | "phy";
export type Stats = Record<StatKey, number>;
export type Profile = Record<StatKey, number>;

export type Finish = "bronze" | "silver" | "gold" | "totw" | "toty" | "icon";
export type Position = "ST" | "RW" | "CAM" | "CM" | "CDM" | "CB";
export type Family = "Forward" | "Playmaker" | "Anchor";

export interface Signals {
  login: string;
  name: string;
  avatarUrl: string;
  location: string | null; 
  solved_total: number;
  solved_easy: number;
  solved_medium: number;
  solved_hard: number;
  submissions_total: number; 
  ranking: number; 
  reputation: number;
  languages: number; 
  
  
  rankedLanguages?: string[];
  topLanguage?: string | null;
  badge_count: number; 
  contests_attended: number;
  contest_rating: number; 
  contest_global_ranking: number | null;
  contest_top_percentage: number | null; 
  recent_solved: number; 
  recent_spike: boolean;
}

export type WorkRateLevel = "High" | "Med" | "Low";

export interface Playstyle {
  name: string;
  icon: string; 
  plus: boolean; 
  reason: string; 
}

export interface Metric {
  label: string;
  value: number; 
  unit?: string; 
  score: number; 
}

export interface Report {
  skillMoves: number; 
  weakFoot: number; 
  workRate: { attack: WorkRateLevel; defense: WorkRateLevel };
  style: string;
  
  reasons: { skillMoves: string; weakFoot: string; workRate: string; style: string };
  playstyles: Playstyle[];
  metrics: Metric[];
}

export interface Archetype {
  name: string;
  blurb: string;
}

export interface Card {
  login: string;
  name: string;
  avatarUrl: string;
  
  
  country: string;
  club: string;
  stats: Stats;
  position: Position;
  family: Family;
  baseOVR: number;
  overall: number;
  finish: Finish;
  finishLabel: string;
  archetype: string;
  archetypeBlurb: string;
  legacy: { L: number };
  
  
  
  
  topLanguage?: string | null;
  languageLogo?: { name: string; slug: string } | null;
  report: Report;
}
