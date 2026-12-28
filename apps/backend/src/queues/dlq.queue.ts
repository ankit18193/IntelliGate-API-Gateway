import { Queue } from "bullmq";
import { createBullMQConnection, isQueueEnabled } from "@/lib/redis";

const connection = isQueueEnabled ? createBullMQConnection() : null;

export const dlqQueue = connection
  ? new Queue("dlq-queue", { connection })
  : null;