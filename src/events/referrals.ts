import { z } from 'zod';
import { UserId, Cents, Timestamp } from '../schemas/common';
import { EventContext } from '../schemas/context';

const Code = z.string().min(3).max(64);

export const ReferralCreatedSchema = z.object({
  type: z.literal('referral.created'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    referrerUserId: UserId,
    code: Code,
  }),
});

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

export const ReferralRewardedSchema = z.object({
  type: z.literal('referral.rewarded'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    referrerUserId: UserId,
    refereeUserId: UserId,
    code: Code,
    creditAmountCents: Cents,
  }),
});

export type ReferralCreated = z.infer<typeof ReferralCreatedSchema>;
export type ReferralAttributed = z.infer<typeof ReferralAttributedSchema>;
export type ReferralRewarded = z.infer<typeof ReferralRewardedSchema>;
