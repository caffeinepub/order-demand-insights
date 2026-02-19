import { isUnauthorizedError } from './isUnauthorizedError';

/**
 * Converts unknown error values into clear English error messages
 * with underlying details for debugging.
 */
export function getAddOrderErrorMessage(error: unknown): string {
  // Check for authorization errors first
  if (isUnauthorizedError(error)) {
    return 'You are not signed in. Please sign in to add orders.';
  }

  // Handle Error objects
  if (error instanceof Error) {
    return `Failed to add order: ${error.message}`;
  }

  // Handle string errors
  if (typeof error === 'string') {
    return `Failed to add order: ${error}`;
  }

  // Handle objects with message property
  if (error && typeof error === 'object' && 'message' in error) {
    const msg = (error as { message: unknown }).message;
    if (typeof msg === 'string') {
      return `Failed to add order: ${msg}`;
    }
  }

  // Handle objects with error property (common in API responses)
  if (error && typeof error === 'object' && 'error' in error) {
    const err = (error as { error: unknown }).error;
    if (typeof err === 'string') {
      return `Failed to add order: ${err}`;
    }
  }

  // Fallback: try to stringify the error for debugging
  try {
    const errorStr = JSON.stringify(error);
    if (errorStr && errorStr !== '{}') {
      return `Failed to add order: ${errorStr}`;
    }
  } catch {
    // JSON.stringify failed, continue to generic message
  }

  // Generic fallback
  return 'Failed to add order. Please check your input and try again.';
}
