import { AnyEventSchema, type AnyEvent } from './events';
import { parseOrThrow } from './validators';
import { EmitterError } from './errors';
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

  function emit(event: AnyEvent): void {
    const parsed = parseOrThrow(AnyEventSchema, event, (event as { type?: string }).type);
    try {
      sink.write(parsed);
    } catch (err) {
      throw new EmitterError('sink write failed', err);
    }
  }

  function emitUnsafe(event: unknown): void {
    const type = (event as { type?: string } | null)?.type;
    const parsed = parseOrThrow(AnyEventSchema, event, type);
    try {
      sink.write(parsed);
    } catch (err) {
      throw new EmitterError('sink write failed', err);
    }
  }

  return { emit, emitUnsafe };
}
