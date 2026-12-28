import { Queue } from "bullmq";
import { createBullMQConnection, isQueueEnabled } from "@/lib/redis";

const connection = isQueueEnabled ? createBullMQConnection() : null;

export const metricsQueue = connection
  ? new Queue("metrics-queue", { connection })
  : null;