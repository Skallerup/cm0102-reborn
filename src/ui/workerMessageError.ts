/** Chromium kan sende messageerror uden at have en indbygget onmessageerror
 * på Worker. Tilslut i så fald én lytter, som følger den aktuelle modtager
 * ved genbrug af arbejderen. I WebKit virker egenskaben allerede. */
export function setWorkerMessageError(w: Worker, handler: () => void): void {
  if (!Reflect.has(w, 'onmessageerror')) {
    w.addEventListener?.('messageerror', e => w.onmessageerror?.(e));
  }
  w.onmessageerror = handler;
}
