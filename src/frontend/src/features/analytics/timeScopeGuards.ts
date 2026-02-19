import type { TimeScope } from './analyticsTypes';

/**
 * Coerces unknown/invalid time scope inputs to a supported value.
 * Emits a console warning in development for diagnostics.
 */
export function guardTimeScope(value: unknown, context: string = 'unknown'): TimeScope {
  const validScopes: TimeScope[] = ['today', 'week', 'month'];
  
  if (typeof value === 'string' && validScopes.includes(value as TimeScope)) {
    return value as TimeScope;
  }
  
  // In development, log a warning for diagnostics
  if (process.env.NODE_ENV === 'development') {
    console.warn(
      `[TimeScopeGuard] Invalid time scope "${value}" at ${context}. Falling back to "week".`
    );
  }
  
  return 'week'; // Safe default fallback
}
