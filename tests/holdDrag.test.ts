import { getEventListeners } from 'node:events';
import { afterEach, expect, it, vi } from 'vitest';
import { holdDrag } from '../src/ui/screens/runs';

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

function press() {
  vi.useFakeTimers();
  const win = new EventTarget();
  const target = { isConnected: true, ownerDocument: {} };
  const start = { currentTarget: target as typeof target | null, touches: [{ clientX: 10, clientY: 20 }] };
  const cb = { begin: vi.fn(), move: vi.fn(), end: vi.fn(), cancel: vi.fn() };
  let notify: (() => void) | undefined;
  vi.stubGlobal('window', win);
  vi.stubGlobal('MutationObserver', class {
    constructor(fn: () => void) { notify = fn; }
    observe() {}
    disconnect() { notify = undefined; }
  });
  holdDrag(start as unknown as React.TouchEvent, cb);
  start.currentTarget = null; // React har afsluttet onTouchStart
  const released = () => {
    expect(vi.getTimerCount()).toBe(0);
    for (const type of ['touchmove', 'touchend', 'touchcancel']) expect(getEventListeners(win, type)).toHaveLength(0);
    expect(notify).toBeUndefined();
  };
  return { win, target, cb, released, changed: () => notify?.() };
}

it('en bane fjernet inden langt tryk starter hverken forhåndsvisning eller menu', () => {
  const { win, target, cb, released } = press();
  target.isConnected = false;
  vi.advanceTimersByTime(380);
  win.dispatchEvent(new Event('touchend'));
  expect(cb.begin).not.toHaveBeenCalled();
  expect(cb.end).not.toHaveBeenCalled();
  released();
});

it('fjernelse under træk rydder forhåndsvisningen uden flere touchhændelser', () => {
  const { target, cb, released, changed } = press();
  changed(); // anden opdatering på en stadig monteret bane
  vi.advanceTimersByTime(380);
  expect(cb.begin).toHaveBeenCalledExactlyOnceWith(10, 20);
  target.isConnected = false;
  changed();
  expect(cb.cancel).toHaveBeenCalledOnce();
  expect(cb.end).not.toHaveBeenCalled();
  released();
});

it.each(['touchmove', 'touchend'])('%s lige efter udskiftning må ikke bruge den gamle bane', type => {
  const { win, target, cb, released } = press();
  vi.advanceTimersByTime(380);
  target.isConnected = false;
  const event = Object.assign(new Event(type, { cancelable: true }), { touches: [{ clientX: 30, clientY: 40 }] });
  win.dispatchEvent(event);
  expect(event.defaultPrevented).toBe(false);
  expect(cb.move).not.toHaveBeenCalled();
  expect(cb.end).not.toHaveBeenCalled();
  expect(cb.cancel).toHaveBeenCalledOnce();
  released();
});
