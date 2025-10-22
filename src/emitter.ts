import { z } from 'zod';
import { UserSignedUpSchema } from './events/user';
import {
  CheckoutStartedSchema,
  ChargeCompletedSchema,
  SubscriptionRenewedSchema,
  SubscriptionCancelledSchema,
} from './events/billing';
import { ReferralAttributedSchema } from './events/referrals';

const EventSchema = z.union([
  UserSignedUpSchema,
  CheckoutStartedSchema,
  ChargeCompletedSchema,
  SubscriptionRenewedSchema,
  SubscriptionCancelledSchema,
  ReferralAttributedSchema,
]);

export function emit(event: unknown): void {
  const parsed = EventSchema.safeParse(event);
  if (!parsed.success) {
    throw new Error(`invalid analytics event: ${parsed.error.message}`);
  }
  // eslint-disable-next-line no-console
  console.log('[analytics]', parsed.data.type, JSON.stringify(parsed.data));
}
