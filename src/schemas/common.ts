import { z } from 'zod';

export const UserId = z.string().min(1);
export const Cents = z.number().int().nonnegative();
export const Currency = z.enum(['USD', 'EUR', 'GBP']);
export const Timestamp = z.string().datetime();
export const PlanSlug = z.enum(['free', 'pro', 'enterprise']);
export const Tier = z.enum(['free', 'pro', 'enterprise']);

export type UserIdT = z.infer<typeof UserId>;
export type CentsT = z.infer<typeof Cents>;
export type CurrencyT = z.infer<typeof Currency>;
export type TimestampT = z.infer<typeof Timestamp>;
export type PlanSlugT = z.infer<typeof PlanSlug>;
export type TierT = z.infer<typeof Tier>;
