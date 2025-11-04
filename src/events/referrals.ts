import { z } from 'zod';
import { UserId, Timestamp } from '../schemas/common';
import { EventContext } from '../schemas/context';

const Code = z.string().min(3).max(64);

export const ReferralAttributedSchema = z.object({
  type: z.literal('referral.attributed'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    referrerUserId: UserId,
    refereeUserId: UserId,
    code: Code,
  }),
});

export type ReferralAttributed = z.infer<typeof ReferralAttributedSchema>;
