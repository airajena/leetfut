import "server-only";
import { redis } from "./redis";
import { buildCard } from "./scoring/engine";
import { fetchProfile } from "./leetcode/client";
import { signalsFromPayload } from "./leetcode/signals";
import { SAMPLE_CARDS } from "./leetcode/samples";
import type { Card } from "./scoring/types";

















const CACHE_VERSION = "v1";
const CARD_TTL_SECONDS = 120 * 60; 

const normalizeLogin = (username: string) => username.trim().replace(/^@/, "").toLowerCase();
const keyFor = (login: string) => `leetfut:card:${CACHE_VERSION}:${login}`;

async function readCache(login: string): Promise<Card | null> {
  if (!redis) return null;
  try {
    const raw = await redis.get(keyFor(login));
    return raw ? (JSON.parse(raw) as Card) : null;
  } catch (e) {
    console.error("[scout] cache read failed:", (e as Error).message);
    return null;
  }
}

async function writeCache(login: string, card: Card): Promise<void> {
  if (!redis) return;
  try {
    await redis.set(keyFor(login), JSON.stringify(card), "EX", CARD_TTL_SECONDS);
  } catch (e) {
    console.error("[scout] cache write failed:", (e as Error).message);
  }
}











const inflight = new Map<string, Promise<Card>>();

async function buildFresh(username: string, login: string): Promise<Card> {
  const card = buildCard(signalsFromPayload(await fetchProfile(username)));
  await writeCache(login, card);
  return card;
}




export async function scoutCard(username: string): Promise<Card> {
  const login = normalizeLogin(username);

  
  
  const sample = SAMPLE_CARDS.find((c) => c.login.toLowerCase() === login);
  if (sample) return sample;

  const cached = await readCache(login);
  if (cached) return cached;

  
  const existing = inflight.get(login);
  if (existing) return existing;

  const pending = buildFresh(username, login).finally(() => inflight.delete(login));
  inflight.set(login, pending);
  return pending;
}
