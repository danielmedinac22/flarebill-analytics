# flarebill-analytics

Canonical event schema package for Flarebill. Defines every analytics event
emitted across Flarebill services as a zod schema, exposes TypeScript types
derived from those schemas, and ships a tiny emitter that validates events
before routing them to a sink.

This package is intentionally small. In production the sink would forward to
Segment, Snowflake, or another warehouse. The default sink is a pretty
console logger suitable for local development and worker containers.

## Install

```bash
pnpm add flarebill-analytics
```

## Usage

```ts
import { createEmitter } from 'flarebill-analytics';

const emitter = createEmitter({ env: 'prod' });

emitter.emit({
  type: 'checkout.completed',
  occurredAt: new Date().toISOString(),
  context: { source: 'api', env: 'prod' },
  payload: {
    userId: 'u_123',
    planSlug: 'pro',
    chargeId: 'ch_abc',
    subscriptionId: 'sub_xyz',
    amountCents: 1999,
    currency: 'USD',
  },
});
```

Invalid events throw `AnalyticsValidationError` with a human readable
message describing which payload field is wrong.

## Event payload reference

All events share a base envelope:

```
{ type, occurredAt, context, payload }
```

| Event                      | Required payload fields                                                          |
| -------------------------- | -------------------------------------------------------------------------------- |
| user.signed_up             | userId, email, tier                                                              |
| user.tier_changed          | userId, fromTier, toTier                                                         |
| checkout.started           | userId, planSlug                                                                 |
| checkout.completed         | userId, planSlug, chargeId, subscriptionId, amountCents, currency                |
| charge.completed           | userId, chargeId, amountCents, currency, type (first or recurring)               |
| charge.failed              | userId, chargeId, amountCents, currency, reason                                  |
| subscription.renewed       | userId, subscriptionId, planSlug, amountCents, currency, periodEnd               |
| subscription.cancelled     | userId, subscriptionId                                                           |
| referral.created           | referrerUserId, code                                                             |
| referral.attributed        | referrerUserId, refereeUserId, code                                              |
| referral.rewarded          | referrerUserId, refereeUserId, code, creditAmountCents                           |

Amounts are always integer cents. Clients never compute amounts; upstream
services stamp the final value into the event. Currency is a tight enum
(USD, EUR, GBP).

## Sinks

- `consoleSink` (default): pretty logs to stdout.
- `noopSink`: drops events, useful in tests.

You can plug any object matching the `Sink` interface.

## Scripts

- `pnpm run build` compiles to `dist/`.
- `pnpm run typecheck` runs tsc without emit.
- `pnpm run dev` watches and rebuilds.

## License

MIT
