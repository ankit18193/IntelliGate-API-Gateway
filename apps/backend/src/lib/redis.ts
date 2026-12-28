import Redis, { RedisOptions } from "ioredis";
import { env } from "@/config/env";

export const hasRedisConfig = Boolean(env.redisUrl || env.redisHost);
export const isQueueEnabled =
  hasRedisConfig && process.env.DISABLE_QUEUE !== "true";

export const createBullMQConnection = (): Redis | null => {
  if (!hasRedisConfig) return null;

  const sharedOptions: RedisOptions = {
    maxRetriesPerRequest: null,
  };

  if (env.redisUrl) {
    return new Redis(env.redisUrl, sharedOptions);
  }

  return new Redis({
    host: env.redisHost,
    port: env.redisPort,
    password: env.redisPassword,
    ...sharedOptions,
  });
};

let redis: Redis | null = null;

if (hasRedisConfig) {
  try {
    const sharedOptions: RedisOptions = {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      retryStrategy: () => null,
    };

    redis = env.redisUrl
      ? new Redis(env.redisUrl, sharedOptions)
      : new Redis({
          host: env.redisHost,
          port: env.redisPort,
          password: env.redisPassword,
          ...sharedOptions,
        });

    redis.connect().catch(() => {
      console.warn("Redis not available, continuing without it");
    });

    redis.on("connect", () => {
      console.log("Redis Connected");
    });

    redis.on("error", () => {});
  } catch {
    console.warn("Redis initialization failed");
  }
}

export { redis };