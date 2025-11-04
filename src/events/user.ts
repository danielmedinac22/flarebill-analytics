import { z } from 'zod';
import { UserId, Timestamp } from '../schemas/common';
import { EventContext } from '../schemas/context';

export const UserSignedUpSchema = z.object({
  type: z.literal('user.signed_up'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    userId: UserId,
    email: z.string().email(),
    tier: z.enum(['free', 'pro', 'enterprise']),
    referredByUserId: UserId.optional(),
  }),
});

export type UserSignedUp = z.infer<typeof UserSignedUpSchema>;
