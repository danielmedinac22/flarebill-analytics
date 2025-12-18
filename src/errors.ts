import type { ZodError } from 'zod';

export class AnalyticsValidationError extends Error {
  public readonly issues: ZodError['issues'];
  public readonly eventType: string | undefined;

  constructor(message: string, issues: ZodError['issues'], eventType?: string) {
    super(message);
    this.name = 'AnalyticsValidationError';
    this.issues = issues;
    this.eventType = eventType;
  }
}

export class EmitterError extends Error {
  public readonly cause: unknown;

  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = 'EmitterError';
    this.cause = cause;
  }
}
