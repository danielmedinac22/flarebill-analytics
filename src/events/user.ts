import { z } from 'zod';
import { UserId, Tier, Timestamp } from '../schemas/common';
import { EventContext } from '../schemas/context';

export const UserSignedUpSchema = z.object({
  type: z.literal('user.signed_up'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    userId: UserId,
    email: z.string().email(),
    tier: Tier,
    referredByUserId: UserId.optional(),
  }),
});

export const UserTierChangedSchema = z.object({
  type: z.literal('user.tier_changed'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    userId: UserId,
    fromTier: Tier,
    toTier: Tier,
    changedByUserId: UserId.optional(),
  }),
});

export type UserSignedUp = z.infer<typeof UserSignedUpSchema>;
export type UserTierChanged = z.infer<typeof UserTierChangedSchema>;
