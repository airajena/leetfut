import "server-only";










export type LeetErrorType = "notfound" | "ratelimit" | "network" | "invalid";

export interface LeetError {
  type: LeetErrorType;
  message: string;
}

export interface RawPayload {
  username: string;
  realName: string | null;
  avatarUrl: string;
  countryName: string | null;
  ranking: number; 
  reputation: number;
  solvedTotal: number;
  solvedEasy: number;
  solvedMedium: number;
  solvedHard: number;
  submissionsTotal: number; 
  languages: string[]; 
  badgeCount: number;
  contestsAttended: number;
  contestRating: number; 
  contestGlobalRanking: number | null;
  contestTopPercentage: number | null; 
  recentSolvedCount: number; 
}

const ENDPOINT = "https://leetcode.com/graphql";
const VALID = /^[a-zA-Z0-9_-]{1,40}$/;
const REQUEST_TIMEOUT_MS = 8_000;

const fail = (type: LeetErrorType, message: string): never => {
  throw { type, message } satisfies LeetError;
};

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

interface DifficultyCount {
  difficulty: "All" | "Easy" | "Medium" | "Hard";
  count: number;
  submissions?: number;
}

interface MatchedUser {
  username: string;
  profile: {
    ranking: number;
    realName: string | null;
    userAvatar: string;
    countryName: string | null;
    reputation: number;
  };
  submitStats: {
    acSubmissionNum: DifficultyCount[];
    totalSubmissionNum: DifficultyCount[];
  };
  languageProblemCount: { languageName: string; problemsSolved: number }[];
  badges: { displayName: string }[];
}

interface ContestRanking {
  attendedContestsCount: number;
  rating: number;
  globalRanking: number | null;
  topPercentage: number | null;
}

interface RecentSubmission {
  timestamp: string; 
}

interface QueryResponse {
  matchedUser: MatchedUser | null;
  userContestRanking: ContestRanking | null;
  recentAcSubmissionList: RecentSubmission[] | null;
}

const QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile { ranking realName userAvatar countryName reputation }
      submitStats {
        acSubmissionNum { difficulty count }
        totalSubmissionNum { difficulty count }
      }
      languageProblemCount { languageName problemsSolved }
      badges { displayName }
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
      globalRanking
      topPercentage
    }
    recentAcSubmissionList(username: $username, limit: 100) {
      timestamp
    }
  }`;

async function gql(username: string, retries = 1): Promise<QueryResponse> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    let res: Response;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), REQUEST_TIMEOUT_MS);
    try {
      res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Referer: "https://leetcode.com",
        },
        body: JSON.stringify({ query: QUERY, variables: { username } }),
        signal: ctrl.signal,
      });
    } catch {
      if (attempt < retries) {
        await delay();
        continue;
      }
      return fail("network", "Couldn't reach LeetCode — check your connection.");
    } finally {
      clearTimeout(timer);
    }

    if (res.status === 403 || res.status === 429) {
      return fail("ratelimit", "LeetCode rate limit hit. Try again shortly.");
    }
    if (res.status >= 500) {
      if (attempt < retries) {
        await delay();
        continue;
      }
      return fail("network", `LeetCode is unavailable (${res.status}).`);
    }
    if (!res.ok) return fail("network", `LeetCode returned an error (${res.status}).`);

    let body: { data?: QueryResponse; errors?: { message?: string }[] };
    try {
      body = await res.json();
    } catch {
      if (attempt < retries) {
        await delay();
        continue;
      }
      return fail("network", "LeetCode returned a malformed response.");
    }
    if (!body.data) return fail("network", body.errors?.[0]?.message ?? "LeetCode query failed.");
    return body.data;
  }
  return fail("network", "LeetCode request failed."); 
}

const countAt = (arr: DifficultyCount[], difficulty: DifficultyCount["difficulty"]) =>
  arr.find((d) => d.difficulty === difficulty)?.count ?? 0;

const ONE_YEAR_AGO_S = () => Math.floor(Date.now() / 1000) - 365 * 24 * 60 * 60;

export async function fetchProfile(username: string): Promise<RawPayload> {
  const login = username.trim().replace(/^@/, "");
  if (!VALID.test(login)) return fail("invalid", "That doesn't look like a LeetCode username.");

  const data = await gql(login);
  if (!data.matchedUser) return fail("notfound", "No LeetCode user by that name.");

  return normalize(data.matchedUser, data.userContestRanking, data.recentAcSubmissionList ?? []);
}

function normalize(user: MatchedUser, contest: ContestRanking | null, recent: RecentSubmission[]): RawPayload {
  const ac = user.submitStats.acSubmissionNum;
  const total = user.submitStats.totalSubmissionNum;
  const cutoff = ONE_YEAR_AGO_S();

  const languages = [...user.languageProblemCount]
    .filter((l) => l.problemsSolved > 0)
    .sort((a, b) => b.problemsSolved - a.problemsSolved)
    .map((l) => l.languageName);

  return {
    username: user.username,
    realName: user.profile.realName?.trim() || null,
    avatarUrl: user.profile.userAvatar,
    countryName: user.profile.countryName,
    ranking: user.profile.ranking,
    reputation: user.profile.reputation,
    solvedTotal: countAt(ac, "All"),
    solvedEasy: countAt(ac, "Easy"),
    solvedMedium: countAt(ac, "Medium"),
    solvedHard: countAt(ac, "Hard"),
    submissionsTotal: countAt(total, "All"),
    languages,
    badgeCount: user.badges.length,
    contestsAttended: contest?.attendedContestsCount ?? 0,
    contestRating: contest?.rating ?? 0,
    contestGlobalRanking: contest?.globalRanking ?? null,
    contestTopPercentage: contest?.topPercentage ?? null,
    recentSolvedCount: recent.filter((s) => Number(s.timestamp) >= cutoff).length,
  };
}
