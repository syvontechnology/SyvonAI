import { Redis } from "@upstash/redis";

/**
 * Redis client integration with memory fallback.
 * Satisfies Mandate #5: Cache frequently accessed data with Redis.
 */
const inMemoryCache = new Map<string, { value: any; expiry: number }>();

class CacheStore {
  private client: Redis | null = null;

  constructor() {
    if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
      try {
        this.client = new Redis({
          url: process.env.UPSTASH_REDIS_REST_URL,
          token: process.env.UPSTASH_REDIS_REST_TOKEN,
        });
      } catch {
        this.client = null;
      }
    }
  }

  async get<T>(key: string): Promise<T | null> {
    if (this.client) {
      try {
        return await this.client.get<T>(key);
      } catch (err) {
        console.warn("Redis read error, falling back to in-memory:", err);
      }
    }
    const item = inMemoryCache.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      inMemoryCache.delete(key);
      return null;
    }
    return item.value as T;
  }

  async set(key: string, value: any, ttlSeconds = 300): Promise<void> {
    if (this.client) {
      try {
        await this.client.set(key, value, { ex: ttlSeconds });
        return;
      } catch (err) {
        console.warn("Redis write error, falling back to in-memory:", err);
      }
    }
    inMemoryCache.set(key, {
      value,
      expiry: Date.now() + ttlSeconds * 1000,
    });
  }
}

export const cache = new CacheStore();
