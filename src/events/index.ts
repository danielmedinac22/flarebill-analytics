import { z } from 'zod';
import { UserSignedUpSchema, UserTierChangedSchema } from './user';
import {
  CheckoutStartedSchema,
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

export const AnyEventSchema = z.discriminatedUnion('type', [
  UserSignedUpSchema,
  UserTierChangedSchema,
  CheckoutStartedSchema,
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
