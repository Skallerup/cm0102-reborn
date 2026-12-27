import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { staleBuildNotice, swUpdateReady, UpdateToast } from '../src/ui/UpdateToast';

it('skift fra forside til spil: en ventende service worker er ikke i sig selv en ny spilversion', () => {
  const now = vi.spyOn(performance, 'now').mockReturnValue(10_000);
  vi.stubGlobal('window', new EventTarget());
  try {
    expect(renderToStaticMarkup(<UpdateToast />)).toBe('');
    swUpdateReady(async () => {});
    expect(renderToStaticMarkup(<UpdateToast />)).toBe('');
    staleBuildNotice(true);
    expect(renderToStaticMarkup(<UpdateToast />)).toContain('sw-toast');
  } finally { now.mockRestore(); vi.unstubAllGlobals(); }
});
