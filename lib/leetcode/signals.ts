import type { RawPayload } from "./client";
import type { Signals } from "@/lib/scoring/types";



export function signalsFromPayload(p: RawPayload): Signals {
  
  
  const rankedLanguages = p.languages;

  
  
  
  const impliedYears = Math.max(1, p.badgeCount / 2);
  const recent_spike = p.recentSolvedCount > 2 * (p.solvedTotal / impliedYears);

  return {
    login: p.username,
    name: p.realName || p.username,
    avatarUrl: p.avatarUrl,
    location: p.countryName,
    solved_total: p.solvedTotal,
    solved_easy: p.solvedEasy,
    solved_medium: p.solvedMedium,
    solved_hard: p.solvedHard,
    submissions_total: p.submissionsTotal,
    ranking: p.ranking,
    reputation: p.reputation,
    languages: rankedLanguages.length,
    rankedLanguages,
    topLanguage: rankedLanguages[0] ?? null,
    badge_count: p.badgeCount,
    contests_attended: p.contestsAttended,
    contest_rating: p.contestRating,
    contest_global_ranking: p.contestGlobalRanking,
    contest_top_percentage: p.contestTopPercentage,
    recent_solved: p.recentSolvedCount,
    recent_spike,
  };
}
