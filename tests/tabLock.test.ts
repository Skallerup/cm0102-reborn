import { expect, it, vi } from 'vitest';
import { createTabLock, type TabLockEnv } from '../src/game/tabLock';

it.each(['SecurityError', 'UnavailableError', 'NotSupportedError', 'synkront'])(
  'en afvist anmodning (%s) er ikke en anden fane – en rigtig overtagelse stopper stadig spillet',
  async reason => {
    let send!: (key: string, value: string) => void;
    const lock = createTabLock({
      locks: { request() {
        if (reason === 'synkront') throw new TypeError('unsupported');
        return Promise.reject(new DOMException('unavailable', reason));
      } },
      onStorage: fn => { send = fn; },
    });
    const lost = vi.fn();
    lock.onInactive(lost);
    lock.claim('g');
    await Promise.resolve();
    expect(lock.isInactive()).toBe(false);
    const other = createTabLock({ storage: { setItem: send } });
    other.claim('h');
    expect(lost).not.toHaveBeenCalled();
    other.claim('g');
    expect(lock.isInactive()).toBe(true);
    expect(lost).toHaveBeenCalledOnce();
  },
);

it('en overtagelse inden låsens callback standser den gamle fane', async () => {
  const lock = createTabLock({ locks: { request: async () => { throw new DOMException('stolen', 'AbortError'); } } });
  lock.claim('g');
  await Promise.resolve();
  expect(lock.isInactive()).toBe(true);
});

it.each([true, false])('en lås der mistes efter tildeling standser kun det oprindelige spil (stadig åbent: %s)', async open => {
  let reject!: (e: Error) => void;
  const locks: TabLockEnv['locks'] = { request(name, _opts, granted) {
    if (name !== 'cm-game-g') return granted({});
    return new Promise((resolve, fail) => {
      reject = fail;
      void granted({}).then(resolve);
    });
  } };
  const lock = createTabLock({ locks });
  lock.claim('g');
  if (!open) lock.claim('h');
  reject(new DOMException('lost', 'UnavailableError'));
  await Promise.resolve();
  expect(lock.isInactive()).toBe(open);
  lock.drop();
});
