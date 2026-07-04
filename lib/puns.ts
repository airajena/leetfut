

export const PUNS: readonly string[] = [
  "Measuring your PRs (Penalty Resistance)…",
  "Calculating your xG (eXpected Greatness)…",
  "Checking VAR (Version & Review)…",
  "Counting clean sheets (zero-bug commits)…",
  "Reviewing the tape (your commit history)…",
  "Assessing first touch (force-push reflexes)…",
  "Timing your sprints (and your sprints)…",
  "Scouting your set pieces (merge conflicts)…",
  "Weighing your transfer fee (star count)…",
  "Inspecting your stamina (contribution streak)…",
  "Reading your through-balls (pull requests)…",
  "Grading your work rate (commits per night)…",
];


export function punAt(tick: number): string {
  return PUNS[((tick % PUNS.length) + PUNS.length) % PUNS.length];
}
