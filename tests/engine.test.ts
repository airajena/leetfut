import { describe, expect, it } from "vitest";
import { buildCard } from "@/lib/scoring/engine";
import type { Signals } from "@/lib/scoring/types";


const base: Signals = {
  login: "octocat",
  name: "The Octocat",
  avatarUrl: "https://assets.leetcode.com/users/octocat/avatar.png",
  location: "United States",
  solved_total: 300,
  solved_easy: 100,
  solved_medium: 150,
  solved_hard: 50,
  submissions_total: 400,
  ranking: 500000,
  reputation: 200,
  languages: 3,
  rankedLanguages: ["Python3", "Java"],
  topLanguage: "Python3",
  badge_count: 3,
  contests_attended: 5,
  contest_rating: 1600,
  contest_global_ranking: 50000,
  contest_top_percentage: 10,
  recent_solved: 80,
  recent_spike: false,
};

const withLogin = (login: string): Signals => ({ ...base, login });

describe("buildCard — LeetCode scoring", () => {
  it("produces a card with all six stats in [1, 99]", () => {
    const card = buildCard(base);
    for (const k of ["pac", "sho", "pas", "dri", "def", "phy"] as const) {
      expect(card.stats[k]).toBeGreaterThanOrEqual(1);
      expect(card.stats[k]).toBeLessThanOrEqual(99);
    }
  });

  it("derives an overall in [1, 99] and a matching finish label", () => {
    const card = buildCard(base);
    expect(card.overall).toBeGreaterThanOrEqual(1);
    expect(card.overall).toBeLessThanOrEqual(99);
    expect(card.finishLabel).toBeTruthy();
  });

  it("scales overall up with stronger solved/contest signals", () => {
    const weak = buildCard(withLogin("weak-dev"));
    const strong = buildCard({
      ...withLogin("strong-dev"),
      solved_total: 3500,
      solved_hard: 900,
      contests_attended: 200,
      contest_rating: 3000,
      reputation: 50000,
      badge_count: 15,
      recent_solved: 500,
    });
    expect(strong.overall).toBeGreaterThan(weak.overall);
  });

  it("has no founder concept — no card carries a founder field", () => {
    const card = buildCard(base);
    expect("founder" in card).toBe(false);
  });
});
