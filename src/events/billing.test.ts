import { describe, it, expect } from 'vitest';
import {
  AnyEventSchema,
  parseOrThrow,
  AnalyticsValidationError,
} from '../index';

const baseChargeCompleted = {
  type: 'charge.completed',
  eventId: '11111111-1111-4111-8111-111111111111',
  occurredAt: '2026-04-25T12:00:00.000Z',
  userId: 'user_abc',
  tier: 'enterprise' as const,
  chargeId: 'ch_001',
  subscriptionId: 'sub_001',
  amountCents: 80000,
  currency: 'USD' as const,
};

const firstChargeWithReferral = {
  ...baseChargeCompleted,
  chargeType: 'first' as const,
  referralDiscountCents: 16000,
  discountSource: 'referral_first_charge' as const,
  referralCode: 'FRIEND20',
};

describe('ChargeCompleted — referral first-charge discount (AC-6, AC-9)', () => {
  it('accepts a first-charge ChargeCompleted with referralDiscountCents, discountSource=referral_first_charge, and referralCode (AC-6)', () => {
    expect(() => parseOrThrow(AnyEventSchema, firstChargeWithReferral)).not.toThrow();

    const parsed = parseOrThrow(AnyEventSchema, firstChargeWithReferral) as typeof firstChargeWithReferral;
    expect(parsed.chargeType).toBe('first');
    expect(parsed.referralDiscountCents).toBe(16000);
    expect(parsed.discountSource).toBe('referral_first_charge');
    expect(parsed.referralCode).toBe('FRIEND20');
    expect(parsed.tier).toBe('enterprise');
  });

  it('still validates a first-charge ChargeCompleted with no referral fields (no-discount path is unaffected)', () => {
    const noReferral = {
      ...baseChargeCompleted,
      chargeType: 'first' as const,
    };
    expect(() => parseOrThrow(AnyEventSchema, noReferral)).not.toThrow();
  });

  it('rejects referral-discount fields on chargeType=recurring (first-vs-recurring split must hold; renewals unaffected)', () => {
    const recurringWithReferral = {
      ...baseChargeCompleted,
      chargeType: 'recurring' as const,
      referralDiscountCents: 16000,
      discountSource: 'referral_first_charge' as const,
      referralCode: 'FRIEND20',
    };
    expect(() => parseOrThrow(AnyEventSchema, recurringWithReferral)).toThrow(
      AnalyticsValidationError,
    );
  });

  it('still validates a clean recurring ChargeCompleted (no referral fields)', () => {
    const cleanRecurring = {
      ...baseChargeCompleted,
      chargeType: 'recurring' as const,
    };
    expect(() => parseOrThrow(AnyEventSchema, cleanRecurring)).not.toThrow();
  });

  it('rejects negative referralDiscountCents (money-is-integer-cents: non-negative)', () => {
    const negative = { ...firstChargeWithReferral, referralDiscountCents: -1 };
    expect(() => parseOrThrow(AnyEventSchema, negative)).toThrow(
      AnalyticsValidationError,
    );
  });

  it('rejects non-integer referralDiscountCents (money-is-integer-cents: integer; downstream enforces AC-9 rounding)', () => {
    const fractional = { ...firstChargeWithReferral, referralDiscountCents: 15999.5 };
    expect(() => parseOrThrow(AnyEventSchema, fractional)).toThrow(
      AnalyticsValidationError,
    );
  });

  it('rejects an unknown discountSource literal', () => {
    const badSource = {
      ...firstChargeWithReferral,
      discountSource: 'promo_code' as unknown as 'referral_first_charge',
    };
    expect(() => parseOrThrow(AnyEventSchema, badSource)).toThrow(
      AnalyticsValidationError,
    );
  });

  it('rejects tier outside the shared plan vocabulary (free | pro | enterprise)', () => {
    const badTier = {
      ...firstChargeWithReferral,
      tier: 'platinum' as unknown as 'enterprise',
    };
    expect(() => parseOrThrow(AnyEventSchema, badTier)).toThrow(
      AnalyticsValidationError,
    );
  });

  it('rejects referralDiscountCents present without discountSource (referral attribution must be complete)', () => {
    const partial = {
      ...baseChargeCompleted,
      chargeType: 'first' as const,
      referralDiscountCents: 16000,
      referralCode: 'FRIEND20',
      // discountSource intentionally omitted
    };
    expect(() => parseOrThrow(AnyEventSchema, partial)).toThrow(
      AnalyticsValidationError,
    );
  });

  it('rejects discountSource=referral_first_charge without an attributed referralCode', () => {
    const missingCode = {
      ...baseChargeCompleted,
      chargeType: 'first' as const,
      referralDiscountCents: 16000,
      discountSource: 'referral_first_charge' as const,
      // referralCode intentionally omitted
    };
    expect(() => parseOrThrow(AnyEventSchema, missingCode)).toThrow(
      AnalyticsValidationError,
    );
  });
});
