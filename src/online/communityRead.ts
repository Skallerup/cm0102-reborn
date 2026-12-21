// Kun GET. Gentag aldrig en deling, stemme eller kommentar automatisk.
export async function communityRead<T>(url: string, signal?: AbortSignal, notFound: T | null = null): Promise<T | null> {
  for (const ms of [4000, 5000]) {
    if (signal?.aborted) return null;
    const controller = new AbortController();
    const cancel = () => controller.abort();
    signal?.addEventListener('abort', cancel);
    const timer = setTimeout(cancel, ms);
    try {
      const r = await fetch(url, { signal: controller.signal });
      if (r.ok) return await r.json();
      if (r.status === 404) return notFound;
      if (r.status < 500 && r.status !== 408) return null;
    } catch {
      // onLine er kun et hint. Også "Prøv igen" skal faktisk prøve.
      if (globalThis.navigator?.onLine === false) return null;
    }
    finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', cancel);
    }
  }
  return null;
}
