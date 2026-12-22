/** Safari kan afvise et promise med en DOMException fra en anden kontekst,
 * som ikke er instanceof Error. En ny Error her ville pege på fejlloggen. */
export function browserError(value: unknown, source?: ErrorEvent): Error {
  if (value instanceof Error && value.stack) return value;
  const raw = value as { name?: unknown; message?: unknown; stack?: unknown } | null;
  const error = new Error(String(raw?.message ?? value));
  if (typeof raw?.name === 'string' && /^[a-zA-Z][a-zA-Z0-9]{0,62}Error$/.test(raw.name)) error.name = raw.name;
  if (typeof raw?.stack === 'string' && raw.stack) error.stack = raw.stack;
  else {
    // Brug kun placeringen i vores egne moduler. Ingen søgeparametre eller fragmenter.
    let frame = '';
    if (source?.filename && source.lineno) {
      try {
        const url = new URL(source.filename);
        if (url.origin === location.origin && /^\/assets\/[\w.-]+\.js$/.test(url.pathname)) {
          frame = `@${url.pathname}:${source.lineno}:${source.colno || 0}`;
        }
      } catch { /* intet brugbart kaldested */ }
    }
    error.stack = frame || `${source ? 'window.error' : 'no stack'}: ${error.name}`;
  }
  return error;
}
