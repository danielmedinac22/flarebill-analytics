import { AnyEventSchema, type AnyEvent } from './events';
import { AnalyticsValidationError, EmitterError } from './errors';
import { consoleSink, type Sink } from './sinks/console';

export interface EmitterOptions {
  sink?: Sink;
  env?: string;
}

export interface Emitter {
  emit(event: AnyEvent): void;
  emitUnsafe(event: unknown): void;
}

export function createEmitter(opts: EmitterOptions = {}): Emitter {
  const sink = opts.sink ?? consoleSink;

  function validateAndWrite(event: unknown, type?: string): void {
    const parsed = AnyEventSchema.safeParse(event);
    if (!parsed.success) {
      throw new AnalyticsValidationError(
        `invalid analytics event${type ? ` (${type})` : ''}: ${parsed.error.message}`,
        parsed.error.issues,
        type,
      );
    }
    try {
      sink.write(parsed.data);
    } catch (err) {
      throw new EmitterError('sink write failed', err);
    }
  }

  function emit(event: AnyEvent): void {
    validateAndWrite(event, (event as { type?: string }).type);
  }

  function emitUnsafe(event: unknown): void {
    const type = (event as { type?: string } | null)?.type;
    validateAndWrite(event, type);
  }

  return { emit, emitUnsafe };
}
