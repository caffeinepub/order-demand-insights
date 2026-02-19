/**
 * Detects if an error is related to authorization/authentication failures.
 */
export function isUnauthorizedError(error: unknown): boolean {
  if (!error) return false;

  // Check Error objects
  if (error instanceof Error) {
    const msg = error.message.toLowerCase();
    return (
      msg.includes('unauthorized') ||
      msg.includes('not authorized') ||
      msg.includes('permission denied') ||
      msg.includes('access denied') ||
      msg.includes('authentication required') ||
      msg.includes('not authenticated') ||
      msg.includes('login required')
    );
  }

  // Check string errors
  if (typeof error === 'string') {
    const msg = error.toLowerCase();
    return (
      msg.includes('unauthorized') ||
      msg.includes('not authorized') ||
      msg.includes('permission denied') ||
      msg.includes('access denied')
    );
  }

  // Check objects with message property
  if (error && typeof error === 'object' && 'message' in error) {
    const msg = (error as { message: unknown }).message;
    if (typeof msg === 'string') {
      const msgLower = msg.toLowerCase();
      return (
        msgLower.includes('unauthorized') ||
        msgLower.includes('not authorized') ||
        msgLower.includes('permission denied') ||
        msgLower.includes('access denied')
      );
    }
  }

  return false;
}
