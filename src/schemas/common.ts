import { z } from 'zod';

export const UserId = z.string().min(1);
export const Cents = z.number().int().nonnegative();
export const Currency = z.enum(['USD', 'EUR', 'GBP']);
export const Timestamp = z.string().datetime();

export type UserIdT = z.infer<typeof UserId>;
export type CentsT = z.infer<typeof Cents>;
export type CurrencyT = z.infer<typeof Currency>;
export type TimestampT = z.infer<typeof Timestamp>;
