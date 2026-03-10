import type { ZodSchema } from 'zod';
import { AnalyticsValidationError } from './errors';

function formatIssues(issues: { path: (string | number)[]; message: string }[]): string {
  if (issues.length === 0) return 'unknown validation error';
  return issues
    .map((i) => {
      const path = i.path.length === 0 ? '<root>' : i.path.join('.');
      return `${path}: ${i.message}`;
    })
    .join('; ');
}

export function parseOrThrow<T>(schema: ZodSchema<T>, value: unknown, eventType?: string): T {
  const result = schema.safeParse(value);
  if (!result.success) {
    const message = `invalid analytics event${eventType ? ` (${eventType})` : ''}: ${formatIssues(
      result.error.issues,
    )}`;
    throw new AnalyticsValidationError(message, result.error.issues, eventType);
  }
  return result.data;
}
