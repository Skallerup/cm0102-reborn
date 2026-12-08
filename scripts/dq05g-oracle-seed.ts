// dq-05g: oraklets [0xdd7120] og managerens id (0x6e86d0's arg1) for Kidderminster 14/7.
import { readCalls } from './fntrace/fnt';
for (const c of readCalls(process.argv[2], { fns: new Set([0x83cb40, 0x6e86d0]), to: '2001-07-14' })) {
  if (c.adr !== 0x6e86d0 || !c.parent?.mem) continue;
  const m = c.parent.mem, S = m.u32(0xae23bc);
  console.log('seed', m.u32(0xdd7120) | 0, 'mgr', ((c.args[0] >>> 0) - S) / 0x6e, 'st', ((c.args[1] >>> 0) - S) / 0x6e, 'n', m.u32(0xae2364)); break;
}
