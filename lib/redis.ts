import "server-only";
import Redis from "ioredis";


declare global {
  var __leetfutRedis: Redis | null | undefined;
}

function create(): Redis | null {
  const url = process.env.REDIS_URL;
  if (!url) return null;
  const client = new Redis(url, {
    
    
    tls: url.startsWith("rediss://") ? { rejectUnauthorized: false } : undefined,
    maxRetriesPerRequest: 2,
    commandTimeout: 2000,
  });
  client.on("error", (e) => console.error("[redis]", e.message));
  return client;
}

export const redis: Redis | null =
  globalThis.__leetfutRedis !== undefined ? globalThis.__leetfutRedis : (globalThis.__leetfutRedis = create());
