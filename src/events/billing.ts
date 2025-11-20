import { z } from 'zod';
import { UserId, Cents, Currency, Timestamp } from '../schemas/common';
import { EventContext } from '../schemas/context';

const PlanSlug = z.enum(['free', 'pro', 'enterprise']);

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

export const ChargeCompletedSchema = z.object({
  type: z.literal('charge.completed'),
  occurredAt: Timestamp,
  context: EventContext,
  payload: z.object({
    userId: UserId,
    chargeId: z.string().min(1),
    amountCents: Cents,
    currency: Currency,
    type: z.enum(['first', 'recurring']),
  }),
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

export type CheckoutStarted = z.infer<typeof CheckoutStartedSchema>;
export type ChargeCompleted = z.infer<typeof ChargeCompletedSchema>;
export type ChargeFailed = z.infer<typeof ChargeFailedSchema>;
export type SubscriptionRenewed = z.infer<typeof SubscriptionRenewedSchema>;
export type SubscriptionCancelled = z.infer<typeof SubscriptionCancelledSchema>;
