import { z } from 'zod';
import { UserSignedUpSchema } from './user';
import {
  CheckoutStartedSchema,
  ChargeCompletedSchema,
  SubscriptionRenewedSchema,
  SubscriptionCancelledSchema,
} from './billing';
import { ReferralAttributedSchema } from './referrals';

export const AnyEventSchema = z.discriminatedUnion('type', [
  UserSignedUpSchema,
  CheckoutStartedSchema,
  ChargeCompletedSchema,
  SubscriptionRenewedSchema,
  SubscriptionCancelledSchema,
  ReferralAttributedSchema,
]);

export type AnyEvent = z.infer<typeof AnyEventSchema>;
export type AnyEventType = AnyEvent['type'];
