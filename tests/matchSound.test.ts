import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

it('afvist lydstart: undgå gentagne forsøg under indlæsning, og start igen ved næste tryk', async () => {
  const win = new EventTarget();
  const start = vi.fn();
  const audio = {
    state: 'suspended',
    resume: vi.fn().mockRejectedValueOnce(new DOMException('Failed to start the audio device', 'InvalidStateError'))
      .mockImplementation(async () => { audio.state = 'running'; }),
    createGain: () => ({ gain: {}, connect() {} }),
    createBufferSource: () => ({ start, connect: (node: unknown) => node }),
    decodeAudioData: async () => ({ duration: 0.3 }),
  };
  vi.stubGlobal('window', Object.assign(win, { AudioContext: class { constructor() { return audio; } } }));
  vi.stubGlobal('fetch', async () => new Response(new Uint8Array([0])));
  const { playSample, preloadMatchSounds, startCrowd, stopMatchSounds } = await import('../src/ui/matchSound');
  win.dispatchEvent(new Event('pointerdown'));
  await new Promise(resolve => setTimeout(resolve, 0));
  preloadMatchSounds();
  startCrowd();
  playSample('kickoff');
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(audio.resume).toHaveBeenCalledTimes(1);
  expect(start).not.toHaveBeenCalled();
  stopMatchSounds();
  win.dispatchEvent(new Event('keydown'));
  await new Promise(resolve => setTimeout(resolve, 0));
  playSample('kickoff');
  await vi.waitFor(() => expect(start).toHaveBeenCalledTimes(1));
  expect(audio.resume).toHaveBeenCalledTimes(2);
});

it('når lyden slås til, afspilles det første fløjt først efter lydstart', async () => {
  const win = new EventTarget();
  const start = vi.fn();
  let resume!: () => void;
  const audio = {
    state: 'suspended',
    resume: () => new Promise<void>(resolve => { resume = () => { audio.state = 'running'; resolve(); }; }),
    createGain: () => ({ gain: {}, connect() {} }),
    createBufferSource: () => ({ start, connect: (node: unknown) => node }),
    decodeAudioData: async () => ({ duration: 0.3 }),
  };
  vi.stubGlobal('window', Object.assign(win, { AudioContext: class { constructor() { return audio; } } }));
  vi.stubGlobal('fetch', async () => new Response(new Uint8Array([0])));
  let setting = 'off';
  vi.stubGlobal('localStorage', { getItem: () => setting, setItem: (_k: string, value: string) => { setting = value; } });
  const { setMatchSound } = await import('../src/ui/matchSound');
  setMatchSound(true);
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(start).not.toHaveBeenCalled();
  resume();
  await vi.waitFor(() => expect(start).toHaveBeenCalledTimes(1));
});
