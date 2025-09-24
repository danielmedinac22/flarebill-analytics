import { z } from 'zod';
import { UserId, Cents, Currency, Timestamp } from '../schemas/common';

const PlanSlug = z.enum(['free', 'pro', 'enterprise']);

export const CheckoutStartedSchema = z.object({
  type: z.literal('checkout.started'),
  occurredAt: Timestamp,
  payload: z.object({
    userId: UserId,
    planSlug: PlanSlug,
    referralCode: z.string().min(1).optional(),
  }),
});

export const ChargeCompletedSchema = z.object({
  type: z.literal('charge.completed'),
  occurredAt: Timestamp,
  payload: z.object({
    userId: UserId,
    chargeId: z.string().min(1),
    amountCents: Cents,
    currency: Currency,
  }),
});

export type CheckoutStarted = z.infer<typeof CheckoutStartedSchema>;
export type ChargeCompleted = z.infer<typeof ChargeCompletedSchema>;
