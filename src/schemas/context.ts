import { z } from 'zod';

export const EventSource = z.enum(['api', 'web', 'job', 'cli']);
export const EventEnv = z.enum(['dev', 'staging', 'prod']);

export const EventContext = z.object({
  sessionId: z.string().min(1).optional(),
  requestId: z.string().min(1).optional(),
  source: EventSource,
  env: EventEnv,
});

export type EventContextT = z.infer<typeof EventContext>;
export type EventSourceT = z.infer<typeof EventSource>;
export type EventEnvT = z.infer<typeof EventEnv>;
