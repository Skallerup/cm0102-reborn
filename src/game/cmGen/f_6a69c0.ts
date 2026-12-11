// 0x6a69c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5c6710=1tc, 6181d0=4t, 66f4e0=6, 6ab2d0=4c, 944c9f=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6a80c4_1u = [0x0, 0x1, 0xa, 0xa, 0xa, 0xa, 0xa, 0x2, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x3, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x4, 0x5, 0xa, 0x6, 0xa, 0xa, 0xa, 0x7, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x8, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x9, 0x94, 0x6e, 0x6a, 0x0, 0x2a, 0x6e, 0x6a, 0x0, 0x58, 0x6f, 0x6a, 0x0, 0x1c, 0x70, 0x6a, 0x0, 0x4e, 0x6c, 0x6a, 0x0, 0x8a, 0x6b, 0x6a, 0x0, 0xec, 0x6b, 0x6a, 0x0, 0x20, 0x6b, 0x6a, 0x0, 0xb6, 0x6a, 0x6a, 0x0, 0x8a, 0x70, 0x6a, 0x0, 0x0, 0x9, 0x1, 0x9, 0x9, 0x9, 0x2, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x3, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9];
const RO_6a814c_1u = [0x0, 0x9, 0x1, 0x9, 0x9, 0x9, 0x2, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x3, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x4, 0x5, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x6, 0x7, 0x9, 0x8, 0x90, 0x94, 0x6e, 0x6a, 0x0, 0x2a, 0x6e, 0x6a, 0x0, 0x1c, 0x70, 0x6a, 0x0, 0xc8, 0x6d, 0x6a, 0x0, 0x56, 0x6d, 0x6a, 0x0, 0x8a, 0x70, 0x6a, 0x0, 0x0, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5];
const RO_6a8228_1u = [0x0, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x90, 0xf5, 0x72, 0x6a, 0x0, 0x11, 0x72, 0x6a, 0x0, 0x27, 0x73, 0x6a, 0x0, 0x8b, 0x72, 0x6a, 0x0, 0x8a, 0x70, 0x6a, 0x0, 0x0, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4];
const RO_6a8304_1u = [0x0, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x1, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x2, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x3, 0x8d, 0x49, 0x0, 0xbb, 0x74, 0x6a, 0x0, 0x51, 0x74, 0x6a, 0x0, 0x27, 0x71, 0x6a, 0x0, 0x59, 0x71, 0x6a, 0x0, 0x8a, 0x70, 0x6a, 0x0, 0x0, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x1, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4];
const RO_6a835c_1u = [0x0, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x1, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x2, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x3, 0x8d, 0x49, 0x0, 0x91, 0x73, 0x6a, 0x0];
const RO_6a8470_1u = [0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x8d, 0x49, 0x0, 0xc4, 0x76, 0x6a, 0x0, 0x34, 0x78, 0x6a, 0x0, 0x98, 0x77, 0x6a, 0x0, 0x2e, 0x77, 0x6a, 0x0, 0xf0, 0x75, 0x6a, 0x0, 0x5a, 0x76, 0x6a, 0x0, 0x9e, 0x78, 0x6a, 0x0, 0x7f, 0x79, 0x6a, 0x0, 0x23, 0x7b, 0x6a, 0x0, 0x8a, 0x70, 0x6a, 0x0, 0x0, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x1, 0x2, 0x9, 0x3, 0x9, 0x9, 0x9, 0x4, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x5, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x6, 0x7, 0x9, 0x8, 0x8d, 0x49, 0x0, 0xbc, 0x7a, 0x6a, 0x0, 0x5, 0x79, 0x6a, 0x0, 0x2, 0x78, 0x6a, 0x0, 0xc4, 0x76, 0x6a, 0x0, 0x34, 0x78, 0x6a, 0x0, 0x98, 0x77, 0x6a, 0x0, 0x2e, 0x77, 0x6a, 0x0];
const RO_6a84ec_1u = [0x0, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x1, 0x2, 0x9, 0x3, 0x9, 0x9, 0x9, 0x4, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x5, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x9, 0x6, 0x7, 0x9, 0x8, 0x8d, 0x49, 0x0, 0xbc, 0x7a, 0x6a, 0x0, 0x5, 0x79, 0x6a, 0x0, 0x2, 0x78, 0x6a, 0x0, 0xc4, 0x76, 0x6a, 0x0, 0x34, 0x78, 0x6a, 0x0, 0x98, 0x77, 0x6a, 0x0, 0x2e, 0x77, 0x6a, 0x0, 0xf0, 0x75, 0x6a, 0x0, 0x5a, 0x76, 0x6a, 0x0, 0x9e, 0x78, 0x6a, 0x0, 0x8a, 0x70, 0x6a, 0x0, 0x0, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x1, 0x2, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa];
const RO_6a8580_1u = [0x0, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x1, 0x2, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x3, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x4, 0x5, 0xa, 0x6, 0xa, 0xa, 0xa, 0x7, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x8, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0xa, 0x9, 0x8b, 0xff, 0x23, 0x7b, 0x6a, 0x0, 0x18, 0x7a, 0x6a, 0x0, 0xbc, 0x7a, 0x6a, 0x0, 0x92, 0x7a, 0x6a, 0x0, 0x8a, 0x70, 0x6a, 0x0, 0x0, 0x4, 0x4, 0x4, 0x1, 0x4, 0x4, 0x4];
const RO_6a8678_1u = [0x0, 0x4, 0x4, 0x4, 0x1, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x2, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x3, 0x8d, 0x49, 0x0, 0xe5, 0x7b, 0x6a, 0x0, 0x33, 0x7c, 0x6a, 0x0, 0xc, 0x7c, 0x6a, 0x0, 0x5a, 0x7c, 0x6a, 0x0, 0x8a, 0x70, 0x6a, 0x0, 0x0, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x1, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x2, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x3, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x8, 0x85, 0xc0, 0x74, 0x7d];
const RO_6a8714_1u = [0x0, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x1, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x2, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x3, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x8, 0x85, 0xc0, 0x74, 0x7d, 0x66, 0x83, 0x7c, 0x24, 0xc, 0xf, 0x7c, 0x75, 0xf, 0xbe, 0x4c, 0x24, 0x4, 0x49, 0x83, 0xf9, 0x5, 0x77, 0x6a, 0xff, 0x24, 0x8d, 0xf8, 0x87, 0x6a, 0x0, 0x68, 0x70, 0xfd, 0xa0, 0x0, 0x50, 0xe8, 0x43, 0x6d, 0xfc, 0xff, 0x83, 0xc4, 0x8, 0xc2, 0xc, 0x0, 0x68, 0x54, 0xfd, 0xa0, 0x0, 0x50, 0xe8, 0x32, 0x6d, 0xfc, 0xff, 0x83, 0xc4, 0x8, 0xc2, 0xc, 0x0, 0x68, 0x30, 0xfd, 0xa0, 0x0, 0x50, 0xe8, 0x21, 0x6d, 0xfc, 0xff, 0x83, 0xc4, 0x8, 0xc2, 0xc, 0x0, 0x68, 0x8, 0xfd, 0xa0, 0x0, 0x50, 0xe8, 0x10, 0x6d, 0xfc, 0xff, 0x83, 0xc4, 0x8, 0xc2, 0xc, 0x0, 0x68, 0xe8, 0xfc, 0xa0, 0x0, 0x50, 0xe8, 0xff, 0x6c, 0xfc, 0xff, 0x83, 0xc4, 0x8, 0xc2, 0xc, 0x0, 0x68, 0xc8, 0xfc, 0xa0, 0x0, 0x50, 0xe8, 0xee, 0x6c, 0xfc, 0xff, 0x83, 0xc4, 0x8, 0xc2, 0xc, 0x0, 0x92, 0x87, 0x6a, 0x0, 0xa3, 0x87, 0x6a, 0x0, 0xb4, 0x87, 0x6a, 0x0, 0xc5, 0x87, 0x6a, 0x0, 0xd6, 0x87, 0x6a, 0x0, 0xe7, 0x87, 0x6a, 0x0, 0x83, 0xec, 0x14, 0x53];

export function f_6a69c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a69c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6a69c0:
        R.esp = (R.sub((R.esp >>> 0), 0xce8, 32)) | 0; // 6a69c0: sub esp, 0xce8
        R.push((R.ebx >>> 0)); // 6a69c6: push ebx
        R.push((R.ebp >>> 0)); // 6a69c7: push ebp
        R.push((R.esi >>> 0)); // 6a69c8: push esi
        R.esi = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a69c9: mov esi, dword ptr [esp + 0xd00]
        R.ebx = ((R.ecx >>> 0)) | 0; // 6a69d0: mov ebx, ecx
        R.push((R.edi >>> 0)); // 6a69d2: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6a69d3: test esi, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 6a69d5: mov dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x6a805e; continue; } // 6a69d9: je 0x6a805e
        pc = 0x6a69df; continue;
      case 0x6a69df:
        R.ebp = (R.m.u32(((R.esp + 0xcfc) | 0) >>> 0)) | 0; // 6a69df: mov ebp, dword ptr [esp + 0xcfc]
        R.push((R.ebp >>> 0)); // 6a69e6: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6a69e7: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a69ec: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a69ef: test eax, eax
        if (R.zf) { pc = 0x6a6a23; continue; } // 6a69f1: je 0x6a6a23
        pc = 0x6a69f3; continue;
      case 0x6a69f3:
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 6a69f3: mov ecx, dword ptr [ebp + 0x53]
        R.push(0x9); // 6a69f6: push 9
        R.eax = (((R.esp + 0x6bc) | 0)) | 0; // 6a69f8: lea eax, [esp + 0x6bc]
        R.push(0x64); // 6a69ff: push 0x64
        R.push((R.eax >>> 0)); // 6a6a01: push eax
        R.push((R.ecx >>> 0)); // 6a6a02: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 6a6a03: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6a6a08: add esp, 0x10
        R.edx = (((R.esp + 0x6b8) | 0)) | 0; // 6a6a0b: lea edx, [esp + 0x6b8]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6a6a12: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6a6a16: push edx
        R.push(0x64); // 6a6a17: push 0x64
        R.push(0x64); // 6a6a19: push 0x64
        R.push(0xa0fc8c); // 6a6a1b: push 0xa0fc8c
        R.push((R.eax >>> 0)); // 6a6a20: push eax
        pc = 0x6a6a37; continue; // 6a6a21: jmp 0x6a6a37
      case 0x6a6a23:
        R.eax = (((R.m.u8(((R.ebp + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6a23: movsx eax, byte ptr [ebp + 0x37]
        R.ecx = (((R.ebp + 0x4) | 0)) | 0; // 6a6a27: lea ecx, [ebp + 4]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6a2a: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6a6a2e: push ecx
        R.push((R.eax >>> 0)); // 6a6a2f: push eax
        R.push((R.eax >>> 0)); // 6a6a30: push eax
        R.push(0xa0fc54); // 6a6a31: push 0xa0fc54
        R.push((R.edx >>> 0)); // 6a6a36: push edx
        pc = 0x6a6a37; continue;
      case 0x6a6a37:
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 6a6a37: call 0x66f4e0
        R.edi = (R.m.u32(((R.esp + 0xd1c) | 0) >>> 0)) | 0; // 6a6a3c: mov edi, dword ptr [esp + 0xd1c]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6a6a43: add esp, 0x14
        R.sub((R.edi >>> 0), 0xa08, 32); // 6a6a46: cmp edi, 0xa08
        if (!R.cLE) { pc = 0x6a71bd; continue; } // 6a6a4c: jg 0x6a71bd
        pc = 0x6a6a52; continue;
      case 0x6a6a52:
        if (R.zf) { pc = 0x6a718b; continue; } // 6a6a52: je 0x6a718b
        pc = 0x6a6a58; continue;
      case 0x6a6a58:
        R.sub((R.edi >>> 0), 0x581, 32); // 6a6a58: cmp edi, 0x581
        if (!R.cLE) { pc = 0x6a6d12; continue; } // 6a6a5e: jg 0x6a6d12
        pc = 0x6a6a64; continue;
      case 0x6a6a64:
        if (R.zf) { pc = 0x6a6cb0; continue; } // 6a6a64: je 0x6a6cb0
        pc = 0x6a6a6a; continue;
      case 0x6a6a6a:
        R.sub((R.edi >>> 0), 0x481, 32); // 6a6a6a: cmp edi, 0x481
        if (!R.cLE) { pc = 0x6a6a96; continue; } // 6a6a70: jg 0x6a6a96
        pc = 0x6a6a72; continue;
      case 0x6a6a72:
        if (R.zf) { pc = 0x6a6cb0; continue; } // 6a6a72: je 0x6a6cb0
        pc = 0x6a6a78; continue;
      case 0x6a6a78:
        R.eax = (((R.edi + -0x401) | 0)) | 0; // 6a6a78: lea eax, [edi - 0x401]
        R.sub((R.eax >>> 0), 0x5f, 32); // 6a6a7e: cmp eax, 0x5f
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a6a81: ja 0x6a708a
        pc = 0x6a6a87; continue;
      case 0x6a6a87:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a6a87: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6a80c4_1u, 0x6a80c4, 1, ((R.eax + 0x6a80c4) | 0))) & 0xff) << 0)) | 0; // 6a6a89: mov cl, byte ptr [eax + 0x6a80c4]
        pc = [0x6a6c4e, 0x6a6b8a, 0x6a701c, 0x6a6dc8, 0x6a6bec, 0x6a6b20, 0x6a6ab6, 0x6a6d56, 0x6a6ed2, 0x6a6fba, 0x6a708a][R.ecx >>> 0]; continue; // 6a6a8f: jmp dword ptr [ecx*4 + 0x6a8098]
      case 0x6a6a96:
        R.eax = (((R.edi + -0x482) | 0)) | 0; // 6a6a96: lea eax, [edi - 0x482]
        R.sub((R.eax >>> 0), 0xc2, 32); // 6a6a9c: cmp eax, 0xc2
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a6aa1: ja 0x6a708a
        pc = 0x6a6aa7; continue;
      case 0x6a6aa7:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6a6aa7: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6a814c_1u, 0x6a814c, 1, ((R.eax + 0x6a814c) | 0))) & 0xff) << 0)) | 0; // 6a6aa9: mov dl, byte ptr [eax + 0x6a814c]
        pc = [0x6a6e94, 0x6a6e2a, 0x6a6f58, 0x6a701c, 0x6a6c4e, 0x6a6b8a, 0x6a6bec, 0x6a6b20, 0x6a6ab6, 0x6a708a][R.edx >>> 0]; continue; // 6a6aaf: jmp dword ptr [edx*4 + 0x6a8124]
      case 0x6a6ab6:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6ab6: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6abc: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6abd: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6ac2: test eax, eax
        if (R.zf) { pc = 0x6a6aee; continue; } // 6a6ac4: je 0x6a6aee
        pc = 0x6a6ac6; continue;
      case 0x6a6ac6:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6ac6: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6acd: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6ad1: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6ad5: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6ad8: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6ad9: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6ae0: push ecx
        R.push((R.edx >>> 0)); // 6a6ae1: push edx
        R.push((R.eax >>> 0)); // 6a6ae2: push eax
        R.push((R.eax >>> 0)); // 6a6ae3: push eax
        R.push(0xa0fbac); // 6a6ae4: push 0xa0fbac
        pc = 0x6a7b56; continue; // 6a6ae9: jmp 0x6a7b56
      case 0x6a6aee:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6aee: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6af5: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6af9: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6afd: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6b00: add edx, 4
        R.push((R.esi >>> 0)); // 6a6b03: push esi
        R.push((R.edx >>> 0)); // 6a6b04: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a6b05: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a6b0c: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a6b0d: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a6b11: push edx
        R.push((R.eax >>> 0)); // 6a6b12: push eax
        R.push((R.eax >>> 0)); // 6a6b13: push eax
        R.push((R.ecx >>> 0)); // 6a6b14: push ecx
        R.push((R.ecx >>> 0)); // 6a6b15: push ecx
        R.push(0xa0fad8); // 6a6b16: push 0xa0fad8
        pc = 0x6a796a; continue; // 6a6b1b: jmp 0x6a796a
      case 0x6a6b20:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6b20: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6b26: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6b27: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6b2c: test eax, eax
        if (R.zf) { pc = 0x6a6b58; continue; } // 6a6b2e: je 0x6a6b58
        pc = 0x6a6b30; continue;
      case 0x6a6b30:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6b30: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6b37: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6b3b: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6b3f: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6b42: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6b43: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6b4a: push ecx
        R.push((R.edx >>> 0)); // 6a6b4b: push edx
        R.push((R.eax >>> 0)); // 6a6b4c: push eax
        R.push((R.eax >>> 0)); // 6a6b4d: push eax
        R.push(0xa0fa34); // 6a6b4e: push 0xa0fa34
        pc = 0x6a7b56; continue; // 6a6b53: jmp 0x6a7b56
      case 0x6a6b58:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6b58: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6b5f: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6b63: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6b67: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6b6a: add edx, 4
        R.push((R.esi >>> 0)); // 6a6b6d: push esi
        R.push((R.edx >>> 0)); // 6a6b6e: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a6b6f: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a6b76: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a6b77: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a6b7b: push edx
        R.push((R.eax >>> 0)); // 6a6b7c: push eax
        R.push((R.eax >>> 0)); // 6a6b7d: push eax
        R.push((R.ecx >>> 0)); // 6a6b7e: push ecx
        R.push((R.ecx >>> 0)); // 6a6b7f: push ecx
        R.push(0xa0f958); // 6a6b80: push 0xa0f958
        pc = 0x6a796a; continue; // 6a6b85: jmp 0x6a796a
      case 0x6a6b8a:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6b8a: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6b90: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6b91: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6b96: test eax, eax
        if (R.zf) { pc = 0x6a6bc2; continue; } // 6a6b98: je 0x6a6bc2
        pc = 0x6a6b9a; continue;
      case 0x6a6b9a:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6b9a: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6ba1: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6ba5: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6ba9: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6bac: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6bad: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6bb4: push ecx
        R.push((R.edx >>> 0)); // 6a6bb5: push edx
        R.push((R.eax >>> 0)); // 6a6bb6: push eax
        R.push((R.eax >>> 0)); // 6a6bb7: push eax
        R.push(0xa0f8ac); // 6a6bb8: push 0xa0f8ac
        pc = 0x6a7b56; continue; // 6a6bbd: jmp 0x6a7b56
      case 0x6a6bc2:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6bc2: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6bc9: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6bcd: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6bd1: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6bd4: add edx, 4
        R.push((R.esi >>> 0)); // 6a6bd7: push esi
        R.push((R.edx >>> 0)); // 6a6bd8: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a6bd9: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a6bdd: push edx
        R.push((R.eax >>> 0)); // 6a6bde: push eax
        R.push((R.eax >>> 0)); // 6a6bdf: push eax
        R.push((R.ecx >>> 0)); // 6a6be0: push ecx
        R.push((R.ecx >>> 0)); // 6a6be1: push ecx
        R.push(0xa0f7f8); // 6a6be2: push 0xa0f7f8
        pc = 0x6a7c7f; continue; // 6a6be7: jmp 0x6a7c7f
      case 0x6a6bec:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6bec: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6bf2: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6bf3: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6bf8: test eax, eax
        if (R.zf) { pc = 0x6a6c24; continue; } // 6a6bfa: je 0x6a6c24
        pc = 0x6a6bfc; continue;
      case 0x6a6bfc:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6bfc: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6c03: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6c07: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6c0b: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6c0e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6c0f: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6c16: push ecx
        R.push((R.edx >>> 0)); // 6a6c17: push edx
        R.push((R.eax >>> 0)); // 6a6c18: push eax
        R.push((R.eax >>> 0)); // 6a6c19: push eax
        R.push(0xa0f750); // 6a6c1a: push 0xa0f750
        pc = 0x6a7b56; continue; // 6a6c1f: jmp 0x6a7b56
      case 0x6a6c24:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6c24: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6c2b: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6c2f: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6c33: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6c36: add edx, 4
        R.push((R.esi >>> 0)); // 6a6c39: push esi
        R.push((R.edx >>> 0)); // 6a6c3a: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a6c3b: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a6c3f: push edx
        R.push((R.eax >>> 0)); // 6a6c40: push eax
        R.push((R.eax >>> 0)); // 6a6c41: push eax
        R.push((R.ecx >>> 0)); // 6a6c42: push ecx
        R.push((R.ecx >>> 0)); // 6a6c43: push ecx
        R.push(0xa0f694); // 6a6c44: push 0xa0f694
        pc = 0x6a7c7f; continue; // 6a6c49: jmp 0x6a7c7f
      case 0x6a6c4e:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6c4e: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6c54: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6c55: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6c5a: test eax, eax
        if (R.zf) { pc = 0x6a6c86; continue; } // 6a6c5c: je 0x6a6c86
        pc = 0x6a6c5e; continue;
      case 0x6a6c5e:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6c5e: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6c65: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6c69: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6c6d: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6c70: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6c71: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6c78: push ecx
        R.push((R.edx >>> 0)); // 6a6c79: push edx
        R.push((R.eax >>> 0)); // 6a6c7a: push eax
        R.push((R.eax >>> 0)); // 6a6c7b: push eax
        R.push(0xa0f5f4); // 6a6c7c: push 0xa0f5f4
        pc = 0x6a7b56; continue; // 6a6c81: jmp 0x6a7b56
      case 0x6a6c86:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6c86: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6c8d: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6c91: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6c95: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6c98: add edx, 4
        R.push((R.esi >>> 0)); // 6a6c9b: push esi
        R.push((R.edx >>> 0)); // 6a6c9c: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a6c9d: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a6ca1: push edx
        R.push((R.eax >>> 0)); // 6a6ca2: push eax
        R.push((R.eax >>> 0)); // 6a6ca3: push eax
        R.push((R.ecx >>> 0)); // 6a6ca4: push ecx
        R.push((R.ecx >>> 0)); // 6a6ca5: push ecx
        R.push(0xa0f548); // 6a6ca6: push 0xa0f548
        pc = 0x6a7c7f; continue; // 6a6cab: jmp 0x6a7c7f
      case 0x6a6cb0:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6cb0: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6cb6: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6cb7: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6cbc: test eax, eax
        if (R.zf) { pc = 0x6a6ce8; continue; } // 6a6cbe: je 0x6a6ce8
        pc = 0x6a6cc0; continue;
      case 0x6a6cc0:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6cc0: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6cc7: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6ccb: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6ccf: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6cd2: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6cd3: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6cda: push ecx
        R.push((R.edx >>> 0)); // 6a6cdb: push edx
        R.push((R.eax >>> 0)); // 6a6cdc: push eax
        R.push((R.eax >>> 0)); // 6a6cdd: push eax
        R.push(0xa0f49c); // 6a6cde: push 0xa0f49c
        pc = 0x6a7b56; continue; // 6a6ce3: jmp 0x6a7b56
      case 0x6a6ce8:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6ce8: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6cef: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6cf3: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6cf7: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6cfa: add edx, 4
        R.push((R.esi >>> 0)); // 6a6cfd: push esi
        R.push((R.edx >>> 0)); // 6a6cfe: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a6cff: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a6d03: push edx
        R.push((R.eax >>> 0)); // 6a6d04: push eax
        R.push((R.eax >>> 0)); // 6a6d05: push eax
        R.push((R.ecx >>> 0)); // 6a6d06: push ecx
        R.push((R.ecx >>> 0)); // 6a6d07: push ecx
        R.push(0xa0f3f0); // 6a6d08: push 0xa0f3f0
        pc = 0x6a7c7f; continue; // 6a6d0d: jmp 0x6a7c7f
      case 0x6a6d12:
        R.sub((R.edi >>> 0), 0x810, 32); // 6a6d12: cmp edi, 0x810
        if (!R.cLE) { pc = 0x6a70df; continue; } // 6a6d18: jg 0x6a70df
        pc = 0x6a6d1e; continue;
      case 0x6a6d1e:
        if (R.zf) { pc = 0x6a7391; continue; } // 6a6d1e: je 0x6a7391
        pc = 0x6a6d24; continue;
      case 0x6a6d24:
        R.sub((R.edi >>> 0), 0x650, 32); // 6a6d24: cmp edi, 0x650
        if (!R.cLE) { pc = 0x6a6f34; continue; } // 6a6d2a: jg 0x6a6f34
        pc = 0x6a6d30; continue;
      case 0x6a6d30:
        if (R.zf) { pc = 0x6a6ed2; continue; } // 6a6d30: je 0x6a6ed2
        pc = 0x6a6d36; continue;
      case 0x6a6d36:
        R.eax = (((R.edi + -0x582) | 0)) | 0; // 6a6d36: lea eax, [edi - 0x582]
        R.sub((R.eax >>> 0), 0xc6, 32); // 6a6d3c: cmp eax, 0xc6
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a6d41: ja 0x6a708a
        pc = 0x6a6d47; continue;
      case 0x6a6d47:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a6d47: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6a8228_1u, 0x6a8228, 1, ((R.eax + 0x6a8228) | 0))) & 0xff) << 0)) | 0; // 6a6d49: mov cl, byte ptr [eax + 0x6a8228]
        pc = [0x6a6e94, 0x6a6e2a, 0x6a701c, 0x6a6dc8, 0x6a6d56, 0x6a708a][R.ecx >>> 0]; continue; // 6a6d4f: jmp dword ptr [ecx*4 + 0x6a8210]
      case 0x6a6d56:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6d56: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6d5c: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6d5d: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6d62: test eax, eax
        if (R.zf) { pc = 0x6a6d9e; continue; } // 6a6d64: je 0x6a6d9e
        pc = 0x6a6d66; continue;
      case 0x6a6d66:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6d66: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (R.m.u32(((R.esp + 0xd0c) | 0) >>> 0)) | 0; // 6a6d6d: mov edx, dword ptr [esp + 0xd0c]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6d74: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6d78: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6d7b: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a6d7c: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6a6d80: push edx
        R.push((R.ecx >>> 0)); // 6a6d81: push ecx
        R.push((R.eax >>> 0)); // 6a6d82: push eax
        R.push((R.eax >>> 0)); // 6a6d83: push eax
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 6a6d84: lea edx, [esp + 0xf0]
        R.push(0xa0f350); // 6a6d8b: push 0xa0f350
        R.push((R.edx >>> 0)); // 6a6d90: push edx
        R.call(0x66f4e0, { n: 7, thisEcx: false, calleeClean: false }); // 6a6d91: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6a6d96: add esp, 0x1c
        pc = 0x6a7c8f; continue; // 6a6d99: jmp 0x6a7c8f
      case 0x6a6d9e:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6d9e: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6da5: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6da9: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6dad: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6db0: add edx, 4
        R.push((R.esi >>> 0)); // 6a6db3: push esi
        R.push((R.edx >>> 0)); // 6a6db4: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a6db5: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a6db9: push edx
        R.push((R.eax >>> 0)); // 6a6dba: push eax
        R.push((R.eax >>> 0)); // 6a6dbb: push eax
        R.push((R.ecx >>> 0)); // 6a6dbc: push ecx
        R.push((R.ecx >>> 0)); // 6a6dbd: push ecx
        R.push(0xa0f2a0); // 6a6dbe: push 0xa0f2a0
        pc = 0x6a7c7f; continue; // 6a6dc3: jmp 0x6a7c7f
      case 0x6a6dc8:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6dc8: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6dce: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6dcf: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6dd4: test eax, eax
        if (R.zf) { pc = 0x6a6e00; continue; } // 6a6dd6: je 0x6a6e00
        pc = 0x6a6dd8; continue;
      case 0x6a6dd8:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6dd8: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6ddf: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6de3: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6de7: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6dea: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6deb: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6df2: push ecx
        R.push((R.edx >>> 0)); // 6a6df3: push edx
        R.push((R.eax >>> 0)); // 6a6df4: push eax
        R.push((R.eax >>> 0)); // 6a6df5: push eax
        R.push(0xa0f204); // 6a6df6: push 0xa0f204
        pc = 0x6a7b56; continue; // 6a6dfb: jmp 0x6a7b56
      case 0x6a6e00:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6e00: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6e07: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6e0b: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6e0f: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6e12: add edx, 4
        R.push((R.esi >>> 0)); // 6a6e15: push esi
        R.push((R.edx >>> 0)); // 6a6e16: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a6e17: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a6e1b: push edx
        R.push((R.eax >>> 0)); // 6a6e1c: push eax
        R.push((R.eax >>> 0)); // 6a6e1d: push eax
        R.push((R.ecx >>> 0)); // 6a6e1e: push ecx
        R.push((R.ecx >>> 0)); // 6a6e1f: push ecx
        R.push(0xa0f164); // 6a6e20: push 0xa0f164
        pc = 0x6a7c7f; continue; // 6a6e25: jmp 0x6a7c7f
      case 0x6a6e2a:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6e2a: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6e30: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6e31: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6e36: test eax, eax
        if (R.zf) { pc = 0x6a6e62; continue; } // 6a6e38: je 0x6a6e62
        pc = 0x6a6e3a; continue;
      case 0x6a6e3a:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6e3a: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6e41: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6e45: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6e49: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6e4c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6e4d: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6e54: push ecx
        R.push((R.edx >>> 0)); // 6a6e55: push edx
        R.push((R.eax >>> 0)); // 6a6e56: push eax
        R.push((R.eax >>> 0)); // 6a6e57: push eax
        R.push(0xa0f0bc); // 6a6e58: push 0xa0f0bc
        pc = 0x6a7b56; continue; // 6a6e5d: jmp 0x6a7b56
      case 0x6a6e62:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6e62: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6e69: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6e6d: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6e71: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6e74: add edx, 4
        R.push((R.esi >>> 0)); // 6a6e77: push esi
        R.push((R.edx >>> 0)); // 6a6e78: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a6e79: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a6e80: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a6e81: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a6e85: push edx
        R.push((R.eax >>> 0)); // 6a6e86: push eax
        R.push((R.eax >>> 0)); // 6a6e87: push eax
        R.push((R.ecx >>> 0)); // 6a6e88: push ecx
        R.push((R.ecx >>> 0)); // 6a6e89: push ecx
        R.push(0xa0efec); // 6a6e8a: push 0xa0efec
        pc = 0x6a796a; continue; // 6a6e8f: jmp 0x6a796a
      case 0x6a6e94:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6e94: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6e9a: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6e9b: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6ea0: test eax, eax
        if (!R.zf) { pc = 0x6a6c5e; continue; } // 6a6ea2: jne 0x6a6c5e
        pc = 0x6a6ea8; continue;
      case 0x6a6ea8:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6ea8: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6eaf: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6eb3: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6eb7: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6eba: add edx, 4
        R.push((R.esi >>> 0)); // 6a6ebd: push esi
        R.push((R.edx >>> 0)); // 6a6ebe: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a6ebf: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a6ec3: push edx
        R.push((R.eax >>> 0)); // 6a6ec4: push eax
        R.push((R.eax >>> 0)); // 6a6ec5: push eax
        R.push((R.ecx >>> 0)); // 6a6ec6: push ecx
        R.push((R.ecx >>> 0)); // 6a6ec7: push ecx
        R.push(0xa0ef3c); // 6a6ec8: push 0xa0ef3c
        pc = 0x6a7c7f; continue; // 6a6ecd: jmp 0x6a7c7f
      case 0x6a6ed2:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6ed2: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6ed8: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6ed9: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6ede: test eax, eax
        if (R.zf) { pc = 0x6a6f0a; continue; } // 6a6ee0: je 0x6a6f0a
        pc = 0x6a6ee2; continue;
      case 0x6a6ee2:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6ee2: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6ee9: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6eed: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6ef1: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6ef4: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6ef5: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6efc: push ecx
        R.push((R.edx >>> 0)); // 6a6efd: push edx
        R.push((R.eax >>> 0)); // 6a6efe: push eax
        R.push((R.eax >>> 0)); // 6a6eff: push eax
        R.push(0xa0ee98); // 6a6f00: push 0xa0ee98
        pc = 0x6a7b56; continue; // 6a6f05: jmp 0x6a7b56
      case 0x6a6f0a:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6f0a: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6f11: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6f15: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6f19: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6f1c: add edx, 4
        R.push((R.esi >>> 0)); // 6a6f1f: push esi
        R.push((R.edx >>> 0)); // 6a6f20: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a6f21: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a6f25: push edx
        R.push((R.eax >>> 0)); // 6a6f26: push eax
        R.push((R.eax >>> 0)); // 6a6f27: push eax
        R.push((R.ecx >>> 0)); // 6a6f28: push ecx
        R.push((R.ecx >>> 0)); // 6a6f29: push ecx
        R.push(0xa0ede4); // 6a6f2a: push 0xa0ede4
        pc = 0x6a7c7f; continue; // 6a6f2f: jmp 0x6a7c7f
      case 0x6a6f34:
        R.sub((R.edi >>> 0), 0x6a0, 32); // 6a6f34: cmp edi, 0x6a0
        if (!R.cLE) { pc = 0x6a707e; continue; } // 6a6f3a: jg 0x6a707e
        pc = 0x6a6f40; continue;
      case 0x6a6f40:
        if (R.zf) { pc = 0x6a701c; continue; } // 6a6f40: je 0x6a701c
        pc = 0x6a6f46; continue;
      case 0x6a6f46:
        R.eax = ((R.edi >>> 0)) | 0; // 6a6f46: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), 0x660, 32)) | 0; // 6a6f48: sub eax, 0x660
        if (R.zf) { pc = 0x6a6fba; continue; } // 6a6f4d: je 0x6a6fba
        pc = 0x6a6f4f; continue;
      case 0x6a6f4f:
        R.eax = (R.sub((R.eax >>> 0), 0x28, 32)) | 0; // 6a6f4f: sub eax, 0x28
        if (!R.zf) { pc = 0x6a708a; continue; } // 6a6f52: jne 0x6a708a
        pc = 0x6a6f58; continue;
      case 0x6a6f58:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6f58: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6f5e: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6f5f: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6f64: test eax, eax
        if (R.zf) { pc = 0x6a6f90; continue; } // 6a6f66: je 0x6a6f90
        pc = 0x6a6f68; continue;
      case 0x6a6f68:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6f68: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6f6f: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6f73: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6f77: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6f7a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6f7b: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6f82: push ecx
        R.push((R.edx >>> 0)); // 6a6f83: push edx
        R.push((R.eax >>> 0)); // 6a6f84: push eax
        R.push((R.eax >>> 0)); // 6a6f85: push eax
        R.push(0xa0ed4c); // 6a6f86: push 0xa0ed4c
        pc = 0x6a7b56; continue; // 6a6f8b: jmp 0x6a7b56
      case 0x6a6f90:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6f90: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6f97: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6f9b: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a6f9f: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a6fa2: add edx, 4
        R.push((R.esi >>> 0)); // 6a6fa5: push esi
        R.push((R.edx >>> 0)); // 6a6fa6: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a6fa7: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a6fab: push edx
        R.push((R.eax >>> 0)); // 6a6fac: push eax
        R.push((R.eax >>> 0)); // 6a6fad: push eax
        R.push((R.ecx >>> 0)); // 6a6fae: push ecx
        R.push((R.ecx >>> 0)); // 6a6faf: push ecx
        R.push(0xa0ecac); // 6a6fb0: push 0xa0ecac
        pc = 0x6a7c7f; continue; // 6a6fb5: jmp 0x6a7c7f
      case 0x6a6fba:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a6fba: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a6fc0: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a6fc1: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a6fc6: test eax, eax
        if (R.zf) { pc = 0x6a6ff2; continue; } // 6a6fc8: je 0x6a6ff2
        pc = 0x6a6fca; continue;
      case 0x6a6fca:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6fca: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a6fd1: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6fd5: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a6fd9: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a6fdc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a6fdd: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a6fe4: push ecx
        R.push((R.edx >>> 0)); // 6a6fe5: push edx
        R.push((R.eax >>> 0)); // 6a6fe6: push eax
        R.push((R.eax >>> 0)); // 6a6fe7: push eax
        R.push(0xa0ec04); // 6a6fe8: push 0xa0ec04
        pc = 0x6a7b56; continue; // 6a6fed: jmp 0x6a7b56
      case 0x6a6ff2:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a6ff2: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6ff9: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a6ffd: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7001: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7004: add edx, 4
        R.push((R.esi >>> 0)); // 6a7007: push esi
        R.push((R.edx >>> 0)); // 6a7008: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a7009: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a700d: push edx
        R.push((R.eax >>> 0)); // 6a700e: push eax
        R.push((R.eax >>> 0)); // 6a700f: push eax
        R.push((R.ecx >>> 0)); // 6a7010: push ecx
        R.push((R.ecx >>> 0)); // 6a7011: push ecx
        R.push(0xa0eb54); // 6a7012: push 0xa0eb54
        pc = 0x6a7c7f; continue; // 6a7017: jmp 0x6a7c7f
      case 0x6a701c:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a701c: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7022: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7023: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7028: test eax, eax
        if (R.zf) { pc = 0x6a7054; continue; } // 6a702a: je 0x6a7054
        pc = 0x6a702c; continue;
      case 0x6a702c:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a702c: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a7033: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7037: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a703b: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a703e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a703f: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a7046: push ecx
        R.push((R.edx >>> 0)); // 6a7047: push edx
        R.push((R.eax >>> 0)); // 6a7048: push eax
        R.push((R.eax >>> 0)); // 6a7049: push eax
        R.push(0xa0eab4); // 6a704a: push 0xa0eab4
        pc = 0x6a7b56; continue; // 6a704f: jmp 0x6a7b56
      case 0x6a7054:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7054: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a705b: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a705f: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7063: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7066: add edx, 4
        R.push((R.esi >>> 0)); // 6a7069: push esi
        R.push((R.edx >>> 0)); // 6a706a: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a706b: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a706f: push edx
        R.push((R.eax >>> 0)); // 6a7070: push eax
        R.push((R.eax >>> 0)); // 6a7071: push eax
        R.push((R.ecx >>> 0)); // 6a7072: push ecx
        R.push((R.ecx >>> 0)); // 6a7073: push ecx
        R.push(0xa0ea10); // 6a7074: push 0xa0ea10
        pc = 0x6a7c7f; continue; // 6a7079: jmp 0x6a7c7f
      case 0x6a707e:
        R.sub((R.edi >>> 0), 0x808, 32); // 6a707e: cmp edi, 0x808
        if (R.zf) { pc = 0x6a718b; continue; } // 6a7084: je 0x6a718b
        pc = 0x6a708a; continue;
      case 0x6a708a:
        R.logic((R.edi >>> 0) & 0x800, 32); // 6a708a: test edi, 0x800
        if (R.zf) { pc = 0x6a7fd3; continue; } // 6a7090: je 0x6a7fd3
        pc = 0x6a7096; continue;
      case 0x6a7096:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7096: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a709d: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a70a1: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a70a5: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a70a8: add edx, 4
        R.push((R.esi >>> 0)); // 6a70ab: push esi
        R.push((R.edx >>> 0)); // 6a70ac: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a70ad: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a70b4: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a70b5: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a70b9: push edx
        R.push((R.eax >>> 0)); // 6a70ba: push eax
        R.push((R.eax >>> 0)); // 6a70bb: push eax
        R.push((R.ecx >>> 0)); // 6a70bc: push ecx
        R.push((R.ecx >>> 0)); // 6a70bd: push ecx
        R.push(0xa0e94c); // 6a70be: push 0xa0e94c
        R.push(0xde1f64); // 6a70c3: push 0xde1f64
        R.call(0x66f4e0, { n: 10, thisEcx: false, calleeClean: false }); // 6a70c8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 6a70cd: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6a70d0: xor eax, eax
        R.edi = (R.pop()) | 0; // 6a70d2: pop edi
        R.esi = (R.pop()) | 0; // 6a70d3: pop esi
        R.ebp = (R.pop()) | 0; // 6a70d4: pop ebp
        R.ebx = (R.pop()) | 0; // 6a70d5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xce8, 32)) | 0; // 6a70d6: add esp, 0xce8
        return R.ret(15); // 6a70dc: ret 0x3c
      case 0x6a70df:
        R.sub((R.edi >>> 0), 0x888, 32); // 6a70df: cmp edi, 0x888
        if (!R.cLE) { pc = 0x6a7107; continue; } // 6a70e5: jg 0x6a7107
        pc = 0x6a70e7; continue;
      case 0x6a70e7:
        if (R.zf) { pc = 0x6a73c3; continue; } // 6a70e7: je 0x6a73c3
        pc = 0x6a70ed; continue;
      case 0x6a70ed:
        R.eax = (((R.edi + -0x820) | 0)) | 0; // 6a70ed: lea eax, [edi - 0x820]
        R.sub((R.eax >>> 0), 0x40, 32); // 6a70f3: cmp eax, 0x40
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a70f6: ja 0x6a708a
        pc = 0x6a70f8; continue;
      case 0x6a70f8:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a70f8: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6a8304_1u, 0x6a8304, 1, ((R.eax + 0x6a8304) | 0))) & 0xff) << 0)) | 0; // 6a70fa: mov cl, byte ptr [eax + 0x6a8304]
        pc = [0x6a72f5, 0x6a7211, 0x6a7327, 0x6a728b, 0x6a708a][R.ecx >>> 0]; continue; // 6a7100: jmp dword ptr [ecx*4 + 0x6a82f0]
      case 0x6a7107:
        R.eax = (((R.edi + -0x890) | 0)) | 0; // 6a7107: lea eax, [edi - 0x890]
        R.sub((R.eax >>> 0), 0xf8, 32); // 6a710d: cmp eax, 0xf8
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a7112: ja 0x6a708a
        pc = 0x6a7118; continue;
      case 0x6a7118:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6a7118: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6a835c_1u, 0x6a835c, 1, ((R.eax + 0x6a835c) | 0))) & 0xff) << 0)) | 0; // 6a711a: mov dl, byte ptr [eax + 0x6a835c]
        pc = [0x6a74bb, 0x6a7451, 0x6a7127, 0x6a7159, 0x6a708a][R.edx >>> 0]; continue; // 6a7120: jmp dword ptr [edx*4 + 0x6a8348]
      case 0x6a7127:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7127: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a712e: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7132: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7136: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7139: add edx, 4
        R.push((R.esi >>> 0)); // 6a713c: push esi
        R.push((R.edx >>> 0)); // 6a713d: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a713e: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7145: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7146: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a714a: push edx
        R.push((R.eax >>> 0)); // 6a714b: push eax
        R.push((R.eax >>> 0)); // 6a714c: push eax
        R.push((R.ecx >>> 0)); // 6a714d: push ecx
        R.push((R.ecx >>> 0)); // 6a714e: push ecx
        R.push(0xa0e86c); // 6a714f: push 0xa0e86c
        pc = 0x6a796a; continue; // 6a7154: jmp 0x6a796a
      case 0x6a7159:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7159: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7160: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7164: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7168: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a716b: add edx, 4
        R.push((R.esi >>> 0)); // 6a716e: push esi
        R.push((R.edx >>> 0)); // 6a716f: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7170: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7177: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7178: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a717c: push edx
        R.push((R.eax >>> 0)); // 6a717d: push eax
        R.push((R.eax >>> 0)); // 6a717e: push eax
        R.push((R.ecx >>> 0)); // 6a717f: push ecx
        R.push((R.ecx >>> 0)); // 6a7180: push ecx
        R.push(0xa0e790); // 6a7181: push 0xa0e790
        pc = 0x6a796a; continue; // 6a7186: jmp 0x6a796a
      case 0x6a718b:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a718b: mov edx, dword ptr [esp + 0xd00]
        R.ecx = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7192: movsx ecx, byte ptr [esi + 0x52]
        R.eax = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7196: movsx eax, byte ptr [edx + 0x37]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a719a: add edx, 4
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a719d: add esi, 0x38
        R.push((R.edx >>> 0)); // 6a71a0: push edx
        R.edx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a71a1: mov edx, dword ptr [esp + 0xd10]
        R.push((R.esi >>> 0)); // 6a71a8: push esi
        R.push((R.edx >>> 0)); // 6a71a9: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a71aa: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a71ae: push edx
        R.push((R.eax >>> 0)); // 6a71af: push eax
        R.push((R.eax >>> 0)); // 6a71b0: push eax
        R.push((R.ecx >>> 0)); // 6a71b1: push ecx
        R.push((R.ecx >>> 0)); // 6a71b2: push ecx
        R.push(0xa0e6cc); // 6a71b3: push 0xa0e6cc
        pc = 0x6a796a; continue; // 6a71b8: jmp 0x6a796a
      case 0x6a71bd:
        R.sub((R.edi >>> 0), 0x1088, 32); // 6a71bd: cmp edi, 0x1088
        if (!R.cLE) { pc = 0x6a75be; continue; } // 6a71c3: jg 0x6a75be
        pc = 0x6a71c9; continue;
      case 0x6a71c9:
        if (R.zf) { pc = 0x6a7a18; continue; } // 6a71c9: je 0x6a7a18
        pc = 0x6a71cf; continue;
      case 0x6a71cf:
        R.sub((R.edi >>> 0), 0x1008, 32); // 6a71cf: cmp edi, 0x1008
        if (!R.cLE) { pc = 0x6a75a0; continue; } // 6a71d5: jg 0x6a75a0
        pc = 0x6a71db; continue;
      case 0x6a71db:
        if (R.zf) { pc = 0x6a7536; continue; } // 6a71db: je 0x6a7536
        pc = 0x6a71e1; continue;
      case 0x6a71e1:
        R.sub((R.edi >>> 0), 0xa88, 32); // 6a71e1: cmp edi, 0xa88
        if (!R.cLE) { pc = 0x6a742d; continue; } // 6a71e7: jg 0x6a742d
        pc = 0x6a71ed; continue;
      case 0x6a71ed:
        if (R.zf) { pc = 0x6a73c3; continue; } // 6a71ed: je 0x6a73c3
        pc = 0x6a71f3; continue;
      case 0x6a71f3:
        R.eax = (((R.edi + -0xa10) | 0)) | 0; // 6a71f3: lea eax, [edi - 0xa10]
        R.sub((R.eax >>> 0), 0x50, 32); // 6a71f9: cmp eax, 0x50
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a71fc: ja 0x6a708a
        pc = 0x6a7202; continue;
      case 0x6a7202:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a7202: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6a8470_1u, 0x6a8470, 1, ((R.eax + 0x6a8470) | 0))) & 0xff) << 0)) | 0; // 6a7204: mov cl, byte ptr [eax + 0x6a8470]
        pc = [0x6a7391, 0x6a72f5, 0x6a7211, 0x6a7327, 0x6a728b, 0x6a708a][R.ecx >>> 0]; continue; // 6a720a: jmp dword ptr [ecx*4 + 0x6a8458]
      case 0x6a7211:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7211: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7217: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7218: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a721d: test eax, eax
        if (R.zf) { pc = 0x6a7259; continue; } // 6a721f: je 0x6a7259
        pc = 0x6a7221; continue;
      case 0x6a7221:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7221: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (R.m.u32(((R.esp + 0xd0c) | 0) >>> 0)) | 0; // 6a7228: mov edx, dword ptr [esp + 0xd0c]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a722f: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7233: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7236: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a7237: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6a723b: push edx
        R.push((R.ecx >>> 0)); // 6a723c: push ecx
        R.push((R.eax >>> 0)); // 6a723d: push eax
        R.push((R.eax >>> 0)); // 6a723e: push eax
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 6a723f: lea edx, [esp + 0xf0]
        R.push(0xa0e62c); // 6a7246: push 0xa0e62c
        R.push((R.edx >>> 0)); // 6a724b: push edx
        R.call(0x66f4e0, { n: 7, thisEcx: false, calleeClean: false }); // 6a724c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6a7251: add esp, 0x1c
        pc = 0x6a7c8f; continue; // 6a7254: jmp 0x6a7c8f
      case 0x6a7259:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7259: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7260: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7264: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7268: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a726b: add edx, 4
        R.push((R.esi >>> 0)); // 6a726e: push esi
        R.push((R.edx >>> 0)); // 6a726f: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7270: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7277: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7278: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a727c: push edx
        R.push((R.eax >>> 0)); // 6a727d: push eax
        R.push((R.eax >>> 0)); // 6a727e: push eax
        R.push((R.ecx >>> 0)); // 6a727f: push ecx
        R.push((R.ecx >>> 0)); // 6a7280: push ecx
        R.push(0xa0e55c); // 6a7281: push 0xa0e55c
        pc = 0x6a796a; continue; // 6a7286: jmp 0x6a796a
      case 0x6a728b:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a728b: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7291: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7292: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7297: test eax, eax
        if (R.zf) { pc = 0x6a72c3; continue; } // 6a7299: je 0x6a72c3
        pc = 0x6a729b; continue;
      case 0x6a729b:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a729b: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a72a2: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a72a6: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a72aa: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a72ad: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a72ae: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a72b5: push ecx
        R.push((R.edx >>> 0)); // 6a72b6: push edx
        R.push((R.eax >>> 0)); // 6a72b7: push eax
        R.push((R.eax >>> 0)); // 6a72b8: push eax
        R.push(0xa0e4c8); // 6a72b9: push 0xa0e4c8
        pc = 0x6a7b56; continue; // 6a72be: jmp 0x6a7b56
      case 0x6a72c3:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a72c3: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a72ca: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a72ce: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a72d2: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a72d5: add edx, 4
        R.push((R.esi >>> 0)); // 6a72d8: push esi
        R.push((R.edx >>> 0)); // 6a72d9: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a72da: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a72e1: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a72e2: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a72e6: push edx
        R.push((R.eax >>> 0)); // 6a72e7: push eax
        R.push((R.eax >>> 0)); // 6a72e8: push eax
        R.push((R.ecx >>> 0)); // 6a72e9: push ecx
        R.push((R.ecx >>> 0)); // 6a72ea: push ecx
        R.push(0xa0e404); // 6a72eb: push 0xa0e404
        pc = 0x6a796a; continue; // 6a72f0: jmp 0x6a796a
      case 0x6a72f5:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a72f5: mov edx, dword ptr [esp + 0xd00]
        R.ecx = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a72fc: movsx ecx, byte ptr [esi + 0x52]
        R.eax = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7300: movsx eax, byte ptr [edx + 0x37]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7304: add edx, 4
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7307: add esi, 0x38
        R.push((R.edx >>> 0)); // 6a730a: push edx
        R.edx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a730b: mov edx, dword ptr [esp + 0xd10]
        R.push((R.esi >>> 0)); // 6a7312: push esi
        R.push((R.edx >>> 0)); // 6a7313: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7314: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7318: push edx
        R.push((R.eax >>> 0)); // 6a7319: push eax
        R.push((R.eax >>> 0)); // 6a731a: push eax
        R.push((R.ecx >>> 0)); // 6a731b: push ecx
        R.push((R.ecx >>> 0)); // 6a731c: push ecx
        R.push(0xa0e350); // 6a731d: push 0xa0e350
        pc = 0x6a796a; continue; // 6a7322: jmp 0x6a796a
      case 0x6a7327:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7327: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a732d: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a732e: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7333: test eax, eax
        if (R.zf) { pc = 0x6a735f; continue; } // 6a7335: je 0x6a735f
        pc = 0x6a7337; continue;
      case 0x6a7337:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7337: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a733e: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7342: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7346: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7349: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a734a: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a7351: push ecx
        R.push((R.edx >>> 0)); // 6a7352: push edx
        R.push((R.eax >>> 0)); // 6a7353: push eax
        R.push((R.eax >>> 0)); // 6a7354: push eax
        R.push(0xa0e2c8); // 6a7355: push 0xa0e2c8
        pc = 0x6a7b56; continue; // 6a735a: jmp 0x6a7b56
      case 0x6a735f:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a735f: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7366: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a736a: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a736e: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7371: add edx, 4
        R.push((R.esi >>> 0)); // 6a7374: push esi
        R.push((R.edx >>> 0)); // 6a7375: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7376: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a737d: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a737e: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7382: push edx
        R.push((R.eax >>> 0)); // 6a7383: push eax
        R.push((R.eax >>> 0)); // 6a7384: push eax
        R.push((R.ecx >>> 0)); // 6a7385: push ecx
        R.push((R.ecx >>> 0)); // 6a7386: push ecx
        R.push(0xa0e210); // 6a7387: push 0xa0e210
        pc = 0x6a796a; continue; // 6a738c: jmp 0x6a796a
      case 0x6a7391:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7391: mov edx, dword ptr [esp + 0xd00]
        R.ecx = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7398: movsx ecx, byte ptr [esi + 0x52]
        R.eax = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a739c: movsx eax, byte ptr [edx + 0x37]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a73a0: add edx, 4
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a73a3: add esi, 0x38
        R.push((R.edx >>> 0)); // 6a73a6: push edx
        R.edx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a73a7: mov edx, dword ptr [esp + 0xd10]
        R.push((R.esi >>> 0)); // 6a73ae: push esi
        R.push((R.edx >>> 0)); // 6a73af: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a73b0: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a73b4: push edx
        R.push((R.eax >>> 0)); // 6a73b5: push eax
        R.push((R.eax >>> 0)); // 6a73b6: push eax
        R.push((R.ecx >>> 0)); // 6a73b7: push ecx
        R.push((R.ecx >>> 0)); // 6a73b8: push ecx
        R.push(0xa0e168); // 6a73b9: push 0xa0e168
        pc = 0x6a796a; continue; // 6a73be: jmp 0x6a796a
      case 0x6a73c3:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a73c3: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a73c9: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a73ca: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a73cf: test eax, eax
        if (R.zf) { pc = 0x6a73fb; continue; } // 6a73d1: je 0x6a73fb
        pc = 0x6a73d3; continue;
      case 0x6a73d3:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a73d3: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a73da: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a73de: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a73e2: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a73e5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a73e6: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a73ed: push ecx
        R.push((R.edx >>> 0)); // 6a73ee: push edx
        R.push((R.eax >>> 0)); // 6a73ef: push eax
        R.push((R.eax >>> 0)); // 6a73f0: push eax
        R.push(0xa0e0d0); // 6a73f1: push 0xa0e0d0
        pc = 0x6a7b56; continue; // 6a73f6: jmp 0x6a7b56
      case 0x6a73fb:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a73fb: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7402: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7406: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a740a: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a740d: add edx, 4
        R.push((R.esi >>> 0)); // 6a7410: push esi
        R.push((R.edx >>> 0)); // 6a7411: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7412: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7419: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a741a: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a741e: push edx
        R.push((R.eax >>> 0)); // 6a741f: push eax
        R.push((R.eax >>> 0)); // 6a7420: push eax
        R.push((R.ecx >>> 0)); // 6a7421: push ecx
        R.push((R.ecx >>> 0)); // 6a7422: push ecx
        R.push(0xa0e008); // 6a7423: push 0xa0e008
        pc = 0x6a796a; continue; // 6a7428: jmp 0x6a796a
      case 0x6a742d:
        R.sub((R.edi >>> 0), 0x1001, 32); // 6a742d: cmp edi, 0x1001
        if (!R.cLE) { pc = 0x6a7525; continue; } // 6a7433: jg 0x6a7525
        pc = 0x6a7439; continue;
      case 0x6a7439:
        if (R.zf) { pc = 0x6a7905; continue; } // 6a7439: je 0x6a7905
        pc = 0x6a743f; continue;
      case 0x6a743f:
        R.eax = ((R.edi >>> 0)) | 0; // 6a743f: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), 0xa90, 32)) | 0; // 6a7441: sub eax, 0xa90
        if (R.zf) { pc = 0x6a74bb; continue; } // 6a7446: je 0x6a74bb
        pc = 0x6a7448; continue;
      case 0x6a7448:
        R.eax = (R.sub((R.eax >>> 0), 0x10, 32)) | 0; // 6a7448: sub eax, 0x10
        if (!R.zf) { pc = 0x6a708a; continue; } // 6a744b: jne 0x6a708a
        pc = 0x6a7451; continue;
      case 0x6a7451:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7451: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7457: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7458: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a745d: test eax, eax
        if (R.zf) { pc = 0x6a7489; continue; } // 6a745f: je 0x6a7489
        pc = 0x6a7461; continue;
      case 0x6a7461:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7461: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a7468: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a746c: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7470: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7473: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a7474: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a747b: push ecx
        R.push((R.edx >>> 0)); // 6a747c: push edx
        R.push((R.eax >>> 0)); // 6a747d: push eax
        R.push((R.eax >>> 0)); // 6a747e: push eax
        R.push(0xa0df7c); // 6a747f: push 0xa0df7c
        pc = 0x6a7b56; continue; // 6a7484: jmp 0x6a7b56
      case 0x6a7489:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7489: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7490: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7494: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7498: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a749b: add edx, 4
        R.push((R.esi >>> 0)); // 6a749e: push esi
        R.push((R.edx >>> 0)); // 6a749f: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a74a0: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a74a7: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a74a8: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a74ac: push edx
        R.push((R.eax >>> 0)); // 6a74ad: push eax
        R.push((R.eax >>> 0)); // 6a74ae: push eax
        R.push((R.ecx >>> 0)); // 6a74af: push ecx
        R.push((R.ecx >>> 0)); // 6a74b0: push ecx
        R.push(0xa0dec0); // 6a74b1: push 0xa0dec0
        pc = 0x6a796a; continue; // 6a74b6: jmp 0x6a796a
      case 0x6a74bb:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a74bb: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a74c1: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a74c2: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a74c7: test eax, eax
        if (R.zf) { pc = 0x6a74f3; continue; } // 6a74c9: je 0x6a74f3
        pc = 0x6a74cb; continue;
      case 0x6a74cb:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a74cb: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a74d2: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a74d6: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a74da: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a74dd: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a74de: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a74e5: push ecx
        R.push((R.edx >>> 0)); // 6a74e6: push edx
        R.push((R.eax >>> 0)); // 6a74e7: push eax
        R.push((R.eax >>> 0)); // 6a74e8: push eax
        R.push(0xa0de38); // 6a74e9: push 0xa0de38
        pc = 0x6a7b56; continue; // 6a74ee: jmp 0x6a7b56
      case 0x6a74f3:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a74f3: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a74fa: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a74fe: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7502: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7505: add edx, 4
        R.push((R.esi >>> 0)); // 6a7508: push esi
        R.push((R.edx >>> 0)); // 6a7509: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a750a: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7511: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7512: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7516: push edx
        R.push((R.eax >>> 0)); // 6a7517: push eax
        R.push((R.eax >>> 0)); // 6a7518: push eax
        R.push((R.ecx >>> 0)); // 6a7519: push ecx
        R.push((R.ecx >>> 0)); // 6a751a: push ecx
        R.push(0xa0dd88); // 6a751b: push 0xa0dd88
        pc = 0x6a796a; continue; // 6a7520: jmp 0x6a796a
      case 0x6a7525:
        R.sub((R.edi >>> 0), 0x1002, 32); // 6a7525: cmp edi, 0x1002
        if (R.zf) { pc = 0x6a7802; continue; } // 6a752b: je 0x6a7802
        pc = 0x6a7531; continue;
      case 0x6a7531:
        pc = 0x6a708a; continue; // 6a7531: jmp 0x6a708a
      case 0x6a7536:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7536: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a753c: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a753d: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7542: test eax, eax
        if (R.zf) { pc = 0x6a756e; continue; } // 6a7544: je 0x6a756e
        pc = 0x6a7546; continue;
      case 0x6a7546:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7546: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a754d: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7551: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7555: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7558: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a7559: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a7560: push ecx
        R.push((R.edx >>> 0)); // 6a7561: push edx
        R.push((R.eax >>> 0)); // 6a7562: push eax
        R.push((R.eax >>> 0)); // 6a7563: push eax
        R.push(0xa0dcd4); // 6a7564: push 0xa0dcd4
        pc = 0x6a7b56; continue; // 6a7569: jmp 0x6a7b56
      case 0x6a756e:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a756e: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7575: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7579: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a757d: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7580: add edx, 4
        R.push((R.esi >>> 0)); // 6a7583: push esi
        R.push((R.edx >>> 0)); // 6a7584: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7585: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a758c: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a758d: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7591: push edx
        R.push((R.eax >>> 0)); // 6a7592: push eax
        R.push((R.eax >>> 0)); // 6a7593: push eax
        R.push((R.ecx >>> 0)); // 6a7594: push ecx
        R.push((R.ecx >>> 0)); // 6a7595: push ecx
        R.push(0xa0dc08); // 6a7596: push 0xa0dc08
        pc = 0x6a796a; continue; // 6a759b: jmp 0x6a796a
      case 0x6a75a0:
        R.eax = (((R.edi + -0x1020) | 0)) | 0; // 6a75a0: lea eax, [edi - 0x1020]
        R.sub((R.eax >>> 0), 0x64, 32); // 6a75a6: cmp eax, 0x64
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a75a9: ja 0x6a708a
        pc = 0x6a75af; continue;
      case 0x6a75af:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a75af: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6a84ec_1u, 0x6a84ec, 1, ((R.eax + 0x6a84ec) | 0))) & 0xff) << 0)) | 0; // 6a75b1: mov cl, byte ptr [eax + 0x6a84ec]
        pc = [0x6a76c4, 0x6a7834, 0x6a7798, 0x6a772e, 0x6a75f0, 0x6a765a, 0x6a789e, 0x6a797f, 0x6a7b23, 0x6a708a][R.ecx >>> 0]; continue; // 6a75b7: jmp dword ptr [ecx*4 + 0x6a84c4]
      case 0x6a75be:
        R.sub((R.edi >>> 0), 0x1182, 32); // 6a75be: cmp edi, 0x1182
        if (!R.cLE) { pc = 0x6a79e6; continue; } // 6a75c4: jg 0x6a79e6
        pc = 0x6a75ca; continue;
      case 0x6a75ca:
        if (R.zf) { pc = 0x6a797f; continue; } // 6a75ca: je 0x6a797f
        pc = 0x6a75d0; continue;
      case 0x6a75d0:
        R.eax = (((R.edi + -0x10a0) | 0)) | 0; // 6a75d0: lea eax, [edi - 0x10a0]
        R.sub((R.eax >>> 0), 0xe1, 32); // 6a75d6: cmp eax, 0xe1
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a75db: ja 0x6a708a
        pc = 0x6a75e1; continue;
      case 0x6a75e1:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6a75e1: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6a8580_1u, 0x6a8580, 1, ((R.eax + 0x6a8580) | 0))) & 0xff) << 0)) | 0; // 6a75e3: mov dl, byte ptr [eax + 0x6a8580]
        pc = [0x6a7abc, 0x6a7905, 0x6a7802, 0x6a76c4, 0x6a7834, 0x6a7798, 0x6a772e, 0x6a75f0, 0x6a765a, 0x6a789e, 0x6a708a][R.edx >>> 0]; continue; // 6a75e9: jmp dword ptr [edx*4 + 0x6a8554]
      case 0x6a75f0:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a75f0: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a75f6: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a75f7: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a75fc: test eax, eax
        if (R.zf) { pc = 0x6a7628; continue; } // 6a75fe: je 0x6a7628
        pc = 0x6a7600; continue;
      case 0x6a7600:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7600: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a7607: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a760b: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a760f: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7612: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a7613: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a761a: push ecx
        R.push((R.edx >>> 0)); // 6a761b: push edx
        R.push((R.eax >>> 0)); // 6a761c: push eax
        R.push((R.eax >>> 0)); // 6a761d: push eax
        R.push(0xa0db68); // 6a761e: push 0xa0db68
        pc = 0x6a7b56; continue; // 6a7623: jmp 0x6a7b56
      case 0x6a7628:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7628: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a762f: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7633: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7637: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a763a: add edx, 4
        R.push((R.esi >>> 0)); // 6a763d: push esi
        R.push((R.edx >>> 0)); // 6a763e: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a763f: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7646: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7647: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a764b: push edx
        R.push((R.eax >>> 0)); // 6a764c: push eax
        R.push((R.eax >>> 0)); // 6a764d: push eax
        R.push((R.ecx >>> 0)); // 6a764e: push ecx
        R.push((R.ecx >>> 0)); // 6a764f: push ecx
        R.push(0xa0da90); // 6a7650: push 0xa0da90
        pc = 0x6a796a; continue; // 6a7655: jmp 0x6a796a
      case 0x6a765a:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a765a: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7660: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7661: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7666: test eax, eax
        if (R.zf) { pc = 0x6a7692; continue; } // 6a7668: je 0x6a7692
        pc = 0x6a766a; continue;
      case 0x6a766a:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a766a: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a7671: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7675: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7679: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a767c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a767d: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a7684: push ecx
        R.push((R.edx >>> 0)); // 6a7685: push edx
        R.push((R.eax >>> 0)); // 6a7686: push eax
        R.push((R.eax >>> 0)); // 6a7687: push eax
        R.push(0xa0d9dc); // 6a7688: push 0xa0d9dc
        pc = 0x6a7b56; continue; // 6a768d: jmp 0x6a7b56
      case 0x6a7692:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7692: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7699: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a769d: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a76a1: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a76a4: add edx, 4
        R.push((R.esi >>> 0)); // 6a76a7: push esi
        R.push((R.edx >>> 0)); // 6a76a8: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a76a9: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a76b0: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a76b1: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a76b5: push edx
        R.push((R.eax >>> 0)); // 6a76b6: push eax
        R.push((R.eax >>> 0)); // 6a76b7: push eax
        R.push((R.ecx >>> 0)); // 6a76b8: push ecx
        R.push((R.ecx >>> 0)); // 6a76b9: push ecx
        R.push(0xa0d908); // 6a76ba: push 0xa0d908
        pc = 0x6a796a; continue; // 6a76bf: jmp 0x6a796a
      case 0x6a76c4:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a76c4: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a76ca: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a76cb: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a76d0: test eax, eax
        if (R.zf) { pc = 0x6a76fc; continue; } // 6a76d2: je 0x6a76fc
        pc = 0x6a76d4; continue;
      case 0x6a76d4:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a76d4: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a76db: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a76df: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a76e3: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a76e6: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a76e7: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a76ee: push ecx
        R.push((R.edx >>> 0)); // 6a76ef: push edx
        R.push((R.eax >>> 0)); // 6a76f0: push eax
        R.push((R.eax >>> 0)); // 6a76f1: push eax
        R.push(0xa0d85c); // 6a76f2: push 0xa0d85c
        pc = 0x6a7b56; continue; // 6a76f7: jmp 0x6a7b56
      case 0x6a76fc:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a76fc: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7703: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7707: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a770b: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a770e: add edx, 4
        R.push((R.esi >>> 0)); // 6a7711: push esi
        R.push((R.edx >>> 0)); // 6a7712: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7713: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a771a: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a771b: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a771f: push edx
        R.push((R.eax >>> 0)); // 6a7720: push eax
        R.push((R.eax >>> 0)); // 6a7721: push eax
        R.push((R.ecx >>> 0)); // 6a7722: push ecx
        R.push((R.ecx >>> 0)); // 6a7723: push ecx
        R.push(0xa0d794); // 6a7724: push 0xa0d794
        pc = 0x6a796a; continue; // 6a7729: jmp 0x6a796a
      case 0x6a772e:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a772e: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7734: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7735: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a773a: test eax, eax
        if (R.zf) { pc = 0x6a7766; continue; } // 6a773c: je 0x6a7766
        pc = 0x6a773e; continue;
      case 0x6a773e:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a773e: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a7745: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7749: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a774d: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7750: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a7751: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a7758: push ecx
        R.push((R.edx >>> 0)); // 6a7759: push edx
        R.push((R.eax >>> 0)); // 6a775a: push eax
        R.push((R.eax >>> 0)); // 6a775b: push eax
        R.push(0xa0d6f0); // 6a775c: push 0xa0d6f0
        pc = 0x6a7b56; continue; // 6a7761: jmp 0x6a7b56
      case 0x6a7766:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7766: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a776d: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7771: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7775: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7778: add edx, 4
        R.push((R.esi >>> 0)); // 6a777b: push esi
        R.push((R.edx >>> 0)); // 6a777c: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a777d: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7784: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7785: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7789: push edx
        R.push((R.eax >>> 0)); // 6a778a: push eax
        R.push((R.eax >>> 0)); // 6a778b: push eax
        R.push((R.ecx >>> 0)); // 6a778c: push ecx
        R.push((R.ecx >>> 0)); // 6a778d: push ecx
        R.push(0xa0d624); // 6a778e: push 0xa0d624
        pc = 0x6a796a; continue; // 6a7793: jmp 0x6a796a
      case 0x6a7798:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7798: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a779e: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a779f: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a77a4: test eax, eax
        if (R.zf) { pc = 0x6a77d0; continue; } // 6a77a6: je 0x6a77d0
        pc = 0x6a77a8; continue;
      case 0x6a77a8:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a77a8: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a77af: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a77b3: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a77b7: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a77ba: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a77bb: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a77c2: push ecx
        R.push((R.edx >>> 0)); // 6a77c3: push edx
        R.push((R.eax >>> 0)); // 6a77c4: push eax
        R.push((R.eax >>> 0)); // 6a77c5: push eax
        R.push(0xa0d560); // 6a77c6: push 0xa0d560
        pc = 0x6a7b56; continue; // 6a77cb: jmp 0x6a7b56
      case 0x6a77d0:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a77d0: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a77d7: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a77db: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a77df: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a77e2: add edx, 4
        R.push((R.esi >>> 0)); // 6a77e5: push esi
        R.push((R.edx >>> 0)); // 6a77e6: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a77e7: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a77ee: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a77ef: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a77f3: push edx
        R.push((R.eax >>> 0)); // 6a77f4: push eax
        R.push((R.eax >>> 0)); // 6a77f5: push eax
        R.push((R.ecx >>> 0)); // 6a77f6: push ecx
        R.push((R.ecx >>> 0)); // 6a77f7: push ecx
        R.push(0xa0d490); // 6a77f8: push 0xa0d490
        pc = 0x6a796a; continue; // 6a77fd: jmp 0x6a796a
      case 0x6a7802:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7802: mov edx, dword ptr [esp + 0xd00]
        R.ecx = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7809: movsx ecx, byte ptr [esi + 0x52]
        R.eax = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a780d: movsx eax, byte ptr [edx + 0x37]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7811: add edx, 4
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7814: add esi, 0x38
        R.push((R.edx >>> 0)); // 6a7817: push edx
        R.edx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a7818: mov edx, dword ptr [esp + 0xd10]
        R.push((R.esi >>> 0)); // 6a781f: push esi
        R.push((R.edx >>> 0)); // 6a7820: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7821: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7825: push edx
        R.push((R.eax >>> 0)); // 6a7826: push eax
        R.push((R.eax >>> 0)); // 6a7827: push eax
        R.push((R.ecx >>> 0)); // 6a7828: push ecx
        R.push((R.ecx >>> 0)); // 6a7829: push ecx
        R.push(0xa0d3cc); // 6a782a: push 0xa0d3cc
        pc = 0x6a796a; continue; // 6a782f: jmp 0x6a796a
      case 0x6a7834:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7834: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a783a: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a783b: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7840: test eax, eax
        if (R.zf) { pc = 0x6a786c; continue; } // 6a7842: je 0x6a786c
        pc = 0x6a7844; continue;
      case 0x6a7844:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7844: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a784b: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a784f: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7853: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7856: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a7857: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a785e: push ecx
        R.push((R.edx >>> 0)); // 6a785f: push edx
        R.push((R.eax >>> 0)); // 6a7860: push eax
        R.push((R.eax >>> 0)); // 6a7861: push eax
        R.push(0xa0d314); // 6a7862: push 0xa0d314
        pc = 0x6a7b56; continue; // 6a7867: jmp 0x6a7b56
      case 0x6a786c:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a786c: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7873: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7877: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a787b: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a787e: add edx, 4
        R.push((R.esi >>> 0)); // 6a7881: push esi
        R.push((R.edx >>> 0)); // 6a7882: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7883: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a788a: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a788b: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a788f: push edx
        R.push((R.eax >>> 0)); // 6a7890: push eax
        R.push((R.eax >>> 0)); // 6a7891: push eax
        R.push((R.ecx >>> 0)); // 6a7892: push ecx
        R.push((R.ecx >>> 0)); // 6a7893: push ecx
        R.push(0xa0d244); // 6a7894: push 0xa0d244
        pc = 0x6a796a; continue; // 6a7899: jmp 0x6a796a
      case 0x6a789e:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a789e: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a78a4: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a78a5: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a78aa: test eax, eax
        if (R.zf) { pc = 0x6a78d6; continue; } // 6a78ac: je 0x6a78d6
        pc = 0x6a78ae; continue;
      case 0x6a78ae:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a78ae: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a78b5: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a78b9: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a78bd: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a78c0: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a78c1: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a78c8: push ecx
        R.push((R.edx >>> 0)); // 6a78c9: push edx
        R.push((R.eax >>> 0)); // 6a78ca: push eax
        R.push((R.eax >>> 0)); // 6a78cb: push eax
        R.push(0xa0d194); // 6a78cc: push 0xa0d194
        pc = 0x6a7b56; continue; // 6a78d1: jmp 0x6a7b56
      case 0x6a78d6:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a78d6: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a78dd: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a78e1: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a78e5: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a78e8: add edx, 4
        R.push((R.esi >>> 0)); // 6a78eb: push esi
        R.push((R.edx >>> 0)); // 6a78ec: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a78ed: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a78f4: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a78f5: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a78f9: push edx
        R.push((R.eax >>> 0)); // 6a78fa: push eax
        R.push((R.eax >>> 0)); // 6a78fb: push eax
        R.push((R.ecx >>> 0)); // 6a78fc: push ecx
        R.push((R.ecx >>> 0)); // 6a78fd: push ecx
        R.push(0xa0d0d0); // 6a78fe: push 0xa0d0d0
        pc = 0x6a796a; continue; // 6a7903: jmp 0x6a796a
      case 0x6a7905:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7905: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a790b: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a790c: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7911: test eax, eax
        if (R.zf) { pc = 0x6a793d; continue; } // 6a7913: je 0x6a793d
        pc = 0x6a7915; continue;
      case 0x6a7915:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7915: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a791c: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7920: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7924: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7927: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a7928: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a792f: push ecx
        R.push((R.edx >>> 0)); // 6a7930: push edx
        R.push((R.eax >>> 0)); // 6a7931: push eax
        R.push((R.eax >>> 0)); // 6a7932: push eax
        R.push(0xa0d030); // 6a7933: push 0xa0d030
        pc = 0x6a7b56; continue; // 6a7938: jmp 0x6a7b56
      case 0x6a793d:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a793d: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7944: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7948: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a794c: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a794f: add edx, 4
        R.push((R.esi >>> 0)); // 6a7952: push esi
        R.push((R.edx >>> 0)); // 6a7953: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7954: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a795b: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a795c: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7960: push edx
        R.push((R.eax >>> 0)); // 6a7961: push eax
        R.push((R.eax >>> 0)); // 6a7962: push eax
        R.push((R.ecx >>> 0)); // 6a7963: push ecx
        R.push((R.ecx >>> 0)); // 6a7964: push ecx
        R.push(0xa0cf74); // 6a7965: push 0xa0cf74
        pc = 0x6a796a; continue;
      case 0x6a796a:
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 6a796a: lea eax, [esp + 0x100]
        R.push((R.eax >>> 0)); // 6a7971: push eax
        R.call(0x66f4e0, { n: 10, thisEcx: false, calleeClean: false }); // 6a7972: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 6a7977: add esp, 0x28
        pc = 0x6a7c8f; continue; // 6a797a: jmp 0x6a7c8f
      case 0x6a797f:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a797f: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7985: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7986: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a798b: test eax, eax
        if (R.zf) { pc = 0x6a79b7; continue; } // 6a798d: je 0x6a79b7
        pc = 0x6a798f; continue;
      case 0x6a798f:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a798f: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a7996: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a799a: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a799e: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a79a1: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a79a2: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a79a9: push ecx
        R.push((R.edx >>> 0)); // 6a79aa: push edx
        R.push((R.eax >>> 0)); // 6a79ab: push eax
        R.push((R.eax >>> 0)); // 6a79ac: push eax
        R.push(0xa0ceb4); // 6a79ad: push 0xa0ceb4
        pc = 0x6a7b56; continue; // 6a79b2: jmp 0x6a7b56
      case 0x6a79b7:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a79b7: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a79be: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a79c2: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a79c6: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a79c9: add edx, 4
        R.push((R.esi >>> 0)); // 6a79cc: push esi
        R.push((R.edx >>> 0)); // 6a79cd: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a79ce: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a79d5: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a79d6: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a79da: push edx
        R.push((R.eax >>> 0)); // 6a79db: push eax
        R.push((R.eax >>> 0)); // 6a79dc: push eax
        R.push((R.ecx >>> 0)); // 6a79dd: push ecx
        R.push((R.ecx >>> 0)); // 6a79de: push ecx
        R.push(0xa0cdec); // 6a79df: push 0xa0cdec
        pc = 0x6a796a; continue; // 6a79e4: jmp 0x6a796a
      case 0x6a79e6:
        R.sub((R.edi >>> 0), 0x1220, 32); // 6a79e6: cmp edi, 0x1220
        if (!R.cLE) { pc = 0x6a7bc7; continue; } // 6a79ec: jg 0x6a7bc7
        pc = 0x6a79f2; continue;
      case 0x6a79f2:
        if (R.zf) { pc = 0x6a7b9d; continue; } // 6a79f2: je 0x6a7b9d
        pc = 0x6a79f8; continue;
      case 0x6a79f8:
        R.eax = (((R.edi + -0x1184) | 0)) | 0; // 6a79f8: lea eax, [edi - 0x1184]
        R.sub((R.eax >>> 0), 0x84, 32); // 6a79fe: cmp eax, 0x84
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a7a03: ja 0x6a708a
        pc = 0x6a7a09; continue;
      case 0x6a7a09:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a7a09: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6a8678_1u, 0x6a8678, 1, ((R.eax + 0x6a8678) | 0))) & 0xff) << 0)) | 0; // 6a7a0b: mov cl, byte ptr [eax + 0x6a8678]
        pc = [0x6a7b23, 0x6a7a18, 0x6a7abc, 0x6a7a92, 0x6a708a][R.ecx >>> 0]; continue; // 6a7a11: jmp dword ptr [ecx*4 + 0x6a8664]
      case 0x6a7a18:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7a18: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7a1e: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7a1f: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7a24: test eax, eax
        if (R.zf) { pc = 0x6a7a60; continue; } // 6a7a26: je 0x6a7a60
        pc = 0x6a7a28; continue;
      case 0x6a7a28:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7a28: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (R.m.u32(((R.esp + 0xd0c) | 0) >>> 0)) | 0; // 6a7a2f: mov edx, dword ptr [esp + 0xd0c]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7a36: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7a3a: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7a3d: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a7a3e: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 6a7a42: push edx
        R.push((R.ecx >>> 0)); // 6a7a43: push ecx
        R.push((R.eax >>> 0)); // 6a7a44: push eax
        R.push((R.eax >>> 0)); // 6a7a45: push eax
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 6a7a46: lea edx, [esp + 0xf0]
        R.push(0xa0cd48); // 6a7a4d: push 0xa0cd48
        R.push((R.edx >>> 0)); // 6a7a52: push edx
        R.call(0x66f4e0, { n: 7, thisEcx: false, calleeClean: false }); // 6a7a53: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6a7a58: add esp, 0x1c
        pc = 0x6a7c8f; continue; // 6a7a5b: jmp 0x6a7c8f
      case 0x6a7a60:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7a60: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7a67: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7a6b: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7a6f: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7a72: add edx, 4
        R.push((R.esi >>> 0)); // 6a7a75: push esi
        R.push((R.edx >>> 0)); // 6a7a76: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7a77: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7a7e: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7a7f: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7a83: push edx
        R.push((R.eax >>> 0)); // 6a7a84: push eax
        R.push((R.eax >>> 0)); // 6a7a85: push eax
        R.push((R.ecx >>> 0)); // 6a7a86: push ecx
        R.push((R.ecx >>> 0)); // 6a7a87: push ecx
        R.push(0xa0cc70); // 6a7a88: push 0xa0cc70
        pc = 0x6a796a; continue; // 6a7a8d: jmp 0x6a796a
      case 0x6a7a92:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7a92: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7a99: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7a9d: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7aa1: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7aa4: add edx, 4
        R.push((R.esi >>> 0)); // 6a7aa7: push esi
        R.push((R.edx >>> 0)); // 6a7aa8: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a7aa9: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a7aad: push edx
        R.push((R.eax >>> 0)); // 6a7aae: push eax
        R.push((R.eax >>> 0)); // 6a7aaf: push eax
        R.push((R.ecx >>> 0)); // 6a7ab0: push ecx
        R.push((R.ecx >>> 0)); // 6a7ab1: push ecx
        R.push(0xa0cbd0); // 6a7ab2: push 0xa0cbd0
        pc = 0x6a7c7f; continue; // 6a7ab7: jmp 0x6a7c7f
      case 0x6a7abc:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7abc: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7ac2: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7ac3: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7ac8: test eax, eax
        if (R.zf) { pc = 0x6a7af1; continue; } // 6a7aca: je 0x6a7af1
        pc = 0x6a7acc; continue;
      case 0x6a7acc:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7acc: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a7ad3: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7ad7: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7adb: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7ade: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a7adf: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a7ae6: push ecx
        R.push((R.edx >>> 0)); // 6a7ae7: push edx
        R.push((R.eax >>> 0)); // 6a7ae8: push eax
        R.push((R.eax >>> 0)); // 6a7ae9: push eax
        R.push(0xa0cb30); // 6a7aea: push 0xa0cb30
        pc = 0x6a7b56; continue; // 6a7aef: jmp 0x6a7b56
      case 0x6a7af1:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7af1: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7af8: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7afc: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7b00: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7b03: add edx, 4
        R.push((R.esi >>> 0)); // 6a7b06: push esi
        R.push((R.edx >>> 0)); // 6a7b07: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7b08: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7b0f: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7b10: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7b14: push edx
        R.push((R.eax >>> 0)); // 6a7b15: push eax
        R.push((R.eax >>> 0)); // 6a7b16: push eax
        R.push((R.ecx >>> 0)); // 6a7b17: push ecx
        R.push((R.ecx >>> 0)); // 6a7b18: push ecx
        R.push(0xa0ca60); // 6a7b19: push 0xa0ca60
        pc = 0x6a796a; continue; // 6a7b1e: jmp 0x6a796a
      case 0x6a7b23:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6a7b23: mov ecx, dword ptr [0xae2c74]
        R.push((R.esi >>> 0)); // 6a7b29: push esi
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6a7b2a: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7b2f: test eax, eax
        if (R.zf) { pc = 0x6a7b6b; continue; } // 6a7b31: je 0x6a7b6b
        pc = 0x6a7b33; continue;
      case 0x6a7b33:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7b33: mov ecx, dword ptr [esp + 0xd00]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a7b3a: lea edx, [esp + 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7b3e: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a7b42: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a7b45: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd10) | 0) >>> 0)) | 0; // 6a7b46: mov ecx, dword ptr [esp + 0xd10]
        R.push((R.ecx >>> 0)); // 6a7b4d: push ecx
        R.push((R.edx >>> 0)); // 6a7b4e: push edx
        R.push((R.eax >>> 0)); // 6a7b4f: push eax
        R.push((R.eax >>> 0)); // 6a7b50: push eax
        R.push(0xa0c9b8); // 6a7b51: push 0xa0c9b8
        pc = 0x6a7b56; continue;
      case 0x6a7b56:
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 6a7b56: lea eax, [esp + 0xf4]
        R.push((R.eax >>> 0)); // 6a7b5d: push eax
        R.call(0x66f4e0, { n: 7, thisEcx: false, calleeClean: false }); // 6a7b5e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6a7b63: add esp, 0x1c
        pc = 0x6a7c8f; continue; // 6a7b66: jmp 0x6a7c8f
      case 0x6a7b6b:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7b6b: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7b72: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7b76: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7b7a: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7b7d: add edx, 4
        R.push((R.esi >>> 0)); // 6a7b80: push esi
        R.push((R.edx >>> 0)); // 6a7b81: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7b82: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7b89: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7b8a: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7b8e: push edx
        R.push((R.eax >>> 0)); // 6a7b8f: push eax
        R.push((R.eax >>> 0)); // 6a7b90: push eax
        R.push((R.ecx >>> 0)); // 6a7b91: push ecx
        R.push((R.ecx >>> 0)); // 6a7b92: push ecx
        R.push(0xa0c8f4); // 6a7b93: push 0xa0c8f4
        pc = 0x6a796a; continue; // 6a7b98: jmp 0x6a796a
      case 0x6a7b9d:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7b9d: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7ba4: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7ba8: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7bac: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7baf: add edx, 4
        R.push((R.esi >>> 0)); // 6a7bb2: push esi
        R.push((R.edx >>> 0)); // 6a7bb3: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a7bb4: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a7bb8: push edx
        R.push((R.eax >>> 0)); // 6a7bb9: push eax
        R.push((R.eax >>> 0)); // 6a7bba: push eax
        R.push((R.ecx >>> 0)); // 6a7bbb: push ecx
        R.push((R.ecx >>> 0)); // 6a7bbc: push ecx
        R.push(0xa0c854); // 6a7bbd: push 0xa0c854
        pc = 0x6a7c7f; continue; // 6a7bc2: jmp 0x6a7c7f
      case 0x6a7bc7:
        R.eax = (((R.edi + -0x1248) | 0)) | 0; // 6a7bc7: lea eax, [edi - 0x1248]
        R.sub((R.eax >>> 0), 0x58, 32); // 6a7bcd: cmp eax, 0x58
        if (!R.cBE) { pc = 0x6a708a; continue; } // 6a7bd0: ja 0x6a708a
        pc = 0x6a7bd6; continue;
      case 0x6a7bd6:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6a7bd6: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6a8714_1u, 0x6a8714, 1, ((R.eax + 0x6a8714) | 0))) & 0xff) << 0)) | 0; // 6a7bd8: mov cl, byte ptr [eax + 0x6a8714]
        pc = [0x6a7be5, 0x6a7c33, 0x6a7c0c, 0x6a7c5a, 0x6a708a][R.ecx >>> 0]; continue; // 6a7bde: jmp dword ptr [ecx*4 + 0x6a8700]
      case 0x6a7be5:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7be5: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7bec: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7bf0: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7bf4: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7bf7: add edx, 4
        R.push((R.esi >>> 0)); // 6a7bfa: push esi
        R.push((R.edx >>> 0)); // 6a7bfb: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a7bfc: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a7c00: push edx
        R.push((R.eax >>> 0)); // 6a7c01: push eax
        R.push((R.eax >>> 0)); // 6a7c02: push eax
        R.push((R.ecx >>> 0)); // 6a7c03: push ecx
        R.push((R.ecx >>> 0)); // 6a7c04: push ecx
        R.push(0xa0c780); // 6a7c05: push 0xa0c780
        pc = 0x6a7c7f; continue; // 6a7c0a: jmp 0x6a7c7f
      case 0x6a7c0c:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7c0c: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7c13: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7c17: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7c1b: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7c1e: add edx, 4
        R.push((R.esi >>> 0)); // 6a7c21: push esi
        R.push((R.edx >>> 0)); // 6a7c22: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a7c23: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a7c27: push edx
        R.push((R.eax >>> 0)); // 6a7c28: push eax
        R.push((R.eax >>> 0)); // 6a7c29: push eax
        R.push((R.ecx >>> 0)); // 6a7c2a: push ecx
        R.push((R.ecx >>> 0)); // 6a7c2b: push ecx
        R.push(0xa0c6b8); // 6a7c2c: push 0xa0c6b8
        pc = 0x6a7c7f; continue; // 6a7c31: jmp 0x6a7c7f
      case 0x6a7c33:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7c33: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7c3a: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7c3e: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7c42: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7c45: add edx, 4
        R.push((R.esi >>> 0)); // 6a7c48: push esi
        R.push((R.edx >>> 0)); // 6a7c49: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a7c4a: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a7c4e: push edx
        R.push((R.eax >>> 0)); // 6a7c4f: push eax
        R.push((R.eax >>> 0)); // 6a7c50: push eax
        R.push((R.ecx >>> 0)); // 6a7c51: push ecx
        R.push((R.ecx >>> 0)); // 6a7c52: push ecx
        R.push(0xa0c610); // 6a7c53: push 0xa0c610
        pc = 0x6a7c7f; continue; // 6a7c58: jmp 0x6a7c7f
      case 0x6a7c5a:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7c5a: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7c61: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7c65: movsx ecx, byte ptr [edx + 0x37]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7c69: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7c6c: add edx, 4
        R.push((R.esi >>> 0)); // 6a7c6f: push esi
        R.push((R.edx >>> 0)); // 6a7c70: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6a7c71: lea edx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6a7c75: push edx
        R.push((R.eax >>> 0)); // 6a7c76: push eax
        R.push((R.eax >>> 0)); // 6a7c77: push eax
        R.push((R.ecx >>> 0)); // 6a7c78: push ecx
        R.push((R.ecx >>> 0)); // 6a7c79: push ecx
        R.push(0xa0c560); // 6a7c7a: push 0xa0c560
        pc = 0x6a7c7f; continue;
      case 0x6a7c7f:
        R.eax = (((R.esp + 0xfc) | 0)) | 0; // 6a7c7f: lea eax, [esp + 0xfc]
        R.push((R.eax >>> 0)); // 6a7c86: push eax
        R.call(0x66f4e0, { n: 9, thisEcx: false, calleeClean: false }); // 6a7c87: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6a7c8c: add esp, 0x24
        pc = 0x6a7c8f; continue;
      case 0x6a7c8f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a7c8f: mov al, byte ptr [esp + 0xd34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6a7c96: test al, al
        if (R.zf) { pc = 0x6a7f9a; continue; } // 6a7c98: je 0x6a7f9a
        pc = 0x6a7c9e; continue;
      case 0x6a7c9e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a7c9e: mov al, byte ptr [esp + 0xd24]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6a7ca5: cmp al, 2
        if (!R.zf) { pc = 0x6a7e35; continue; } // 6a7ca7: jne 0x6a7e35
        pc = 0x6a7cad; continue;
      case 0x6a7cad:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a7cad: mov dl, byte ptr [esp + 0xd28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a7cb4: mov bl, byte ptr [esp + 0xd2c]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6a7cbb: cmp dl, bl
        if (R.cL) { pc = 0x6a7f9a; continue; } // 6a7cbd: jl 0x6a7f9a
        pc = 0x6a7cc3; continue;
      case 0x6a7cc3:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a7cc3: movsx eax, dl
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a7cc6: movsx ecx, bl
        R.esi = (((R.eax + 0x4) | 0)) | 0; // 6a7cc9: lea esi, [eax + 4]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6a7ccc: cmp ecx, esi
        if (R.cLE) { pc = 0x6a7cdf; continue; } // 6a7cce: jle 0x6a7cdf
        pc = 0x6a7cd0; continue;
      case 0x6a7cd0:
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7cd0: lea ecx, [esp + 0x71c]
        R.push(0xa0c514); // 6a7cd7: push 0xa0c514
        R.push((R.ecx >>> 0)); // 6a7cdc: push ecx
        pc = 0x6a7d39; continue; // 6a7cdd: jmp 0x6a7d39
      case 0x6a7cdf:
        R.eax = (R.add((R.eax >>> 0), 0xfffffffc, 32)) | 0; // 6a7cdf: add eax, -4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6a7ce2: cmp ecx, eax
        if (R.cLE) { pc = 0x6a7cf5; continue; } // 6a7ce4: jle 0x6a7cf5
        pc = 0x6a7ce6; continue;
      case 0x6a7ce6:
        R.edx = (((R.esp + 0x71c) | 0)) | 0; // 6a7ce6: lea edx, [esp + 0x71c]
        R.push(0xa0c4c4); // 6a7ced: push 0xa0c4c4
        R.push((R.edx >>> 0)); // 6a7cf2: push edx
        pc = 0x6a7d39; continue; // 6a7cf3: jmp 0x6a7d39
      case 0x6a7cf5:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6a7cf5: cmp bl, dl
        if (R.cLE) { pc = 0x6a7f9a; continue; } // 6a7cf7: jle 0x6a7f9a
        pc = 0x6a7cfd; continue;
      case 0x6a7cfd:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6a7cfd: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a7d00: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a7d03: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6a7d06: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a7d0a: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a7d0c: mov ax, word ptr [edx + ecx + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6a7d11: test al, 1
        if (R.zf) { pc = 0x6a7d24; continue; } // 6a7d13: je 0x6a7d24
        pc = 0x6a7d15; continue;
      case 0x6a7d15:
        R.edx = (((R.esp + 0x71c) | 0)) | 0; // 6a7d15: lea edx, [esp + 0x71c]
        R.push(0xa0c474); // 6a7d1c: push 0xa0c474
        R.push((R.edx >>> 0)); // 6a7d21: push edx
        pc = 0x6a7d39; continue; // 6a7d22: jmp 0x6a7d39
      case 0x6a7d24:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6a7d24: test al, 2
        if (R.zf) { pc = 0x6a7dd3; continue; } // 6a7d26: je 0x6a7dd3
        pc = 0x6a7d2c; continue;
      case 0x6a7d2c:
        R.push(0xa0c42c); // 6a7d2c: push 0xa0c42c
        pc = 0x6a7d31; continue;
      case 0x6a7d31:
        R.eax = (((R.esp + 0x720) | 0)) | 0; // 6a7d31: lea eax, [esp + 0x720]
        R.push((R.eax >>> 0)); // 6a7d38: push eax
        pc = 0x6a7d39; continue;
      case 0x6a7d39:
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6a7d39: call 0x66f4e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x724) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a7d3e: mov al, byte ptr [esp + 0x724]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6a7d45: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6a7d48: test al, al
        if (!R.zf) { pc = 0x6a7d9f; continue; } // 6a7d4a: jne 0x6a7d9f
        pc = 0x6a7d4c; continue;
      case 0x6a7d4c:
        R.logic((R.edi >>> 0) & 0x1800, 32); // 6a7d4c: test edi, 0x1800
        if (R.zf) { pc = 0x6a7fa7; continue; } // 6a7d52: je 0x6a7fa7
        pc = 0x6a7d58; continue;
      case 0x6a7d58:
        R.eax = (R.m.u32(((R.esp + 0xd1c) | 0) >>> 0)) | 0; // 6a7d58: mov eax, dword ptr [esp + 0xd1c]
        R.edx = ((R.edi >>> 0)) | 0; // 6a7d5f: mov edx, edi
        R.edx = (R.shr((R.edx >>> 0), 0xb, 32)) | 0; // 6a7d61: shr edx, 0xb
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 6a7d64: and dl, 1
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7d67: lea ecx, [esp + 0x71c]
        R.m.w8(((R.esp + 0xd20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6a7d6e: mov byte ptr [esp + 0xd20], dl
        R.push((R.eax >>> 0)); // 6a7d75: push eax
        R.edx = (R.m.u32(((R.esp + 0xd24) | 0) >>> 0)) | 0; // 6a7d76: mov edx, dword ptr [esp + 0xd24]
        R.eax = (R.m.u32(((R.esp + 0xd1c) | 0) >>> 0)) | 0; // 6a7d7d: mov eax, dword ptr [esp + 0xd1c]
        R.push((R.ecx >>> 0)); // 6a7d84: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6a7d85: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6a7d89: push edx
        R.push((R.eax >>> 0)); // 6a7d8a: push eax
        R.call(0x6ab2d0, { n: 4, thisEcx: false, calleeClean: true }); // 6a7d8b: call 0x6ab2d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x71c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a7d90: mov al, byte ptr [esp + 0x71c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6a7d97: test al, al
        if (R.zf) { pc = 0x6a7fa7; continue; } // 6a7d99: je 0x6a7fa7
        pc = 0x6a7d9f; continue;
      case 0x6a7d9f:
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7d9f: lea ecx, [esp + 0x71c]
        R.edx = (((R.esp + 0xdc) | 0)) | 0; // 6a7da6: lea edx, [esp + 0xdc]
        R.push((R.ecx >>> 0)); // 6a7dad: push ecx
        R.push((R.edx >>> 0)); // 6a7dae: push edx
        R.push(0x991948); // 6a7daf: push 0x991948
        R.push(0xde1f64); // 6a7db4: push 0xde1f64
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 6a7db9: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6a7dbe: add esp, 0x10
        R.eax = (0x1) | 0; // 6a7dc1: mov eax, 1
        R.edi = (R.pop()) | 0; // 6a7dc6: pop edi
        R.esi = (R.pop()) | 0; // 6a7dc7: pop esi
        R.ebp = (R.pop()) | 0; // 6a7dc8: pop ebp
        R.ebx = (R.pop()) | 0; // 6a7dc9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xce8, 32)) | 0; // 6a7dca: add esp, 0xce8
        return R.ret(15); // 6a7dd0: ret 0x3c
      case 0x6a7dd3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6a7dd3: test al, 4
        if (R.zf) { pc = 0x6a7de9; continue; } // 6a7dd5: je 0x6a7de9
        pc = 0x6a7dd7; continue;
      case 0x6a7dd7:
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7dd7: lea ecx, [esp + 0x71c]
        R.push(0xa0c3e8); // 6a7dde: push 0xa0c3e8
        R.push((R.ecx >>> 0)); // 6a7de3: push ecx
        pc = 0x6a7d39; continue; // 6a7de4: jmp 0x6a7d39
      case 0x6a7de9:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6a7de9: test al, 8
        if (R.zf) { pc = 0x6a7dff; continue; } // 6a7deb: je 0x6a7dff
        pc = 0x6a7ded; continue;
      case 0x6a7ded:
        R.edx = (((R.esp + 0x71c) | 0)) | 0; // 6a7ded: lea edx, [esp + 0x71c]
        R.push(0xa0c3a0); // 6a7df4: push 0xa0c3a0
        R.push((R.edx >>> 0)); // 6a7df9: push edx
        pc = 0x6a7d39; continue; // 6a7dfa: jmp 0x6a7d39
      case 0x6a7dff:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6a7dff: test al, 0x40
        if (R.zf) { pc = 0x6a7e0d; continue; } // 6a7e01: je 0x6a7e0d
        pc = 0x6a7e03; continue;
      case 0x6a7e03:
        R.push(0xa0c354); // 6a7e03: push 0xa0c354
        pc = 0x6a7d31; continue; // 6a7e08: jmp 0x6a7d31
      case 0x6a7e0d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6a7e0d: test al, 0x20
        if (R.zf) { pc = 0x6a7e23; continue; } // 6a7e0f: je 0x6a7e23
        pc = 0x6a7e11; continue;
      case 0x6a7e11:
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7e11: lea ecx, [esp + 0x71c]
        R.push(0xa0c310); // 6a7e18: push 0xa0c310
        R.push((R.ecx >>> 0)); // 6a7e1d: push ecx
        pc = 0x6a7d39; continue; // 6a7e1e: jmp 0x6a7d39
      case 0x6a7e23:
        R.edx = (((R.esp + 0x71c) | 0)) | 0; // 6a7e23: lea edx, [esp + 0x71c]
        R.push(0xa0c2c4); // 6a7e2a: push 0xa0c2c4
        R.push((R.edx >>> 0)); // 6a7e2f: push edx
        pc = 0x6a7d39; continue; // 6a7e30: jmp 0x6a7d39
      case 0x6a7e35:
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 6a7e35: cmp al, 0xfe
        if (!R.zf) { pc = 0x6a7f9a; continue; } // 6a7e37: jne 0x6a7f9a
        pc = 0x6a7e3d; continue;
      case 0x6a7e3d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a7e3d: mov al, byte ptr [esp + 0xd28]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xd30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a7e44: mov cl, byte ptr [esp + 0xd30]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6a7e4b: cmp al, cl
        if (R.cL) { pc = 0x6a7f9a; continue; } // 6a7e4d: jl 0x6a7f9a
        pc = 0x6a7e53; continue;
      case 0x6a7e53:
        R.esi = (((R.m.u8(((R.esp + 0xd2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7e53: movsx esi, byte ptr [esp + 0xd2c]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a7e5b: movsx edx, al
        R.eax = (((R.edx + 0x4) | 0)) | 0; // 6a7e5e: lea eax, [edx + 4]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6a7e61: cmp esi, eax
        if (R.cLE) { pc = 0x6a7e77; continue; } // 6a7e63: jle 0x6a7e77
        pc = 0x6a7e65; continue;
      case 0x6a7e65:
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7e65: lea ecx, [esp + 0x71c]
        R.push(0xa0c270); // 6a7e6c: push 0xa0c270
        R.push((R.ecx >>> 0)); // 6a7e71: push ecx
        pc = 0x6a7d39; continue; // 6a7e72: jmp 0x6a7d39
      case 0x6a7e77:
        R.eax = (((R.edx + -0x4) | 0)) | 0; // 6a7e77: lea eax, [edx - 4]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6a7e7a: cmp esi, eax
        if (!R.cL) { pc = 0x6a7ef9; continue; } // 6a7e7c: jge 0x6a7ef9
        pc = 0x6a7e7e; continue;
      case 0x6a7e7e:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6a7e7e: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7e81: test eax, eax
        if (R.zf) { pc = 0x6a7ef9; continue; } // 6a7e83: je 0x6a7ef9
        pc = 0x6a7e85; continue;
      case 0x6a7e85:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6a7e85: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a7e87: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 6a7e8c: mov ecx, dword ptr [eax + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6a7e8f: test ecx, ecx
        if (R.zf) { pc = 0x6a7ef9; continue; } // 6a7e91: je 0x6a7ef9
        pc = 0x6a7e93; continue;
      case 0x6a7e93:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6a7e93: mov eax, dword ptr [ebp]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a7e96: mov bl, byte ptr [ecx + 0x36]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a7e99: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a7e9c: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6a7e9f: mov edx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6a7ea3: mov edx, dword ptr [edx]
        R.logic(R.m.u8(((R.eax + R.edx + 0xe) | 0) >>> 0) & 0x20, 8); // 6a7ea5: test byte ptr [eax + edx + 0xe], 0x20
        if (R.zf) { pc = 0x6a7ee7; continue; } // 6a7eaa: je 0x6a7ee7
        pc = 0x6a7eac; continue;
      case 0x6a7eac:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a7eac: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x9c) | 0) >>> 0)); // 6a7eae: call dword ptr [eax + 0x9c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a7eb4: test eax, eax
        if (R.zf) { pc = 0x6a7ee7; continue; } // 6a7eb6: je 0x6a7ee7
        pc = 0x6a7eb8; continue;
      case 0x6a7eb8:
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 6a7eb8: mov ecx, dword ptr [ebp + 0x57]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6a7ebb: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6a7ec0: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6a7ec2: mov ecx, dword ptr [eax + edx*4]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a7ec5: movsx eax, bl
        R.edx = (((R.m.u8(((R.ecx + 0xc1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7ec8: movsx edx, byte ptr [ecx + 0xc1]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6a7ecf: sub eax, edx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6a7ed1: cmp esi, eax
        if (R.cLE) { pc = 0x6a7ee7; continue; } // 6a7ed3: jle 0x6a7ee7
        pc = 0x6a7ed5; continue;
      case 0x6a7ed5:
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7ed5: lea ecx, [esp + 0x71c]
        R.push(0xa0c22c); // 6a7edc: push 0xa0c22c
        R.push((R.ecx >>> 0)); // 6a7ee1: push ecx
        pc = 0x6a7d39; continue; // 6a7ee2: jmp 0x6a7d39
      case 0x6a7ee7:
        R.edx = (((R.esp + 0x71c) | 0)) | 0; // 6a7ee7: lea edx, [esp + 0x71c]
        R.push(0xa0c1d8); // 6a7eee: push 0xa0c1d8
        R.push((R.edx >>> 0)); // 6a7ef3: push edx
        pc = 0x6a7d39; continue; // 6a7ef4: jmp 0x6a7d39
      case 0x6a7ef9:
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 6a7ef9: add edx, 2
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 6a7efc: cmp esi, edx
        if (R.cLE) { pc = 0x6a7f9a; continue; } // 6a7efe: jle 0x6a7f9a
        pc = 0x6a7f04; continue;
      case 0x6a7f04:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6a7f04: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a7f07: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6a7f0a: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6a7f0d: mov eax, dword ptr [ebx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a7f0f: mov ax, word ptr [edx + eax + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6a7f14: test al, 1
        if (R.zf) { pc = 0x6a7f2a; continue; } // 6a7f16: je 0x6a7f2a
        pc = 0x6a7f18; continue;
      case 0x6a7f18:
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7f18: lea ecx, [esp + 0x71c]
        R.push(0xa0c174); // 6a7f1f: push 0xa0c174
        R.push((R.ecx >>> 0)); // 6a7f24: push ecx
        pc = 0x6a7d39; continue; // 6a7f25: jmp 0x6a7d39
      case 0x6a7f2a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6a7f2a: test al, 2
        if (R.zf) { pc = 0x6a7f40; continue; } // 6a7f2c: je 0x6a7f40
        pc = 0x6a7f2e; continue;
      case 0x6a7f2e:
        R.edx = (((R.esp + 0x71c) | 0)) | 0; // 6a7f2e: lea edx, [esp + 0x71c]
        R.push(0xa0c118); // 6a7f35: push 0xa0c118
        R.push((R.edx >>> 0)); // 6a7f3a: push edx
        pc = 0x6a7d39; continue; // 6a7f3b: jmp 0x6a7d39
      case 0x6a7f40:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6a7f40: test al, 4
        if (R.zf) { pc = 0x6a7f4e; continue; } // 6a7f42: je 0x6a7f4e
        pc = 0x6a7f44; continue;
      case 0x6a7f44:
        R.push(0xa0c0c0); // 6a7f44: push 0xa0c0c0
        pc = 0x6a7d31; continue; // 6a7f49: jmp 0x6a7d31
      case 0x6a7f4e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6a7f4e: test al, 8
        if (R.zf) { pc = 0x6a7f64; continue; } // 6a7f50: je 0x6a7f64
        pc = 0x6a7f52; continue;
      case 0x6a7f52:
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7f52: lea ecx, [esp + 0x71c]
        R.push(0xa0c068); // 6a7f59: push 0xa0c068
        R.push((R.ecx >>> 0)); // 6a7f5e: push ecx
        pc = 0x6a7d39; continue; // 6a7f5f: jmp 0x6a7d39
      case 0x6a7f64:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6a7f64: test al, 0x40
        if (R.zf) { pc = 0x6a7f7a; continue; } // 6a7f66: je 0x6a7f7a
        pc = 0x6a7f68; continue;
      case 0x6a7f68:
        R.edx = (((R.esp + 0x71c) | 0)) | 0; // 6a7f68: lea edx, [esp + 0x71c]
        R.push(0xa0c008); // 6a7f6f: push 0xa0c008
        R.push((R.edx >>> 0)); // 6a7f74: push edx
        pc = 0x6a7d39; continue; // 6a7f75: jmp 0x6a7d39
      case 0x6a7f7a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6a7f7a: test al, 0x20
        if (R.zf) { pc = 0x6a7f88; continue; } // 6a7f7c: je 0x6a7f88
        pc = 0x6a7f7e; continue;
      case 0x6a7f7e:
        R.push(0xa0bfc0); // 6a7f7e: push 0xa0bfc0
        pc = 0x6a7d31; continue; // 6a7f83: jmp 0x6a7d31
      case 0x6a7f88:
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 6a7f88: lea ecx, [esp + 0x71c]
        R.push(0xa0bf5c); // 6a7f8f: push 0xa0bf5c
        R.push((R.ecx >>> 0)); // 6a7f94: push ecx
        pc = 0x6a7d39; continue; // 6a7f95: jmp 0x6a7d39
      case 0x6a7f9a:
        R.m.w8(((R.esp + 0x71c) | 0) >>> 0, 0x0); // 6a7f9a: mov byte ptr [esp + 0x71c], 0
        pc = 0x6a7d4c; continue; // 6a7fa2: jmp 0x6a7d4c
      case 0x6a7fa7:
        R.eax = (((R.esp + 0xdc) | 0)) | 0; // 6a7fa7: lea eax, [esp + 0xdc]
        R.push((R.eax >>> 0)); // 6a7fae: push eax
        R.push(0x991944); // 6a7faf: push 0x991944
        R.push(0xde1f64); // 6a7fb4: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 6a7fb9: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6a7fbe: add esp, 0xc
        R.eax = (0x1) | 0; // 6a7fc1: mov eax, 1
        R.edi = (R.pop()) | 0; // 6a7fc6: pop edi
        R.esi = (R.pop()) | 0; // 6a7fc7: pop esi
        R.ebp = (R.pop()) | 0; // 6a7fc8: pop ebp
        R.ebx = (R.pop()) | 0; // 6a7fc9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xce8, 32)) | 0; // 6a7fca: add esp, 0xce8
        return R.ret(15); // 6a7fd0: ret 0x3c
      case 0x6a7fd3:
        R.edx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a7fd3: mov edx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7fda: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a7fde: movsx ecx, byte ptr [edx + 0x37]
        R.logic((R.edi >>> 0) & 0x400, 32); // 6a7fe2: test edi, 0x400
        if (R.zf) { pc = 0x6a8024; continue; } // 6a7fe8: je 0x6a8024
        pc = 0x6a7fea; continue;
      case 0x6a7fea:
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a7fea: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a7fed: add edx, 4
        R.push((R.esi >>> 0)); // 6a7ff0: push esi
        R.push((R.edx >>> 0)); // 6a7ff1: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a7ff2: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a7ff9: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a7ffa: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a7ffe: push edx
        R.push((R.eax >>> 0)); // 6a7fff: push eax
        R.push((R.eax >>> 0)); // 6a8000: push eax
        R.push((R.ecx >>> 0)); // 6a8001: push ecx
        R.push((R.ecx >>> 0)); // 6a8002: push ecx
        R.push(0xa0be98); // 6a8003: push 0xa0be98
        R.push(0xde1f64); // 6a8008: push 0xde1f64
        R.call(0x66f4e0, { n: 10, thisEcx: false, calleeClean: false }); // 6a800d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 6a8012: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6a8015: xor eax, eax
        R.edi = (R.pop()) | 0; // 6a8017: pop edi
        R.esi = (R.pop()) | 0; // 6a8018: pop esi
        R.ebp = (R.pop()) | 0; // 6a8019: pop ebp
        R.ebx = (R.pop()) | 0; // 6a801a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xce8, 32)) | 0; // 6a801b: add esp, 0xce8
        return R.ret(15); // 6a8021: ret 0x3c
      case 0x6a8024:
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 6a8024: add esi, 0x38
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6a8027: add edx, 4
        R.push((R.esi >>> 0)); // 6a802a: push esi
        R.push((R.edx >>> 0)); // 6a802b: push edx
        R.edx = (R.m.u32(((R.esp + 0xd14) | 0) >>> 0)) | 0; // 6a802c: mov edx, dword ptr [esp + 0xd14]
        R.push((R.edx >>> 0)); // 6a8033: push edx
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6a8034: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 6a8038: push edx
        R.push((R.eax >>> 0)); // 6a8039: push eax
        R.push((R.eax >>> 0)); // 6a803a: push eax
        R.push((R.ecx >>> 0)); // 6a803b: push ecx
        R.push((R.ecx >>> 0)); // 6a803c: push ecx
        R.push(0xa0bdd0); // 6a803d: push 0xa0bdd0
        R.push(0xde1f64); // 6a8042: push 0xde1f64
        R.call(0x66f4e0, { n: 10, thisEcx: false, calleeClean: false }); // 6a8047: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 6a804c: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6a804f: xor eax, eax
        R.edi = (R.pop()) | 0; // 6a8051: pop edi
        R.esi = (R.pop()) | 0; // 6a8052: pop esi
        R.ebp = (R.pop()) | 0; // 6a8053: pop ebp
        R.ebx = (R.pop()) | 0; // 6a8054: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xce8, 32)) | 0; // 6a8055: add esp, 0xce8
        return R.ret(15); // 6a805b: ret 0x3c
      case 0x6a805e:
        R.ecx = (R.m.u32(((R.esp + 0xd00) | 0) >>> 0)) | 0; // 6a805e: mov ecx, dword ptr [esp + 0xd00]
        R.eax = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a8065: movsx eax, byte ptr [ecx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6a8069: add ecx, 4
        R.push((R.ecx >>> 0)); // 6a806c: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a806d: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6a8071: push ecx
        R.push((R.eax >>> 0)); // 6a8072: push eax
        R.push((R.eax >>> 0)); // 6a8073: push eax
        R.push(0xa0bd50); // 6a8074: push 0xa0bd50
        R.push(0xde1f64); // 6a8079: push 0xde1f64
        R.call(0x66f4e0, { n: 6, thisEcx: false, calleeClean: false }); // 6a807e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6a8083: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6a8086: xor eax, eax
        R.edi = (R.pop()) | 0; // 6a8088: pop edi
        R.esi = (R.pop()) | 0; // 6a8089: pop esi
        R.ebp = (R.pop()) | 0; // 6a808a: pop ebp
        R.ebx = (R.pop()) | 0; // 6a808b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xce8, 32)) | 0; // 6a808c: add esp, 0xce8
        return R.ret(15); // 6a8092: ret 0x3c
      default: throw new Error(`f_6a69c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
