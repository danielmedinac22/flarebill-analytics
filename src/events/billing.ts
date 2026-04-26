import { z } from 'zod';
import { UserId, Cents, Currency, PlanSlug, Timestamp } from '../schemas/common';
import { EventContext } from '../schemas/context';

export const CheckoutStartedSchema = z.object({
  type: z.literal('checkout.started'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    userId: UserId,
    planSlug: PlanSlug,
    referralCode: z.string().min(1).optional(),
  }),
});

export const CheckoutCompletedSchema = z.object({
  type: z.literal('checkout.completed'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    userId: UserId,
    planSlug: PlanSlug,
    chargeId: z.string().min(1),
    subscriptionId: z.string().min(1),
    amountCents: Cents,
    currency: Currency,
    referralDiscountCents: Cents.optional(),
    discountSource: z.literal('referral_first_charge').optional(),
    referralCode: z.string().min(1).optional(),
  }),
});

const ChargeCompletedFirstPayloadSchema = z.object({
  userId: UserId,
  chargeId: z.string().min(1),
  amountCents: Cents,
  currency: Currency,
  type: z.literal('first'),
  referralDiscountCents: Cents.optional(),
  discountSource: z.literal('referral_first_charge').optional(),
  referralCode: z.string().min(1).optional(),
});

const ChargeCompletedRecurringPayloadSchema = z
  .object({
    userId: UserId,
    chargeId: z.string().min(1),
    amountCents: Cents,
    currency: Currency,
    type: z.literal('recurring'),
  })
  .strict();

export const ChargeCompletedSchema = z.object({
  type: z.literal('charge.completed'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.discriminatedUnion('type', [
    ChargeCompletedFirstPayloadSchema,
    ChargeCompletedRecurringPayloadSchema,
  ]),
});

export const ChargeFailedSchema = z.object({
  type: z.literal('charge.failed'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    userId: UserId,
    chargeId: z.string().min(1),
    amountCents: Cents,
    currency: Currency,
    reason: z.string().min(1),
  }),
});

export const SubscriptionRenewedSchema = z.object({
  type: z.literal('subscription.renewed'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    userId: UserId,
    subscriptionId: z.string().min(1),
    planSlug: PlanSlug,
    amountCents: Cents,
    currency: Currency,
    periodEnd: Timestamp,
  }),
});

export const SubscriptionCancelledSchema = z.object({
  type: z.literal('subscription.cancelled'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    userId: UserId,
    subscriptionId: z.string().min(1),
    reason: z.string().min(1).optional(),
  }),
});

export const AnyEventSchema = z.discriminatedUnion('type', [
  CheckoutStartedSchema,
  CheckoutCompletedSchema,
  ChargeCompletedSchema,
  ChargeFailedSchema,
  SubscriptionRenewedSchema,
  SubscriptionCancelledSchema,
]);

export type CheckoutStarted = z.infer<typeof CheckoutStartedSchema>;
export type CheckoutCompleted = z.infer<typeof CheckoutCompletedSchema>;
export type ChargeCompleted = z.infer<typeof ChargeCompletedSchema>;
export type ChargeFailed = z.infer<typeof ChargeFailedSchema>;
export type SubscriptionRenewed = z.infer<typeof SubscriptionRenewedSchema>;
export type SubscriptionCancelled = z.infer<typeof SubscriptionCancelledSchema>;
export type AnyEvent = z.infer<typeof AnyEventSchema>;
