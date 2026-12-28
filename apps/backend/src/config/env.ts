export const env = {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI || "",
  redisUrl: process.env.REDIS_URL || "",
  redisHost: process.env.REDIS_HOST || "",
  redisPort: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379,
  redisPassword: process.env.REDIS_PASSWORD || undefined,
  jwtSecret: process.env.JWT_SECRET || "",
};