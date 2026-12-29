import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { dismissBuildNotice, staleBuildNotice, swUpdateReady, UpdateToast } from '../src/ui/UpdateToast';
import { newBuildAvailable, resetCheckForTest } from '../src/ui/versionCheck';

it('skift fra forside til spil: en ventende service worker er ikke i sig selv en ny spilversion', () => {
  const now = vi.spyOn(performance, 'now').mockReturnValue(10_000);
  vi.stubGlobal('window', new EventTarget());
  try {
    expect(renderToStaticMarkup(<UpdateToast />)).toBe('');
    swUpdateReady(async () => {});
    expect(renderToStaticMarkup(<UpdateToast />)).toBe('');
    staleBuildNotice(true);
    expect(renderToStaticMarkup(<UpdateToast />)).toContain('sw-toast');
  } finally { dismissBuildNotice('1'); now.mockRestore(); vi.unstubAllGlobals(); }
});

it('en lukket besked bliver væk i spillet, indtil Fortsæt kræver den eller versionen skifter', async () => {
  vi.stubGlobal('window', new EventTarget());
  vi.stubGlobal('sessionStorage', undefined); // også når fanen ikke kan gemme versionsnummeret
  const mount = () => renderToStaticMarkup(<UpdateToast />);
  const confirm = async (version: string) => {
    expect(await newBuildAvailable(true, 'her', async () => Response.json({ sha: version, version }))).toBe(true);
    staleBuildNotice();
  };
  try {
    await confirm('999.0.1');
    expect(mount()).toContain('sw-toast');
    dismissBuildNotice('999.0.1');
    expect(mount()).toBe('');
    await confirm('999.0.1');
    expect(mount()).toBe('');
    staleBuildNotice(true);
    expect(mount()).toContain('sw-toast');
    dismissBuildNotice('999.0.1');
    await confirm('999.0.2');
    dismissBuildNotice('999.0.1'); // et forsinket klik gælder kun den viste version
    expect(mount()).toContain('sw-toast');
  } finally { dismissBuildNotice('999.0.2'); resetCheckForTest(); vi.unstubAllGlobals(); }
});
