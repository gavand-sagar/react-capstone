/**
 * Global error notification. Set from app (e.g. Snackbar) so mutations can report errors from one place.
 */

let handler: (message: string) => void = () => {};

export function setGlobalErrorHandler(fn: (message: string) => void): void {
  handler = fn;
}

export function notifyError(message: string): void {
  handler(message);
}
