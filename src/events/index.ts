import { z } from 'zod';
import { UserSignedUpSchema, UserTierChangedSchema } from './user';
import {
  CheckoutStartedSchema,
  CheckoutCompletedSchema,
  ChargeCompletedSchema,
  ChargeFailedSchema,
  SubscriptionRenewedSchema,
  SubscriptionCancelledSchema,
} from './billing';
import {
  ReferralCreatedSchema,
  ReferralAttributedSchema,
  ReferralRewardedSchema,
} from './referrals';

export * from './user';
export * from './billing';
export * from './referrals';

export const AnyEventSchema = z.discriminatedUnion('type', [
  UserSignedUpSchema,
  UserTierChangedSchema,
  CheckoutStartedSchema,
  CheckoutCompletedSchema,
  ChargeCompletedSchema,
  ChargeFailedSchema,
  SubscriptionRenewedSchema,
  SubscriptionCancelledSchema,
  ReferralCreatedSchema,
  ReferralAttributedSchema,
  ReferralRewardedSchema,
]);

export type AnyEvent = z.infer<typeof AnyEventSchema>;
export type AnyEventType = AnyEvent['type'];

export const KNOWN_EVENT_TYPES: readonly AnyEventType[] = [
  'user.signed_up',
  'user.tier_changed',
  'checkout.started',
  'checkout.completed',
  'charge.completed',
  'charge.failed',
  'subscription.renewed',
  'subscription.cancelled',
  'referral.created',
  'referral.attributed',
  'referral.rewarded',
] as const;
