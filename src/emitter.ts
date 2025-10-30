import { AnyEventSchema } from './events';

export function emit(event: unknown): void {
  const parsed = AnyEventSchema.safeParse(event);
  if (!parsed.success) {
    throw new Error(`invalid analytics event: ${parsed.error.message}`);
  }
  // eslint-disable-next-line no-console
  console.log('[analytics]', parsed.data.type, JSON.stringify(parsed.data));
}
