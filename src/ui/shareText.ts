// Kun en gennemført skrivning må udløse "kopieret". Tilbyd manuel kopiering
// i bl.a. indbyggede browsere, hvor udklipsholderen kan mangle eller afvises.
function manualCopy(label: string, value: string): false {
  try { window.prompt(label, value.replace(/\r?\n/g, ' | ')); } catch { /* dialoger blokeret */ }
  return false;
}

export async function copyText(value: string, label: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return manualCopy(label, value);
  }
}

/** Returnerer kun true, hvis teksten blev kopieret i stedet for delt. */
export async function shareLink(data: { title: string; url: string; text?: string }, label: string, value = data.url): Promise<boolean> {
  if (typeof navigator.share !== 'function') return copyText(value, label);
  try {
    await navigator.share(data);
  } catch (e) {
    if ((e as Error)?.name !== 'AbortError') return manualCopy(label, value);
  }
  return false;
}
