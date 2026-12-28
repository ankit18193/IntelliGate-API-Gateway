FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends redis-server ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --chown=node:node . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm install --include=dev --no-audit --no-fund \
 && npm run build -w @intelligate/shared \
 && npm run build -w @intelligate/core -w @intelligate/providers -w @intelligate/store-mongo -w @intelligate/store-redis \
 && npm run build -w @intelligate/backend \
 && chown -R node:node apps/backend/.next
USER node
ENV NODE_ENV=production REDIS_URL=redis://127.0.0.1:6379 DISABLE_QUEUE=true
CMD ["sh", "-ec", "redis-server --bind 127.0.0.1 --dir /tmp --save '' --appendonly no --maxmemory 48mb --maxmemory-policy allkeys-lru --daemonize yes && redis-cli ping && exec node node_modules/next/dist/bin/next start apps/backend -H 0.0.0.0"]
