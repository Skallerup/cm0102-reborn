// 0x6c9cd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bd5b0=2tc, 6c87e0=9tc, 6cd490=1tc, 6cda20=2tc, 6cfe10=5tc, 6d6f70=7tc, 6e9540=4tc, 6e9630=6tc, 6e9820=7tc, 6ea4e0=8tc, 6f0630=0t, 6f4920=4tc, 6f4a30=0t, 6f5b20=1tc, 6fa1e0=0tf, 70d430=1tc, 70d630=0t, 7103e0=19t, 714d30=0t, 7160d0=1tc, 716450=1tc, 716e10=1tc, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6cb468_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x8d, 0x49, 0x0, 0xb8, 0xa1, 0x6c, 0x0, 0x81, 0xa2, 0x6c, 0x0, 0xed, 0xa1, 0x6c, 0x0, 0x57, 0xa2, 0x6c, 0x0, 0x22, 0xa2, 0x6c, 0x0, 0xb3, 0xa2, 0x6c, 0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x8b, 0xff, 0x1e, 0xa3, 0x6c, 0x0, 0x17, 0xa3, 0x6c, 0x0, 0x25, 0xa3, 0x6c, 0x0, 0x10, 0xa3, 0x6c, 0x0, 0x9, 0xa3, 0x6c, 0x0, 0x52, 0xb4, 0x6c, 0x0, 0x72, 0xa5, 0x6c, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x8d, 0x49, 0x0, 0x63, 0xa8, 0x6c, 0x0, 0x2c, 0xa9, 0x6c, 0x0, 0x98, 0xa8, 0x6c, 0x0, 0xcd, 0xa8, 0x6c, 0x0, 0xfa, 0xa8, 0x6c, 0x0, 0x5e, 0xa9, 0x6c, 0x0, 0x0, 0x5, 0x5, 0x5];
const RO_6cb4c0_1u = [0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x8b, 0xff, 0x1e, 0xa3, 0x6c, 0x0, 0x17, 0xa3, 0x6c, 0x0, 0x25, 0xa3, 0x6c, 0x0, 0x10, 0xa3, 0x6c, 0x0, 0x9, 0xa3, 0x6c, 0x0, 0x52, 0xb4, 0x6c, 0x0, 0x72, 0xa5, 0x6c, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x8d, 0x49, 0x0, 0x63, 0xa8, 0x6c, 0x0, 0x2c, 0xa9, 0x6c, 0x0, 0x98, 0xa8, 0x6c, 0x0, 0xcd, 0xa8, 0x6c, 0x0, 0xfa, 0xa8, 0x6c, 0x0, 0x5e, 0xa9, 0x6c, 0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x8b, 0xff, 0xc9, 0xa9, 0x6c, 0x0, 0xc2, 0xa9, 0x6c, 0x0, 0xd0, 0xa9, 0x6c, 0x0, 0xbb, 0xa9, 0x6c, 0x0, 0xb4, 0xa9, 0x6c, 0x0, 0x52, 0xb4, 0x6c, 0x0, 0x2f, 0xac, 0x6c, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1];
const RO_6cb50c_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x8d, 0x49, 0x0, 0x63, 0xa8, 0x6c, 0x0, 0x2c, 0xa9, 0x6c, 0x0, 0x98, 0xa8, 0x6c, 0x0, 0xcd, 0xa8, 0x6c, 0x0, 0xfa, 0xa8, 0x6c, 0x0, 0x5e, 0xa9, 0x6c, 0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x8b, 0xff, 0xc9, 0xa9, 0x6c, 0x0, 0xc2, 0xa9, 0x6c, 0x0, 0xd0, 0xa9, 0x6c, 0x0, 0xbb, 0xa9, 0x6c, 0x0, 0xb4, 0xa9, 0x6c, 0x0, 0x52, 0xb4, 0x6c, 0x0, 0x2f, 0xac, 0x6c, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x8d, 0x49, 0x0, 0xe3, 0xad, 0x6c, 0x0, 0xdc, 0xad, 0x6c, 0x0, 0xea, 0xad, 0x6c, 0x0, 0xf1, 0xad, 0x6c, 0x0, 0xd5, 0xad, 0x6c, 0x0, 0x52, 0xb4, 0x6c, 0x0, 0x3e, 0xb0, 0x6c, 0x0];
const RO_6cb564_1u = [0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x8b, 0xff, 0xc9, 0xa9, 0x6c, 0x0, 0xc2, 0xa9, 0x6c, 0x0, 0xd0, 0xa9, 0x6c, 0x0, 0xbb, 0xa9, 0x6c, 0x0, 0xb4, 0xa9, 0x6c, 0x0, 0x52, 0xb4, 0x6c, 0x0, 0x2f, 0xac, 0x6c, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x8d, 0x49, 0x0, 0xe3, 0xad, 0x6c, 0x0, 0xdc, 0xad, 0x6c, 0x0, 0xea, 0xad, 0x6c, 0x0, 0xf1, 0xad, 0x6c, 0x0, 0xd5, 0xad, 0x6c, 0x0, 0x52, 0xb4, 0x6c, 0x0, 0x3e, 0xb0, 0x6c, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0xf, 0xbe, 0x44, 0x24, 0x4, 0x83, 0xc0, 0xdb, 0x83, 0xf8, 0x3c, 0x77, 0x14, 0x33, 0xc9, 0x8a, 0x88, 0x80, 0xb6, 0x6c];
const RO_6cb5b0_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x8d, 0x49, 0x0, 0xe3, 0xad, 0x6c, 0x0, 0xdc, 0xad, 0x6c, 0x0, 0xea, 0xad, 0x6c, 0x0, 0xf1, 0xad, 0x6c, 0x0, 0xd5, 0xad, 0x6c, 0x0, 0x52, 0xb4, 0x6c, 0x0, 0x3e, 0xb0, 0x6c, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0xf, 0xbe, 0x44, 0x24, 0x4, 0x83, 0xc0, 0xdb, 0x83, 0xf8, 0x3c, 0x77, 0x14, 0x33, 0xc9, 0x8a, 0x88, 0x80, 0xb6, 0x6c, 0x0, 0xff, 0x24, 0x8d, 0x78, 0xb6, 0x6c, 0x0, 0xb0, 0x1, 0xc2, 0x4, 0x0, 0x32, 0xc0, 0xc2, 0x4, 0x0, 0x8b, 0xff, 0x6c, 0xb6, 0x6c, 0x0, 0x71, 0xb6, 0x6c, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1];
const RO_6cb60c_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0xf, 0xbe, 0x44, 0x24, 0x4, 0x83, 0xc0, 0xdb, 0x83, 0xf8, 0x3c, 0x77, 0x14, 0x33, 0xc9, 0x8a, 0x88, 0x80, 0xb6, 0x6c, 0x0, 0xff, 0x24, 0x8d, 0x78, 0xb6, 0x6c, 0x0, 0xb0, 0x1, 0xc2, 0x4, 0x0, 0x32, 0xc0, 0xc2, 0x4, 0x0, 0x8b, 0xff, 0x6c, 0xb6, 0x6c, 0x0, 0x71, 0xb6, 0x6c, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x90, 0x90, 0x90, 0x8a, 0x44, 0x24, 0xc, 0x8a, 0x54, 0x24, 0x4, 0x53, 0x8a, 0x5c, 0x24, 0xc, 0x2a, 0xc2, 0x8a, 0x54, 0x24, 0x14, 0x2a, 0xd3, 0x5b, 0x84, 0xc0, 0x75, 0xe, 0x84, 0xd2, 0x75, 0xa, 0x66, 0x8b, 0x81, 0xd8, 0x8e, 0x0, 0x0, 0xc2, 0x10, 0x0, 0xf, 0xbe, 0xc0, 0xf, 0xbe, 0xca, 0x8d, 0x4, 0x40, 0x8d, 0x14, 0xc1, 0x66, 0x8b, 0x4, 0x55, 0x30, 0x7c, 0xb6, 0x0, 0xc2, 0x10, 0x0, 0x90, 0x51, 0x53, 0x8a, 0x5c, 0x24, 0x10, 0x56, 0xc6, 0x44, 0x24, 0xb, 0x0];

export function f_6c9cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c9cd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c9cd0:
        R.esp = (R.sub((R.esp >>> 0), 0x4c, 32)) | 0; // 6c9cd0: sub esp, 0x4c
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9cd3: mov al, byte ptr [esp + 0x50]
        R.push((R.ebx >>> 0)); // 6c9cd7: push ebx
        R.push((R.ebp >>> 0)); // 6c9cd8: push ebp
        R.push((R.esi >>> 0)); // 6c9cd9: push esi
        R.push((R.edi >>> 0)); // 6c9cda: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6c9cdb: xor edi, edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9cdd: test al, al
        R.esi = ((R.ecx >>> 0)) | 0; // 6c9cdf: mov esi, ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 6c9ce1: mov dword ptr [esp + 0x38], edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 6c9ce5: mov dword ptr [esp + 0x34], edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 6c9ce9: mov byte ptr [esp + 0x13], 0xff
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0xff); // 6c9cee: mov byte ptr [esp + 0x12], 0xff
        if (R.cL) { pc = 0x6cb444; continue; } // 6c9cf3: jl 0x6cb444
        pc = 0x6c9cf9; continue;
      case 0x6c9cf9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9cf9: mov cl, byte ptr [esp + 0x64]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c9cfd: test cl, cl
        if (R.cL) { pc = 0x6cb444; continue; } // 6c9cff: jl 0x6cb444
        pc = 0x6c9d05; continue;
      case 0x6c9d05:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6c9d05: cmp al, 9
        if (!R.cL) { pc = 0x6cb444; continue; } // 6c9d07: jge 0x6cb444
        pc = 0x6c9d0d; continue;
      case 0x6c9d0d:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 6c9d0d: cmp cl, 0xc
        if (!R.cL) { pc = 0x6cb444; continue; } // 6c9d10: jge 0x6cb444
        pc = 0x6c9d16; continue;
      case 0x6c9d16:
        R.eax = (((R.esp + 0x15) | 0)) | 0; // 6c9d16: lea eax, [esp + 0x15]
        R.push((R.edi >>> 0)); // 6c9d1a: push edi
        R.ecx = (((R.esp + 0x17) | 0)) | 0; // 6c9d1b: lea ecx, [esp + 0x17]
        R.push((R.eax >>> 0)); // 6c9d1f: push eax
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 6c9d20: lea edx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 6c9d24: push ecx
        R.eax = (((R.esp + 0x23) | 0)) | 0; // 6c9d25: lea eax, [esp + 0x23]
        R.push((R.edx >>> 0)); // 6c9d29: push edx
        R.ecx = (((R.esp + 0x2a) | 0)) | 0; // 6c9d2a: lea ecx, [esp + 0x2a]
        R.push((R.eax >>> 0)); // 6c9d2e: push eax
        R.push((R.ecx >>> 0)); // 6c9d2f: push ecx
        R.push(0x15); // 6c9d30: push 0x15
        R.push(0x1); // 6c9d32: push 1
        R.push((R.edi >>> 0)); // 6c9d34: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c9d35: mov ecx, esi
        R.call(0x6c87e0, { n: 9, thisEcx: true, calleeClean: true }); // 6c9d37: call 0x6c87e0
        R.ebx = ((R.eax >>> 0)) | 0; // 6c9d3c: mov ebx, eax
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6c9d3e: cmp ebx, edi
        if (R.zf) { pc = 0x6c9d78; continue; } // 6c9d40: je 0x6c9d78
        pc = 0x6c9d42; continue;
      case 0x6c9d42:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6c9d42: mov ecx, ebx
        R.call(0x6f4a30, { n: 0, thisEcx: true, calleeClean: false }); // 6c9d44: call 0x6f4a30
        R.edx = (((R.m.u16(((R.esi + 0x8ed8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c9d49: movsx edx, word ptr [esi + 0x8ed8]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c9d50: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c9d53: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6c9d55: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c9d56: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c9d58: sub eax, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xb4, 16); // 6c9d5a: cmp ax, 0xb4
        if (R.cLE) { pc = 0x6c9d69; continue; } // 6c9d5e: jle 0x6c9d69
        pc = 0x6c9d60; continue;
      case 0x6c9d60:
        R.ecx = (0x168) | 0; // 6c9d60: mov ecx, 0x168
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c9d65: sub ecx, eax
        R.eax = ((R.ecx >>> 0)) | 0; // 6c9d67: mov eax, ecx
        pc = 0x6c9d69; continue;
      case 0x6c9d69:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c9d69: mov edx, dword ptr [esp + 0x38]
        R.eax = (((R.edx + R.eax * 2 + -0x168) | 0)) | 0; // 6c9d6d: lea eax, [edx + eax*2 - 0x168]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6c9d74: mov dword ptr [esp + 0x38], eax
        pc = 0x6c9d78; continue;
      case 0x6c9d78:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6c9d78: lea ecx, [esp + 0x14]
        R.push((R.edi >>> 0)); // 6c9d7c: push edi
        R.edx = (((R.esp + 0x16) | 0)) | 0; // 6c9d7d: lea edx, [esp + 0x16]
        R.push((R.ecx >>> 0)); // 6c9d81: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6c9d82: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 6c9d86: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 6c9d87: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 6c9d8b: push eax
        R.edx = (((R.esp + 0x2b) | 0)) | 0; // 6c9d8c: lea edx, [esp + 0x2b]
        R.push((R.ecx >>> 0)); // 6c9d90: push ecx
        R.push((R.edx >>> 0)); // 6c9d91: push edx
        R.push(0x15); // 6c9d92: push 0x15
        R.push((R.edi >>> 0)); // 6c9d94: push edi
        R.push((R.edi >>> 0)); // 6c9d95: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c9d96: mov ecx, esi
        R.call(0x6c87e0, { n: 9, thisEcx: true, calleeClean: true }); // 6c9d98: call 0x6c87e0
        R.ebp = ((R.eax >>> 0)) | 0; // 6c9d9d: mov ebp, eax
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 6c9d9f: cmp ebp, edi
        if (R.zf) { pc = 0x6c9ddb; continue; } // 6c9da1: je 0x6c9ddb
        pc = 0x6c9da3; continue;
      case 0x6c9da3:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c9da3: mov ecx, ebp
        R.call(0x6f4a30, { n: 0, thisEcx: true, calleeClean: false }); // 6c9da5: call 0x6f4a30
        R.ecx = (((R.m.u16(((R.esi + 0x8ed8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c9daa: movsx ecx, word ptr [esi + 0x8ed8]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c9db1: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c9db4: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6c9db6: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c9db7: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c9db9: sub eax, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xb4, 16); // 6c9dbb: cmp ax, 0xb4
        if (R.cLE) { pc = 0x6c9dca; continue; } // 6c9dbf: jle 0x6c9dca
        pc = 0x6c9dc1; continue;
      case 0x6c9dc1:
        R.edx = (0x168) | 0; // 6c9dc1: mov edx, 0x168
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c9dc6: sub edx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 6c9dc8: mov eax, edx
        pc = 0x6c9dca; continue;
      case 0x6c9dca:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c9dca: mov ecx, dword ptr [esp + 0x34]
        R.eax = (((R.ecx + R.eax * 2 + -0x168) | 0)) | 0; // 6c9dce: lea eax, [ecx + eax*2 - 0x168]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6c9dd5: mov dword ptr [esp + 0x34], eax
        pc = 0x6c9ddf; continue; // 6c9dd9: jmp 0x6c9ddf
      case 0x6c9ddb:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c9ddb: mov eax, dword ptr [esp + 0x34]
        pc = 0x6c9ddf; continue;
      case 0x6c9ddf:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6c9ddf: mov ecx, dword ptr [esp + 0x38]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6c9de3: cmp cx, ax
        if (R.cLE) { pc = 0x6c9e18; continue; } // 6c9de6: jle 0x6c9e18
        pc = 0x6c9de8; continue;
      case 0x6c9de8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9de8: mov dl, byte ptr [esp + 0x13]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 6c9dec: mov dword ptr [esp + 0x4c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9df0: mov al, byte ptr [esp + 0x12]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c9df4: mov byte ptr [esp + 0x28], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9df8: mov dl, byte ptr [esp + 0x15]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6c9dfc: mov dword ptr [esp + 0x3c], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9e00: mov cl, byte ptr [esp + 0x17]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c9e04: mov byte ptr [esp + 0x30], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9e08: mov al, byte ptr [esp + 0x14]
        R.edi = ((R.ebx >>> 0)) | 0; // 6c9e0c: mov edi, ebx
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c9e0e: mov byte ptr [esp + 0x50], cl
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c9e12: mov byte ptr [esp + 0x40], dl
        pc = 0x6c9e48; continue; // 6c9e16: jmp 0x6c9e48
      case 0x6c9e18:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9e18: mov dl, byte ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6c9e1c: mov dword ptr [esp + 0x3c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9e20: mov al, byte ptr [esp + 0x13]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c9e24: mov byte ptr [esp + 0x28], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9e28: mov dl, byte ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 6c9e2c: mov dword ptr [esp + 0x4c], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9e30: mov cl, byte ptr [esp + 0x18]
        R.edi = ((R.ebp >>> 0)) | 0; // 6c9e34: mov edi, ebp
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c9e36: mov byte ptr [esp + 0x30], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9e3a: mov al, byte ptr [esp + 0x15]
        R.ebp = ((R.ebx >>> 0)) | 0; // 6c9e3e: mov ebp, ebx
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c9e40: mov byte ptr [esp + 0x50], cl
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c9e44: mov byte ptr [esp + 0x40], dl
        pc = 0x6c9e48; continue;
      case 0x6c9e48:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6c9e48: test edi, edi
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c9e4a: mov byte ptr [esp + 0x44], al
        if (R.zf) { pc = 0x6cb41a; continue; } // 6c9e4e: je 0x6cb41a
        pc = 0x6c9e54; continue;
      case 0x6c9e54:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6c9e54: movsx ax, byte ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6c9e5a: movsx cx, byte ptr [esp + 0x28]
        R.push(0x0); // 6c9e60: push 0
        R.push((R.eax >>> 0)); // 6c9e62: push eax
        R.push((R.ebp >>> 0)); // 6c9e63: push ebp
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c9e64: mov word ptr [esp + 0x28], cx
        R.push((R.ecx >>> 0)); // 6c9e69: push ecx
        R.push((R.edi >>> 0)); // 6c9e6a: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c9e6b: mov ecx, esi
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c9e6d: mov word ptr [esp + 0x5c], ax
        R.call(0x6cfe10, { n: 5, thisEcx: true, calleeClean: true }); // 6c9e72: call 0x6cfe10
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6c9e77: test ebp, ebp
        if (R.zf) { pc = 0x6ca777; continue; } // 6c9e79: je 0x6ca777
        pc = 0x6c9e7f; continue;
      case 0x6c9e7f:
        R.ecx = (((R.esp + 0x16) | 0)) | 0; // 6c9e7f: lea ecx, [esp + 0x16]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x4, 16)); // 6c9e83: add word ptr [edi + 0x35], 4
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6c9e88: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6c9e8c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c9e8d: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6c9e91: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 6c9e95: push edx
        R.push((R.eax >>> 0)); // 6c9e96: push eax
        R.push(0xffffffff); // 6c9e97: push -1
        R.ebx = (((R.esi + 0xf5b2) | 0)) | 0; // 6c9e99: lea ebx, [esi + 0xf5b2]
        R.push((R.ecx >>> 0)); // 6c9e9f: push ecx
        R.push((R.ebp >>> 0)); // 6c9ea0: push ebp
        R.push((R.edi >>> 0)); // 6c9ea1: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6c9ea2: mov ecx, ebx
        R.call(0x6e9820, { n: 7, thisEcx: true, calleeClean: true }); // 6c9ea4: call 0x6e9820
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c9ea9: mov byte ptr [esp + 0x11], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9ead: mov al, byte ptr [esi + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9eb3: test al, al
        if (R.zf) { pc = 0x6c9f45; continue; } // 6c9eb5: je 0x6c9f45
        pc = 0x6c9ebb; continue;
      case 0x6c9ebb:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c9ebb: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c9ebd: call 0x714d30
        R.push((R.eax >>> 0)); // 6c9ec2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6c9ec3: mov ecx, edi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6c9ec5: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9eca: test al, al
        if (R.zf) { pc = 0x6c9f45; continue; } // 6c9ecc: je 0x6c9f45
        pc = 0x6c9ece; continue;
      case 0x6c9ece:
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c9ece: movsx eax, byte ptr [esp + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0xffffffdb, 32)) | 0; // 6c9ed3: add eax, -0x25
        R.sub((R.eax >>> 0), 0x3c, 32); // 6c9ed6: cmp eax, 0x3c
        if (!R.cBE) { pc = 0x6c9eea; continue; } // 6c9ed9: ja 0x6c9eea
        pc = 0x6c9edb; continue;
      case 0x6c9edb:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c9edb: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6cb468_1u, 0x6cb468, 1, ((R.eax + 0x6cb468) | 0))) & 0xff) << 0)) | 0; // 6c9edd: mov dl, byte ptr [eax + 0x6cb468]
        pc = [0x6c9f04, 0x6c9eea][R.edx >>> 0]; continue; // 6c9ee3: jmp dword ptr [edx*4 + 0x6cb460]
      case 0x6c9eea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9eea: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9eee: test al, al
        if (!R.zf) { pc = 0x6c9f04; continue; } // 6c9ef0: jne 0x6c9f04
        pc = 0x6c9ef2; continue;
      case 0x6c9ef2:
        R.eax = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c9ef2: movsx eax, word ptr [edi + 0x31]
        R.push((R.eax >>> 0)); // 6c9ef6: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9ef7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9efc: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6c9eff: cmp eax, -0xa
        if (!R.cL) { pc = 0x6c9f45; continue; } // 6c9f02: jge 0x6c9f45
        pc = 0x6c9f04; continue;
      case 0x6c9f04:
        R.push(0x3); // 6c9f04: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9f06: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9f0b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c9f0e: test eax, eax
        if (R.zf) { pc = 0x6c9f45; continue; } // 6c9f10: je 0x6c9f45
        pc = 0x6c9f12; continue;
      case 0x6c9f12:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9f12: mov cl, byte ptr [edi + 0x2e]
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c9f15: mov byte ptr [esp + 0x58], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 6c9f19: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c9f1b: call 0x714d30
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6c9f20: mov ecx, dword ptr [esi + 0x8f7a]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c9f26: mov byte ptr [esp + 0x54], al
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6c9f2a: mov edx, dword ptr [esp + 0x54]
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6c9f2e: mov eax, dword ptr [esp + 0x58]
        R.push(0x0); // 6c9f32: push 0
        R.push(0xffffffff); // 6c9f34: push -1
        R.push(0xffffffff); // 6c9f36: push -1
        R.push((R.edx >>> 0)); // 6c9f38: push edx
        R.push((R.eax >>> 0)); // 6c9f39: push eax
        R.push((R.esi >>> 0)); // 6c9f3a: push esi
        R.push(0x2168); // 6c9f3b: push 0x2168
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c9f40: call 0x6d6f70
        pc = 0x6c9f45; continue;
      case 0x6c9f45:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9f45: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9f49: test al, al
        if (R.zf) { pc = 0x6ca0d3; continue; } // 6c9f4b: je 0x6ca0d3
        pc = 0x6c9f51; continue;
      case 0x6c9f51:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c9f51: mov ecx, edi
        R.call(0x6fa1e0, { n: 0, thisEcx: true, calleeClean: false, float: true }); // 6c9f53: call 0x6fa1e0
        R.st[0] = R.st[0] * 10.0; // 6c9f58: fmul dword ptr [0x968a78]
        R.st[0] = R.st[0] + 2.0; // 6c9f5e: fadd dword ptr [0x9689a8]
        R.ftol(); // 6c9f64: call 0x945640
        R.push((R.eax >>> 0)); // 6c9f69: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c9f6a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c9f6f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c9f72: test eax, eax
        if (!R.zf) { pc = 0x6ca0aa; continue; } // 6c9f74: jne 0x6ca0aa
        pc = 0x6c9f7a; continue;
      case 0x6c9f7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9f7a: mov al, byte ptr [esp + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c9f7e: test al, al
        if (!R.zf) { pc = 0x6ca0aa; continue; } // 6c9f80: jne 0x6ca0aa
        pc = 0x6c9f86; continue;
      case 0x6c9f86:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6c9f86: mov eax, dword ptr [esi + 0x4761]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c9f8c: test eax, eax
        if (!R.zf) { pc = 0x6c9fe1; continue; } // 6c9f8e: jne 0x6c9fe1
        pc = 0x6c9f90; continue;
      case 0x6c9f90:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c9f90: mov cx, word ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9f95: mov dl, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9f99: mov al, byte ptr [esp + 0x60]
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6c9f9d: mov word ptr [esi + 0x475f], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9fa4: mov cl, byte ptr [esp + 0x64]
        R.m.w8(((R.esi + 0x475a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c9fa8: mov byte ptr [esi + 0x475a], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9fae: mov dl, byte ptr [esp + 0x24]
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c9fb2: mov byte ptr [esi + 0x475b], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c9fb8: mov al, byte ptr [esp + 0x20]
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.edi >>> 0)); // 6c9fbc: mov dword ptr [esi + 0x4761], edi
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, (R.ebp >>> 0)); // 6c9fc2: mov dword ptr [esi + 0x4765], ebp
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, 0x0); // 6c9fc8: mov byte ptr [esi + 0x4769], 0
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c9fcf: mov byte ptr [esi + 0x475c], cl
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c9fd5: mov byte ptr [esi + 0x475d], dl
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c9fdb: mov byte ptr [esi + 0x475e], al
        pc = 0x6c9fe1; continue;
      case 0x6c9fe1:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 6c9fe1: mov byte ptr [esp + 0x11], 0
        pc = 0x6c9fe6; continue;
      case 0x6c9fe6:
        R.edx = (((R.esp + 0x16) | 0)) | 0; // 6c9fe6: lea edx, [esp + 0x16]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 6c9fea: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6c9fee: push edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6c9fef: mov edx, dword ptr [esp + 0x34]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 6c9ff3: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 6c9ff7: push eax
        R.push((R.ecx >>> 0)); // 6c9ff8: push ecx
        R.push(0xffffffff); // 6c9ff9: push -1
        R.push((R.edx >>> 0)); // 6c9ffb: push edx
        R.push((R.edi >>> 0)); // 6c9ffc: push edi
        R.push((R.ebp >>> 0)); // 6c9ffd: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 6c9ffe: mov ecx, ebx
        R.call(0x6e9820, { n: 7, thisEcx: true, calleeClean: true }); // 6ca000: call 0x6e9820
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca005: test al, al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca007: mov byte ptr [esp + 0x11], al
        if (R.zf) { pc = 0x6ca6da; continue; } // 6ca00b: je 0x6ca6da
        pc = 0x6ca011; continue;
      case 0x6ca011:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca011: mov ecx, ebp
        R.call(0x6fa1e0, { n: 0, thisEcx: true, calleeClean: false, float: true }); // 6ca013: call 0x6fa1e0
        R.st[0] = R.st[0] * 10.0; // 6ca018: fmul dword ptr [0x968a78]
        R.st[0] = R.st[0] + 2.0; // 6ca01e: fadd dword ptr [0x9689a8]
        R.ftol(); // 6ca024: call 0x945640
        R.push((R.eax >>> 0)); // 6ca029: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca02a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca02f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca032: test eax, eax
        if (!R.zf) { pc = 0x6ca6b1; continue; } // 6ca034: jne 0x6ca6b1
        pc = 0x6ca03a; continue;
      case 0x6ca03a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca03a: mov al, byte ptr [esp + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca03e: test al, al
        if (!R.zf) { pc = 0x6ca6b1; continue; } // 6ca040: jne 0x6ca6b1
        pc = 0x6ca046; continue;
      case 0x6ca046:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6ca046: mov eax, dword ptr [esi + 0x4761]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca04c: test eax, eax
        if (!R.zf) { pc = 0x6ca76a; continue; } // 6ca04e: jne 0x6ca76a
        pc = 0x6ca054; continue;
      case 0x6ca054:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ca054: mov ax, word ptr [esp + 0x48]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca059: mov cl, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca05d: mov dl, byte ptr [esp + 0x60]
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ca061: mov word ptr [esi + 0x475f], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca068: mov al, byte ptr [esp + 0x64]
        R.m.w8(((R.esi + 0x475a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca06c: mov byte ptr [esi + 0x475a], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca072: mov cl, byte ptr [esp + 0x24]
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca076: mov byte ptr [esi + 0x475b], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca07c: mov dl, byte ptr [esp + 0x20]
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.ebp >>> 0)); // 6ca080: mov dword ptr [esi + 0x4761], ebp
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, (R.edi >>> 0)); // 6ca086: mov dword ptr [esi + 0x4765], edi
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, 0x0); // 6ca08c: mov byte ptr [esi + 0x4769], 0
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca093: mov byte ptr [esi + 0x475c], al
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca099: mov byte ptr [esi + 0x475d], cl
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca09f: mov byte ptr [esi + 0x475e], dl
        pc = 0x6ca76a; continue; // 6ca0a5: jmp 0x6ca76a
      case 0x6ca0aa:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6ca0aa: mov edx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ca0ae: mov eax, dword ptr [esp + 0x20]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6ca0b2: lea ecx, [esp + 0x2c]
        R.push(0x0); // 6ca0b6: push 0
        R.push((R.ecx >>> 0)); // 6ca0b8: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ca0b9: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 6ca0bd: push edx
        R.push((R.eax >>> 0)); // 6ca0be: push eax
        R.edx = (((R.esp + 0x21) | 0)) | 0; // 6ca0bf: lea edx, [esp + 0x21]
        R.push((R.ecx >>> 0)); // 6ca0c3: push ecx
        R.push((R.edx >>> 0)); // 6ca0c4: push edx
        R.push((R.ebp >>> 0)); // 6ca0c5: push ebp
        R.push((R.edi >>> 0)); // 6ca0c6: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca0c7: mov ecx, ebx
        R.call(0x6ea4e0, { n: 8, thisEcx: true, calleeClean: true }); // 6ca0c9: call 0x6ea4e0
        pc = 0x6ca18a; continue; // 6ca0ce: jmp 0x6ca18a
      case 0x6ca0d3:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6ca0d3: mov edx, dword ptr [esp + 0x1c]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 6ca0d7: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 6ca0db: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 6ca0df: push eax
        R.push((R.ecx >>> 0)); // 6ca0e0: push ecx
        R.push((R.edx >>> 0)); // 6ca0e1: push edx
        R.push((R.edi >>> 0)); // 6ca0e2: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca0e3: mov ecx, ebx
        R.call(0x6e9540, { n: 4, thisEcx: true, calleeClean: true }); // 6ca0e5: call 0x6e9540
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca0ea: test al, al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca0ec: mov byte ptr [esp + 0x11], al
        if (R.zf) { pc = 0x6c9fe6; continue; } // 6ca0f0: je 0x6c9fe6
        pc = 0x6ca0f6; continue;
      case 0x6ca0f6:
        R.push(0xa); // 6ca0f6: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca0f8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca0fd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca100: test eax, eax
        if (!R.zf) { pc = 0x6ca16c; continue; } // 6ca102: jne 0x6ca16c
        pc = 0x6ca104; continue;
      case 0x6ca104:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6ca104: mov eax, dword ptr [esi + 0x4761]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca10a: test eax, eax
        if (!R.zf) { pc = 0x6c9fe1; continue; } // 6ca10c: jne 0x6c9fe1
        pc = 0x6ca112; continue;
      case 0x6ca112:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ca112: mov ax, word ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca117: mov cl, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca11b: mov dl, byte ptr [esp + 0x60]
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ca11f: mov word ptr [esi + 0x475f], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca126: mov al, byte ptr [esp + 0x64]
        R.m.w8(((R.esi + 0x475a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca12a: mov byte ptr [esi + 0x475a], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca130: mov cl, byte ptr [esp + 0x24]
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca134: mov byte ptr [esi + 0x475b], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca13a: mov dl, byte ptr [esp + 0x20]
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.edi >>> 0)); // 6ca13e: mov dword ptr [esi + 0x4761], edi
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, 0x0); // 6ca144: mov dword ptr [esi + 0x4765], 0
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, 0x0); // 6ca14e: mov byte ptr [esi + 0x4769], 0
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca155: mov byte ptr [esi + 0x475c], al
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca15b: mov byte ptr [esi + 0x475d], cl
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca161: mov byte ptr [esi + 0x475e], dl
        pc = 0x6c9fe1; continue; // 6ca167: jmp 0x6c9fe1
      case 0x6ca16c:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ca16c: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ca170: mov edx, dword ptr [esp + 0x24]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 6ca174: lea eax, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 6ca178: push eax
        R.push(0x0); // 6ca179: push 0
        R.push((R.ecx >>> 0)); // 6ca17b: push ecx
        R.eax = (((R.esp + 0x1d) | 0)) | 0; // 6ca17c: lea eax, [esp + 0x1d]
        R.push((R.edx >>> 0)); // 6ca180: push edx
        R.push((R.eax >>> 0)); // 6ca181: push eax
        R.push((R.edi >>> 0)); // 6ca182: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca183: mov ecx, ebx
        R.call(0x6e9630, { n: 6, thisEcx: true, calleeClean: true }); // 6ca185: call 0x6e9630
        pc = 0x6ca18a; continue;
      case 0x6ca18a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca18a: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca18e: test al, al
        if (R.zf) { pc = 0x6c9fe6; continue; } // 6ca190: je 0x6c9fe6
        pc = 0x6ca196; continue;
      case 0x6ca196:
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ca196: movsx eax, byte ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 6ca19b: mov dword ptr [esp + 0x50], eax
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ca19f: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6ca1a0: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6ca2b3; continue; } // 6ca1a3: ja 0x6ca2b3
        pc = 0x6ca1a9; continue;
      case 0x6ca1a9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ca1a9: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6cb4c0_1u, 0x6cb4c0, 1, ((R.eax + 0x6cb4c0) | 0))) & 0xff) << 0)) | 0; // 6ca1ab: mov cl, byte ptr [eax + 0x6cb4c0]
        pc = [0x6ca1b8, 0x6ca281, 0x6ca1ed, 0x6ca257, 0x6ca222, 0x6ca2b3][R.ecx >>> 0]; continue; // 6ca1b1: jmp dword ptr [ecx*4 + 0x6cb4a8]
      case 0x6ca1b8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca1b8: mov dl, byte ptr [ebp + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca1bb: mov al, byte ptr [edi + 0x2e]
        R.push(0x0); // 6ca1be: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca1c0: mov ecx, ebp
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca1c2: mov byte ptr [esp + 0x5c], dl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca1c6: mov byte ptr [esp + 0x58], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca1ca: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca1cf: mov ecx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6ca1d3: push eax
        R.push((R.ecx >>> 0)); // 6ca1d4: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca1d5: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca1d7: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca1dc: mov edx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6ca1e0: push eax
        R.push((R.edx >>> 0)); // 6ca1e1: push edx
        R.push((R.esi >>> 0)); // 6ca1e2: push esi
        R.push(0x1ff1); // 6ca1e3: push 0x1ff1
        pc = 0x6ca2e3; continue; // 6ca1e8: jmp 0x6ca2e3
      case 0x6ca1ed:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca1ed: mov cl, byte ptr [edi + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca1f0: mov al, byte ptr [ebp + 0x2e]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca1f3: mov byte ptr [esp + 0x54], cl
        R.push(0x0); // 6ca1f7: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca1f9: mov ecx, ebp
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca1fb: mov byte ptr [esp + 0x5c], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca1ff: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca204: mov edx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6ca208: push eax
        R.push((R.edx >>> 0)); // 6ca209: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca20a: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca20c: call 0x714d30
        R.push((R.eax >>> 0)); // 6ca211: push eax
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6ca212: mov eax, dword ptr [esp + 0x64]
        R.push((R.eax >>> 0)); // 6ca216: push eax
        R.push((R.esi >>> 0)); // 6ca217: push esi
        R.push(0x1ff0); // 6ca218: push 0x1ff0
        pc = 0x6ca2e3; continue; // 6ca21d: jmp 0x6ca2e3
      case 0x6ca222:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca222: mov cl, byte ptr [ebp + 0x2e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca225: mov dl, byte ptr [edi + 0x2e]
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca228: mov byte ptr [esp + 0x58], cl
        R.push(0x0); // 6ca22c: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca22e: mov ecx, ebp
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca230: mov byte ptr [esp + 0x58], dl
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca234: call 0x714d30
        R.push((R.eax >>> 0)); // 6ca239: push eax
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca23a: mov eax, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6ca23e: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca23f: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca241: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca246: mov ecx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6ca24a: push eax
        R.push((R.ecx >>> 0)); // 6ca24b: push ecx
        R.push((R.esi >>> 0)); // 6ca24c: push esi
        R.push(0x1ff3); // 6ca24d: push 0x1ff3
        pc = 0x6ca2e3; continue; // 6ca252: jmp 0x6ca2e3
      case 0x6ca257:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca257: mov dl, byte ptr [edi + 0x2e]
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca25a: mov ecx, edi
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca25c: mov byte ptr [esp + 0x54], dl
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca260: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6ca265: mov ecx, dword ptr [esp + 0x54]
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca269: mov byte ptr [esp + 0x58], al
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6ca26d: mov eax, dword ptr [esp + 0x58]
        R.push(0x0); // 6ca271: push 0
        R.push(0xffffffff); // 6ca273: push -1
        R.push(0xffffffff); // 6ca275: push -1
        R.push((R.eax >>> 0)); // 6ca277: push eax
        R.push((R.ecx >>> 0)); // 6ca278: push ecx
        R.push((R.esi >>> 0)); // 6ca279: push esi
        R.push(0x1fe8); // 6ca27a: push 0x1fe8
        pc = 0x6ca2e3; continue; // 6ca27f: jmp 0x6ca2e3
      case 0x6ca281:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca281: mov dl, byte ptr [ebp + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca284: mov al, byte ptr [edi + 0x2e]
        R.push(0x0); // 6ca287: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca289: mov ecx, ebp
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca28b: mov byte ptr [esp + 0x5c], dl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca28f: mov byte ptr [esp + 0x58], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca293: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca298: mov ecx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6ca29c: push eax
        R.push((R.ecx >>> 0)); // 6ca29d: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca29e: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca2a0: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca2a5: mov edx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6ca2a9: push eax
        R.push((R.edx >>> 0)); // 6ca2aa: push edx
        R.push((R.esi >>> 0)); // 6ca2ab: push esi
        R.push(0x1ff4); // 6ca2ac: push 0x1ff4
        pc = 0x6ca2e3; continue; // 6ca2b1: jmp 0x6ca2e3
      case 0x6ca2b3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca2b3: mov cl, byte ptr [edi + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca2b6: mov al, byte ptr [ebp + 0x2e]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca2b9: mov byte ptr [esp + 0x54], cl
        R.push(0x0); // 6ca2bd: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca2bf: mov ecx, ebp
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca2c1: mov byte ptr [esp + 0x5c], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca2c5: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca2ca: mov edx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6ca2ce: push eax
        R.push((R.edx >>> 0)); // 6ca2cf: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca2d0: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca2d2: call 0x714d30
        R.push((R.eax >>> 0)); // 6ca2d7: push eax
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6ca2d8: mov eax, dword ptr [esp + 0x64]
        R.push((R.eax >>> 0)); // 6ca2dc: push eax
        R.push((R.esi >>> 0)); // 6ca2dd: push esi
        R.push(0x1fe9); // 6ca2de: push 0x1fe9
        pc = 0x6ca2e3; continue;
      case 0x6ca2e3:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca2e3: mov ecx, dword ptr [esi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca2e9: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ca2ee: movsx eax, byte ptr [esp + 0x11]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6ca2f3: add eax, -2
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 6ca2f6: or ebx, 0xffffffff
        R.sub((R.eax >>> 0), 0x4, 32); // 6ca2f9: cmp eax, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6ca2fc: mov dword ptr [esp + 0x1c], ebx
        if (!R.cBE) { pc = 0x6ca32c; continue; } // 6ca300: ja 0x6ca32c
        pc = 0x6ca302; continue;
      case 0x6ca302:
        pc = [0x6ca31e, 0x6ca317, 0x6ca325, 0x6ca310, 0x6ca309][R.eax >>> 0]; continue; // 6ca302: jmp dword ptr [eax*4 + 0x6cb4f0]
      case 0x6ca309:
        R.ebx = (0x1ff5) | 0; // 6ca309: mov ebx, 0x1ff5
        pc = 0x6ca347; continue; // 6ca30e: jmp 0x6ca347
      case 0x6ca310:
        R.ebx = (0x1ff6) | 0; // 6ca310: mov ebx, 0x1ff6
        pc = 0x6ca347; continue; // 6ca315: jmp 0x6ca347
      case 0x6ca317:
        R.ebx = (0x1ff7) | 0; // 6ca317: mov ebx, 0x1ff7
        pc = 0x6ca347; continue; // 6ca31c: jmp 0x6ca347
      case 0x6ca31e:
        R.ebx = (0x1ff9) | 0; // 6ca31e: mov ebx, 0x1ff9
        pc = 0x6ca347; continue; // 6ca323: jmp 0x6ca347
      case 0x6ca325:
        R.ebx = (0x1ff8) | 0; // 6ca325: mov ebx, 0x1ff8
        pc = 0x6ca347; continue; // 6ca32a: jmp 0x6ca347
      case 0x6ca32c:
        R.push(0x7); // 6ca32c: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca32e: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ca333: movsx ecx, byte ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6ca338: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca33b: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ca33e: cmp ecx, eax
        if (R.cLE) { pc = 0x6ca34b; continue; } // 6ca340: jle 0x6ca34b
        pc = 0x6ca342; continue;
      case 0x6ca342:
        R.ebx = (0x210a) | 0; // 6ca342: mov ebx, 0x210a
        pc = 0x6ca347; continue;
      case 0x6ca347:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6ca347: mov dword ptr [esp + 0x1c], ebx
        pc = 0x6ca34b; continue;
      case 0x6ca34b:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x7, 8); // 6ca34b: cmp byte ptr [esp + 0x11], 7
        if (!R.zf) { pc = 0x6ca367; continue; } // 6ca350: jne 0x6ca367
        pc = 0x6ca352; continue;
      case 0x6ca352:
        R.ebx = (0x1f79) | 0; // 6ca352: mov ebx, 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x7); // 6ca357: mov byte ptr [esi + 0x8eb2], 7
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 6ca35e: mov dword ptr [esp + 0x28], ebx
        pc = 0x6ca415; continue; // 6ca362: jmp 0x6ca415
      case 0x6ca367:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca367: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca369: call 0x714d30
        R.push((R.eax >>> 0)); // 6ca36e: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca36f: mov ecx, edi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6ca371: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca376: test al, al
        if (R.zf) { pc = 0x6ca405; continue; } // 6ca378: je 0x6ca405
        pc = 0x6ca37e; continue;
      case 0x6ca37e:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6ca37e: cmp bx, -1
        if (!R.zf) { pc = 0x6ca3e7; continue; } // 6ca382: jne 0x6ca3e7
        pc = 0x6ca384; continue;
      case 0x6ca384:
        R.push(0x4); // 6ca384: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca386: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca38b: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6ca38e: sub eax, 0
        if (R.zf) { pc = 0x6ca3bc; continue; } // 6ca391: je 0x6ca3bc
        pc = 0x6ca393; continue;
      case 0x6ca393:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ca393: dec eax
        if (!R.zf) { pc = 0x6ca3e7; continue; } // 6ca394: jne 0x6ca3e7
        pc = 0x6ca396; continue;
      case 0x6ca396:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca396: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca39c: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca39e: call 0x714d30
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca3a3: mov byte ptr [esp + 0x58], al
        R.push(0x0); // 6ca3a7: push 0
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca3a9: mov edx, dword ptr [esp + 0x5c]
        R.push(0xffffffff); // 6ca3ad: push -1
        R.push(0xffffffff); // 6ca3af: push -1
        R.push((R.edx >>> 0)); // 6ca3b1: push edx
        R.push(0xffffffff); // 6ca3b2: push -1
        R.push((R.esi >>> 0)); // 6ca3b4: push esi
        R.push(0x20ec); // 6ca3b5: push 0x20ec
        pc = 0x6ca3e0; continue; // 6ca3ba: jmp 0x6ca3e0
      case 0x6ca3bc:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca3bc: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca3c2: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca3c4: call 0x714d30
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca3c9: mov byte ptr [esp + 0x58], al
        R.push(0x0); // 6ca3cd: push 0
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca3cf: mov eax, dword ptr [esp + 0x5c]
        R.push(0xffffffff); // 6ca3d3: push -1
        R.push(0xffffffff); // 6ca3d5: push -1
        R.push((R.eax >>> 0)); // 6ca3d7: push eax
        R.push(0xffffffff); // 6ca3d8: push -1
        R.push((R.esi >>> 0)); // 6ca3da: push esi
        R.push(0x20e9); // 6ca3db: push 0x20e9
        pc = 0x6ca3e0; continue;
      case 0x6ca3e0:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca3e0: mov ecx, ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca3e2: call 0x6d6f70
        pc = 0x6ca3e7; continue;
      case 0x6ca3e7:
        R.ebx = (0x1f7a) | 0; // 6ca3e7: mov ebx, 0x1f7a
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x5); // 6ca3ec: mov byte ptr [esi + 0x8eb2], 5
        R.m.w32(((R.esi + 0x478a) | 0) >>> 0, (R.ebp >>> 0)); // 6ca3f3: mov dword ptr [esi + 0x478a], ebp
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6ca3f9: add word ptr [edi + 0x35], 0xfe0c
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 6ca3ff: mov dword ptr [esp + 0x28], ebx
        pc = 0x6ca415; continue; // 6ca403: jmp 0x6ca415
      case 0x6ca405:
        R.ebx = (0x1f79) | 0; // 6ca405: mov ebx, 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x6); // 6ca40a: mov byte ptr [esi + 0x8eb2], 6
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 6ca411: mov dword ptr [esp + 0x28], ebx
        pc = 0x6ca415; continue;
      case 0x6ca415:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca415: mov cl, byte ptr [esp + 0x60]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca419: mov dl, byte ptr [esp + 0x64]
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca41d: mov byte ptr [esi + 0x8ea7], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca423: mov ecx, edi
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca425: mov byte ptr [esi + 0x8ea8], dl
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca42b: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca430: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ca432: sete al
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6ca435: cmp bx, 0x1f7a
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca43a: mov byte ptr [esi + 0x8eae], al
        R.m.w32(((R.esi + 0xf582) | 0) >>> 0, 0x0); // 6ca440: mov dword ptr [esi + 0xf582], 0
        if (!R.zf) { pc = 0x6ca477; continue; } // 6ca44a: jne 0x6ca477
        pc = 0x6ca44c; continue;
      case 0x6ca44c:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca44c: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca452: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca454: call 0x714d30
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca459: mov byte ptr [esp + 0x60], al
        R.push(0x0); // 6ca45d: push 0
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6ca45f: mov ecx, dword ptr [esp + 0x64]
        R.push(0xffffffff); // 6ca463: push -1
        R.push(0xffffffff); // 6ca465: push -1
        R.push((R.ecx >>> 0)); // 6ca467: push ecx
        R.push(0xffffffff); // 6ca468: push -1
        R.push((R.esi >>> 0)); // 6ca46a: push esi
        R.push(0x1f7a); // 6ca46b: push 0x1f7a
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca470: mov ecx, ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca472: call 0x6d6f70
        pc = 0x6ca477; continue;
      case 0x6ca477:
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 0xffff, 16); // 6ca477: cmp word ptr [esp + 0x1c], -1
        if (R.cLE) { pc = 0x6ca523; continue; } // 6ca47d: jle 0x6ca523
        pc = 0x6ca483; continue;
      case 0x6ca483:
        R.push(0x4); // 6ca483: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca485: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca48a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca48d: test eax, eax
        if (!R.zf) { pc = 0x6ca4e6; continue; } // 6ca48f: jne 0x6ca4e6
        pc = 0x6ca491; continue;
      case 0x6ca491:
        R.edx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ca491: movsx edx, byte ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 6ca496: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca497: call 0x90cfc0
        R.push(0x14); // 6ca49c: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6ca49e: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca4a0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ca4a5: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6ca4a8: cmp ebx, eax
        if (R.cLE) { pc = 0x6ca4c7; continue; } // 6ca4aa: jle 0x6ca4c7
        pc = 0x6ca4ac; continue;
      case 0x6ca4ac:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca4ac: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6ca4b2: push 0
        R.push(0xffffffff); // 6ca4b4: push -1
        R.push(0xffffffff); // 6ca4b6: push -1
        R.push(0x0); // 6ca4b8: push 0
        R.push(0x0); // 6ca4ba: push 0
        R.push((R.esi >>> 0)); // 6ca4bc: push esi
        R.push(0x20f5); // 6ca4bd: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca4c2: call 0x6d6f70
        pc = 0x6ca4c7; continue;
      case 0x6ca4c7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca4c7: mov al, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca4ca: mov cl, byte ptr [edi + 0x2e]
        R.push(0x0); // 6ca4cd: push 0
        R.push(0xffffffff); // 6ca4cf: push -1
        R.push(0xffffffff); // 6ca4d1: push -1
        R.push((R.eax >>> 0)); // 6ca4d3: push eax
        R.push((R.ecx >>> 0)); // 6ca4d4: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca4d5: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6ca4db: push esi
        R.push(0x2109); // 6ca4dc: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca4e1: call 0x6d6f70
        pc = 0x6ca4e6; continue;
      case 0x6ca4e6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca4e6: mov dl, byte ptr [edi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca4e9: mov al, byte ptr [edi + 0x2e]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6ca4ec: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x0); // 6ca4f0: push 0
        R.push(0xffffffff); // 6ca4f2: push -1
        R.push(0xffffffff); // 6ca4f4: push -1
        R.push((R.edx >>> 0)); // 6ca4f6: push edx
        R.push((R.eax >>> 0)); // 6ca4f7: push eax
        R.push((R.esi >>> 0)); // 6ca4f8: push esi
        R.push((R.ecx >>> 0)); // 6ca4f9: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca4fa: mov ecx, dword ptr [esi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca500: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca505: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ca509: cmp al, 6
        if (R.zf) { pc = 0x6ca519; continue; } // 6ca50b: je 0x6ca519
        pc = 0x6ca50d; continue;
      case 0x6ca50d:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6ca50d: cmp al, 3
        if (R.zf) { pc = 0x6ca519; continue; } // 6ca50f: je 0x6ca519
        pc = 0x6ca511; continue;
      case 0x6ca511:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6ca511: cmp al, 4
        if (R.zf) { pc = 0x6ca519; continue; } // 6ca513: je 0x6ca519
        pc = 0x6ca515; continue;
      case 0x6ca515:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6ca515: cmp al, 5
        if (!R.zf) { pc = 0x6ca523; continue; } // 6ca517: jne 0x6ca523
        pc = 0x6ca519; continue;
      case 0x6ca519:
        R.push(0x0); // 6ca519: push 0
        R.push((R.edi >>> 0)); // 6ca51b: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6ca51c: mov ecx, esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6ca51e: call 0x6cda20
        pc = 0x6ca523; continue;
      case 0x6ca523:
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x1f7a, 16); // 6ca523: cmp word ptr [esp + 0x28], 0x1f7a
        if (R.zf) { pc = 0x6ca557; continue; } // 6ca52a: je 0x6ca557
        pc = 0x6ca52c; continue;
      case 0x6ca52c:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca52c: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca532: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca534: call 0x714d30
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca539: mov byte ptr [esp + 0x60], al
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6ca53d: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca541: mov edx, dword ptr [esp + 0x60]
        R.push(0x0); // 6ca545: push 0
        R.push(0xffffffff); // 6ca547: push -1
        R.push(0xffffffff); // 6ca549: push -1
        R.push((R.edx >>> 0)); // 6ca54b: push edx
        R.push(0xffffffff); // 6ca54c: push -1
        R.push((R.esi >>> 0)); // 6ca54e: push esi
        R.push((R.eax >>> 0)); // 6ca54f: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca550: mov ecx, ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca552: call 0x6d6f70
        pc = 0x6ca557; continue;
      case 0x6ca557:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6ca557: mov ecx, dword ptr [esp + 0x50]
        R.eax = (((R.ecx + -0x25) | 0)) | 0; // 6ca55b: lea eax, [ecx - 0x25]
        R.sub((R.eax >>> 0), 0x3c, 32); // 6ca55e: cmp eax, 0x3c
        if (!R.cBE) { pc = 0x6ca572; continue; } // 6ca561: ja 0x6ca572
        pc = 0x6ca563; continue;
      case 0x6ca563:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ca563: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6cb50c_1u, 0x6cb50c, 1, ((R.eax + 0x6cb50c) | 0))) & 0xff) << 0)) | 0; // 6ca565: mov dl, byte ptr [eax + 0x6cb50c]
        pc = [0x6cb452, 0x6ca572][R.edx >>> 0]; continue; // 6ca56b: jmp dword ptr [edx*4 + 0x6cb504]
      case 0x6ca572:
        R.push(0x9); // 6ca572: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca574: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca579: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca57c: test eax, eax
        if (!R.zf) { pc = 0x6ca624; continue; } // 6ca57e: jne 0x6ca624
        pc = 0x6ca584; continue;
      case 0x6ca584:
        R.push((R.eax >>> 0)); // 6ca584: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca585: mov al, byte ptr [ebp + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca588: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0xffffffff); // 6ca58e: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca590: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ca592: sete al
        R.push(0xffffffff); // 6ca595: push -1
        R.push((R.eax >>> 0)); // 6ca597: push eax
        R.push(0xffffffff); // 6ca598: push -1
        R.push((R.esi >>> 0)); // 6ca59a: push esi
        R.push(0x20df); // 6ca59b: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca5a0: call 0x6d6f70
        R.push(0x3); // 6ca5a5: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca5a7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca5ac: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca5af: test eax, eax
        if (!R.zf) { pc = 0x6ca5d4; continue; } // 6ca5b1: jne 0x6ca5d4
        pc = 0x6ca5b3; continue;
      case 0x6ca5b3:
        R.push((R.eax >>> 0)); // 6ca5b3: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca5b4: mov al, byte ptr [ebp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca5b7: test al, al
        R.push(0xffffffff); // 6ca5b9: push -1
        R.push(0xffffffff); // 6ca5bb: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ca5bd: sete cl
        R.push((R.ecx >>> 0)); // 6ca5c0: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca5c1: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0xffffffff); // 6ca5c7: push -1
        R.push((R.esi >>> 0)); // 6ca5c9: push esi
        R.push(0x20e0); // 6ca5ca: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca5cf: call 0x6d6f70
        pc = 0x6ca5d4; continue;
      case 0x6ca5d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca5d4: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ca5d8: cmp al, 6
        if (R.zf) { pc = 0x6ca5f1; continue; } // 6ca5da: je 0x6ca5f1
        pc = 0x6ca5dc; continue;
      case 0x6ca5dc:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6ca5dc: cmp al, 3
        if (R.zf) { pc = 0x6ca5f1; continue; } // 6ca5de: je 0x6ca5f1
        pc = 0x6ca5e0; continue;
      case 0x6ca5e0:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6ca5e0: cmp al, 4
        if (R.zf) { pc = 0x6ca5f1; continue; } // 6ca5e2: je 0x6ca5f1
        pc = 0x6ca5e4; continue;
      case 0x6ca5e4:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6ca5e4: cmp al, 5
        if (R.zf) { pc = 0x6ca5f1; continue; } // 6ca5e6: je 0x6ca5f1
        pc = 0x6ca5e8; continue;
      case 0x6ca5e8:
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x1f7a, 16); // 6ca5e8: cmp word ptr [esp + 0x28], 0x1f7a
        if (!R.zf) { pc = 0x6ca624; continue; } // 6ca5ef: jne 0x6ca624
        pc = 0x6ca5f1; continue;
      case 0x6ca5f1:
        R.push(0x7); // 6ca5f1: push 7
        R.m.w8(((R.ebp + 0x16) | 0) >>> 0, 0x1); // 6ca5f3: mov byte ptr [ebp + 0x16], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca5f7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca5fc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca5ff: test eax, eax
        if (!R.zf) { pc = 0x6ca624; continue; } // 6ca601: jne 0x6ca624
        pc = 0x6ca603; continue;
      case 0x6ca603:
        R.push((R.eax >>> 0)); // 6ca603: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca604: mov al, byte ptr [ebp + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca607: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0xffffffff); // 6ca60d: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca60f: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ca611: sete dl
        R.push(0xffffffff); // 6ca614: push -1
        R.push((R.edx >>> 0)); // 6ca616: push edx
        R.push(0xffffffff); // 6ca617: push -1
        R.push((R.esi >>> 0)); // 6ca619: push esi
        R.push(0x20d9); // 6ca61a: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca61f: call 0x6d6f70
        pc = 0x6ca624; continue;
      case 0x6ca624:
        R.ecx = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ca624: movsx ecx, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ca628: mov eax, dword ptr [esp + 0x2c]
        R.ebx = (0x14) | 0; // 6ca62c: mov ebx, 0x14
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 6ca631: mov dword ptr [esp + 0x60], eax
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6ca635: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ca63c: sub eax, ecx
        R.ebp = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca63e: mov ebp, dword ptr [esp + 0x60]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6ca642: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ca645: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ca647: lea ecx, [eax + eax*4]
        R.esi = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6ca64a: lea esi, [esi + ecx*8 + 0x4796]
        pc = 0x6ca651; continue;
      case 0x6ca651:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ca651: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca654: test eax, eax
        if (R.zf) { pc = 0x6ca693; continue; } // 6ca656: je 0x6ca693
        pc = 0x6ca658; continue;
      case 0x6ca658:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 6ca658: cmp esi, edi
        if (R.zf) { pc = 0x6ca68b; continue; } // 6ca65a: je 0x6ca68b
        pc = 0x6ca65c; continue;
      case 0x6ca65c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca65c: mov al, byte ptr [esi + 0x19]
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 6ca65f: fld dword ptr [esp + 0x60]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca663: test al, al
        if (!R.cL) { pc = 0x6ca679; continue; } // 6ca665: jge 0x6ca679
        pc = 0x6ca667; continue;
      case 0x6ca667:
        R.st[0] = R.st[0] * 0.16666666666666666; // 6ca667: fmul qword ptr [0x96a7a8]
        R.push((R.ecx >>> 0)); // 6ca66d: push ecx
        R.st[0] = R.st[0] + 0.83; // 6ca66e: fadd qword ptr [0x96d0e8]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6ca674: fstp dword ptr [esp]
        pc = 0x6ca68c; continue; // 6ca677: jmp 0x6ca68c
      case 0x6ca679:
        R.st[0] = R.st[0] + 1.0; // 6ca679: fadd qword ptr [0x967890]
        R.push((R.ecx >>> 0)); // 6ca67f: push ecx
        R.st[0] = R.st[0] * 0.5; // 6ca680: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6ca686: fstp dword ptr [esp]
        pc = 0x6ca68c; continue; // 6ca689: jmp 0x6ca68c
      case 0x6ca68b:
        R.push((R.ebp >>> 0)); // 6ca68b: push ebp
        pc = 0x6ca68c; continue;
      case 0x6ca68c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6ca68c: mov ecx, esi
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6ca68e: call 0x716450
        pc = 0x6ca693; continue;
      case 0x6ca693:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6ca693: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6ca699: dec ebx
        if (!R.zf) { pc = 0x6ca651; continue; } // 6ca69a: jne 0x6ca651
        pc = 0x6ca69c; continue;
      case 0x6ca69c:
        R.push(0x0); // 6ca69c: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca69e: mov ecx, edi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6ca6a0: call 0x716e10
        R.edi = (R.pop()) | 0; // 6ca6a5: pop edi
        R.esi = (R.pop()) | 0; // 6ca6a6: pop esi
        R.ebp = (R.pop()) | 0; // 6ca6a7: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ca6a8: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6ca6aa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 6ca6ab: add esp, 0x4c
        return R.ret(2); // 6ca6ae: ret 8
      case 0x6ca6b1:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6ca6b1: mov ecx, dword ptr [esp + 0x44]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ca6b5: mov edx, dword ptr [esp + 0x20]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 6ca6b9: lea eax, [esp + 0x2c]
        R.push(0x0); // 6ca6bd: push 0
        R.push((R.eax >>> 0)); // 6ca6bf: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ca6c0: mov eax, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 6ca6c4: push ecx
        R.push((R.edx >>> 0)); // 6ca6c5: push edx
        R.ecx = (((R.esp + 0x21) | 0)) | 0; // 6ca6c6: lea ecx, [esp + 0x21]
        R.push((R.eax >>> 0)); // 6ca6ca: push eax
        R.push((R.ecx >>> 0)); // 6ca6cb: push ecx
        R.push((R.edi >>> 0)); // 6ca6cc: push edi
        R.push((R.ebp >>> 0)); // 6ca6cd: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca6ce: mov ecx, ebx
        R.call(0x6ea4e0, { n: 8, thisEcx: true, calleeClean: true }); // 6ca6d0: call 0x6ea4e0
        pc = 0x6ca839; continue; // 6ca6d5: jmp 0x6ca839
      case 0x6ca6da:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6ca6da: mov ecx, dword ptr [esp + 0x48]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6ca6de: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 6ca6e2: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 6ca6e6: push edx
        R.push((R.eax >>> 0)); // 6ca6e7: push eax
        R.push((R.ecx >>> 0)); // 6ca6e8: push ecx
        R.push((R.ebp >>> 0)); // 6ca6e9: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca6ea: mov ecx, ebx
        R.call(0x6e9540, { n: 4, thisEcx: true, calleeClean: true }); // 6ca6ec: call 0x6e9540
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca6f1: test al, al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca6f3: mov byte ptr [esp + 0x11], al
        if (R.zf) { pc = 0x6ca76f; continue; } // 6ca6f7: je 0x6ca76f
        pc = 0x6ca6f9; continue;
      case 0x6ca6f9:
        R.push(0xa); // 6ca6f9: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca6fb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca700: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca703: test eax, eax
        if (!R.zf) { pc = 0x6ca81b; continue; } // 6ca705: jne 0x6ca81b
        pc = 0x6ca70b; continue;
      case 0x6ca70b:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6ca70b: mov eax, dword ptr [esi + 0x4761]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca711: test eax, eax
        if (!R.zf) { pc = 0x6ca76a; continue; } // 6ca713: jne 0x6ca76a
        pc = 0x6ca715; continue;
      case 0x6ca715:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ca715: mov dx, word ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca71a: mov al, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca71e: mov cl, byte ptr [esp + 0x60]
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6ca722: mov word ptr [esi + 0x475f], dx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca729: mov dl, byte ptr [esp + 0x64]
        R.m.w8(((R.esi + 0x475a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca72d: mov byte ptr [esi + 0x475a], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca733: mov al, byte ptr [esp + 0x24]
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca737: mov byte ptr [esi + 0x475b], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca73d: mov cl, byte ptr [esp + 0x20]
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.ebp >>> 0)); // 6ca741: mov dword ptr [esi + 0x4761], ebp
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, 0x0); // 6ca747: mov dword ptr [esi + 0x4765], 0
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, 0x0); // 6ca751: mov byte ptr [esi + 0x4769], 0
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca758: mov byte ptr [esi + 0x475c], dl
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca75e: mov byte ptr [esi + 0x475d], al
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca764: mov byte ptr [esi + 0x475e], cl
        pc = 0x6ca76a; continue;
      case 0x6ca76a:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 6ca76a: mov byte ptr [esp + 0x11], 0
        pc = 0x6ca76f; continue;
      case 0x6ca76f:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6ca76f: test ebp, ebp
        if (!R.zf) { pc = 0x6cb16c; continue; } // 6ca771: jne 0x6cb16c
        pc = 0x6ca777; continue;
      case 0x6ca777:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6ca777: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6ca77b: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 6ca77f: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 6ca783: push ecx
        R.ebx = (((R.esi + 0xf5b2) | 0)) | 0; // 6ca784: lea ebx, [esi + 0xf5b2]
        R.push((R.edx >>> 0)); // 6ca78a: push edx
        R.push((R.eax >>> 0)); // 6ca78b: push eax
        R.push((R.edi >>> 0)); // 6ca78c: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca78d: mov ecx, ebx
        R.call(0x6e9540, { n: 4, thisEcx: true, calleeClean: true }); // 6ca78f: call 0x6e9540
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca794: test al, al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca796: mov byte ptr [esp + 0x11], al
        if (R.zf) { pc = 0x6cb16c; continue; } // 6ca79a: je 0x6cb16c
        pc = 0x6ca7a0; continue;
      case 0x6ca7a0:
        R.push(0xa); // 6ca7a0: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca7a2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca7a7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca7aa: test eax, eax
        if (!R.zf) { pc = 0x6cad5d; continue; } // 6ca7ac: jne 0x6cad5d
        pc = 0x6ca7b2; continue;
      case 0x6ca7b2:
        R.eax = (R.m.u32(((R.esi + 0x4761) | 0) >>> 0)) | 0; // 6ca7b2: mov eax, dword ptr [esi + 0x4761]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ca7b8: test eax, eax
        if (!R.zf) { pc = 0x6ca811; continue; } // 6ca7ba: jne 0x6ca811
        pc = 0x6ca7bc; continue;
      case 0x6ca7bc:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ca7bc: mov cx, word ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca7c1: mov dl, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca7c5: mov al, byte ptr [esp + 0x60]
        R.m.w16(((R.esi + 0x475f) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6ca7c9: mov word ptr [esi + 0x475f], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca7d0: mov cl, byte ptr [esp + 0x64]
        R.m.w8(((R.esi + 0x475a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca7d4: mov byte ptr [esi + 0x475a], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca7da: mov dl, byte ptr [esp + 0x24]
        R.m.w8(((R.esi + 0x475b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca7de: mov byte ptr [esi + 0x475b], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca7e4: mov al, byte ptr [esp + 0x20]
        R.m.w32(((R.esi + 0x4761) | 0) >>> 0, (R.edi >>> 0)); // 6ca7e8: mov dword ptr [esi + 0x4761], edi
        R.m.w32(((R.esi + 0x4765) | 0) >>> 0, 0x0); // 6ca7ee: mov dword ptr [esi + 0x4765], 0
        R.m.w8(((R.esi + 0x4769) | 0) >>> 0, 0x0); // 6ca7f8: mov byte ptr [esi + 0x4769], 0
        R.m.w8(((R.esi + 0x475c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca7ff: mov byte ptr [esi + 0x475c], cl
        R.m.w8(((R.esi + 0x475d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca805: mov byte ptr [esi + 0x475d], dl
        R.m.w8(((R.esi + 0x475e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca80b: mov byte ptr [esi + 0x475e], al
        pc = 0x6ca811; continue;
      case 0x6ca811:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 6ca811: mov byte ptr [esp + 0x11], 0
        pc = 0x6cb16c; continue; // 6ca816: jmp 0x6cb16c
      case 0x6ca81b:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ca81b: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ca81f: mov ecx, dword ptr [esp + 0x24]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 6ca823: lea edx, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 6ca827: push edx
        R.push(0x0); // 6ca828: push 0
        R.push((R.eax >>> 0)); // 6ca82a: push eax
        R.edx = (((R.esp + 0x1d) | 0)) | 0; // 6ca82b: lea edx, [esp + 0x1d]
        R.push((R.ecx >>> 0)); // 6ca82f: push ecx
        R.push((R.edx >>> 0)); // 6ca830: push edx
        R.push((R.ebp >>> 0)); // 6ca831: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ca832: mov ecx, ebx
        R.call(0x6e9630, { n: 6, thisEcx: true, calleeClean: true }); // 6ca834: call 0x6e9630
        pc = 0x6ca839; continue;
      case 0x6ca839:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca839: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ca83d: test al, al
        if (R.zf) { pc = 0x6ca76f; continue; } // 6ca83f: je 0x6ca76f
        pc = 0x6ca845; continue;
      case 0x6ca845:
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ca845: movsx eax, byte ptr [esp + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ca84a: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6ca84b: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6ca95e; continue; } // 6ca84e: ja 0x6ca95e
        pc = 0x6ca854; continue;
      case 0x6ca854:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ca854: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6cb564_1u, 0x6cb564, 1, ((R.eax + 0x6cb564) | 0))) & 0xff) << 0)) | 0; // 6ca856: mov cl, byte ptr [eax + 0x6cb564]
        pc = [0x6ca863, 0x6ca92c, 0x6ca898, 0x6ca8cd, 0x6ca8fa, 0x6ca95e][R.ecx >>> 0]; continue; // 6ca85c: jmp dword ptr [ecx*4 + 0x6cb54c]
      case 0x6ca863:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca863: mov dl, byte ptr [edi + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca866: mov al, byte ptr [ebp + 0x2e]
        R.push(0x0); // 6ca869: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca86b: mov ecx, edi
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca86d: mov byte ptr [esp + 0x5c], dl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca871: mov byte ptr [esp + 0x58], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca875: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca87a: mov ecx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6ca87e: push eax
        R.push((R.ecx >>> 0)); // 6ca87f: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca880: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca882: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca887: mov edx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6ca88b: push eax
        R.push((R.edx >>> 0)); // 6ca88c: push edx
        R.push((R.esi >>> 0)); // 6ca88d: push esi
        R.push(0x1ff1); // 6ca88e: push 0x1ff1
        pc = 0x6ca98e; continue; // 6ca893: jmp 0x6ca98e
      case 0x6ca898:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca898: mov cl, byte ptr [ebp + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca89b: mov al, byte ptr [edi + 0x2e]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca89e: mov byte ptr [esp + 0x54], cl
        R.push(0x0); // 6ca8a2: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca8a4: mov ecx, edi
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca8a6: mov byte ptr [esp + 0x5c], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca8aa: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca8af: mov edx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6ca8b3: push eax
        R.push((R.edx >>> 0)); // 6ca8b4: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca8b5: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca8b7: call 0x714d30
        R.push((R.eax >>> 0)); // 6ca8bc: push eax
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6ca8bd: mov eax, dword ptr [esp + 0x64]
        R.push((R.eax >>> 0)); // 6ca8c1: push eax
        R.push((R.esi >>> 0)); // 6ca8c2: push esi
        R.push(0x1ff0); // 6ca8c3: push 0x1ff0
        pc = 0x6ca98e; continue; // 6ca8c8: jmp 0x6ca98e
      case 0x6ca8cd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca8cd: mov cl, byte ptr [ebp + 0x2e]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca8d0: mov byte ptr [esp + 0x54], cl
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca8d4: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca8d6: call 0x714d30
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca8db: mov byte ptr [esp + 0x58], al
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6ca8df: mov eax, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6ca8e3: mov edx, dword ptr [esp + 0x58]
        R.push(0x0); // 6ca8e7: push 0
        R.push(0xffffffff); // 6ca8e9: push -1
        R.push(0xffffffff); // 6ca8eb: push -1
        R.push((R.edx >>> 0)); // 6ca8ed: push edx
        R.push((R.eax >>> 0)); // 6ca8ee: push eax
        R.push((R.esi >>> 0)); // 6ca8ef: push esi
        R.push(0x1fe8); // 6ca8f0: push 0x1fe8
        pc = 0x6ca98e; continue; // 6ca8f5: jmp 0x6ca98e
      case 0x6ca8fa:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca8fa: mov cl, byte ptr [edi + 0x2e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca8fd: mov dl, byte ptr [ebp + 0x2e]
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca900: mov byte ptr [esp + 0x58], cl
        R.push(0x0); // 6ca904: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca906: mov ecx, edi
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca908: mov byte ptr [esp + 0x58], dl
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca90c: call 0x714d30
        R.push((R.eax >>> 0)); // 6ca911: push eax
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca912: mov eax, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6ca916: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca917: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca919: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca91e: mov ecx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6ca922: push eax
        R.push((R.ecx >>> 0)); // 6ca923: push ecx
        R.push((R.esi >>> 0)); // 6ca924: push esi
        R.push(0x1ff3); // 6ca925: push 0x1ff3
        pc = 0x6ca98e; continue; // 6ca92a: jmp 0x6ca98e
      case 0x6ca92c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca92c: mov dl, byte ptr [edi + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca92f: mov al, byte ptr [ebp + 0x2e]
        R.push(0x0); // 6ca932: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca934: mov ecx, edi
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ca936: mov byte ptr [esp + 0x5c], dl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca93a: mov byte ptr [esp + 0x58], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca93e: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca943: mov ecx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6ca947: push eax
        R.push((R.ecx >>> 0)); // 6ca948: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca949: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca94b: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6ca950: mov edx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6ca954: push eax
        R.push((R.edx >>> 0)); // 6ca955: push edx
        R.push((R.esi >>> 0)); // 6ca956: push esi
        R.push(0x1ff4); // 6ca957: push 0x1ff4
        pc = 0x6ca98e; continue; // 6ca95c: jmp 0x6ca98e
      case 0x6ca95e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca95e: mov cl, byte ptr [ebp + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ca961: mov al, byte ptr [edi + 0x2e]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ca964: mov byte ptr [esp + 0x54], cl
        R.push(0x0); // 6ca968: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6ca96a: mov ecx, edi
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ca96c: mov byte ptr [esp + 0x5c], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca970: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6ca975: mov edx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6ca979: push eax
        R.push((R.edx >>> 0)); // 6ca97a: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ca97b: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6ca97d: call 0x714d30
        R.push((R.eax >>> 0)); // 6ca982: push eax
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6ca983: mov eax, dword ptr [esp + 0x64]
        R.push((R.eax >>> 0)); // 6ca987: push eax
        R.push((R.esi >>> 0)); // 6ca988: push esi
        R.push(0x1fe9); // 6ca989: push 0x1fe9
        pc = 0x6ca98e; continue;
      case 0x6ca98e:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6ca98e: mov ecx, dword ptr [esi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ca994: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ca999: movsx eax, byte ptr [esp + 0x11]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6ca99e: add eax, -2
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 6ca9a1: or ebx, 0xffffffff
        R.sub((R.eax >>> 0), 0x4, 32); // 6ca9a4: cmp eax, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6ca9a7: mov dword ptr [esp + 0x1c], ebx
        if (!R.cBE) { pc = 0x6ca9d7; continue; } // 6ca9ab: ja 0x6ca9d7
        pc = 0x6ca9ad; continue;
      case 0x6ca9ad:
        pc = [0x6ca9c9, 0x6ca9c2, 0x6ca9d0, 0x6ca9bb, 0x6ca9b4][R.eax >>> 0]; continue; // 6ca9ad: jmp dword ptr [eax*4 + 0x6cb594]
      case 0x6ca9b4:
        R.ebx = (0x1ff5) | 0; // 6ca9b4: mov ebx, 0x1ff5
        pc = 0x6ca9f2; continue; // 6ca9b9: jmp 0x6ca9f2
      case 0x6ca9bb:
        R.ebx = (0x1ff6) | 0; // 6ca9bb: mov ebx, 0x1ff6
        pc = 0x6ca9f2; continue; // 6ca9c0: jmp 0x6ca9f2
      case 0x6ca9c2:
        R.ebx = (0x1ff7) | 0; // 6ca9c2: mov ebx, 0x1ff7
        pc = 0x6ca9f2; continue; // 6ca9c7: jmp 0x6ca9f2
      case 0x6ca9c9:
        R.ebx = (0x1ff9) | 0; // 6ca9c9: mov ebx, 0x1ff9
        pc = 0x6ca9f2; continue; // 6ca9ce: jmp 0x6ca9f2
      case 0x6ca9d0:
        R.ebx = (0x1ff8) | 0; // 6ca9d0: mov ebx, 0x1ff8
        pc = 0x6ca9f2; continue; // 6ca9d5: jmp 0x6ca9f2
      case 0x6ca9d7:
        R.push(0x7); // 6ca9d7: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ca9d9: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ca9de: movsx ecx, byte ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6ca9e3: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ca9e6: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ca9e9: cmp ecx, eax
        if (R.cLE) { pc = 0x6ca9f6; continue; } // 6ca9eb: jle 0x6ca9f6
        pc = 0x6ca9ed; continue;
      case 0x6ca9ed:
        R.ebx = (0x210a) | 0; // 6ca9ed: mov ebx, 0x210a
        pc = 0x6ca9f2; continue;
      case 0x6ca9f2:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6ca9f2: mov dword ptr [esp + 0x1c], ebx
        pc = 0x6ca9f6; continue;
      case 0x6ca9f6:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x7, 8); // 6ca9f6: cmp byte ptr [esp + 0x11], 7
        if (!R.zf) { pc = 0x6caa11; continue; } // 6ca9fb: jne 0x6caa11
        pc = 0x6ca9fd; continue;
      case 0x6ca9fd:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1f79); // 6ca9fd: mov dword ptr [esp + 0x28], 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x7); // 6caa05: mov byte ptr [esi + 0x8eb2], 7
        pc = 0x6caacb; continue; // 6caa0c: jmp 0x6caacb
      case 0x6caa11:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6caa11: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6caa13: call 0x714d30
        R.push((R.eax >>> 0)); // 6caa18: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6caa19: mov ecx, ebp
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6caa1b: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6caa20: test al, al
        if (R.zf) { pc = 0x6caabc; continue; } // 6caa22: je 0x6caabc
        pc = 0x6caa28; continue;
      case 0x6caa28:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6caa28: cmp bx, -1
        if (!R.zf) { pc = 0x6caa9f; continue; } // 6caa2c: jne 0x6caa9f
        pc = 0x6caa2e; continue;
      case 0x6caa2e:
        R.push(0x4); // 6caa2e: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6caa30: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6caa35: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6caa38: sub eax, 0
        if (R.zf) { pc = 0x6caa6b; continue; } // 6caa3b: je 0x6caa6b
        pc = 0x6caa3d; continue;
      case 0x6caa3d:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6caa3d: dec eax
        if (!R.zf) { pc = 0x6caa9f; continue; } // 6caa3e: jne 0x6caa9f
        pc = 0x6caa40; continue;
      case 0x6caa40:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6caa40: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6caa46: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6caa48: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6caa4d: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6caa4f: sete dl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6caa52: mov byte ptr [esp + 0x58], dl
        R.push(0x0); // 6caa56: push 0
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6caa58: mov eax, dword ptr [esp + 0x5c]
        R.push(0xffffffff); // 6caa5c: push -1
        R.push(0xffffffff); // 6caa5e: push -1
        R.push((R.eax >>> 0)); // 6caa60: push eax
        R.push(0xffffffff); // 6caa61: push -1
        R.push((R.esi >>> 0)); // 6caa63: push esi
        R.push(0x20ec); // 6caa64: push 0x20ec
        pc = 0x6caa94; continue; // 6caa69: jmp 0x6caa94
      case 0x6caa6b:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6caa6b: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6caa71: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6caa73: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6caa78: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6caa7a: sete cl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6caa7d: mov byte ptr [esp + 0x58], cl
        R.push(0x0); // 6caa81: push 0
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6caa83: mov edx, dword ptr [esp + 0x5c]
        R.push(0xffffffff); // 6caa87: push -1
        R.push(0xffffffff); // 6caa89: push -1
        R.push((R.edx >>> 0)); // 6caa8b: push edx
        R.push(0xffffffff); // 6caa8c: push -1
        R.push((R.esi >>> 0)); // 6caa8e: push esi
        R.push(0x20e9); // 6caa8f: push 0x20e9
        pc = 0x6caa94; continue;
      case 0x6caa94:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6caa94: mov ecx, ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6caa96: call 0x6d6f70
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6caa9b: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x6caa9f; continue;
      case 0x6caa9f:
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x5); // 6caa9f: mov byte ptr [esi + 0x8eb2], 5
        R.m.w32(((R.esi + 0x478a) | 0) >>> 0, (R.edi >>> 0)); // 6caaa6: mov dword ptr [esi + 0x478a], edi
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6caaac: add word ptr [ebp + 0x35], 0xfe0c
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1f7a); // 6caab2: mov dword ptr [esp + 0x28], 0x1f7a
        pc = 0x6caacb; continue; // 6caaba: jmp 0x6caacb
      case 0x6caabc:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1f79); // 6caabc: mov dword ptr [esp + 0x28], 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x6); // 6caac4: mov byte ptr [esi + 0x8eb2], 6
        pc = 0x6caacb; continue;
      case 0x6caacb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6caacb: mov cl, byte ptr [esp + 0x64]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6caacf: mov al, byte ptr [esp + 0x60]
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6caad3: mov byte ptr [esi + 0x8ea8], cl
        R.ecx = ((R.ebp >>> 0)) | 0; // 6caad9: mov ecx, ebp
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6caadb: mov byte ptr [esi + 0x8ea7], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6caae1: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6caae6: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6caae8: sete dl
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x1f7a, 16); // 6caaeb: cmp word ptr [esp + 0x28], 0x1f7a
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6caaf2: mov byte ptr [esi + 0x8eae], dl
        R.m.w32(((R.esi + 0xf582) | 0) >>> 0, 0x0); // 6caaf8: mov dword ptr [esi + 0xf582], 0
        if (!R.zf) { pc = 0x6cab34; continue; } // 6cab02: jne 0x6cab34
        pc = 0x6cab04; continue;
      case 0x6cab04:
        R.edi = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cab04: mov edi, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cab0a: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cab0c: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cab11: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cab13: sete al
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cab16: mov byte ptr [esp + 0x60], al
        R.push(0x0); // 6cab1a: push 0
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6cab1c: mov ecx, dword ptr [esp + 0x64]
        R.push(0xffffffff); // 6cab20: push -1
        R.push(0xffffffff); // 6cab22: push -1
        R.push((R.ecx >>> 0)); // 6cab24: push ecx
        R.push(0xffffffff); // 6cab25: push -1
        R.push((R.esi >>> 0)); // 6cab27: push esi
        R.push(0x1f7a); // 6cab28: push 0x1f7a
        R.ecx = ((R.edi >>> 0)) | 0; // 6cab2d: mov ecx, edi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cab2f: call 0x6d6f70
        pc = 0x6cab34; continue;
      case 0x6cab34:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6cab34: cmp bx, -1
        if (R.cLE) { pc = 0x6cabda; continue; } // 6cab38: jle 0x6cabda
        pc = 0x6cab3e; continue;
      case 0x6cab3e:
        R.push(0x4); // 6cab3e: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cab40: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cab45: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cab48: test eax, eax
        if (!R.zf) { pc = 0x6caba1; continue; } // 6cab4a: jne 0x6caba1
        pc = 0x6cab4c; continue;
      case 0x6cab4c:
        R.edx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cab4c: movsx edx, byte ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 6cab51: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cab52: call 0x90cfc0
        R.push(0x14); // 6cab57: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 6cab59: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cab5b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6cab60: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6cab63: cmp edi, eax
        if (R.cLE) { pc = 0x6cab82; continue; } // 6cab65: jle 0x6cab82
        pc = 0x6cab67; continue;
      case 0x6cab67:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cab67: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6cab6d: push 0
        R.push(0xffffffff); // 6cab6f: push -1
        R.push(0xffffffff); // 6cab71: push -1
        R.push(0x0); // 6cab73: push 0
        R.push(0x0); // 6cab75: push 0
        R.push((R.esi >>> 0)); // 6cab77: push esi
        R.push(0x20f5); // 6cab78: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cab7d: call 0x6d6f70
        pc = 0x6cab82; continue;
      case 0x6cab82:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cab82: mov al, byte ptr [ebp + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cab85: mov cl, byte ptr [ebp + 0x2e]
        R.push(0x0); // 6cab88: push 0
        R.push(0xffffffff); // 6cab8a: push -1
        R.push(0xffffffff); // 6cab8c: push -1
        R.push((R.eax >>> 0)); // 6cab8e: push eax
        R.push((R.ecx >>> 0)); // 6cab8f: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cab90: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6cab96: push esi
        R.push(0x2109); // 6cab97: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cab9c: call 0x6d6f70
        pc = 0x6caba1; continue;
      case 0x6caba1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6caba1: mov dl, byte ptr [ebp + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6caba4: mov al, byte ptr [ebp + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6caba7: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6cabad: push 0
        R.push(0xffffffff); // 6cabaf: push -1
        R.push(0xffffffff); // 6cabb1: push -1
        R.push((R.edx >>> 0)); // 6cabb3: push edx
        R.push((R.eax >>> 0)); // 6cabb4: push eax
        R.push((R.esi >>> 0)); // 6cabb5: push esi
        R.push((R.ebx >>> 0)); // 6cabb6: push ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cabb7: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cabbc: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6cabc0: cmp al, 6
        if (R.zf) { pc = 0x6cabd0; continue; } // 6cabc2: je 0x6cabd0
        pc = 0x6cabc4; continue;
      case 0x6cabc4:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6cabc4: cmp al, 3
        if (R.zf) { pc = 0x6cabd0; continue; } // 6cabc6: je 0x6cabd0
        pc = 0x6cabc8; continue;
      case 0x6cabc8:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6cabc8: cmp al, 4
        if (R.zf) { pc = 0x6cabd0; continue; } // 6cabca: je 0x6cabd0
        pc = 0x6cabcc; continue;
      case 0x6cabcc:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6cabcc: cmp al, 5
        if (!R.zf) { pc = 0x6cabda; continue; } // 6cabce: jne 0x6cabda
        pc = 0x6cabd0; continue;
      case 0x6cabd0:
        R.push(0x0); // 6cabd0: push 0
        R.push((R.ebp >>> 0)); // 6cabd2: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6cabd3: mov ecx, esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6cabd5: call 0x6cda20
        pc = 0x6cabda; continue;
      case 0x6cabda:
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x1f7a, 16); // 6cabda: cmp word ptr [esp + 0x28], 0x1f7a
        if (R.zf) { pc = 0x6cac13; continue; } // 6cabe1: je 0x6cac13
        pc = 0x6cabe3; continue;
      case 0x6cabe3:
        R.edi = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cabe3: mov edi, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cabe9: mov ecx, ebp
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cabeb: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cabf0: test al, al
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6cabf2: mov eax, dword ptr [esp + 0x28]
        R.push(0x0); // 6cabf6: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cabf8: sete cl
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cabfb: mov byte ptr [esp + 0x64], cl
        R.push(0xffffffff); // 6cabff: push -1
        R.edx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6cac01: mov edx, dword ptr [esp + 0x68]
        R.push(0xffffffff); // 6cac05: push -1
        R.push((R.edx >>> 0)); // 6cac07: push edx
        R.push(0xffffffff); // 6cac08: push -1
        R.push((R.esi >>> 0)); // 6cac0a: push esi
        R.push((R.eax >>> 0)); // 6cac0b: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6cac0c: mov ecx, edi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cac0e: call 0x6d6f70
        pc = 0x6cac13; continue;
      case 0x6cac13:
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cac13: movsx eax, byte ptr [esp + 0x30]
        R.eax = (R.add((R.eax >>> 0), 0xffffffdb, 32)) | 0; // 6cac18: add eax, -0x25
        R.sub((R.eax >>> 0), 0x3c, 32); // 6cac1b: cmp eax, 0x3c
        if (!R.cBE) { pc = 0x6cac2f; continue; } // 6cac1e: ja 0x6cac2f
        pc = 0x6cac20; continue;
      case 0x6cac20:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cac20: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6cb5b0_1u, 0x6cb5b0, 1, ((R.eax + 0x6cb5b0) | 0))) & 0xff) << 0)) | 0; // 6cac22: mov cl, byte ptr [eax + 0x6cb5b0]
        pc = [0x6cb452, 0x6cac2f][R.ecx >>> 0]; continue; // 6cac28: jmp dword ptr [ecx*4 + 0x6cb5a8]
      case 0x6cac2f:
        R.push(0x9); // 6cac2f: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cac31: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cac36: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cac39: test eax, eax
        if (!R.zf) { pc = 0x6cacd2; continue; } // 6cac3b: jne 0x6cacd2
        pc = 0x6cac41; continue;
      case 0x6cac41:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cac41: mov dl, byte ptr [ebp + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cac44: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.eax >>> 0)); // 6cac4a: push eax
        R.push(0xffffffff); // 6cac4b: push -1
        R.push(0xffffffff); // 6cac4d: push -1
        R.push((R.edx >>> 0)); // 6cac4f: push edx
        R.push(0xffffffff); // 6cac50: push -1
        R.push((R.esi >>> 0)); // 6cac52: push esi
        R.push(0x20df); // 6cac53: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cac58: call 0x6d6f70
        R.push(0x3); // 6cac5d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cac5f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cac64: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cac67: test eax, eax
        if (!R.zf) { pc = 0x6cac87; continue; } // 6cac69: jne 0x6cac87
        pc = 0x6cac6b; continue;
      case 0x6cac6b:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cac6b: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.eax >>> 0)); // 6cac71: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cac72: mov al, byte ptr [ebp + 0x27]
        R.push(0xffffffff); // 6cac75: push -1
        R.push(0xffffffff); // 6cac77: push -1
        R.push((R.eax >>> 0)); // 6cac79: push eax
        R.push(0xffffffff); // 6cac7a: push -1
        R.push((R.esi >>> 0)); // 6cac7c: push esi
        R.push(0x20e0); // 6cac7d: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cac82: call 0x6d6f70
        pc = 0x6cac87; continue;
      case 0x6cac87:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cac87: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6cac8b: cmp al, 6
        if (R.zf) { pc = 0x6caca4; continue; } // 6cac8d: je 0x6caca4
        pc = 0x6cac8f; continue;
      case 0x6cac8f:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6cac8f: cmp al, 3
        if (R.zf) { pc = 0x6caca4; continue; } // 6cac91: je 0x6caca4
        pc = 0x6cac93; continue;
      case 0x6cac93:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6cac93: cmp al, 4
        if (R.zf) { pc = 0x6caca4; continue; } // 6cac95: je 0x6caca4
        pc = 0x6cac97; continue;
      case 0x6cac97:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6cac97: cmp al, 5
        if (R.zf) { pc = 0x6caca4; continue; } // 6cac99: je 0x6caca4
        pc = 0x6cac9b; continue;
      case 0x6cac9b:
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x1f7a, 16); // 6cac9b: cmp word ptr [esp + 0x28], 0x1f7a
        if (!R.zf) { pc = 0x6cacd2; continue; } // 6caca2: jne 0x6cacd2
        pc = 0x6caca4; continue;
      case 0x6caca4:
        R.push(0x7); // 6caca4: push 7
        R.m.w8(((R.ebp + 0x16) | 0) >>> 0, 0x1); // 6caca6: mov byte ptr [ebp + 0x16], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cacaa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cacaf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cacb2: test eax, eax
        if (!R.zf) { pc = 0x6cacd2; continue; } // 6cacb4: jne 0x6cacd2
        pc = 0x6cacb6; continue;
      case 0x6cacb6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cacb6: mov cl, byte ptr [ebp + 0x27]
        R.push((R.eax >>> 0)); // 6cacb9: push eax
        R.push(0xffffffff); // 6cacba: push -1
        R.push(0xffffffff); // 6cacbc: push -1
        R.push((R.ecx >>> 0)); // 6cacbe: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cacbf: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0xffffffff); // 6cacc5: push -1
        R.push((R.esi >>> 0)); // 6cacc7: push esi
        R.push(0x20d9); // 6cacc8: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6caccd: call 0x6d6f70
        pc = 0x6cacd2; continue;
      case 0x6cacd2:
        R.ecx = (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cacd2: movsx ecx, byte ptr [ebp + 0x27]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6cacd6: mov edx, dword ptr [esp + 0x2c]
        R.edi = (0x14) | 0; // 6cacda: mov edi, 0x14
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6cacdf: lea eax, [ecx*8]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edx >>> 0)); // 6cace6: mov dword ptr [esp + 0x60], edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cacea: sub eax, ecx
        R.ebx = ((R.edx >>> 0)) | 0; // 6cacec: mov ebx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6cacee: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cacf1: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cacf3: lea eax, [eax + eax*4]
        R.esi = (((R.esi + R.eax * 8 + 0x4796) | 0)) | 0; // 6cacf6: lea esi, [esi + eax*8 + 0x4796]
        pc = 0x6cacfd; continue;
      case 0x6cacfd:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6cacfd: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cad00: test eax, eax
        if (R.zf) { pc = 0x6cad3f; continue; } // 6cad02: je 0x6cad3f
        pc = 0x6cad04; continue;
      case 0x6cad04:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 6cad04: cmp esi, ebp
        if (R.zf) { pc = 0x6cad37; continue; } // 6cad06: je 0x6cad37
        pc = 0x6cad08; continue;
      case 0x6cad08:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cad08: mov al, byte ptr [esi + 0x19]
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 6cad0b: fld dword ptr [esp + 0x60]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cad0f: test al, al
        if (!R.cL) { pc = 0x6cad25; continue; } // 6cad11: jge 0x6cad25
        pc = 0x6cad13; continue;
      case 0x6cad13:
        R.st[0] = R.st[0] * 0.16666666666666666; // 6cad13: fmul qword ptr [0x96a7a8]
        R.push((R.ecx >>> 0)); // 6cad19: push ecx
        R.st[0] = R.st[0] + 0.83; // 6cad1a: fadd qword ptr [0x96d0e8]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6cad20: fstp dword ptr [esp]
        pc = 0x6cad38; continue; // 6cad23: jmp 0x6cad38
      case 0x6cad25:
        R.st[0] = R.st[0] + 1.0; // 6cad25: fadd qword ptr [0x967890]
        R.push((R.ecx >>> 0)); // 6cad2b: push ecx
        R.st[0] = R.st[0] * 0.5; // 6cad2c: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6cad32: fstp dword ptr [esp]
        pc = 0x6cad38; continue; // 6cad35: jmp 0x6cad38
      case 0x6cad37:
        R.push((R.ebx >>> 0)); // 6cad37: push ebx
        pc = 0x6cad38; continue;
      case 0x6cad38:
        R.ecx = ((R.esi >>> 0)) | 0; // 6cad38: mov ecx, esi
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6cad3a: call 0x716450
        pc = 0x6cad3f; continue;
      case 0x6cad3f:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6cad3f: add esi, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6cad45: dec edi
        if (!R.zf) { pc = 0x6cacfd; continue; } // 6cad46: jne 0x6cacfd
        pc = 0x6cad48; continue;
      case 0x6cad48:
        R.push(0x0); // 6cad48: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cad4a: mov ecx, ebp
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6cad4c: call 0x716e10
        R.edi = (R.pop()) | 0; // 6cad51: pop edi
        R.esi = (R.pop()) | 0; // 6cad52: pop esi
        R.ebp = (R.pop()) | 0; // 6cad53: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cad54: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6cad56: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 6cad57: add esp, 0x4c
        return R.ret(2); // 6cad5a: ret 8
      case 0x6cad5d:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cad5d: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cad61: mov eax, dword ptr [esp + 0x24]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6cad65: lea ecx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 6cad69: push ecx
        R.push(0x0); // 6cad6a: push 0
        R.push((R.edx >>> 0)); // 6cad6c: push edx
        R.ecx = (((R.esp + 0x1d) | 0)) | 0; // 6cad6d: lea ecx, [esp + 0x1d]
        R.push((R.eax >>> 0)); // 6cad71: push eax
        R.push((R.ecx >>> 0)); // 6cad72: push ecx
        R.push((R.edi >>> 0)); // 6cad73: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6cad74: mov ecx, ebx
        R.call(0x6e9630, { n: 6, thisEcx: true, calleeClean: true }); // 6cad76: call 0x6e9630
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cad7b: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cad7f: test al, al
        if (R.zf) { pc = 0x6cb16c; continue; } // 6cad81: je 0x6cb16c
        pc = 0x6cad87; continue;
      case 0x6cad87:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cad87: mov dl, byte ptr [edi + 0x2e]
        R.ecx = ((R.edi >>> 0)) | 0; // 6cad8a: mov ecx, edi
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cad8c: mov byte ptr [esp + 0x54], dl
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cad90: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6cad95: mov ecx, dword ptr [esp + 0x54]
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cad99: mov byte ptr [esp + 0x58], al
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6cad9d: mov eax, dword ptr [esp + 0x58]
        R.push(0x0); // 6cada1: push 0
        R.push(0xffffffff); // 6cada3: push -1
        R.push(0xffffffff); // 6cada5: push -1
        R.push((R.eax >>> 0)); // 6cada7: push eax
        R.push((R.ecx >>> 0)); // 6cada8: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cada9: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6cadaf: push esi
        R.push(0x1fe8); // 6cadb0: push 0x1fe8
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cadb5: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cadba: movsx eax, byte ptr [esp + 0x11]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6cadbf: add eax, -2
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 6cadc2: or ebx, 0xffffffff
        R.sub((R.eax >>> 0), 0x4, 32); // 6cadc5: cmp eax, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6cadc8: mov dword ptr [esp + 0x1c], ebx
        if (!R.cBE) { pc = 0x6cadf1; continue; } // 6cadcc: ja 0x6cadf1
        pc = 0x6cadce; continue;
      case 0x6cadce:
        pc = [0x6cade3, 0x6caddc, 0x6cadea, 0x6cadf1, 0x6cadd5][R.eax >>> 0]; continue; // 6cadce: jmp dword ptr [eax*4 + 0x6cb5f0]
      case 0x6cadd5:
        R.ebx = (0x1ff5) | 0; // 6cadd5: mov ebx, 0x1ff5
        pc = 0x6cae0c; continue; // 6cadda: jmp 0x6cae0c
      case 0x6caddc:
        R.ebx = (0x1ff7) | 0; // 6caddc: mov ebx, 0x1ff7
        pc = 0x6cae0c; continue; // 6cade1: jmp 0x6cae0c
      case 0x6cade3:
        R.ebx = (0x1ff9) | 0; // 6cade3: mov ebx, 0x1ff9
        pc = 0x6cae0c; continue; // 6cade8: jmp 0x6cae0c
      case 0x6cadea:
        R.ebx = (0x1ff8) | 0; // 6cadea: mov ebx, 0x1ff8
        pc = 0x6cae0c; continue; // 6cadef: jmp 0x6cae0c
      case 0x6cadf1:
        R.push(0x7); // 6cadf1: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cadf3: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cadf8: movsx edx, byte ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6cadfd: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cae00: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6cae03: cmp edx, eax
        if (R.cLE) { pc = 0x6cae10; continue; } // 6cae05: jle 0x6cae10
        pc = 0x6cae07; continue;
      case 0x6cae07:
        R.ebx = (0x210a) | 0; // 6cae07: mov ebx, 0x210a
        pc = 0x6cae0c; continue;
      case 0x6cae0c:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6cae0c: mov dword ptr [esp + 0x1c], ebx
        pc = 0x6cae10; continue;
      case 0x6cae10:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x7, 8); // 6cae10: cmp byte ptr [esp + 0x11], 7
        if (!R.zf) { pc = 0x6cae28; continue; } // 6cae15: jne 0x6cae28
        pc = 0x6cae17; continue;
      case 0x6cae17:
        R.ebp = (0x1f79) | 0; // 6cae17: mov ebp, 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x7); // 6cae1c: mov byte ptr [esi + 0x8eb2], 7
        pc = 0x6caedc; continue; // 6cae23: jmp 0x6caedc
      case 0x6cae28:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cae28: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cae2a: call 0x714d30
        R.push((R.eax >>> 0)); // 6cae2f: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6cae30: mov ecx, edi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6cae32: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cae37: test al, al
        if (R.zf) { pc = 0x6caed0; continue; } // 6cae39: je 0x6caed0
        pc = 0x6cae3f; continue;
      case 0x6cae3f:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6cae3f: cmp bx, -1
        if (!R.zf) { pc = 0x6caeb2; continue; } // 6cae43: jne 0x6caeb2
        pc = 0x6cae45; continue;
      case 0x6cae45:
        R.push(0x4); // 6cae45: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cae47: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cae4c: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6cae4f: sub eax, 0
        if (R.zf) { pc = 0x6cae82; continue; } // 6cae52: je 0x6cae82
        pc = 0x6cae54; continue;
      case 0x6cae54:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cae54: dec eax
        if (!R.zf) { pc = 0x6caeb2; continue; } // 6cae55: jne 0x6caeb2
        pc = 0x6cae57; continue;
      case 0x6cae57:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cae57: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.edi >>> 0)) | 0; // 6cae5d: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cae5f: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cae64: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cae66: sete al
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cae69: mov byte ptr [esp + 0x58], al
        R.push(0x0); // 6cae6d: push 0
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6cae6f: mov ecx, dword ptr [esp + 0x5c]
        R.push(0xffffffff); // 6cae73: push -1
        R.push(0xffffffff); // 6cae75: push -1
        R.push((R.ecx >>> 0)); // 6cae77: push ecx
        R.push(0xffffffff); // 6cae78: push -1
        R.push((R.esi >>> 0)); // 6cae7a: push esi
        R.push(0x20ec); // 6cae7b: push 0x20ec
        pc = 0x6caeab; continue; // 6cae80: jmp 0x6caeab
      case 0x6cae82:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cae82: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.edi >>> 0)) | 0; // 6cae88: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cae8a: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cae8f: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cae91: sete dl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cae94: mov byte ptr [esp + 0x58], dl
        R.push(0x0); // 6cae98: push 0
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6cae9a: mov eax, dword ptr [esp + 0x5c]
        R.push(0xffffffff); // 6cae9e: push -1
        R.push(0xffffffff); // 6caea0: push -1
        R.push((R.eax >>> 0)); // 6caea2: push eax
        R.push(0xffffffff); // 6caea3: push -1
        R.push((R.esi >>> 0)); // 6caea5: push esi
        R.push(0x20e9); // 6caea6: push 0x20e9
        pc = 0x6caeab; continue;
      case 0x6caeab:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6caeab: mov ecx, ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6caead: call 0x6d6f70
        pc = 0x6caeb2; continue;
      case 0x6caeb2:
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x5); // 6caeb2: mov byte ptr [esi + 0x8eb2], 5
        R.m.w32(((R.esi + 0x478a) | 0) >>> 0, 0x0); // 6caeb9: mov dword ptr [esi + 0x478a], 0
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6caec3: add word ptr [edi + 0x35], 0xfe0c
        R.ebp = (0x1f7a) | 0; // 6caec9: mov ebp, 0x1f7a
        pc = 0x6caedc; continue; // 6caece: jmp 0x6caedc
      case 0x6caed0:
        R.ebp = (0x1f79) | 0; // 6caed0: mov ebp, 0x1f79
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x6); // 6caed5: mov byte ptr [esi + 0x8eb2], 6
        pc = 0x6caedc; continue;
      case 0x6caedc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6caedc: mov cl, byte ptr [esp + 0x60]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6caee0: mov dl, byte ptr [esp + 0x64]
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6caee4: mov byte ptr [esi + 0x8ea7], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 6caeea: mov ecx, edi
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6caeec: mov byte ptr [esi + 0x8ea8], dl
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6caef2: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6caef7: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6caef9: sete al
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6caefc: cmp bp, 0x1f7a
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6caf01: mov byte ptr [esi + 0x8eae], al
        R.m.w32(((R.esi + 0xf582) | 0) >>> 0, 0x0); // 6caf07: mov dword ptr [esi + 0xf582], 0
        if (!R.zf) { pc = 0x6caf43; continue; } // 6caf11: jne 0x6caf43
        pc = 0x6caf13; continue;
      case 0x6caf13:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6caf13: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.edi >>> 0)) | 0; // 6caf19: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6caf1b: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6caf20: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6caf22: sete cl
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6caf25: mov byte ptr [esp + 0x60], cl
        R.push(0x0); // 6caf29: push 0
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6caf2b: mov edx, dword ptr [esp + 0x64]
        R.push(0xffffffff); // 6caf2f: push -1
        R.push(0xffffffff); // 6caf31: push -1
        R.push((R.edx >>> 0)); // 6caf33: push edx
        R.push(0xffffffff); // 6caf34: push -1
        R.push((R.esi >>> 0)); // 6caf36: push esi
        R.push(0x1f7a); // 6caf37: push 0x1f7a
        R.ecx = ((R.ebx >>> 0)) | 0; // 6caf3c: mov ecx, ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6caf3e: call 0x6d6f70
        pc = 0x6caf43; continue;
      case 0x6caf43:
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 0xffff, 16); // 6caf43: cmp word ptr [esp + 0x1c], -1
        if (R.cLE) { pc = 0x6cafef; continue; } // 6caf49: jle 0x6cafef
        pc = 0x6caf4f; continue;
      case 0x6caf4f:
        R.push(0x4); // 6caf4f: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6caf51: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6caf56: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6caf59: test eax, eax
        if (!R.zf) { pc = 0x6cafb2; continue; } // 6caf5b: jne 0x6cafb2
        pc = 0x6caf5d; continue;
      case 0x6caf5d:
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6caf5d: movsx eax, byte ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 6caf62: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6caf63: call 0x90cfc0
        R.push(0x14); // 6caf68: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6caf6a: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6caf6c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6caf71: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6caf74: cmp ebx, eax
        if (R.cLE) { pc = 0x6caf93; continue; } // 6caf76: jle 0x6caf93
        pc = 0x6caf78; continue;
      case 0x6caf78:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6caf78: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6caf7e: push 0
        R.push(0xffffffff); // 6caf80: push -1
        R.push(0xffffffff); // 6caf82: push -1
        R.push(0x0); // 6caf84: push 0
        R.push(0x0); // 6caf86: push 0
        R.push((R.esi >>> 0)); // 6caf88: push esi
        R.push(0x20f5); // 6caf89: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6caf8e: call 0x6d6f70
        pc = 0x6caf93; continue;
      case 0x6caf93:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6caf93: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6caf96: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 6caf99: push 0
        R.push(0xffffffff); // 6caf9b: push -1
        R.push(0xffffffff); // 6caf9d: push -1
        R.push((R.ecx >>> 0)); // 6caf9f: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cafa0: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6cafa6: push edx
        R.push((R.esi >>> 0)); // 6cafa7: push esi
        R.push(0x2109); // 6cafa8: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cafad: call 0x6d6f70
        pc = 0x6cafb2; continue;
      case 0x6cafb2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cafb2: mov al, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cafb5: mov cl, byte ptr [edi + 0x2e]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6cafb8: mov edx, dword ptr [esp + 0x1c]
        R.push(0x0); // 6cafbc: push 0
        R.push(0xffffffff); // 6cafbe: push -1
        R.push(0xffffffff); // 6cafc0: push -1
        R.push((R.eax >>> 0)); // 6cafc2: push eax
        R.push((R.ecx >>> 0)); // 6cafc3: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cafc4: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6cafca: push esi
        R.push((R.edx >>> 0)); // 6cafcb: push edx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cafcc: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cafd1: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6cafd5: cmp al, 6
        if (R.zf) { pc = 0x6cafe5; continue; } // 6cafd7: je 0x6cafe5
        pc = 0x6cafd9; continue;
      case 0x6cafd9:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6cafd9: cmp al, 3
        if (R.zf) { pc = 0x6cafe5; continue; } // 6cafdb: je 0x6cafe5
        pc = 0x6cafdd; continue;
      case 0x6cafdd:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6cafdd: cmp al, 4
        if (R.zf) { pc = 0x6cafe5; continue; } // 6cafdf: je 0x6cafe5
        pc = 0x6cafe1; continue;
      case 0x6cafe1:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6cafe1: cmp al, 5
        if (!R.zf) { pc = 0x6cafef; continue; } // 6cafe3: jne 0x6cafef
        pc = 0x6cafe5; continue;
      case 0x6cafe5:
        R.push(0x0); // 6cafe5: push 0
        R.push((R.edi >>> 0)); // 6cafe7: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6cafe8: mov ecx, esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6cafea: call 0x6cda20
        pc = 0x6cafef; continue;
      case 0x6cafef:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6cafef: cmp bp, 0x1f7a
        if (R.zf) { pc = 0x6cb022; continue; } // 6caff4: je 0x6cb022
        pc = 0x6caff6; continue;
      case 0x6caff6:
        R.ebx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6caff6: mov ebx, dword ptr [esi + 0x8f7a]
        R.ecx = ((R.edi >>> 0)) | 0; // 6caffc: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6caffe: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb003: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cb005: sete al
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cb008: mov byte ptr [esp + 0x60], al
        R.push(0x0); // 6cb00c: push 0
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6cb00e: mov ecx, dword ptr [esp + 0x64]
        R.push(0xffffffff); // 6cb012: push -1
        R.push(0xffffffff); // 6cb014: push -1
        R.push((R.ecx >>> 0)); // 6cb016: push ecx
        R.push(0xffffffff); // 6cb017: push -1
        R.push((R.esi >>> 0)); // 6cb019: push esi
        R.push((R.ebp >>> 0)); // 6cb01a: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 6cb01b: mov ecx, ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cb01d: call 0x6d6f70
        pc = 0x6cb022; continue;
      case 0x6cb022:
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cb022: movsx eax, byte ptr [esp + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0xffffffdb, 32)) | 0; // 6cb027: add eax, -0x25
        R.sub((R.eax >>> 0), 0x3c, 32); // 6cb02a: cmp eax, 0x3c
        if (!R.cBE) { pc = 0x6cb03e; continue; } // 6cb02d: ja 0x6cb03e
        pc = 0x6cb02f; continue;
      case 0x6cb02f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cb02f: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6cb60c_1u, 0x6cb60c, 1, ((R.eax + 0x6cb60c) | 0))) & 0xff) << 0)) | 0; // 6cb031: mov dl, byte ptr [eax + 0x6cb60c]
        pc = [0x6cb452, 0x6cb03e][R.edx >>> 0]; continue; // 6cb037: jmp dword ptr [edx*4 + 0x6cb604]
      case 0x6cb03e:
        R.push(0x9); // 6cb03e: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cb040: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cb045: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cb048: test eax, eax
        if (!R.zf) { pc = 0x6cb0df; continue; } // 6cb04a: jne 0x6cb0df
        pc = 0x6cb050; continue;
      case 0x6cb050:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cb050: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.eax >>> 0)); // 6cb056: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb057: mov al, byte ptr [edi + 0x27]
        R.push(0xffffffff); // 6cb05a: push -1
        R.push(0xffffffff); // 6cb05c: push -1
        R.push((R.eax >>> 0)); // 6cb05e: push eax
        R.push(0xffffffff); // 6cb05f: push -1
        R.push((R.esi >>> 0)); // 6cb061: push esi
        R.push(0x20df); // 6cb062: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cb067: call 0x6d6f70
        R.push(0x3); // 6cb06c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cb06e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cb073: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cb076: test eax, eax
        if (!R.zf) { pc = 0x6cb096; continue; } // 6cb078: jne 0x6cb096
        pc = 0x6cb07a; continue;
      case 0x6cb07a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb07a: mov cl, byte ptr [edi + 0x27]
        R.push((R.eax >>> 0)); // 6cb07d: push eax
        R.push(0xffffffff); // 6cb07e: push -1
        R.push(0xffffffff); // 6cb080: push -1
        R.push((R.ecx >>> 0)); // 6cb082: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cb083: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0xffffffff); // 6cb089: push -1
        R.push((R.esi >>> 0)); // 6cb08b: push esi
        R.push(0x20e0); // 6cb08c: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cb091: call 0x6d6f70
        pc = 0x6cb096; continue;
      case 0x6cb096:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb096: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6cb09a: cmp al, 6
        if (R.zf) { pc = 0x6cb0b1; continue; } // 6cb09c: je 0x6cb0b1
        pc = 0x6cb09e; continue;
      case 0x6cb09e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6cb09e: cmp al, 3
        if (R.zf) { pc = 0x6cb0b1; continue; } // 6cb0a0: je 0x6cb0b1
        pc = 0x6cb0a2; continue;
      case 0x6cb0a2:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6cb0a2: cmp al, 4
        if (R.zf) { pc = 0x6cb0b1; continue; } // 6cb0a4: je 0x6cb0b1
        pc = 0x6cb0a6; continue;
      case 0x6cb0a6:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6cb0a6: cmp al, 5
        if (R.zf) { pc = 0x6cb0b1; continue; } // 6cb0a8: je 0x6cb0b1
        pc = 0x6cb0aa; continue;
      case 0x6cb0aa:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6cb0aa: cmp bp, 0x1f7a
        if (!R.zf) { pc = 0x6cb0df; continue; } // 6cb0af: jne 0x6cb0df
        pc = 0x6cb0b1; continue;
      case 0x6cb0b1:
        R.push(0x7); // 6cb0b1: push 7
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 6cb0b3: mov byte ptr [edi + 0x16], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cb0b7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cb0bc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cb0bf: test eax, eax
        if (!R.zf) { pc = 0x6cb0df; continue; } // 6cb0c1: jne 0x6cb0df
        pc = 0x6cb0c3; continue;
      case 0x6cb0c3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb0c3: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cb0c6: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.eax >>> 0)); // 6cb0cc: push eax
        R.push(0xffffffff); // 6cb0cd: push -1
        R.push(0xffffffff); // 6cb0cf: push -1
        R.push((R.edx >>> 0)); // 6cb0d1: push edx
        R.push(0xffffffff); // 6cb0d2: push -1
        R.push((R.esi >>> 0)); // 6cb0d4: push esi
        R.push(0x20d9); // 6cb0d5: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cb0da: call 0x6d6f70
        pc = 0x6cb0df; continue;
      case 0x6cb0df:
        R.ecx = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cb0df: movsx ecx, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6cb0e3: mov eax, dword ptr [esp + 0x2c]
        R.ebx = (0x14) | 0; // 6cb0e7: mov ebx, 0x14
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 6cb0ec: mov dword ptr [esp + 0x60], eax
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6cb0f0: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cb0f7: sub eax, ecx
        R.ebp = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6cb0f9: mov ebp, dword ptr [esp + 0x60]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6cb0fd: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cb100: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6cb102: lea ecx, [eax + eax*4]
        R.esi = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6cb105: lea esi, [esi + ecx*8 + 0x4796]
        pc = 0x6cb10c; continue;
      case 0x6cb10c:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6cb10c: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cb10f: test eax, eax
        if (R.zf) { pc = 0x6cb14e; continue; } // 6cb111: je 0x6cb14e
        pc = 0x6cb113; continue;
      case 0x6cb113:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 6cb113: cmp esi, edi
        if (R.zf) { pc = 0x6cb146; continue; } // 6cb115: je 0x6cb146
        pc = 0x6cb117; continue;
      case 0x6cb117:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb117: mov al, byte ptr [esi + 0x19]
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 6cb11a: fld dword ptr [esp + 0x60]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb11e: test al, al
        if (!R.cL) { pc = 0x6cb134; continue; } // 6cb120: jge 0x6cb134
        pc = 0x6cb122; continue;
      case 0x6cb122:
        R.st[0] = R.st[0] * 0.16666666666666666; // 6cb122: fmul qword ptr [0x96a7a8]
        R.push((R.ecx >>> 0)); // 6cb128: push ecx
        R.st[0] = R.st[0] + 0.83; // 6cb129: fadd qword ptr [0x96d0e8]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6cb12f: fstp dword ptr [esp]
        pc = 0x6cb147; continue; // 6cb132: jmp 0x6cb147
      case 0x6cb134:
        R.st[0] = R.st[0] + 1.0; // 6cb134: fadd qword ptr [0x967890]
        R.push((R.ecx >>> 0)); // 6cb13a: push ecx
        R.st[0] = R.st[0] * 0.5; // 6cb13b: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6cb141: fstp dword ptr [esp]
        pc = 0x6cb147; continue; // 6cb144: jmp 0x6cb147
      case 0x6cb146:
        R.push((R.ebp >>> 0)); // 6cb146: push ebp
        pc = 0x6cb147; continue;
      case 0x6cb147:
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb147: mov ecx, esi
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6cb149: call 0x716450
        pc = 0x6cb14e; continue;
      case 0x6cb14e:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6cb14e: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6cb154: dec ebx
        if (!R.zf) { pc = 0x6cb10c; continue; } // 6cb155: jne 0x6cb10c
        pc = 0x6cb157; continue;
      case 0x6cb157:
        R.push(0x0); // 6cb157: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb159: mov ecx, edi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6cb15b: call 0x716e10
        R.edi = (R.pop()) | 0; // 6cb160: pop edi
        R.esi = (R.pop()) | 0; // 6cb161: pop esi
        R.ebp = (R.pop()) | 0; // 6cb162: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cb163: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6cb165: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 6cb166: add esp, 0x4c
        return R.ret(2); // 6cb169: ret 8
      case 0x6cb16c:
        R.sub(R.m.u8(((R.esp + 0x28) | 0) >>> 0), 0x1, 8); // 6cb16c: cmp byte ptr [esp + 0x28], 1
        if (!R.zf) { pc = 0x6cb1b7; continue; } // 6cb171: jne 0x6cb1b7
        pc = 0x6cb173; continue;
      case 0x6cb173:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6cb173: test ebp, ebp
        if (!R.zf) { pc = 0x6cb193; continue; } // 6cb175: jne 0x6cb193
        pc = 0x6cb177; continue;
      case 0x6cb177:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6cb177: mov edx, dword ptr [esp + 0x3c]
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb17b: mov ecx, edi
        R.edx = (R.add((R.edx >>> 0), 0x11, 32)) | 0; // 6cb17d: add edx, 0x11
        R.push((R.edx >>> 0)); // 6cb180: push edx
        R.call(0x70d430, { n: 1, thisEcx: true, calleeClean: true }); // 6cb181: call 0x70d430
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cb186: test eax, eax
        if (R.zf) { pc = 0x6cb452; continue; } // 6cb188: je 0x6cb452
        pc = 0x6cb18e; continue;
      case 0x6cb18e:
        pc = 0x6cb2f6; continue; // 6cb18e: jmp 0x6cb2f6
      case 0x6cb193:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6cb193: mov eax, dword ptr [esp + 0x3c]
        R.ebx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6cb197: mov ebx, dword ptr [esp + 0x4c]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6cb19b: sub eax, ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb19d: mov ecx, edi
        R.push((R.eax >>> 0)); // 6cb19f: push eax
        R.call(0x70d430, { n: 1, thisEcx: true, calleeClean: true }); // 6cb1a0: call 0x70d430
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cb1a5: test eax, eax
        if (!R.zf) { pc = 0x6cb2f6; continue; } // 6cb1a7: jne 0x6cb2f6
        pc = 0x6cb1ad; continue;
      case 0x6cb1ad:
        R.edi = (R.pop()) | 0; // 6cb1ad: pop edi
        R.esi = (R.pop()) | 0; // 6cb1ae: pop esi
        R.ebp = (R.pop()) | 0; // 6cb1af: pop ebp
        R.ebx = (R.pop()) | 0; // 6cb1b0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 6cb1b1: add esp, 0x4c
        return R.ret(2); // 6cb1b4: ret 8
      case 0x6cb1b7:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6cb1b7: test ebp, ebp
        if (R.zf) { pc = 0x6cb2f6; continue; } // 6cb1b9: je 0x6cb2f6
        pc = 0x6cb1bf; continue;
      case 0x6cb1bf:
        R.push(0x6); // 6cb1bf: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cb1c1: call 0x90cfc0
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 6cb1c6: mov dword ptr [esp + 0x5c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cb1ca: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 6cb1cd: fild dword ptr [esp + 0x58]
        R.st[0] = R.st[0] + R.f32(((R.edi + 0xad) | 0)); // 6cb1d1: fadd dword ptr [edi + 0xad]
        R.st[0] = R.st[0] + 3.0; // 6cb1d7: fadd dword ptr [0x969584]
        R.fcom(R.st[0], R.f32(((R.ebp + 0xad) | 0))); R.fpop(); // 6cb1dd: fcomp dword ptr [ebp + 0xad]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cb1e3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6cb1e5: test ah, 1
        if (R.zf) { pc = 0x6cb21c; continue; } // 6cb1e8: je 0x6cb21c
        pc = 0x6cb1ea; continue;
      case 0x6cb1ea:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb1ea: mov cl, byte ptr [ebp + 0x2e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb1ed: mov dl, byte ptr [edi + 0x2e]
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cb1f0: mov byte ptr [esp + 0x58], cl
        R.push(0x0); // 6cb1f4: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cb1f6: mov ecx, ebp
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cb1f8: mov byte ptr [esp + 0x58], dl
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cb1fc: call 0x714d30
        R.push((R.eax >>> 0)); // 6cb201: push eax
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6cb202: mov eax, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6cb206: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb207: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cb209: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6cb20e: mov ecx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6cb212: push eax
        R.push((R.ecx >>> 0)); // 6cb213: push ecx
        R.push((R.esi >>> 0)); // 6cb214: push esi
        R.push(0x2164); // 6cb215: push 0x2164
        pc = 0x6cb299; continue; // 6cb21a: jmp 0x6cb299
      case 0x6cb21c:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cb21c: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cb21e: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6cb223: cmp ax, 1
        if (!R.zf) { pc = 0x6cb269; continue; } // 6cb227: jne 0x6cb269
        pc = 0x6cb229; continue;
      case 0x6cb229:
        R.push(0x5); // 6cb229: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cb22b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cb230: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cb233: test eax, eax
        if (R.zf) { pc = 0x6cb269; continue; } // 6cb235: je 0x6cb269
        pc = 0x6cb237; continue;
      case 0x6cb237:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb237: mov dl, byte ptr [ebp + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb23a: mov al, byte ptr [edi + 0x2e]
        R.push(0x0); // 6cb23d: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cb23f: mov ecx, ebp
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cb241: mov byte ptr [esp + 0x5c], dl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cb245: mov byte ptr [esp + 0x58], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cb249: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6cb24e: mov ecx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6cb252: push eax
        R.push((R.ecx >>> 0)); // 6cb253: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb254: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cb256: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6cb25b: mov edx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6cb25f: push eax
        R.push((R.edx >>> 0)); // 6cb260: push edx
        R.push((R.esi >>> 0)); // 6cb261: push esi
        R.push(0x214f); // 6cb262: push 0x214f
        pc = 0x6cb299; continue; // 6cb267: jmp 0x6cb299
      case 0x6cb269:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb269: mov cl, byte ptr [edi + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb26c: mov al, byte ptr [ebp + 0x2e]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cb26f: mov byte ptr [esp + 0x54], cl
        R.push(0x0); // 6cb273: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cb275: mov ecx, ebp
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cb277: mov byte ptr [esp + 0x5c], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cb27b: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6cb280: mov edx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6cb284: push eax
        R.push((R.edx >>> 0)); // 6cb285: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb286: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cb288: call 0x714d30
        R.push((R.eax >>> 0)); // 6cb28d: push eax
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6cb28e: mov eax, dword ptr [esp + 0x64]
        R.push((R.eax >>> 0)); // 6cb292: push eax
        R.push((R.esi >>> 0)); // 6cb293: push esi
        R.push(0x1f5d); // 6cb294: push 0x1f5d
        pc = 0x6cb299; continue;
      case 0x6cb299:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cb299: mov ecx, dword ptr [esi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cb29f: call 0x6d6f70
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb2a4: mov bl, byte ptr [edi + 7]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb2a7: mov dl, byte ptr [edi + 8]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x28, 16)); // 6cb2aa: add word ptr [edi + 0x35], 0x28
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cb2af: inc bl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cb2b1: inc dl
        R.m.w8(((R.edi + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cb2b3: mov byte ptr [edi + 7], bl
        R.m.w8(((R.edi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cb2b6: mov byte ptr [edi + 8], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb2b9: mov al, byte ptr [ebp + 7]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cb2bc: inc al
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cb2be: mov ecx, ebp
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cb2c0: mov byte ptr [ebp + 7], al
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6cb2c3: call 0x717410
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 6cb2c8: dec ax
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb2ca: mov ecx, edi
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6cb2cc: neg ax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6cb2cf: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x24e, 32)) | 0; // 6cb2d1: and eax, 0x24e
        R.eax = (R.add((R.eax >>> 0), 0xfffffda8, 32)) | 0; // 6cb2d6: add eax, 0xfffffda8
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6cb2db: add word ptr [ebp + 0x35], ax
        R.call(0x70d630, { n: 0, thisEcx: true, calleeClean: false }); // 6cb2df: call 0x70d630
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb2e4: test al, al
        if (R.zf) { pc = 0x6cb2f6; continue; } // 6cb2e6: je 0x6cb2f6
        pc = 0x6cb2e8; continue;
      case 0x6cb2e8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb2e8: mov cl, byte ptr [edi + 9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cb2eb: inc cl
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x12c, 16)); // 6cb2ed: add word ptr [edi + 0x35], 0x12c
        R.m.w8(((R.edi + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cb2f3: mov byte ptr [edi + 9], cl
        pc = 0x6cb2f6; continue;
      case 0x6cb2f6:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cb2f6: mov cx, word ptr [esp + 0x1c]
        R.push(0xc8); // 6cb2fb: push 0xc8
        R.m.w16(((R.edi + 0x198) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6cb300: mov word ptr [edi + 0x198], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb307: mov dl, byte ptr [edi + 0x105]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb30d: mov bl, byte ptr [edi + 0x10c]
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cb313: mov byte ptr [esp + 0x1d], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cb317: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cb31c: movsx edx, byte ptr [esp + 0x1d]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cb321: movsx ecx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6cb324: imul ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cb327: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6cb32a: cmp ecx, eax
        if (!R.cLE) { pc = 0x6cb36a; continue; } // 6cb32c: jg 0x6cb36a
        pc = 0x6cb32e; continue;
      case 0x6cb32e:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb32e: mov ecx, edi
        R.call(0x6fa1e0, { n: 0, thisEcx: true, calleeClean: false, float: true }); // 6cb330: call 0x6fa1e0
        R.fcom(R.st[0], 2.0); R.fpop(); // 6cb335: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cb33b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6cb33d: test ah, 1
        if (!R.zf) { pc = 0x6cb36a; continue; } // 6cb340: jne 0x6cb36a
        pc = 0x6cb342; continue;
      case 0x6cb342:
        R.push(0x0); // 6cb342: push 0
        R.push((R.edi >>> 0)); // 6cb344: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb345: mov ecx, esi
        R.call(0x6bd5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6cb347: call 0x6bd5b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb34c: test al, al
        if (!R.zf) { pc = 0x6cb36a; continue; } // 6cb34e: jne 0x6cb36a
        pc = 0x6cb350; continue;
      case 0x6cb350:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb350: mov al, byte ptr [esi + 0x1c9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb356: mov cl, byte ptr [esi + 0x1c8]
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6cb35c: mov edx, dword ptr [esp + 0x64]
        R.push((R.eax >>> 0)); // 6cb360: push eax
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6cb361: mov eax, dword ptr [esp + 0x64]
        R.push((R.ecx >>> 0)); // 6cb365: push ecx
        R.push((R.edx >>> 0)); // 6cb366: push edx
        R.push((R.eax >>> 0)); // 6cb367: push eax
        pc = 0x6cb3b3; continue; // 6cb368: jmp 0x6cb3b3
      case 0x6cb36a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb36a: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6cb36d: mov ecx, dword ptr [esp + 0x64]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb371: test al, al
        if (!R.zf) { pc = 0x6cb39b; continue; } // 6cb373: jne 0x6cb39b
        pc = 0x6cb375; continue;
      case 0x6cb375:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 6cb375: cmp cl, 9
        if (!R.cL) { pc = 0x6cb38b; continue; } // 6cb378: jge 0x6cb38b
        pc = 0x6cb37a; continue;
      case 0x6cb37a:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cb37a: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 6cb37d: add eax, 3
        R.push((R.eax >>> 0)); // 6cb380: push eax
        R.push(0x4); // 6cb381: push 4
        R.push((R.ecx >>> 0)); // 6cb383: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6cb384: mov ecx, dword ptr [esp + 0x6c]
        R.push((R.ecx >>> 0)); // 6cb388: push ecx
        pc = 0x6cb3b3; continue; // 6cb389: jmp 0x6cb3b3
      case 0x6cb38b:
        R.eax = (0xb) | 0; // 6cb38b: mov eax, 0xb
        R.push((R.eax >>> 0)); // 6cb390: push eax
        R.push(0x4); // 6cb391: push 4
        R.push((R.ecx >>> 0)); // 6cb393: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6cb394: mov ecx, dword ptr [esp + 0x6c]
        R.push((R.ecx >>> 0)); // 6cb398: push ecx
        pc = 0x6cb3b3; continue; // 6cb399: jmp 0x6cb3b3
      case 0x6cb39b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6cb39b: cmp cl, 3
        if (R.cLE) { pc = 0x6cb3a8; continue; } // 6cb39e: jle 0x6cb3a8
        pc = 0x6cb3a0; continue;
      case 0x6cb3a0:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cb3a0: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6cb3a3: sub eax, 3
        pc = 0x6cb3aa; continue; // 6cb3a6: jmp 0x6cb3aa
      case 0x6cb3a8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cb3a8: xor eax, eax
        pc = 0x6cb3aa; continue;
      case 0x6cb3aa:
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6cb3aa: mov edx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 6cb3ae: push eax
        R.push(0x4); // 6cb3af: push 4
        R.push((R.ecx >>> 0)); // 6cb3b1: push ecx
        R.push((R.edx >>> 0)); // 6cb3b2: push edx
        pc = 0x6cb3b3; continue;
      case 0x6cb3b3:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb3b3: mov ecx, edi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6cb3b5: call 0x6f4920
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb3ba: mov ecx, edi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6cb3bc: call 0x6f0630
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6cb3c1: mov eax, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6cb3c5: mov edx, dword ptr [esp + 0x4c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cb3c9: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0xffffff1f, 32)) | 0; // 6cb3cb: add eax, 0xffffff1f
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 6cb3d0: cmp ax, 0xc8
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6cb3d4: mov word ptr [edi + 0x19c], ax
        if (R.cLE) { pc = 0x6cb3e8; continue; } // 6cb3db: jle 0x6cb3e8
        pc = 0x6cb3dd; continue;
      case 0x6cb3dd:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xc8); // 6cb3dd: mov word ptr [edi + 0x19c], 0xc8
        pc = 0x6cb3f7; continue; // 6cb3e6: jmp 0x6cb3f7
      case 0x6cb3e8:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6cb3e8: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6cb3f7; continue; } // 6cb3ec: jge 0x6cb3f7
        pc = 0x6cb3ee; continue;
      case 0x6cb3ee:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xff38); // 6cb3ee: mov word ptr [edi + 0x19c], 0xff38
        pc = 0x6cb3f7; continue;
      case 0x6cb3f7:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6cb3f7: test ebp, ebp
        if (R.zf) { pc = 0x6cb407; continue; } // 6cb3f9: je 0x6cb407
        pc = 0x6cb3fb; continue;
      case 0x6cb3fb:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6cb3fb: mov eax, dword ptr [esp + 0x50]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6cb3ff: mov ecx, ebp
        R.push((R.eax >>> 0)); // 6cb401: push eax
        R.call(0x7160d0, { n: 1, thisEcx: true, calleeClean: true }); // 6cb402: call 0x7160d0
        pc = 0x6cb407; continue;
      case 0x6cb407:
        R.ecx = ((R.edi >>> 0)) | 0; // 6cb407: mov ecx, edi
        R.call(0x7103e0, { n: 19, thisEcx: true, calleeClean: false }); // 6cb409: call 0x7103e0
        R.eax = ((R.edi >>> 0)) | 0; // 6cb40e: mov eax, edi
        R.edi = (R.pop()) | 0; // 6cb410: pop edi
        R.esi = (R.pop()) | 0; // 6cb411: pop esi
        R.ebp = (R.pop()) | 0; // 6cb412: pop ebp
        R.ebx = (R.pop()) | 0; // 6cb413: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 6cb414: add esp, 0x4c
        return R.ret(2); // 6cb417: ret 8
      case 0x6cb41a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb41a: mov cl, byte ptr [esp + 0x60]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb41e: mov dl, byte ptr [esp + 0x64]
        R.eax = ((R.edi >>> 0)) | 0; // 6cb422: mov eax, edi
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cb424: mov byte ptr [esi + 0x8ea7], cl
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cb42a: mov byte ptr [esi + 0x8ea8], dl
        R.m.w32(((R.esi + 0xf576) | 0) >>> 0, 0x0); // 6cb430: mov dword ptr [esi + 0xf576], 0
        R.edi = (R.pop()) | 0; // 6cb43a: pop edi
        R.esi = (R.pop()) | 0; // 6cb43b: pop esi
        R.ebp = (R.pop()) | 0; // 6cb43c: pop ebp
        R.ebx = (R.pop()) | 0; // 6cb43d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 6cb43e: add esp, 0x4c
        return R.ret(2); // 6cb441: ret 8
      case 0x6cb444:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb444: mov al, byte ptr [esi + 0x8eab]
        R.ecx = ((R.esi >>> 0)) | 0; // 6cb44a: mov ecx, esi
        R.push((R.eax >>> 0)); // 6cb44c: push eax
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 6cb44d: call 0x6cd490
        pc = 0x6cb452; continue;
      case 0x6cb452:
        R.edi = (R.pop()) | 0; // 6cb452: pop edi
        R.esi = (R.pop()) | 0; // 6cb453: pop esi
        R.ebp = (R.pop()) | 0; // 6cb454: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cb455: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6cb457: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 6cb458: add esp, 0x4c
        return R.ret(2); // 6cb45b: ret 8
      default: throw new Error(`f_6c9cd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
