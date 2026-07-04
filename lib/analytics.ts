import "server-only";
import { redis } from "./redis";

const TOTAL_KEY = "leetfut:scouts:total";



export async function recordScout(): Promise<void> {
  if (!redis) return;
  try {
    await redis.incr(TOTAL_KEY);
  } catch (e) {
    console.error("[analytics] recordScout failed:", (e as Error).message);
  }
}



export async function getScoutCount(): Promise<number | null> {
  if (!redis) return null;
  try {
    const v = await redis.get(TOTAL_KEY);
    return v != null ? Number(v) : null;
  } catch {
    return null;
  }
}
