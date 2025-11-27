import { z } from 'zod';
import { UserSignedUpSchema } from './user';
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
