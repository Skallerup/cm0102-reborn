// 0x702050 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 68d1b0=0t, 6bac40=0t, 6bb8d0=2tc, 6bb950=2tc, 6bb9a0=9tc, 6bba10=0t, 6bba50=0t, 6c38c0=1tc, 6c87e0=9tc, 6cb650=1c, 6cb910=1c, 6cbbb0=1tc, 6cc540=6tc, 6cd490=1tc, 6cd770=7tc, 6cda20=2tc, 6ce110=1tc, 6ce310=7tc, 6ceb90=3tc, 6cf710=2tc, 6cfc60=7tc, 6cfcd0=8tc, 6cfd70=4tc, 6cfe10=5tc, 6d4250=0t, 6d4b70=3tc, 6d5950=1tc, 6d59b0=1tc, 6d5a10=1tc, 6d5a70=1tc, 6d6f70=7tc, 6eecb0=1tc, 6f0630=417t, 6f09b0=2tcf, 6f46b0=2tc, 6f4920=4tc, 6f4a40=0t, 6f4a70=0t, 6f5b20=1tc, 7002f0=5c, 700420=6tc, 700bd0=2tc, 702050=6tc, 70a860=4c, 70a890=1tc, 70a8c0=1c, 70d430=1tc, 70df70=0t, 7103e0=0t, 713e90=7tc, 716c90=0t, 716e10=1tc, 7172d0=1tc, 717470=1tc, 717c70=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_70a5a8_1u = [0x0, 0x1, 0x2, 0x2, 0x1, 0x1, 0x2, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x4, 0x0, 0x3, 0x8d, 0x49, 0x0, 0x11, 0x28, 0x70, 0x0, 0x71, 0x28, 0x70, 0x0, 0xa8, 0x27, 0x70, 0x0, 0x31, 0x28, 0x70, 0x0, 0xcb, 0x27, 0x70, 0x0, 0xee, 0x27, 0x70, 0x0, 0x3f, 0x27, 0x70, 0x0, 0x62, 0x27, 0x70, 0x0, 0x85, 0x27, 0x70, 0x0, 0x1c, 0x27, 0x70, 0x0, 0x51, 0x28, 0x70, 0x0, 0x91, 0x28, 0x70, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x59, 0x29, 0x70, 0x0, 0x52, 0x29, 0x70, 0x0, 0x60, 0x29, 0x70, 0x0, 0x4b, 0x29, 0x70, 0x0, 0x9f, 0x30, 0x70, 0x0, 0xff, 0x30, 0x70, 0x0, 0x36, 0x30, 0x70, 0x0, 0xbf, 0x30, 0x70, 0x0, 0x59, 0x30, 0x70, 0x0, 0x7c, 0x30, 0x70, 0x0, 0xcd, 0x2f, 0x70, 0x0, 0xf0, 0x2f, 0x70, 0x0, 0x13, 0x30, 0x70, 0x0, 0xaa, 0x2f, 0x70, 0x0, 0xdf, 0x30, 0x70, 0x0, 0x1f, 0x31, 0x70, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xe2, 0x31, 0x70, 0x0, 0x27, 0x32, 0x70, 0x0];
const RO_70a600_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x59, 0x29, 0x70, 0x0, 0x52, 0x29, 0x70, 0x0, 0x60, 0x29, 0x70, 0x0, 0x4b, 0x29, 0x70, 0x0, 0x9f, 0x30, 0x70, 0x0, 0xff, 0x30, 0x70, 0x0, 0x36, 0x30, 0x70, 0x0, 0xbf, 0x30, 0x70, 0x0, 0x59, 0x30, 0x70, 0x0, 0x7c, 0x30, 0x70, 0x0, 0xcd, 0x2f, 0x70, 0x0, 0xf0, 0x2f, 0x70, 0x0, 0x13, 0x30, 0x70, 0x0, 0xaa, 0x2f, 0x70, 0x0, 0xdf, 0x30, 0x70, 0x0, 0x1f, 0x31, 0x70, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xe2, 0x31, 0x70, 0x0, 0x27, 0x32, 0x70, 0x0, 0x8a, 0x32, 0x70, 0x0, 0x4a, 0x32, 0x70, 0x0, 0x4, 0x32, 0x70, 0x0, 0x6a, 0x32, 0x70, 0x0, 0xe5, 0x32, 0x70, 0x0, 0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3, 0x1, 0x2, 0x8b, 0xff, 0x90, 0x37, 0x70, 0x0, 0xa5, 0x37, 0x70, 0x0, 0x97, 0x37, 0x70, 0x0, 0xac, 0x37, 0x70, 0x0, 0x9e, 0x37, 0x70, 0x0];
const RO_70a670_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xe2, 0x31, 0x70, 0x0, 0x27, 0x32, 0x70, 0x0, 0x8a, 0x32, 0x70, 0x0, 0x4a, 0x32, 0x70, 0x0, 0x4, 0x32, 0x70, 0x0, 0x6a, 0x32, 0x70, 0x0, 0xe5, 0x32, 0x70, 0x0, 0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3, 0x1, 0x2, 0x8b, 0xff, 0x90, 0x37, 0x70, 0x0, 0xa5, 0x37, 0x70, 0x0, 0x97, 0x37, 0x70, 0x0, 0xac, 0x37, 0x70, 0x0, 0x9e, 0x37, 0x70, 0x0, 0xb3, 0x37, 0x70, 0x0, 0xbf, 0x37, 0x70, 0x0, 0x0, 0x6, 0x1, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x2, 0x6, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x6, 0x5, 0x90, 0x1b, 0x38, 0x70, 0x0, 0x29, 0x38, 0x70, 0x0, 0x37, 0x38, 0x70, 0x0, 0x45, 0x38, 0x70, 0x0, 0x53, 0x38, 0x70, 0x0, 0x66, 0x38, 0x70, 0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x3, 0x5, 0x5, 0x4, 0x50, 0x40, 0x70, 0x0, 0x68, 0x40, 0x70, 0x0, 0x58, 0x40, 0x70, 0x0, 0x60, 0x40, 0x70, 0x0];
const RO_70a6bc_1u = [0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3, 0x1, 0x2, 0x8b, 0xff, 0x90, 0x37, 0x70, 0x0, 0xa5, 0x37, 0x70, 0x0, 0x97, 0x37, 0x70, 0x0, 0xac, 0x37, 0x70, 0x0, 0x9e, 0x37, 0x70, 0x0, 0xb3, 0x37, 0x70, 0x0, 0xbf, 0x37, 0x70, 0x0, 0x0, 0x6, 0x1, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x2, 0x6, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x6, 0x5, 0x90, 0x1b, 0x38, 0x70, 0x0, 0x29, 0x38, 0x70, 0x0, 0x37, 0x38, 0x70, 0x0, 0x45, 0x38, 0x70, 0x0, 0x53, 0x38, 0x70, 0x0, 0x66, 0x38, 0x70, 0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x3, 0x5, 0x5, 0x4, 0x50, 0x40, 0x70, 0x0, 0x68, 0x40, 0x70, 0x0, 0x58, 0x40, 0x70, 0x0, 0x60, 0x40, 0x70, 0x0, 0x70, 0x40, 0x70, 0x0, 0x48, 0x40, 0x70, 0x0, 0x78, 0x40, 0x70, 0x0, 0x40, 0x40, 0x70, 0x0, 0x80, 0x40, 0x70, 0x0, 0x0, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x1, 0x2, 0x3, 0x4, 0x5, 0x1, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x6, 0x8, 0x8, 0x8, 0x4, 0x7, 0x8b, 0xff];
const RO_70a708_1u = [0x0, 0x6, 0x1, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x2, 0x6, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x6, 0x5, 0x90, 0x1b, 0x38, 0x70, 0x0, 0x29, 0x38, 0x70, 0x0, 0x37, 0x38, 0x70, 0x0, 0x45, 0x38, 0x70, 0x0, 0x53, 0x38, 0x70, 0x0, 0x66, 0x38, 0x70, 0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x3, 0x5, 0x5, 0x4, 0x50, 0x40, 0x70, 0x0, 0x68, 0x40, 0x70, 0x0, 0x58, 0x40, 0x70, 0x0, 0x60, 0x40, 0x70, 0x0, 0x70, 0x40, 0x70, 0x0, 0x48, 0x40, 0x70, 0x0, 0x78, 0x40, 0x70, 0x0, 0x40, 0x40, 0x70, 0x0, 0x80, 0x40, 0x70, 0x0, 0x0, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x1, 0x2, 0x3, 0x4, 0x5, 0x1, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x6, 0x8, 0x8, 0x8, 0x4, 0x7, 0x8b, 0xff, 0xfc, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0xfc, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0xfc, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0xd9, 0x44, 0x70, 0x0, 0xba, 0x44, 0x70, 0x0, 0xd9, 0x44, 0x70, 0x0, 0xba, 0x44, 0x70, 0x0, 0x10, 0x45, 0x70, 0x0, 0x88, 0x45, 0x70, 0x0, 0xc4, 0x45, 0x70, 0x0, 0x95, 0x46, 0x70, 0x0, 0xb0, 0x46, 0x70, 0x0, 0xcb, 0x46, 0x70, 0x0, 0xe6, 0x46, 0x70, 0x0];
const RO_70a74c_1u = [0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x2, 0x5, 0x5, 0x3, 0x5, 0x5, 0x4, 0x50, 0x40, 0x70, 0x0, 0x68, 0x40, 0x70, 0x0, 0x58, 0x40, 0x70, 0x0, 0x60, 0x40, 0x70, 0x0, 0x70, 0x40, 0x70, 0x0, 0x48, 0x40, 0x70, 0x0, 0x78, 0x40, 0x70, 0x0, 0x40, 0x40, 0x70, 0x0, 0x80, 0x40, 0x70, 0x0, 0x0, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x1, 0x2, 0x3, 0x4, 0x5, 0x1, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x6, 0x8, 0x8, 0x8, 0x4, 0x7, 0x8b, 0xff, 0xfc, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0xfc, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0xfc, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0xd9, 0x44, 0x70, 0x0, 0xba, 0x44, 0x70, 0x0, 0xd9, 0x44, 0x70, 0x0, 0xba, 0x44, 0x70, 0x0, 0x10, 0x45, 0x70, 0x0, 0x88, 0x45, 0x70, 0x0, 0xc4, 0x45, 0x70, 0x0, 0x95, 0x46, 0x70, 0x0, 0xb0, 0x46, 0x70, 0x0, 0xcb, 0x46, 0x70, 0x0, 0xe6, 0x46, 0x70, 0x0, 0x72, 0x47, 0x70, 0x0, 0xfe, 0x47, 0x70, 0x0, 0x8a, 0x48, 0x70, 0x0, 0x16, 0x49, 0x70, 0x0, 0xa2, 0x49, 0x70, 0x0, 0x5d, 0x4c, 0x70, 0x0, 0x27, 0x4b, 0x70, 0x0, 0x52, 0x5d, 0x70, 0x0, 0x0, 0x0, 0x0, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x1, 0x1, 0x74, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x61, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0];
const RO_70a784_1u = [0x0, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x1, 0x2, 0x3, 0x4, 0x5, 0x1, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x6, 0x8, 0x8, 0x8, 0x4, 0x7, 0x8b, 0xff, 0xfc, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0xfc, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0xfc, 0x43, 0x70, 0x0, 0x96, 0x43, 0x70, 0x0, 0xd9, 0x44, 0x70, 0x0, 0xba, 0x44, 0x70, 0x0, 0xd9, 0x44, 0x70, 0x0, 0xba, 0x44, 0x70, 0x0, 0x10, 0x45, 0x70, 0x0, 0x88, 0x45, 0x70, 0x0, 0xc4, 0x45, 0x70, 0x0, 0x95, 0x46, 0x70, 0x0, 0xb0, 0x46, 0x70, 0x0, 0xcb, 0x46, 0x70, 0x0, 0xe6, 0x46, 0x70, 0x0, 0x72, 0x47, 0x70, 0x0, 0xfe, 0x47, 0x70, 0x0, 0x8a, 0x48, 0x70, 0x0, 0x16, 0x49, 0x70, 0x0, 0xa2, 0x49, 0x70, 0x0, 0x5d, 0x4c, 0x70, 0x0, 0x27, 0x4b, 0x70, 0x0, 0x52, 0x5d, 0x70, 0x0, 0x0, 0x0, 0x0, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x1, 0x1, 0x74, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x61, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x87, 0x6e, 0x70, 0x0, 0x74, 0x6e, 0x70, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x10, 0x8b, 0x54, 0x24, 0xc, 0x50, 0x8b, 0x44, 0x24, 0xc, 0x6a, 0xff, 0x6a, 0xff, 0x52, 0x8b, 0x54, 0x24, 0x14, 0x6a, 0xff, 0x50, 0x52, 0xe8, 0xf1, 0xc6, 0xfc, 0xff, 0xc2, 0x10, 0x0, 0x90, 0x90];
const RO_70a828_1u = [0x0, 0x0, 0x0, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x1, 0x1, 0x74, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x61, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x9a, 0x6e, 0x70, 0x0, 0x87, 0x6e, 0x70, 0x0, 0x74, 0x6e, 0x70, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x10, 0x8b, 0x54, 0x24, 0xc, 0x50, 0x8b, 0x44, 0x24, 0xc, 0x6a, 0xff, 0x6a, 0xff, 0x52, 0x8b, 0x54, 0x24, 0x14, 0x6a, 0xff, 0x50, 0x52, 0xe8, 0xf1, 0xc6, 0xfc, 0xff, 0xc2, 0x10, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x66, 0x8b, 0x44, 0x24, 0x4, 0x66, 0x3d, 0xc8, 0x0, 0x66, 0x89, 0x81, 0x9c, 0x1, 0x0, 0x0, 0x7e, 0xc, 0x66, 0xc7, 0x81, 0x9c, 0x1, 0x0, 0x0, 0xc8, 0x0, 0xc2, 0x4, 0x0, 0x66, 0x3d, 0x38, 0xff, 0x7d, 0x9, 0x66, 0xc7, 0x81, 0x9c, 0x1, 0x0, 0x0, 0x38, 0xff, 0xc2, 0x4, 0x0, 0x66, 0x8b, 0x44, 0x24, 0x4, 0x66, 0x3d, 0xd, 0x0, 0x75, 0x5, 0xb0, 0x1, 0xc2, 0x4, 0x0, 0x66, 0x3d, 0xc, 0x0, 0x75, 0x5, 0xb0, 0x1, 0xc2, 0x4, 0x0, 0x66, 0x3d, 0x15, 0x0, 0x75, 0x5, 0xb0, 0x1, 0xc2, 0x4, 0x0, 0x66, 0x3d, 0x2e, 0x0, 0x75, 0x5, 0xb0, 0x1, 0xc2, 0x4, 0x0, 0x66, 0x3d, 0x3b, 0x0, 0x75, 0x5, 0xb0, 0x1, 0xc2, 0x4, 0x0, 0x66, 0x3d, 0x25, 0x0, 0xf, 0x94, 0xc0, 0xc2, 0x4, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0x14, 0x2, 0x0, 0x0, 0xd9, 0x84, 0x24, 0x18, 0x2, 0x0, 0x0, 0xdc, 0x1d, 0xa0, 0x89, 0x96, 0x0, 0x53, 0x55, 0x56, 0x57, 0x8b];

export function f_702050(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x702050;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x702050:
        R.esp = (R.sub((R.esp >>> 0), 0x684, 32)) | 0; // 702050: sub esp, 0x684
        R.push((R.ebx >>> 0)); // 702056: push ebx
        R.push((R.ebp >>> 0)); // 702057: push ebp
        R.push((R.esi >>> 0)); // 702058: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 702059: mov esi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 70205b: xor ebp, ebp
        R.push((R.edi >>> 0)); // 70205d: push edi
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70205e: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0x4786) | 0) >>> 0)) | 0; // 702064: mov ecx, dword ptr [eax + 0x4786]
        R.edx = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 70206a: mov edx, dword ptr [eax + 0x4782]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702070: mov al, byte ptr [esi + 0x27]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 702073: mov dword ptr [esp + 0x60], ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702077: test al, al
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 702079: mov dword ptr [esp + 0x5c], edx
        if (!R.zf) { pc = 0x702083; continue; } // 70207d: jne 0x702083
        pc = 0x70207f; continue;
      case 0x70207f:
        R.push(0xb); // 70207f: push 0xb
        pc = 0x702084; continue; // 702081: jmp 0x702084
      case 0x702083:
        R.push((R.ebp >>> 0)); // 702083: push ebp
        pc = 0x702084; continue;
      case 0x702084:
        R.push(0x4); // 702084: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 702086: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true }); // 702088: call 0x6f09b0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x39) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70208d: mov ax, word ptr [esi + 0x39]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702091: mov cl, byte ptr [esi + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702097: mov dl, byte ptr [esi + 0x103]
        R.edi = (R.m.u32(((R.esp + 0x69c) | 0) >>> 0)) | 0; // 70209d: mov edi, dword ptr [esp + 0x69c]
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7020a4: mov word ptr [esp + 0x58], ax
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x0); // 7020a9: mov byte ptr [esp + 0x30], 0
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x0); // 7020ae: mov byte ptr [esp + 0x44], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7020b3: mov ax, word ptr [esi + 0x198]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7020ba: mov byte ptr [esp + 0x50], cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7020be: mov ecx, dword ptr [esi + 0x19e]
        R.m.wf32(((R.esp + 0x80) | 0) >>> 0, R.st[0]); R.fpop(); // 7020c4: fstp dword ptr [esp + 0x80]
        R.push((R.esi >>> 0)); // 7020cb: push esi
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0xf0); // 7020cc: mov dword ptr [esp + 0x68], 0xf0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 7020d4: mov dword ptr [esp + 0x38], edi
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7020d8: mov byte ptr [esp + 0x58], dl
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 7020dc: mov byte ptr [esp + 0x15], 0
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x0); // 7020e1: mov byte ptr [esp + 0x19], 0
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 7020e6: mov byte ptr [esp + 0x1b], 0
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x6); // 7020eb: mov byte ptr [esp + 0x2c], 6
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 7020f0: mov byte ptr [esp + 0x1c], 0
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x0); // 7020f5: mov byte ptr [esp + 0x1e], 0
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x0); // 7020fa: mov byte ptr [esp + 0x1d], 0
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ebp >>> 0)); // 7020ff: mov dword ptr [esp + 0x6c], ebp
        R.m.w16(((R.esp + 0x90) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 702103: mov word ptr [esp + 0x90], ax
        R.call(0x6d59b0, { n: 1, thisEcx: true, calleeClean: true }); // 70210b: call 0x6d59b0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702110: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.esp + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 702116: mov byte ptr [esp + 0x25], al
        R.eax = (0x2e8ba2e9) | 0; // 70211a: mov eax, 0x2e8ba2e9
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70211f: movsx edx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 702126: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 702128: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70212a: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70212c: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70212f: add edx, eax
        R.eax = (0x2e8ba2e9) | 0; // 702131: mov eax, 0x2e8ba2e9
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 702136: mov byte ptr [esp + 0x16], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70213a: mov dl, byte ptr [esi + 0x27]
        R.m.w8(((R.ecx + 0x8d4e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 70213d: mov byte ptr [ecx + 0x8d4e], dl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702143: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 702149: movsx edx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 702150: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 702152: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 702154: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 702156: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 702159: add edx, eax
        R.m.w16(((R.ecx + 0x8d4c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 70215b: mov word ptr [ecx + 0x8d4c], dx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702162: mov ecx, dword ptr [esi + 0x19e]
        R.fpush(R.m.s32(((R.ecx + 0x4786) | 0) >>> 0)); // 702168: fild dword ptr [ecx + 0x4786]
        R.fcom(R.st[0], 1680.0); R.fpop(); // 70216e: fcomp qword ptr [0x96d810]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 702174: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 702176: test ah, 1
        if (!R.zf) { pc = 0x702180; continue; } // 702179: jne 0x702180
        pc = 0x70217b; continue;
      case 0x70217b:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1); // 70217b: mov byte ptr [esp + 0x18], 1
        pc = 0x702180; continue;
      case 0x702180:
        R.fpush(R.f32(((R.esp + 0x80) | 0))); // 702180: fld dword ptr [esp + 0x80]
        R.st[0] = R.st[0] * 9.0; // 702187: fmul dword ptr [0x96d754]
        R.st[0] = R.st[0] + 2.5; // 70218d: fadd qword ptr [0x968e18]
        R.ftol(); // 702193: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 702198: movsx ecx, al
        R.eax = (0x66666667) | 0; // 70219b: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7021a0: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 7021a2: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 7021a4: mov ecx, edx
        R.eax = ((R.edx >>> 0)) | 0; // 7021a6: mov eax, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 7021a8: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7021ab: add eax, ecx
        R.edx = ((R.edx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7021ad: mov dl, 5
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 7021af: imul dl
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7021b1: mov byte ptr [esp + 0x1b], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7021b5: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x39, 8); // 7021bc: cmp al, 0x39
        if (R.zf) { pc = 0x7021c4; continue; } // 7021be: je 0x7021c4
        pc = 0x7021c0; continue;
      case 0x7021c0:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7021c0: cmp al, 3
        if (!R.zf) { pc = 0x7021c9; continue; } // 7021c2: jne 0x7021c9
        pc = 0x7021c4; continue;
      case 0x7021c4:
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x5); // 7021c4: mov byte ptr [esp + 0x28], 5
        pc = 0x7021c9; continue;
      case 0x7021c9:
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 7021c9: cmp al, 0x33
        if (!R.zf) { pc = 0x7021d5; continue; } // 7021cb: jne 0x7021d5
        pc = 0x7021cd; continue;
      case 0x7021cd:
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, 0x78); // 7021cd: mov dword ptr [esp + 0x64], 0x78
        pc = 0x7021d5; continue;
      case 0x7021d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7021d5: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7021d8: test al, al
        if (!R.zf) { pc = 0x7021e0; continue; } // 7021da: jne 0x7021e0
        pc = 0x7021dc; continue;
      case 0x7021dc:
        R.push(0xb); // 7021dc: push 0xb
        pc = 0x7021e1; continue; // 7021de: jmp 0x7021e1
      case 0x7021e0:
        R.push((R.ebp >>> 0)); // 7021e0: push ebp
        pc = 0x7021e1; continue;
      case 0x7021e1:
        R.push(0x4); // 7021e1: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 7021e3: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true }); // 7021e5: call 0x6f09b0
        R.eax = (((R.esp + 0x7c) | 0)) | 0; // 7021ea: lea eax, [esp + 0x7c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7021ee: mov dl, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 7021f4: push eax
        R.push((R.ecx >>> 0)); // 7021f5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7021f6: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7021f9: mov al, byte ptr [esi + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 7021ff: dec cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 702201: neg cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 702203: sbb cl, cl
        R.st[0] = R.st[0] + 1.0; // 702205: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 70220b: fstp dword ptr [esp]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xb, 32)) | 0; // 70220e: and ecx, 0xb
        R.push((R.ecx >>> 0)); // 702211: push ecx
        R.push(0x4); // 702212: push 4
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 702214: movsx cx, byte ptr [esp + 0x6a8]
        R.push((R.edx >>> 0)); // 70221d: push edx
        R.push((R.eax >>> 0)); // 70221e: push eax
        R.push((R.ecx >>> 0)); // 70221f: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 702220: mov ecx, esi
        R.call(0x713e90, { n: 7, thisEcx: true, calleeClean: true }); // 702222: call 0x713e90
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 702227: mov byte ptr [esp + 0x10], al
        R.eax = (((R.m.u16(((R.esp + 0x7c) | 0) >>> 0)) << 16 >> 16)) | 0; // 70222b: movsx eax, word ptr [esp + 0x7c]
        R.edx = R.eax < 0 ? -1 : 0; // 702230: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 702231: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 702233: sar eax, 1
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 702235: neg eax
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x39) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 702237: add word ptr [esi + 0x39], ax
        R.edx = (((R.m.u16(((R.esp + 0x7c) | 0) >>> 0)) << 16 >> 16)) | 0; // 70223b: movsx edx, word ptr [esp + 0x7c]
        R.push((R.edx >>> 0)); // 702240: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702241: call 0x90cfc0
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, (R.eax >>> 0)); // 702246: mov dword ptr [esp + 0x80], eax
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 70224d: sub edi, eax
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70224f: mov eax, dword ptr [esi + 0x19e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702255: add esp, 4
        R.m.w32(((R.esp + 0x69c) | 0) >>> 0, (R.edi >>> 0)); // 702258: mov dword ptr [esp + 0x69c], edi
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf5aa) | 0) >>> 0), 32); // 70225f: cmp esi, dword ptr [eax + 0xf5aa]
        if (!R.zf) { pc = 0x7022fd; continue; } // 702265: jne 0x7022fd
        pc = 0x70226b; continue;
      case 0x70226b:
        R.eax = (R.m.u32(((R.eax + 0xf5a6) | 0) >>> 0)) | 0; // 70226b: mov eax, dword ptr [eax + 0xf5a6]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 702271: cmp eax, ebp
        if (R.zf) { pc = 0x7022fd; continue; } // 702273: je 0x7022fd
        pc = 0x702279; continue;
      case 0x702279:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 702279: mov cx, word ptr [esi + 0x198]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x12, 16); // 702280: cmp cx, 0x12
        if (R.zf) { pc = 0x7022fd; continue; } // 702284: je 0x7022fd
        pc = 0x702286; continue;
      case 0x702286:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x11, 16); // 702286: cmp cx, 0x11
        if (R.zf) { pc = 0x7022fd; continue; } // 70228a: je 0x7022fd
        pc = 0x70228c; continue;
      case 0x70228c:
        R.sub(R.m.u16(((R.esi + 0x29) | 0) >>> 0), 0xff9c, 16); // 70228c: cmp word ptr [esi + 0x29], -0x64
        if (!R.cLE) { pc = 0x702299; continue; } // 702291: jg 0x702299
        pc = 0x702293; continue;
      case 0x702293:
        R.sub(((R.edi >>> 0) & 0xffff), 0x64, 16); // 702293: cmp di, 0x64
        if (R.cLE) { pc = 0x7022fd; continue; } // 702297: jle 0x7022fd
        pc = 0x702299; continue;
      case 0x702299:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 702299: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x7022fd; continue; } // 7022a1: jne 0x7022fd
        pc = 0x7022a3; continue;
      case 0x7022a3:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7022a3: mov cx, word ptr [eax + 0x198]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x34, 16); // 7022aa: cmp cx, 0x34
        if (R.zf) { pc = 0x7022f5; continue; } // 7022ae: je 0x7022f5
        pc = 0x7022b0; continue;
      case 0x7022b0:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x37, 16); // 7022b0: cmp cx, 0x37
        if (R.zf) { pc = 0x7022f5; continue; } // 7022b4: je 0x7022f5
        pc = 0x7022b6; continue;
      case 0x7022b6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7022b6: mov cl, byte ptr [eax + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7022b9: inc cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7022bb: mov byte ptr [eax + 3], cl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7022be: mov eax, dword ptr [esi + 0x19e]
        R.edx = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 7022c4: movsx edx, word ptr [esi + 0x29]
        R.ecx = (R.m.u32(((R.eax + 0xf5a6) | 0) >>> 0)) | 0; // 7022c8: mov ecx, dword ptr [eax + 0xf5a6]
        R.eax = (0x55555556) | 0; // 7022ce: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7022d3: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 7022d5: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7022d7: shr eax, 0x1f
        R.edx = (((R.edx + R.eax + 0xe1) | 0)) | 0; // 7022da: lea edx, [edx + eax + 0xe1]
        R.m.w16(((R.ecx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7022e1: add word ptr [ecx + 0x35], dx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7022e5: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4782) | 0) >>> 0), 0x113, 32)); // 7022eb: add dword ptr [eax + 0x4782], 0x113
        pc = 0x7022f5; continue;
      case 0x7022f5:
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x1); // 7022f5: mov dword ptr [esp + 0x68], 1
        pc = 0x7022fd; continue;
      case 0x7022fd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7022fd: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702300: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 702306: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 702308: sete al
        R.push((R.eax >>> 0)); // 70230b: push eax
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 70230c: call 0x6ce110
        R.ebx = ((R.eax >>> 0)) | 0; // 702311: mov ebx, eax
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 702313: cmp ebx, ebp
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ebx >>> 0)); // 702315: mov dword ptr [esp + 0x48], ebx
        if (!R.zf) { pc = 0x70238e; continue; } // 702319: jne 0x70238e
        pc = 0x70231b; continue;
      case 0x70231b:
        R.ecx = (((R.esp + 0x494) | 0)) | 0; // 70231b: lea ecx, [esp + 0x494]
        R.edx = (((R.esp + 0x294) | 0)) | 0; // 702322: lea edx, [esp + 0x294]
        R.push((R.ecx >>> 0)); // 702329: push ecx
        R.push((R.edx >>> 0)); // 70232a: push edx
        R.push((R.ebp >>> 0)); // 70232b: push ebp
        R.push((R.ebp >>> 0)); // 70232c: push ebp
        R.push(0xa16058); // 70232d: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 702332: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 702337: add esp, 0x14
        R.eax = (((R.esp + 0x494) | 0)) | 0; // 70233a: lea eax, [esp + 0x494]
        R.ecx = (((R.esp + 0x294) | 0)) | 0; // 702341: lea ecx, [esp + 0x294]
        R.push(0x2e0b); // 702348: push 0x2e0b
        R.push((R.eax >>> 0)); // 70234d: push eax
        R.push((R.ecx >>> 0)); // 70234e: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 70234f: call 0x90d130
        R.push((R.eax >>> 0)); // 702354: push eax
        R.push(0x9870e8); // 702355: push 0x9870e8
        R.push(0xae24d0); // 70235a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 70235f: call 0x944c9f
        R.push((R.ebp >>> 0)); // 702364: push ebp
        R.push(0xae24d0); // 702365: push 0xae24d0
        R.push(0x9870e0); // 70236a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 70236f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 702374: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 702377: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 70237d: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 702382: call 0x5a8f60
        R.push(0xffffffff); // 702387: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 702389: call 0x945934
        pc = 0x70238e; continue;
      case 0x70238e:
        R.eax = (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) << 24 >> 24)) | 0; // 70238e: movsx eax, byte ptr [esp + 0x698]
        R.eax = (R.add((R.eax >>> 0), 0xffffffea, 32)) | 0; // 702396: add eax, -0x16
        R.sub((R.eax >>> 0), 0x24, 32); // 702399: cmp eax, 0x24
        if (!R.cBE) { pc = 0x7023e1; continue; } // 70239c: ja 0x7023e1
        pc = 0x70239e; continue;
      case 0x70239e:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70239e: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_70a5a8_1u, 0x70a5a8, 1, ((R.eax + 0x70a5a8) | 0))) & 0xff) << 0)) | 0; // 7023a0: mov dl, byte ptr [eax + 0x70a5a8]
        pc = [0x7023ad, 0x7023b4, 0x7023bb, 0x7023ce, 0x7023e1][R.edx >>> 0]; continue; // 7023a6: jmp dword ptr [edx*4 + 0x70a594]
      case 0x7023ad:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 7023ad: mov byte ptr [esp + 0x1c], 0
        pc = 0x7023ef; continue; // 7023b2: jmp 0x7023ef
      case 0x7023b4:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 7023b4: mov byte ptr [esp + 0x1c], 1
        pc = 0x7023ef; continue; // 7023b9: jmp 0x7023ef
      case 0x7023bb:
        R.push(0x3); // 7023bb: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7023bd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7023c2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7023c5: test eax, eax
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, !R.zf ? 1 : 0); // 7023c7: setne byte ptr [esp + 0x1c]
        pc = 0x7023ef; continue; // 7023cc: jmp 0x7023ef
      case 0x7023ce:
        R.push(0x4); // 7023ce: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7023d0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7023d5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7023d8: test eax, eax
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, R.zf ? 1 : 0); // 7023da: sete byte ptr [esp + 0x1c]
        pc = 0x7023ef; continue; // 7023df: jmp 0x7023ef
      case 0x7023e1:
        R.push(0x2); // 7023e1: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7023e3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7023e8: add esp, 4
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7023eb: mov byte ptr [esp + 0x1c], al
        pc = 0x7023ef; continue;
      case 0x7023ef:
        R.edx = (R.m.u32(((R.esp + 0x698) | 0) >>> 0)) | 0; // 7023ef: mov edx, dword ptr [esp + 0x698]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7023f6: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7023fa: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 7023fe: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7023ff: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 702403: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702404: mov cl, byte ptr [esi + 0x103]
        R.push((R.edx >>> 0)); // 70240a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70240b: mov dl, byte ptr [esi + 0x102]
        R.push((R.eax >>> 0)); // 702411: push eax
        R.push((R.ecx >>> 0)); // 702412: push ecx
        R.push((R.edx >>> 0)); // 702413: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 702414: mov ecx, ebx
        R.call(0x700420, { n: 6, thisEcx: true, calleeClean: true }); // 702416: call 0x700420
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70241b: mov cl, byte ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 70241f: mov dword ptr [esp + 0x38], eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 702423: test cl, cl
        if (!R.zf) { pc = 0x70243f; continue; } // 702425: jne 0x70243f
        pc = 0x702427; continue;
      case 0x702427:
        R.sub(((R.eax >>> 0) & 0xffff), 0x177, 16); // 702427: cmp ax, 0x177
        if (R.cLE) { pc = 0x702434; continue; } // 70242b: jle 0x702434
        pc = 0x70242d; continue;
      case 0x70242d:
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x1); // 70242d: mov byte ptr [esp + 0x1a], 1
        pc = 0x70243f; continue; // 702432: jmp 0x70243f
      case 0x702434:
        R.sub(((R.eax >>> 0) & 0xffff), 0x104, 16); // 702434: cmp ax, 0x104
        if (R.cLE) { pc = 0x70243f; continue; } // 702438: jle 0x70243f
        pc = 0x70243a; continue;
      case 0x70243a:
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x1); // 70243a: mov byte ptr [esp + 0x19], 1
        pc = 0x70243f; continue;
      case 0x70243f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70243f: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x4, 8); // 702445: cmp byte ptr [ecx + 0x8ea9], 4
        if (R.zf) { pc = 0x702498; continue; } // 70244c: je 0x702498
        pc = 0x70244e; continue;
      case 0x70244e:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x4, 8); // 70244e: cmp byte ptr [esp + 0x6a4], 4
        if (R.zf) { pc = 0x702498; continue; } // 702456: je 0x702498
        pc = 0x702458; continue;
      case 0x702458:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702458: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 70245f: cmp al, 0x33
        if (R.zf) { pc = 0x702498; continue; } // 702461: je 0x702498
        pc = 0x702463; continue;
      case 0x702463:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 702463: cmp al, 0x35
        if (R.zf) { pc = 0x702498; continue; } // 702465: je 0x702498
        pc = 0x702467; continue;
      case 0x702467:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 702467: mov eax, dword ptr [esp + 0x20]
        R.edx = (((R.esp + 0x84) | 0)) | 0; // 70246b: lea edx, [esp + 0x84]
        R.push((R.eax >>> 0)); // 702472: push eax
        R.push((R.edx >>> 0)); // 702473: push edx
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 702474: lea eax, [esp + 0x38]
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 702478: lea edx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 70247c: push eax
        R.push((R.edx >>> 0)); // 70247d: push edx
        R.eax = (((R.esp + 0x5d) | 0)) | 0; // 70247e: lea eax, [esp + 0x5d]
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 702482: lea edx, [esp + 0x5c]
        R.push((R.eax >>> 0)); // 702486: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702487: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 70248a: push edx
        R.push(0x6d); // 70248b: push 0x6d
        R.push((R.eax >>> 0)); // 70248d: push eax
        R.push((R.esi >>> 0)); // 70248e: push esi
        R.call(0x6c87e0, { n: 9, thisEcx: true, calleeClean: true }); // 70248f: call 0x6c87e0
        R.edi = ((R.eax >>> 0)) | 0; // 702494: mov edi, eax
        pc = 0x70249a; continue; // 702496: jmp 0x70249a
      case 0x702498:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 702498: xor edi, edi
        pc = 0x70249a; continue;
      case 0x70249a:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 70249a: movsx cx, byte ptr [esp + 0x30]
        R.push(0x0); // 7024a0: push 0
        R.push((R.ecx >>> 0)); // 7024a2: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7024a3: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 7024a9: push edi
        R.push(0x6d); // 7024aa: push 0x6d
        R.push((R.esi >>> 0)); // 7024ac: push esi
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.edi >>> 0)); // 7024ad: mov dword ptr [esp + 0x8c], edi
        R.call(0x6cfe10, { n: 5, thisEcx: true, calleeClean: true }); // 7024b4: call 0x6cfe10
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7024b9: test edi, edi
        if (R.zf) { pc = 0x70354d; continue; } // 7024bb: je 0x70354d
        pc = 0x7024c1; continue;
      case 0x7024c1:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x70) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7024c1: mov dx, word ptr [esp + 0x70]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x19c) | 0) >>> 0), 16); // 7024c6: cmp dx, word ptr [esi + 0x19c]
        if (R.cL) { pc = 0x702644; continue; } // 7024cd: jl 0x702644
        pc = 0x7024d3; continue;
      case 0x7024d3:
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 7024d3: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 7024d7: lea ecx, [esp + 0x74]
        R.push((R.eax >>> 0)); // 7024db: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7024dc: mov eax, dword ptr [esp + 0x34]
        R.edx = (((R.esp + 0x8c) | 0)) | 0; // 7024e0: lea edx, [esp + 0x8c]
        R.push((R.ecx >>> 0)); // 7024e7: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7024e8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 7024ee: push edx
        R.push(0xffffffff); // 7024ef: push -1
        R.push((R.eax >>> 0)); // 7024f1: push eax
        R.push((R.esi >>> 0)); // 7024f2: push esi
        R.push((R.edi >>> 0)); // 7024f3: push edi
        R.call(0x6cfc60, { n: 7, thisEcx: true, calleeClean: true }); // 7024f4: call 0x6cfc60
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7024f9: mov byte ptr [esp + 0x2c], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7024fd: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702503: mov al, byte ptr [ecx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702509: test al, al
        if (R.zf) { pc = 0x702538; continue; } // 70250b: je 0x702538
        pc = 0x70250d; continue;
      case 0x70250d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70250d: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702510: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702512: mov al, byte ptr [edi + 0x102]
        if (!R.zf) { pc = 0x7025b6; continue; } // 702518: jne 0x7025b6
        pc = 0x70251e; continue;
      case 0x70251e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70251e: cmp al, 2
        if (R.cL) { pc = 0x702538; continue; } // 702520: jl 0x702538
        pc = 0x702522; continue;
      case 0x702522:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 702522: cmp al, 6
        if (!R.cLE) { pc = 0x702538; continue; } // 702524: jg 0x702538
        pc = 0x702526; continue;
      case 0x702526:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702526: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70252c: cmp al, 0xa
        if (R.cL) { pc = 0x702538; continue; } // 70252e: jl 0x702538
        pc = 0x702530; continue;
      case 0x702530:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 702530: cmp al, 0xb
        if (R.cLE) { pc = 0x7025dc; continue; } // 702532: jle 0x7025dc
        pc = 0x702538; continue;
      case 0x702538:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702538: mov al, byte ptr [esp + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70253c: test al, al
        if (R.zf) { pc = 0x702649; continue; } // 70253e: je 0x702649
        pc = 0x702544; continue;
      case 0x702544:
        R.push(0x32); // 702544: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702546: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70254b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70254e: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 702550: mov eax, dword ptr [esp + 0x84]
        if (!R.zf) { pc = 0x7026c2; continue; } // 702557: jne 0x7026c2
        pc = 0x70255d; continue;
      case 0x70255d:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x4, 8); // 70255d: cmp byte ptr [esp + 0x6a4], 4
        if (R.zf) { pc = 0x7026c2; continue; } // 702565: je 0x7026c2
        pc = 0x70256b; continue;
      case 0x70256b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70256b: test al, al
        if (!R.zf) { pc = 0x7026c2; continue; } // 70256d: jne 0x7026c2
        pc = 0x702573; continue;
      case 0x702573:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 702573: mov eax, dword ptr [esp + 0x74]
        R.ecx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 702577: mov ecx, dword ptr [esp + 0x88]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70257e: mov dl, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 702584: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702585: mov al, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 70258b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 70258c: mov ecx, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 702590: push edx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 702591: movsx dx, byte ptr [esp + 0x3c]
        R.push((R.eax >>> 0)); // 702597: push eax
        R.push((R.ecx >>> 0)); // 702598: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702599: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70259f: push 0
        R.push((R.esi >>> 0)); // 7025a1: push esi
        R.push((R.edi >>> 0)); // 7025a2: push edi
        R.push((R.edx >>> 0)); // 7025a3: push edx
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 7025a4: call 0x6bb9a0
        R.m.w8(((R.esp + 0x6a4) | 0) >>> 0, 0x2); // 7025a9: mov byte ptr [esp + 0x6a4], 2
        pc = 0x702675; continue; // 7025b1: jmp 0x702675
      case 0x7025b6:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7025b6: cmp al, 2
        if (R.cL) { pc = 0x702538; continue; } // 7025b8: jl 0x702538
        pc = 0x7025be; continue;
      case 0x7025be:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7025be: cmp al, 6
        if (!R.cLE) { pc = 0x702538; continue; } // 7025c0: jg 0x702538
        pc = 0x7025c6; continue;
      case 0x7025c6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7025c6: mov al, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7025cc: test al, al
        if (R.cL) { pc = 0x702538; continue; } // 7025ce: jl 0x702538
        pc = 0x7025d4; continue;
      case 0x7025d4:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7025d4: cmp al, 1
        if (!R.cLE) { pc = 0x702538; continue; } // 7025d6: jg 0x702538
        pc = 0x7025dc; continue;
      case 0x7025dc:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7025dc: mov edx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 7025e0: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 7025e1: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7025e6: test al, al
        if (!R.zf) { pc = 0x702608; continue; } // 7025e8: jne 0x702608
        pc = 0x7025ea; continue;
      case 0x7025ea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7025ea: mov al, byte ptr [esp + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7025ee: test al, al
        if (!R.zf) { pc = 0x702608; continue; } // 7025f0: jne 0x702608
        pc = 0x7025f2; continue;
      case 0x7025f2:
        R.eax = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 7025f2: movsx eax, word ptr [edi + 0x31]
        R.push((R.eax >>> 0)); // 7025f6: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7025f7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7025fc: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 7025ff: cmp eax, -0xa
        if (!R.cL) { pc = 0x702538; continue; } // 702602: jge 0x702538
        pc = 0x702608; continue;
      case 0x702608:
        R.push(0x3); // 702608: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70260a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70260f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 702612: test eax, eax
        if (R.zf) { pc = 0x702538; continue; } // 702614: je 0x702538
        pc = 0x70261a; continue;
      case 0x70261a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70261a: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70261d: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702620: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702626: push 0
        R.push(0xffffffff); // 702628: push -1
        R.push(0xffffffff); // 70262a: push -1
        R.push((R.ecx >>> 0)); // 70262c: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70262d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 702633: push edx
        R.push((R.eax >>> 0)); // 702634: push eax
        R.push(0x2168); // 702635: push 0x2168
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70263a: call 0x6d6f70
        pc = 0x702538; continue; // 70263f: jmp 0x702538
      case 0x702644:
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 702644: mov byte ptr [esp + 0x2c], 0
        pc = 0x702649; continue;
      case 0x702649:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702649: mov al, byte ptr [esp + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70264d: test al, al
        if (R.zf) { pc = 0x702675; continue; } // 70264f: je 0x702675
        pc = 0x702651; continue;
      case 0x702651:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702651: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702654: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 702656: sete cl
        R.push((R.ecx >>> 0)); // 702659: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 70265a: mov ecx, esi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 70265c: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702661: test al, al
        if (!R.zf) { pc = 0x702670; continue; } // 702663: jne 0x702670
        pc = 0x702665; continue;
      case 0x702665:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x84) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702665: mov al, byte ptr [esp + 0x84]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70266c: test al, al
        if (R.zf) { pc = 0x702675; continue; } // 70266e: je 0x702675
        pc = 0x702670; continue;
      case 0x702670:
        R.ebp = (0x1) | 0; // 702670: mov ebp, 1
        pc = 0x702675; continue;
      case 0x702675:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 702675: movsx dx, byte ptr [esp + 0x30]
        R.m.w16(((R.edi + 0x198) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 70267b: mov word ptr [edi + 0x198], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702682: mov al, byte ptr [edi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 702685: inc al
        R.push((R.edi >>> 0)); // 702687: push edi
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 702688: mov byte ptr [edi + 4], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70268b: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 702691: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 702696: test al, 0x30
        if (R.zf) { pc = 0x702f1d; continue; } // 702698: je 0x702f1d
        pc = 0x70269e; continue;
      case 0x70269e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70269e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 7026a4: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7026a5: call 0x6c38c0
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 7026aa: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7026af: test ax, ax
        if (R.zf) { pc = 0x702f1d; continue; } // 7026b2: je 0x702f1d
        pc = 0x7026b8; continue;
      case 0x7026b8:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffc5, 16)); // 7026b8: add word ptr [edi + 0x35], -0x3b
        pc = 0x702f22; continue; // 7026bd: jmp 0x702f22
      case 0x7026c2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7026c2: mov cl, byte ptr [esp + 0x2c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7026c6: test cl, cl
        if (R.zf) { pc = 0x702649; continue; } // 7026c8: je 0x702649
        pc = 0x7026ce; continue;
      case 0x7026ce:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7026ce: mov ecx, dword ptr [esp + 0x44]
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 7026d2: lea edx, [esp + 0x90]
        R.push((R.ecx >>> 0)); // 7026d9: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 7026da: mov ecx, dword ptr [esp + 0x8c]
        R.push((R.edx >>> 0)); // 7026e1: push edx
        R.push((R.eax >>> 0)); // 7026e2: push eax
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 7026e3: mov eax, dword ptr [esp + 0x80]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 7026ea: lea edx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 7026ee: push eax
        R.push((R.ecx >>> 0)); // 7026ef: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7026f0: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 7026f6: push edx
        R.push((R.esi >>> 0)); // 7026f7: push esi
        R.push((R.edi >>> 0)); // 7026f8: push edi
        R.call(0x6cfcd0, { n: 8, thisEcx: true, calleeClean: true }); // 7026f9: call 0x6cfcd0
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 7026fe: movsx eax, byte ptr [esp + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 702703: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 702704: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x702891; continue; } // 702707: ja 0x702891
        pc = 0x70270d; continue;
      case 0x70270d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 70270d: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_70a600_1u, 0x70a600, 1, ((R.eax + 0x70a600) | 0))) & 0xff) << 0)) | 0; // 70270f: mov cl, byte ptr [eax + 0x70a600]
        pc = [0x702811, 0x702871, 0x7027a8, 0x702831, 0x7027cb, 0x7027ee, 0x70273f, 0x702762, 0x702785, 0x70271c, 0x702851, 0x702891][R.ecx >>> 0]; continue; // 702715: jmp dword ptr [ecx*4 + 0x70a5d0]
      case 0x70271c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70271c: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70271f: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702722: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702728: push 0
        R.push((R.edx >>> 0)); // 70272a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70272b: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70272e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70272f: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702732: push edx
        R.push((R.ecx >>> 0)); // 702733: push ecx
        R.push((R.eax >>> 0)); // 702734: push eax
        R.push(0x1fea); // 702735: push 0x1fea
        pc = 0x7028af; continue; // 70273a: jmp 0x7028af
      case 0x70273f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70273f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702742: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702745: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70274b: push 0
        R.push((R.edx >>> 0)); // 70274d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70274e: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702751: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702752: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702755: push edx
        R.push((R.ecx >>> 0)); // 702756: push ecx
        R.push((R.eax >>> 0)); // 702757: push eax
        R.push(0x1feb); // 702758: push 0x1feb
        pc = 0x7028af; continue; // 70275d: jmp 0x7028af
      case 0x702762:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702762: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702765: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702768: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70276e: push 0
        R.push((R.edx >>> 0)); // 702770: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702771: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702774: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702775: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702778: push edx
        R.push((R.ecx >>> 0)); // 702779: push ecx
        R.push((R.eax >>> 0)); // 70277a: push eax
        R.push(0x1fec); // 70277b: push 0x1fec
        pc = 0x7028af; continue; // 702780: jmp 0x7028af
      case 0x702785:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702785: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702788: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70278b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702791: push 0
        R.push((R.edx >>> 0)); // 702793: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702794: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702797: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702798: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70279b: push edx
        R.push((R.ecx >>> 0)); // 70279c: push ecx
        R.push((R.eax >>> 0)); // 70279d: push eax
        R.push(0x1fed); // 70279e: push 0x1fed
        pc = 0x7028af; continue; // 7027a3: jmp 0x7028af
      case 0x7027a8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027a8: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027ab: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7027ae: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7027b4: push 0
        R.push((R.edx >>> 0)); // 7027b6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027b7: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 7027ba: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027bb: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 7027be: push edx
        R.push((R.ecx >>> 0)); // 7027bf: push ecx
        R.push((R.eax >>> 0)); // 7027c0: push eax
        R.push(0x1fee); // 7027c1: push 0x1fee
        pc = 0x7028af; continue; // 7027c6: jmp 0x7028af
      case 0x7027cb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027cb: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027ce: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7027d1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7027d7: push 0
        R.push((R.edx >>> 0)); // 7027d9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027da: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 7027dd: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027de: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 7027e1: push edx
        R.push((R.ecx >>> 0)); // 7027e2: push ecx
        R.push((R.eax >>> 0)); // 7027e3: push eax
        R.push(0x1ff2); // 7027e4: push 0x1ff2
        pc = 0x7028af; continue; // 7027e9: jmp 0x7028af
      case 0x7027ee:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027ee: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027f1: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7027f4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7027fa: push 0
        R.push((R.edx >>> 0)); // 7027fc: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7027fd: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702800: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702801: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702804: push edx
        R.push((R.ecx >>> 0)); // 702805: push ecx
        R.push((R.eax >>> 0)); // 702806: push eax
        R.push(0x1fef); // 702807: push 0x1fef
        pc = 0x7028af; continue; // 70280c: jmp 0x7028af
      case 0x702811:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702811: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702814: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702817: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70281d: push 0
        R.push((R.edx >>> 0)); // 70281f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702820: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702823: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702824: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702827: push edx
        R.push((R.ecx >>> 0)); // 702828: push ecx
        R.push((R.eax >>> 0)); // 702829: push eax
        R.push(0x1ff1); // 70282a: push 0x1ff1
        pc = 0x7028af; continue; // 70282f: jmp 0x7028af
      case 0x702831:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702831: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702834: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702837: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70283d: push 0
        R.push((R.edx >>> 0)); // 70283f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702840: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702843: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702844: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702847: push edx
        R.push((R.ecx >>> 0)); // 702848: push ecx
        R.push((R.eax >>> 0)); // 702849: push eax
        R.push(0x1ff0); // 70284a: push 0x1ff0
        pc = 0x7028af; continue; // 70284f: jmp 0x7028af
      case 0x702851:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702851: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702854: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702857: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70285d: push 0
        R.push((R.edx >>> 0)); // 70285f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702860: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702863: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702864: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702867: push edx
        R.push((R.ecx >>> 0)); // 702868: push ecx
        R.push((R.eax >>> 0)); // 702869: push eax
        R.push(0x1ff3); // 70286a: push 0x1ff3
        pc = 0x7028af; continue; // 70286f: jmp 0x7028af
      case 0x702871:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702871: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702874: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702877: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70287d: push 0
        R.push((R.edx >>> 0)); // 70287f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702880: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702883: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702884: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702887: push edx
        R.push((R.ecx >>> 0)); // 702888: push ecx
        R.push((R.eax >>> 0)); // 702889: push eax
        R.push(0x1ff4); // 70288a: push 0x1ff4
        pc = 0x7028af; continue; // 70288f: jmp 0x7028af
      case 0x702891:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702891: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702894: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702897: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70289d: push 0
        R.push((R.edx >>> 0)); // 70289f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7028a0: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 7028a3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7028a4: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 7028a7: push edx
        R.push((R.ecx >>> 0)); // 7028a8: push ecx
        R.push((R.eax >>> 0)); // 7028a9: push eax
        R.push(0x1fe9); // 7028aa: push 0x1fe9
        pc = 0x7028af; continue;
      case 0x7028af:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7028af: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 7028b5: call 0x6d6f70
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x4, 8); // 7028ba: cmp byte ptr [esp + 0x6a4], 4
        if (!R.zf) { pc = 0x702934; continue; } // 7028c2: jne 0x702934
        pc = 0x7028c4; continue;
      case 0x7028c4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7028c4: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7028c7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7028cd: push 0
        R.push(0xffffffff); // 7028cf: push -1
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7028d1: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 7028d7: push -1
        R.push((R.edx >>> 0)); // 7028d9: push edx
        R.push(0xffffffff); // 7028da: push -1
        R.push((R.eax >>> 0)); // 7028dc: push eax
        R.push(0x1f7a); // 7028dd: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 7028e2: call 0x6d6f70
        R.eax = (((R.esp + 0x6a0) | 0)) | 0; // 7028e7: lea eax, [esp + 0x6a0]
        R.ecx = (((R.esp + 0x698) | 0)) | 0; // 7028ee: lea ecx, [esp + 0x698]
        R.push((R.eax >>> 0)); // 7028f5: push eax
        R.push((R.ecx >>> 0)); // 7028f6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7028f7: mov ecx, esi
        R.m.w8(((R.esp + 0x6a0) | 0) >>> 0, 0x33); // 7028f9: mov byte ptr [esp + 0x6a0], 0x33
        R.call(0x700bd0, { n: 2, thisEcx: true, calleeClean: true }); // 702901: call 0x700bd0
        R.edx = (R.m.u32(((R.esp + 0x6a0) | 0) >>> 0)) | 0; // 702906: mov edx, dword ptr [esp + 0x6a0]
        R.push(0x0); // 70290d: push 0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70290f: movsx eax, ax
        R.push(0x0); // 702912: push 0
        R.push(0x4); // 702914: push 4
        R.push((R.edx >>> 0)); // 702916: push edx
        R.push((R.eax >>> 0)); // 702917: push eax
        R.eax = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 702918: mov eax, dword ptr [esp + 0x6ac]
        R.ecx = ((R.esi >>> 0)) | 0; // 70291f: mov ecx, esi
        R.push((R.eax >>> 0)); // 702921: push eax
        R.call(0x702050, { n: 6, thisEcx: true, calleeClean: true }); // 702922: call 0x702050
        R.edi = (R.pop()) | 0; // 702927: pop edi
        R.esi = (R.pop()) | 0; // 702928: pop esi
        R.ebp = (R.pop()) | 0; // 702929: pop ebp
        R.ebx = (R.pop()) | 0; // 70292a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 70292b: add esp, 0x684
        return R.ret(6); // 702931: ret 0x18
      case 0x702934:
        R.eax = (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 702934: movsx eax, byte ptr [esp + 0x2c]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 702939: add eax, -2
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 70293c: or ebp, 0xffffffff
        R.sub((R.eax >>> 0), 0x3, 32); // 70293f: cmp eax, 3
        if (!R.cBE) { pc = 0x702967; continue; } // 702942: ja 0x702967
        pc = 0x702944; continue;
      case 0x702944:
        pc = [0x702959, 0x702952, 0x702960, 0x70294b][R.eax >>> 0]; continue; // 702944: jmp dword ptr [eax*4 + 0x70a630]
      case 0x70294b:
        R.ebp = (0x1ff6) | 0; // 70294b: mov ebp, 0x1ff6
        pc = 0x702982; continue; // 702950: jmp 0x702982
      case 0x702952:
        R.ebp = (0x1ff7) | 0; // 702952: mov ebp, 0x1ff7
        pc = 0x702982; continue; // 702957: jmp 0x702982
      case 0x702959:
        R.ebp = (0x1ff9) | 0; // 702959: mov ebp, 0x1ff9
        pc = 0x702982; continue; // 70295e: jmp 0x702982
      case 0x702960:
        R.ebp = (0x1ff8) | 0; // 702960: mov ebp, 0x1ff8
        pc = 0x702982; continue; // 702965: jmp 0x702982
      case 0x702967:
        R.push(0x7); // 702967: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702969: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) << 24 >> 24)) | 0; // 70296e: movsx ecx, byte ptr [esp + 0x78]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 702973: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702976: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 702979: cmp ecx, eax
        if (R.cLE) { pc = 0x702982; continue; } // 70297b: jle 0x702982
        pc = 0x70297d; continue;
      case 0x70297d:
        R.ebp = (0x210a) | 0; // 70297d: mov ebp, 0x210a
        pc = 0x702982; continue;
      case 0x702982:
        R.sub(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 0x7, 8); // 702982: cmp byte ptr [esp + 0x2c], 7
        if (!R.zf) { pc = 0x7029a1; continue; } // 702987: jne 0x7029a1
        pc = 0x702989; continue;
      case 0x702989:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702989: mov edx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 70298f: mov ebx, 0x1f79
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 702994: mov dword ptr [esp + 0x34], ebx
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x7); // 702998: mov byte ptr [edx + 0x8eb2], 7
        pc = 0x7029e2; continue; // 70299f: jmp 0x7029e2
      case 0x7029a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7029a1: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7029a4: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7029a6: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x702aa9; continue; } // 7029ac: jne 0x702aa9
        pc = 0x7029b2; continue;
      case 0x7029b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7029b2: cmp al, 2
        if (R.cL) { pc = 0x7029cc; continue; } // 7029b4: jl 0x7029cc
        pc = 0x7029b6; continue;
      case 0x7029b6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7029b6: cmp al, 6
        if (!R.cLE) { pc = 0x7029cc; continue; } // 7029b8: jg 0x7029cc
        pc = 0x7029ba; continue;
      case 0x7029ba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7029ba: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7029c0: cmp al, 0xa
        if (R.cL) { pc = 0x7029cc; continue; } // 7029c2: jl 0x7029cc
        pc = 0x7029c4; continue;
      case 0x7029c4:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7029c4: cmp al, 0xb
        if (R.cLE) { pc = 0x702acf; continue; } // 7029c6: jle 0x702acf
        pc = 0x7029cc; continue;
      case 0x7029cc:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7029cc: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 7029d2: mov ebx, 0x1f79
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 7029d7: mov dword ptr [esp + 0x34], ebx
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x6); // 7029db: mov byte ptr [ecx + 0x8eb2], 6
        pc = 0x7029e2; continue;
      case 0x7029e2:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7029e2: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7029e8: mov al, byte ptr [esi + 0x102]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 7029ee: cmp bx, 0x1f7a
        R.m.w8(((R.edx + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7029f3: mov byte ptr [edx + 0x8ea7], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7029f9: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7029ff: mov dl, byte ptr [esi + 0x103]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 702a05: mov byte ptr [ecx + 0x8ea8], dl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702a0b: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702a11: mov cl, byte ptr [esi + 0x27]
        R.m.w8(((R.eax + 0x8eae) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 702a14: mov byte ptr [eax + 0x8eae], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702a1a: mov edx, dword ptr [esi + 0x19e]
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, 0x0); // 702a20: mov dword ptr [edx + 0xf582], 0
        if (!R.zf) { pc = 0x702a4f; continue; } // 702a2a: jne 0x702a4f
        pc = 0x702a2c; continue;
      case 0x702a2c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702a2c: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702a2f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702a35: push 0
        R.push(0xffffffff); // 702a37: push -1
        R.push(0xffffffff); // 702a39: push -1
        R.push((R.ecx >>> 0)); // 702a3b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702a3c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 702a42: push -1
        R.push((R.eax >>> 0)); // 702a44: push eax
        R.push(0x1f7a); // 702a45: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 702a4a: call 0x6d6f70
        pc = 0x702a4f; continue;
      case 0x702a4f:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 702a4f: cmp bp, -1
        if (R.cLE) { pc = 0x702c40; continue; } // 702a53: jle 0x702c40
        pc = 0x702a59; continue;
      case 0x702a59:
        R.push(0x4); // 702a59: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702a5b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702a60: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 702a63: test eax, eax
        if (!R.zf) { pc = 0x702bfd; continue; } // 702a65: jne 0x702bfd
        pc = 0x702a6b; continue;
      case 0x702a6b:
        R.edx = (((R.m.u8(((R.esp + 0x74) | 0) >>> 0)) << 24 >> 24)) | 0; // 702a6b: movsx edx, byte ptr [esp + 0x74]
        R.push((R.edx >>> 0)); // 702a70: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702a71: call 0x90cfc0
        R.push(0x14); // 702a76: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 702a78: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702a7a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 702a7f: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 702a82: cmp ebx, eax
        if (R.cLE) { pc = 0x702bd4; continue; } // 702a84: jle 0x702bd4
        pc = 0x702a8a; continue;
      case 0x702a8a:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702a8a: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702a90: mov cl, byte ptr [edi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 702a93: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 702a95: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x702b8e; continue; } // 702a9b: jne 0x702b8e
        pc = 0x702aa1; continue;
      case 0x702aa1:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 702aa1: mov edx, dword ptr [edx + 0x20]
        pc = 0x702b91; continue; // 702aa4: jmp 0x702b91
      case 0x702aa9:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 702aa9: cmp al, 2
        if (R.cL) { pc = 0x7029cc; continue; } // 702aab: jl 0x7029cc
        pc = 0x702ab1; continue;
      case 0x702ab1:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 702ab1: cmp al, 6
        if (!R.cLE) { pc = 0x7029cc; continue; } // 702ab3: jg 0x7029cc
        pc = 0x702ab9; continue;
      case 0x702ab9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702ab9: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702abf: test al, al
        if (R.cL) { pc = 0x7029cc; continue; } // 702ac1: jl 0x7029cc
        pc = 0x702ac7; continue;
      case 0x702ac7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 702ac7: cmp al, 1
        if (!R.cLE) { pc = 0x7029cc; continue; } // 702ac9: jg 0x7029cc
        pc = 0x702acf; continue;
      case 0x702acf:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 702acf: cmp bp, -1
        if (!R.zf) { pc = 0x702b24; continue; } // 702ad3: jne 0x702b24
        pc = 0x702ad5; continue;
      case 0x702ad5:
        R.push(0x4); // 702ad5: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702ad7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702adc: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 702adf: sub eax, 0
        if (R.zf) { pc = 0x702b01; continue; } // 702ae2: je 0x702b01
        pc = 0x702ae4; continue;
      case 0x702ae4:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 702ae4: dec eax
        if (!R.zf) { pc = 0x702b24; continue; } // 702ae5: jne 0x702b24
        pc = 0x702ae7; continue;
      case 0x702ae7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702ae7: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702aea: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702af0: push 0
        R.push(0xffffffff); // 702af2: push -1
        R.push(0xffffffff); // 702af4: push -1
        R.push((R.ecx >>> 0)); // 702af6: push ecx
        R.push(0xffffffff); // 702af7: push -1
        R.push((R.eax >>> 0)); // 702af9: push eax
        R.push(0x20ec); // 702afa: push 0x20ec
        pc = 0x702b19; continue; // 702aff: jmp 0x702b19
      case 0x702b01:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702b01: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702b04: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702b0a: push 0
        R.push(0xffffffff); // 702b0c: push -1
        R.push(0xffffffff); // 702b0e: push -1
        R.push((R.edx >>> 0)); // 702b10: push edx
        R.push(0xffffffff); // 702b11: push -1
        R.push((R.eax >>> 0)); // 702b13: push eax
        R.push(0x20e9); // 702b14: push 0x20e9
        pc = 0x702b19; continue;
      case 0x702b19:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702b19: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 702b1f: call 0x6d6f70
        pc = 0x702b24; continue;
      case 0x702b24:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702b24: mov eax, dword ptr [esi + 0x19e]
        R.ebx = (0x1f7a) | 0; // 702b2a: mov ebx, 0x1f7a
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 702b2f: mov dword ptr [esp + 0x34], ebx
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x5); // 702b33: mov byte ptr [eax + 0x8eb2], 5
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702b3a: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x478a) | 0) >>> 0, (R.esi >>> 0)); // 702b40: mov dword ptr [ecx + 0x478a], esi
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 702b46: add word ptr [edi + 0x35], 0xfe0c
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 702b4c: mov edx, dword ptr [edi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 702b4f: movsx eax, byte ptr [edx + 0x5a]
        R.push((R.eax >>> 0)); // 702b53: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702b54: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702b59: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 702b5c: test eax, eax
        if (!R.zf) { pc = 0x7029e2; continue; } // 702b5e: jne 0x7029e2
        pc = 0x702b64; continue;
      case 0x702b64:
        R.push(0xa); // 702b64: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702b66: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702b6b: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 702b6e: mov ecx, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 702b70: neg al
        R.push((R.eax >>> 0)); // 702b72: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 702b73: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702b78: test al, al
        if (R.zf) { pc = 0x7029e2; continue; } // 702b7a: je 0x7029e2
        pc = 0x702b80; continue;
      case 0x702b80:
        R.push(0x0); // 702b80: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 702b82: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 702b84: call 0x6eecb0
        pc = 0x7029e2; continue; // 702b89: jmp 0x7029e2
      case 0x702b8e:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 702b8e: mov edx, dword ptr [edx + 0x1c]
        pc = 0x702b91; continue;
      case 0x702b91:
        R.ebx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 702b91: mov ebx, dword ptr [edx + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 702b94: test ebx, ebx
        if (R.zf) { pc = 0x702bd4; continue; } // 702b96: je 0x702bd4
        pc = 0x702b98; continue;
      case 0x702b98:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 702b98: test cl, cl
        if (!R.zf) { pc = 0x702ba7; continue; } // 702b9a: jne 0x702ba7
        pc = 0x702b9c; continue;
      case 0x702b9c:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 702b9c: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 702ba2: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x702bb0; continue; // 702ba5: jmp 0x702bb0
      case 0x702ba7:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 702ba7: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 702bad: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x702bb0; continue;
      case 0x702bb0:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 702bb0: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 702bb3: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x702bd4; continue; } // 702bb7: jne 0x702bd4
        pc = 0x702bb9; continue;
      case 0x702bb9:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702bb9: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 702bbf: push 0
        R.push(0xffffffff); // 702bc1: push -1
        R.push(0xffffffff); // 702bc3: push -1
        R.push(0x0); // 702bc5: push 0
        R.push(0x0); // 702bc7: push 0
        R.push((R.eax >>> 0)); // 702bc9: push eax
        R.push(0x20f5); // 702bca: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 702bcf: call 0x6d6f70
        pc = 0x702bd4; continue;
      case 0x702bd4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702bd4: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702bd7: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702bda: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702be0: push 0
        R.push(0xffffffff); // 702be2: push -1
        R.push(0xffffffff); // 702be4: push -1
        R.push((R.edx >>> 0)); // 702be6: push edx
        R.push((R.ecx >>> 0)); // 702be7: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702be8: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 702bee: push eax
        R.push(0x2109); // 702bef: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 702bf4: call 0x6d6f70
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 702bf9: mov ebx, dword ptr [esp + 0x34]
        pc = 0x702bfd; continue;
      case 0x702bfd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702bfd: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702c00: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702c03: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702c09: push 0
        R.push(0xffffffff); // 702c0b: push -1
        R.push(0xffffffff); // 702c0d: push -1
        R.push((R.edx >>> 0)); // 702c0f: push edx
        R.push((R.ecx >>> 0)); // 702c10: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702c11: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 702c17: push eax
        R.push((R.ebp >>> 0)); // 702c18: push ebp
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 702c19: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702c1e: mov al, byte ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 702c22: cmp al, 6
        if (R.zf) { pc = 0x702c32; continue; } // 702c24: je 0x702c32
        pc = 0x702c26; continue;
      case 0x702c26:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 702c26: cmp al, 3
        if (R.zf) { pc = 0x702c32; continue; } // 702c28: je 0x702c32
        pc = 0x702c2a; continue;
      case 0x702c2a:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 702c2a: cmp al, 4
        if (R.zf) { pc = 0x702c32; continue; } // 702c2c: je 0x702c32
        pc = 0x702c2e; continue;
      case 0x702c2e:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 702c2e: cmp al, 5
        if (!R.zf) { pc = 0x702c40; continue; } // 702c30: jne 0x702c40
        pc = 0x702c32; continue;
      case 0x702c32:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702c32: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 702c38: push 0
        R.push((R.edi >>> 0)); // 702c3a: push edi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 702c3b: call 0x6cda20
        pc = 0x702c40; continue;
      case 0x702c40:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 702c40: cmp bx, 0x1f7a
        if (R.zf) { pc = 0x702da7; continue; } // 702c45: je 0x702da7
        pc = 0x702c4b; continue;
      case 0x702c4b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702c4b: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 702c51: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702c53: mov dl, byte ptr [ecx + 0x8eb2]
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 702c59: mov byte ptr [esp + 0x6c], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702c5d: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 702c60: mov eax, dword ptr [esp + 0x6c]
        R.push((R.eax >>> 0)); // 702c64: push eax
        R.push((R.edx >>> 0)); // 702c65: push edx
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 702c66: call 0x6ceb90
        R.ebp = ((R.eax >>> 0)) | 0; // 702c6b: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 702c6d: test ebp, ebp
        if (!R.zf) { pc = 0x702c94; continue; } // 702c6f: jne 0x702c94
        pc = 0x702c71; continue;
      case 0x702c71:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702c71: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702c74: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ebp >>> 0)); // 702c7a: push ebp
        R.push(0xffffffff); // 702c7b: push -1
        R.push(0xffffffff); // 702c7d: push -1
        R.push((R.ecx >>> 0)); // 702c7f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702c80: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 702c86: push -1
        R.push((R.eax >>> 0)); // 702c88: push eax
        R.push((R.ebx >>> 0)); // 702c89: push ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 702c8a: call 0x6d6f70
        pc = 0x702da7; continue; // 702c8f: jmp 0x702da7
      case 0x702c94:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702c94: mov al, byte ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702c98: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 702c9b: push 0
        R.push(0xffffffff); // 702c9d: push -1
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 702c9f: cmp al, 7
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702ca1: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 702ca7: push -1
        R.push((R.edx >>> 0)); // 702ca9: push edx
        if (!R.zf) { pc = 0x702cb8; continue; } // 702caa: jne 0x702cb8
        pc = 0x702cac; continue;
      case 0x702cac:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702cac: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 702caf: push ecx
        R.push((R.eax >>> 0)); // 702cb0: push eax
        R.push(0x21e2); // 702cb1: push 0x21e2
        pc = 0x702cbc; continue; // 702cb6: jmp 0x702cbc
      case 0x702cb8:
        R.push(0xffffffff); // 702cb8: push -1
        R.push((R.eax >>> 0)); // 702cba: push eax
        R.push((R.ebx >>> 0)); // 702cbb: push ebx
        pc = 0x702cbc; continue;
      case 0x702cbc:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702cbc: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 702cc2: call 0x6d6f70
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f79, 16); // 702cc7: cmp bx, 0x1f79
        if (!R.zf) { pc = 0x702da7; continue; } // 702ccc: jne 0x702da7
        pc = 0x702cd2; continue;
      case 0x702cd2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702cd2: mov al, byte ptr [esp + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702cd6: test al, al
        if (!R.zf) { pc = 0x702da7; continue; } // 702cd8: jne 0x702da7
        pc = 0x702cde; continue;
      case 0x702cde:
        R.sub(R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 0x7, 8); // 702cde: cmp byte ptr [esp + 0x2c], 7
        if (!R.zf) { pc = 0x702d46; continue; } // 702ce3: jne 0x702d46
        pc = 0x702ce5; continue;
      case 0x702ce5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702ce5: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 702ce8: cmp al, 1
        if (!R.zf) { pc = 0x702cf5; continue; } // 702cea: jne 0x702cf5
        pc = 0x702cec; continue;
      case 0x702cec:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 702cec: cmp byte ptr [esi + 0x103], 4
        if (R.cL) { pc = 0x702d0a; continue; } // 702cf3: jl 0x702d0a
        pc = 0x702cf5; continue;
      case 0x702cf5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702cf5: test al, al
        if (!R.zf) { pc = 0x702da7; continue; } // 702cf7: jne 0x702da7
        pc = 0x702cfd; continue;
      case 0x702cfd:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 702cfd: cmp byte ptr [esi + 0x103], 7
        if (R.cLE) { pc = 0x702da7; continue; } // 702d04: jle 0x702da7
        pc = 0x702d0a; continue;
      case 0x702d0a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702d0a: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 702d0c: sete al
        R.push((R.eax >>> 0)); // 702d0f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 702d10: mov ecx, esi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 702d12: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702d17: test al, al
        if (!R.zf) { pc = 0x702da7; continue; } // 702d19: jne 0x702da7
        pc = 0x702d1f; continue;
      case 0x702d1f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702d1f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702d22: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702d25: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702d2b: push 0
        R.push(0xffffffff); // 702d2d: push -1
        R.push(0xffffffff); // 702d2f: push -1
        R.push((R.ecx >>> 0)); // 702d31: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702d32: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 702d38: push edx
        R.push((R.eax >>> 0)); // 702d39: push eax
        R.push(0x21e1); // 702d3a: push 0x21e1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 702d3f: call 0x6d6f70
        pc = 0x702da7; continue; // 702d44: jmp 0x702da7
      case 0x702d46:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702d46: mov al, byte ptr [esi + 0x102]
        R.ecx = ((R.esi >>> 0)) | 0; // 702d4c: mov ecx, esi
        R.push((R.eax >>> 0)); // 702d4e: push eax
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 702d4f: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702d54: test al, al
        if (R.zf) { pc = 0x702d7b; continue; } // 702d56: je 0x702d7b
        pc = 0x702d58; continue;
      case 0x702d58:
        R.ecx = ((R.esi >>> 0)) | 0; // 702d58: mov ecx, esi
        R.call(0x70df70, { n: 0, thisEcx: true, calleeClean: false }); // 702d5a: call 0x70df70
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702d5f: test al, al
        if (R.zf) { pc = 0x702d7b; continue; } // 702d61: je 0x702d7b
        pc = 0x702d63; continue;
      case 0x702d63:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702d63: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702d66: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702d69: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702d6f: push 0
        R.push((R.ecx >>> 0)); // 702d71: push ecx
        R.push((R.edx >>> 0)); // 702d72: push edx
        R.push((R.eax >>> 0)); // 702d73: push eax
        R.push(0x21df); // 702d74: push 0x21df
        pc = 0x702d9c; continue; // 702d79: jmp 0x702d9c
      case 0x702d7b:
        R.ecx = ((R.esi >>> 0)) | 0; // 702d7b: mov ecx, esi
        R.call(0x70df70, { n: 0, thisEcx: true, calleeClean: false }); // 702d7d: call 0x70df70
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702d82: test al, al
        if (R.zf) { pc = 0x702da7; continue; } // 702d84: je 0x702da7
        pc = 0x702d86; continue;
      case 0x702d86:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702d86: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702d89: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702d8c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702d92: push 0
        R.push((R.ecx >>> 0)); // 702d94: push ecx
        R.push((R.edx >>> 0)); // 702d95: push edx
        R.push((R.eax >>> 0)); // 702d96: push eax
        R.push(0x21e0); // 702d97: push 0x21e0
        pc = 0x702d9c; continue;
      case 0x702d9c:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702d9c: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 702da2: call 0x7002f0
        pc = 0x702da7; continue;
      case 0x702da7:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 702da7: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702dab: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 702db1: push eax
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 702db2: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702db7: test al, al
        if (!R.zf) { pc = 0x702f0b; continue; } // 702db9: jne 0x702f0b
        pc = 0x702dbf; continue;
      case 0x702dbf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702dbf: mov al, byte ptr [esp + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702dc3: test al, al
        if (R.zf) { pc = 0x702e3f; continue; } // 702dc5: je 0x702e3f
        pc = 0x702dc7; continue;
      case 0x702dc7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702dc7: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702dca: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702dcd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702dd3: push 0
        R.push((R.ecx >>> 0)); // 702dd5: push ecx
        R.push((R.edx >>> 0)); // 702dd6: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702dd7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 702ddd: push eax
        R.push(0x20dd); // 702dde: push 0x20dd
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 702de3: call 0x7002f0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702de8: mov al, byte ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 702dec: cmp al, 4
        if (R.zf) { pc = 0x702df4; continue; } // 702dee: je 0x702df4
        pc = 0x702df0; continue;
      case 0x702df0:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 702df0: cmp al, 5
        if (!R.zf) { pc = 0x702dfc; continue; } // 702df2: jne 0x702dfc
        pc = 0x702df4; continue;
      case 0x702df4:
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 702df4: mov byte ptr [edi + 0x16], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702df8: mov al, byte ptr [esp + 0x2c]
        pc = 0x702dfc; continue;
      case 0x702dfc:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 702dfc: cmp al, 6
        if (R.zf) { pc = 0x702e17; continue; } // 702dfe: je 0x702e17
        pc = 0x702e00; continue;
      case 0x702e00:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 702e00: cmp al, 3
        if (R.zf) { pc = 0x702e17; continue; } // 702e02: je 0x702e17
        pc = 0x702e04; continue;
      case 0x702e04:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 702e04: cmp al, 4
        if (R.zf) { pc = 0x702e17; continue; } // 702e06: je 0x702e17
        pc = 0x702e08; continue;
      case 0x702e08:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 702e08: cmp al, 5
        if (R.zf) { pc = 0x702e17; continue; } // 702e0a: je 0x702e17
        pc = 0x702e0c; continue;
      case 0x702e0c:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 702e0c: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x702eee; continue; } // 702e11: jne 0x702eee
        pc = 0x702e17; continue;
      case 0x702e17:
        R.push(0x2); // 702e17: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702e19: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702e1e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 702e21: test eax, eax
        if (!R.zf) { pc = 0x702eee; continue; } // 702e23: jne 0x702eee
        pc = 0x702e29; continue;
      case 0x702e29:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702e29: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702e2c: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 702e32: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 702e34: sete cl
        R.push(0x0); // 702e37: push 0
        R.push((R.ecx >>> 0)); // 702e39: push ecx
        pc = 0x702edd; continue; // 702e3a: jmp 0x702edd
      case 0x702e3f:
        R.push(0x9); // 702e3f: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702e41: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702e46: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 702e49: test eax, eax
        if (!R.zf) { pc = 0x702eee; continue; } // 702e4b: jne 0x702eee
        pc = 0x702e51; continue;
      case 0x702e51:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702e51: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702e54: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 702e5a: test cl, cl
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702e5c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 702e62: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 702e64: sete dl
        R.push((R.edx >>> 0)); // 702e67: push edx
        R.push((R.eax >>> 0)); // 702e68: push eax
        R.push(0x20df); // 702e69: push 0x20df
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 702e6e: call 0x70a860
        R.push(0x3); // 702e73: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702e75: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702e7a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 702e7d: test eax, eax
        if (!R.zf) { pc = 0x702ea3; continue; } // 702e7f: jne 0x702ea3
        pc = 0x702e81; continue;
      case 0x702e81:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702e81: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702e84: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 702e8a: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 702e8c: sete cl
        R.push(0x0); // 702e8f: push 0
        R.push((R.ecx >>> 0)); // 702e91: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702e92: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 702e98: push eax
        R.push(0x20e0); // 702e99: push 0x20e0
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 702e9e: call 0x70a860
        pc = 0x702ea3; continue;
      case 0x702ea3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702ea3: mov al, byte ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 702ea7: cmp al, 6
        if (R.zf) { pc = 0x702ebe; continue; } // 702ea9: je 0x702ebe
        pc = 0x702eab; continue;
      case 0x702eab:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 702eab: cmp al, 3
        if (R.zf) { pc = 0x702ebe; continue; } // 702ead: je 0x702ebe
        pc = 0x702eaf; continue;
      case 0x702eaf:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 702eaf: cmp al, 4
        if (R.zf) { pc = 0x702ebe; continue; } // 702eb1: je 0x702ebe
        pc = 0x702eb3; continue;
      case 0x702eb3:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 702eb3: cmp al, 5
        if (R.zf) { pc = 0x702ebe; continue; } // 702eb5: je 0x702ebe
        pc = 0x702eb7; continue;
      case 0x702eb7:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 702eb7: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x702eee; continue; } // 702ebc: jne 0x702eee
        pc = 0x702ebe; continue;
      case 0x702ebe:
        R.push(0x2); // 702ebe: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702ec0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702ec5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 702ec8: test eax, eax
        if (!R.zf) { pc = 0x702eee; continue; } // 702eca: jne 0x702eee
        pc = 0x702ecc; continue;
      case 0x702ecc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702ecc: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702ecf: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 702ed5: test cl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 702ed7: sete dl
        R.push(0x0); // 702eda: push 0
        R.push((R.edx >>> 0)); // 702edc: push edx
        pc = 0x702edd; continue;
      case 0x702edd:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 702edd: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 702ee3: push eax
        R.push(0x20d9); // 702ee4: push 0x20d9
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 702ee9: call 0x70a860
        pc = 0x702eee; continue;
      case 0x702eee:
        R.eax = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 702eee: mov eax, dword ptr [esp + 0x90]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702ef5: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 702efb: push eax
        R.push((R.edi >>> 0)); // 702efc: push edi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 702efd: call 0x6bb8d0
        R.push(0x0); // 702f02: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 702f04: mov ecx, edi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 702f06: call 0x716e10
        pc = 0x702f0b; continue;
      case 0x702f0b:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffe7, 16)); // 702f0b: add word ptr [edi + 0x35], -0x19
        R.edi = (R.pop()) | 0; // 702f10: pop edi
        R.esi = (R.pop()) | 0; // 702f11: pop esi
        R.ebp = (R.pop()) | 0; // 702f12: pop ebp
        R.ebx = (R.pop()) | 0; // 702f13: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 702f14: add esp, 0x684
        return R.ret(6); // 702f1a: ret 0x18
      case 0x702f1d:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffba, 16)); // 702f1d: add word ptr [edi + 0x35], -0x46
        pc = 0x702f22; continue;
      case 0x702f22:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x69c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 702f22: mov ax, word ptr [esp + 0x69c]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x70) | 0) >>> 0), 16); // 702f2a: cmp ax, word ptr [esp + 0x70]
        if (!R.cLE) { pc = 0x70353c; continue; } // 702f2f: jg 0x70353c
        pc = 0x702f35; continue;
      case 0x702f35:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 702f35: mov ecx, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 702f39: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702f3a: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 702f40: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702f45: test al, al
        if (!R.zf) { pc = 0x702f67; continue; } // 702f47: jne 0x702f67
        pc = 0x702f49; continue;
      case 0x702f49:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702f49: mov al, byte ptr [esp + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702f4d: test al, al
        if (!R.zf) { pc = 0x702f67; continue; } // 702f4f: jne 0x702f67
        pc = 0x702f51; continue;
      case 0x702f51:
        R.edx = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 702f51: movsx edx, word ptr [edi + 0x31]
        R.push((R.edx >>> 0)); // 702f55: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702f56: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702f5b: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 702f5e: cmp eax, -0xa
        if (!R.cL) { pc = 0x7031c4; continue; } // 702f61: jge 0x7031c4
        pc = 0x702f67; continue;
      case 0x702f67:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702f67: mov al, byte ptr [edi + 0x27]
        R.ecx = ((R.edi >>> 0)) | 0; // 702f6a: mov ecx, edi
        R.push((R.eax >>> 0)); // 702f6c: push eax
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 702f6d: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 702f72: test al, al
        if (R.zf) { pc = 0x7031c4; continue; } // 702f74: je 0x7031c4
        pc = 0x702f7a; continue;
      case 0x702f7a:
        R.push(0x2); // 702f7a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 702f7c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 702f81: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 702f84: test eax, eax
        if (!R.zf) { pc = 0x7031c4; continue; } // 702f86: jne 0x7031c4
        pc = 0x702f8c; continue;
      case 0x702f8c:
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 702f8c: movsx eax, byte ptr [esp + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 702f91: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 702f92: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x70311f; continue; } // 702f95: ja 0x70311f
        pc = 0x702f9b; continue;
      case 0x702f9b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 702f9b: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_70a670_1u, 0x70a670, 1, ((R.eax + 0x70a670) | 0))) & 0xff) << 0)) | 0; // 702f9d: mov cl, byte ptr [eax + 0x70a670]
        pc = [0x70309f, 0x7030ff, 0x703036, 0x7030bf, 0x703059, 0x70307c, 0x702fcd, 0x702ff0, 0x703013, 0x702faa, 0x7030df, 0x70311f][R.ecx >>> 0]; continue; // 702fa3: jmp dword ptr [ecx*4 + 0x70a640]
      case 0x702faa:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702faa: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702fad: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702fb0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702fb6: push 0
        R.push((R.edx >>> 0)); // 702fb8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702fb9: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702fbc: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702fbd: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702fc0: push edx
        R.push((R.ecx >>> 0)); // 702fc1: push ecx
        R.push((R.eax >>> 0)); // 702fc2: push eax
        R.push(0x1fea); // 702fc3: push 0x1fea
        pc = 0x70313d; continue; // 702fc8: jmp 0x70313d
      case 0x702fcd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702fcd: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702fd0: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702fd3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702fd9: push 0
        R.push((R.edx >>> 0)); // 702fdb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702fdc: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 702fdf: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702fe0: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 702fe3: push edx
        R.push((R.ecx >>> 0)); // 702fe4: push ecx
        R.push((R.eax >>> 0)); // 702fe5: push eax
        R.push(0x1feb); // 702fe6: push 0x1feb
        pc = 0x70313d; continue; // 702feb: jmp 0x70313d
      case 0x702ff0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702ff0: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702ff3: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 702ff6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 702ffc: push 0
        R.push((R.edx >>> 0)); // 702ffe: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 702fff: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 703002: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703003: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 703006: push edx
        R.push((R.ecx >>> 0)); // 703007: push ecx
        R.push((R.eax >>> 0)); // 703008: push eax
        R.push(0x1fec); // 703009: push 0x1fec
        pc = 0x70313d; continue; // 70300e: jmp 0x70313d
      case 0x703013:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703013: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703016: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703019: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70301f: push 0
        R.push((R.edx >>> 0)); // 703021: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703022: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 703025: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703026: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 703029: push edx
        R.push((R.ecx >>> 0)); // 70302a: push ecx
        R.push((R.eax >>> 0)); // 70302b: push eax
        R.push(0x1fed); // 70302c: push 0x1fed
        pc = 0x70313d; continue; // 703031: jmp 0x70313d
      case 0x703036:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703036: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703039: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70303c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703042: push 0
        R.push((R.edx >>> 0)); // 703044: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703045: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 703048: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703049: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70304c: push edx
        R.push((R.ecx >>> 0)); // 70304d: push ecx
        R.push((R.eax >>> 0)); // 70304e: push eax
        R.push(0x1fee); // 70304f: push 0x1fee
        pc = 0x70313d; continue; // 703054: jmp 0x70313d
      case 0x703059:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703059: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70305c: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70305f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703065: push 0
        R.push((R.edx >>> 0)); // 703067: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703068: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70306b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70306c: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70306f: push edx
        R.push((R.ecx >>> 0)); // 703070: push ecx
        R.push((R.eax >>> 0)); // 703071: push eax
        R.push(0x1ff2); // 703072: push 0x1ff2
        pc = 0x70313d; continue; // 703077: jmp 0x70313d
      case 0x70307c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70307c: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70307f: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703082: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703088: push 0
        R.push((R.edx >>> 0)); // 70308a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70308b: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70308e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70308f: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 703092: push edx
        R.push((R.ecx >>> 0)); // 703093: push ecx
        R.push((R.eax >>> 0)); // 703094: push eax
        R.push(0x1fef); // 703095: push 0x1fef
        pc = 0x70313d; continue; // 70309a: jmp 0x70313d
      case 0x70309f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70309f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030a2: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7030a5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7030ab: push 0
        R.push((R.edx >>> 0)); // 7030ad: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030ae: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 7030b1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030b2: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 7030b5: push edx
        R.push((R.ecx >>> 0)); // 7030b6: push ecx
        R.push((R.eax >>> 0)); // 7030b7: push eax
        R.push(0x1ff1); // 7030b8: push 0x1ff1
        pc = 0x70313d; continue; // 7030bd: jmp 0x70313d
      case 0x7030bf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030bf: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030c2: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7030c5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7030cb: push 0
        R.push((R.edx >>> 0)); // 7030cd: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030ce: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 7030d1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030d2: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 7030d5: push edx
        R.push((R.ecx >>> 0)); // 7030d6: push ecx
        R.push((R.eax >>> 0)); // 7030d7: push eax
        R.push(0x1ff0); // 7030d8: push 0x1ff0
        pc = 0x70313d; continue; // 7030dd: jmp 0x70313d
      case 0x7030df:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030df: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030e2: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7030e5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7030eb: push 0
        R.push((R.edx >>> 0)); // 7030ed: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030ee: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 7030f1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030f2: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 7030f5: push edx
        R.push((R.ecx >>> 0)); // 7030f6: push ecx
        R.push((R.eax >>> 0)); // 7030f7: push eax
        R.push(0x1ff3); // 7030f8: push 0x1ff3
        pc = 0x70313d; continue; // 7030fd: jmp 0x70313d
      case 0x7030ff:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7030ff: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703102: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703105: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70310b: push 0
        R.push((R.edx >>> 0)); // 70310d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70310e: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 703111: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703112: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 703115: push edx
        R.push((R.ecx >>> 0)); // 703116: push ecx
        R.push((R.eax >>> 0)); // 703117: push eax
        R.push(0x1ff4); // 703118: push 0x1ff4
        pc = 0x70313d; continue; // 70311d: jmp 0x70313d
      case 0x70311f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70311f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703122: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703125: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70312b: push 0
        R.push((R.edx >>> 0)); // 70312d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70312e: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 703131: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703132: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 703135: push edx
        R.push((R.ecx >>> 0)); // 703136: push ecx
        R.push((R.eax >>> 0)); // 703137: push eax
        R.push(0x1fe9); // 703138: push 0x1fe9
        pc = 0x70313d; continue;
      case 0x70313d:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70313d: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 703143: call 0x6d6f70
        R.push(0x32); // 703148: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70314a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70314f: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 703152: sub eax, 0
        if (R.zf) { pc = 0x70319d; continue; } // 703155: je 0x70319d
        pc = 0x703157; continue;
      case 0x703157:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703157: mov cl, byte ptr [edi + 0x27]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70315a: dec eax
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70315b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703161: push 0
        if (R.zf) { pc = 0x703181; continue; } // 703163: je 0x703181
        pc = 0x703165; continue;
      case 0x703165:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 703165: test cl, cl
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 703167: mov ecx, dword ptr [eax + 0x8f7a]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70316d: sete dl
        R.push((R.edx >>> 0)); // 703170: push edx
        R.push((R.eax >>> 0)); // 703171: push eax
        R.push(0x20e8); // 703172: push 0x20e8
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 703177: call 0x70a860
        pc = 0x7032e5; continue; // 70317c: jmp 0x7032e5
      case 0x703181:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 703181: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703183: sete cl
        R.push((R.ecx >>> 0)); // 703186: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 703187: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70318d: push eax
        R.push(0x20ea); // 70318e: push 0x20ea
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 703193: call 0x70a860
        pc = 0x7032e5; continue; // 703198: jmp 0x7032e5
      case 0x70319d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70319d: mov cl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7031a0: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7031a6: test cl, cl
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7031a8: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 7031ae: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7031b0: sete dl
        R.push((R.edx >>> 0)); // 7031b3: push edx
        R.push((R.eax >>> 0)); // 7031b4: push eax
        R.push(0x20eb); // 7031b5: push 0x20eb
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 7031ba: call 0x70a860
        pc = 0x7032e5; continue; // 7031bf: jmp 0x7032e5
      case 0x7031c4:
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 7031c4: movsx eax, byte ptr [esp + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7031c9: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 7031ca: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x7032e5; continue; } // 7031cd: ja 0x7032e5
        pc = 0x7031d3; continue;
      case 0x7031d3:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7031d3: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_70a6bc_1u, 0x70a6bc, 1, ((R.eax + 0x70a6bc) | 0))) & 0xff) << 0)) | 0; // 7031d5: mov cl, byte ptr [eax + 0x70a6bc]
        pc = [0x7031e2, 0x703227, 0x70328a, 0x70324a, 0x703204, 0x70326a, 0x7032e5][R.ecx >>> 0]; continue; // 7031db: jmp dword ptr [ecx*4 + 0x70a6a0]
      case 0x7031e2:
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 7031e2: mov edx, dword ptr [esp + 0x70]
        R.eax = (R.m.u32(((R.esp + 0x69c) | 0) >>> 0)) | 0; // 7031e6: mov eax, dword ptr [esp + 0x69c]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7031ed: sub edx, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7031ef: mov ecx, edi
        R.push((R.edx >>> 0)); // 7031f1: push edx
        R.call(0x70d430, { n: 1, thisEcx: true, calleeClean: true }); // 7031f2: call 0x70d430
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7031f7: test eax, eax
        if (R.zf) { pc = 0x704b02; continue; } // 7031f9: je 0x704b02
        pc = 0x7031ff; continue;
      case 0x7031ff:
        pc = 0x7032e5; continue; // 7031ff: jmp 0x7032e5
      case 0x703204:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703204: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703207: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70320a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703210: push 0
        R.push((R.ecx >>> 0)); // 703212: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703213: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 703216: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703217: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 70321a: push ecx
        R.push((R.edx >>> 0)); // 70321b: push edx
        R.push((R.eax >>> 0)); // 70321c: push eax
        R.push(0x1f61); // 70321d: push 0x1f61
        pc = 0x7032da; continue; // 703222: jmp 0x7032da
      case 0x703227:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703227: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70322a: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70322d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703233: push 0
        R.push((R.ecx >>> 0)); // 703235: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703236: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 703239: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70323a: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 70323d: push ecx
        R.push((R.edx >>> 0)); // 70323e: push edx
        R.push((R.eax >>> 0)); // 70323f: push eax
        R.push(0x1f62); // 703240: push 0x1f62
        pc = 0x7032da; continue; // 703245: jmp 0x7032da
      case 0x70324a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70324a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70324d: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703250: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703256: push 0
        R.push((R.ecx >>> 0)); // 703258: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703259: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 70325c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70325d: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 703260: push ecx
        R.push((R.edx >>> 0)); // 703261: push edx
        R.push((R.eax >>> 0)); // 703262: push eax
        R.push(0x2150); // 703263: push 0x2150
        pc = 0x7032da; continue; // 703268: jmp 0x7032da
      case 0x70326a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70326a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70326d: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703270: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703276: push 0
        R.push((R.ecx >>> 0)); // 703278: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703279: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 70327c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70327d: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 703280: push ecx
        R.push((R.edx >>> 0)); // 703281: push edx
        R.push((R.eax >>> 0)); // 703282: push eax
        R.push(0x1f64); // 703283: push 0x1f64
        pc = 0x7032da; continue; // 703288: jmp 0x7032da
      case 0x70328a:
        R.push(0x6); // 70328a: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70328c: call 0x90cfc0
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 703291: mov dword ptr [esp + 0x6c], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703295: mov cl, byte ptr [esi + 0x27]
        R.fpush(R.m.s32(((R.esp + 0x6c) | 0) >>> 0)); // 703298: fild dword ptr [esp + 0x6c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70329c: mov dl, byte ptr [esi + 0x2e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70329f: add esp, 4
        R.st[0] = R.st[0] + R.f32(((R.edi + 0xad) | 0)); // 7032a2: fadd dword ptr [edi + 0xad]
        R.push(0x0); // 7032a8: push 0
        R.push((R.ecx >>> 0)); // 7032aa: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7032ab: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 7032ae: push edx
        R.st[0] = R.st[0] + 3.0; // 7032af: fadd dword ptr [0x969584]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7032b5: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 7032b8: push ecx
        R.push((R.edx >>> 0)); // 7032b9: push edx
        R.fcom(R.st[0], R.f32(((R.esi + 0xad) | 0))); R.fpop(); // 7032ba: fcomp dword ptr [esi + 0xad]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7032c0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7032c2: test ah, 1
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7032c5: mov eax, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 7032cb: push eax
        if (R.zf) { pc = 0x7032d5; continue; } // 7032cc: je 0x7032d5
        pc = 0x7032ce; continue;
      case 0x7032ce:
        R.push(0x2164); // 7032ce: push 0x2164
        pc = 0x7032da; continue; // 7032d3: jmp 0x7032da
      case 0x7032d5:
        R.push(0x1f5d); // 7032d5: push 0x1f5d
        pc = 0x7032da; continue;
      case 0x7032da:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7032da: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 7032e0: call 0x6d6f70
        pc = 0x7032e5; continue;
      case 0x7032e5:
        R.ecx = ((R.edi >>> 0)) | 0; // 7032e5: mov ecx, edi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 7032e7: call 0x6f0630
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 7032ec: mov eax, dword ptr [esp + 0x70]
        R.edx = (R.m.u32(((R.esp + 0x69c) | 0) >>> 0)) | 0; // 7032f0: mov edx, dword ptr [esp + 0x69c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7032f7: sub eax, edx
        R.ecx = ((R.edi >>> 0)) | 0; // 7032f9: mov ecx, edi
        R.eax = (R.sub((R.eax >>> 0), 0xc8, 32)) | 0; // 7032fb: sub eax, 0xc8
        R.push((R.eax >>> 0)); // 703300: push eax
        R.call(0x70a890, { n: 1, thisEcx: true, calleeClean: true }); // 703301: call 0x70a890
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703306: mov al, byte ptr [esp + 0x30]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70330a: xor bl, bl
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 70330c: cmp al, 0x13
        R.ecx = (0x64) | 0; // 70330e: mov ecx, 0x64
        if (R.zf) { pc = 0x703324; continue; } // 703313: je 0x703324
        pc = 0x703315; continue;
      case 0x703315:
        R.sub(((R.eax >>> 0) & 0xff), 0x21, 8); // 703315: cmp al, 0x21
        if (R.zf) { pc = 0x70331d; continue; } // 703317: je 0x70331d
        pc = 0x703319; continue;
      case 0x703319:
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 703319: cmp al, 0x2d
        if (!R.zf) { pc = 0x703329; continue; } // 70331b: jne 0x703329
        pc = 0x70331d; continue;
      case 0x70331d:
        R.ecx = (0xfa) | 0; // 70331d: mov ecx, 0xfa
        pc = 0x703329; continue; // 703322: jmp 0x703329
      case 0x703324:
        R.ecx = (0x190) | 0; // 703324: mov ecx, 0x190
        pc = 0x703329; continue;
      case 0x703329:
        R.sub(R.m.u16(((R.edi + 0x19c) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 703329: cmp word ptr [edi + 0x19c], cx
        if (!R.cL) { pc = 0x7033ea; continue; } // 703330: jge 0x7033ea
        pc = 0x703336; continue;
      case 0x703336:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703336: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70333c: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 703342: cmp al, 4
        if (R.zf) { pc = 0x7033ea; continue; } // 703344: je 0x7033ea
        pc = 0x70334a; continue;
      case 0x70334a:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70334a: cmp al, 0xff
        if (R.zf) { pc = 0x7033ea; continue; } // 70334c: je 0x7033ea
        pc = 0x703352; continue;
      case 0x703352:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703352: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703355: mov al, byte ptr [esi + 0x103]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70335b: test dl, dl
        R.push(0x0); // 70335d: push 0
        R.push(0x1); // 70335f: push 1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703361: sete dl
        R.push(0x0); // 703364: push 0
        R.push((R.edx >>> 0)); // 703366: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703367: mov dl, byte ptr [esi + 0x102]
        R.push(0x1); // 70336d: push 1
        R.push((R.eax >>> 0)); // 70336f: push eax
        R.push((R.edx >>> 0)); // 703370: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 703371: call 0x6cd770
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703376: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70337c: mov cl, byte ptr [eax + 0x8eb2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 703382: test cl, cl
        if (!R.zf) { pc = 0x7033d6; continue; } // 703384: jne 0x7033d6
        pc = 0x703386; continue;
      case 0x703386:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703386: mov cl, byte ptr [edi + 0x10d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70338c: mov bl, byte ptr [edi + 0x10c]
        R.push(0xa); // 703392: push 0xa
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 703394: mov byte ptr [esp + 0x1a], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703398: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 70339d: movsx edx, byte ptr [esp + 0x1a]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7033a2: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7033a4: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7033a6: setg cl
        R.ebp = (0x3) | 0; // 7033a9: mov ebp, 3
        R.push(0xa); // 7033ae: push 0xa
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 7033b0: sub ebp, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7033b2: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7033b7: movsx edx, bl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7033ba: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7033bc: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7033be: setg cl
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 7033c1: sub ebp, ecx
        R.push((R.ebp >>> 0)); // 7033c3: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7033c4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7033c9: add esp, 0xc
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7033cc: mov byte ptr [edi + 0x2b], al
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7033cf: mov bl, 1
        pc = 0x703472; continue; // 7033d1: jmp 0x703472
      case 0x7033d6:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7033d6: test ebp, ebp
        if (R.zf) { pc = 0x703472; continue; } // 7033d8: je 0x703472
        pc = 0x7033de; continue;
      case 0x7033de:
        R.ecx = ((R.esi >>> 0)) | 0; // 7033de: mov ecx, esi
        R.call(0x716c90, { n: 0, thisEcx: true, calleeClean: false }); // 7033e0: call 0x716c90
        pc = 0x703472; continue; // 7033e5: jmp 0x703472
      case 0x7033ea:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7033ea: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7033f0: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7033f6: cmp al, 4
        if (!R.cL) { pc = 0x703405; continue; } // 7033f8: jge 0x703405
        pc = 0x7033fa; continue;
      case 0x7033fa:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7033fa: cmp al, 0xff
        if (R.cLE) { pc = 0x703405; continue; } // 7033fc: jle 0x703405
        pc = 0x7033fe; continue;
      case 0x7033fe:
        R.m.w8(((R.ecx + 0x8ea9) | 0) >>> 0, 0x0); // 7033fe: mov byte ptr [ecx + 0x8ea9], 0
        pc = 0x703405; continue;
      case 0x703405:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703405: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703408: test al, al
        if (!R.zf) { pc = 0x70344b; continue; } // 70340a: jne 0x70344b
        pc = 0x70340c; continue;
      case 0x70340c:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70340c: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 703412: cmp byte ptr [edx + 0x8ea9], 0xff
        if (R.zf) { pc = 0x70344b; continue; } // 703419: je 0x70344b
        pc = 0x70341b; continue;
      case 0x70341b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70341b: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 703421: cmp cl, 9
        if (!R.cL) { pc = 0x703439; continue; } // 703424: jge 0x703439
        pc = 0x703426; continue;
      case 0x703426:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 703426: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 703429: add eax, 3
        R.push((R.eax >>> 0)); // 70342c: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70342d: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 703433: push 4
        R.push((R.ecx >>> 0)); // 703435: push ecx
        R.push((R.eax >>> 0)); // 703436: push eax
        pc = 0x70346b; continue; // 703437: jmp 0x70346b
      case 0x703439:
        R.eax = (0xb) | 0; // 703439: mov eax, 0xb
        R.push((R.eax >>> 0)); // 70343e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70343f: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 703445: push 4
        R.push((R.ecx >>> 0)); // 703447: push ecx
        R.push((R.eax >>> 0)); // 703448: push eax
        pc = 0x70346b; continue; // 703449: jmp 0x70346b
      case 0x70344b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70344b: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 703451: cmp cl, 3
        if (R.cLE) { pc = 0x70345e; continue; } // 703454: jle 0x70345e
        pc = 0x703456; continue;
      case 0x703456:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 703456: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 703459: sub eax, 3
        pc = 0x703460; continue; // 70345c: jmp 0x703460
      case 0x70345e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70345e: xor eax, eax
        pc = 0x703460; continue;
      case 0x703460:
        R.push((R.eax >>> 0)); // 703460: push eax
        R.push(0x4); // 703461: push 4
        R.push((R.ecx >>> 0)); // 703463: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703464: mov cl, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 70346a: push ecx
        pc = 0x70346b; continue;
      case 0x70346b:
        R.ecx = ((R.edi >>> 0)) | 0; // 70346b: mov ecx, edi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 70346d: call 0x6f4920
        pc = 0x703472; continue;
      case 0x703472:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703472: mov cl, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 703475: inc cl
        R.m.w8(((R.edi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 703477: mov byte ptr [edi + 5], cl
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70347a: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 703480: test ecx, ecx
        if (R.zf) { pc = 0x70348c; continue; } // 703482: je 0x70348c
        pc = 0x703484; continue;
      case 0x703484:
        R.push((R.edi >>> 0)); // 703484: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 703485: call 0x6c38c0
        pc = 0x70348e; continue; // 70348a: jmp 0x70348e
      case 0x70348c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70348c: xor eax, eax
        pc = 0x70348e; continue;
      case 0x70348e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 70348e: test al, 4
        if (!R.zf) { pc = 0x7034c1; continue; } // 703490: jne 0x7034c1
        pc = 0x703492; continue;
      case 0x703492:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 703492: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 703498: test ecx, ecx
        if (R.zf) { pc = 0x7034a4; continue; } // 70349a: je 0x7034a4
        pc = 0x70349c; continue;
      case 0x70349c:
        R.push((R.edi >>> 0)); // 70349c: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70349d: call 0x6c38c0
        pc = 0x7034a6; continue; // 7034a2: jmp 0x7034a6
      case 0x7034a4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7034a4: xor eax, eax
        pc = 0x7034a6; continue;
      case 0x7034a6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 7034a6: test al, 2
        if (!R.zf) { pc = 0x7034c1; continue; } // 7034a8: jne 0x7034c1
        pc = 0x7034aa; continue;
      case 0x7034aa:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7034aa: mov dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7034ac: neg dl
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 7034ae: sbb edx, edx
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffb0, 32)) | 0; // 7034b0: and edx, 0xffffffb0
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 7034b3: add edx, 0xc8
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7034b9: shl edx, 1
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7034bb: add word ptr [edi + 0x35], dx
        pc = 0x7034d2; continue; // 7034bf: jmp 0x7034d2
      case 0x7034c1:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7034c1: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7034c3: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 7034c5: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xb0, 8)) & 0xff) << 0)) | 0; // 7034c7: and al, 0xb0
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 7034c9: add eax, 0xc8
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 7034ce: add word ptr [edi + 0x35], ax
        pc = 0x7034d2; continue;
      case 0x7034d2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7034d2: mov cl, byte ptr [esp + 0x4c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7034d6: mov dl, byte ptr [esi + 0x2b]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7034d9: add dl, cl
        R.ecx = ((R.esi >>> 0)) | 0; // 7034db: mov ecx, esi
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7034dd: mov byte ptr [esi + 0x2b], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7034e0: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7034e3: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7034e5: sete dl
        R.push((R.edx >>> 0)); // 7034e8: push edx
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 7034e9: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7034ee: test al, al
        if (R.zf) { pc = 0x7034f5; continue; } // 7034f0: je 0x7034f5
        pc = 0x7034f2; continue;
      case 0x7034f2:
        R.m.w8(((R.edi + 0x6) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x6) | 0) >>> 0), 1, 8)); // 7034f2: inc byte ptr [edi + 6]
        pc = 0x7034f5; continue;
      case 0x7034f5:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7034f5: test bl, bl
        if (R.zf) { pc = 0x704b02; continue; } // 7034f7: je 0x704b02
        pc = 0x7034fd; continue;
      case 0x7034fd:
        R.push(0x7); // 7034fd: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7034ff: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703504: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 703507: test eax, eax
        if (!R.zf) { pc = 0x704b02; continue; } // 703509: jne 0x704b02
        pc = 0x70350f; continue;
      case 0x70350f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70350f: mov cl, byte ptr [edi + 0x2e]
        R.esi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703512: mov esi, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 703518: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703519: mov al, byte ptr [edi + 0x27]
        R.push((R.eax >>> 0)); // 70351c: push eax
        R.push((R.ecx >>> 0)); // 70351d: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 70351e: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 703524: push esi
        R.push(0x1f41); // 703525: push 0x1f41
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70352a: call 0x7002f0
        R.edi = (R.pop()) | 0; // 70352f: pop edi
        R.esi = (R.pop()) | 0; // 703530: pop esi
        R.ebp = (R.pop()) | 0; // 703531: pop ebp
        R.ebx = (R.pop()) | 0; // 703532: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 703533: add esp, 0x684
        return R.ret(6); // 703539: ret 0x18
      case 0x70353c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70353c: mov dl, byte ptr [esp + 0x4d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703540: mov al, byte ptr [edi + 0x2b]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 703543: add al, dl
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 703545: mov byte ptr [edi + 0x2b], al
        pc = 0x70362d; continue; // 703548: jmp 0x70362d
      case 0x70354d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70354d: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 703554: cmp al, 0x33
        if (R.zf) { pc = 0x703634; continue; } // 703556: je 0x703634
        pc = 0x70355c; continue;
      case 0x70355c:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 70355c: cmp al, 0x35
        if (R.zf) { pc = 0x703634; continue; } // 70355e: je 0x703634
        pc = 0x703564; continue;
      case 0x703564:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x4, 8); // 703564: cmp byte ptr [esp + 0x6a4], 4
        if (R.zf) { pc = 0x703634; continue; } // 70356c: je 0x703634
        pc = 0x703572; continue;
      case 0x703572:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 703572: cmp al, 3
        if (R.zf) { pc = 0x703634; continue; } // 703574: je 0x703634
        pc = 0x70357a; continue;
      case 0x70357a:
        R.sub(((R.eax >>> 0) & 0xff), 0x39, 8); // 70357a: cmp al, 0x39
        if (R.zf) { pc = 0x703634; continue; } // 70357c: je 0x703634
        pc = 0x703582; continue;
      case 0x703582:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703582: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.esi >>> 0)) | 0; // 703585: mov ecx, esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703587: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703589: sete al
        R.push((R.eax >>> 0)); // 70358c: push eax
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 70358d: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703592: test al, al
        if (R.zf) { pc = 0x7035cc; continue; } // 703594: je 0x7035cc
        pc = 0x703596; continue;
      case 0x703596:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703596: mov al, byte ptr [esp + 0x6a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70359d: test al, al
        if (!R.zf) { pc = 0x7035cc; continue; } // 70359f: jne 0x7035cc
        pc = 0x7035a1; continue;
      case 0x7035a1:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7035a1: mov cx, word ptr [esi + 0x198]
        R.push((R.ecx >>> 0)); // 7035a8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7035a9: mov ecx, esi
        R.call(0x70a8c0, { n: 1, thisEcx: false, calleeClean: true }); // 7035ab: call 0x70a8c0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7035b0: test al, al
        if (R.zf) { pc = 0x7035cc; continue; } // 7035b2: je 0x7035cc
        pc = 0x7035b4; continue;
      case 0x7035b4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7035b4: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7035b7: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7035ba: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7035c0: push 0
        R.push((R.edx >>> 0)); // 7035c2: push edx
        R.push((R.ecx >>> 0)); // 7035c3: push ecx
        R.push((R.eax >>> 0)); // 7035c4: push eax
        R.push(0x1f43); // 7035c5: push 0x1f43
        pc = 0x703622; continue; // 7035ca: jmp 0x703622
      case 0x7035cc:
        R.push(0xa); // 7035cc: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7035ce: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7035d3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7035d6: test eax, eax
        if (!R.zf) { pc = 0x70362d; continue; } // 7035d8: jne 0x70362d
        pc = 0x7035da; continue;
      case 0x7035da:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7035da: mov al, byte ptr [esp + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 7035de: cmp al, 0x14
        if (R.cL) { pc = 0x70362d; continue; } // 7035e0: jl 0x70362d
        pc = 0x7035e2; continue;
      case 0x7035e2:
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 7035e2: cmp al, 0x23
        if (!R.cLE) { pc = 0x70362d; continue; } // 7035e4: jg 0x70362d
        pc = 0x7035e6; continue;
      case 0x7035e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7035e6: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.esi >>> 0)) | 0; // 7035e9: mov ecx, esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7035eb: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7035ed: sete dl
        R.push((R.edx >>> 0)); // 7035f0: push edx
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 7035f1: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7035f6: test al, al
        if (!R.zf) { pc = 0x70362d; continue; } // 7035f8: jne 0x70362d
        pc = 0x7035fa; continue;
      case 0x7035fa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7035fa: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 703600: cmp al, 6
        if (!R.cL) { pc = 0x70362d; continue; } // 703602: jge 0x70362d
        pc = 0x703604; continue;
      case 0x703604:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 703604: cmp al, 2
        if (R.cLE) { pc = 0x70362d; continue; } // 703606: jle 0x70362d
        pc = 0x703608; continue;
      case 0x703608:
        R.ecx = (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 703608: movsx ecx, byte ptr [esp + 0x1b]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70360d: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703610: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 703616: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703617: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 70361a: push edx
        R.push((R.ecx >>> 0)); // 70361b: push ecx
        R.push((R.eax >>> 0)); // 70361c: push eax
        R.push(0x2161); // 70361d: push 0x2161
        pc = 0x703622; continue;
      case 0x703622:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 703622: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 703628: call 0x7002f0
        pc = 0x70362d; continue;
      case 0x70362d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70362d: mov al, byte ptr [esp + 0x698]
        pc = 0x703634; continue;
      case 0x703634:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703634: mov dl, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703638: mov cl, byte ptr [esi + 0x2c]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70363b: cmp dl, cl
        if (!R.zf) { pc = 0x703659; continue; } // 70363d: jne 0x703659
        pc = 0x70363f; continue;
      case 0x70363f:
        R.push(0xa); // 70363f: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703641: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703646: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 703649: test eax, eax
        if (R.zf) { pc = 0x703652; continue; } // 70364b: je 0x703652
        pc = 0x70364d; continue;
      case 0x70364d:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xff); // 70364d: mov byte ptr [esp + 0x10], 0xff
        pc = 0x703652; continue;
      case 0x703652:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703652: mov al, byte ptr [esp + 0x698]
        pc = 0x703659; continue;
      case 0x703659:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 703659: cmp al, 3
        if (!R.zf) { pc = 0x703698; continue; } // 70365b: jne 0x703698
        pc = 0x70365d; continue;
      case 0x70365d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70365d: mov al, byte ptr [esp + 0x6a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703664: test al, al
        if (!R.zf) { pc = 0x7037ee; continue; } // 703666: jne 0x7037ee
        pc = 0x70366c; continue;
      case 0x70366c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 70366c: test edi, edi
        if (!R.zf) { pc = 0x7037ee; continue; } // 70366e: jne 0x7037ee
        pc = 0x703674; continue;
      case 0x703674:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703674: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703677: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70367a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x7); // 703680: push 7
        R.push((R.ecx >>> 0)); // 703682: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x6a8) | 0) >>> 0)) | 0; // 703683: mov ecx, dword ptr [esp + 0x6a8]
        R.push((R.edx >>> 0)); // 70368a: push edx
        R.push((R.eax >>> 0)); // 70368b: push eax
        R.push((R.ecx >>> 0)); // 70368c: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70368d: mov ecx, dword ptr [eax + 0x8f7a]
        pc = 0x70387e; continue; // 703693: jmp 0x70387e
      case 0x703698:
        R.sub(((R.eax >>> 0) & 0xff), 0x1b, 8); // 703698: cmp al, 0x1b
        if (R.zf) { pc = 0x7036a4; continue; } // 70369a: je 0x7036a4
        pc = 0x70369c; continue;
      case 0x70369c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 70369c: cmp al, 0x1a
        if (!R.zf) { pc = 0x7037ee; continue; } // 70369e: jne 0x7037ee
        pc = 0x7036a4; continue;
      case 0x7036a4:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 7036a4: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7036aa: test ecx, ecx
        if (R.zf) { pc = 0x7036ba; continue; } // 7036ac: je 0x7036ba
        pc = 0x7036ae; continue;
      case 0x7036ae:
        R.push((R.ebx >>> 0)); // 7036ae: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7036af: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7036b4: cmp ax, 1
        if (R.zf) { pc = 0x7036de; continue; } // 7036b8: je 0x7036de
        pc = 0x7036ba; continue;
      case 0x7036ba:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7036ba: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7036bd: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7036c0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7036c6: push 0
        R.push((R.edx >>> 0)); // 7036c8: push edx
        R.edx = (R.m.u32(((R.esp + 0x6a8) | 0) >>> 0)) | 0; // 7036c9: mov edx, dword ptr [esp + 0x6a8]
        R.push((R.ecx >>> 0)); // 7036d0: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7036d1: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7036d7: push eax
        R.push((R.edx >>> 0)); // 7036d8: push edx
        pc = 0x70387e; continue; // 7036d9: jmp 0x70387e
      case 0x7036de:
        R.sub(R.m.u8(((R.esp + 0x20) | 0) >>> 0), 0x4, 8); // 7036de: cmp byte ptr [esp + 0x20], 4
        if (!R.zf) { pc = 0x70376c; continue; } // 7036e3: jne 0x70376c
        pc = 0x7036e9; continue;
      case 0x7036e9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7036e9: mov al, byte ptr [ebx + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7036ef: mov cl, byte ptr [ebx + 0x102]
        R.push((R.eax >>> 0)); // 7036f5: push eax
        R.push((R.ecx >>> 0)); // 7036f6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7036f7: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 7036f9: call 0x6f09b0
        R.fcom(R.st[0], 1.5); R.fpop(); // 7036fe: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 703704: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 703706: test ah, 0x41
        if (!R.zf) { pc = 0x70376c; continue; } // 703709: jne 0x70376c
        pc = 0x70370b; continue;
      case 0x70370b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70370b: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70370e: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703714: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703716: sete dl
        R.push(0x0); // 703719: push 0
        R.push((R.edx >>> 0)); // 70371b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70371c: mov dl, byte ptr [ebx + 0x2e]
        R.push((R.edx >>> 0)); // 70371f: push edx
        R.push((R.eax >>> 0)); // 703720: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703721: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 703724: push eax
        R.push((R.ecx >>> 0)); // 703725: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 703726: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fe0); // 70372c: push 0x1fe0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 703731: call 0x6d6f70
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703736: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703739: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70373c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703742: push 0
        R.push((R.ecx >>> 0)); // 703744: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703745: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 703748: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703749: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 70374c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x6b0) | 0) >>> 0)) | 0; // 70374d: mov ecx, dword ptr [esp + 0x6b0]
        R.push((R.edx >>> 0)); // 703754: push edx
        R.push((R.eax >>> 0)); // 703755: push eax
        R.push((R.ecx >>> 0)); // 703756: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 703757: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70375d: call 0x6d6f70
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 703762: mov byte ptr [esp + 0x20], 0
        pc = 0x703883; continue; // 703767: jmp 0x703883
      case 0x70376c:
        R.ecx = (R.m.u32(((R.esp + 0x6a0) | 0) >>> 0)) | 0; // 70376c: mov ecx, dword ptr [esp + 0x6a0]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 703773: movsx eax, cx
        R.edi = (((R.eax + -0x1f89) | 0)) | 0; // 703776: lea edi, [eax - 0x1f89]
        R.sub((R.edi >>> 0), 0x2a, 32); // 70377c: cmp edi, 0x2a
        if (!R.cBE) { pc = 0x7037bf; continue; } // 70377f: ja 0x7037bf
        pc = 0x703781; continue;
      case 0x703781:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 703781: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_70a708_1u, 0x70a708, 1, ((R.edi + 0x70a708) | 0))) & 0xff) << 0)) | 0; // 703783: mov dl, byte ptr [edi + 0x70a708]
        pc = [0x703790, 0x7037a5, 0x703797, 0x7037ac, 0x70379e, 0x7037b3, 0x7037bf][R.edx >>> 0]; continue; // 703789: jmp dword ptr [edx*4 + 0x70a6ec]
      case 0x703790:
        R.ecx = (0x1f8a) | 0; // 703790: mov ecx, 0x1f8a
        pc = 0x7037b8; continue; // 703795: jmp 0x7037b8
      case 0x703797:
        R.ecx = (0x1fa4) | 0; // 703797: mov ecx, 0x1fa4
        pc = 0x7037b8; continue; // 70379c: jmp 0x7037b8
      case 0x70379e:
        R.ecx = (0x1fb2) | 0; // 70379e: mov ecx, 0x1fb2
        pc = 0x7037b8; continue; // 7037a3: jmp 0x7037b8
      case 0x7037a5:
        R.ecx = (0x1f8c) | 0; // 7037a5: mov ecx, 0x1f8c
        pc = 0x7037b8; continue; // 7037aa: jmp 0x7037b8
      case 0x7037ac:
        R.ecx = (0x1fa6) | 0; // 7037ac: mov ecx, 0x1fa6
        pc = 0x7037b8; continue; // 7037b1: jmp 0x7037b8
      case 0x7037b3:
        R.ecx = (0x1fb4) | 0; // 7037b3: mov ecx, 0x1fb4
        pc = 0x7037b8; continue;
      case 0x7037b8:
        R.m.w32(((R.esp + 0x6a0) | 0) >>> 0, (R.ecx >>> 0)); // 7037b8: mov dword ptr [esp + 0x6a0], ecx
        pc = 0x7037bf; continue;
      case 0x7037bf:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 7037bf: mov byte ptr [esp + 0x20], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7037c4: mov dl, byte ptr [ebx + 0x27]
        R.push(0x0); // 7037c7: push 0
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7037c9: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 7037cf: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7037d0: mov dl, byte ptr [ebx + 0x2e]
        R.push((R.edx >>> 0)); // 7037d3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7037d4: mov dl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 7037d7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7037d8: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 7037db: push edx
        R.push((R.eax >>> 0)); // 7037dc: push eax
        R.push((R.ecx >>> 0)); // 7037dd: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7037de: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 7037e4: call 0x6d6f70
        pc = 0x703883; continue; // 7037e9: jmp 0x703883
      case 0x7037ee:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7037ee: mov cl, byte ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x6a0) | 0) >>> 0)) | 0; // 7037f2: mov eax, dword ptr [esp + 0x6a0]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7037f9: cmp cl, 0xff
        if (R.zf) { pc = 0x703866; continue; } // 7037fc: je 0x703866
        pc = 0x7037fe; continue;
      case 0x7037fe:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7037fe: movsx edx, ax
        R.edi = (((R.edx + -0x1f86) | 0)) | 0; // 703801: lea edi, [edx - 0x1f86]
        R.sub((R.edi >>> 0), 0x13, 32); // 703807: cmp edi, 0x13
        if (!R.cBE) { pc = 0x703866; continue; } // 70380a: ja 0x703866
        pc = 0x70380c; continue;
      case 0x70380c:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70380c: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_70a74c_1u, 0x70a74c, 1, ((R.edi + 0x70a74c) | 0))) & 0xff) << 0)) | 0; // 70380e: mov dl, byte ptr [edi + 0x70a74c]
        pc = [0x70381b, 0x703829, 0x703837, 0x703845, 0x703853, 0x703866][R.edx >>> 0]; continue; // 703814: jmp dword ptr [edx*4 + 0x70a734]
      case 0x70381b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70381b: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70381d: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70381f: setne al
        R.eax = (R.add((R.eax >>> 0), 0x1f87, 32)) | 0; // 703822: add eax, 0x1f87
        pc = 0x70385f; continue; // 703827: jmp 0x70385f
      case 0x703829:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 703829: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70382b: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70382d: setne al
        R.eax = (R.add((R.eax >>> 0), 0x1f8f, 32)) | 0; // 703830: add eax, 0x1f8f
        pc = 0x70385f; continue; // 703835: jmp 0x70385f
      case 0x703837:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 703837: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 703839: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70383b: setne al
        R.eax = (R.add((R.eax >>> 0), 0x1f94, 32)) | 0; // 70383e: add eax, 0x1f94
        pc = 0x70385f; continue; // 703843: jmp 0x70385f
      case 0x703845:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 703845: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 703847: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703849: setne al
        R.eax = (R.add((R.eax >>> 0), 0x1f97, 32)) | 0; // 70384c: add eax, 0x1f97
        pc = 0x70385f; continue; // 703851: jmp 0x70385f
      case 0x703853:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 703853: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 703855: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703857: setne al
        R.eax = (R.add((R.eax >>> 0), 0x1f9a, 32)) | 0; // 70385a: add eax, 0x1f9a
        pc = 0x70385f; continue;
      case 0x70385f:
        R.m.w32(((R.esp + 0x6a0) | 0) >>> 0, (R.eax >>> 0)); // 70385f: mov dword ptr [esp + 0x6a0], eax
        pc = 0x703866; continue;
      case 0x703866:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703866: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703869: mov dl, byte ptr [esi + 0x2e]
        R.edi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70386c: mov edi, dword ptr [esi + 0x19e]
        R.push(0x0); // 703872: push 0
        R.push((R.ecx >>> 0)); // 703874: push ecx
        R.push((R.edx >>> 0)); // 703875: push edx
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 703876: mov ecx, dword ptr [edi + 0x8f7a]
        R.push((R.edi >>> 0)); // 70387c: push edi
        R.push((R.eax >>> 0)); // 70387d: push eax
        pc = 0x70387e; continue;
      case 0x70387e:
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70387e: call 0x7002f0
        pc = 0x703883; continue;
      case 0x703883:
        R.ebp = (R.m.u32(((R.esp + 0x69c) | 0) >>> 0)) | 0; // 703883: mov ebp, dword ptr [esp + 0x69c]
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6d); // 70388a: mov word ptr [esi + 0x198], 0x6d
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703893: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 70389a: cmp al, 0x33
        if (R.zf) { pc = 0x703916; continue; } // 70389c: je 0x703916
        pc = 0x70389e; continue;
      case 0x70389e:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 70389e: cmp al, 0x35
        if (R.zf) { pc = 0x703916; continue; } // 7038a0: je 0x703916
        pc = 0x7038a2; continue;
      case 0x7038a2:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 7038a2: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x703916; continue; } // 7038aa: jne 0x703916
        pc = 0x7038ac; continue;
      case 0x7038ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7038ac: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7038af: mov dl, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7038b5: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7038b7: setne cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7038ba: dec ecx
        R.push((R.esi >>> 0)); // 7038bb: push esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xb, 32)) | 0; // 7038bc: and ecx, 0xb
        R.push((R.ecx >>> 0)); // 7038bf: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7038c0: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 7038c6: push edx
        R.push((R.eax >>> 0)); // 7038c7: push eax
        R.call(0x6cfd70, { n: 4, thisEcx: true, calleeClean: true }); // 7038c8: call 0x6cfd70
        R.edi = ((R.eax >>> 0)) | 0; // 7038cd: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7038cf: test edi, edi
        if (R.zf) { pc = 0x703916; continue; } // 7038d1: je 0x703916
        pc = 0x7038d3; continue;
      case 0x7038d3:
        R.push(0x1f4); // 7038d3: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7038d8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7038dd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7038e0: test eax, eax
        if (R.zf) { pc = 0x70397c; continue; } // 7038e2: je 0x70397c
        pc = 0x7038e8; continue;
      case 0x7038e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7038e8: mov al, byte ptr [edi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7038ee: mov cl, byte ptr [edi + 0x102]
        R.push(0xffffffff); // 7038f4: push -1
        R.push(0xffffffff); // 7038f6: push -1
        R.push((R.eax >>> 0)); // 7038f8: push eax
        R.push((R.ecx >>> 0)); // 7038f9: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7038fa: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x8); // 703900: push 8
        R.push(0x0); // 703902: push 0
        R.push(0x0); // 703904: push 0
        R.push((R.edi >>> 0)); // 703906: push edi
        R.push(0xffffffff); // 703907: push -1
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 703909: call 0x6bb9a0
        R.m.w8(((R.esp + 0x6a4) | 0) >>> 0, 0x2); // 70390e: mov byte ptr [esp + 0x6a4], 2
        pc = 0x703916; continue;
      case 0x703916:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703916: mov edx, dword ptr [esi + 0x19e]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 70391c: xor edi, edi
        R.m.w8(((R.edx + 0x8eae) | 0) >>> 0, 0xff); // 70391e: mov byte ptr [edx + 0x8eae], 0xff
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703925: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x1a7) | 0) >>> 0, 0x0); // 70392b: mov byte ptr [eax + 0x1a7], 0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 703932: mov cx, word ptr [esi + 0x29]
        R.m.w16(((R.esi + 0x29) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 703936: mov word ptr [esi + 0x29], di
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 70393a: mov word ptr [esi + 0x19c], di
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703941: mov al, byte ptr [esp + 0x698]
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 703948: mov word ptr [esp + 0x40], cx
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 70394d: cmp al, 0x33
        if (R.zf) { pc = 0x703a9b; continue; } // 70394f: je 0x703a9b
        pc = 0x703955; continue;
      case 0x703955:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x4, 8); // 703955: cmp byte ptr [esp + 0x6a4], 4
        if (R.zf) { pc = 0x703a9b; continue; } // 70395d: je 0x703a9b
        pc = 0x703963; continue;
      case 0x703963:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 703963: cmp al, 0x35
        if (!R.zf) { pc = 0x703a4e; continue; } // 703965: jne 0x703a4e
        pc = 0x70396b; continue;
      case 0x70396b:
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 70396b: cmp bp, di
        if (R.cLE) { pc = 0x703a2b; continue; } // 70396e: jle 0x703a2b
        pc = 0x703974; continue;
      case 0x703974:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 703974: movsx eax, bp
        pc = 0x703a2d; continue; // 703977: jmp 0x703a2d
      case 0x70397c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70397c: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70397f: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703982: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 703988: push 0
        R.push((R.edx >>> 0)); // 70398a: push edx
        R.push((R.ecx >>> 0)); // 70398b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70398c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 703992: push eax
        R.push(0x1f78); // 703993: push 0x1f78
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 703998: call 0x7002f0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70399d: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7039a0: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7039a6: movsx eax, al
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7039a9: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7039ac: lea edx, [eax + eax*8]
        R.eax = (((R.ecx + R.edx * 2 + 0xf5ca) | 0)) | 0; // 7039af: lea eax, [ecx + edx*2 + 0xf5ca]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0xf5ca) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7039b6: mov dl, byte ptr [ecx + edx*2 + 0xf5ca]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7039bd: inc dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7039bf: mov byte ptr [eax], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7039c1: mov cl, byte ptr [edi + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7039c4: inc cl
        R.m.w8(((R.edi + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7039c6: mov byte ptr [edi + 0x13], cl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7039c9: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7039cf: mov cl, byte ptr [edi + 0x102]
        R.m.w8(((R.eax + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7039d5: mov byte ptr [eax + 0x8ea7], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7039db: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7039e1: mov al, byte ptr [edi + 0x103]
        R.edi = (R.pop()) | 0; // 7039e7: pop edi
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7039e8: mov byte ptr [edx + 0x8ea8], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7039ee: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x7); // 7039f4: mov byte ptr [ecx + 0x8eb2], 7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7039fb: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7039fe: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703a00: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703a06: sete dl
        R.m.w8(((R.eax + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 703a09: mov byte ptr [eax + 0x8eae], dl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703a0f: mov ecx, dword ptr [esi + 0x19e]
        R.esi = (R.pop()) | 0; // 703a15: pop esi
        R.ebp = (R.pop()) | 0; // 703a16: pop ebp
        R.m.w32(((R.ecx + 0xf582) | 0) >>> 0, 0x0); // 703a17: mov dword ptr [ecx + 0xf582], 0
        R.ebx = (R.pop()) | 0; // 703a21: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 703a22: add esp, 0x684
        return R.ret(6); // 703a28: ret 0x18
      case 0x703a2b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 703a2b: xor eax, eax
        pc = 0x703a2d; continue;
      case 0x703a2d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703a2d: mov cl, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 703a30: mov edx, dword ptr [esp + 0x28]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 703a34: test cl, cl
        R.push(0x1); // 703a36: push 1
        R.push((R.edx >>> 0)); // 703a38: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703a39: mov dl, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703a3f: sete cl
        R.push((R.ecx >>> 0)); // 703a42: push ecx
        R.push((R.eax >>> 0)); // 703a43: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703a44: mov al, byte ptr [esi + 0x102]
        R.push((R.edx >>> 0)); // 703a4a: push edx
        R.push((R.eax >>> 0)); // 703a4b: push eax
        pc = 0x703a78; continue; // 703a4c: jmp 0x703a78
      case 0x703a4e:
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 703a4e: cmp bp, di
        if (!R.cL) { pc = 0x703a57; continue; } // 703a51: jge 0x703a57
        pc = 0x703a53; continue;
      case 0x703a53:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 703a53: xor eax, eax
        pc = 0x703a5a; continue; // 703a55: jmp 0x703a5a
      case 0x703a57:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 703a57: movsx eax, bp
        pc = 0x703a5a; continue;
      case 0x703a5a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703a5a: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 703a5d: mov ecx, dword ptr [esp + 0x28]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 703a61: test dl, dl
        R.push((R.edi >>> 0)); // 703a63: push edi
        R.push((R.ecx >>> 0)); // 703a64: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703a65: mov cl, byte ptr [esi + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703a6b: sete dl
        R.push((R.edx >>> 0)); // 703a6e: push edx
        R.push((R.eax >>> 0)); // 703a6f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703a70: mov al, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 703a76: push eax
        R.push((R.ecx >>> 0)); // 703a77: push ecx
        pc = 0x703a78; continue;
      case 0x703a78:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703a78: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cc540, { n: 6, thisEcx: true, calleeClean: true }); // 703a7e: call 0x6cc540
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703a83: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 703a89: mov byte ptr [esp + 0x11], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703a8d: mov al, byte ptr [edx + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703a93: test al, al
        if (!R.zf) { pc = 0x704b02; continue; } // 703a95: jne 0x704b02
        pc = 0x703a9b; continue;
      case 0x703a9b:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703a9b: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u32(((R.eax + 0xf582) | 0) >>> 0), (R.esi >>> 0), 32); // 703aa1: cmp dword ptr [eax + 0xf582], esi
        if (!R.zf) { pc = 0x703aaf; continue; } // 703aa7: jne 0x703aaf
        pc = 0x703aa9; continue;
      case 0x703aa9:
        R.m.w32(((R.eax + 0xf582) | 0) >>> 0, (R.edi >>> 0)); // 703aa9: mov dword ptr [eax + 0xf582], edi
        pc = 0x703aaf; continue;
      case 0x703aaf:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x2, 8); // 703aaf: cmp byte ptr [esp + 0x11], 2
        if (!R.zf) { pc = 0x703b25; continue; } // 703ab4: jne 0x703b25
        pc = 0x703ab6; continue;
      case 0x703ab6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703ab6: mov al, byte ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 703aba: cmp al, 5
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703abc: mov eax, dword ptr [esi + 0x19e]
        R.edi = (R.m.u32(((R.eax + 0xf5ae) | 0) >>> 0)) | 0; // 703ac2: mov edi, dword ptr [eax + 0xf5ae]
        if (!R.zf) { pc = 0x703adc; continue; } // 703ac8: jne 0x703adc
        pc = 0x703aca; continue;
      case 0x703aca:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703aca: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703acd: mov dl, byte ptr [edi + 0x2e]
        R.push(0x5); // 703ad0: push 5
        R.push((R.ecx >>> 0)); // 703ad2: push ecx
        R.push((R.edx >>> 0)); // 703ad3: push edx
        R.push((R.eax >>> 0)); // 703ad4: push eax
        R.push(0x1fd4); // 703ad5: push 0x1fd4
        pc = 0x703af0; continue; // 703ada: jmp 0x703af0
      case 0x703adc:
        R.ecx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 703adc: movsx ecx, byte ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703ae1: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 703ae4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703ae5: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 703ae8: push edx
        R.push((R.ecx >>> 0)); // 703ae9: push ecx
        R.push((R.eax >>> 0)); // 703aea: push eax
        R.push(0x1fd3); // 703aeb: push 0x1fd3
        pc = 0x703af0; continue;
      case 0x703af0:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 703af0: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 703af6: call 0x7002f0
        R.push(0x7d0); // 703afb: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703b00: call 0x90cfc0
        R.push(0x3e8); // 703b05: push 0x3e8
        R.edi = ((R.eax >>> 0)) | 0; // 703b0a: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703b0c: call 0x90cfc0
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 703b11: sub eax, edi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 703b13: add esp, 8
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 703b16: add ebp, eax
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, 0x0); // 703b18: mov word ptr [esi + 0x39], 0
        R.m.w32(((R.esp + 0x69c) | 0) >>> 0, (R.ebp >>> 0)); // 703b1e: mov dword ptr [esp + 0x69c], ebp
        pc = 0x703b25; continue;
      case 0x703b25:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 703b25: mov eax, dword ptr [esp + 0x64]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 703b29: cmp bp, ax
        if (R.cLE) { pc = 0x703b5e; continue; } // 703b2c: jle 0x703b5e
        pc = 0x703b2e; continue;
      case 0x703b2e:
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 703b2e: movsx edx, bp
        R.push((R.edx >>> 0)); // 703b31: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703b32: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703b37: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 703b3a: cmp eax, 0xa
        if (!R.cL) { pc = 0x703b54; continue; } // 703b3d: jge 0x703b54
        pc = 0x703b3f; continue;
      case 0x703b3f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703b3f: mov cl, byte ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 703b43: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703b45: setne cl
        R.ecx = (R.add((R.ecx >>> 0), 0xe, 32)) | 0; // 703b48: add ecx, 0xe
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 703b4b: mov byte ptr [esp + 0x10], cl
        pc = 0x703beb; continue; // 703b4f: jmp 0x703beb
      case 0x703b54:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 703b54: mov byte ptr [esp + 0x10], 1
        pc = 0x703be7; continue; // 703b59: jmp 0x703be7
      case 0x703b5e:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xa, 16); // 703b5e: cmp bp, 0xa
        if (!R.cL) { pc = 0x703b86; continue; } // 703b62: jge 0x703b86
        pc = 0x703b64; continue;
      case 0x703b64:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703b64: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703b68: test al, al
        if (R.zf) { pc = 0x703b7f; continue; } // 703b6a: je 0x703b7f
        pc = 0x703b6c; continue;
      case 0x703b6c:
        R.push(0x4); // 703b6c: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703b6e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703b73: add esp, 4
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 703b76: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 703b78: sbb al, al
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 703b7a: add eax, 4
        pc = 0x703be3; continue; // 703b7d: jmp 0x703be3
      case 0x703b7f:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x2); // 703b7f: mov byte ptr [esp + 0x10], 2
        pc = 0x703be7; continue; // 703b84: jmp 0x703be7
      case 0x703b86:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 703b86: movsx eax, ax
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 703b89: movsx ecx, bp
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 703b8c: sub eax, ecx
        R.sub((R.eax >>> 0), 0x3c, 32); // 703b8e: cmp eax, 0x3c
        if (R.cLE) { pc = 0x703bb5; continue; } // 703b91: jle 0x703bb5
        pc = 0x703b93; continue;
      case 0x703b93:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703b93: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703b97: test al, al
        if (R.zf) { pc = 0x703bae; continue; } // 703b99: je 0x703bae
        pc = 0x703b9b; continue;
      case 0x703b9b:
        R.push(0x4); // 703b9b: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703b9d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703ba2: add esp, 4
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 703ba5: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 703ba7: sbb al, al
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 703ba9: add eax, 7
        pc = 0x703be3; continue; // 703bac: jmp 0x703be3
      case 0x703bae:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x5); // 703bae: mov byte ptr [esp + 0x10], 5
        pc = 0x703be7; continue; // 703bb3: jmp 0x703be7
      case 0x703bb5:
        R.sub((R.eax >>> 0), 0x19, 32); // 703bb5: cmp eax, 0x19
        if (R.cLE) { pc = 0x703bc8; continue; } // 703bb8: jle 0x703bc8
        pc = 0x703bba; continue;
      case 0x703bba:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703bba: mov dl, byte ptr [esp + 0x1c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 703bbe: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703bc0: setne al
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 703bc3: add eax, 8
        pc = 0x703be3; continue; // 703bc6: jmp 0x703be3
      case 0x703bc8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703bc8: mov dl, byte ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), 0xe, 32); // 703bcc: cmp eax, 0xe
        if (R.cLE) { pc = 0x703bdb; continue; } // 703bcf: jle 0x703bdb
        pc = 0x703bd1; continue;
      case 0x703bd1:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 703bd1: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703bd3: setne al
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 703bd6: add eax, 0xa
        pc = 0x703be3; continue; // 703bd9: jmp 0x703be3
      case 0x703bdb:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 703bdb: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703bdd: setne al
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 703be0: add eax, 0xc
        pc = 0x703be3; continue;
      case 0x703be3:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 703be3: mov byte ptr [esp + 0x10], al
        pc = 0x703be7; continue;
      case 0x703be7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703be7: mov cl, byte ptr [esp + 0x10]
        pc = 0x703beb; continue;
      case 0x703beb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703beb: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 703bf2: cmp al, 3
        if (R.zf) { pc = 0x703d66; continue; } // 703bf4: je 0x703d66
        pc = 0x703bfa; continue;
      case 0x703bfa:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 703bfa: cmp al, 4
        if (R.zf) { pc = 0x703d66; continue; } // 703bfc: je 0x703d66
        pc = 0x703c02; continue;
      case 0x703c02:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 703c02: cmp al, 1
        if (!R.zf) { pc = 0x703d82; continue; } // 703c04: jne 0x703d82
        pc = 0x703c0a; continue;
      case 0x703c0a:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x33, 8); // 703c0a: cmp byte ptr [esp + 0x698], 0x33
        if (!R.zf) { pc = 0x703c27; continue; } // 703c12: jne 0x703c27
        pc = 0x703c14; continue;
      case 0x703c14:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703c14: mov dl, byte ptr [esi + 0xd]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 703c17: inc dl
        R.m.w8(((R.esi + 0xd) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 703c19: mov byte ptr [esi + 0xd], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703c1c: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 703c23: cmp al, 0x33
        if (R.zf) { pc = 0x703c56; continue; } // 703c25: je 0x703c56
        pc = 0x703c27; continue;
      case 0x703c27:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703c27: mov edx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.edx + 0xf5ae) | 0) >>> 0)) | 0; // 703c2d: mov eax, dword ptr [edx + 0xf5ae]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 703c33: test eax, eax
        if (R.zf) { pc = 0x703c56; continue; } // 703c35: je 0x703c56
        pc = 0x703c37; continue;
      case 0x703c37:
        R.sub(R.m.u8(((R.eax + 0x102) | 0) >>> 0), 0x4, 8); // 703c37: cmp byte ptr [eax + 0x102], 4
        if (!R.zf) { pc = 0x703ce6; continue; } // 703c3e: jne 0x703ce6
        pc = 0x703c44; continue;
      case 0x703c44:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703c44: mov al, byte ptr [eax + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703c4a: test al, al
        if (R.zf) { pc = 0x703c56; continue; } // 703c4c: je 0x703c56
        pc = 0x703c4e; continue;
      case 0x703c4e:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 703c4e: cmp al, 0xb
        if (!R.zf) { pc = 0x703ce6; continue; } // 703c50: jne 0x703ce6
        pc = 0x703c56; continue;
      case 0x703c56:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703c56: mov al, byte ptr [esi + 0xa]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 703c59: inc al
        R.m.w8(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 703c5b: mov byte ptr [esi + 0xa], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703c5e: mov al, byte ptr [esp + 0x698]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x33, 8)) & 0xff) << 0)) | 0; // 703c65: sub al, 0x33
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 703c67: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 703c69: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x352, 32)) | 0; // 703c6b: and eax, 0x352
        R.eax = (R.add((R.eax >>> 0), 0xfffffc18, 32)) | 0; // 703c70: add eax, 0xfffffc18
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 703c75: add word ptr [esi + 0x35], ax
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 703c79: cmp cl, 1
        if (R.zf) { pc = 0x703c88; continue; } // 703c7c: je 0x703c88
        pc = 0x703c7e; continue;
      case 0x703c7e:
        R.sub(((R.ecx >>> 0) & 0xff), 0xe, 8); // 703c7e: cmp cl, 0xe
        if (R.zf) { pc = 0x703c88; continue; } // 703c81: je 0x703c88
        pc = 0x703c83; continue;
      case 0x703c83:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 703c83: cmp cl, 0xf
        if (!R.zf) { pc = 0x703ce6; continue; } // 703c86: jne 0x703ce6
        pc = 0x703c88; continue;
      case 0x703c88:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703c88: mov dl, byte ptr [esi + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 703c8b: inc dl
        R.sub(((R.ecx >>> 0) & 0xff), 0xe, 8); // 703c8d: cmp cl, 0xe
        R.m.w8(((R.esi + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 703c90: mov byte ptr [esi + 0xb], dl
        if (R.zf) { pc = 0x703cb7; continue; } // 703c93: je 0x703cb7
        pc = 0x703c95; continue;
      case 0x703c95:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 703c95: cmp cl, 0xf
        if (R.zf) { pc = 0x703cb7; continue; } // 703c98: je 0x703cb7
        pc = 0x703c9a; continue;
      case 0x703c9a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703c9a: mov dl, byte ptr [esp + 0x698]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x33, 8)) & 0xff) << 0)) | 0; // 703ca1: sub dl, 0x33
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 703ca4: neg dl
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 703ca6: sbb edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x4c, 8)) & 0xff) << 0)) | 0; // 703ca8: and dl, 0x4c
        R.edx = (R.add((R.edx >>> 0), 0x190, 32)) | 0; // 703cab: add edx, 0x190
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 703cb1: add word ptr [esi + 0x35], dx
        pc = 0x703ce6; continue; // 703cb5: jmp 0x703ce6
      case 0x703cb7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703cb7: mov al, byte ptr [esp + 0x698]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x33, 8)) & 0xff) << 0)) | 0; // 703cbe: sub al, 0x33
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 703cc0: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 703cc2: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x4c, 8)) & 0xff) << 0)) | 0; // 703cc4: and al, 0x4c
        R.eax = (R.add((R.eax >>> 0), 0x190, 32)) | 0; // 703cc6: add eax, 0x190
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 703ccb: mov dword ptr [esp + 0x6c], eax
        R.fpush(R.m.s32(((R.esp + 0x6c) | 0) >>> 0)); // 703ccf: fild dword ptr [esp + 0x6c]
        R.st[0] = R.st[0] * 0.5; // 703cd3: fmul qword ptr [0x968968]
        R.ftol(); // 703cd9: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 703cde: add word ptr [esi + 0x35], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703ce2: mov cl, byte ptr [esp + 0x10]
        pc = 0x703ce6; continue;
      case 0x703ce6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 703ce6: cmp cl, 1
        if (R.zf) { pc = 0x703d82; continue; } // 703ce9: je 0x703d82
        pc = 0x703cef; continue;
      case 0x703cef:
        R.sub(((R.ecx >>> 0) & 0xff), 0xe, 8); // 703cef: cmp cl, 0xe
        if (R.zf) { pc = 0x703d82; continue; } // 703cf2: je 0x703d82
        pc = 0x703cf8; continue;
      case 0x703cf8:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 703cf8: cmp cl, 0xf
        if (R.zf) { pc = 0x703d82; continue; } // 703cfb: je 0x703d82
        pc = 0x703d01; continue;
      case 0x703d01:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x39) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 703d01: mov cx, word ptr [esi + 0x39]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 703d05: sub cx, bp
        R.edi = (((R.ecx + 0xf0) | 0)) | 0; // 703d08: lea edi, [ecx + 0xf0]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 703d0e: test di, di
        if (!R.cL) { pc = 0x703d17; continue; } // 703d11: jge 0x703d17
        pc = 0x703d13; continue;
      case 0x703d13:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 703d13: xor edi, edi
        pc = 0x703d23; continue; // 703d15: jmp 0x703d23
      case 0x703d17:
        R.sub(((R.edi >>> 0) & 0xffff), 0xc8, 16); // 703d17: cmp di, 0xc8
        if (R.cLE) { pc = 0x703d23; continue; } // 703d1c: jle 0x703d23
        pc = 0x703d1e; continue;
      case 0x703d1e:
        R.edi = (0xc8) | 0; // 703d1e: mov edi, 0xc8
        pc = 0x703d23; continue;
      case 0x703d23:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16)); // 703d23: sub word ptr [esi + 0x35], di
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 703d27: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 703d2a: movsx eax, byte ptr [edx + 0x5a]
        R.push((R.eax >>> 0)); // 703d2e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703d2f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703d34: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 703d37: test eax, eax
        if (!R.zf) { pc = 0x703d82; continue; } // 703d39: jne 0x703d82
        pc = 0x703d3b; continue;
      case 0x703d3b:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 703d3b: movsx ecx, di
        R.eax = (0xae147ae1) | 0; // 703d3e: mov eax, 0xae147ae1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 703d43: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 703d45: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 703d48: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 703d4a: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 703d4d: add edx, ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 703d4f: mov ecx, esi
        R.push((R.edx >>> 0)); // 703d51: push edx
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 703d52: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703d57: test al, al
        if (R.zf) { pc = 0x703d82; continue; } // 703d59: je 0x703d82
        pc = 0x703d5b; continue;
      case 0x703d5b:
        R.push(0x0); // 703d5b: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 703d5d: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 703d5f: call 0x6eecb0
        pc = 0x703d82; continue; // 703d64: jmp 0x703d82
      case 0x703d66:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 703d66: movsx edx, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703d6a: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x1a9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703d70: mov cl, byte ptr [edx + eax + 0x1a9]
        R.eax = (((R.edx + R.eax + 0x1a9) | 0)) | 0; // 703d77: lea eax, [edx + eax + 0x1a9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 703d7e: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 703d80: mov byte ptr [eax], cl
        pc = 0x703d82; continue;
      case 0x703d82:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x1, 8); // 703d82: cmp byte ptr [esp + 0x11], 1
        if (!R.zf) { pc = 0x703dd8; continue; } // 703d87: jne 0x703dd8
        pc = 0x703d89; continue;
      case 0x703d89:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703d89: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703d8f: mov al, byte ptr [ecx + 0x8ea7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703d95: test al, al
        if (R.cL) { pc = 0x703db0; continue; } // 703d97: jl 0x703db0
        pc = 0x703d99; continue;
      case 0x703d99:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 703d99: cmp al, 9
        if (R.cL) { pc = 0x703da7; continue; } // 703d9b: jl 0x703da7
        pc = 0x703d9d; continue;
      case 0x703d9d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703d9d: mov al, byte ptr [ecx + 0x8ea8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703da3: test al, al
        if (R.cL) { pc = 0x703db0; continue; } // 703da5: jl 0x703db0
        pc = 0x703da7; continue;
      case 0x703da7:
        R.sub(R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0), 0xc, 8); // 703da7: cmp byte ptr [ecx + 0x8ea8], 0xc
        if (R.cL) { pc = 0x703dbe; continue; } // 703dae: jl 0x703dbe
        pc = 0x703db0; continue;
      case 0x703db0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703db0: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 703db3: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 703db5: sete dl
        R.push((R.edx >>> 0)); // 703db8: push edx
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 703db9: call 0x6cd490
        pc = 0x703dbe; continue;
      case 0x703dbe:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703dbe: mov eax, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 703dc4: pop edi
        R.esi = (R.pop()) | 0; // 703dc5: pop esi
        R.ebp = (R.pop()) | 0; // 703dc6: pop ebp
        R.m.w8(((R.eax + 0x1cd) | 0) >>> 0, 0x1); // 703dc7: mov byte ptr [eax + 0x1cd], 1
        R.ebx = (R.pop()) | 0; // 703dce: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 703dcf: add esp, 0x684
        return R.ret(6); // 703dd5: ret 0x18
      case 0x703dd8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703dd8: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 703ddb: cmp al, 1
        if (!R.zf) { pc = 0x703dfb; continue; } // 703ddd: jne 0x703dfb
        pc = 0x703ddf; continue;
      case 0x703ddf:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703ddf: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8ea7) | 0) >>> 0, 0x4); // 703de5: mov byte ptr [ecx + 0x8ea7], 4
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703dec: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, 0x0); // 703df2: mov byte ptr [edx + 0x8ea8], 0
        pc = 0x703e19; continue; // 703df9: jmp 0x703e19
      case 0x703dfb:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703dfb: test al, al
        if (!R.zf) { pc = 0x703e19; continue; } // 703dfd: jne 0x703e19
        pc = 0x703dff; continue;
      case 0x703dff:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703dff: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8ea7) | 0) >>> 0, 0x4); // 703e05: mov byte ptr [eax + 0x8ea7], 4
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703e0c: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, 0xb); // 703e12: mov byte ptr [ecx + 0x8ea8], 0xb
        pc = 0x703e19; continue;
      case 0x703e19:
        R.edi = (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 703e19: movsx edi, byte ptr [esp + 0x1b]
        R.push(0xf); // 703e1e: push 0xf
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.edi >>> 0)); // 703e20: mov dword ptr [esp + 0x68], edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703e24: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 703e29: add eax, 0x19
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703e2c: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 703e2f: cmp edi, eax
        if (R.cLE) { pc = 0x703eca; continue; } // 703e31: jle 0x703eca
        pc = 0x703e37; continue;
      case 0x703e37:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703e37: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 703e3d: mov dword ptr [esp + 0x1c], 0
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, 0x2); // 703e45: mov dword ptr [esp + 0x6c], 2
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703e4d: mov dl, byte ptr [eax + 0x8ea9]
        R.m.w8(((R.eax + 0x8ea9) | 0) >>> 0, 0x5); // 703e53: mov byte ptr [eax + 0x8ea9], 5
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 703e5a: mov byte ptr [esp + 0x27], dl
        pc = 0x703e5e; continue;
      case 0x703e5e:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703e5e: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 703e64: mov ecx, dword ptr [esp + 0x1c]
        R.ebp = (0x14) | 0; // 703e68: mov ebp, 0x14
        R.edi = (((R.ecx + R.eax + 0x4796) | 0)) | 0; // 703e6d: lea edi, [ecx + eax + 0x4796]
        pc = 0x703e74; continue;
      case 0x703e74:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703e74: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703e77: test al, al
        if (R.cL) { pc = 0x703e91; continue; } // 703e79: jl 0x703e91
        pc = 0x703e7b; continue;
      case 0x703e7b:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 703e7b: cmp al, 0xa
        if (!R.cLE) { pc = 0x703e91; continue; } // 703e7d: jg 0x703e91
        pc = 0x703e7f; continue;
      case 0x703e7f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703e7f: mov al, byte ptr [edi + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703e82: test al, al
        if (!R.zf) { pc = 0x703e91; continue; } // 703e84: jne 0x703e91
        pc = 0x703e86; continue;
      case 0x703e86:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 703e86: cmp edi, esi
        if (R.zf) { pc = 0x703e91; continue; } // 703e88: je 0x703e91
        pc = 0x703e8a; continue;
      case 0x703e8a:
        R.ecx = ((R.edi >>> 0)) | 0; // 703e8a: mov ecx, edi
        R.call(0x7103e0, { n: 0, thisEcx: true, calleeClean: false }); // 703e8c: call 0x7103e0
        pc = 0x703e91; continue;
      case 0x703e91:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 703e91: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 703e97: dec ebp
        if (!R.zf) { pc = 0x703e74; continue; } // 703e98: jne 0x703e74
        pc = 0x703e9a; continue;
      case 0x703e9a:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 703e9a: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 703e9e: mov eax, dword ptr [esp + 0x6c]
        R.ecx = (R.add((R.ecx >>> 0), 0x22d8, 32)) | 0; // 703ea2: add ecx, 0x22d8
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 703ea8: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 703ea9: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 703ead: mov dword ptr [esp + 0x6c], eax
        if (!R.zf) { pc = 0x703e5e; continue; } // 703eb1: jne 0x703e5e
        pc = 0x703eb3; continue;
      case 0x703eb3:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703eb3: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703eb9: mov al, byte ptr [esp + 0x27]
        R.ebp = (R.m.u32(((R.esp + 0x69c) | 0) >>> 0)) | 0; // 703ebd: mov ebp, dword ptr [esp + 0x69c]
        R.m.w8(((R.edx + 0x8ea9) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 703ec4: mov byte ptr [edx + 0x8ea9], al
        pc = 0x703eca; continue;
      case 0x703eca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703eca: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703ece: test al, al
        if (R.zf) { pc = 0x703fa9; continue; } // 703ed0: je 0x703fa9
        pc = 0x703ed6; continue;
      case 0x703ed6:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 703ed6: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x703f37; continue; } // 703ede: jne 0x703f37
        pc = 0x703ee0; continue;
      case 0x703ee0:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 703ee0: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 703ee6: test ecx, ecx
        if (R.zf) { pc = 0x703f37; continue; } // 703ee8: je 0x703f37
        pc = 0x703eea; continue;
      case 0x703eea:
        R.push((R.ebx >>> 0)); // 703eea: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 703eeb: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 703ef0: cmp ax, 1
        if (!R.zf) { pc = 0x703f37; continue; } // 703ef4: jne 0x703f37
        pc = 0x703ef6; continue;
      case 0x703ef6:
        R.m.w16(((R.ebx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), 0xfce0, 16)); // 703ef6: add word ptr [ebx + 0x35], 0xfce0
        R.ecx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 703efc: mov ecx, dword ptr [ebx + 0x69]
        R.eax = (((R.m.u8(((R.ecx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 703eff: movsx eax, byte ptr [ecx + 0x5a]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 703f03: lea edx, [eax + eax*4]
        R.eax = (((R.edx * 4 + 0xa) | 0)) | 0; // 703f06: lea eax, [edx*4 + 0xa]
        R.push((R.eax >>> 0)); // 703f0d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703f0e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703f13: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 703f16: test eax, eax
        if (!R.zf) { pc = 0x703f2e; continue; } // 703f18: jne 0x703f2e
        pc = 0x703f1a; continue;
      case 0x703f1a:
        R.push(0x3); // 703f1a: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703f1c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703f21: add esp, 4
        R.ecx = ((R.ebx >>> 0)) | 0; // 703f24: mov ecx, ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 703f26: neg al
        R.push((R.eax >>> 0)); // 703f28: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 703f29: call 0x7172d0
        pc = 0x703f2e; continue;
      case 0x703f2e:
        R.push(0x0); // 703f2e: push 0
        R.ecx = ((R.ebx >>> 0)) | 0; // 703f30: mov ecx, ebx
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 703f32: call 0x6eecb0
        pc = 0x703f37; continue;
      case 0x703f37:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703f37: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 703f3a: test al, al
        if (!R.zf) { pc = 0x703f6b; continue; } // 703f3c: jne 0x703f6b
        pc = 0x703f3e; continue;
      case 0x703f3e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703f3e: mov cl, byte ptr [esi + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703f44: mov dl, byte ptr [ebx + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 703f4a: cmp cl, dl
        if (R.cLE) { pc = 0x703f6b; continue; } // 703f4c: jle 0x703f6b
        pc = 0x703f4e; continue;
      case 0x703f4e:
        R.push(0x190); // 703f4e: push 0x190
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703f53: call 0x90cfc0
        R.edx = (((R.eax + R.ebp + 0xbe) | 0)) | 0; // 703f58: lea edx, [eax + ebp + 0xbe]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703f5f: add esp, 4
        R.m.w32(((R.esp + 0x69c) | 0) >>> 0, (R.edx >>> 0)); // 703f62: mov dword ptr [esp + 0x69c], edx
        pc = 0x703fa9; continue; // 703f69: jmp 0x703fa9
      case 0x703f6b:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 703f6b: cmp al, 1
        if (!R.zf) { pc = 0x703f9c; continue; } // 703f6d: jne 0x703f9c
        pc = 0x703f6f; continue;
      case 0x703f6f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703f6f: mov al, byte ptr [esi + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703f75: mov cl, byte ptr [ebx + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 703f7b: cmp al, cl
        if (!R.cL) { pc = 0x703f9c; continue; } // 703f7d: jge 0x703f9c
        pc = 0x703f7f; continue;
      case 0x703f7f:
        R.push(0x190); // 703f7f: push 0x190
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 703f84: call 0x90cfc0
        R.ecx = (((R.eax + R.ebp + 0xbe) | 0)) | 0; // 703f89: lea ecx, [eax + ebp + 0xbe]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 703f90: add esp, 4
        R.m.w32(((R.esp + 0x69c) | 0) >>> 0, (R.ecx >>> 0)); // 703f93: mov dword ptr [esp + 0x69c], ecx
        pc = 0x703fa9; continue; // 703f9a: jmp 0x703fa9
      case 0x703f9c:
        R.ebp = (R.add((R.ebp >>> 0), 0xbe, 32)) | 0; // 703f9c: add ebp, 0xbe
        R.m.w32(((R.esp + 0x69c) | 0) >>> 0, (R.ebp >>> 0)); // 703fa2: mov dword ptr [esp + 0x69c], ebp
        pc = 0x703fa9; continue;
      case 0x703fa9:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703fa9: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u32(((R.edx + 0xf5ae) | 0) >>> 0), (R.ebx >>> 0), 32); // 703faf: cmp dword ptr [edx + 0xf5ae], ebx
        if (!R.zf) { pc = 0x703fbf; continue; } // 703fb5: jne 0x703fbf
        pc = 0x703fb7; continue;
      case 0x703fb7:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 703fb7: mov dword ptr [esp + 0x38], 0
        pc = 0x703fbf; continue;
      case 0x703fbf:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x39, 8); // 703fbf: cmp byte ptr [esp + 0x698], 0x39
        if (!R.zf) { pc = 0x703fcd; continue; } // 703fc7: jne 0x703fcd
        pc = 0x703fc9; continue;
      case 0x703fc9:
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, R.add(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x2, 8)); // 703fc9: add byte ptr [esi + 0x2b], 2
        pc = 0x703fcd; continue;
      case 0x703fcd:
        R.eax = (((R.esp + 0x4f) | 0)) | 0; // 703fcd: lea eax, [esp + 0x4f]
        R.push(0x1); // 703fd1: push 1
        R.ecx = (((R.esp + 0x52) | 0)) | 0; // 703fd3: lea ecx, [esp + 0x52]
        R.push((R.eax >>> 0)); // 703fd7: push eax
        R.edx = (((R.esp + 0x2e) | 0)) | 0; // 703fd8: lea edx, [esp + 0x2e]
        R.push((R.ecx >>> 0)); // 703fdc: push ecx
        R.eax = (((R.esp + 0x1f) | 0)) | 0; // 703fdd: lea eax, [esp + 0x1f]
        R.push((R.edx >>> 0)); // 703fe1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703fe2: mov dl, byte ptr [esi + 0x27]
        R.ecx = (((R.esp + 0x22) | 0)) | 0; // 703fe5: lea ecx, [esp + 0x22]
        R.push((R.eax >>> 0)); // 703fe9: push eax
        R.push((R.ecx >>> 0)); // 703fea: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 703feb: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 703ff1: push edx
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 703ff2: call 0x6ce310
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 703ff7: mov al, byte ptr [esp + 0x14]
        R.ebp = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 703ffb: movsx ebp, word ptr [esp + 0x38]
        R.edx = (((R.m.u16(((R.esi + 0x39) | 0) >>> 0)) << 16 >> 16)) | 0; // 704000: movsx edx, word ptr [esi + 0x39]
        R.edi = (((R.m.u16(((R.esp + 0x69c) | 0) >>> 0)) << 16 >> 16)) | 0; // 704004: movsx edi, word ptr [esp + 0x69c]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70400c: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 70400e: sbb eax, eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 704010: mov ecx, ebp
        R.eax = (R.logic((R.eax >>> 0) & 0x64, 32)) | 0; // 704012: and eax, 0x64
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 704015: sub ecx, eax
        R.eax = (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) << 24 >> 24)) | 0; // 704017: movsx eax, byte ptr [esp + 0x698]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 70401f: sub ecx, edx
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 704021: add eax, -5
        R.sub((R.eax >>> 0), 0x35, 32); // 704024: cmp eax, 0x35
        R.ecx = (((R.ecx + R.edi + -0x64) | 0)) | 0; // 704027: lea ecx, [ecx + edi - 0x64]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 70402b: mov dword ptr [esp + 0x38], ecx
        if (!R.cBE) { pc = 0x704080; continue; } // 70402f: ja 0x704080
        pc = 0x704031; continue;
      case 0x704031:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 704031: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_70a784_1u, 0x70a784, 1, ((R.eax + 0x70a784) | 0))) & 0xff) << 0)) | 0; // 704033: mov dl, byte ptr [eax + 0x70a784]
        pc = [0x704050, 0x704068, 0x704058, 0x704060, 0x704070, 0x704048, 0x704078, 0x704040, 0x704080][R.edx >>> 0]; continue; // 704039: jmp dword ptr [edx*4 + 0x70a760]
      case 0x704040:
        R.fpush(0.5); // 704040: fld dword ptr [0x968f18]
        pc = 0x704086; continue; // 704046: jmp 0x704086
      case 0x704048:
        R.fpush(2.0); // 704048: fld dword ptr [0x9689a8]
        pc = 0x704086; continue; // 70404e: jmp 0x704086
      case 0x704050:
        R.fpush(5.5); // 704050: fld dword ptr [0x96907c]
        pc = 0x704086; continue; // 704056: jmp 0x704086
      case 0x704058:
        R.fpush(2.5); // 704058: fld dword ptr [0x96b008]
        pc = 0x704086; continue; // 70405e: jmp 0x704086
      case 0x704060:
        R.fpush(1.75); // 704060: fld dword ptr [0x96b00c]
        pc = 0x704086; continue; // 704066: jmp 0x704086
      case 0x704068:
        R.fpush(1.5); // 704068: fld dword ptr [0x96b004]
        pc = 0x704086; continue; // 70406e: jmp 0x704086
      case 0x704070:
        R.fpush(2.25); // 704070: fld dword ptr [0x96d420]
        pc = 0x704086; continue; // 704076: jmp 0x704086
      case 0x704078:
        R.fpush(3.0); // 704078: fld dword ptr [0x969584]
        pc = 0x704086; continue; // 70407e: jmp 0x704086
      case 0x704080:
        R.fpush(1.0); // 704080: fld dword ptr [0x968e70]
        pc = 0x704086; continue;
      case 0x704086:
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 704086: fild dword ptr [esp + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70408a: test ecx, ecx
        if (!R.cL) { pc = 0x704092; continue; } // 70408c: jge 0x704092
        pc = 0x70408e; continue;
      case 0x70408e:
        R.st[0] = R.st[0] / R.st[1]; // 70408e: fdiv st(1)
        pc = 0x704094; continue; // 704090: jmp 0x704094
      case 0x704092:
        R.st[0] = R.st[0] * R.st[1]; // 704092: fmul st(1)
        pc = 0x704094; continue;
      case 0x704094:
        R.ftol(); // 704094: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704099: mov ecx, dword ptr [esi + 0x19e]
        R.fpop(); // 70409f: fstp st(0)
        R.edx = (R.m.u32(((R.ecx + 0x4786) | 0) >>> 0)) | 0; // 7040a1: mov edx, dword ptr [ecx + 0x4786]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7040a7: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7040a9: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7040ad: cmp al, 1
        R.m.w32(((R.ecx + 0x4786) | 0) >>> 0, (R.edx >>> 0)); // 7040af: mov dword ptr [ecx + 0x4786], edx
        if (R.zf) { pc = 0x706cba; continue; } // 7040b5: je 0x706cba
        pc = 0x7040bb; continue;
      case 0x7040bb:
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 7040bb: cmp al, 0xe
        if (R.zf) { pc = 0x706cba; continue; } // 7040bd: je 0x706cba
        pc = 0x7040c3; continue;
      case 0x7040c3:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7040c3: cmp al, 0xf
        if (R.zf) { pc = 0x706cba; continue; } // 7040c5: je 0x706cba
        pc = 0x7040cb; continue;
      case 0x7040cb:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x2, 8); // 7040cb: cmp byte ptr [esp + 0x11], 2
        if (!R.zf) { pc = 0x7042eb; continue; } // 7040d0: jne 0x7042eb
        pc = 0x7040d6; continue;
      case 0x7040d6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7040d6: mov al, byte ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7040da: cmp al, 5
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7040dc: mov eax, dword ptr [esi + 0x19e]
        if (!R.zf) { pc = 0x7040f6; continue; } // 7040e2: jne 0x7040f6
        pc = 0x7040e4; continue;
      case 0x7040e4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7040e4: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7040e7: mov dl, byte ptr [esi + 0x2e]
        R.push(0x5); // 7040ea: push 5
        R.push((R.ecx >>> 0)); // 7040ec: push ecx
        R.push((R.edx >>> 0)); // 7040ed: push edx
        R.push((R.eax >>> 0)); // 7040ee: push eax
        R.push(0x1f83); // 7040ef: push 0x1f83
        pc = 0x70410a; continue; // 7040f4: jmp 0x70410a
      case 0x7040f6:
        R.ecx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 7040f6: movsx ecx, byte ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7040fb: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 7040fe: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7040ff: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 704102: push edx
        R.push((R.ecx >>> 0)); // 704103: push ecx
        R.push((R.eax >>> 0)); // 704104: push eax
        R.push(0x1f82); // 704105: push 0x1f82
        pc = 0x70410a; continue;
      case 0x70410a:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70410a: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704110: call 0x7002f0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704115: mov bl, byte ptr [esp + 0x6a4]
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 70411c: cmp bl, 4
        if (R.zf) { pc = 0x704159; continue; } // 70411f: je 0x704159
        pc = 0x704121; continue;
      case 0x704121:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 704121: cmp bl, 3
        if (R.zf) { pc = 0x704159; continue; } // 704124: je 0x704159
        pc = 0x704126; continue;
      case 0x704126:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x33, 8); // 704126: cmp byte ptr [esp + 0x698], 0x33
        if (!R.zf) { pc = 0x70417d; continue; } // 70412e: jne 0x70417d
        pc = 0x704130; continue;
      case 0x704130:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 704130: cmp bl, 1
        if (!R.zf) { pc = 0x70417d; continue; } // 704133: jne 0x70417d
        pc = 0x704135; continue;
      case 0x704135:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704135: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704138: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70413b: mov eax, dword ptr [esi + 0x19e]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 704141: xor edi, edi
        R.push((R.edi >>> 0)); // 704143: push edi
        R.push((R.edx >>> 0)); // 704144: push edx
        R.push((R.ecx >>> 0)); // 704145: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704146: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70414c: push eax
        R.push(0x1fce); // 70414d: push 0x1fce
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704152: call 0x7002f0
        pc = 0x70417f; continue; // 704157: jmp 0x70417f
      case 0x704159:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704159: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70415c: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70415f: mov eax, dword ptr [esi + 0x19e]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 704165: xor edi, edi
        R.push((R.edi >>> 0)); // 704167: push edi
        R.push((R.edx >>> 0)); // 704168: push edx
        R.push((R.ecx >>> 0)); // 704169: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70416a: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 704170: push eax
        R.push(0x2008); // 704171: push 0x2008
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704176: call 0x7002f0
        pc = 0x70417f; continue; // 70417b: jmp 0x70417f
      case 0x70417d:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 70417d: xor edi, edi
        pc = 0x70417f; continue;
      case 0x70417f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70417f: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 704182: cmp al, 1
        if (!R.zf) { pc = 0x704195; continue; } // 704184: jne 0x704195
        pc = 0x704186; continue;
      case 0x704186:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704186: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, 0xff); // 70418c: mov byte ptr [edx + 0x8ea8], 0xff
        pc = 0x7041aa; continue; // 704193: jmp 0x7041aa
      case 0x704195:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704195: test al, al
        if (!R.zf) { pc = 0x704278; continue; } // 704197: jne 0x704278
        pc = 0x70419d; continue;
      case 0x70419d:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70419d: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, 0xc); // 7041a3: mov byte ptr [eax + 0x8ea8], 0xc
        pc = 0x7041aa; continue;
      case 0x7041aa:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 7041aa: cmp bl, 5
        if (R.zf) { pc = 0x7041e8; continue; } // 7041ad: je 0x7041e8
        pc = 0x7041af; continue;
      case 0x7041af:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 7041af: cmp bl, 6
        if (R.zf) { pc = 0x7041e8; continue; } // 7041b2: je 0x7041e8
        pc = 0x7041b4; continue;
      case 0x7041b4:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7041b4: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7041ba: mov dl, byte ptr [esi + 0x27]
        R.push((R.edi >>> 0)); // 7041bd: push edi
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7041be: mov byte ptr [ecx + 0x8eae], dl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7041c4: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0xf582) | 0) >>> 0, (R.edi >>> 0)); // 7041ca: mov dword ptr [eax + 0xf582], edi
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7041d0: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x3); // 7041d6: mov byte ptr [ecx + 0x8eb2], 3
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7041dd: mov eax, dword ptr [esi + 0x19e]
        pc = 0x709672; continue; // 7041e3: jmp 0x709672
      case 0x7041e8:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7041e8: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 7041ee: mov edx, dword ptr [esp + 0x60]
        R.push((R.edi >>> 0)); // 7041f2: push edi
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, (R.edi >>> 0)); // 7041f3: mov dword ptr [eax + 0x4786], edi
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7041f9: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x4782) | 0) >>> 0, (R.edi >>> 0)); // 7041ff: mov dword ptr [ecx + 0x4782], edi
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704205: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 70420b: mov ecx, dword ptr [esp + 0x60]
        R.ebx = (R.m.u32(((R.eax + 0x4786) | 0) >>> 0)) | 0; // 70420f: mov ebx, dword ptr [eax + 0x4786]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 704215: add ebx, edx
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, (R.ebx >>> 0)); // 704217: mov dword ptr [eax + 0x4786], ebx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70421d: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 704223: mov edx, dword ptr [eax + 0x4782]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 704229: add edx, ecx
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.edx >>> 0)); // 70422b: mov dword ptr [eax + 0x4782], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704231: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704234: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704237: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70423d: push edx
        R.push((R.ecx >>> 0)); // 70423e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70423f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 704245: push eax
        R.push(0x20f7); // 704246: push 0x20f7
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70424b: call 0x7002f0
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 704250: mov eax, dword ptr [esp + 0x54]
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 704254: mov ecx, dword ptr [esp + 0x50]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 704258: mov dx, word ptr [esp + 0x58]
        R.push((R.eax >>> 0)); // 70425d: push eax
        R.push((R.ecx >>> 0)); // 70425e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 70425f: mov ecx, esi
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 704261: mov word ptr [esi + 0x39], dx
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 704265: call 0x6f46b0
        R.ecx = ((R.esi >>> 0)) | 0; // 70426a: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 70426c: call 0x6f0630
        R.push((R.edi >>> 0)); // 704271: push edi
        R.push((R.edi >>> 0)); // 704272: push edi
        pc = 0x7092a5; continue; // 704273: jmp 0x7092a5
      case 0x704278:
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 704278: lea edx, [esp + 0x94]
        R.eax = (((R.esp + 0x194) | 0)) | 0; // 70427f: lea eax, [esp + 0x194]
        R.push((R.edx >>> 0)); // 704286: push edx
        R.push((R.eax >>> 0)); // 704287: push eax
        R.push((R.edi >>> 0)); // 704288: push edi
        R.push((R.edi >>> 0)); // 704289: push edi
        R.push(0xa16058); // 70428a: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 70428f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 704294: add esp, 0x14
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 704297: lea ecx, [esp + 0x94]
        R.edx = (((R.esp + 0x194) | 0)) | 0; // 70429e: lea edx, [esp + 0x194]
        R.push(0x325c); // 7042a5: push 0x325c
        R.push((R.ecx >>> 0)); // 7042aa: push ecx
        R.push((R.edx >>> 0)); // 7042ab: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7042ac: call 0x90d130
        R.push((R.eax >>> 0)); // 7042b1: push eax
        R.push(0x9870e8); // 7042b2: push 0x9870e8
        R.push(0xae24d0); // 7042b7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7042bc: call 0x944c9f
        R.push((R.edi >>> 0)); // 7042c1: push edi
        R.push(0xae24d0); // 7042c2: push 0xae24d0
        R.push(0x9870e0); // 7042c7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7042cc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7042d1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7042d4: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7042da: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7042df: call 0x5a8f60
        R.push(0xffffffff); // 7042e4: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7042e6: call 0x945934
        pc = 0x7042eb; continue;
      case 0x7042eb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7042eb: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7042f2: cmp al, 4
        if (R.zf) { pc = 0x704322; continue; } // 7042f4: je 0x704322
        pc = 0x7042f6; continue;
      case 0x7042f6:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7042f6: cmp al, 3
        if (R.zf) { pc = 0x704322; continue; } // 7042f8: je 0x704322
        pc = 0x7042fa; continue;
      case 0x7042fa:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7042fa: mov cl, byte ptr [esp + 0x698]
        R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8); // 704301: cmp cl, 0x33
        if (!R.zf) { pc = 0x7044f8; continue; } // 704304: jne 0x7044f8
        pc = 0x70430a; continue;
      case 0x70430a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70430a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70430d: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704310: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704316: push 0
        R.push((R.ecx >>> 0)); // 704318: push ecx
        R.push((R.edx >>> 0)); // 704319: push edx
        R.push((R.eax >>> 0)); // 70431a: push eax
        R.push(0x1fce); // 70431b: push 0x1fce
        pc = 0x704363; continue; // 704320: jmp 0x704363
      case 0x704322:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704322: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704325: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704328: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70432e: push 0
        R.push((R.ecx >>> 0)); // 704330: push ecx
        R.push((R.edx >>> 0)); // 704331: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704332: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 704338: push eax
        R.push(0x2008); // 704339: push 0x2008
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70433e: call 0x7002f0
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x4, 8); // 704343: cmp byte ptr [esp + 0x6a4], 4
        if (!R.zf) { pc = 0x70436e; continue; } // 70434b: jne 0x70436e
        pc = 0x70434d; continue;
      case 0x70434d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70434d: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704350: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704353: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704359: push 0
        R.push((R.ecx >>> 0)); // 70435b: push ecx
        R.push((R.edx >>> 0)); // 70435c: push edx
        R.push((R.eax >>> 0)); // 70435d: push eax
        R.push(0x2174); // 70435e: push 0x2174
        pc = 0x704363; continue;
      case 0x704363:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704363: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704369: call 0x7002f0
        pc = 0x70436e; continue;
      case 0x70436e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70436e: mov cl, byte ptr [esp + 0x698]
        R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8); // 704375: cmp cl, 0x33
        if (!R.zf) { pc = 0x7044f8; continue; } // 704378: jne 0x7044f8
        pc = 0x70437e; continue;
      case 0x70437e:
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 70437e: movsx eax, byte ptr [esp + 0x10]
        R.edi = (((R.eax + -0x2) | 0)) | 0; // 704383: lea edi, [eax - 2]
        R.sub((R.edi >>> 0), 0xb, 32); // 704386: cmp edi, 0xb
        if (!R.cBE) { pc = 0x704a34; continue; } // 704389: ja 0x704a34
        pc = 0x70438f; continue;
      case 0x70438f:
        pc = [0x7043fc, 0x704396, 0x704396, 0x7043fc, 0x704396, 0x704396, 0x7043fc, 0x704396, 0x7044d9, 0x7044ba, 0x7044d9, 0x7044ba][R.edi >>> 0]; continue; // 70438f: jmp dword ptr [edi*4 + 0x70a7bc]
      case 0x704396:
        R.ecx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 704396: movsx ecx, byte ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70439b: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70439e: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 7043a4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7043a5: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 7043a8: push edx
        R.push((R.ecx >>> 0)); // 7043a9: push ecx
        R.push((R.eax >>> 0)); // 7043aa: push eax
        R.push(0x2125); // 7043ab: push 0x2125
        pc = 0x7043b0; continue;
      case 0x7043b0:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7043b0: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7043b6: call 0x7002f0
        R.push(0x219e); // 7043bb: push 0x219e
        R.ecx = ((R.esi >>> 0)) | 0; // 7043c0: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7043c2: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7043c7: test eax, eax
        if (!R.zf) { pc = 0x7045f5; continue; } // 7043c9: jne 0x7045f5
        pc = 0x7043cf; continue;
      case 0x7043cf:
        R.push(0x21b1); // 7043cf: push 0x21b1
        R.ecx = ((R.esi >>> 0)) | 0; // 7043d4: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7043d6: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7043db: test eax, eax
        if (!R.zf) { pc = 0x704620; continue; } // 7043dd: jne 0x704620
        pc = 0x7043e3; continue;
      case 0x7043e3:
        R.push(0x21b2); // 7043e3: push 0x21b2
        R.ecx = ((R.esi >>> 0)) | 0; // 7043e8: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7043ea: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7043ef: test eax, eax
        if (R.zf) { pc = 0x704666; continue; } // 7043f1: je 0x704666
        pc = 0x7043f7; continue;
      case 0x7043f7:
        pc = 0x70464b; continue; // 7043f7: jmp 0x70464b
      case 0x7043fc:
        R.edx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 7043fc: movsx edx, byte ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704401: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704404: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70440a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70440b: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 70440e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70440f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 704415: push edx
        R.push((R.eax >>> 0)); // 704416: push eax
        R.push(0x2126); // 704417: push 0x2126
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70441c: call 0x7002f0
        R.push(0x219e); // 704421: push 0x219e
        R.ecx = ((R.esi >>> 0)) | 0; // 704426: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704428: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70442d: test eax, eax
        if (R.zf) { pc = 0x70444c; continue; } // 70442f: je 0x70444c
        pc = 0x704431; continue;
      case 0x704431:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704431: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704434: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704437: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70443d: push 0
        R.push((R.ecx >>> 0)); // 70443f: push ecx
        R.push((R.edx >>> 0)); // 704440: push edx
        R.push((R.eax >>> 0)); // 704441: push eax
        R.push(0x219e); // 704442: push 0x219e
        pc = 0x704a29; continue; // 704447: jmp 0x704a29
      case 0x70444c:
        R.push(0x21b1); // 70444c: push 0x21b1
        R.ecx = ((R.esi >>> 0)) | 0; // 704451: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704453: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704458: test eax, eax
        if (R.zf) { pc = 0x704477; continue; } // 70445a: je 0x704477
        pc = 0x70445c; continue;
      case 0x70445c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70445c: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70445f: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704462: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704468: push 0
        R.push((R.ecx >>> 0)); // 70446a: push ecx
        R.push((R.edx >>> 0)); // 70446b: push edx
        R.push((R.eax >>> 0)); // 70446c: push eax
        R.push(0x21b1); // 70446d: push 0x21b1
        pc = 0x704a29; continue; // 704472: jmp 0x704a29
      case 0x704477:
        R.push(0x21b2); // 704477: push 0x21b2
        R.ecx = ((R.esi >>> 0)) | 0; // 70447c: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70447e: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704483: test eax, eax
        if (!R.zf) { pc = 0x70456d; continue; } // 704485: jne 0x70456d
        pc = 0x70448b; continue;
      case 0x70448b:
        R.push(0x21b7); // 70448b: push 0x21b7
        R.ecx = ((R.esi >>> 0)) | 0; // 704490: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704492: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704497: test eax, eax
        if (R.zf) { pc = 0x704a34; continue; } // 704499: je 0x704a34
        pc = 0x70449f; continue;
      case 0x70449f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70449f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7044a2: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7044a5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7044ab: push 0
        R.push((R.ecx >>> 0)); // 7044ad: push ecx
        R.push((R.edx >>> 0)); // 7044ae: push edx
        R.push((R.eax >>> 0)); // 7044af: push eax
        R.push(0x21b7); // 7044b0: push 0x21b7
        pc = 0x704a29; continue; // 7044b5: jmp 0x704a29
      case 0x7044ba:
        R.ecx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 7044ba: movsx ecx, byte ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7044bf: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7044c2: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 7044c8: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7044c9: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 7044cc: push edx
        R.push((R.ecx >>> 0)); // 7044cd: push ecx
        R.push((R.eax >>> 0)); // 7044ce: push eax
        R.push(0x2124); // 7044cf: push 0x2124
        pc = 0x704a29; continue; // 7044d4: jmp 0x704a29
      case 0x7044d9:
        R.edx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 7044d9: movsx edx, byte ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7044de: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7044e1: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 7044e7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7044e8: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 7044eb: push ecx
        R.push((R.edx >>> 0)); // 7044ec: push edx
        R.push((R.eax >>> 0)); // 7044ed: push eax
        R.push(0x2123); // 7044ee: push 0x2123
        pc = 0x704a29; continue; // 7044f3: jmp 0x704a29
      case 0x7044f8:
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 7044f8: movsx eax, byte ptr [esp + 0x10]
        R.edi = (((R.eax + -0x2) | 0)) | 0; // 7044fd: lea edi, [eax - 2]
        R.sub((R.edi >>> 0), 0xb, 32); // 704500: cmp edi, 0xb
        if (!R.cBE) { pc = 0x704a34; continue; } // 704503: ja 0x704a34
        pc = 0x704509; continue;
      case 0x704509:
        pc = [0x704510, 0x704588, 0x7045c4, 0x704695, 0x7046b0, 0x7046cb, 0x7046e6, 0x704772, 0x7047fe, 0x70488a, 0x704916, 0x7049a2][R.edi >>> 0]; continue; // 704509: jmp dword ptr [edi*4 + 0x70a7ec]
      case 0x704510:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704510: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704513: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704516: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70451c: push 0
        R.push((R.ecx >>> 0)); // 70451e: push ecx
        R.push((R.edx >>> 0)); // 70451f: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704520: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 704526: push eax
        R.push(0x1fbf); // 704527: push 0x1fbf
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70452c: call 0x7002f0
        R.push(0x219e); // 704531: push 0x219e
        R.ecx = ((R.esi >>> 0)) | 0; // 704536: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704538: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70453d: test eax, eax
        if (!R.zf) { pc = 0x704431; continue; } // 70453f: jne 0x704431
        pc = 0x704545; continue;
      case 0x704545:
        R.push(0x21b1); // 704545: push 0x21b1
        R.ecx = ((R.esi >>> 0)) | 0; // 70454a: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70454c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704551: test eax, eax
        if (!R.zf) { pc = 0x70445c; continue; } // 704553: jne 0x70445c
        pc = 0x704559; continue;
      case 0x704559:
        R.push(0x21b2); // 704559: push 0x21b2
        R.ecx = ((R.esi >>> 0)) | 0; // 70455e: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704560: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704565: test eax, eax
        if (R.zf) { pc = 0x70448b; continue; } // 704567: je 0x70448b
        pc = 0x70456d; continue;
      case 0x70456d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70456d: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704570: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704573: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704579: push 0
        R.push((R.ecx >>> 0)); // 70457b: push ecx
        R.push((R.edx >>> 0)); // 70457c: push edx
        R.push((R.eax >>> 0)); // 70457d: push eax
        R.push(0x21b2); // 70457e: push 0x21b2
        pc = 0x704a29; continue; // 704583: jmp 0x704a29
      case 0x704588:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704588: mov al, byte ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70458c: cmp al, 5
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70458e: mov eax, dword ptr [esi + 0x19e]
        if (!R.zf) { pc = 0x7045ab; continue; } // 704594: jne 0x7045ab
        pc = 0x704596; continue;
      case 0x704596:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704596: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704599: mov dl, byte ptr [esi + 0x2e]
        R.push(0x5); // 70459c: push 5
        R.push((R.ecx >>> 0)); // 70459e: push ecx
        R.push((R.edx >>> 0)); // 70459f: push edx
        R.push((R.eax >>> 0)); // 7045a0: push eax
        R.push(0x1fc1); // 7045a1: push 0x1fc1
        pc = 0x7043b0; continue; // 7045a6: jmp 0x7043b0
      case 0x7045ab:
        R.ecx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 7045ab: movsx ecx, byte ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7045b0: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 7045b3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7045b4: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 7045b7: push edx
        R.push((R.ecx >>> 0)); // 7045b8: push ecx
        R.push((R.eax >>> 0)); // 7045b9: push eax
        R.push(0x1fc0); // 7045ba: push 0x1fc0
        pc = 0x7043b0; continue; // 7045bf: jmp 0x7043b0
      case 0x7045c4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7045c4: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7045c7: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7045ca: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7045d0: push 0
        R.push((R.edx >>> 0)); // 7045d2: push edx
        R.push((R.ecx >>> 0)); // 7045d3: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7045d4: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7045da: push eax
        R.push(0x1fc2); // 7045db: push 0x1fc2
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7045e0: call 0x7002f0
        R.push(0x219e); // 7045e5: push 0x219e
        R.ecx = ((R.esi >>> 0)) | 0; // 7045ea: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7045ec: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7045f1: test eax, eax
        if (R.zf) { pc = 0x704610; continue; } // 7045f3: je 0x704610
        pc = 0x7045f5; continue;
      case 0x7045f5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7045f5: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7045f8: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7045fb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704601: push 0
        R.push((R.edx >>> 0)); // 704603: push edx
        R.push((R.ecx >>> 0)); // 704604: push ecx
        R.push((R.eax >>> 0)); // 704605: push eax
        R.push(0x219e); // 704606: push 0x219e
        pc = 0x704a29; continue; // 70460b: jmp 0x704a29
      case 0x704610:
        R.push(0x21b1); // 704610: push 0x21b1
        R.ecx = ((R.esi >>> 0)) | 0; // 704615: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704617: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70461c: test eax, eax
        if (R.zf) { pc = 0x70463b; continue; } // 70461e: je 0x70463b
        pc = 0x704620; continue;
      case 0x704620:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704620: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704623: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704626: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70462c: push 0
        R.push((R.edx >>> 0)); // 70462e: push edx
        R.push((R.ecx >>> 0)); // 70462f: push ecx
        R.push((R.eax >>> 0)); // 704630: push eax
        R.push(0x21b1); // 704631: push 0x21b1
        pc = 0x704a29; continue; // 704636: jmp 0x704a29
      case 0x70463b:
        R.push(0x21b2); // 70463b: push 0x21b2
        R.ecx = ((R.esi >>> 0)) | 0; // 704640: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704642: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704647: test eax, eax
        if (R.zf) { pc = 0x704666; continue; } // 704649: je 0x704666
        pc = 0x70464b; continue;
      case 0x70464b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70464b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70464e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704651: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704657: push 0
        R.push((R.edx >>> 0)); // 704659: push edx
        R.push((R.ecx >>> 0)); // 70465a: push ecx
        R.push((R.eax >>> 0)); // 70465b: push eax
        R.push(0x21b2); // 70465c: push 0x21b2
        pc = 0x704a29; continue; // 704661: jmp 0x704a29
      case 0x704666:
        R.push(0x21b7); // 704666: push 0x21b7
        R.ecx = ((R.esi >>> 0)) | 0; // 70466b: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70466d: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704672: test eax, eax
        if (R.zf) { pc = 0x704a34; continue; } // 704674: je 0x704a34
        pc = 0x70467a; continue;
      case 0x70467a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70467a: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70467d: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704680: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704686: push 0
        R.push((R.edx >>> 0)); // 704688: push edx
        R.push((R.ecx >>> 0)); // 704689: push ecx
        R.push((R.eax >>> 0)); // 70468a: push eax
        R.push(0x21b7); // 70468b: push 0x21b7
        pc = 0x704a29; continue; // 704690: jmp 0x704a29
      case 0x704695:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704695: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704698: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70469b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7046a1: push 0
        R.push((R.edx >>> 0)); // 7046a3: push edx
        R.push((R.ecx >>> 0)); // 7046a4: push ecx
        R.push((R.eax >>> 0)); // 7046a5: push eax
        R.push(0x1fc3); // 7046a6: push 0x1fc3
        pc = 0x704a29; continue; // 7046ab: jmp 0x704a29
      case 0x7046b0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7046b0: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7046b3: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7046b6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7046bc: push 0
        R.push((R.edx >>> 0)); // 7046be: push edx
        R.push((R.ecx >>> 0)); // 7046bf: push ecx
        R.push((R.eax >>> 0)); // 7046c0: push eax
        R.push(0x1fc4); // 7046c1: push 0x1fc4
        pc = 0x704a29; continue; // 7046c6: jmp 0x704a29
      case 0x7046cb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7046cb: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7046ce: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7046d1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7046d7: push 0
        R.push((R.edx >>> 0)); // 7046d9: push edx
        R.push((R.ecx >>> 0)); // 7046da: push ecx
        R.push((R.eax >>> 0)); // 7046db: push eax
        R.push(0x1fc5); // 7046dc: push 0x1fc5
        pc = 0x704a29; continue; // 7046e1: jmp 0x704a29
      case 0x7046e6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8); // 7046e6: cmp cl, 0x33
        if (R.zf) { pc = 0x704757; continue; } // 7046e9: je 0x704757
        pc = 0x7046eb; continue;
      case 0x7046eb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3a, 8); // 7046eb: cmp cl, 0x3a
        if (R.zf) { pc = 0x704757; continue; } // 7046ee: je 0x704757
        pc = 0x7046f0; continue;
      case 0x7046f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7046f0: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7046f4: test al, al
        if (!R.zf) { pc = 0x704757; continue; } // 7046f6: jne 0x704757
        pc = 0x7046f8; continue;
      case 0x7046f8:
        R.push(0x32); // 7046f8: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7046fa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7046ff: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704702: test eax, eax
        if (!R.zf) { pc = 0x704757; continue; } // 704704: jne 0x704757
        pc = 0x704706; continue;
      case 0x704706:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704706: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70470a: test al, al
        if (!R.zf) { pc = 0x704757; continue; } // 70470c: jne 0x704757
        pc = 0x70470e; continue;
      case 0x70470e:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 70470e: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 704714: test ecx, ecx
        if (R.zf) { pc = 0x704757; continue; } // 704716: je 0x704757
        pc = 0x704718; continue;
      case 0x704718:
        R.push((R.ebx >>> 0)); // 704718: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 704719: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70471e: cmp ax, 1
        if (!R.zf) { pc = 0x704757; continue; } // 704722: jne 0x704757
        pc = 0x704724; continue;
      case 0x704724:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704724: mov al, byte ptr [esp + 0x698]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70472b: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70472e: mov cl, byte ptr [ebx + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 704731: cmp al, 0x1a
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704733: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704739: push 0
        R.push((R.edx >>> 0)); // 70473b: push edx
        R.push((R.ecx >>> 0)); // 70473c: push ecx
        R.push((R.eax >>> 0)); // 70473d: push eax
        if (!R.zf) { pc = 0x704747; continue; } // 70473e: jne 0x704747
        pc = 0x704740; continue;
      case 0x704740:
        R.push(0x21d2); // 704740: push 0x21d2
        pc = 0x70474c; continue; // 704745: jmp 0x70474c
      case 0x704747:
        R.push(0x20d6); // 704747: push 0x20d6
        pc = 0x70474c; continue;
      case 0x70474c:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70474c: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704752: call 0x7002f0
        pc = 0x704757; continue;
      case 0x704757:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704757: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70475a: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70475d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704763: push 0
        R.push((R.edx >>> 0)); // 704765: push edx
        R.push((R.ecx >>> 0)); // 704766: push ecx
        R.push((R.eax >>> 0)); // 704767: push eax
        R.push(0x1fc6); // 704768: push 0x1fc6
        pc = 0x704a29; continue; // 70476d: jmp 0x704a29
      case 0x704772:
        R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8); // 704772: cmp cl, 0x33
        if (R.zf) { pc = 0x7047e3; continue; } // 704775: je 0x7047e3
        pc = 0x704777; continue;
      case 0x704777:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3a, 8); // 704777: cmp cl, 0x3a
        if (R.zf) { pc = 0x7047e3; continue; } // 70477a: je 0x7047e3
        pc = 0x70477c; continue;
      case 0x70477c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70477c: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704780: test al, al
        if (!R.zf) { pc = 0x7047e3; continue; } // 704782: jne 0x7047e3
        pc = 0x704784; continue;
      case 0x704784:
        R.push(0x32); // 704784: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 704786: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70478b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70478e: test eax, eax
        if (!R.zf) { pc = 0x7047e3; continue; } // 704790: jne 0x7047e3
        pc = 0x704792; continue;
      case 0x704792:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704792: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704796: test al, al
        if (!R.zf) { pc = 0x7047e3; continue; } // 704798: jne 0x7047e3
        pc = 0x70479a; continue;
      case 0x70479a:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 70479a: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7047a0: test ecx, ecx
        if (R.zf) { pc = 0x7047e3; continue; } // 7047a2: je 0x7047e3
        pc = 0x7047a4; continue;
      case 0x7047a4:
        R.push((R.ebx >>> 0)); // 7047a4: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7047a5: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7047aa: cmp ax, 1
        if (!R.zf) { pc = 0x7047e3; continue; } // 7047ae: jne 0x7047e3
        pc = 0x7047b0; continue;
      case 0x7047b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7047b0: mov al, byte ptr [esp + 0x698]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7047b7: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7047ba: mov cl, byte ptr [ebx + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 7047bd: cmp al, 0x1a
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7047bf: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7047c5: push 0
        R.push((R.edx >>> 0)); // 7047c7: push edx
        R.push((R.ecx >>> 0)); // 7047c8: push ecx
        R.push((R.eax >>> 0)); // 7047c9: push eax
        if (!R.zf) { pc = 0x7047d3; continue; } // 7047ca: jne 0x7047d3
        pc = 0x7047cc; continue;
      case 0x7047cc:
        R.push(0x21d2); // 7047cc: push 0x21d2
        pc = 0x7047d8; continue; // 7047d1: jmp 0x7047d8
      case 0x7047d3:
        R.push(0x20d6); // 7047d3: push 0x20d6
        pc = 0x7047d8; continue;
      case 0x7047d8:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7047d8: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7047de: call 0x7002f0
        pc = 0x7047e3; continue;
      case 0x7047e3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7047e3: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7047e6: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7047e9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7047ef: push 0
        R.push((R.edx >>> 0)); // 7047f1: push edx
        R.push((R.ecx >>> 0)); // 7047f2: push ecx
        R.push((R.eax >>> 0)); // 7047f3: push eax
        R.push(0x1fc7); // 7047f4: push 0x1fc7
        pc = 0x704a29; continue; // 7047f9: jmp 0x704a29
      case 0x7047fe:
        R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8); // 7047fe: cmp cl, 0x33
        if (R.zf) { pc = 0x70486f; continue; } // 704801: je 0x70486f
        pc = 0x704803; continue;
      case 0x704803:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3a, 8); // 704803: cmp cl, 0x3a
        if (R.zf) { pc = 0x70486f; continue; } // 704806: je 0x70486f
        pc = 0x704808; continue;
      case 0x704808:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704808: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70480c: test al, al
        if (!R.zf) { pc = 0x70486f; continue; } // 70480e: jne 0x70486f
        pc = 0x704810; continue;
      case 0x704810:
        R.push(0x32); // 704810: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 704812: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 704817: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70481a: test eax, eax
        if (!R.zf) { pc = 0x70486f; continue; } // 70481c: jne 0x70486f
        pc = 0x70481e; continue;
      case 0x70481e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70481e: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704822: test al, al
        if (!R.zf) { pc = 0x70486f; continue; } // 704824: jne 0x70486f
        pc = 0x704826; continue;
      case 0x704826:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 704826: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70482c: test ecx, ecx
        if (R.zf) { pc = 0x70486f; continue; } // 70482e: je 0x70486f
        pc = 0x704830; continue;
      case 0x704830:
        R.push((R.ebx >>> 0)); // 704830: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 704831: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 704836: cmp ax, 1
        if (!R.zf) { pc = 0x70486f; continue; } // 70483a: jne 0x70486f
        pc = 0x70483c; continue;
      case 0x70483c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70483c: mov al, byte ptr [esp + 0x698]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704843: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704846: mov cl, byte ptr [ebx + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 704849: cmp al, 0x1a
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70484b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704851: push 0
        R.push((R.edx >>> 0)); // 704853: push edx
        R.push((R.ecx >>> 0)); // 704854: push ecx
        R.push((R.eax >>> 0)); // 704855: push eax
        if (!R.zf) { pc = 0x70485f; continue; } // 704856: jne 0x70485f
        pc = 0x704858; continue;
      case 0x704858:
        R.push(0x21d2); // 704858: push 0x21d2
        pc = 0x704864; continue; // 70485d: jmp 0x704864
      case 0x70485f:
        R.push(0x20d6); // 70485f: push 0x20d6
        pc = 0x704864; continue;
      case 0x704864:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704864: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70486a: call 0x7002f0
        pc = 0x70486f; continue;
      case 0x70486f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70486f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704872: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704875: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70487b: push 0
        R.push((R.edx >>> 0)); // 70487d: push edx
        R.push((R.ecx >>> 0)); // 70487e: push ecx
        R.push((R.eax >>> 0)); // 70487f: push eax
        R.push(0x1fc8); // 704880: push 0x1fc8
        pc = 0x704a29; continue; // 704885: jmp 0x704a29
      case 0x70488a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8); // 70488a: cmp cl, 0x33
        if (R.zf) { pc = 0x7048fb; continue; } // 70488d: je 0x7048fb
        pc = 0x70488f; continue;
      case 0x70488f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3a, 8); // 70488f: cmp cl, 0x3a
        if (R.zf) { pc = 0x7048fb; continue; } // 704892: je 0x7048fb
        pc = 0x704894; continue;
      case 0x704894:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704894: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704898: test al, al
        if (!R.zf) { pc = 0x7048fb; continue; } // 70489a: jne 0x7048fb
        pc = 0x70489c; continue;
      case 0x70489c:
        R.push(0x32); // 70489c: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70489e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7048a3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7048a6: test eax, eax
        if (!R.zf) { pc = 0x7048fb; continue; } // 7048a8: jne 0x7048fb
        pc = 0x7048aa; continue;
      case 0x7048aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7048aa: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7048ae: test al, al
        if (!R.zf) { pc = 0x7048fb; continue; } // 7048b0: jne 0x7048fb
        pc = 0x7048b2; continue;
      case 0x7048b2:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 7048b2: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7048b8: test ecx, ecx
        if (R.zf) { pc = 0x7048fb; continue; } // 7048ba: je 0x7048fb
        pc = 0x7048bc; continue;
      case 0x7048bc:
        R.push((R.ebx >>> 0)); // 7048bc: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7048bd: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7048c2: cmp ax, 1
        if (!R.zf) { pc = 0x7048fb; continue; } // 7048c6: jne 0x7048fb
        pc = 0x7048c8; continue;
      case 0x7048c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7048c8: mov al, byte ptr [esp + 0x698]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7048cf: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7048d2: mov cl, byte ptr [ebx + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 7048d5: cmp al, 0x1a
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7048d7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7048dd: push 0
        R.push((R.edx >>> 0)); // 7048df: push edx
        R.push((R.ecx >>> 0)); // 7048e0: push ecx
        R.push((R.eax >>> 0)); // 7048e1: push eax
        if (!R.zf) { pc = 0x7048eb; continue; } // 7048e2: jne 0x7048eb
        pc = 0x7048e4; continue;
      case 0x7048e4:
        R.push(0x21d2); // 7048e4: push 0x21d2
        pc = 0x7048f0; continue; // 7048e9: jmp 0x7048f0
      case 0x7048eb:
        R.push(0x20d6); // 7048eb: push 0x20d6
        pc = 0x7048f0; continue;
      case 0x7048f0:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7048f0: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7048f6: call 0x7002f0
        pc = 0x7048fb; continue;
      case 0x7048fb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7048fb: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7048fe: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704901: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704907: push 0
        R.push((R.edx >>> 0)); // 704909: push edx
        R.push((R.ecx >>> 0)); // 70490a: push ecx
        R.push((R.eax >>> 0)); // 70490b: push eax
        R.push(0x1fc9); // 70490c: push 0x1fc9
        pc = 0x704a29; continue; // 704911: jmp 0x704a29
      case 0x704916:
        R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8); // 704916: cmp cl, 0x33
        if (R.zf) { pc = 0x704987; continue; } // 704919: je 0x704987
        pc = 0x70491b; continue;
      case 0x70491b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3a, 8); // 70491b: cmp cl, 0x3a
        if (R.zf) { pc = 0x704987; continue; } // 70491e: je 0x704987
        pc = 0x704920; continue;
      case 0x704920:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704920: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704924: test al, al
        if (!R.zf) { pc = 0x704987; continue; } // 704926: jne 0x704987
        pc = 0x704928; continue;
      case 0x704928:
        R.push(0x32); // 704928: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70492a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70492f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704932: test eax, eax
        if (!R.zf) { pc = 0x704987; continue; } // 704934: jne 0x704987
        pc = 0x704936; continue;
      case 0x704936:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704936: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70493a: test al, al
        if (!R.zf) { pc = 0x704987; continue; } // 70493c: jne 0x704987
        pc = 0x70493e; continue;
      case 0x70493e:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 70493e: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 704944: test ecx, ecx
        if (R.zf) { pc = 0x704987; continue; } // 704946: je 0x704987
        pc = 0x704948; continue;
      case 0x704948:
        R.push((R.ebx >>> 0)); // 704948: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 704949: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70494e: cmp ax, 1
        if (!R.zf) { pc = 0x704987; continue; } // 704952: jne 0x704987
        pc = 0x704954; continue;
      case 0x704954:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704954: mov al, byte ptr [esp + 0x698]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70495b: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70495e: mov cl, byte ptr [ebx + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 704961: cmp al, 0x1a
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704963: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704969: push 0
        R.push((R.edx >>> 0)); // 70496b: push edx
        R.push((R.ecx >>> 0)); // 70496c: push ecx
        R.push((R.eax >>> 0)); // 70496d: push eax
        if (!R.zf) { pc = 0x704977; continue; } // 70496e: jne 0x704977
        pc = 0x704970; continue;
      case 0x704970:
        R.push(0x21d2); // 704970: push 0x21d2
        pc = 0x70497c; continue; // 704975: jmp 0x70497c
      case 0x704977:
        R.push(0x20d6); // 704977: push 0x20d6
        pc = 0x70497c; continue;
      case 0x70497c:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70497c: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704982: call 0x7002f0
        pc = 0x704987; continue;
      case 0x704987:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704987: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70498a: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70498d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704993: push 0
        R.push((R.edx >>> 0)); // 704995: push edx
        R.push((R.ecx >>> 0)); // 704996: push ecx
        R.push((R.eax >>> 0)); // 704997: push eax
        R.push(0x1fca); // 704998: push 0x1fca
        pc = 0x704a29; continue; // 70499d: jmp 0x704a29
      case 0x7049a2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8); // 7049a2: cmp cl, 0x33
        if (R.zf) { pc = 0x704a13; continue; } // 7049a5: je 0x704a13
        pc = 0x7049a7; continue;
      case 0x7049a7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3a, 8); // 7049a7: cmp cl, 0x3a
        if (R.zf) { pc = 0x704a13; continue; } // 7049aa: je 0x704a13
        pc = 0x7049ac; continue;
      case 0x7049ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7049ac: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7049b0: test al, al
        if (!R.zf) { pc = 0x704a13; continue; } // 7049b2: jne 0x704a13
        pc = 0x7049b4; continue;
      case 0x7049b4:
        R.push(0x32); // 7049b4: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7049b6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7049bb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7049be: test eax, eax
        if (!R.zf) { pc = 0x704a13; continue; } // 7049c0: jne 0x704a13
        pc = 0x7049c2; continue;
      case 0x7049c2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7049c2: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7049c6: test al, al
        if (!R.zf) { pc = 0x704a13; continue; } // 7049c8: jne 0x704a13
        pc = 0x7049ca; continue;
      case 0x7049ca:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 7049ca: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7049d0: test ecx, ecx
        if (R.zf) { pc = 0x704a13; continue; } // 7049d2: je 0x704a13
        pc = 0x7049d4; continue;
      case 0x7049d4:
        R.push((R.ebx >>> 0)); // 7049d4: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7049d5: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7049da: cmp ax, 1
        if (!R.zf) { pc = 0x704a13; continue; } // 7049de: jne 0x704a13
        pc = 0x7049e0; continue;
      case 0x7049e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7049e0: mov al, byte ptr [esp + 0x698]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7049e7: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7049ea: mov cl, byte ptr [ebx + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 7049ed: cmp al, 0x1a
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7049ef: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7049f5: push 0
        R.push((R.edx >>> 0)); // 7049f7: push edx
        R.push((R.ecx >>> 0)); // 7049f8: push ecx
        R.push((R.eax >>> 0)); // 7049f9: push eax
        if (!R.zf) { pc = 0x704a03; continue; } // 7049fa: jne 0x704a03
        pc = 0x7049fc; continue;
      case 0x7049fc:
        R.push(0x21d2); // 7049fc: push 0x21d2
        pc = 0x704a08; continue; // 704a01: jmp 0x704a08
      case 0x704a03:
        R.push(0x20d6); // 704a03: push 0x20d6
        pc = 0x704a08; continue;
      case 0x704a08:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704a08: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704a0e: call 0x7002f0
        pc = 0x704a13; continue;
      case 0x704a13:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704a13: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704a16: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704a19: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704a1f: push 0
        R.push((R.edx >>> 0)); // 704a21: push edx
        R.push((R.ecx >>> 0)); // 704a22: push ecx
        R.push((R.eax >>> 0)); // 704a23: push eax
        R.push(0x1fcb); // 704a24: push 0x1fcb
        pc = 0x704a29; continue;
      case 0x704a29:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704a29: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704a2f: call 0x7002f0
        pc = 0x704a34; continue;
      case 0x704a34:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704a34: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 704a3b: cmp al, 1
        if (R.zf) { pc = 0x704b0f; continue; } // 704a3d: je 0x704b0f
        pc = 0x704a43; continue;
      case 0x704a43:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 704a43: cmp al, 2
        if (R.zf) { pc = 0x704b0f; continue; } // 704a45: je 0x704b0f
        pc = 0x704a4b; continue;
      case 0x704a4b:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 704a4b: cmp al, 5
        if (R.zf) { pc = 0x704a57; continue; } // 704a4d: je 0x704a57
        pc = 0x704a4f; continue;
      case 0x704a4f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 704a4f: cmp al, 6
        if (!R.zf) { pc = 0x704b02; continue; } // 704a51: jne 0x704b02
        pc = 0x704a57; continue;
      case 0x704a57:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704a57: mov edx, dword ptr [esi + 0x19e]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 704a5d: xor edi, edi
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 704a5f: mov ecx, dword ptr [esp + 0x60]
        R.push((R.edi >>> 0)); // 704a63: push edi
        R.m.w32(((R.edx + 0x4786) | 0) >>> 0, (R.edi >>> 0)); // 704a64: mov dword ptr [edx + 0x4786], edi
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704a6a: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.edi >>> 0)); // 704a70: mov dword ptr [eax + 0x4782], edi
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704a76: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.eax + 0x4786) | 0) >>> 0)) | 0; // 704a7c: mov edx, dword ptr [eax + 0x4786]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 704a82: add edx, ecx
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, (R.edx >>> 0)); // 704a84: mov dword ptr [eax + 0x4786], edx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704a8a: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 704a90: mov edx, dword ptr [esp + 0x60]
        R.ebp = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 704a94: mov ebp, dword ptr [eax + 0x4782]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 704a9a: add ebp, edx
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ebp >>> 0)); // 704a9c: mov dword ptr [eax + 0x4782], ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704aa2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704aa5: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704aa8: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 704aae: push ecx
        R.push((R.edx >>> 0)); // 704aaf: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704ab0: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 704ab6: push eax
        R.push(0x20f7); // 704ab7: push 0x20f7
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704abc: call 0x7002f0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 704ac1: mov ax, word ptr [esp + 0x58]
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 704ac6: mov word ptr [esi + 0x39], ax
        pc = 0x704aca; continue;
      case 0x704aca:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 704aca: mov ecx, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 704ace: mov edx, dword ptr [esp + 0x50]
        R.push((R.ecx >>> 0)); // 704ad2: push ecx
        R.push((R.edx >>> 0)); // 704ad3: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 704ad4: mov ecx, esi
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 704ad6: call 0x6f46b0
        R.ecx = ((R.esi >>> 0)) | 0; // 704adb: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 704add: call 0x6f0630
        R.push((R.edi >>> 0)); // 704ae2: push edi
        R.push((R.edi >>> 0)); // 704ae3: push edi
        pc = 0x704ae4; continue;
      case 0x704ae4:
        R.eax = (R.m.u32(((R.esp + 0x6a8) | 0) >>> 0)) | 0; // 704ae4: mov eax, dword ptr [esp + 0x6a8]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 704aeb: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x6a0) | 0) >>> 0)) | 0; // 704aef: mov edx, dword ptr [esp + 0x6a0]
        R.push(0x1); // 704af6: push 1
        R.push((R.eax >>> 0)); // 704af8: push eax
        R.push((R.ecx >>> 0)); // 704af9: push ecx
        R.push((R.edx >>> 0)); // 704afa: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 704afb: mov ecx, esi
        R.call(0x702050, { n: 6, thisEcx: true, calleeClean: true }); // 704afd: call 0x702050
        pc = 0x704b02; continue;
      case 0x704b02:
        R.edi = (R.pop()) | 0; // 704b02: pop edi
        R.esi = (R.pop()) | 0; // 704b03: pop esi
        R.ebp = (R.pop()) | 0; // 704b04: pop ebp
        R.ebx = (R.pop()) | 0; // 704b05: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 704b06: add esp, 0x684
        return R.ret(6); // 704b0c: ret 0x18
      case 0x704b0f:
        R.sub((R.edi >>> 0), 0xb, 32); // 704b0f: cmp edi, 0xb
        if (!R.cBE) { pc = 0x705d52; continue; } // 704b12: ja 0x705d52
        pc = 0x704b18; continue;
      case 0x704b18:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 704b18: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((ROT(RO_70a828_1u, 0x70a828, 1, ((R.edi + 0x70a828) | 0))) & 0xff) << 0)) | 0; // 704b1a: mov al, byte ptr [edi + 0x70a828]
        pc = [0x704c5d, 0x704b27, 0x705d52][R.eax >>> 0]; continue; // 704b20: jmp dword ptr [eax*4 + 0x70a81c]
      case 0x704b27:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704b27: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704b2b: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704b2d: mov al, byte ptr [esp + 0x11]
        if (R.zf) { pc = 0x704b4f; continue; } // 704b31: je 0x704b4f
        pc = 0x704b33; continue;
      case 0x704b33:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704b33: test al, al
        if (!R.zf) { pc = 0x704b85; continue; } // 704b35: jne 0x704b85
        pc = 0x704b37; continue;
      case 0x704b37:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704b37: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704b3a: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704b3d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704b43: push 0
        R.push((R.ecx >>> 0)); // 704b45: push ecx
        R.push((R.edx >>> 0)); // 704b46: push edx
        R.push((R.eax >>> 0)); // 704b47: push eax
        R.push(0x2020); // 704b48: push 0x2020
        pc = 0x704b7a; continue; // 704b4d: jmp 0x704b7a
      case 0x704b4f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704b4f: test al, al
        if (!R.zf) { pc = 0x704b85; continue; } // 704b51: jne 0x704b85
        pc = 0x704b53; continue;
      case 0x704b53:
        R.sub(R.m.u8(((R.esp + 0x1b) | 0) >>> 0), 0x19, 8); // 704b53: cmp byte ptr [esp + 0x1b], 0x19
        if (R.cL) { pc = 0x704b85; continue; } // 704b58: jl 0x704b85
        pc = 0x704b5a; continue;
      case 0x704b5a:
        R.sub(R.m.u16(((R.esi + 0x39) | 0) >>> 0), 0x32, 16); // 704b5a: cmp word ptr [esi + 0x39], 0x32
        if (!R.cL) { pc = 0x704b85; continue; } // 704b5f: jge 0x704b85
        pc = 0x704b61; continue;
      case 0x704b61:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 704b61: mov ecx, dword ptr [esp + 0x64]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704b65: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704b68: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 704b6e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704b6f: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 704b72: push edx
        R.push((R.ecx >>> 0)); // 704b73: push ecx
        R.push((R.eax >>> 0)); // 704b74: push eax
        R.push(0x1f9e); // 704b75: push 0x1f9e
        pc = 0x704b7a; continue;
      case 0x704b7a:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704b7a: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704b80: call 0x7002f0
        pc = 0x704b85; continue;
      case 0x704b85:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704b85: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704b89: test al, al
        if (R.zf) { pc = 0x704bcc; continue; } // 704b8b: je 0x704bcc
        pc = 0x704b8d; continue;
      case 0x704b8d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704b8d: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704b91: test al, al
        if (!R.zf) { pc = 0x704bcc; continue; } // 704b93: jne 0x704bcc
        pc = 0x704b95; continue;
      case 0x704b95:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 704b95: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 704b9b: test ecx, ecx
        if (R.zf) { pc = 0x704bcc; continue; } // 704b9d: je 0x704bcc
        pc = 0x704b9f; continue;
      case 0x704b9f:
        R.push((R.ebx >>> 0)); // 704b9f: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 704ba0: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 704ba5: cmp ax, 1
        if (!R.zf) { pc = 0x704bcc; continue; } // 704ba9: jne 0x704bcc
        pc = 0x704bab; continue;
      case 0x704bab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704bab: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704bae: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704bb1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704bb7: push 0
        R.push((R.edx >>> 0)); // 704bb9: push edx
        R.push((R.ecx >>> 0)); // 704bba: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704bbb: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 704bc1: push eax
        R.push(0x20d5); // 704bc2: push 0x20d5
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704bc7: call 0x7002f0
        pc = 0x704bcc; continue;
      case 0x704bcc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704bcc: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 704bd0: cmp al, 0xc
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704bd2: mov al, byte ptr [esp + 0x11]
        if (!R.zf) { pc = 0x704be1; continue; } // 704bd6: jne 0x704be1
        pc = 0x704bd8; continue;
      case 0x704bd8:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704bd8: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704bda: mov al, byte ptr [esi + 0x27]
        if (R.zf) { pc = 0x704bed; continue; } // 704bdd: je 0x704bed
        pc = 0x704bdf; continue;
      case 0x704bdf:
        pc = 0x704be8; continue; // 704bdf: jmp 0x704be8
      case 0x704be1:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704be1: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704be3: mov al, byte ptr [esi + 0x27]
        if (R.zf) { pc = 0x704bed; continue; } // 704be6: je 0x704bed
        pc = 0x704be8; continue;
      case 0x704be8:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704be8: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 704bea: sete al
        pc = 0x704bed; continue;
      case 0x704bed:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704bed: mov dl, byte ptr [esp + 0x698]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704bf4: mov ecx, dword ptr [esi + 0x19e]
        R.sub(((R.edx >>> 0) & 0xff), 0x33, 8); // 704bfa: cmp dl, 0x33
        R.push(0x0); // 704bfd: push 0
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 704bff: setne dl
        R.push((R.edx >>> 0)); // 704c02: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704c03: mov dl, byte ptr [ecx + 0x8ea7]
        R.push(0x1); // 704c09: push 1
        R.push((R.eax >>> 0)); // 704c0b: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704c0c: mov al, byte ptr [ecx + 0x8ea8]
        R.push(0x2); // 704c12: push 2
        R.push((R.eax >>> 0)); // 704c14: push eax
        R.push((R.edx >>> 0)); // 704c15: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 704c16: call 0x6cd770
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 704c1b: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 704c21: test ecx, ecx
        if (R.zf) { pc = 0x704c43; continue; } // 704c23: je 0x704c43
        pc = 0x704c25; continue;
      case 0x704c25:
        R.push((R.ebx >>> 0)); // 704c25: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 704c26: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 704c2b: cmp ax, 1
        if (!R.zf) { pc = 0x704c43; continue; } // 704c2f: jne 0x704c43
        pc = 0x704c31; continue;
      case 0x704c31:
        R.push(0x3); // 704c31: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 704c33: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704c38: mov cl, byte ptr [ebx + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 704c3b: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 704c3e: add cl, al
        R.m.w8(((R.ebx + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 704c40: mov byte ptr [ebx + 0x2b], cl
        pc = 0x704c43; continue;
      case 0x704c43:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704c43: mov eax, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 704c49: pop edi
        R.esi = (R.pop()) | 0; // 704c4a: pop esi
        R.ebp = (R.pop()) | 0; // 704c4b: pop ebp
        R.m.w8(((R.eax + 0x1cd) | 0) >>> 0, 0x1); // 704c4c: mov byte ptr [eax + 0x1cd], 1
        R.ebx = (R.pop()) | 0; // 704c53: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 704c54: add esp, 0x684
        return R.ret(6); // 704c5a: ret 0x18
      case 0x704c5d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704c5d: mov dl, byte ptr [esp + 0x698]
        R.sub(((R.edx >>> 0) & 0xff), 0x33, 8); // 704c64: cmp dl, 0x33
        if (R.zf) { pc = 0x705cb3; continue; } // 704c67: je 0x705cb3
        pc = 0x704c6d; continue;
      case 0x704c6d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704c6d: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704c71: test al, al
        if (R.zf) { pc = 0x704d17; continue; } // 704c73: je 0x704d17
        pc = 0x704c79; continue;
      case 0x704c79:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704c79: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704c7d: test al, al
        if (!R.zf) { pc = 0x704d17; continue; } // 704c7f: jne 0x704d17
        pc = 0x704c85; continue;
      case 0x704c85:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704c85: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 704c8b: push esi
        R.call(0x6d5a70, { n: 1, thisEcx: true, calleeClean: true }); // 704c8c: call 0x6d5a70
        R.edi = ((R.eax >>> 0)) | 0; // 704c91: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 704c93: test edi, edi
        if (R.zf) { pc = 0x704cf1; continue; } // 704c95: je 0x704cf1
        pc = 0x704c97; continue;
      case 0x704c97:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 704c97: mov ecx, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.ecx + 0x3f) | 0) >>> 0), 0xa, 8); // 704c9a: cmp byte ptr [ecx + 0x3f], 0xa
        if (!R.cL) { pc = 0x704cf1; continue; } // 704c9e: jge 0x704cf1
        pc = 0x704ca0; continue;
      case 0x704ca0:
        R.push(0x6); // 704ca0: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 704ca2: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 704ca7: mov edx, dword ptr [esi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 704caa: add al, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 704cac: add esp, 4
        R.sub(R.m.u8(((R.edx + 0x5b) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 704caf: cmp byte ptr [edx + 0x5b], al
        if (!R.cL) { pc = 0x704cf1; continue; } // 704cb2: jge 0x704cf1
        pc = 0x704cb4; continue;
      case 0x704cb4:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 704cb4: mov eax, dword ptr [edi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704cb7: mov al, byte ptr [eax + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 704cba: cmp al, 0xa
        if (!R.cL) { pc = 0x704cf1; continue; } // 704cbc: jge 0x704cf1
        pc = 0x704cbe; continue;
      case 0x704cbe:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 704cbe: movsx ecx, al
        R.push((R.ecx >>> 0)); // 704cc1: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 704cc2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 704cc7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704cca: test eax, eax
        if (!R.zf) { pc = 0x704cf1; continue; } // 704ccc: jne 0x704cf1
        pc = 0x704cce; continue;
      case 0x704cce:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704cce: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704cd1: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704cd4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704cda: push 0
        R.push((R.edx >>> 0)); // 704cdc: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704cdd: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 704ce0: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704ce1: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 704ce4: push edx
        R.push((R.ecx >>> 0)); // 704ce5: push ecx
        R.push((R.eax >>> 0)); // 704ce6: push eax
        R.push(0x21dd); // 704ce7: push 0x21dd
        pc = 0x705ca8; continue; // 704cec: jmp 0x705ca8
      case 0x704cf1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704cf1: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704cf4: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704cf7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704cfd: push 0
        R.push((R.edx >>> 0)); // 704cff: push edx
        R.push((R.ecx >>> 0)); // 704d00: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704d01: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 704d07: push eax
        R.push(0x201e); // 704d08: push 0x201e
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 704d0d: call 0x7002f0
        pc = 0x705cb3; continue; // 704d12: jmp 0x705cb3
      case 0x704d17:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704d17: mov ecx, dword ptr [esi + 0x19e]
        R.fpush(R.m.s32(((R.ecx + 0x4782) | 0) >>> 0)); // 704d1d: fild dword ptr [ecx + 0x4782]
        R.fcom(R.st[0], 1680.0); R.fpop(); // 704d23: fcomp qword ptr [0x96d810]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 704d29: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 704d2b: test ah, 0x41
        if (!R.zf) { pc = 0x70540e; continue; } // 704d2e: jne 0x70540e
        pc = 0x704d34; continue;
      case 0x704d34:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 704d34: mov eax, dword ptr [esp + 0x40]
        R.sub(((R.eax >>> 0) & 0xffff), 0xff79, 16); // 704d38: cmp ax, 0xff79
        if (!R.cL) { pc = 0x7053b7; continue; } // 704d3c: jge 0x7053b7
        pc = 0x704d42; continue;
      case 0x704d42:
        R.sub(((R.edx >>> 0) & 0xff), 0x3a, 8); // 704d42: cmp dl, 0x3a
        if (R.zf) { pc = 0x7053bc; continue; } // 704d45: je 0x7053bc
        pc = 0x704d4b; continue;
      case 0x704d4b:
        R.edi = (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) << 24 >> 24)) | 0; // 704d4b: movsx edi, byte ptr [esp + 0x6a8]
        R.edx = ((R.edi >>> 0)) | 0; // 704d53: mov edx, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 704d55: imul edx, edi
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 704d58: add edx, 4
        R.push((R.edx >>> 0)); // 704d5b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 704d5c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 704d61: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704d64: test eax, eax
        if (R.zf) { pc = 0x7053e8; continue; } // 704d66: je 0x7053e8
        pc = 0x704d6c; continue;
      case 0x704d6c:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 704d6c: dec edi
        if (R.zf) { pc = 0x705156; continue; } // 704d6d: je 0x705156
        pc = 0x704d73; continue;
      case 0x704d73:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 704d73: dec edi
        if (R.zf) { pc = 0x704d97; continue; } // 704d74: je 0x704d97
        pc = 0x704d76; continue;
      case 0x704d76:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704d76: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704d79: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704d7c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704d82: push 0
        R.push((R.ecx >>> 0)); // 704d84: push ecx
        R.push((R.edx >>> 0)); // 704d85: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704d86: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 704d8c: push eax
        R.push(0x2132); // 704d8d: push 0x2132
        pc = 0x7053e3; continue; // 704d92: jmp 0x7053e3
      case 0x704d97:
        R.push(0x2); // 704d97: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 704d99: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 704d9e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704da1: test eax, eax
        if (R.zf) { pc = 0x705135; continue; } // 704da3: je 0x705135
        pc = 0x704da9; continue;
      case 0x704da9:
        R.edi = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 704da9: mov edi, dword ptr [esp + 0x6ac]
        R.ecx = ((R.edi >>> 0)) | 0; // 704db0: mov ecx, edi
        R.eax = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 704db2: mov eax, dword ptr [edi + 2]
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 704db5: mov dword ptr [edi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 704db8: call 0x68d1b0
        R.ecx = ((R.edi >>> 0)) | 0; // 704dbd: mov ecx, edi
        R.ebp = ((R.eax >>> 0)) | 0; // 704dbf: mov ebp, eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 704dc1: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 704dc6: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704dc8: mov al, byte ptr [esp + 0x25]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704dcc: test al, al
        if (R.zf) { pc = 0x704eb4; continue; } // 704dce: je 0x704eb4
        pc = 0x704dd4; continue;
      case 0x704dd4:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704dd4: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 704dda: push esi
        R.call(0x6d5a10, { n: 1, thisEcx: true, calleeClean: true }); // 704ddb: call 0x6d5a10
        R.ebx = ((R.eax >>> 0)) | 0; // 704de0: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 704de2: test ebx, ebx
        if (R.zf) { pc = 0x704edf; continue; } // 704de4: je 0x704edf
        pc = 0x704dea; continue;
      case 0x704dea:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 704dea: test edi, edi
        if (R.zf) { pc = 0x704edf; continue; } // 704dec: je 0x704edf
        pc = 0x704df2; continue;
      case 0x704df2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704df2: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 704df9: cmp al, 0x33
        if (R.zf) { pc = 0x704edf; continue; } // 704dfb: je 0x704edf
        pc = 0x704e01; continue;
      case 0x704e01:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 704e01: cmp al, 0x35
        if (R.zf) { pc = 0x704edf; continue; } // 704e03: je 0x704edf
        pc = 0x704e09; continue;
      case 0x704e09:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 704e09: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x704edf; continue; } // 704e11: jne 0x704edf
        pc = 0x704e17; continue;
      case 0x704e17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704e17: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704e1a: test al, al
        if (!R.zf) { pc = 0x704edf; continue; } // 704e1c: jne 0x704edf
        pc = 0x704e22; continue;
      case 0x704e22:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704e22: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704e25: test al, al
        if (!R.zf) { pc = 0x704edf; continue; } // 704e27: jne 0x704edf
        pc = 0x704e2d; continue;
      case 0x704e2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704e2d: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704e30: test al, al
        if (!R.zf) { pc = 0x704edf; continue; } // 704e32: jne 0x704edf
        pc = 0x704e38; continue;
      case 0x704e38:
        R.sub(R.m.u8(((R.esi + 0xa) | 0) >>> 0), 0x5, 8); // 704e38: cmp byte ptr [esi + 0xa], 5
        if (!R.cf) { pc = 0x704edf; continue; } // 704e3c: jae 0x704edf
        pc = 0x704e42; continue;
      case 0x704e42:
        R.sub(R.m.u8(((R.esi + 0xb) | 0) >>> 0), 0x2, 8); // 704e42: cmp byte ptr [esi + 0xb], 2
        if (!R.cf) { pc = 0x704edf; continue; } // 704e46: jae 0x704edf
        pc = 0x704e4c; continue;
      case 0x704e4c:
        R.push(0x14); // 704e4c: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 704e4e: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704e53: mov cl, byte ptr [esp + 0x1a]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x41, 8)) & 0xff) << 0)) | 0; // 704e57: add al, 0x41
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 704e59: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 704e5c: cmp cl, al
        if (R.cLE) { pc = 0x704edf; continue; } // 704e5e: jle 0x704edf
        pc = 0x704e60; continue;
      case 0x704e60:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1c52, 16); // 704e60: cmp word ptr [esi + 0x35], 0x1c52
        if (!R.cL) { pc = 0x704edf; continue; } // 704e66: jge 0x704edf
        pc = 0x704e68; continue;
      case 0x704e68:
        R.sub(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), 0x1a5e, 16); // 704e68: cmp word ptr [ebx + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x704edf; continue; } // 704e6e: jle 0x704edf
        pc = 0x704e70; continue;
      case 0x704e70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704e70: mov al, byte ptr [esi + 0x100]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 704e76: cmp al, 1
        if (R.cL) { pc = 0x704e8a; continue; } // 704e78: jl 0x704e8a
        pc = 0x704e7a; continue;
      case 0x704e7a:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 704e7a: movsx ecx, al
        R.push((R.ecx >>> 0)); // 704e7d: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 704e7e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 704e83: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704e86: test eax, eax
        if (!R.zf) { pc = 0x704edf; continue; } // 704e88: jne 0x704edf
        pc = 0x704e8a; continue;
      case 0x704e8a:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 704e8a: cmp edi, ebx
        if (!R.zf) { pc = 0x704edf; continue; } // 704e8c: jne 0x704edf
        pc = 0x704e8e; continue;
      case 0x704e8e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704e8e: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704e91: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704e94: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704e9a: push 0
        R.push((R.edx >>> 0)); // 704e9c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704e9d: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 704ea0: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704ea1: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 704ea4: push edx
        R.push((R.ecx >>> 0)); // 704ea5: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704ea6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 704eac: push eax
        R.push(0x21c6); // 704ead: push 0x21c6
        pc = 0x704eda; continue; // 704eb2: jmp 0x704eda
      case 0x704eb4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704eb4: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704eb7: mov dl, byte ptr [edi + 0x2e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 704eba: test al, al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704ebc: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 704ec2: push 0
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 704ec4: sete al
        R.push((R.eax >>> 0)); // 704ec7: push eax
        R.push((R.edx >>> 0)); // 704ec8: push edx
        R.push((R.eax >>> 0)); // 704ec9: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704eca: mov al, byte ptr [ebp + 0x2e]
        R.push((R.eax >>> 0)); // 704ecd: push eax
        R.push((R.ecx >>> 0)); // 704ece: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 704ecf: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2155); // 704ed5: push 0x2155
        pc = 0x704eda; continue;
      case 0x704eda:
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 704eda: call 0x6d6f70
        pc = 0x704edf; continue;
      case 0x704edf:
        R.push(0x219f); // 704edf: push 0x219f
        R.ecx = ((R.ebp >>> 0)) | 0; // 704ee4: mov ecx, ebp
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704ee6: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704eeb: test eax, eax
        if (R.zf) { pc = 0x704f15; continue; } // 704eed: je 0x704f15
        pc = 0x704eef; continue;
      case 0x704eef:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704eef: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704ef2: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704ef5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704efb: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 704efd: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 704eff: sete cl
        R.push((R.ecx >>> 0)); // 704f02: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704f03: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 704f09: push edx
        R.push((R.eax >>> 0)); // 704f0a: push eax
        R.push(0x219f); // 704f0b: push 0x219f
        pc = 0x7053e3; continue; // 704f10: jmp 0x7053e3
      case 0x704f15:
        R.push(0x21a0); // 704f15: push 0x21a0
        R.ecx = ((R.ebp >>> 0)) | 0; // 704f1a: mov ecx, ebp
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704f1c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704f21: test eax, eax
        if (R.zf) { pc = 0x704f4b; continue; } // 704f23: je 0x704f4b
        pc = 0x704f25; continue;
      case 0x704f25:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704f25: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704f28: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704f2b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704f31: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 704f33: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 704f35: sete cl
        R.push((R.ecx >>> 0)); // 704f38: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704f39: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 704f3f: push edx
        R.push((R.eax >>> 0)); // 704f40: push eax
        R.push(0x21a0); // 704f41: push 0x21a0
        pc = 0x7053e3; continue; // 704f46: jmp 0x7053e3
      case 0x704f4b:
        R.push(0x21b0); // 704f4b: push 0x21b0
        R.ecx = ((R.ebp >>> 0)) | 0; // 704f50: mov ecx, ebp
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704f52: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704f57: test eax, eax
        if (R.zf) { pc = 0x704f81; continue; } // 704f59: je 0x704f81
        pc = 0x704f5b; continue;
      case 0x704f5b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704f5b: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704f5e: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704f61: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704f67: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 704f69: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 704f6b: sete cl
        R.push((R.ecx >>> 0)); // 704f6e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704f6f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 704f75: push edx
        R.push((R.eax >>> 0)); // 704f76: push eax
        R.push(0x21b0); // 704f77: push 0x21b0
        pc = 0x7053e3; continue; // 704f7c: jmp 0x7053e3
      case 0x704f81:
        R.push(0x21b3); // 704f81: push 0x21b3
        R.ecx = ((R.ebp >>> 0)) | 0; // 704f86: mov ecx, ebp
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704f88: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704f8d: test eax, eax
        if (R.zf) { pc = 0x704fb7; continue; } // 704f8f: je 0x704fb7
        pc = 0x704f91; continue;
      case 0x704f91:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704f91: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704f94: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704f97: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704f9d: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 704f9f: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 704fa1: sete cl
        R.push((R.ecx >>> 0)); // 704fa4: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704fa5: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 704fab: push edx
        R.push((R.eax >>> 0)); // 704fac: push eax
        R.push(0x21b3); // 704fad: push 0x21b3
        pc = 0x7053e3; continue; // 704fb2: jmp 0x7053e3
      case 0x704fb7:
        R.push(0x21b4); // 704fb7: push 0x21b4
        R.ecx = ((R.ebp >>> 0)) | 0; // 704fbc: mov ecx, ebp
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704fbe: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704fc3: test eax, eax
        if (R.zf) { pc = 0x704fed; continue; } // 704fc5: je 0x704fed
        pc = 0x704fc7; continue;
      case 0x704fc7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704fc7: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704fca: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 704fcd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 704fd3: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 704fd5: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 704fd7: sete cl
        R.push((R.ecx >>> 0)); // 704fda: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 704fdb: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 704fe1: push edx
        R.push((R.eax >>> 0)); // 704fe2: push eax
        R.push(0x21b4); // 704fe3: push 0x21b4
        pc = 0x7053e3; continue; // 704fe8: jmp 0x7053e3
      case 0x704fed:
        R.push(0x21b5); // 704fed: push 0x21b5
        R.ecx = ((R.ebp >>> 0)) | 0; // 704ff2: mov ecx, ebp
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 704ff4: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 704ff9: test eax, eax
        if (R.zf) { pc = 0x705023; continue; } // 704ffb: je 0x705023
        pc = 0x704ffd; continue;
      case 0x704ffd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 704ffd: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705000: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705003: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705009: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70500b: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70500d: sete cl
        R.push((R.ecx >>> 0)); // 705010: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705011: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705017: push edx
        R.push((R.eax >>> 0)); // 705018: push eax
        R.push(0x21b5); // 705019: push 0x21b5
        pc = 0x7053e3; continue; // 70501e: jmp 0x7053e3
      case 0x705023:
        R.push(0x219f); // 705023: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 705028: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70502a: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70502f: test eax, eax
        if (R.zf) { pc = 0x705059; continue; } // 705031: je 0x705059
        pc = 0x705033; continue;
      case 0x705033:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705033: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705036: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705039: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70503f: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705041: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705043: sete cl
        R.push((R.ecx >>> 0)); // 705046: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705047: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70504d: push edx
        R.push((R.eax >>> 0)); // 70504e: push eax
        R.push(0x219f); // 70504f: push 0x219f
        pc = 0x7053e3; continue; // 705054: jmp 0x7053e3
      case 0x705059:
        R.push(0x21a0); // 705059: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 70505e: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705060: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705065: test eax, eax
        if (R.zf) { pc = 0x70508f; continue; } // 705067: je 0x70508f
        pc = 0x705069; continue;
      case 0x705069:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705069: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70506c: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70506f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705075: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705077: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705079: sete cl
        R.push((R.ecx >>> 0)); // 70507c: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70507d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705083: push edx
        R.push((R.eax >>> 0)); // 705084: push eax
        R.push(0x21a0); // 705085: push 0x21a0
        pc = 0x7053e3; continue; // 70508a: jmp 0x7053e3
      case 0x70508f:
        R.push(0x21b0); // 70508f: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 705094: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705096: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70509b: test eax, eax
        if (R.zf) { pc = 0x7050c5; continue; } // 70509d: je 0x7050c5
        pc = 0x70509f; continue;
      case 0x70509f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70509f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7050a2: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7050a5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7050ab: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7050ad: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7050af: sete cl
        R.push((R.ecx >>> 0)); // 7050b2: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7050b3: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7050b9: push edx
        R.push((R.eax >>> 0)); // 7050ba: push eax
        R.push(0x21b0); // 7050bb: push 0x21b0
        pc = 0x7053e3; continue; // 7050c0: jmp 0x7053e3
      case 0x7050c5:
        R.push(0x21b3); // 7050c5: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 7050ca: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7050cc: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7050d1: test eax, eax
        if (R.zf) { pc = 0x7050fb; continue; } // 7050d3: je 0x7050fb
        pc = 0x7050d5; continue;
      case 0x7050d5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7050d5: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7050d8: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7050db: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7050e1: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7050e3: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7050e5: sete cl
        R.push((R.ecx >>> 0)); // 7050e8: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7050e9: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7050ef: push edx
        R.push((R.eax >>> 0)); // 7050f0: push eax
        R.push(0x21b3); // 7050f1: push 0x21b3
        pc = 0x7053e3; continue; // 7050f6: jmp 0x7053e3
      case 0x7050fb:
        R.push(0x21b4); // 7050fb: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 705100: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705102: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705107: test eax, eax
        if (R.zf) { pc = 0x705384; continue; } // 705109: je 0x705384
        pc = 0x70510f; continue;
      case 0x70510f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70510f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705112: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705115: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70511b: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70511d: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70511f: sete cl
        R.push((R.ecx >>> 0)); // 705122: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705123: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705129: push edx
        R.push((R.eax >>> 0)); // 70512a: push eax
        R.push(0x21b4); // 70512b: push 0x21b4
        pc = 0x7053e3; continue; // 705130: jmp 0x7053e3
      case 0x705135:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705135: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705138: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70513b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705141: push 0
        R.push((R.ecx >>> 0)); // 705143: push ecx
        R.push((R.edx >>> 0)); // 705144: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705145: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70514b: push eax
        R.push(0x2132); // 70514c: push 0x2132
        pc = 0x7053e3; continue; // 705151: jmp 0x7053e3
      case 0x705156:
        R.ecx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 705156: mov ecx, dword ptr [esp + 0x6ac]
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 70515d: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 705160: mov dword ptr [ecx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 705163: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 705168: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70516a: mov al, byte ptr [esp + 0x25]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70516e: test al, al
        if (R.zf) { pc = 0x70524e; continue; } // 705170: je 0x70524e
        pc = 0x705176; continue;
      case 0x705176:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705176: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 70517c: push esi
        R.call(0x6d5a10, { n: 1, thisEcx: true, calleeClean: true }); // 70517d: call 0x6d5a10
        R.ebx = ((R.eax >>> 0)) | 0; // 705182: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 705184: test ebx, ebx
        if (R.zf) { pc = 0x705279; continue; } // 705186: je 0x705279
        pc = 0x70518c; continue;
      case 0x70518c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70518c: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 705193: cmp al, 0x33
        if (R.zf) { pc = 0x705279; continue; } // 705195: je 0x705279
        pc = 0x70519b; continue;
      case 0x70519b:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 70519b: cmp al, 0x35
        if (R.zf) { pc = 0x705279; continue; } // 70519d: je 0x705279
        pc = 0x7051a3; continue;
      case 0x7051a3:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 7051a3: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x705279; continue; } // 7051ab: jne 0x705279
        pc = 0x7051b1; continue;
      case 0x7051b1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7051b1: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7051b4: test al, al
        if (!R.zf) { pc = 0x705279; continue; } // 7051b6: jne 0x705279
        pc = 0x7051bc; continue;
      case 0x7051bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7051bc: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7051bf: test al, al
        if (!R.zf) { pc = 0x705279; continue; } // 7051c1: jne 0x705279
        pc = 0x7051c7; continue;
      case 0x7051c7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7051c7: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7051ca: test al, al
        if (!R.zf) { pc = 0x705279; continue; } // 7051cc: jne 0x705279
        pc = 0x7051d2; continue;
      case 0x7051d2:
        R.sub(R.m.u8(((R.esi + 0xa) | 0) >>> 0), 0x5, 8); // 7051d2: cmp byte ptr [esi + 0xa], 5
        if (!R.cf) { pc = 0x705279; continue; } // 7051d6: jae 0x705279
        pc = 0x7051dc; continue;
      case 0x7051dc:
        R.sub(R.m.u8(((R.esi + 0xb) | 0) >>> 0), 0x2, 8); // 7051dc: cmp byte ptr [esi + 0xb], 2
        if (!R.cf) { pc = 0x705279; continue; } // 7051e0: jae 0x705279
        pc = 0x7051e6; continue;
      case 0x7051e6:
        R.push(0x14); // 7051e6: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7051e8: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7051ed: mov cl, byte ptr [esp + 0x1a]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x41, 8)) & 0xff) << 0)) | 0; // 7051f1: add al, 0x41
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7051f3: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7051f6: cmp cl, al
        if (R.cLE) { pc = 0x705279; continue; } // 7051f8: jle 0x705279
        pc = 0x7051fa; continue;
      case 0x7051fa:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1c52, 16); // 7051fa: cmp word ptr [esi + 0x35], 0x1c52
        if (!R.cL) { pc = 0x705279; continue; } // 705200: jge 0x705279
        pc = 0x705202; continue;
      case 0x705202:
        R.sub(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), 0x1a5e, 16); // 705202: cmp word ptr [ebx + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x705279; continue; } // 705208: jle 0x705279
        pc = 0x70520a; continue;
      case 0x70520a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70520a: mov al, byte ptr [esi + 0x100]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 705210: cmp al, 1
        if (R.cL) { pc = 0x705224; continue; } // 705212: jl 0x705224
        pc = 0x705214; continue;
      case 0x705214:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 705214: movsx ecx, al
        R.push((R.ecx >>> 0)); // 705217: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 705218: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70521d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705220: test eax, eax
        if (!R.zf) { pc = 0x705279; continue; } // 705222: jne 0x705279
        pc = 0x705224; continue;
      case 0x705224:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 705224: cmp edi, ebx
        if (!R.zf) { pc = 0x705279; continue; } // 705226: jne 0x705279
        pc = 0x705228; continue;
      case 0x705228:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705228: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70522b: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70522e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705234: push 0
        R.push((R.edx >>> 0)); // 705236: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705237: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 70523a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70523b: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 70523e: push edx
        R.push((R.ecx >>> 0)); // 70523f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705240: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 705246: push eax
        R.push(0x21c6); // 705247: push 0x21c6
        pc = 0x705274; continue; // 70524c: jmp 0x705274
      case 0x70524e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70524e: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705251: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705257: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705259: sete dl
        R.push(0x0); // 70525c: push 0
        R.push((R.edx >>> 0)); // 70525e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70525f: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 705262: push edx
        R.push((R.eax >>> 0)); // 705263: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705264: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 705267: push eax
        R.push((R.ecx >>> 0)); // 705268: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 705269: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2154); // 70526f: push 0x2154
        pc = 0x705274; continue;
      case 0x705274:
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 705274: call 0x6d6f70
        pc = 0x705279; continue;
      case 0x705279:
        R.push(0x219f); // 705279: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70527e: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705280: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705285: test eax, eax
        if (R.zf) { pc = 0x7052af; continue; } // 705287: je 0x7052af
        pc = 0x705289; continue;
      case 0x705289:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705289: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70528c: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70528f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705295: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705297: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705299: sete cl
        R.push((R.ecx >>> 0)); // 70529c: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70529d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7052a3: push edx
        R.push((R.eax >>> 0)); // 7052a4: push eax
        R.push(0x219f); // 7052a5: push 0x219f
        pc = 0x7053e3; continue; // 7052aa: jmp 0x7053e3
      case 0x7052af:
        R.push(0x21a0); // 7052af: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 7052b4: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7052b6: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7052bb: test eax, eax
        if (R.zf) { pc = 0x7052e5; continue; } // 7052bd: je 0x7052e5
        pc = 0x7052bf; continue;
      case 0x7052bf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7052bf: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7052c2: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7052c5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7052cb: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7052cd: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7052cf: sete cl
        R.push((R.ecx >>> 0)); // 7052d2: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7052d3: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7052d9: push edx
        R.push((R.eax >>> 0)); // 7052da: push eax
        R.push(0x21a0); // 7052db: push 0x21a0
        pc = 0x7053e3; continue; // 7052e0: jmp 0x7053e3
      case 0x7052e5:
        R.push(0x21b0); // 7052e5: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 7052ea: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7052ec: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7052f1: test eax, eax
        if (R.zf) { pc = 0x70531b; continue; } // 7052f3: je 0x70531b
        pc = 0x7052f5; continue;
      case 0x7052f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7052f5: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7052f8: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7052fb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705301: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705303: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705305: sete cl
        R.push((R.ecx >>> 0)); // 705308: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705309: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70530f: push edx
        R.push((R.eax >>> 0)); // 705310: push eax
        R.push(0x21b0); // 705311: push 0x21b0
        pc = 0x7053e3; continue; // 705316: jmp 0x7053e3
      case 0x70531b:
        R.push(0x21b3); // 70531b: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 705320: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705322: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705327: test eax, eax
        if (R.zf) { pc = 0x705351; continue; } // 705329: je 0x705351
        pc = 0x70532b; continue;
      case 0x70532b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70532b: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70532e: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705331: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705337: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705339: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70533b: sete cl
        R.push((R.ecx >>> 0)); // 70533e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70533f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705345: push edx
        R.push((R.eax >>> 0)); // 705346: push eax
        R.push(0x21b3); // 705347: push 0x21b3
        pc = 0x7053e3; continue; // 70534c: jmp 0x7053e3
      case 0x705351:
        R.push(0x21b4); // 705351: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 705356: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705358: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70535d: test eax, eax
        if (R.zf) { pc = 0x705384; continue; } // 70535f: je 0x705384
        pc = 0x705361; continue;
      case 0x705361:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705361: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705364: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705367: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70536d: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70536f: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705371: sete cl
        R.push((R.ecx >>> 0)); // 705374: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705375: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70537b: push edx
        R.push((R.eax >>> 0)); // 70537c: push eax
        R.push(0x21b4); // 70537d: push 0x21b4
        pc = 0x7053e3; continue; // 705382: jmp 0x7053e3
      case 0x705384:
        R.push(0x21b5); // 705384: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 705389: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70538b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705390: test eax, eax
        if (R.zf) { pc = 0x7053e8; continue; } // 705392: je 0x7053e8
        pc = 0x705394; continue;
      case 0x705394:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705394: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705397: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70539a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7053a0: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7053a2: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7053a4: sete cl
        R.push((R.ecx >>> 0)); // 7053a7: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7053a8: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7053ae: push edx
        R.push((R.eax >>> 0)); // 7053af: push eax
        R.push(0x21b5); // 7053b0: push 0x21b5
        pc = 0x7053e3; continue; // 7053b5: jmp 0x7053e3
      case 0x7053b7:
        R.sub(((R.edx >>> 0) & 0xff), 0x3a, 8); // 7053b7: cmp dl, 0x3a
        if (!R.zf) { pc = 0x7053e8; continue; } // 7053ba: jne 0x7053e8
        pc = 0x7053bc; continue;
      case 0x7053bc:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff79, 16); // 7053bc: cmp ax, 0xff79
        if (R.cL) { pc = 0x7053e8; continue; } // 7053c0: jl 0x7053e8
        pc = 0x7053c2; continue;
      case 0x7053c2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7053c2: mov al, byte ptr [esp + 0x6a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7053c9: test al, al
        if (!R.zf) { pc = 0x7053e8; continue; } // 7053cb: jne 0x7053e8
        pc = 0x7053cd; continue;
      case 0x7053cd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7053cd: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7053d0: mov dl, byte ptr [esi + 0x2e]
        R.push(0x0); // 7053d3: push 0
        R.push((R.eax >>> 0)); // 7053d5: push eax
        R.push((R.edx >>> 0)); // 7053d6: push edx
        R.push((R.ecx >>> 0)); // 7053d7: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 7053d8: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x219a); // 7053de: push 0x219a
        pc = 0x7053e3; continue;
      case 0x7053e3:
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7053e3: call 0x7002f0
        pc = 0x7053e8; continue;
      case 0x7053e8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7053e8: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7053eb: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7053ee: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7053f4: push 0
        R.push((R.ecx >>> 0)); // 7053f6: push ecx
        R.push((R.edx >>> 0)); // 7053f7: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7053f8: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7053fe: push eax
        R.push(0x201f); // 7053ff: push 0x201f
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705404: call 0x7002f0
        pc = 0x705cb3; continue; // 705409: jmp 0x705cb3
      case 0x70540e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x39) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70540e: mov ax, word ptr [esi + 0x39]
        R.sub(((R.eax >>> 0) & 0xffff), 0x15e, 16); // 705412: cmp ax, 0x15e
        if (R.cLE) { pc = 0x70555c; continue; } // 705416: jle 0x70555c
        pc = 0x70541c; continue;
      case 0x70541c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70541c: mov bl, byte ptr [esi + 0xc]
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 70541f: cmp bl, 2
        if (!R.zf) { pc = 0x705460; continue; } // 705422: jne 0x705460
        pc = 0x705424; continue;
      case 0x705424:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 705424: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70542b: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 705430: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 705432: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 705434: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 705436: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 705439: add edx, eax
        R.sub((R.edx >>> 0), 0x32, 32); // 70543b: cmp edx, 0x32
        if (R.cLE) { pc = 0x705460; continue; } // 70543e: jle 0x705460
        pc = 0x705440; continue;
      case 0x705440:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705440: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705443: mov al, byte ptr [esi + 0x2e]
        R.push(0x2); // 705446: push 2
        R.push((R.edx >>> 0)); // 705448: push edx
        R.push((R.eax >>> 0)); // 705449: push eax
        R.push((R.ecx >>> 0)); // 70544a: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70544b: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fdf); // 705451: push 0x1fdf
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705456: call 0x7002f0
        pc = 0x705cb3; continue; // 70545b: jmp 0x705cb3
      case 0x705460:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705460: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705463: mov al, byte ptr [esi + 0x2e]
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 705466: and ebx, 0xff
        R.push((R.ebx >>> 0)); // 70546c: push ebx
        R.push((R.edx >>> 0)); // 70546d: push edx
        R.push((R.eax >>> 0)); // 70546e: push eax
        R.push((R.ecx >>> 0)); // 70546f: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 705470: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fde); // 705476: push 0x1fde
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70547b: call 0x7002f0
        R.push(0x219e); // 705480: push 0x219e
        R.ecx = ((R.esi >>> 0)) | 0; // 705485: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705487: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70548c: test eax, eax
        if (R.zf) { pc = 0x7054b6; continue; } // 70548e: je 0x7054b6
        pc = 0x705490; continue;
      case 0x705490:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705490: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705493: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705496: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70549c: push 0
        R.push((R.ecx >>> 0)); // 70549e: push ecx
        R.push((R.edx >>> 0)); // 70549f: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7054a0: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7054a6: push eax
        R.push(0x219e); // 7054a7: push 0x219e
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7054ac: call 0x7002f0
        pc = 0x705cb3; continue; // 7054b1: jmp 0x705cb3
      case 0x7054b6:
        R.push(0x21b1); // 7054b6: push 0x21b1
        R.ecx = ((R.esi >>> 0)) | 0; // 7054bb: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7054bd: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7054c2: test eax, eax
        if (R.zf) { pc = 0x7054ec; continue; } // 7054c4: je 0x7054ec
        pc = 0x7054c6; continue;
      case 0x7054c6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7054c6: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7054c9: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7054cc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7054d2: push 0
        R.push((R.ecx >>> 0)); // 7054d4: push ecx
        R.push((R.edx >>> 0)); // 7054d5: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7054d6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7054dc: push eax
        R.push(0x21b1); // 7054dd: push 0x21b1
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7054e2: call 0x7002f0
        pc = 0x705cb3; continue; // 7054e7: jmp 0x705cb3
      case 0x7054ec:
        R.push(0x21b2); // 7054ec: push 0x21b2
        R.ecx = ((R.esi >>> 0)) | 0; // 7054f1: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7054f3: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7054f8: test eax, eax
        if (R.zf) { pc = 0x705522; continue; } // 7054fa: je 0x705522
        pc = 0x7054fc; continue;
      case 0x7054fc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7054fc: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7054ff: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705502: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705508: push 0
        R.push((R.ecx >>> 0)); // 70550a: push ecx
        R.push((R.edx >>> 0)); // 70550b: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70550c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 705512: push eax
        R.push(0x21b2); // 705513: push 0x21b2
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705518: call 0x7002f0
        pc = 0x705cb3; continue; // 70551d: jmp 0x705cb3
      case 0x705522:
        R.push(0x21b7); // 705522: push 0x21b7
        R.ecx = ((R.esi >>> 0)) | 0; // 705527: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705529: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70552e: test eax, eax
        if (R.zf) { pc = 0x705cb3; continue; } // 705530: je 0x705cb3
        pc = 0x705536; continue;
      case 0x705536:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705536: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705539: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70553c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705542: push 0
        R.push((R.ecx >>> 0)); // 705544: push ecx
        R.push((R.edx >>> 0)); // 705545: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705546: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70554c: push eax
        R.push(0x21b7); // 70554d: push 0x21b7
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705552: call 0x7002f0
        pc = 0x705cb3; continue; // 705557: jmp 0x705cb3
      case 0x70555c:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfa, 16); // 70555c: cmp ax, 0xfa
        if (R.cLE) { pc = 0x7056d8; continue; } // 705560: jle 0x7056d8
        pc = 0x705566; continue;
      case 0x705566:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705566: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 705569: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70556b: mov al, byte ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 70556e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70556f: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 705572: push edx
        R.push((R.eax >>> 0)); // 705573: push eax
        R.push((R.ecx >>> 0)); // 705574: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 705575: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fde); // 70557b: push 0x1fde
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705580: call 0x7002f0
        R.push(0x219e); // 705585: push 0x219e
        R.ecx = ((R.esi >>> 0)) | 0; // 70558a: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70558c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705591: test eax, eax
        if (!R.zf) { pc = 0x705490; continue; } // 705593: jne 0x705490
        pc = 0x705599; continue;
      case 0x705599:
        R.push(0x21b1); // 705599: push 0x21b1
        R.ecx = ((R.esi >>> 0)) | 0; // 70559e: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7055a0: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7055a5: test eax, eax
        if (!R.zf) { pc = 0x7054c6; continue; } // 7055a7: jne 0x7054c6
        pc = 0x7055ad; continue;
      case 0x7055ad:
        R.push(0x21b2); // 7055ad: push 0x21b2
        R.ecx = ((R.esi >>> 0)) | 0; // 7055b2: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7055b4: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7055b9: test eax, eax
        if (!R.zf) { pc = 0x7054fc; continue; } // 7055bb: jne 0x7054fc
        pc = 0x7055c1; continue;
      case 0x7055c1:
        R.push(0x21b7); // 7055c1: push 0x21b7
        R.ecx = ((R.esi >>> 0)) | 0; // 7055c6: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7055c8: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7055cd: test eax, eax
        if (!R.zf) { pc = 0x705536; continue; } // 7055cf: jne 0x705536
        pc = 0x7055d5; continue;
      case 0x7055d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7055d5: mov al, byte ptr [esp + 0x25]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7055d9: test al, al
        if (R.zf) { pc = 0x705cb3; continue; } // 7055db: je 0x705cb3
        pc = 0x7055e1; continue;
      case 0x7055e1:
        R.ecx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 7055e1: mov ecx, dword ptr [esp + 0x6ac]
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 7055e8: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 7055eb: mov dword ptr [ecx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7055ee: call 0x68d1b0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7055f3: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 7055f9: push esi
        R.edi = ((R.eax >>> 0)) | 0; // 7055fa: mov edi, eax
        R.call(0x6d5a10, { n: 1, thisEcx: true, calleeClean: true }); // 7055fc: call 0x6d5a10
        R.ebx = ((R.eax >>> 0)) | 0; // 705601: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 705603: test ebx, ebx
        if (R.zf) { pc = 0x705cb3; continue; } // 705605: je 0x705cb3
        pc = 0x70560b; continue;
      case 0x70560b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70560b: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 705612: cmp al, 0x33
        if (R.zf) { pc = 0x705cb3; continue; } // 705614: je 0x705cb3
        pc = 0x70561a; continue;
      case 0x70561a:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 70561a: cmp al, 0x35
        if (R.zf) { pc = 0x705cb3; continue; } // 70561c: je 0x705cb3
        pc = 0x705622; continue;
      case 0x705622:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 705622: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x705cb3; continue; } // 70562a: jne 0x705cb3
        pc = 0x705630; continue;
      case 0x705630:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705630: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705633: test al, al
        if (!R.zf) { pc = 0x705cb3; continue; } // 705635: jne 0x705cb3
        pc = 0x70563b; continue;
      case 0x70563b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70563b: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70563e: test al, al
        if (!R.zf) { pc = 0x705cb3; continue; } // 705640: jne 0x705cb3
        pc = 0x705646; continue;
      case 0x705646:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705646: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705649: test al, al
        if (!R.zf) { pc = 0x705cb3; continue; } // 70564b: jne 0x705cb3
        pc = 0x705651; continue;
      case 0x705651:
        R.sub(R.m.u8(((R.esi + 0xa) | 0) >>> 0), 0x5, 8); // 705651: cmp byte ptr [esi + 0xa], 5
        if (!R.cf) { pc = 0x705cb3; continue; } // 705655: jae 0x705cb3
        pc = 0x70565b; continue;
      case 0x70565b:
        R.sub(R.m.u8(((R.esi + 0xb) | 0) >>> 0), 0x2, 8); // 70565b: cmp byte ptr [esi + 0xb], 2
        if (!R.cf) { pc = 0x705cb3; continue; } // 70565f: jae 0x705cb3
        pc = 0x705665; continue;
      case 0x705665:
        R.push(0x14); // 705665: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 705667: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70566c: mov cl, byte ptr [esp + 0x1a]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x41, 8)) & 0xff) << 0)) | 0; // 705670: add al, 0x41
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 705672: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 705675: cmp cl, al
        if (R.cLE) { pc = 0x705cb3; continue; } // 705677: jle 0x705cb3
        pc = 0x70567d; continue;
      case 0x70567d:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1c52, 16); // 70567d: cmp word ptr [esi + 0x35], 0x1c52
        if (!R.cL) { pc = 0x705cb3; continue; } // 705683: jge 0x705cb3
        pc = 0x705689; continue;
      case 0x705689:
        R.sub(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), 0x1a5e, 16); // 705689: cmp word ptr [ebx + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x705cb3; continue; } // 70568f: jle 0x705cb3
        pc = 0x705695; continue;
      case 0x705695:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705695: mov al, byte ptr [esi + 0x100]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70569b: cmp al, 1
        if (R.cL) { pc = 0x7056b3; continue; } // 70569d: jl 0x7056b3
        pc = 0x70569f; continue;
      case 0x70569f:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70569f: movsx ecx, al
        R.push((R.ecx >>> 0)); // 7056a2: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7056a3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7056a8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7056ab: test eax, eax
        if (!R.zf) { pc = 0x705cb3; continue; } // 7056ad: jne 0x705cb3
        pc = 0x7056b3; continue;
      case 0x7056b3:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 7056b3: cmp edi, ebx
        if (!R.zf) { pc = 0x705cb3; continue; } // 7056b5: jne 0x705cb3
        pc = 0x7056bb; continue;
      case 0x7056bb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7056bb: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7056be: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7056c1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7056c7: push 0
        R.push((R.edx >>> 0)); // 7056c9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7056ca: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 7056cd: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7056ce: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 7056d1: push edx
        R.push((R.ecx >>> 0)); // 7056d2: push ecx
        pc = 0x705ca2; continue; // 7056d3: jmp 0x705ca2
      case 0x7056d8:
        R.sub(R.m.u16(((R.esp + 0x40) | 0) >>> 0), 0xff79, 16); // 7056d8: cmp word ptr [esp + 0x40], 0xff79
        if (!R.cL) { pc = 0x705cb3; continue; } // 7056df: jge 0x705cb3
        pc = 0x7056e5; continue;
      case 0x7056e5:
        R.sub(((R.edx >>> 0) & 0xff), 0x3a, 8); // 7056e5: cmp dl, 0x3a
        if (R.zf) { pc = 0x705cb3; continue; } // 7056e8: je 0x705cb3
        pc = 0x7056ee; continue;
      case 0x7056ee:
        R.edi = (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) << 24 >> 24)) | 0; // 7056ee: movsx edi, byte ptr [esp + 0x6a8]
        R.edx = ((R.edi >>> 0)) | 0; // 7056f6: mov edx, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 7056f8: imul edx, edi
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 7056fb: add edx, 4
        R.push((R.edx >>> 0)); // 7056fe: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7056ff: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 705704: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705707: test eax, eax
        if (R.zf) { pc = 0x705cb3; continue; } // 705709: je 0x705cb3
        pc = 0x70570f; continue;
      case 0x70570f:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 70570f: dec edi
        if (R.zf) { pc = 0x705a4d; continue; } // 705710: je 0x705a4d
        pc = 0x705716; continue;
      case 0x705716:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 705716: dec edi
        if (R.zf) { pc = 0x70573f; continue; } // 705717: je 0x70573f
        pc = 0x705719; continue;
      case 0x705719:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705719: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70571c: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70571f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705725: push 0
        R.push((R.ecx >>> 0)); // 705727: push ecx
        R.push((R.edx >>> 0)); // 705728: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705729: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70572f: push eax
        R.push(0x2132); // 705730: push 0x2132
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705735: call 0x7002f0
        pc = 0x705cb3; continue; // 70573a: jmp 0x705cb3
      case 0x70573f:
        R.push(0x2); // 70573f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 705741: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 705746: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705749: test eax, eax
        if (R.zf) { pc = 0x705719; continue; } // 70574b: je 0x705719
        pc = 0x70574d; continue;
      case 0x70574d:
        R.ebx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 70574d: mov ebx, dword ptr [esp + 0x6ac]
        R.ecx = ((R.ebx >>> 0)) | 0; // 705754: mov ecx, ebx
        R.eax = (R.m.u32(((R.ebx + 0x2) | 0) >>> 0)) | 0; // 705756: mov eax, dword ptr [ebx + 2]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 705759: mov dword ptr [ebx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 70575c: call 0x68d1b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 705761: mov ecx, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 705763: mov edi, eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 705765: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 70576a: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70576c: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70576f: mov dl, byte ptr [edi + 0x2e]
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705772: mov ebp, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705778: mov cl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 70577b: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70577d: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70577f: sete al
        R.push((R.eax >>> 0)); // 705782: push eax
        R.push((R.ecx >>> 0)); // 705783: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8f7a) | 0) >>> 0)) | 0; // 705784: mov ecx, dword ptr [ebp + 0x8f7a]
        R.push((R.eax >>> 0)); // 70578a: push eax
        R.push((R.edx >>> 0)); // 70578b: push edx
        R.push((R.ebp >>> 0)); // 70578c: push ebp
        R.push(0x2155); // 70578d: push 0x2155
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 705792: call 0x6d6f70
        R.push(0x219f); // 705797: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70579c: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70579e: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7057a3: test eax, eax
        if (R.zf) { pc = 0x7057d2; continue; } // 7057a5: je 0x7057d2
        pc = 0x7057a7; continue;
      case 0x7057a7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7057a7: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7057aa: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7057ad: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7057b3: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7057b5: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7057b7: sete cl
        R.push((R.ecx >>> 0)); // 7057ba: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7057bb: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7057c1: push edx
        R.push((R.eax >>> 0)); // 7057c2: push eax
        R.push(0x219f); // 7057c3: push 0x219f
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7057c8: call 0x7002f0
        pc = 0x705cb3; continue; // 7057cd: jmp 0x705cb3
      case 0x7057d2:
        R.push(0x21a0); // 7057d2: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 7057d7: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7057d9: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7057de: test eax, eax
        if (R.zf) { pc = 0x70580d; continue; } // 7057e0: je 0x70580d
        pc = 0x7057e2; continue;
      case 0x7057e2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7057e2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7057e5: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7057e8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7057ee: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7057f0: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7057f2: sete cl
        R.push((R.ecx >>> 0)); // 7057f5: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7057f6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7057fc: push edx
        R.push((R.eax >>> 0)); // 7057fd: push eax
        R.push(0x21a0); // 7057fe: push 0x21a0
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705803: call 0x7002f0
        pc = 0x705cb3; continue; // 705808: jmp 0x705cb3
      case 0x70580d:
        R.push(0x21b0); // 70580d: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 705812: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705814: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705819: test eax, eax
        if (R.zf) { pc = 0x705848; continue; } // 70581b: je 0x705848
        pc = 0x70581d; continue;
      case 0x70581d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70581d: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705820: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705823: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705829: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70582b: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70582d: sete cl
        R.push((R.ecx >>> 0)); // 705830: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705831: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705837: push edx
        R.push((R.eax >>> 0)); // 705838: push eax
        R.push(0x21b0); // 705839: push 0x21b0
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70583e: call 0x7002f0
        pc = 0x705cb3; continue; // 705843: jmp 0x705cb3
      case 0x705848:
        R.push(0x21b3); // 705848: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 70584d: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70584f: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705854: test eax, eax
        if (R.zf) { pc = 0x705883; continue; } // 705856: je 0x705883
        pc = 0x705858; continue;
      case 0x705858:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705858: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70585b: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70585e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705864: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705866: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705868: sete cl
        R.push((R.ecx >>> 0)); // 70586b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70586c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705872: push edx
        R.push((R.eax >>> 0)); // 705873: push eax
        R.push(0x21b3); // 705874: push 0x21b3
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705879: call 0x7002f0
        pc = 0x705cb3; continue; // 70587e: jmp 0x705cb3
      case 0x705883:
        R.push(0x21b4); // 705883: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 705888: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70588a: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70588f: test eax, eax
        if (R.zf) { pc = 0x7058be; continue; } // 705891: je 0x7058be
        pc = 0x705893; continue;
      case 0x705893:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705893: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705896: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705899: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70589f: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7058a1: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7058a3: sete cl
        R.push((R.ecx >>> 0)); // 7058a6: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7058a7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7058ad: push edx
        R.push((R.eax >>> 0)); // 7058ae: push eax
        R.push(0x21b4); // 7058af: push 0x21b4
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7058b4: call 0x7002f0
        pc = 0x705cb3; continue; // 7058b9: jmp 0x705cb3
      case 0x7058be:
        R.push(0x21b5); // 7058be: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 7058c3: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7058c5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7058ca: test eax, eax
        if (R.zf) { pc = 0x7058e7; continue; } // 7058cc: je 0x7058e7
        pc = 0x7058ce; continue;
      case 0x7058ce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7058ce: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7058d1: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7058d7: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 7058da: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7058dc: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7058de: sete cl
        R.push((R.ecx >>> 0)); // 7058e1: push ecx
        pc = 0x705a36; continue; // 7058e2: jmp 0x705a36
      case 0x7058e7:
        R.push(0x219f); // 7058e7: push 0x219f
        R.ecx = ((R.ebx >>> 0)) | 0; // 7058ec: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7058ee: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7058f3: test eax, eax
        if (R.zf) { pc = 0x705922; continue; } // 7058f5: je 0x705922
        pc = 0x7058f7; continue;
      case 0x7058f7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7058f7: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7058fa: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7058fd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705903: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705905: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705907: sete cl
        R.push((R.ecx >>> 0)); // 70590a: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70590b: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705911: push edx
        R.push((R.eax >>> 0)); // 705912: push eax
        R.push(0x219f); // 705913: push 0x219f
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705918: call 0x7002f0
        pc = 0x705cb3; continue; // 70591d: jmp 0x705cb3
      case 0x705922:
        R.push(0x21a0); // 705922: push 0x21a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 705927: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705929: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70592e: test eax, eax
        if (R.zf) { pc = 0x70595d; continue; } // 705930: je 0x70595d
        pc = 0x705932; continue;
      case 0x705932:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705932: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705935: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705938: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70593e: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705940: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705942: sete cl
        R.push((R.ecx >>> 0)); // 705945: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705946: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70594c: push edx
        R.push((R.eax >>> 0)); // 70594d: push eax
        R.push(0x21a0); // 70594e: push 0x21a0
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705953: call 0x7002f0
        pc = 0x705cb3; continue; // 705958: jmp 0x705cb3
      case 0x70595d:
        R.push(0x21b0); // 70595d: push 0x21b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 705962: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705964: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705969: test eax, eax
        if (R.zf) { pc = 0x705998; continue; } // 70596b: je 0x705998
        pc = 0x70596d; continue;
      case 0x70596d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70596d: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705970: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705973: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705979: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70597b: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70597d: sete cl
        R.push((R.ecx >>> 0)); // 705980: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705981: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705987: push edx
        R.push((R.eax >>> 0)); // 705988: push eax
        R.push(0x21b0); // 705989: push 0x21b0
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70598e: call 0x7002f0
        pc = 0x705cb3; continue; // 705993: jmp 0x705cb3
      case 0x705998:
        R.push(0x21b3); // 705998: push 0x21b3
        R.ecx = ((R.ebx >>> 0)) | 0; // 70599d: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70599f: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7059a4: test eax, eax
        if (R.zf) { pc = 0x7059d3; continue; } // 7059a6: je 0x7059d3
        pc = 0x7059a8; continue;
      case 0x7059a8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7059a8: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7059ab: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7059ae: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7059b4: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7059b6: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7059b8: sete cl
        R.push((R.ecx >>> 0)); // 7059bb: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7059bc: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7059c2: push edx
        R.push((R.eax >>> 0)); // 7059c3: push eax
        R.push(0x21b3); // 7059c4: push 0x21b3
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7059c9: call 0x7002f0
        pc = 0x705cb3; continue; // 7059ce: jmp 0x705cb3
      case 0x7059d3:
        R.push(0x21b4); // 7059d3: push 0x21b4
        R.ecx = ((R.ebx >>> 0)) | 0; // 7059d8: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7059da: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7059df: test eax, eax
        if (R.zf) { pc = 0x705a0e; continue; } // 7059e1: je 0x705a0e
        pc = 0x7059e3; continue;
      case 0x7059e3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7059e3: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7059e6: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7059e9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7059ef: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7059f1: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7059f3: sete cl
        R.push((R.ecx >>> 0)); // 7059f6: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7059f7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 7059fd: push edx
        R.push((R.eax >>> 0)); // 7059fe: push eax
        R.push(0x21b4); // 7059ff: push 0x21b4
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705a04: call 0x7002f0
        pc = 0x705cb3; continue; // 705a09: jmp 0x705cb3
      case 0x705a0e:
        R.push(0x21b5); // 705a0e: push 0x21b5
        R.ecx = ((R.ebx >>> 0)) | 0; // 705a13: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705a15: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705a1a: test eax, eax
        if (R.zf) { pc = 0x705cb3; continue; } // 705a1c: je 0x705cb3
        pc = 0x705a22; continue;
      case 0x705a22:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705a22: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705a25: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705a2b: mov dl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 705a2e: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705a30: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705a32: sete cl
        R.push((R.ecx >>> 0)); // 705a35: push ecx
        pc = 0x705a36; continue;
      case 0x705a36:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705a36: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705a3c: push edx
        R.push((R.eax >>> 0)); // 705a3d: push eax
        R.push(0x21b5); // 705a3e: push 0x21b5
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705a43: call 0x7002f0
        pc = 0x705cb3; continue; // 705a48: jmp 0x705cb3
      case 0x705a4d:
        R.ecx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 705a4d: mov ecx, dword ptr [esp + 0x6ac]
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 705a54: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 705a57: mov dword ptr [ecx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 705a5a: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 705a5f: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705a61: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705a64: test al, al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705a66: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 705a6c: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705a6e: sete dl
        R.push((R.edx >>> 0)); // 705a71: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705a72: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 705a75: push edx
        R.push((R.eax >>> 0)); // 705a76: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705a77: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 705a7a: push eax
        R.push((R.ecx >>> 0)); // 705a7b: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 705a7c: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2154); // 705a82: push 0x2154
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 705a87: call 0x6d6f70
        R.push(0x219f); // 705a8c: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 705a91: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705a93: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705a98: test eax, eax
        if (R.zf) { pc = 0x705ac7; continue; } // 705a9a: je 0x705ac7
        pc = 0x705a9c; continue;
      case 0x705a9c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705a9c: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705a9f: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705aa2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705aa8: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705aaa: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705aac: sete cl
        R.push((R.ecx >>> 0)); // 705aaf: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705ab0: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705ab6: push edx
        R.push((R.eax >>> 0)); // 705ab7: push eax
        R.push(0x219f); // 705ab8: push 0x219f
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705abd: call 0x7002f0
        pc = 0x705cb3; continue; // 705ac2: jmp 0x705cb3
      case 0x705ac7:
        R.push(0x21a0); // 705ac7: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 705acc: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705ace: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705ad3: test eax, eax
        if (R.zf) { pc = 0x705b02; continue; } // 705ad5: je 0x705b02
        pc = 0x705ad7; continue;
      case 0x705ad7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705ad7: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705ada: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705add: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705ae3: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705ae5: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705ae7: sete cl
        R.push((R.ecx >>> 0)); // 705aea: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705aeb: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705af1: push edx
        R.push((R.eax >>> 0)); // 705af2: push eax
        R.push(0x21a0); // 705af3: push 0x21a0
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705af8: call 0x7002f0
        pc = 0x705cb3; continue; // 705afd: jmp 0x705cb3
      case 0x705b02:
        R.push(0x21b0); // 705b02: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 705b07: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705b09: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705b0e: test eax, eax
        if (R.zf) { pc = 0x705b3d; continue; } // 705b10: je 0x705b3d
        pc = 0x705b12; continue;
      case 0x705b12:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705b12: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705b15: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705b18: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705b1e: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705b20: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705b22: sete cl
        R.push((R.ecx >>> 0)); // 705b25: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705b26: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705b2c: push edx
        R.push((R.eax >>> 0)); // 705b2d: push eax
        R.push(0x21b0); // 705b2e: push 0x21b0
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705b33: call 0x7002f0
        pc = 0x705cb3; continue; // 705b38: jmp 0x705cb3
      case 0x705b3d:
        R.push(0x21b3); // 705b3d: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 705b42: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705b44: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705b49: test eax, eax
        if (R.zf) { pc = 0x705b78; continue; } // 705b4b: je 0x705b78
        pc = 0x705b4d; continue;
      case 0x705b4d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705b4d: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705b50: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705b53: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705b59: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705b5b: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705b5d: sete cl
        R.push((R.ecx >>> 0)); // 705b60: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705b61: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705b67: push edx
        R.push((R.eax >>> 0)); // 705b68: push eax
        R.push(0x21b3); // 705b69: push 0x21b3
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705b6e: call 0x7002f0
        pc = 0x705cb3; continue; // 705b73: jmp 0x705cb3
      case 0x705b78:
        R.push(0x21b4); // 705b78: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 705b7d: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705b7f: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705b84: test eax, eax
        if (R.zf) { pc = 0x705bb3; continue; } // 705b86: je 0x705bb3
        pc = 0x705b88; continue;
      case 0x705b88:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705b88: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705b8b: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705b8e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705b94: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705b96: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705b98: sete cl
        R.push((R.ecx >>> 0)); // 705b9b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705b9c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 705ba2: push edx
        R.push((R.eax >>> 0)); // 705ba3: push eax
        R.push(0x21b4); // 705ba4: push 0x21b4
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705ba9: call 0x7002f0
        pc = 0x705cb3; continue; // 705bae: jmp 0x705cb3
      case 0x705bb3:
        R.push(0x21b5); // 705bb3: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 705bb8: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705bba: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705bbf: test eax, eax
        if (R.zf) { pc = 0x705bdc; continue; } // 705bc1: je 0x705bdc
        pc = 0x705bc3; continue;
      case 0x705bc3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705bc3: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705bc6: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705bcc: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 705bcf: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705bd1: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705bd3: sete cl
        R.push((R.ecx >>> 0)); // 705bd6: push ecx
        pc = 0x705a36; continue; // 705bd7: jmp 0x705a36
      case 0x705bdc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705bdc: mov al, byte ptr [esp + 0x25]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705be0: test al, al
        if (R.zf) { pc = 0x705cb3; continue; } // 705be2: je 0x705cb3
        pc = 0x705be8; continue;
      case 0x705be8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705be8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 705bee: push esi
        R.call(0x6d5a10, { n: 1, thisEcx: true, calleeClean: true }); // 705bef: call 0x6d5a10
        R.ebx = ((R.eax >>> 0)) | 0; // 705bf4: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 705bf6: test ebx, ebx
        if (R.zf) { pc = 0x705cb3; continue; } // 705bf8: je 0x705cb3
        pc = 0x705bfe; continue;
      case 0x705bfe:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705bfe: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 705c05: cmp al, 0x33
        if (R.zf) { pc = 0x705cb3; continue; } // 705c07: je 0x705cb3
        pc = 0x705c0d; continue;
      case 0x705c0d:
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 705c0d: cmp al, 0x35
        if (R.zf) { pc = 0x705cb3; continue; } // 705c0f: je 0x705cb3
        pc = 0x705c15; continue;
      case 0x705c15:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 705c15: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x705cb3; continue; } // 705c1d: jne 0x705cb3
        pc = 0x705c23; continue;
      case 0x705c23:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705c23: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705c26: test al, al
        if (!R.zf) { pc = 0x705cb3; continue; } // 705c28: jne 0x705cb3
        pc = 0x705c2e; continue;
      case 0x705c2e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705c2e: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705c31: test al, al
        if (!R.zf) { pc = 0x705cb3; continue; } // 705c33: jne 0x705cb3
        pc = 0x705c35; continue;
      case 0x705c35:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705c35: mov al, byte ptr [esi + 3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705c38: test al, al
        if (!R.zf) { pc = 0x705cb3; continue; } // 705c3a: jne 0x705cb3
        pc = 0x705c3c; continue;
      case 0x705c3c:
        R.sub(R.m.u8(((R.esi + 0xa) | 0) >>> 0), 0x5, 8); // 705c3c: cmp byte ptr [esi + 0xa], 5
        if (!R.cf) { pc = 0x705cb3; continue; } // 705c40: jae 0x705cb3
        pc = 0x705c42; continue;
      case 0x705c42:
        R.sub(R.m.u8(((R.esi + 0xb) | 0) >>> 0), 0x2, 8); // 705c42: cmp byte ptr [esi + 0xb], 2
        if (!R.cf) { pc = 0x705cb3; continue; } // 705c46: jae 0x705cb3
        pc = 0x705c48; continue;
      case 0x705c48:
        R.push(0x14); // 705c48: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 705c4a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705c4f: mov cl, byte ptr [esp + 0x1a]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x41, 8)) & 0xff) << 0)) | 0; // 705c53: add al, 0x41
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 705c55: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 705c58: cmp cl, al
        if (R.cLE) { pc = 0x705cb3; continue; } // 705c5a: jle 0x705cb3
        pc = 0x705c5c; continue;
      case 0x705c5c:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1c52, 16); // 705c5c: cmp word ptr [esi + 0x35], 0x1c52
        if (!R.cL) { pc = 0x705cb3; continue; } // 705c62: jge 0x705cb3
        pc = 0x705c64; continue;
      case 0x705c64:
        R.sub(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), 0x1a5e, 16); // 705c64: cmp word ptr [ebx + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x705cb3; continue; } // 705c6a: jle 0x705cb3
        pc = 0x705c6c; continue;
      case 0x705c6c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705c6c: mov al, byte ptr [esi + 0x100]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 705c72: cmp al, 1
        if (R.cL) { pc = 0x705c86; continue; } // 705c74: jl 0x705c86
        pc = 0x705c76; continue;
      case 0x705c76:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 705c76: movsx eax, al
        R.push((R.eax >>> 0)); // 705c79: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 705c7a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 705c7f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705c82: test eax, eax
        if (!R.zf) { pc = 0x705cb3; continue; } // 705c84: jne 0x705cb3
        pc = 0x705c86; continue;
      case 0x705c86:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 705c86: cmp edi, ebx
        if (!R.zf) { pc = 0x705cb3; continue; } // 705c88: jne 0x705cb3
        pc = 0x705c8a; continue;
      case 0x705c8a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705c8a: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705c8d: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705c90: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705c96: push 0
        R.push((R.ecx >>> 0)); // 705c98: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705c99: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 705c9c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705c9d: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 705ca0: push ecx
        R.push((R.edx >>> 0)); // 705ca1: push edx
        pc = 0x705ca2; continue;
      case 0x705ca2:
        R.push((R.eax >>> 0)); // 705ca2: push eax
        R.push(0x21c6); // 705ca3: push 0x21c6
        pc = 0x705ca8; continue;
      case 0x705ca8:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705ca8: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 705cae: call 0x6d6f70
        pc = 0x705cb3; continue;
      case 0x705cb3:
        R.push(0x21a1); // 705cb3: push 0x21a1
        R.ecx = ((R.esi >>> 0)) | 0; // 705cb8: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705cba: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705cbf: test eax, eax
        if (R.zf) { pc = 0x705ce4; continue; } // 705cc1: je 0x705ce4
        pc = 0x705cc3; continue;
      case 0x705cc3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705cc3: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705cc6: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705cc9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705ccf: push 0
        R.push((R.ecx >>> 0)); // 705cd1: push ecx
        R.push((R.edx >>> 0)); // 705cd2: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705cd3: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 705cd9: push eax
        R.push(0x21a1); // 705cda: push 0x21a1
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705cdf: call 0x7002f0
        pc = 0x705ce4; continue;
      case 0x705ce4:
        R.push(0x21a2); // 705ce4: push 0x21a2
        R.ecx = ((R.esi >>> 0)) | 0; // 705ce9: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705ceb: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705cf0: test eax, eax
        if (R.zf) { pc = 0x705d15; continue; } // 705cf2: je 0x705d15
        pc = 0x705cf4; continue;
      case 0x705cf4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705cf4: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705cf7: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705cfa: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705d00: push 0
        R.push((R.ecx >>> 0)); // 705d02: push ecx
        R.push((R.edx >>> 0)); // 705d03: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705d04: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 705d0a: push eax
        R.push(0x21a2); // 705d0b: push 0x21a2
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705d10: call 0x7002f0
        pc = 0x705d15; continue;
      case 0x705d15:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705d15: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 705d18: cmp al, 1
        if (!R.zf) { pc = 0x705d45; continue; } // 705d1a: jne 0x705d45
        pc = 0x705d1c; continue;
      case 0x705d1c:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705d1c: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, 0xff); // 705d22: mov byte ptr [eax + 0x8ea8], 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705d29: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705d2c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 705d32: push edx
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 705d33: call 0x6cd490
        R.edi = (R.pop()) | 0; // 705d38: pop edi
        R.esi = (R.pop()) | 0; // 705d39: pop esi
        R.ebp = (R.pop()) | 0; // 705d3a: pop ebp
        R.ebx = (R.pop()) | 0; // 705d3b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 705d3c: add esp, 0x684
        return R.ret(6); // 705d42: ret 0x18
      case 0x705d45:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705d45: test al, al
        if (!R.zf) { pc = 0x706c9e; continue; } // 705d47: jne 0x706c9e
        pc = 0x705d4d; continue;
      case 0x705d4d:
        pc = 0x706c91; continue; // 705d4d: jmp 0x706c91
      case 0x705d52:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705d52: mov dl, byte ptr [esp + 0x698]
        R.sub(((R.edx >>> 0) & 0xff), 0x33, 8); // 705d59: cmp dl, 0x33
        if (R.zf) { pc = 0x706c5d; continue; } // 705d5c: je 0x706c5d
        pc = 0x705d62; continue;
      case 0x705d62:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705d62: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705d66: test al, al
        if (R.zf) { pc = 0x70602d; continue; } // 705d68: je 0x70602d
        pc = 0x705d6e; continue;
      case 0x705d6e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705d6e: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705d72: test al, al
        if (!R.zf) { pc = 0x70602d; continue; } // 705d74: jne 0x70602d
        pc = 0x705d7a; continue;
      case 0x705d7a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705d7a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705d7d: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705d80: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705d86: push 0
        R.push((R.ecx >>> 0)); // 705d88: push ecx
        R.push((R.edx >>> 0)); // 705d89: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 705d8a: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 705d90: push eax
        R.push(0x201e); // 705d91: push 0x201e
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 705d96: call 0x7002f0
        R.sub(R.m.u16(((R.esp + 0x40) | 0) >>> 0), 0xff79, 16); // 705d9b: cmp word ptr [esp + 0x40], 0xff79
        if (!R.cL) { pc = 0x706c5d; continue; } // 705da2: jge 0x706c5d
        pc = 0x705da8; continue;
      case 0x705da8:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x3a, 8); // 705da8: cmp byte ptr [esp + 0x698], 0x3a
        if (R.zf) { pc = 0x706c5d; continue; } // 705db0: je 0x706c5d
        pc = 0x705db6; continue;
      case 0x705db6:
        R.edi = (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) << 24 >> 24)) | 0; // 705db6: movsx edi, byte ptr [esp + 0x6a8]
        R.eax = ((R.edi >>> 0)) | 0; // 705dbe: mov eax, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 705dc0: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 705dc3: add eax, 4
        R.push((R.eax >>> 0)); // 705dc6: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 705dc7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 705dcc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705dcf: test eax, eax
        if (R.zf) { pc = 0x706c5d; continue; } // 705dd1: je 0x706c5d
        pc = 0x705dd7; continue;
      case 0x705dd7:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 705dd7: dec edi
        if (R.zf) { pc = 0x705f69; continue; } // 705dd8: je 0x705f69
        pc = 0x705dde; continue;
      case 0x705dde:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 705dde: dec edi
        if (!R.zf) { pc = 0x70677b; continue; } // 705ddf: jne 0x70677b
        pc = 0x705de5; continue;
      case 0x705de5:
        R.push(0x2); // 705de5: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 705de7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 705dec: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705def: test eax, eax
        if (R.zf) { pc = 0x70677b; continue; } // 705df1: je 0x70677b
        pc = 0x705df7; continue;
      case 0x705df7:
        R.ebx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 705df7: mov ebx, dword ptr [esp + 0x6ac]
        R.ecx = ((R.ebx >>> 0)) | 0; // 705dfe: mov ecx, ebx
        R.eax = (R.m.u32(((R.ebx + 0x2) | 0) >>> 0)) | 0; // 705e00: mov eax, dword ptr [ebx + 2]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 705e03: mov dword ptr [ebx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 705e06: call 0x68d1b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 705e0b: mov ecx, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 705e0d: mov edi, eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 705e0f: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 705e14: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705e16: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705e19: mov dl, byte ptr [edi + 0x2e]
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705e1c: mov ebp, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705e22: mov cl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 705e25: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705e27: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705e29: sete al
        R.push((R.eax >>> 0)); // 705e2c: push eax
        R.push((R.ecx >>> 0)); // 705e2d: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8f7a) | 0) >>> 0)) | 0; // 705e2e: mov ecx, dword ptr [ebp + 0x8f7a]
        R.push((R.eax >>> 0)); // 705e34: push eax
        R.push((R.edx >>> 0)); // 705e35: push edx
        R.push((R.ebp >>> 0)); // 705e36: push ebp
        R.push(0x2155); // 705e37: push 0x2155
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 705e3c: call 0x6d6f70
        R.push(0x219f); // 705e41: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 705e46: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705e48: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705e4d: test eax, eax
        if (R.zf) { pc = 0x70669d; continue; } // 705e4f: je 0x70669d
        pc = 0x705e55; continue;
      case 0x705e55:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705e55: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705e58: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705e5b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705e61: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705e63: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705e65: sete cl
        R.push((R.ecx >>> 0)); // 705e68: push ecx
        R.push((R.edx >>> 0)); // 705e69: push edx
        R.push((R.eax >>> 0)); // 705e6a: push eax
        R.push(0x219f); // 705e6b: push 0x219f
        pc = 0x706c52; continue; // 705e70: jmp 0x706c52
      case 0x705e75:
        R.push(0x21a0); // 705e75: push 0x21a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 705e7a: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705e7c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705e81: test eax, eax
        if (R.zf) { pc = 0x705ea5; continue; } // 705e83: je 0x705ea5
        pc = 0x705e85; continue;
      case 0x705e85:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705e85: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705e88: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705e8b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705e91: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705e93: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705e95: sete cl
        R.push((R.ecx >>> 0)); // 705e98: push ecx
        R.push((R.edx >>> 0)); // 705e99: push edx
        R.push((R.eax >>> 0)); // 705e9a: push eax
        R.push(0x21a0); // 705e9b: push 0x21a0
        pc = 0x706c52; continue; // 705ea0: jmp 0x706c52
      case 0x705ea5:
        R.push(0x21b0); // 705ea5: push 0x21b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 705eaa: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705eac: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705eb1: test eax, eax
        if (R.zf) { pc = 0x705ed5; continue; } // 705eb3: je 0x705ed5
        pc = 0x705eb5; continue;
      case 0x705eb5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705eb5: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705eb8: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705ebb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705ec1: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705ec3: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705ec5: sete cl
        R.push((R.ecx >>> 0)); // 705ec8: push ecx
        R.push((R.edx >>> 0)); // 705ec9: push edx
        R.push((R.eax >>> 0)); // 705eca: push eax
        R.push(0x21b0); // 705ecb: push 0x21b0
        pc = 0x706c52; continue; // 705ed0: jmp 0x706c52
      case 0x705ed5:
        R.push(0x21b3); // 705ed5: push 0x21b3
        R.ecx = ((R.ebx >>> 0)) | 0; // 705eda: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705edc: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705ee1: test eax, eax
        if (R.zf) { pc = 0x705f05; continue; } // 705ee3: je 0x705f05
        pc = 0x705ee5; continue;
      case 0x705ee5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705ee5: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705ee8: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705eeb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705ef1: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705ef3: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705ef5: sete cl
        R.push((R.ecx >>> 0)); // 705ef8: push ecx
        R.push((R.edx >>> 0)); // 705ef9: push edx
        R.push((R.eax >>> 0)); // 705efa: push eax
        R.push(0x21b3); // 705efb: push 0x21b3
        pc = 0x706c52; continue; // 705f00: jmp 0x706c52
      case 0x705f05:
        R.push(0x21b4); // 705f05: push 0x21b4
        R.ecx = ((R.ebx >>> 0)) | 0; // 705f0a: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705f0c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705f11: test eax, eax
        if (R.zf) { pc = 0x705f35; continue; } // 705f13: je 0x705f35
        pc = 0x705f15; continue;
      case 0x705f15:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705f15: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705f18: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705f1b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705f21: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705f23: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705f25: sete cl
        R.push((R.ecx >>> 0)); // 705f28: push ecx
        R.push((R.edx >>> 0)); // 705f29: push edx
        R.push((R.eax >>> 0)); // 705f2a: push eax
        R.push(0x21b4); // 705f2b: push 0x21b4
        pc = 0x706c52; continue; // 705f30: jmp 0x706c52
      case 0x705f35:
        R.push(0x21b5); // 705f35: push 0x21b5
        R.ecx = ((R.ebx >>> 0)) | 0; // 705f3a: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705f3c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705f41: test eax, eax
        if (R.zf) { pc = 0x706c5d; continue; } // 705f43: je 0x706c5d
        pc = 0x705f49; continue;
      case 0x705f49:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705f49: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705f4c: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705f4f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705f55: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705f57: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705f59: sete cl
        R.push((R.ecx >>> 0)); // 705f5c: push ecx
        R.push((R.edx >>> 0)); // 705f5d: push edx
        R.push((R.eax >>> 0)); // 705f5e: push eax
        R.push(0x21b5); // 705f5f: push 0x21b5
        pc = 0x706c52; continue; // 705f64: jmp 0x706c52
      case 0x705f69:
        R.ecx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 705f69: mov ecx, dword ptr [esp + 0x6ac]
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 705f70: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 705f73: mov dword ptr [ecx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 705f76: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 705f7b: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705f7d: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 705f80: test al, al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705f82: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 705f88: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705f8a: sete dl
        R.push((R.edx >>> 0)); // 705f8d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705f8e: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 705f91: push edx
        R.push((R.eax >>> 0)); // 705f92: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705f93: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 705f96: push eax
        R.push((R.ecx >>> 0)); // 705f97: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 705f98: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2154); // 705f9e: push 0x2154
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 705fa3: call 0x6d6f70
        R.push(0x219f); // 705fa8: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 705fad: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705faf: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705fb4: test eax, eax
        if (R.zf) { pc = 0x705fd8; continue; } // 705fb6: je 0x705fd8
        pc = 0x705fb8; continue;
      case 0x705fb8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705fb8: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 705fbb: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 705fbe: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 705fc4: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 705fc6: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 705fc8: sete cl
        R.push((R.ecx >>> 0)); // 705fcb: push ecx
        R.push((R.edx >>> 0)); // 705fcc: push edx
        R.push((R.eax >>> 0)); // 705fcd: push eax
        R.push(0x219f); // 705fce: push 0x219f
        pc = 0x706c52; continue; // 705fd3: jmp 0x706c52
      case 0x705fd8:
        R.push(0x21a0); // 705fd8: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 705fdd: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705fdf: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705fe4: test eax, eax
        if (!R.zf) { pc = 0x706ab1; continue; } // 705fe6: jne 0x706ab1
        pc = 0x705fec; continue;
      case 0x705fec:
        R.push(0x21b0); // 705fec: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 705ff1: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 705ff3: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 705ff8: test eax, eax
        if (!R.zf) { pc = 0x706ae1; continue; } // 705ffa: jne 0x706ae1
        pc = 0x706000; continue;
      case 0x706000:
        R.push(0x21b3); // 706000: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 706005: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706007: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70600c: test eax, eax
        if (!R.zf) { pc = 0x706b11; continue; } // 70600e: jne 0x706b11
        pc = 0x706014; continue;
      case 0x706014:
        R.push(0x21b4); // 706014: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 706019: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70601b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706020: test eax, eax
        if (R.zf) { pc = 0x706b61; continue; } // 706022: je 0x706b61
        pc = 0x706028; continue;
      case 0x706028:
        pc = 0x706b41; continue; // 706028: jmp 0x706b41
      case 0x70602d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70602d: mov ecx, dword ptr [esi + 0x19e]
        R.fpush(R.m.s32(((R.ecx + 0x4782) | 0) >>> 0)); // 706033: fild dword ptr [ecx + 0x4782]
        R.fcom(R.st[0], 1680.0); R.fpop(); // 706039: fcomp qword ptr [0x96d810]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70603f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 706041: test ah, 0x41
        if (!R.zf) { pc = 0x706499; continue; } // 706044: jne 0x706499
        pc = 0x70604a; continue;
      case 0x70604a:
        R.sub(R.m.u16(((R.esp + 0x40) | 0) >>> 0), 0xff79, 16); // 70604a: cmp word ptr [esp + 0x40], 0xff79
        if (!R.cL) { pc = 0x70647e; continue; } // 706051: jge 0x70647e
        pc = 0x706057; continue;
      case 0x706057:
        R.sub(((R.edx >>> 0) & 0xff), 0x3a, 8); // 706057: cmp dl, 0x3a
        if (R.zf) { pc = 0x70647e; continue; } // 70605a: je 0x70647e
        pc = 0x706060; continue;
      case 0x706060:
        R.edi = (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) << 24 >> 24)) | 0; // 706060: movsx edi, byte ptr [esp + 0x6a8]
        R.eax = ((R.edi >>> 0)) | 0; // 706068: mov eax, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 70606a: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 70606d: add eax, 4
        R.push((R.eax >>> 0)); // 706070: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706071: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706076: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706079: test eax, eax
        if (R.zf) { pc = 0x70647e; continue; } // 70607b: je 0x70647e
        pc = 0x706081; continue;
      case 0x706081:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 706081: dec edi
        if (R.zf) { pc = 0x70631f; continue; } // 706082: je 0x70631f
        pc = 0x706088; continue;
      case 0x706088:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 706088: dec edi
        if (R.zf) { pc = 0x7060a6; continue; } // 706089: je 0x7060a6
        pc = 0x70608b; continue;
      case 0x70608b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70608b: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70608e: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706091: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706097: push 0
        R.push((R.ecx >>> 0)); // 706099: push ecx
        R.push((R.edx >>> 0)); // 70609a: push edx
        R.push((R.eax >>> 0)); // 70609b: push eax
        R.push(0x2132); // 70609c: push 0x2132
        pc = 0x706473; continue; // 7060a1: jmp 0x706473
      case 0x7060a6:
        R.push(0x2); // 7060a6: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7060a8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7060ad: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7060b0: test eax, eax
        if (R.zf) { pc = 0x70608b; continue; } // 7060b2: je 0x70608b
        pc = 0x7060b4; continue;
      case 0x7060b4:
        R.ebx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 7060b4: mov ebx, dword ptr [esp + 0x6ac]
        R.ecx = ((R.ebx >>> 0)) | 0; // 7060bb: mov ecx, ebx
        R.eax = (R.m.u32(((R.ebx + 0x2) | 0) >>> 0)) | 0; // 7060bd: mov eax, dword ptr [ebx + 2]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 7060c0: mov dword ptr [ebx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7060c3: call 0x68d1b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 7060c8: mov ecx, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 7060ca: mov edi, eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7060cc: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 7060d1: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7060d3: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7060d6: mov dl, byte ptr [edi + 0x2e]
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7060d9: mov ebp, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7060df: mov cl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 7060e2: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7060e4: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7060e6: sete al
        R.push((R.eax >>> 0)); // 7060e9: push eax
        R.push((R.ecx >>> 0)); // 7060ea: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8f7a) | 0) >>> 0)) | 0; // 7060eb: mov ecx, dword ptr [ebp + 0x8f7a]
        R.push((R.eax >>> 0)); // 7060f1: push eax
        R.push((R.edx >>> 0)); // 7060f2: push edx
        R.push((R.ebp >>> 0)); // 7060f3: push ebp
        R.push(0x2155); // 7060f4: push 0x2155
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 7060f9: call 0x6d6f70
        R.push(0x219f); // 7060fe: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 706103: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706105: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70610a: test eax, eax
        if (R.zf) { pc = 0x70612e; continue; } // 70610c: je 0x70612e
        pc = 0x70610e; continue;
      case 0x70610e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70610e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706111: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706114: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70611a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70611c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70611e: sete cl
        R.push((R.ecx >>> 0)); // 706121: push ecx
        R.push((R.edx >>> 0)); // 706122: push edx
        R.push((R.eax >>> 0)); // 706123: push eax
        R.push(0x219f); // 706124: push 0x219f
        pc = 0x706473; continue; // 706129: jmp 0x706473
      case 0x70612e:
        R.push(0x21a0); // 70612e: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 706133: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706135: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70613a: test eax, eax
        if (R.zf) { pc = 0x70615e; continue; } // 70613c: je 0x70615e
        pc = 0x70613e; continue;
      case 0x70613e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70613e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706141: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706144: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70614a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70614c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70614e: sete cl
        R.push((R.ecx >>> 0)); // 706151: push ecx
        R.push((R.edx >>> 0)); // 706152: push edx
        R.push((R.eax >>> 0)); // 706153: push eax
        R.push(0x21a0); // 706154: push 0x21a0
        pc = 0x706473; continue; // 706159: jmp 0x706473
      case 0x70615e:
        R.push(0x21b0); // 70615e: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 706163: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706165: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70616a: test eax, eax
        if (R.zf) { pc = 0x70618e; continue; } // 70616c: je 0x70618e
        pc = 0x70616e; continue;
      case 0x70616e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70616e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706171: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706174: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70617a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70617c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70617e: sete cl
        R.push((R.ecx >>> 0)); // 706181: push ecx
        R.push((R.edx >>> 0)); // 706182: push edx
        R.push((R.eax >>> 0)); // 706183: push eax
        R.push(0x21b0); // 706184: push 0x21b0
        pc = 0x706473; continue; // 706189: jmp 0x706473
      case 0x70618e:
        R.push(0x21b3); // 70618e: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 706193: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706195: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70619a: test eax, eax
        if (R.zf) { pc = 0x7061be; continue; } // 70619c: je 0x7061be
        pc = 0x70619e; continue;
      case 0x70619e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70619e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7061a1: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7061a4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7061aa: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7061ac: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7061ae: sete cl
        R.push((R.ecx >>> 0)); // 7061b1: push ecx
        R.push((R.edx >>> 0)); // 7061b2: push edx
        R.push((R.eax >>> 0)); // 7061b3: push eax
        R.push(0x21b3); // 7061b4: push 0x21b3
        pc = 0x706473; continue; // 7061b9: jmp 0x706473
      case 0x7061be:
        R.push(0x21b4); // 7061be: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 7061c3: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7061c5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7061ca: test eax, eax
        if (R.zf) { pc = 0x7061ee; continue; } // 7061cc: je 0x7061ee
        pc = 0x7061ce; continue;
      case 0x7061ce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7061ce: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7061d1: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7061d4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7061da: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7061dc: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7061de: sete cl
        R.push((R.ecx >>> 0)); // 7061e1: push ecx
        R.push((R.edx >>> 0)); // 7061e2: push edx
        R.push((R.eax >>> 0)); // 7061e3: push eax
        R.push(0x21b4); // 7061e4: push 0x21b4
        pc = 0x706473; continue; // 7061e9: jmp 0x706473
      case 0x7061ee:
        R.push(0x21b5); // 7061ee: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 7061f3: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7061f5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7061fa: test eax, eax
        if (!R.zf) { pc = 0x706458; continue; } // 7061fc: jne 0x706458
        pc = 0x706202; continue;
      case 0x706202:
        R.push(0x219f); // 706202: push 0x219f
        R.ecx = ((R.ebx >>> 0)) | 0; // 706207: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706209: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70620e: test eax, eax
        if (R.zf) { pc = 0x706232; continue; } // 706210: je 0x706232
        pc = 0x706212; continue;
      case 0x706212:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706212: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706215: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706218: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70621e: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706220: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706222: sete cl
        R.push((R.ecx >>> 0)); // 706225: push ecx
        R.push((R.edx >>> 0)); // 706226: push edx
        R.push((R.eax >>> 0)); // 706227: push eax
        R.push(0x219f); // 706228: push 0x219f
        pc = 0x706473; continue; // 70622d: jmp 0x706473
      case 0x706232:
        R.push(0x21a0); // 706232: push 0x21a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 706237: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706239: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70623e: test eax, eax
        if (R.zf) { pc = 0x706262; continue; } // 706240: je 0x706262
        pc = 0x706242; continue;
      case 0x706242:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706242: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706245: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706248: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70624e: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706250: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706252: sete cl
        R.push((R.ecx >>> 0)); // 706255: push ecx
        R.push((R.edx >>> 0)); // 706256: push edx
        R.push((R.eax >>> 0)); // 706257: push eax
        R.push(0x21a0); // 706258: push 0x21a0
        pc = 0x706473; continue; // 70625d: jmp 0x706473
      case 0x706262:
        R.push(0x21b0); // 706262: push 0x21b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 706267: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706269: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70626e: test eax, eax
        if (R.zf) { pc = 0x706292; continue; } // 706270: je 0x706292
        pc = 0x706272; continue;
      case 0x706272:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706272: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706275: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706278: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70627e: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706280: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706282: sete cl
        R.push((R.ecx >>> 0)); // 706285: push ecx
        R.push((R.edx >>> 0)); // 706286: push edx
        R.push((R.eax >>> 0)); // 706287: push eax
        R.push(0x21b0); // 706288: push 0x21b0
        pc = 0x706473; continue; // 70628d: jmp 0x706473
      case 0x706292:
        R.push(0x21b3); // 706292: push 0x21b3
        R.ecx = ((R.ebx >>> 0)) | 0; // 706297: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706299: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70629e: test eax, eax
        if (R.zf) { pc = 0x7062c2; continue; } // 7062a0: je 0x7062c2
        pc = 0x7062a2; continue;
      case 0x7062a2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7062a2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7062a5: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7062a8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7062ae: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7062b0: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7062b2: sete cl
        R.push((R.ecx >>> 0)); // 7062b5: push ecx
        R.push((R.edx >>> 0)); // 7062b6: push edx
        R.push((R.eax >>> 0)); // 7062b7: push eax
        R.push(0x21b3); // 7062b8: push 0x21b3
        pc = 0x706473; continue; // 7062bd: jmp 0x706473
      case 0x7062c2:
        R.push(0x21b4); // 7062c2: push 0x21b4
        R.ecx = ((R.ebx >>> 0)) | 0; // 7062c7: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7062c9: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7062ce: test eax, eax
        if (R.zf) { pc = 0x7062f2; continue; } // 7062d0: je 0x7062f2
        pc = 0x7062d2; continue;
      case 0x7062d2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7062d2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7062d5: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7062d8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7062de: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7062e0: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7062e2: sete cl
        R.push((R.ecx >>> 0)); // 7062e5: push ecx
        R.push((R.edx >>> 0)); // 7062e6: push edx
        R.push((R.eax >>> 0)); // 7062e7: push eax
        R.push(0x21b4); // 7062e8: push 0x21b4
        pc = 0x706473; continue; // 7062ed: jmp 0x706473
      case 0x7062f2:
        R.push(0x21b5); // 7062f2: push 0x21b5
        R.ecx = ((R.ebx >>> 0)) | 0; // 7062f7: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7062f9: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7062fe: test eax, eax
        if (R.zf) { pc = 0x70647e; continue; } // 706300: je 0x70647e
        pc = 0x706306; continue;
      case 0x706306:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706306: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706309: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70630f: mov dl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 706312: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706314: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706316: sete cl
        R.push((R.ecx >>> 0)); // 706319: push ecx
        pc = 0x70646c; continue; // 70631a: jmp 0x70646c
      case 0x70631f:
        R.ecx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 70631f: mov ecx, dword ptr [esp + 0x6ac]
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 706326: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 706329: mov dword ptr [ecx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 70632c: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 706331: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706333: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706336: test al, al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706338: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70633e: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706340: sete dl
        R.push((R.edx >>> 0)); // 706343: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706344: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 706347: push edx
        R.push((R.eax >>> 0)); // 706348: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706349: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 70634c: push eax
        R.push((R.ecx >>> 0)); // 70634d: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70634e: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2154); // 706354: push 0x2154
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 706359: call 0x6d6f70
        R.push(0x219f); // 70635e: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 706363: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706365: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70636a: test eax, eax
        if (R.zf) { pc = 0x70638e; continue; } // 70636c: je 0x70638e
        pc = 0x70636e; continue;
      case 0x70636e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70636e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706371: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706374: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70637a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70637c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70637e: sete cl
        R.push((R.ecx >>> 0)); // 706381: push ecx
        R.push((R.edx >>> 0)); // 706382: push edx
        R.push((R.eax >>> 0)); // 706383: push eax
        R.push(0x219f); // 706384: push 0x219f
        pc = 0x706473; continue; // 706389: jmp 0x706473
      case 0x70638e:
        R.push(0x21a0); // 70638e: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 706393: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706395: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70639a: test eax, eax
        if (R.zf) { pc = 0x7063be; continue; } // 70639c: je 0x7063be
        pc = 0x70639e; continue;
      case 0x70639e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70639e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7063a1: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7063a4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7063aa: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7063ac: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7063ae: sete cl
        R.push((R.ecx >>> 0)); // 7063b1: push ecx
        R.push((R.edx >>> 0)); // 7063b2: push edx
        R.push((R.eax >>> 0)); // 7063b3: push eax
        R.push(0x21a0); // 7063b4: push 0x21a0
        pc = 0x706473; continue; // 7063b9: jmp 0x706473
      case 0x7063be:
        R.push(0x21b0); // 7063be: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 7063c3: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7063c5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7063ca: test eax, eax
        if (R.zf) { pc = 0x7063ee; continue; } // 7063cc: je 0x7063ee
        pc = 0x7063ce; continue;
      case 0x7063ce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7063ce: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7063d1: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7063d4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7063da: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7063dc: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7063de: sete cl
        R.push((R.ecx >>> 0)); // 7063e1: push ecx
        R.push((R.edx >>> 0)); // 7063e2: push edx
        R.push((R.eax >>> 0)); // 7063e3: push eax
        R.push(0x21b0); // 7063e4: push 0x21b0
        pc = 0x706473; continue; // 7063e9: jmp 0x706473
      case 0x7063ee:
        R.push(0x21b3); // 7063ee: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 7063f3: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7063f5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7063fa: test eax, eax
        if (R.zf) { pc = 0x70641b; continue; } // 7063fc: je 0x70641b
        pc = 0x7063fe; continue;
      case 0x7063fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7063fe: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706401: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706404: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70640a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70640c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70640e: sete cl
        R.push((R.ecx >>> 0)); // 706411: push ecx
        R.push((R.edx >>> 0)); // 706412: push edx
        R.push((R.eax >>> 0)); // 706413: push eax
        R.push(0x21b3); // 706414: push 0x21b3
        pc = 0x706473; continue; // 706419: jmp 0x706473
      case 0x70641b:
        R.push(0x21b4); // 70641b: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 706420: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706422: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706427: test eax, eax
        if (R.zf) { pc = 0x706448; continue; } // 706429: je 0x706448
        pc = 0x70642b; continue;
      case 0x70642b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70642b: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70642e: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706431: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706437: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706439: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70643b: sete cl
        R.push((R.ecx >>> 0)); // 70643e: push ecx
        R.push((R.edx >>> 0)); // 70643f: push edx
        R.push((R.eax >>> 0)); // 706440: push eax
        R.push(0x21b4); // 706441: push 0x21b4
        pc = 0x706473; continue; // 706446: jmp 0x706473
      case 0x706448:
        R.push(0x21b5); // 706448: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 70644d: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70644f: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706454: test eax, eax
        if (R.zf) { pc = 0x70647e; continue; } // 706456: je 0x70647e
        pc = 0x706458; continue;
      case 0x706458:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706458: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70645b: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706461: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 706464: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706466: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706468: sete cl
        R.push((R.ecx >>> 0)); // 70646b: push ecx
        pc = 0x70646c; continue;
      case 0x70646c:
        R.push((R.edx >>> 0)); // 70646c: push edx
        R.push((R.eax >>> 0)); // 70646d: push eax
        R.push(0x21b5); // 70646e: push 0x21b5
        pc = 0x706473; continue;
      case 0x706473:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 706473: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 706479: call 0x7002f0
        pc = 0x70647e; continue;
      case 0x70647e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70647e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706481: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706484: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70648a: push 0
        R.push((R.ecx >>> 0)); // 70648c: push ecx
        R.push((R.edx >>> 0)); // 70648d: push edx
        R.push((R.eax >>> 0)); // 70648e: push eax
        R.push(0x201f); // 70648f: push 0x201f
        pc = 0x706c52; continue; // 706494: jmp 0x706c52
      case 0x706499:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x39) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 706499: mov di, word ptr [esi + 0x39]
        R.sub(((R.edi >>> 0) & 0xffff), 0x15e, 16); // 70649d: cmp di, 0x15e
        if (R.cLE) { pc = 0x7064a9; continue; } // 7064a2: jle 0x7064a9
        pc = 0x7064a4; continue;
      case 0x7064a4:
        R.sub(((R.edx >>> 0) & 0xff), 0x3a, 8); // 7064a4: cmp dl, 0x3a
        if (!R.zf) { pc = 0x7064bd; continue; } // 7064a7: jne 0x7064bd
        pc = 0x7064a9; continue;
      case 0x7064a9:
        R.sub(((R.edi >>> 0) & 0xffff), 0xaf, 16); // 7064a9: cmp di, 0xaf
        if (R.cLE) { pc = 0x706540; continue; } // 7064ae: jle 0x706540
        pc = 0x7064b4; continue;
      case 0x7064b4:
        R.sub(((R.edx >>> 0) & 0xff), 0x3a, 8); // 7064b4: cmp dl, 0x3a
        if (!R.zf) { pc = 0x706540; continue; } // 7064b7: jne 0x706540
        pc = 0x7064bd; continue;
      case 0x7064bd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7064bd: mov al, byte ptr [esi + 0xc]
        R.edx = ((R.eax >>> 0)) | 0; // 7064c0: mov edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 7064c2: sub al, 2
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 7064c4: and edx, 0xff
        R.push((R.edx >>> 0)); // 7064ca: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7064cb: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7064ce: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 7064d0: sbb eax, eax
        R.push((R.edx >>> 0)); // 7064d2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7064d3: mov dl, byte ptr [esi + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 7064d6: and al, 0xfe
        R.push((R.edx >>> 0)); // 7064d8: push edx
        R.eax = (R.add((R.eax >>> 0), 0x1fdf, 32)) | 0; // 7064d9: add eax, 0x1fdf
        R.push((R.ecx >>> 0)); // 7064de: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 7064df: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push((R.eax >>> 0)); // 7064e5: push eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7064e6: call 0x7002f0
        R.push(0x219e); // 7064eb: push 0x219e
        R.ecx = ((R.esi >>> 0)) | 0; // 7064f0: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7064f2: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7064f7: test eax, eax
        if (!R.zf) { pc = 0x706bc4; continue; } // 7064f9: jne 0x706bc4
        pc = 0x7064ff; continue;
      case 0x7064ff:
        R.push(0x21b1); // 7064ff: push 0x21b1
        R.ecx = ((R.esi >>> 0)) | 0; // 706504: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706506: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70650b: test eax, eax
        if (!R.zf) { pc = 0x706bec; continue; } // 70650d: jne 0x706bec
        pc = 0x706513; continue;
      case 0x706513:
        R.push(0x21b2); // 706513: push 0x21b2
        R.ecx = ((R.esi >>> 0)) | 0; // 706518: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70651a: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70651f: test eax, eax
        if (!R.zf) { pc = 0x706c14; continue; } // 706521: jne 0x706c14
        pc = 0x706527; continue;
      case 0x706527:
        R.push(0x21b7); // 706527: push 0x21b7
        R.ecx = ((R.esi >>> 0)) | 0; // 70652c: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70652e: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706533: test eax, eax
        if (R.zf) { pc = 0x706c5d; continue; } // 706535: je 0x706c5d
        pc = 0x70653b; continue;
      case 0x70653b:
        pc = 0x706c3c; continue; // 70653b: jmp 0x706c3c
      case 0x706540:
        R.sub(((R.edi >>> 0) & 0xffff), 0xfa, 16); // 706540: cmp di, 0xfa
        if (!R.cLE) { pc = 0x706b95; continue; } // 706545: jg 0x706b95
        pc = 0x70654b; continue;
      case 0x70654b:
        R.sub(((R.edx >>> 0) & 0xff), 0x3a, 8); // 70654b: cmp dl, 0x3a
        if (R.zf) { pc = 0x706b95; continue; } // 70654e: je 0x706b95
        pc = 0x706554; continue;
      case 0x706554:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706554: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706558: test al, al
        if (R.zf) { pc = 0x706735; continue; } // 70655a: je 0x706735
        pc = 0x706560; continue;
      case 0x706560:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706560: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706564: test al, al
        if (!R.zf) { pc = 0x706735; continue; } // 706566: jne 0x706735
        pc = 0x70656c; continue;
      case 0x70656c:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 70656c: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 706572: test ecx, ecx
        if (R.zf) { pc = 0x706735; continue; } // 706574: je 0x706735
        pc = 0x70657a; continue;
      case 0x70657a:
        R.push((R.ebx >>> 0)); // 70657a: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70657b: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 706580: cmp ax, 1
        if (!R.zf) { pc = 0x706735; continue; } // 706584: jne 0x706735
        pc = 0x70658a; continue;
      case 0x70658a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70658a: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70658e: cmp al, 5
        if (R.zf) { pc = 0x706735; continue; } // 706590: je 0x706735
        pc = 0x706596; continue;
      case 0x706596:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 706596: cmp al, 6
        if (R.zf) { pc = 0x706735; continue; } // 706598: je 0x706735
        pc = 0x70659e; continue;
      case 0x70659e:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 70659e: cmp al, 7
        if (R.zf) { pc = 0x706735; continue; } // 7065a0: je 0x706735
        pc = 0x7065a6; continue;
      case 0x7065a6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7065a6: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7065a9: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7065ac: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7065b2: push 0
        R.push((R.ecx >>> 0)); // 7065b4: push ecx
        R.push((R.edx >>> 0)); // 7065b5: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7065b6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7065bc: push eax
        R.push(0x20d5); // 7065bd: push 0x20d5
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7065c2: call 0x7002f0
        R.sub(R.m.u16(((R.esp + 0x40) | 0) >>> 0), 0xff79, 16); // 7065c7: cmp word ptr [esp + 0x40], 0xff79
        if (!R.cL) { pc = 0x706c5d; continue; } // 7065ce: jge 0x706c5d
        pc = 0x7065d4; continue;
      case 0x7065d4:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x3a, 8); // 7065d4: cmp byte ptr [esp + 0x698], 0x3a
        if (R.zf) { pc = 0x706c5d; continue; } // 7065dc: je 0x706c5d
        pc = 0x7065e2; continue;
      case 0x7065e2:
        R.edi = (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) << 24 >> 24)) | 0; // 7065e2: movsx edi, byte ptr [esp + 0x6a8]
        R.eax = ((R.edi >>> 0)) | 0; // 7065ea: mov eax, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 7065ec: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7065ef: add eax, 4
        R.push((R.eax >>> 0)); // 7065f2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7065f3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7065f8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7065fb: test eax, eax
        if (R.zf) { pc = 0x706c5d; continue; } // 7065fd: je 0x706c5d
        pc = 0x706603; continue;
      case 0x706603:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 706603: dec edi
        if (R.zf) { pc = 0x706a32; continue; } // 706604: je 0x706a32
        pc = 0x70660a; continue;
      case 0x70660a:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 70660a: dec edi
        if (!R.zf) { pc = 0x70677b; continue; } // 70660b: jne 0x70677b
        pc = 0x706611; continue;
      case 0x706611:
        R.push(0x2); // 706611: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706613: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706618: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70661b: test eax, eax
        if (R.zf) { pc = 0x70677b; continue; } // 70661d: je 0x70677b
        pc = 0x706623; continue;
      case 0x706623:
        R.ebx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 706623: mov ebx, dword ptr [esp + 0x6ac]
        R.ecx = ((R.ebx >>> 0)) | 0; // 70662a: mov ecx, ebx
        R.eax = (R.m.u32(((R.ebx + 0x2) | 0) >>> 0)) | 0; // 70662c: mov eax, dword ptr [ebx + 2]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 70662f: mov dword ptr [ebx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 706632: call 0x68d1b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 706637: mov ecx, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 706639: mov edi, eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 70663b: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 706640: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706642: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706645: mov dl, byte ptr [edi + 0x2e]
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706648: mov ebp, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70664e: mov cl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 706651: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706653: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706655: sete al
        R.push((R.eax >>> 0)); // 706658: push eax
        R.push((R.ecx >>> 0)); // 706659: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8f7a) | 0) >>> 0)) | 0; // 70665a: mov ecx, dword ptr [ebp + 0x8f7a]
        R.push((R.eax >>> 0)); // 706660: push eax
        R.push((R.edx >>> 0)); // 706661: push edx
        R.push((R.ebp >>> 0)); // 706662: push ebp
        R.push(0x2155); // 706663: push 0x2155
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 706668: call 0x6d6f70
        R.push(0x219f); // 70666d: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 706672: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706674: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706679: test eax, eax
        if (R.zf) { pc = 0x70669d; continue; } // 70667b: je 0x70669d
        pc = 0x70667d; continue;
      case 0x70667d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70667d: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706680: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706683: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706689: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70668b: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70668d: sete cl
        R.push((R.ecx >>> 0)); // 706690: push ecx
        R.push((R.edx >>> 0)); // 706691: push edx
        R.push((R.eax >>> 0)); // 706692: push eax
        R.push(0x219f); // 706693: push 0x219f
        pc = 0x706c52; continue; // 706698: jmp 0x706c52
      case 0x70669d:
        R.push(0x21a0); // 70669d: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 7066a2: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7066a4: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7066a9: test eax, eax
        if (!R.zf) { pc = 0x706ab1; continue; } // 7066ab: jne 0x706ab1
        pc = 0x7066b1; continue;
      case 0x7066b1:
        R.push(0x21b0); // 7066b1: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 7066b6: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7066b8: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7066bd: test eax, eax
        if (!R.zf) { pc = 0x706ae1; continue; } // 7066bf: jne 0x706ae1
        pc = 0x7066c5; continue;
      case 0x7066c5:
        R.push(0x21b3); // 7066c5: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 7066ca: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7066cc: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7066d1: test eax, eax
        if (!R.zf) { pc = 0x706b11; continue; } // 7066d3: jne 0x706b11
        pc = 0x7066d9; continue;
      case 0x7066d9:
        R.push(0x21b4); // 7066d9: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 7066de: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7066e0: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7066e5: test eax, eax
        if (!R.zf) { pc = 0x706b41; continue; } // 7066e7: jne 0x706b41
        pc = 0x7066ed; continue;
      case 0x7066ed:
        R.push(0x21b5); // 7066ed: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 7066f2: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7066f4: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7066f9: test eax, eax
        if (!R.zf) { pc = 0x706b75; continue; } // 7066fb: jne 0x706b75
        pc = 0x706701; continue;
      case 0x706701:
        R.push(0x219f); // 706701: push 0x219f
        R.ecx = ((R.ebx >>> 0)) | 0; // 706706: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706708: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70670d: test eax, eax
        if (R.zf) { pc = 0x705e75; continue; } // 70670f: je 0x705e75
        pc = 0x706715; continue;
      case 0x706715:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706715: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706718: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70671b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706721: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706723: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706725: sete cl
        R.push((R.ecx >>> 0)); // 706728: push ecx
        R.push((R.edx >>> 0)); // 706729: push edx
        R.push((R.eax >>> 0)); // 70672a: push eax
        R.push(0x219f); // 70672b: push 0x219f
        pc = 0x706c52; continue; // 706730: jmp 0x706c52
      case 0x706735:
        R.sub(R.m.u16(((R.esp + 0x40) | 0) >>> 0), 0xff79, 16); // 706735: cmp word ptr [esp + 0x40], 0xff79
        if (!R.cL) { pc = 0x706c5d; continue; } // 70673c: jge 0x706c5d
        pc = 0x706742; continue;
      case 0x706742:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x3a, 8); // 706742: cmp byte ptr [esp + 0x698], 0x3a
        if (R.zf) { pc = 0x706c5d; continue; } // 70674a: je 0x706c5d
        pc = 0x706750; continue;
      case 0x706750:
        R.edi = (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) << 24 >> 24)) | 0; // 706750: movsx edi, byte ptr [esp + 0x6a8]
        R.eax = ((R.edi >>> 0)) | 0; // 706758: mov eax, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 70675a: imul eax, edi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 70675d: add eax, 4
        R.push((R.eax >>> 0)); // 706760: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706761: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706766: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706769: test eax, eax
        if (R.zf) { pc = 0x706c5d; continue; } // 70676b: je 0x706c5d
        pc = 0x706771; continue;
      case 0x706771:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 706771: dec edi
        if (R.zf) { pc = 0x706a32; continue; } // 706772: je 0x706a32
        pc = 0x706778; continue;
      case 0x706778:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 706778: dec edi
        if (R.zf) { pc = 0x706796; continue; } // 706779: je 0x706796
        pc = 0x70677b; continue;
      case 0x70677b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70677b: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70677e: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706781: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706787: push 0
        R.push((R.ecx >>> 0)); // 706789: push ecx
        R.push((R.edx >>> 0)); // 70678a: push edx
        R.push((R.eax >>> 0)); // 70678b: push eax
        R.push(0x2132); // 70678c: push 0x2132
        pc = 0x706c52; continue; // 706791: jmp 0x706c52
      case 0x706796:
        R.push(0x2); // 706796: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706798: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70679d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7067a0: test eax, eax
        if (R.zf) { pc = 0x70677b; continue; } // 7067a2: je 0x70677b
        pc = 0x7067a4; continue;
      case 0x7067a4:
        R.ebx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 7067a4: mov ebx, dword ptr [esp + 0x6ac]
        R.ecx = ((R.ebx >>> 0)) | 0; // 7067ab: mov ecx, ebx
        R.eax = (R.m.u32(((R.ebx + 0x2) | 0) >>> 0)) | 0; // 7067ad: mov eax, dword ptr [ebx + 2]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 7067b0: mov dword ptr [ebx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7067b3: call 0x68d1b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 7067b8: mov ecx, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 7067ba: mov edi, eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7067bc: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 7067c1: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7067c3: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7067c6: mov dl, byte ptr [edi + 0x2e]
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7067c9: mov ebp, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7067cf: mov cl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 7067d2: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7067d4: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7067d6: sete al
        R.push((R.eax >>> 0)); // 7067d9: push eax
        R.push((R.ecx >>> 0)); // 7067da: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8f7a) | 0) >>> 0)) | 0; // 7067db: mov ecx, dword ptr [ebp + 0x8f7a]
        R.push((R.eax >>> 0)); // 7067e1: push eax
        R.push((R.edx >>> 0)); // 7067e2: push edx
        R.push((R.ebp >>> 0)); // 7067e3: push ebp
        R.push(0x2155); // 7067e4: push 0x2155
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 7067e9: call 0x6d6f70
        R.push(0x219f); // 7067ee: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 7067f3: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7067f5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7067fa: test eax, eax
        if (R.zf) { pc = 0x70681e; continue; } // 7067fc: je 0x70681e
        pc = 0x7067fe; continue;
      case 0x7067fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7067fe: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706801: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706804: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70680a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70680c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70680e: sete cl
        R.push((R.ecx >>> 0)); // 706811: push ecx
        R.push((R.edx >>> 0)); // 706812: push edx
        R.push((R.eax >>> 0)); // 706813: push eax
        R.push(0x219f); // 706814: push 0x219f
        pc = 0x706c52; continue; // 706819: jmp 0x706c52
      case 0x70681e:
        R.push(0x21a0); // 70681e: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 706823: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706825: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70682a: test eax, eax
        if (R.zf) { pc = 0x70684e; continue; } // 70682c: je 0x70684e
        pc = 0x70682e; continue;
      case 0x70682e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70682e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706831: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706834: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70683a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70683c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70683e: sete cl
        R.push((R.ecx >>> 0)); // 706841: push ecx
        R.push((R.edx >>> 0)); // 706842: push edx
        R.push((R.eax >>> 0)); // 706843: push eax
        R.push(0x21a0); // 706844: push 0x21a0
        pc = 0x706c52; continue; // 706849: jmp 0x706c52
      case 0x70684e:
        R.push(0x21b0); // 70684e: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 706853: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706855: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70685a: test eax, eax
        if (R.zf) { pc = 0x70687e; continue; } // 70685c: je 0x70687e
        pc = 0x70685e; continue;
      case 0x70685e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70685e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706861: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706864: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70686a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70686c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70686e: sete cl
        R.push((R.ecx >>> 0)); // 706871: push ecx
        R.push((R.edx >>> 0)); // 706872: push edx
        R.push((R.eax >>> 0)); // 706873: push eax
        R.push(0x21b0); // 706874: push 0x21b0
        pc = 0x706c52; continue; // 706879: jmp 0x706c52
      case 0x70687e:
        R.push(0x21b3); // 70687e: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 706883: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706885: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70688a: test eax, eax
        if (R.zf) { pc = 0x7068ae; continue; } // 70688c: je 0x7068ae
        pc = 0x70688e; continue;
      case 0x70688e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70688e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706891: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706894: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70689a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70689c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70689e: sete cl
        R.push((R.ecx >>> 0)); // 7068a1: push ecx
        R.push((R.edx >>> 0)); // 7068a2: push edx
        R.push((R.eax >>> 0)); // 7068a3: push eax
        R.push(0x21b3); // 7068a4: push 0x21b3
        pc = 0x706c52; continue; // 7068a9: jmp 0x706c52
      case 0x7068ae:
        R.push(0x21b4); // 7068ae: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 7068b3: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7068b5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7068ba: test eax, eax
        if (R.zf) { pc = 0x7068de; continue; } // 7068bc: je 0x7068de
        pc = 0x7068be; continue;
      case 0x7068be:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7068be: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7068c1: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7068c4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7068ca: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7068cc: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7068ce: sete cl
        R.push((R.ecx >>> 0)); // 7068d1: push ecx
        R.push((R.edx >>> 0)); // 7068d2: push edx
        R.push((R.eax >>> 0)); // 7068d3: push eax
        R.push(0x21b4); // 7068d4: push 0x21b4
        pc = 0x706c52; continue; // 7068d9: jmp 0x706c52
      case 0x7068de:
        R.push(0x21b5); // 7068de: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 7068e3: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7068e5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7068ea: test eax, eax
        if (R.zf) { pc = 0x70690e; continue; } // 7068ec: je 0x70690e
        pc = 0x7068ee; continue;
      case 0x7068ee:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7068ee: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7068f1: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7068f4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7068fa: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7068fc: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7068fe: sete cl
        R.push((R.ecx >>> 0)); // 706901: push ecx
        R.push((R.edx >>> 0)); // 706902: push edx
        R.push((R.eax >>> 0)); // 706903: push eax
        R.push(0x21b5); // 706904: push 0x21b5
        pc = 0x706c52; continue; // 706909: jmp 0x706c52
      case 0x70690e:
        R.push(0x219f); // 70690e: push 0x219f
        R.ecx = ((R.ebx >>> 0)) | 0; // 706913: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706915: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70691a: test eax, eax
        if (R.zf) { pc = 0x70693e; continue; } // 70691c: je 0x70693e
        pc = 0x70691e; continue;
      case 0x70691e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70691e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706921: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706924: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70692a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70692c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70692e: sete cl
        R.push((R.ecx >>> 0)); // 706931: push ecx
        R.push((R.edx >>> 0)); // 706932: push edx
        R.push((R.eax >>> 0)); // 706933: push eax
        R.push(0x219f); // 706934: push 0x219f
        pc = 0x706c52; continue; // 706939: jmp 0x706c52
      case 0x70693e:
        R.push(0x21a0); // 70693e: push 0x21a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 706943: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706945: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70694a: test eax, eax
        if (R.zf) { pc = 0x70696e; continue; } // 70694c: je 0x70696e
        pc = 0x70694e; continue;
      case 0x70694e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70694e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706951: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706954: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70695a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70695c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70695e: sete cl
        R.push((R.ecx >>> 0)); // 706961: push ecx
        R.push((R.edx >>> 0)); // 706962: push edx
        R.push((R.eax >>> 0)); // 706963: push eax
        R.push(0x21a0); // 706964: push 0x21a0
        pc = 0x706c52; continue; // 706969: jmp 0x706c52
      case 0x70696e:
        R.push(0x21b0); // 70696e: push 0x21b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 706973: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706975: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70697a: test eax, eax
        if (R.zf) { pc = 0x70699e; continue; } // 70697c: je 0x70699e
        pc = 0x70697e; continue;
      case 0x70697e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70697e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706981: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706984: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70698a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70698c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70698e: sete cl
        R.push((R.ecx >>> 0)); // 706991: push ecx
        R.push((R.edx >>> 0)); // 706992: push edx
        R.push((R.eax >>> 0)); // 706993: push eax
        R.push(0x21b0); // 706994: push 0x21b0
        pc = 0x706c52; continue; // 706999: jmp 0x706c52
      case 0x70699e:
        R.push(0x21b3); // 70699e: push 0x21b3
        R.ecx = ((R.ebx >>> 0)) | 0; // 7069a3: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7069a5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7069aa: test eax, eax
        if (R.zf) { pc = 0x7069ce; continue; } // 7069ac: je 0x7069ce
        pc = 0x7069ae; continue;
      case 0x7069ae:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7069ae: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7069b1: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7069b4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7069ba: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7069bc: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7069be: sete cl
        R.push((R.ecx >>> 0)); // 7069c1: push ecx
        R.push((R.edx >>> 0)); // 7069c2: push edx
        R.push((R.eax >>> 0)); // 7069c3: push eax
        R.push(0x21b3); // 7069c4: push 0x21b3
        pc = 0x706c52; continue; // 7069c9: jmp 0x706c52
      case 0x7069ce:
        R.push(0x21b4); // 7069ce: push 0x21b4
        R.ecx = ((R.ebx >>> 0)) | 0; // 7069d3: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7069d5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7069da: test eax, eax
        if (R.zf) { pc = 0x7069fe; continue; } // 7069dc: je 0x7069fe
        pc = 0x7069de; continue;
      case 0x7069de:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7069de: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7069e1: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7069e4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7069ea: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7069ec: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7069ee: sete cl
        R.push((R.ecx >>> 0)); // 7069f1: push ecx
        R.push((R.edx >>> 0)); // 7069f2: push edx
        R.push((R.eax >>> 0)); // 7069f3: push eax
        R.push(0x21b4); // 7069f4: push 0x21b4
        pc = 0x706c52; continue; // 7069f9: jmp 0x706c52
      case 0x7069fe:
        R.push(0x21b5); // 7069fe: push 0x21b5
        R.ecx = ((R.ebx >>> 0)) | 0; // 706a03: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706a05: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706a0a: test eax, eax
        if (R.zf) { pc = 0x706c5d; continue; } // 706a0c: je 0x706c5d
        pc = 0x706a12; continue;
      case 0x706a12:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706a12: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706a15: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706a18: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706a1e: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706a20: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706a22: sete cl
        R.push((R.ecx >>> 0)); // 706a25: push ecx
        R.push((R.edx >>> 0)); // 706a26: push edx
        R.push((R.eax >>> 0)); // 706a27: push eax
        R.push(0x21b5); // 706a28: push 0x21b5
        pc = 0x706c52; continue; // 706a2d: jmp 0x706c52
      case 0x706a32:
        R.ecx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 706a32: mov ecx, dword ptr [esp + 0x6ac]
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 706a39: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 706a3c: mov dword ptr [ecx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 706a3f: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 706a44: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706a46: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706a49: test al, al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706a4b: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 706a51: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706a53: sete dl
        R.push((R.edx >>> 0)); // 706a56: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706a57: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 706a5a: push edx
        R.push((R.eax >>> 0)); // 706a5b: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706a5c: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 706a5f: push eax
        R.push((R.ecx >>> 0)); // 706a60: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 706a61: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2154); // 706a67: push 0x2154
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 706a6c: call 0x6d6f70
        R.push(0x219f); // 706a71: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 706a76: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706a78: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706a7d: test eax, eax
        if (R.zf) { pc = 0x706aa1; continue; } // 706a7f: je 0x706aa1
        pc = 0x706a81; continue;
      case 0x706a81:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706a81: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706a84: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706a87: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706a8d: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706a8f: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706a91: sete cl
        R.push((R.ecx >>> 0)); // 706a94: push ecx
        R.push((R.edx >>> 0)); // 706a95: push edx
        R.push((R.eax >>> 0)); // 706a96: push eax
        R.push(0x219f); // 706a97: push 0x219f
        pc = 0x706c52; continue; // 706a9c: jmp 0x706c52
      case 0x706aa1:
        R.push(0x21a0); // 706aa1: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 706aa6: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706aa8: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706aad: test eax, eax
        if (R.zf) { pc = 0x706ad1; continue; } // 706aaf: je 0x706ad1
        pc = 0x706ab1; continue;
      case 0x706ab1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706ab1: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706ab4: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706ab7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706abd: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706abf: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706ac1: sete cl
        R.push((R.ecx >>> 0)); // 706ac4: push ecx
        R.push((R.edx >>> 0)); // 706ac5: push edx
        R.push((R.eax >>> 0)); // 706ac6: push eax
        R.push(0x21a0); // 706ac7: push 0x21a0
        pc = 0x706c52; continue; // 706acc: jmp 0x706c52
      case 0x706ad1:
        R.push(0x21b0); // 706ad1: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 706ad6: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706ad8: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706add: test eax, eax
        if (R.zf) { pc = 0x706b01; continue; } // 706adf: je 0x706b01
        pc = 0x706ae1; continue;
      case 0x706ae1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706ae1: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706ae4: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706ae7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706aed: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706aef: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706af1: sete cl
        R.push((R.ecx >>> 0)); // 706af4: push ecx
        R.push((R.edx >>> 0)); // 706af5: push edx
        R.push((R.eax >>> 0)); // 706af6: push eax
        R.push(0x21b0); // 706af7: push 0x21b0
        pc = 0x706c52; continue; // 706afc: jmp 0x706c52
      case 0x706b01:
        R.push(0x21b3); // 706b01: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 706b06: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706b08: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706b0d: test eax, eax
        if (R.zf) { pc = 0x706b31; continue; } // 706b0f: je 0x706b31
        pc = 0x706b11; continue;
      case 0x706b11:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706b11: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706b14: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706b17: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706b1d: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706b1f: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706b21: sete cl
        R.push((R.ecx >>> 0)); // 706b24: push ecx
        R.push((R.edx >>> 0)); // 706b25: push edx
        R.push((R.eax >>> 0)); // 706b26: push eax
        R.push(0x21b3); // 706b27: push 0x21b3
        pc = 0x706c52; continue; // 706b2c: jmp 0x706c52
      case 0x706b31:
        R.push(0x21b4); // 706b31: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 706b36: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706b38: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706b3d: test eax, eax
        if (R.zf) { pc = 0x706b61; continue; } // 706b3f: je 0x706b61
        pc = 0x706b41; continue;
      case 0x706b41:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706b41: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706b44: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706b47: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706b4d: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706b4f: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706b51: sete cl
        R.push((R.ecx >>> 0)); // 706b54: push ecx
        R.push((R.edx >>> 0)); // 706b55: push edx
        R.push((R.eax >>> 0)); // 706b56: push eax
        R.push(0x21b4); // 706b57: push 0x21b4
        pc = 0x706c52; continue; // 706b5c: jmp 0x706c52
      case 0x706b61:
        R.push(0x21b5); // 706b61: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 706b66: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706b68: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706b6d: test eax, eax
        if (R.zf) { pc = 0x706c5d; continue; } // 706b6f: je 0x706c5d
        pc = 0x706b75; continue;
      case 0x706b75:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706b75: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706b78: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706b7b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706b81: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 706b83: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 706b85: sete cl
        R.push((R.ecx >>> 0)); // 706b88: push ecx
        R.push((R.edx >>> 0)); // 706b89: push edx
        R.push((R.eax >>> 0)); // 706b8a: push eax
        R.push(0x21b5); // 706b8b: push 0x21b5
        pc = 0x706c52; continue; // 706b90: jmp 0x706c52
      case 0x706b95:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706b95: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 706b98: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706b9a: mov al, byte ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 706b9d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706b9e: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 706ba1: push edx
        R.push((R.eax >>> 0)); // 706ba2: push eax
        R.push((R.ecx >>> 0)); // 706ba3: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 706ba4: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fdd); // 706baa: push 0x1fdd
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 706baf: call 0x7002f0
        R.push(0x219e); // 706bb4: push 0x219e
        R.ecx = ((R.esi >>> 0)) | 0; // 706bb9: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706bbb: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706bc0: test eax, eax
        if (R.zf) { pc = 0x706bdc; continue; } // 706bc2: je 0x706bdc
        pc = 0x706bc4; continue;
      case 0x706bc4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706bc4: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706bc7: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706bca: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706bd0: push 0
        R.push((R.ecx >>> 0)); // 706bd2: push ecx
        R.push((R.edx >>> 0)); // 706bd3: push edx
        R.push((R.eax >>> 0)); // 706bd4: push eax
        R.push(0x219e); // 706bd5: push 0x219e
        pc = 0x706c52; continue; // 706bda: jmp 0x706c52
      case 0x706bdc:
        R.push(0x21b1); // 706bdc: push 0x21b1
        R.ecx = ((R.esi >>> 0)) | 0; // 706be1: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706be3: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706be8: test eax, eax
        if (R.zf) { pc = 0x706c04; continue; } // 706bea: je 0x706c04
        pc = 0x706bec; continue;
      case 0x706bec:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706bec: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706bef: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706bf2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706bf8: push 0
        R.push((R.ecx >>> 0)); // 706bfa: push ecx
        R.push((R.edx >>> 0)); // 706bfb: push edx
        R.push((R.eax >>> 0)); // 706bfc: push eax
        R.push(0x21b1); // 706bfd: push 0x21b1
        pc = 0x706c52; continue; // 706c02: jmp 0x706c52
      case 0x706c04:
        R.push(0x21b2); // 706c04: push 0x21b2
        R.ecx = ((R.esi >>> 0)) | 0; // 706c09: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706c0b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706c10: test eax, eax
        if (R.zf) { pc = 0x706c2c; continue; } // 706c12: je 0x706c2c
        pc = 0x706c14; continue;
      case 0x706c14:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706c14: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706c17: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706c1a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706c20: push 0
        R.push((R.ecx >>> 0)); // 706c22: push ecx
        R.push((R.edx >>> 0)); // 706c23: push edx
        R.push((R.eax >>> 0)); // 706c24: push eax
        R.push(0x21b2); // 706c25: push 0x21b2
        pc = 0x706c52; continue; // 706c2a: jmp 0x706c52
      case 0x706c2c:
        R.push(0x21b7); // 706c2c: push 0x21b7
        R.ecx = ((R.esi >>> 0)) | 0; // 706c31: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 706c33: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706c38: test eax, eax
        if (R.zf) { pc = 0x706c5d; continue; } // 706c3a: je 0x706c5d
        pc = 0x706c3c; continue;
      case 0x706c3c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706c3c: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706c3f: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706c42: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 706c48: push 0
        R.push((R.ecx >>> 0)); // 706c4a: push ecx
        R.push((R.edx >>> 0)); // 706c4b: push edx
        R.push((R.eax >>> 0)); // 706c4c: push eax
        R.push(0x21b7); // 706c4d: push 0x21b7
        pc = 0x706c52; continue;
      case 0x706c52:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 706c52: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 706c58: call 0x7002f0
        pc = 0x706c5d; continue;
      case 0x706c5d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706c5d: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 706c60: cmp al, 1
        if (!R.zf) { pc = 0x706c8d; continue; } // 706c62: jne 0x706c8d
        pc = 0x706c64; continue;
      case 0x706c64:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706c64: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, 0xff); // 706c6a: mov byte ptr [eax + 0x8ea8], 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706c71: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706c74: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 706c7a: push edx
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 706c7b: call 0x6cd490
        R.edi = (R.pop()) | 0; // 706c80: pop edi
        R.esi = (R.pop()) | 0; // 706c81: pop esi
        R.ebp = (R.pop()) | 0; // 706c82: pop ebp
        R.ebx = (R.pop()) | 0; // 706c83: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 706c84: add esp, 0x684
        return R.ret(6); // 706c8a: ret 0x18
      case 0x706c8d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706c8d: test al, al
        if (!R.zf) { pc = 0x706c9e; continue; } // 706c8f: jne 0x706c9e
        pc = 0x706c91; continue;
      case 0x706c91:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706c91: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, 0xc); // 706c97: mov byte ptr [ecx + 0x8ea8], 0xc
        pc = 0x706c9e; continue;
      case 0x706c9e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706c9e: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706ca1: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 706ca7: push edx
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 706ca8: call 0x6cd490
        R.edi = (R.pop()) | 0; // 706cad: pop edi
        R.esi = (R.pop()) | 0; // 706cae: pop esi
        R.ebp = (R.pop()) | 0; // 706caf: pop ebp
        R.ebx = (R.pop()) | 0; // 706cb0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 706cb1: add esp, 0x684
        return R.ret(6); // 706cb7: ret 0x18
      case 0x706cba:
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 706cba: add ebp, edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 706cbc: test ebp, ebp
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ebp >>> 0)); // 706cbe: mov dword ptr [esp + 0x6c], ebp
        if (R.zf) { pc = 0x706d83; continue; } // 706cc2: je 0x706d83
        pc = 0x706cc8; continue;
      case 0x706cc8:
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 706cc8: lea edi, [edi + edi*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706ccb: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 706cd1: lea eax, [edi + edi*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 706cd4: shl eax, 2
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 706cd7: mov dword ptr [esp + 0x38], eax
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 706cdb: fild dword ptr [esp + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 706cdf: test ecx, ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x6c) | 0) >>> 0); // 706ce1: fidiv dword ptr [esp + 0x6c]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 706ce5: fstp dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x706d17; continue; } // 706ce9: je 0x706d17
        pc = 0x706ceb; continue;
      case 0x706ceb:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 706ceb: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 68.0); R.fpop(); // 706cef: fcomp dword ptr [0x96d80c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 706cf5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 706cf7: test ah, 0x41
        if (R.zf) { pc = 0x706d17; continue; } // 706cfa: je 0x706d17
        pc = 0x706cfc; continue;
      case 0x706cfc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706cfc: mov cl, byte ptr [ecx + 1]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 706cff: cmp cl, 2
        if (R.zf) { pc = 0x706d09; continue; } // 706d02: je 0x706d09
        pc = 0x706d04; continue;
      case 0x706d04:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 706d04: cmp cl, 8
        if (!R.zf) { pc = 0x706d17; continue; } // 706d07: jne 0x706d17
        pc = 0x706d09; continue;
      case 0x706d09:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 706d09: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 2.0; // 706d0d: fadd dword ptr [0x9689a8]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 706d13: fstp dword ptr [esp + 0x1c]
        pc = 0x706d17; continue;
      case 0x706d17:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 706d17: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 71.0); R.fpop(); // 706d1b: fcomp dword ptr [0x96d808]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 706d21: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 706d23: test ah, 0x41
        if (R.zf) { pc = 0x706dfd; continue; } // 706d26: je 0x706dfd
        pc = 0x706d2c; continue;
      case 0x706d2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706d2c: mov al, byte ptr [esp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706d30: test al, al
        if (R.zf) { pc = 0x706d8d; continue; } // 706d32: je 0x706d8d
        pc = 0x706d34; continue;
      case 0x706d34:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 706d34: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 706d3a: test ecx, ecx
        if (R.zf) { pc = 0x706d8d; continue; } // 706d3c: je 0x706d8d
        pc = 0x706d3e; continue;
      case 0x706d3e:
        R.push((R.ebx >>> 0)); // 706d3e: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 706d3f: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 706d44: cmp ax, 1
        if (!R.zf) { pc = 0x706d8d; continue; } // 706d48: jne 0x706d8d
        pc = 0x706d4a; continue;
      case 0x706d4a:
        R.m.w16(((R.ebx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), 0x15e, 16)); // 706d4a: add word ptr [ebx + 0x35], 0x15e
        R.eax = (((R.m.u8(((R.ebx + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 706d50: movsx eax, byte ptr [ebx + 0x17]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 706d54: lea ecx, [eax + eax*4]
        R.edx = (((R.ecx * 4 + 0x32) | 0)) | 0; // 706d57: lea edx, [ecx*4 + 0x32]
        R.push((R.edx >>> 0)); // 706d5e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706d5f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706d64: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706d67: test eax, eax
        if (!R.zf) { pc = 0x706de8; continue; } // 706d69: jne 0x706de8
        pc = 0x706d6b; continue;
      case 0x706d6b:
        R.push(0x4); // 706d6b: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706d6d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706d72: add esp, 4
        R.ecx = ((R.ebx >>> 0)) | 0; // 706d75: mov ecx, ebx
        R.push((R.eax >>> 0)); // 706d77: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 706d78: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706d7d: test al, al
        if (R.zf) { pc = 0x706de8; continue; } // 706d7f: je 0x706de8
        pc = 0x706d81; continue;
      case 0x706d81:
        pc = 0x706ddf; continue; // 706d81: jmp 0x706ddf
      case 0x706d83:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 706d83: mov dword ptr [esp + 0x1c], 0
        pc = 0x706d2c; continue; // 706d8b: jmp 0x706d2c
      case 0x706d8d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706d8d: mov al, byte ptr [esp + 0x1a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706d91: test al, al
        if (R.zf) { pc = 0x706de8; continue; } // 706d93: je 0x706de8
        pc = 0x706d95; continue;
      case 0x706d95:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 706d95: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 706d9b: test ecx, ecx
        if (R.zf) { pc = 0x706de8; continue; } // 706d9d: je 0x706de8
        pc = 0x706d9f; continue;
      case 0x706d9f:
        R.push((R.ebx >>> 0)); // 706d9f: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 706da0: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 706da5: cmp ax, 1
        if (!R.zf) { pc = 0x706de8; continue; } // 706da9: jne 0x706de8
        pc = 0x706dab; continue;
      case 0x706dab:
        R.m.w16(((R.ebx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), 0x258, 16)); // 706dab: add word ptr [ebx + 0x35], 0x258
        R.eax = (((R.m.u8(((R.ebx + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 706db1: movsx eax, byte ptr [ebx + 0x17]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 706db5: inc eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 706db6: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 706db9: shl eax, 2
        R.push((R.eax >>> 0)); // 706dbc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706dbd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706dc2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706dc5: test eax, eax
        if (!R.zf) { pc = 0x706de8; continue; } // 706dc7: jne 0x706de8
        pc = 0x706dc9; continue;
      case 0x706dc9:
        R.push(0x7); // 706dc9: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706dcb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706dd0: add esp, 4
        R.ecx = ((R.ebx >>> 0)) | 0; // 706dd3: mov ecx, ebx
        R.push((R.eax >>> 0)); // 706dd5: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 706dd6: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706ddb: test al, al
        if (R.zf) { pc = 0x706de8; continue; } // 706ddd: je 0x706de8
        pc = 0x706ddf; continue;
      case 0x706ddf:
        R.push(0x0); // 706ddf: push 0
        R.ecx = ((R.ebx >>> 0)) | 0; // 706de1: mov ecx, ebx
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 706de3: call 0x6eecb0
        pc = 0x706de8; continue;
      case 0x706de8:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 706de8: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 71.0); R.fpop(); // 706dec: fcomp dword ptr [0x96d808]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 706df2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 706df4: test ah, 0x41
        if (!R.zf) { pc = 0x708e84; continue; } // 706df7: jne 0x708e84
        pc = 0x706dfd; continue;
      case 0x706dfd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706dfd: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 706e04: cmp al, 1
        if (!R.zf) { pc = 0x706ec5; continue; } // 706e06: jne 0x706ec5
        pc = 0x706e0c; continue;
      case 0x706e0c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706e0c: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 706e12: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 706e17: cmp al, 0xff
        if (R.cLE) { pc = 0x706e26; continue; } // 706e19: jle 0x706e26
        pc = 0x706e1b; continue;
      case 0x706e1b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706e1b: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba10, { n: 0, thisEcx: true, calleeClean: false }); // 706e21: call 0x6bba10
        pc = 0x706e26; continue;
      case 0x706e26:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x33, 8); // 706e26: cmp byte ptr [esp + 0x698], 0x33
        if (!R.zf) { pc = 0x706e47; continue; } // 706e2e: jne 0x706e47
        pc = 0x706e30; continue;
      case 0x706e30:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706e30: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ecx + 0x478a) | 0) >>> 0)) | 0; // 706e36: mov eax, dword ptr [ecx + 0x478a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706e3c: test eax, eax
        if (R.zf) { pc = 0x706e47; continue; } // 706e3e: je 0x706e47
        pc = 0x706e40; continue;
      case 0x706e40:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 706e40: cmp eax, esi
        if (R.zf) { pc = 0x706e47; continue; } // 706e42: je 0x706e47
        pc = 0x706e44; continue;
      case 0x706e44:
        R.m.w8(((R.eax + 0x10) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x10) | 0) >>> 0), 1, 8)); // 706e44: inc byte ptr [eax + 0x10]
        pc = 0x706e47; continue;
      case 0x706e47:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706e47: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.m.u8(((R.eax + 0x8eb1) | 0) >>> 0)) << 24 >> 24)) | 0; // 706e4d: movsx ecx, byte ptr [eax + 0x8eb1]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 706e54: inc ecx
        R.sub((R.ecx >>> 0), 0x8, 32); // 706e55: cmp ecx, 8
        if (!R.cBE) { pc = 0x706e9a; continue; } // 706e58: ja 0x706e9a
        pc = 0x706e5a; continue;
      case 0x706e5a:
        pc = [0x706e74, 0x706e9a, 0x706e9a, 0x706e9a, 0x706e61, 0x706e9a, 0x706e9a, 0x706e87, 0x706e74][R.ecx >>> 0]; continue; // 706e5a: jmp dword ptr [ecx*4 + 0x70a834]
      case 0x706e61:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 706e61: movsx ecx, byte ptr [esi + 0x27]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 706e65: lea ecx, [ecx + ecx*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 706e68: lea edx, [ecx + ecx*8]
        R.eax = (((R.eax + R.edx * 2 + 0xf5c3) | 0)) | 0; // 706e6b: lea eax, [eax + edx*2 + 0xf5c3]
        pc = 0x706e98; continue; // 706e72: jmp 0x706e98
      case 0x706e74:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 706e74: movsx ecx, byte ptr [esi + 0x27]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 706e78: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 706e7b: lea ecx, [ecx + ecx*8]
        R.eax = (((R.eax + R.ecx * 2 + 0xf5c4) | 0)) | 0; // 706e7e: lea eax, [eax + ecx*2 + 0xf5c4]
        pc = 0x706e98; continue; // 706e85: jmp 0x706e98
      case 0x706e87:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 706e87: movsx ecx, byte ptr [esi + 0x27]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 706e8b: lea ecx, [ecx + ecx*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 706e8e: lea edx, [ecx + ecx*8]
        R.eax = (((R.eax + R.edx * 2 + 0xf5c5) | 0)) | 0; // 706e91: lea eax, [eax + edx*2 + 0xf5c5]
        pc = 0x706e98; continue;
      case 0x706e98:
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 706e98: inc byte ptr [eax]
        pc = 0x706e9a; continue;
      case 0x706e9a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706e9a: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d4250, { n: 0, thisEcx: true, calleeClean: false }); // 706ea0: call 0x6d4250
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706ea5: test al, al
        if (R.zf) { pc = 0x706eb6; continue; } // 706ea7: je 0x706eb6
        pc = 0x706ea9; continue;
      case 0x706ea9:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 706ea9: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x1a8) | 0) >>> 0, 0x1); // 706eaf: mov byte ptr [eax + 0x1a8], 1
        pc = 0x706eb6; continue;
      case 0x706eb6:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x33, 8); // 706eb6: cmp byte ptr [esp + 0x698], 0x33
        if (!R.zf) { pc = 0x706ed5; continue; } // 706ebe: jne 0x706ed5
        pc = 0x706ec0; continue;
      case 0x706ec0:
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xe) | 0) >>> 0), 1, 8)); // 706ec0: inc byte ptr [esi + 0xe]
        pc = 0x706ed5; continue; // 706ec3: jmp 0x706ed5
      case 0x706ec5:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 706ec5: cmp al, 3
        if (R.zf) { pc = 0x707db2; continue; } // 706ec7: je 0x707db2
        pc = 0x706ecd; continue;
      case 0x706ecd:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 706ecd: cmp al, 4
        if (R.zf) { pc = 0x707db2; continue; } // 706ecf: je 0x707db2
        pc = 0x706ed5; continue;
      case 0x706ed5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706ed5: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706ed9: test al, al
        if (!R.zf) { pc = 0x706efe; continue; } // 706edb: jne 0x706efe
        pc = 0x706edd; continue;
      case 0x706edd:
        R.m.w16(((R.esi + 0x3d) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x3d) | 0) >>> 0), 1, 16)); // 706edd: inc word ptr [esi + 0x3d]
        R.m.w16(((R.esi + 0x3f) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x3f) | 0) >>> 0), 1, 16)); // 706ee1: inc word ptr [esi + 0x3f]
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x41) | 0) >>> 0), 1, 16)); // 706ee5: inc word ptr [esi + 0x41]
        R.m.w16(((R.esi + 0x43) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x43) | 0) >>> 0), 1, 16)); // 706ee9: inc word ptr [esi + 0x43]
        R.m.w16(((R.esi + 0x45) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x45) | 0) >>> 0), 1, 16)); // 706eed: inc word ptr [esi + 0x45]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706ef1: mov cl, byte ptr [esi + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 706ef4: inc cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 706ef6: mov byte ptr [esp + 0x17], 1
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 706efb: mov byte ptr [esi + 0xc], cl
        pc = 0x706efe; continue;
      case 0x706efe:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 706efe: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x70717c; continue; } // 706f06: jne 0x70717c
        pc = 0x706f0c; continue;
      case 0x706f0c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706f0c: test al, al
        if (!R.zf) { pc = 0x706f7d; continue; } // 706f0e: jne 0x706f7d
        pc = 0x706f10; continue;
      case 0x706f10:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x33, 8); // 706f10: cmp byte ptr [esp + 0x698], 0x33
        if (!R.zf) { pc = 0x706f22; continue; } // 706f18: jne 0x706f22
        pc = 0x706f1a; continue;
      case 0x706f1a:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x2bc, 16)); // 706f1a: add word ptr [esi + 0x35], 0x2bc
        pc = 0x706f5f; continue; // 706f20: jmp 0x706f5f
      case 0x706f22:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x28a, 16)); // 706f22: add word ptr [esi + 0x35], 0x28a
        R.eax = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 706f28: movsx eax, byte ptr [esi + 0x17]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 706f2c: inc eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 706f2d: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 706f30: shl ecx, 2
        R.push((R.ecx >>> 0)); // 706f33: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706f34: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706f39: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706f3c: test eax, eax
        if (!R.zf) { pc = 0x706f5f; continue; } // 706f3e: jne 0x706f5f
        pc = 0x706f40; continue;
      case 0x706f40:
        R.push(0x8); // 706f40: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706f42: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706f47: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 706f4a: mov ecx, esi
        R.push((R.eax >>> 0)); // 706f4c: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 706f4d: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706f52: test al, al
        if (R.zf) { pc = 0x706f5f; continue; } // 706f54: je 0x706f5f
        pc = 0x706f56; continue;
      case 0x706f56:
        R.push(0x0); // 706f56: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 706f58: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 706f5a: call 0x6eecb0
        pc = 0x706f5f; continue;
      case 0x706f5f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 706f5f: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706f61: mov al, byte ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 706f64: add eax, 5
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 706f67: movsx ecx, word ptr [esi + 0x35]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 706f6b: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 706f6e: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 706f71: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 706f74: shl eax, 3
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 706f77: cmp ecx, eax
        if (R.cLE) { pc = 0x706ff4; continue; } // 706f79: jle 0x706ff4
        pc = 0x706f7b; continue;
      case 0x706f7b:
        pc = 0x706ff2; continue; // 706f7b: jmp 0x706ff2
      case 0x706f7d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706f7d: mov al, byte ptr [esi + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 706f80: inc al
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 706f82: mov byte ptr [esi + 0x10], al
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x113, 16)); // 706f85: add word ptr [esi + 0x35], 0x113
        R.eax = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 706f8b: movsx eax, byte ptr [esi + 0x17]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 706f8f: lea edx, [eax + eax*4]
        R.eax = (((R.edx * 4 + 0x32) | 0)) | 0; // 706f92: lea eax, [edx*4 + 0x32]
        R.push((R.eax >>> 0)); // 706f99: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706f9a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706f9f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 706fa2: test eax, eax
        if (!R.zf) { pc = 0x706fc5; continue; } // 706fa4: jne 0x706fc5
        pc = 0x706fa6; continue;
      case 0x706fa6:
        R.push(0x4); // 706fa6: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 706fa8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 706fad: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 706fb0: mov ecx, esi
        R.push((R.eax >>> 0)); // 706fb2: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 706fb3: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 706fb8: test al, al
        if (R.zf) { pc = 0x706fc5; continue; } // 706fba: je 0x706fc5
        pc = 0x706fbc; continue;
      case 0x706fbc:
        R.push(0x0); // 706fbc: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 706fbe: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 706fc0: call 0x6eecb0
        pc = 0x706fc5; continue;
      case 0x706fc5:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 706fc5: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 706fc7: mov cl, byte ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 706fca: mov dword ptr [esp + 0x38], ecx
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 706fce: fild dword ptr [esp + 0x38]
        R.st[0] = R.st[0] * 0.5; // 706fd2: fmul dword ptr [0x968f18]
        R.st[0] = R.st[0] + 4.5; // 706fd8: fadd qword ptr [0x96afa0]
        R.st[0] = R.st[0] * 1000.0; // 706fde: fmul qword ptr [0x968908]
        R.ftol(); // 706fe4: call 0x945640
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 706fe9: mov cx, word ptr [esi + 0x35]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 706fed: cmp cx, ax
        if (R.cLE) { pc = 0x706ff4; continue; } // 706ff0: jle 0x706ff4
        pc = 0x706ff2; continue;
      case 0x706ff2:
        R.eax = ((R.ecx >>> 0)) | 0; // 706ff2: mov eax, ecx
        pc = 0x706ff4; continue;
      case 0x706ff4:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 706ff4: mov word ptr [esi + 0x35], ax
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 706ff8: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 706ffe: test ecx, ecx
        if (R.zf) { pc = 0x7070e1; continue; } // 707000: je 0x7070e1
        pc = 0x707006; continue;
      case 0x707006:
        R.push((R.ebx >>> 0)); // 707006: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 707007: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70700c: cmp ax, 1
        if (!R.zf) { pc = 0x7070e1; continue; } // 707010: jne 0x7070e1
        pc = 0x707016; continue;
      case 0x707016:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707016: mov al, byte ptr [ebx + 0xf]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 707019: inc al
        R.m.w8(((R.ebx + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70701b: mov byte ptr [ebx + 0xf], al
        R.edx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 70701e: mov edx, dword ptr [ebx + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 707021: movsx eax, byte ptr [edx + 0x58]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 707025: inc eax
        R.push((R.eax >>> 0)); // 707026: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707027: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70702c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70702f: test eax, eax
        if (R.zf) { pc = 0x707086; continue; } // 707031: je 0x707086
        pc = 0x707033; continue;
      case 0x707033:
        R.ecx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 707033: mov ecx, dword ptr [ebx + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 707036: movsx edx, byte ptr [ecx + 0x5a]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 70703a: inc edx
        R.push((R.edx >>> 0)); // 70703b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70703c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707041: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707044: test eax, eax
        if (R.zf) { pc = 0x707086; continue; } // 707046: je 0x707086
        pc = 0x707048; continue;
      case 0x707048:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 707048: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70704a: mov al, byte ptr [ebx + 0xf]
        R.ecx = ((R.eax >>> 0)) | 0; // 70704d: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 70704f: imul ecx, eax
        R.push((R.ecx >>> 0)); // 707052: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707053: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707058: mov cl, byte ptr [esi + 0xf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70705b: add esp, 4
        R.edx = ((R.ecx >>> 0)) | 0; // 70705e: mov edx, ecx
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707060: movsx edi, al
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 707063: and edx, 0xff
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 707069: cmp edi, edx
        if (!R.cL) { pc = 0x70706f; continue; } // 70706b: jge 0x70706f
        pc = 0x70706d; continue;
      case 0x70706d:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70706d: mov al, cl
        pc = 0x70706f; continue;
      case 0x70706f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70706f: mov cl, byte ptr [ebx + 0x100]
        R.push(0x0); // 707075: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 707077: add cl, al
        R.m.w8(((R.ebx + 0x100) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 707079: mov byte ptr [ebx + 0x100], cl
        R.ecx = ((R.ebx >>> 0)) | 0; // 70707f: mov ecx, ebx
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 707081: call 0x6eecb0
        pc = 0x707086; continue;
      case 0x707086:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707086: mov al, byte ptr [esp + 0x698]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x33, 8)) & 0xff) << 0)) | 0; // 70708d: sub al, 0x33
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70708f: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 707091: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0xfffffe0c, 32)) | 0; // 707093: and eax, 0xfffffe0c
        R.m.w16(((R.ebx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 707098: add word ptr [ebx + 0x35], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70709c: mov al, byte ptr [esp + 0x14]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7070a0: mov di, word ptr [ebx + 0x35]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7070a4: test al, al
        if (R.zf) { pc = 0x7070e1; continue; } // 7070a6: je 0x7070e1
        pc = 0x7070a8; continue;
      case 0x7070a8:
        R.fpush(R.f32(((R.esp + 0x80) | 0))); // 7070a8: fld dword ptr [esp + 0x80]
        R.st[0] = R.st[0] + 0.25; // 7070af: fadd qword ptr [0x9689e0]
        R.st[0] = R.st[0] * -600.0; // 7070b5: fmul qword ptr [0x96d800]
        R.st[0] = R.st[0] * 0.5; // 7070bb: fmul qword ptr [0x968968]
        R.fcom(R.st[0], -1000.0); // 7070c1: fcom qword ptr [0x96d7f8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7070c7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7070c9: test ah, 0x41
        if (R.zf) { pc = 0x7070d6; continue; } // 7070cc: je 0x7070d6
        pc = 0x7070ce; continue;
      case 0x7070ce:
        R.fpop(); // 7070ce: fstp st(0)
        R.fpush(-1000.0); // 7070d0: fld qword ptr [0x96d7f8]
        pc = 0x7070d6; continue;
      case 0x7070d6:
        R.ftol(); // 7070d6: call 0x945640
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7070db: add eax, edi
        R.m.w16(((R.ebx + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7070dd: mov word ptr [ebx + 0x35], ax
        pc = 0x7070e1; continue;
      case 0x7070e1:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7070e1: mov eax, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf5aa) | 0) >>> 0), 32); // 7070e7: cmp esi, dword ptr [eax + 0xf5aa]
        if (!R.zf) { pc = 0x70717c; continue; } // 7070ed: jne 0x70717c
        pc = 0x7070f3; continue;
      case 0x7070f3:
        R.eax = (R.m.u32(((R.eax + 0xf5a6) | 0) >>> 0)) | 0; // 7070f3: mov eax, dword ptr [eax + 0xf5a6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7070f9: test eax, eax
        if (R.zf) { pc = 0x70717c; continue; } // 7070fb: je 0x70717c
        pc = 0x7070fd; continue;
      case 0x7070fd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7070fd: mov dl, byte ptr [eax + 0x10]
        R.edi = (0x113) | 0; // 707100: mov edi, 0x113
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 707105: inc dl
        R.m.w8(((R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 707107: mov byte ptr [eax + 0x10], dl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70710a: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ecx + 0xf5a6) | 0) >>> 0)) | 0; // 707110: mov eax, dword ptr [ecx + 0xf5a6]
        R.m.w16(((R.eax + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x35) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16)); // 707116: add word ptr [eax + 0x35], di
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 70711a: mov eax, dword ptr [esp + 0x68]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70711e: test eax, eax
        if (!R.zf) { pc = 0x70717c; continue; } // 707120: jne 0x70717c
        pc = 0x707122; continue;
      case 0x707122:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707122: mov edx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.edx + 0xf5a6) | 0) >>> 0)) | 0; // 707128: mov eax, dword ptr [edx + 0xf5a6]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70712e: mov cx, word ptr [eax + 0x198]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x34, 16); // 707135: cmp cx, 0x34
        if (R.zf) { pc = 0x70717c; continue; } // 707139: je 0x70717c
        pc = 0x70713b; continue;
      case 0x70713b:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x37, 16); // 70713b: cmp cx, 0x37
        if (R.zf) { pc = 0x70717c; continue; } // 70713f: je 0x70717c
        pc = 0x707141; continue;
      case 0x707141:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707141: mov cl, byte ptr [eax + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 707144: inc cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 707146: mov byte ptr [eax + 3], cl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707149: mov eax, dword ptr [esi + 0x19e]
        R.edx = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 70714f: movsx edx, word ptr [esi + 0x29]
        R.ecx = (R.m.u32(((R.eax + 0xf5a6) | 0) >>> 0)) | 0; // 707153: mov ecx, dword ptr [eax + 0xf5a6]
        R.eax = (0x55555556) | 0; // 707159: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70715e: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 707160: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 707162: shr eax, 0x1f
        R.edx = (((R.edx + R.eax + 0xe1) | 0)) | 0; // 707165: lea edx, [edx + eax + 0xe1]
        R.m.w16(((R.ecx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 70716c: add word ptr [ecx + 0x35], dx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707170: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4782) | 0) >>> 0), (R.edi >>> 0), 32)); // 707176: add dword ptr [eax + 0x4782], edi
        pc = 0x70717c; continue;
      case 0x70717c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70717c: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 707183: cmp al, 0x33
        if (R.zf) { pc = 0x7071f2; continue; } // 707185: je 0x7071f2
        pc = 0x707187; continue;
      case 0x707187:
        R.sub(((R.eax >>> 0) & 0xff), 0x3a, 8); // 707187: cmp al, 0x3a
        if (R.zf) { pc = 0x7071f2; continue; } // 707189: je 0x7071f2
        pc = 0x70718b; continue;
      case 0x70718b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70718b: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70718f: test al, al
        if (!R.zf) { pc = 0x7071f2; continue; } // 707191: jne 0x7071f2
        pc = 0x707193; continue;
      case 0x707193:
        R.push(0x32); // 707193: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707195: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70719a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70719d: test eax, eax
        if (!R.zf) { pc = 0x7071f2; continue; } // 70719f: jne 0x7071f2
        pc = 0x7071a1; continue;
      case 0x7071a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7071a1: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7071a5: test al, al
        if (!R.zf) { pc = 0x7071f2; continue; } // 7071a7: jne 0x7071f2
        pc = 0x7071a9; continue;
      case 0x7071a9:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 7071a9: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7071af: test ecx, ecx
        if (R.zf) { pc = 0x7071f2; continue; } // 7071b1: je 0x7071f2
        pc = 0x7071b3; continue;
      case 0x7071b3:
        R.push((R.ebx >>> 0)); // 7071b3: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7071b4: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7071b9: cmp ax, 1
        if (!R.zf) { pc = 0x7071f2; continue; } // 7071bd: jne 0x7071f2
        pc = 0x7071bf; continue;
      case 0x7071bf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7071bf: mov al, byte ptr [esp + 0x698]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7071c6: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7071c9: mov dl, byte ptr [ebx + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 7071cc: cmp al, 0x1a
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7071ce: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7071d4: push 0
        R.push((R.ecx >>> 0)); // 7071d6: push ecx
        R.push((R.edx >>> 0)); // 7071d7: push edx
        R.push((R.eax >>> 0)); // 7071d8: push eax
        if (!R.zf) { pc = 0x7071e2; continue; } // 7071d9: jne 0x7071e2
        pc = 0x7071db; continue;
      case 0x7071db:
        R.push(0x21d2); // 7071db: push 0x21d2
        pc = 0x7071e7; continue; // 7071e0: jmp 0x7071e7
      case 0x7071e2:
        R.push(0x20d6); // 7071e2: push 0x20d6
        pc = 0x7071e7; continue;
      case 0x7071e7:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7071e7: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7071ed: call 0x7002f0
        pc = 0x7071f2; continue;
      case 0x7071f2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7071f2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7071f5: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7071f8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7071fe: push 0
        R.push((R.ecx >>> 0)); // 707200: push ecx
        R.push((R.edx >>> 0)); // 707201: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707202: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707208: push eax
        R.push(0x1fff); // 707209: push 0x1fff
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70720e: call 0x7002f0
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x33, 8); // 707213: cmp byte ptr [esp + 0x698], 0x33
        if (!R.zf) { pc = 0x70724d; continue; } // 70721b: jne 0x70724d
        pc = 0x70721d; continue;
      case 0x70721d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70721d: mov al, byte ptr [esp + 0x6a4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707224: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707227: mov dl, byte ptr [esi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70722a: cmp al, 1
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70722c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707232: push 0
        R.push((R.ecx >>> 0)); // 707234: push ecx
        R.push((R.edx >>> 0)); // 707235: push edx
        R.push((R.eax >>> 0)); // 707236: push eax
        if (!R.zf) { pc = 0x707243; continue; } // 707237: jne 0x707243
        pc = 0x707239; continue;
      case 0x707239:
        R.push(0x1fcf); // 707239: push 0x1fcf
        pc = 0x707cbc; continue; // 70723e: jmp 0x707cbc
      case 0x707243:
        R.push(0x20f8); // 707243: push 0x20f8
        pc = 0x707cbc; continue; // 707248: jmp 0x707cbc
      case 0x70724d:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70724d: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0x4786) | 0) >>> 0)) | 0; // 707253: mov ecx, dword ptr [eax + 0x4786]
        R.edx = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 707259: mov edx, dword ptr [eax + 0x4782]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 70725f: sub edx, ecx
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.edx >>> 0)); // 707261: mov dword ptr [eax + 0x4782], edx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707267: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70726d: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 707272: cmp al, 0xff
        if (!R.cLE) { pc = 0x707c86; continue; } // 707274: jg 0x707c86
        pc = 0x70727a; continue;
      case 0x70727a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70727a: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 707281: cmp al, 6
        if (R.zf) { pc = 0x707c86; continue; } // 707283: je 0x707c86
        pc = 0x707289; continue;
      case 0x707289:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 707289: cmp al, 5
        if (R.zf) { pc = 0x707c86; continue; } // 70728b: je 0x707c86
        pc = 0x707291; continue;
      case 0x707291:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707291: mov al, byte ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707295: mov dl, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707299: test al, al
        if (R.zf) { pc = 0x70730c; continue; } // 70729b: je 0x70730c
        pc = 0x70729d; continue;
      case 0x70729d:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70729d: test dl, dl
        if (!R.zf) { pc = 0x70730c; continue; } // 70729f: jne 0x70730c
        pc = 0x7072a1; continue;
      case 0x7072a1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7072a1: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7072a4: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7072a7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7072ad: push 0
        R.push((R.edx >>> 0)); // 7072af: push edx
        R.push((R.ecx >>> 0)); // 7072b0: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7072b1: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7072b7: push eax
        R.push(0x201a); // 7072b8: push 0x201a
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7072bd: call 0x7002f0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7072c2: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7072c5: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 7072cb: push edx
        R.call(0x6d5950, { n: 1, thisEcx: true, calleeClean: true }); // 7072cc: call 0x6d5950
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7072d1: test al, al
        if (R.zf) { pc = 0x707cc7; continue; } // 7072d3: je 0x707cc7
        pc = 0x7072d9; continue;
      case 0x7072d9:
        R.push(0xa); // 7072d9: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7072db: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7072e0: mov ecx, dword ptr [esi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xe, 8)) & 0xff) << 0)) | 0; // 7072e3: add al, 0xe
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7072e5: add esp, 4
        R.sub(R.m.u8(((R.ecx + 0x58) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 7072e8: cmp byte ptr [ecx + 0x58], al
        if (R.cLE) { pc = 0x707cc7; continue; } // 7072eb: jle 0x707cc7
        pc = 0x7072f1; continue;
      case 0x7072f1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7072f1: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7072f4: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7072f7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7072fd: push 0
        R.push((R.edx >>> 0)); // 7072ff: push edx
        R.push((R.ecx >>> 0)); // 707300: push ecx
        R.push((R.eax >>> 0)); // 707301: push eax
        R.push(0x21be); // 707302: push 0x21be
        pc = 0x707cbc; continue; // 707307: jmp 0x707cbc
      case 0x70730c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70730c: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (R.m.u32(((R.ecx + 0x4786) | 0) >>> 0)) | 0; // 707312: mov edi, dword ptr [ecx + 0x4786]
        R.sub((R.edi >>> 0), 0x578, 32); // 707318: cmp edi, 0x578
        if (R.cLE) { pc = 0x7073e3; continue; } // 70731e: jle 0x7073e3
        pc = 0x707324; continue;
      case 0x707324:
        R.fpush(R.m.s32(((R.ecx + 0x4782) | 0) >>> 0)); // 707324: fild dword ptr [ecx + 0x4782]
        R.fcom(R.st[0], 1680.0); // 70732a: fcom qword ptr [0x96d810]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 707330: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 707332: test ah, 0x41
        if (!R.zf) { pc = 0x70734b; continue; } // 707335: jne 0x70734b
        pc = 0x707337; continue;
      case 0x707337:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707337: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70733a: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 70733d: push 0
        R.push((R.edx >>> 0)); // 70733f: push edx
        R.push((R.eax >>> 0)); // 707340: push eax
        R.push((R.ecx >>> 0)); // 707341: push ecx
        R.fpop(); // 707342: fstp st(0)
        R.push(0x2013); // 707344: push 0x2013
        pc = 0x70736f; continue; // 707349: jmp 0x70736f
      case 0x70734b:
        R.fcom(R.st[0], 1080.0); R.fpop(); // 70734b: fcomp qword ptr [0x96d7f0]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707351: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 707354: push 0
        R.push((R.edx >>> 0)); // 707356: push edx
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 707357: fnstsw ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707359: mov al, byte ptr [esi + 0x2e]
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 70735c: test ah, 0x41
        R.push((R.eax >>> 0)); // 70735f: push eax
        R.push((R.ecx >>> 0)); // 707360: push ecx
        if (!R.zf) { pc = 0x70736a; continue; } // 707361: jne 0x70736a
        pc = 0x707363; continue;
      case 0x707363:
        R.push(0x2015); // 707363: push 0x2015
        pc = 0x70736f; continue; // 707368: jmp 0x70736f
      case 0x70736a:
        R.push(0x201b); // 70736a: push 0x201b
        pc = 0x70736f; continue;
      case 0x70736f:
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70736f: mov ecx, dword ptr [ecx + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707375: call 0x7002f0
        R.push(0x8); // 70737a: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70737c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707381: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 707384: mov ecx, esi
        R.push((R.eax >>> 0)); // 707386: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 707387: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70738c: test al, al
        if (R.zf) { pc = 0x707399; continue; } // 70738e: je 0x707399
        pc = 0x707390; continue;
      case 0x707390:
        R.push(0x0); // 707390: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 707392: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 707394: call 0x6eecb0
        pc = 0x707399; continue;
      case 0x707399:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707399: mov cl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 70739c: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70739d: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d5950, { n: 1, thisEcx: true, calleeClean: true }); // 7073a3: call 0x6d5950
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7073a8: test al, al
        if (R.zf) { pc = 0x707cc7; continue; } // 7073aa: je 0x707cc7
        pc = 0x7073b0; continue;
      case 0x7073b0:
        R.push(0xa); // 7073b0: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7073b2: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7073b7: mov edx, dword ptr [esi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xe, 8)) & 0xff) << 0)) | 0; // 7073ba: add al, 0xe
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7073bc: add esp, 4
        R.sub(R.m.u8(((R.edx + 0x58) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 7073bf: cmp byte ptr [edx + 0x58], al
        if (R.cLE) { pc = 0x707cc7; continue; } // 7073c2: jle 0x707cc7
        pc = 0x7073c8; continue;
      case 0x7073c8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7073c8: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7073cb: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7073ce: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7073d4: push 0
        R.push((R.ecx >>> 0)); // 7073d6: push ecx
        R.push((R.edx >>> 0)); // 7073d7: push edx
        R.push((R.eax >>> 0)); // 7073d8: push eax
        R.push(0x21be); // 7073d9: push 0x21be
        pc = 0x707cbc; continue; // 7073de: jmp 0x707cbc
      case 0x7073e3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7073e3: test al, al
        if (R.zf) { pc = 0x70746b; continue; } // 7073e5: je 0x70746b
        pc = 0x7073eb; continue;
      case 0x7073eb:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7073eb: test dl, dl
        if (R.zf) { pc = 0x70746b; continue; } // 7073ed: je 0x70746b
        pc = 0x7073ef; continue;
      case 0x7073ef:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7073ef: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7073f2: mov dl, byte ptr [esi + 0x2e]
        R.push(0x0); // 7073f5: push 0
        R.push((R.eax >>> 0)); // 7073f7: push eax
        R.push((R.edx >>> 0)); // 7073f8: push edx
        R.push((R.ecx >>> 0)); // 7073f9: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 7073fa: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x201c); // 707400: push 0x201c
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707405: call 0x7002f0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70740a: mov al, byte ptr [esp + 0x6a4]
        R.push(0x0); // 707411: push 0
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 707413: cmp al, 1
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707415: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0xf5ae) | 0) >>> 0)) | 0; // 70741b: mov ecx, dword ptr [eax + 0xf5ae]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707421: mov dl, byte ptr [ecx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707424: mov cl, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 707427: push edx
        R.push((R.ecx >>> 0)); // 707428: push ecx
        R.push((R.eax >>> 0)); // 707429: push eax
        if (!R.zf) { pc = 0x707433; continue; } // 70742a: jne 0x707433
        pc = 0x70742c; continue;
      case 0x70742c:
        R.push(0x1fcd); // 70742c: push 0x1fcd
        pc = 0x707438; continue; // 707431: jmp 0x707438
      case 0x707433:
        R.push(0x20fa); // 707433: push 0x20fa
        pc = 0x707438; continue;
      case 0x707438:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707438: mov ecx, dword ptr [eax + 0x8f7a]
        pc = 0x70743e; continue;
      case 0x70743e:
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70743e: call 0x7002f0
        R.push(0x6); // 707443: push 6
        pc = 0x707445; continue;
      case 0x707445:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707445: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70744a: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 70744d: mov ecx, esi
        R.push((R.eax >>> 0)); // 70744f: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 707450: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707455: test al, al
        if (R.zf) { pc = 0x707cc7; continue; } // 707457: je 0x707cc7
        pc = 0x70745d; continue;
      case 0x70745d:
        R.push(0x0); // 70745d: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 70745f: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 707461: call 0x6eecb0
        pc = 0x707cc7; continue; // 707466: jmp 0x707cc7
      case 0x70746b:
        R.fpush(R.m.s32(((R.ecx + 0x4782) | 0) >>> 0)); // 70746b: fild dword ptr [ecx + 0x4782]
        R.sub((R.edi >>> 0), 0x384, 32); // 707471: cmp edi, 0x384
        if (R.cLE) { pc = 0x7074ab; continue; } // 707477: jle 0x7074ab
        pc = 0x707479; continue;
      case 0x707479:
        R.fcom(R.st[0], 1080.0); R.fpop(); // 707479: fcomp qword ptr [0x96d7f0]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70747f: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 707482: push 0
        R.push((R.edx >>> 0)); // 707484: push edx
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 707485: fnstsw ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707487: mov al, byte ptr [esi + 0x2e]
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 70748a: test ah, 0x41
        R.push((R.eax >>> 0)); // 70748d: push eax
        R.push((R.ecx >>> 0)); // 70748e: push ecx
        if (!R.zf) { pc = 0x70749e; continue; } // 70748f: jne 0x70749e
        pc = 0x707491; continue;
      case 0x707491:
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 707491: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2016); // 707497: push 0x2016
        pc = 0x70743e; continue; // 70749c: jmp 0x70743e
      case 0x70749e:
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70749e: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2018); // 7074a4: push 0x2018
        pc = 0x70743e; continue; // 7074a9: jmp 0x70743e
      case 0x7074ab:
        R.fcom(R.st[0], 1680.0); R.fpop(); // 7074ab: fcomp qword ptr [0x96d810]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7074b1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7074b3: test ah, 0x41
        if (!R.zf) { pc = 0x7074da; continue; } // 7074b6: jne 0x7074da
        pc = 0x7074b8; continue;
      case 0x7074b8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7074b8: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7074bb: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 7074be: push 0
        R.push((R.edx >>> 0)); // 7074c0: push edx
        R.push((R.eax >>> 0)); // 7074c1: push eax
        R.push((R.ecx >>> 0)); // 7074c2: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 7074c3: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2019); // 7074c9: push 0x2019
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7074ce: call 0x7002f0
        R.push(0x4); // 7074d3: push 4
        pc = 0x707445; continue; // 7074d5: jmp 0x707445
      case 0x7074da:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 7074da: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x707bcb; continue; } // 7074e2: jne 0x707bcb
        pc = 0x7074e8; continue;
      case 0x7074e8:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7074e8: test dl, dl
        if (!R.zf) { pc = 0x707baa; continue; } // 7074ea: jne 0x707baa
        pc = 0x7074f0; continue;
      case 0x7074f0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7074f0: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7074f3: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 7074f6: push 0
        R.push((R.edx >>> 0)); // 7074f8: push edx
        R.push((R.eax >>> 0)); // 7074f9: push eax
        R.push((R.ecx >>> 0)); // 7074fa: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 7074fb: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fcc); // 707501: push 0x1fcc
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707506: call 0x7002f0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70750b: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707511: mov al, byte ptr [ecx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707517: test al, al
        if (R.zf) { pc = 0x707582; continue; } // 707519: je 0x707582
        pc = 0x70751b; continue;
      case 0x70751b:
        R.push(0x3); // 70751b: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70751d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707522: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707525: test eax, eax
        if (R.zf) { pc = 0x707582; continue; } // 707527: je 0x707582
        pc = 0x707529; continue;
      case 0x707529:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 707529: mov edx, dword ptr [esi + 0x69]
        R.edi = (0xa16110) | 0; // 70752c: mov edi, 0xa16110
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 707531: mov eax, dword ptr [edx + 8]
        pc = 0x707534; continue;
      case 0x707534:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707534: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 707536: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.edi) | 0) >>> 0), 8); // 707538: cmp dl, byte ptr [edi]
        if (!R.zf) { pc = 0x707558; continue; } // 70753a: jne 0x707558
        pc = 0x70753c; continue;
      case 0x70753c:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70753c: test cl, cl
        if (R.zf) { pc = 0x707554; continue; } // 70753e: je 0x707554
        pc = 0x707540; continue;
      case 0x707540:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707540: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 707543: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.edi + 0x1) | 0) >>> 0), 8); // 707545: cmp dl, byte ptr [edi + 1]
        if (!R.zf) { pc = 0x707558; continue; } // 707548: jne 0x707558
        pc = 0x70754a; continue;
      case 0x70754a:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 70754a: add eax, 2
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 70754d: add edi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 707550: test cl, cl
        if (!R.zf) { pc = 0x707534; continue; } // 707552: jne 0x707534
        pc = 0x707554; continue;
      case 0x707554:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 707554: xor eax, eax
        pc = 0x70755d; continue; // 707556: jmp 0x70755d
      case 0x707558:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 707558: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 70755a: sbb eax, -1
        pc = 0x70755d; continue;
      case 0x70755d:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70755d: test eax, eax
        if (!R.zf) { pc = 0x707582; continue; } // 70755f: jne 0x707582
        pc = 0x707561; continue;
      case 0x707561:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707561: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707564: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707567: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70756d: push 0
        R.push((R.ecx >>> 0)); // 70756f: push ecx
        R.push((R.edx >>> 0)); // 707570: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707571: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707577: push eax
        R.push(0x216c); // 707578: push 0x216c
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70757d: call 0x7002f0
        pc = 0x707582; continue;
      case 0x707582:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707582: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 707588: push esi
        R.call(0x6d59b0, { n: 1, thisEcx: true, calleeClean: true }); // 707589: call 0x6d59b0
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70758e: mov byte ptr [esp + 0x16], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707592: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x35, 8); // 707599: cmp al, 0x35
        if (R.zf) { pc = 0x707840; continue; } // 70759b: je 0x707840
        pc = 0x7075a1; continue;
      case 0x7075a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7075a1: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7075a5: test al, al
        if (R.zf) { pc = 0x707840; continue; } // 7075a7: je 0x707840
        pc = 0x7075ad; continue;
      case 0x7075ad:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7075ad: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 7075b3: push esi
        R.call(0x6d5a10, { n: 1, thisEcx: true, calleeClean: true }); // 7075b4: call 0x6d5a10
        R.ecx = ((R.eax >>> 0)) | 0; // 7075b9: mov ecx, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7075bb: test ecx, ecx
        if (R.zf) { pc = 0x707cc7; continue; } // 7075bd: je 0x707cc7
        pc = 0x7075c3; continue;
      case 0x7075c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7075c3: mov al, byte ptr [esp + 0x6a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7075ca: test al, al
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 7075cc: mov eax, dword ptr [esp + 0x78]
        if (!R.zf) { pc = 0x707697; continue; } // 7075d0: jne 0x707697
        pc = 0x7075d6; continue;
      case 0x7075d6:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7075d6: test eax, eax
        if (!R.zf) { pc = 0x707cc7; continue; } // 7075d8: jne 0x707cc7
        pc = 0x7075de; continue;
      case 0x7075de:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 0x1, 8); // 7075de: cmp byte ptr [esp + 0x16], 1
        if (!R.zf) { pc = 0x70765a; continue; } // 7075e3: jne 0x70765a
        pc = 0x7075e5; continue;
      case 0x7075e5:
        R.sub(R.m.u16(((R.ecx + 0x198) | 0) >>> 0), 0x6e, 16); // 7075e5: cmp word ptr [ecx + 0x198], 0x6e
        if (R.zf) { pc = 0x707cc7; continue; } // 7075ed: je 0x707cc7
        pc = 0x7075f3; continue;
      case 0x7075f3:
        R.ebp = (0x1a5e) | 0; // 7075f3: mov ebp, 0x1a5e
        R.sub(R.m.u16(((R.ecx + 0x35) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 7075f8: cmp word ptr [ecx + 0x35], bp
        if (!R.cL) { pc = 0x707cc7; continue; } // 7075fc: jge 0x707cc7
        pc = 0x707602; continue;
      case 0x707602:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 707602: cmp word ptr [esi + 0x35], bp
        if (R.cLE) { pc = 0x707cc7; continue; } // 707606: jle 0x707cc7
        pc = 0x70760c; continue;
      case 0x70760c:
        R.edi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70760c: mov edi, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 707612: mov eax, 0x2e8ba2e9
        R.edx = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 707617: movsx edx, word ptr [edi + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70761e: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 707620: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 707622: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 707624: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 707627: add edx, eax
        R.sub(((R.edx >>> 0) & 0xff), 0xf, 8); // 707629: cmp dl, 0xf
        if (R.cLE) { pc = 0x707cc7; continue; } // 70762c: jle 0x707cc7
        pc = 0x707632; continue;
      case 0x707632:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707632: mov dl, byte ptr [ecx + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707635: mov al, byte ptr [ecx + 0x2e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707638: mov cl, byte ptr [esi + 0x27]
        R.push(0x0); // 70763b: push 0
        R.push((R.edx >>> 0)); // 70763d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70763e: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 707641: push eax
        R.push((R.ecx >>> 0)); // 707642: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 707643: mov ecx, dword ptr [edi + 0x8f7a]
        R.push((R.edx >>> 0)); // 707649: push edx
        R.push((R.edi >>> 0)); // 70764a: push edi
        R.push(0x21c2); // 70764b: push 0x21c2
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 707650: call 0x6d6f70
        pc = 0x707cc7; continue; // 707655: jmp 0x707cc7
      case 0x70765a:
        R.eax = (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 70765a: movsx eax, byte ptr [esi + 0x1b]
        R.sub((R.eax >>> 0), 0x1c52, 32); // 70765e: cmp eax, 0x1c52
        if (R.cLE) { pc = 0x707cc7; continue; } // 707663: jle 0x707cc7
        pc = 0x707669; continue;
      case 0x707669:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707669: mov dl, byte ptr [ecx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70766c: mov cl, byte ptr [ecx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70766f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707675: push 0
        R.push((R.edx >>> 0)); // 707677: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707678: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 70767b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70767c: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 70767f: push edx
        R.push((R.ecx >>> 0)); // 707680: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707681: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707687: push eax
        R.push(0x21c3); // 707688: push 0x21c3
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70768d: call 0x6d6f70
        pc = 0x707cc7; continue; // 707692: jmp 0x707cc7
      case 0x707697:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707697: test eax, eax
        if (R.zf) { pc = 0x707cc7; continue; } // 707699: je 0x707cc7
        pc = 0x70769f; continue;
      case 0x70769f:
        R.edi = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 70769f: mov edi, dword ptr [esi + 0x6d]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7076a2: test edi, edi
        if (R.zf) { pc = 0x707cc7; continue; } // 7076a4: je 0x707cc7
        pc = 0x7076aa; continue;
      case 0x7076aa:
        R.edx = (R.m.u32(((R.ecx + 0x6d) | 0) >>> 0)) | 0; // 7076aa: mov edx, dword ptr [ecx + 0x6d]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7076ad: test edx, edx
        if (R.zf) { pc = 0x707cc7; continue; } // 7076af: je 0x707cc7
        pc = 0x7076b5; continue;
      case 0x7076b5:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1a5e, 16); // 7076b5: cmp word ptr [esi + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x707cc7; continue; } // 7076bb: jle 0x707cc7
        pc = 0x7076c1; continue;
      case 0x7076c1:
        R.sub(R.m.u16(((R.ecx + 0x35) | 0) >>> 0), 0x1c52, 16); // 7076c1: cmp word ptr [ecx + 0x35], 0x1c52
        if (!R.cL) { pc = 0x707cc7; continue; } // 7076c7: jge 0x707cc7
        pc = 0x7076cd; continue;
      case 0x7076cd:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7076cd: cmp ecx, eax
        if (!R.zf) { pc = 0x707cc7; continue; } // 7076cf: jne 0x707cc7
        pc = 0x7076d5; continue;
      case 0x7076d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7076d5: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7076dc: cmp al, 3
        if (R.zf) { pc = 0x7076e4; continue; } // 7076de: je 0x7076e4
        pc = 0x7076e0; continue;
      case 0x7076e0:
        R.sub(((R.eax >>> 0) & 0xff), 0x39, 8); // 7076e0: cmp al, 0x39
        if (!R.zf) { pc = 0x707727; continue; } // 7076e2: jne 0x707727
        pc = 0x7076e4; continue;
      case 0x7076e4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7076e4: mov al, byte ptr [edi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7076e7: cmp al, 0xa
        if (R.cLE) { pc = 0x707727; continue; } // 7076e9: jle 0x707727
        pc = 0x7076eb; continue;
      case 0x7076eb:
        R.ebx = (((R.m.u8(((R.edx + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 7076eb: movsx ebx, byte ptr [edx + 0x2e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7076ef: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7076f2: sub eax, ebx
        R.sub((R.eax >>> 0), 0x3, 32); // 7076f4: cmp eax, 3
        if (R.cLE) { pc = 0x707727; continue; } // 7076f7: jle 0x707727
        pc = 0x7076f9; continue;
      case 0x7076f9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7076f9: mov dl, byte ptr [ecx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7076fc: mov cl, byte ptr [ecx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7076ff: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707705: push 0
        R.push((R.edx >>> 0)); // 707707: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707708: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 70770b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70770c: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 70770f: push edx
        R.push((R.ecx >>> 0)); // 707710: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707711: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707717: push eax
        R.push(0x21c4); // 707718: push 0x21c4
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70771d: call 0x6d6f70
        pc = 0x707cc7; continue; // 707722: jmp 0x707cc7
      case 0x707727:
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 707727: mov eax, dword ptr [esp + 0x8c]
        R.sub(((R.eax >>> 0) & 0xffff), 0x70, 16); // 70772e: cmp ax, 0x70
        if (R.zf) { pc = 0x707746; continue; } // 707732: je 0x707746
        pc = 0x707734; continue;
      case 0x707734:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6a, 16); // 707734: cmp ax, 0x6a
        if (R.zf) { pc = 0x707746; continue; } // 707738: je 0x707746
        pc = 0x70773a; continue;
      case 0x70773a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x69, 16); // 70773a: cmp ax, 0x69
        if (R.zf) { pc = 0x707746; continue; } // 70773e: je 0x707746
        pc = 0x707740; continue;
      case 0x707740:
        R.sub(((R.eax >>> 0) & 0xffff), 0x12, 16); // 707740: cmp ax, 0x12
        if (!R.zf) { pc = 0x707789; continue; } // 707744: jne 0x707789
        pc = 0x707746; continue;
      case 0x707746:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707746: mov al, byte ptr [edi + 0x36]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 707749: cmp al, 0xa
        if (R.cLE) { pc = 0x707789; continue; } // 70774b: jle 0x707789
        pc = 0x70774d; continue;
      case 0x70774d:
        R.edx = (((R.m.u8(((R.edx + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 70774d: movsx edx, byte ptr [edx + 0x36]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707751: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 707754: sub eax, edx
        R.sub((R.eax >>> 0), 0x3, 32); // 707756: cmp eax, 3
        if (R.cLE) { pc = 0x707789; continue; } // 707759: jle 0x707789
        pc = 0x70775b; continue;
      case 0x70775b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70775b: mov dl, byte ptr [ecx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70775e: mov cl, byte ptr [ecx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707761: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707767: push 0
        R.push((R.edx >>> 0)); // 707769: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70776a: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 70776d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70776e: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 707771: push edx
        R.push((R.ecx >>> 0)); // 707772: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707773: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707779: push eax
        R.push(0x21c5); // 70777a: push 0x21c5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70777f: call 0x6d6f70
        pc = 0x707cc7; continue; // 707784: jmp 0x707cc7
      case 0x707789:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707789: mov edx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 70778f: mov eax, 0x2e8ba2e9
        R.ecx = (((R.m.u16(((R.edx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 707794: movsx ecx, word ptr [edx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70779b: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70779d: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70779f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7077a1: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7077a4: add edx, eax
        R.sub(((R.edx >>> 0) & 0xff), 0x3c, 8); // 7077a6: cmp dl, 0x3c
        if (R.cLE) { pc = 0x707cc7; continue; } // 7077a9: jle 0x707cc7
        pc = 0x7077af; continue;
      case 0x7077af:
        R.ecx = ((R.esi >>> 0)) | 0; // 7077af: mov ecx, esi
        R.call(0x6f4a70, { n: 0, thisEcx: true, calleeClean: false }); // 7077b1: call 0x6f4a70
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7077b6: test al, al
        if (!R.zf) { pc = 0x707cc7; continue; } // 7077b8: jne 0x707cc7
        pc = 0x7077be; continue;
      case 0x7077be:
        R.ecx = ((R.esi >>> 0)) | 0; // 7077be: mov ecx, esi
        R.call(0x6f4a40, { n: 0, thisEcx: true, calleeClean: false }); // 7077c0: call 0x6f4a40
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7077c5: cmp al, 1
        if (!R.zf) { pc = 0x707cc7; continue; } // 7077c7: jne 0x707cc7
        pc = 0x7077cd; continue;
      case 0x7077cd:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7077cd: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.ecx + 0xf5bc) | 0)) | 0; // 7077d3: lea edx, [ecx + 0xf5bc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7077d9: test edx, edx
        if (R.zf) { pc = 0x707cc7; continue; } // 7077db: je 0x707cc7
        pc = 0x7077e1; continue;
      case 0x7077e1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7077e1: mov dl, byte ptr [esi + 0x27]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7077e4: movsx eax, dl
        R.edi = (((R.eax + R.eax * 2 + 0xda7) | 0)) | 0; // 7077e7: lea edi, [eax + eax*2 + 0xda7]
        R.edi = (((R.edi + R.edi * 8) | 0)) | 0; // 7077ee: lea edi, [edi + edi*8]
        R.sub(R.m.u8(((R.ecx + R.edi * 2) | 0) >>> 0), 0x4, 8); // 7077f1: cmp byte ptr [ecx + edi*2], 4
        if (R.cBE) { pc = 0x707cc7; continue; } // 7077f5: jbe 0x707cc7
        pc = 0x7077fb; continue;
      case 0x7077fb:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7077fb: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 7077fe: lea eax, [eax + eax*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0xf5d2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707801: mov bl, byte ptr [ecx + eax*2 + 0xf5d2]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 707808: lea eax, [ecx + eax*2]
        R.sub(((R.ebx >>> 0) & 0xff), 0x41, 8); // 70780b: cmp bl, 0x41
        if (R.cBE) { pc = 0x707cc7; continue; } // 70780e: jbe 0x707cc7
        pc = 0x707814; continue;
      case 0x707814:
        R.sub(R.m.u8(((R.eax + 0xf5d1) | 0) >>> 0), 0x37, 8); // 707814: cmp byte ptr [eax + 0xf5d1], 0x37
        if (R.cBE) { pc = 0x707cc7; continue; } // 70781b: jbe 0x707cc7
        pc = 0x707821; continue;
      case 0x707821:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707821: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 707824: push 0
        R.push((R.edx >>> 0)); // 707826: push edx
        R.push((R.eax >>> 0)); // 707827: push eax
        R.push((R.edx >>> 0)); // 707828: push edx
        R.push((R.eax >>> 0)); // 707829: push eax
        R.push((R.ecx >>> 0)); // 70782a: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70782b: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x21d7); // 707831: push 0x21d7
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 707836: call 0x6d6f70
        pc = 0x707cc7; continue; // 70783b: jmp 0x707cc7
      case 0x707840:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707840: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 707846: test ecx, ecx
        if (R.zf) { pc = 0x707852; continue; } // 707848: je 0x707852
        pc = 0x70784a; continue;
      case 0x70784a:
        R.push((R.esi >>> 0)); // 70784a: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70784b: call 0x6c38c0
        pc = 0x707854; continue; // 707850: jmp 0x707854
      case 0x707852:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 707852: xor eax, eax
        pc = 0x707854; continue;
      case 0x707854:
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 707854: test al, 0x30
        R.ebp = (0x1a5e) | 0; // 707856: mov ebp, 0x1a5e
        if (R.zf) { pc = 0x70788f; continue; } // 70785b: je 0x70788f
        pc = 0x70785d; continue;
      case 0x70785d:
        R.ecx = ((R.esi >>> 0)) | 0; // 70785d: mov ecx, esi
        R.call(0x717c70, { n: 0, thisEcx: true, calleeClean: false }); // 70785f: call 0x717c70
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707864: test al, al
        if (!R.zf) { pc = 0x70788f; continue; } // 707866: jne 0x70788f
        pc = 0x707868; continue;
      case 0x707868:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 707868: cmp word ptr [esi + 0x35], bp
        if (R.cLE) { pc = 0x70788f; continue; } // 70786c: jle 0x70788f
        pc = 0x70786e; continue;
      case 0x70786e:
        R.sub(R.m.u8(((R.esi + 0xb) | 0) >>> 0), 0x1, 8); // 70786e: cmp byte ptr [esi + 0xb], 1
        if (R.cBE) { pc = 0x70788f; continue; } // 707872: jbe 0x70788f
        pc = 0x707874; continue;
      case 0x707874:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707874: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707877: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70787a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707880: push 0
        R.push((R.ecx >>> 0)); // 707882: push ecx
        R.push((R.edx >>> 0)); // 707883: push edx
        R.push((R.eax >>> 0)); // 707884: push eax
        R.push(0x21c7); // 707885: push 0x21c7
        pc = 0x707cbc; continue; // 70788a: jmp 0x707cbc
      case 0x70788f:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70788f: mov eax, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf5aa) | 0) >>> 0), 32); // 707895: cmp esi, dword ptr [eax + 0xf5aa]
        if (!R.zf) { pc = 0x707a11; continue; } // 70789b: jne 0x707a11
        pc = 0x7078a1; continue;
      case 0x7078a1:
        R.edi = (R.m.u32(((R.eax + 0xf5a6) | 0) >>> 0)) | 0; // 7078a1: mov edi, dword ptr [eax + 0xf5a6]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7078a7: test edi, edi
        if (R.zf) { pc = 0x707a11; continue; } // 7078a9: je 0x707a11
        pc = 0x7078af; continue;
      case 0x7078af:
        R.ecx = ((R.edi >>> 0)) | 0; // 7078af: mov ecx, edi
        R.call(0x717c70, { n: 0, thisEcx: true, calleeClean: false }); // 7078b1: call 0x717c70
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7078b6: test al, al
        if (R.zf) { pc = 0x707983; continue; } // 7078b8: je 0x707983
        pc = 0x7078be; continue;
      case 0x7078be:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 7078be: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7078c4: test ecx, ecx
        if (R.zf) { pc = 0x7078d0; continue; } // 7078c6: je 0x7078d0
        pc = 0x7078c8; continue;
      case 0x7078c8:
        R.push((R.edi >>> 0)); // 7078c8: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7078c9: call 0x6c38c0
        pc = 0x7078d2; continue; // 7078ce: jmp 0x7078d2
      case 0x7078d0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7078d0: xor eax, eax
        pc = 0x7078d2; continue;
      case 0x7078d2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x38, 8); // 7078d2: test al, 0x38
        if (R.zf) { pc = 0x707983; continue; } // 7078d4: je 0x707983
        pc = 0x7078da; continue;
      case 0x7078da:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7078da: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8d4a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7078e0: mov ax, word ptr [ecx + 0x8d4a]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5e, 16); // 7078e7: cmp ax, 0x5e
        if (R.zf) { pc = 0x707903; continue; } // 7078eb: je 0x707903
        pc = 0x7078ed; continue;
      case 0x7078ed:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 7078ed: cmp ax, 6
        if (R.zf) { pc = 0x707903; continue; } // 7078f1: je 0x707903
        pc = 0x7078f3; continue;
      case 0x7078f3:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7, 16); // 7078f3: cmp ax, 7
        if (R.zf) { pc = 0x707903; continue; } // 7078f7: je 0x707903
        pc = 0x7078f9; continue;
      case 0x7078f9:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8, 16); // 7078f9: cmp ax, 8
        if (!R.zf) { pc = 0x707983; continue; } // 7078fd: jne 0x707983
        pc = 0x707903; continue;
      case 0x707903:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 707903: mov ax, word ptr [edi + 0x35]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 707907: cmp ax, bp
        if (R.cLE) { pc = 0x707cc7; continue; } // 70790a: jle 0x707cc7
        pc = 0x707910; continue;
      case 0x707910:
        R.sub(R.m.u8(((R.edi + 0x3) | 0) >>> 0), 0x1, 8); // 707910: cmp byte ptr [edi + 3], 1
        if (R.cBE) { pc = 0x70793d; continue; } // 707914: jbe 0x70793d
        pc = 0x707916; continue;
      case 0x707916:
        R.sub(R.m.u8(((R.edi + 0x10) | 0) >>> 0), 0x1, 8); // 707916: cmp byte ptr [edi + 0x10], 1
        if (R.cBE) { pc = 0x70793d; continue; } // 70791a: jbe 0x70793d
        pc = 0x70791c; continue;
      case 0x70791c:
        R.sub(R.m.u8(((R.edi + 0x1) | 0) >>> 0), 0xa, 8); // 70791c: cmp byte ptr [edi + 1], 0xa
        if (R.cBE) { pc = 0x70793d; continue; } // 707920: jbe 0x70793d
        pc = 0x707922; continue;
      case 0x707922:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707922: mov al, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707925: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 707928: push 0
        R.push((R.eax >>> 0)); // 70792a: push eax
        R.push((R.edx >>> 0)); // 70792b: push edx
        R.push((R.ecx >>> 0)); // 70792c: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70792d: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x21c8); // 707933: push 0x21c8
        pc = 0x707cc2; continue; // 707938: jmp 0x707cc2
      case 0x70793d:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 70793d: cmp ax, bp
        if (R.cLE) { pc = 0x707cc7; continue; } // 707940: jle 0x707cc7
        pc = 0x707946; continue;
      case 0x707946:
        R.sub(R.m.u8(((R.edi + 0x1) | 0) >>> 0), 0xa, 8); // 707946: cmp byte ptr [edi + 1], 0xa
        if (R.cBE) { pc = 0x707cc7; continue; } // 70794a: jbe 0x707cc7
        pc = 0x707950; continue;
      case 0x707950:
        R.sub(R.m.u8(((R.edi + 0x3) | 0) >>> 0), 0x1, 8); // 707950: cmp byte ptr [edi + 3], 1
        if (R.cBE) { pc = 0x707cc7; continue; } // 707954: jbe 0x707cc7
        pc = 0x70795a; continue;
      case 0x70795a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70795a: mov al, byte ptr [edi + 0x10b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707960: test al, al
        if (R.zf) { pc = 0x707cc7; continue; } // 707962: je 0x707cc7
        pc = 0x707968; continue;
      case 0x707968:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707968: mov al, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70796b: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 70796e: push 0
        R.push((R.eax >>> 0)); // 707970: push eax
        R.push((R.edx >>> 0)); // 707971: push edx
        R.push((R.ecx >>> 0)); // 707972: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 707973: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x21ca); // 707979: push 0x21ca
        pc = 0x707cc2; continue; // 70797e: jmp 0x707cc2
      case 0x707983:
        R.ecx = ((R.edi >>> 0)) | 0; // 707983: mov ecx, edi
        R.call(0x717c70, { n: 0, thisEcx: true, calleeClean: false }); // 707985: call 0x717c70
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70798a: test al, al
        if (!R.zf) { pc = 0x707cc7; continue; } // 70798c: jne 0x707cc7
        pc = 0x707992; continue;
      case 0x707992:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 707992: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 707998: test ecx, ecx
        if (R.zf) { pc = 0x7079a4; continue; } // 70799a: je 0x7079a4
        pc = 0x70799c; continue;
      case 0x70799c:
        R.push((R.edi >>> 0)); // 70799c: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70799d: call 0x6c38c0
        pc = 0x7079a6; continue; // 7079a2: jmp 0x7079a6
      case 0x7079a4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7079a4: xor eax, eax
        pc = 0x7079a6; continue;
      case 0x7079a6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 7079a6: test al, 0x30
        if (R.zf) { pc = 0x707cc7; continue; } // 7079a8: je 0x707cc7
        pc = 0x7079ae; continue;
      case 0x7079ae:
        R.sub(R.m.u8(((R.edi + 0x2) | 0) >>> 0), 0xa, 8); // 7079ae: cmp byte ptr [edi + 2], 0xa
        if (R.cBE) { pc = 0x707cc7; continue; } // 7079b2: jbe 0x707cc7
        pc = 0x7079b8; continue;
      case 0x7079b8:
        R.sub(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 7079b8: cmp word ptr [edi + 0x35], bp
        if (R.cLE) { pc = 0x707cc7; continue; } // 7079bc: jle 0x707cc7
        pc = 0x7079c2; continue;
      case 0x7079c2:
        R.sub(R.m.u8(((R.edi + 0x3) | 0) >>> 0), 0x1, 8); // 7079c2: cmp byte ptr [edi + 3], 1
        if (R.cBE) { pc = 0x707cc7; continue; } // 7079c6: jbe 0x707cc7
        pc = 0x7079cc; continue;
      case 0x7079cc:
        R.sub(R.m.u8(((R.edi + 0x1) | 0) >>> 0), 0xa, 8); // 7079cc: cmp byte ptr [edi + 1], 0xa
        if (R.cBE) { pc = 0x707cc7; continue; } // 7079d0: jbe 0x707cc7
        pc = 0x7079d6; continue;
      case 0x7079d6:
        R.push(0x2); // 7079d6: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7079d8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7079dd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7079e0: test eax, eax
        if (R.zf) { pc = 0x707cc7; continue; } // 7079e2: je 0x707cc7
        pc = 0x7079e8; continue;
      case 0x7079e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7079e8: mov al, byte ptr [edi + 0x10b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7079ee: test al, al
        if (R.zf) { pc = 0x707cc7; continue; } // 7079f0: je 0x707cc7
        pc = 0x7079f6; continue;
      case 0x7079f6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7079f6: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7079f9: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7079fc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707a02: push 0
        R.push((R.ecx >>> 0)); // 707a04: push ecx
        R.push((R.edx >>> 0)); // 707a05: push edx
        R.push((R.eax >>> 0)); // 707a06: push eax
        R.push(0x21c9); // 707a07: push 0x21c9
        pc = 0x707cbc; continue; // 707a0c: jmp 0x707cbc
      case 0x707a11:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707a11: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707a15: test al, al
        if (!R.zf) { pc = 0x707cc7; continue; } // 707a17: jne 0x707cc7
        pc = 0x707a1d; continue;
      case 0x707a1d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707a1d: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707a21: test al, al
        if (!R.zf) { pc = 0x707ad3; continue; } // 707a23: jne 0x707ad3
        pc = 0x707a29; continue;
      case 0x707a29:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 707a29: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 707a2f: test ecx, ecx
        if (R.zf) { pc = 0x707ad3; continue; } // 707a31: je 0x707ad3
        pc = 0x707a37; continue;
      case 0x707a37:
        R.push((R.ebx >>> 0)); // 707a37: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 707a38: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 707a3d: cmp ax, 1
        if (!R.zf) { pc = 0x707ad3; continue; } // 707a41: jne 0x707ad3
        pc = 0x707a47; continue;
      case 0x707a47:
        R.push(0xa); // 707a47: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707a49: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebx + 0x6d) | 0) >>> 0)) | 0; // 707a4e: mov ecx, dword ptr [ebx + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 707a51: add al, 5
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707a53: movsx eax, al
        R.edx = (((R.m.u8(((R.ecx + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 707a56: movsx edx, byte ptr [ecx + 0x1c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 707a5a: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707a5c: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707a5f: mov cl, byte ptr [ebx + 0xf]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 707a62: add edx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 707a64: cmp edx, eax
        if (R.cLE) { pc = 0x707ad3; continue; } // 707a66: jle 0x707ad3
        pc = 0x707a68; continue;
      case 0x707a68:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 707a68: xor edx, edx
        R.push(0xa); // 707a6a: push 0xa
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 707a6c: mov dl, cl
        R.edi = ((R.edx >>> 0)) | 0; // 707a6e: mov edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707a70: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 707a75: mov ecx, dword ptr [ebx + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 707a78: add al, 5
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707a7a: movsx eax, al
        R.edx = (((R.m.u8(((R.ecx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 707a7d: movsx edx, byte ptr [ecx + 0x57]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 707a81: add edx, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707a83: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 707a86: cmp edx, eax
        if (R.cLE) { pc = 0x707ad3; continue; } // 707a88: jle 0x707ad3
        pc = 0x707a8a; continue;
      case 0x707a8a:
        R.push((R.edi >>> 0)); // 707a8a: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707a8b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707a90: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707a93: test eax, eax
        if (R.zf) { pc = 0x707ad3; continue; } // 707a95: je 0x707ad3
        pc = 0x707a97; continue;
      case 0x707a97:
        R.push(0xa); // 707a97: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707a99: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 707a9e: movsx ecx, byte ptr [esi + 0x100]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707aa5: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 707aa8: inc al
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 707aaa: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707aac: mov dl, byte ptr [ebx + 0xf]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707aaf: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 707ab2: add ecx, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 707ab4: cmp ecx, eax
        if (R.cLE) { pc = 0x707ad3; continue; } // 707ab6: jle 0x707ad3
        pc = 0x707ab8; continue;
      case 0x707ab8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707ab8: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707abb: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707abe: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707ac4: push 0
        R.push((R.ecx >>> 0)); // 707ac6: push ecx
        R.push((R.edx >>> 0)); // 707ac7: push edx
        R.push((R.eax >>> 0)); // 707ac8: push eax
        R.push(0x21d3); // 707ac9: push 0x21d3
        pc = 0x707cbc; continue; // 707ace: jmp 0x707cbc
      case 0x707ad3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707ad3: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707ad7: test al, al
        if (!R.zf) { pc = 0x707cc7; continue; } // 707ad9: jne 0x707cc7
        pc = 0x707adf; continue;
      case 0x707adf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707adf: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707ae3: test al, al
        if (!R.zf) { pc = 0x707cc7; continue; } // 707ae5: jne 0x707cc7
        pc = 0x707aeb; continue;
      case 0x707aeb:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 707aeb: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 707af1: test ecx, ecx
        if (R.zf) { pc = 0x707cc7; continue; } // 707af3: je 0x707cc7
        pc = 0x707af9; continue;
      case 0x707af9:
        R.push((R.ebx >>> 0)); // 707af9: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 707afa: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 707aff: cmp ax, 1
        if (!R.zf) { pc = 0x707cc7; continue; } // 707b03: jne 0x707cc7
        pc = 0x707b09; continue;
      case 0x707b09:
        R.eax = (R.m.u32(((R.ebx + 0x6d) | 0) >>> 0)) | 0; // 707b09: mov eax, dword ptr [ebx + 0x6d]
        R.sub(R.m.u8(((R.eax + 0x1c) | 0) >>> 0), 0xa, 8); // 707b0c: cmp byte ptr [eax + 0x1c], 0xa
        if (!R.cL) { pc = 0x707cc7; continue; } // 707b10: jge 0x707cc7
        pc = 0x707b16; continue;
      case 0x707b16:
        R.ecx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 707b16: mov ecx, dword ptr [ebx + 0x69]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 707b19: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707b1b: mov al, byte ptr [ebx + 0xf]
        R.edx = (((R.m.u8(((R.ecx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 707b1e: movsx edx, byte ptr [ecx + 0x57]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 707b22: add eax, 0xa
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 707b25: cmp edx, eax
        if (!R.cL) { pc = 0x707cc7; continue; } // 707b27: jge 0x707cc7
        pc = 0x707b2d; continue;
      case 0x707b2d:
        R.ebp = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 707b2d: mov ebp, dword ptr [esp + 0x48]
        R.push(0x5); // 707b31: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707b33: mov bl, byte ptr [ebp + 0xf]
        R.edi = ((R.ebx >>> 0)) | 0; // 707b36: mov edi, ebx
        R.edi = (R.logic((R.edi >>> 0) & 0xff, 32)) | 0; // 707b38: and edi, 0xff
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707b3e: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 707b43: mov edx, dword ptr [ebp + 0x69]
        R.ecx = (((R.eax + R.edi * 2 + 0x4) | 0)) | 0; // 707b46: lea ecx, [eax + edi*2 + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707b4a: add esp, 4
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 707b4d: movsx eax, byte ptr [edx + 0x5a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 707b51: cmp eax, ecx
        if (!R.cL) { pc = 0x707cc7; continue; } // 707b53: jge 0x707cc7
        pc = 0x707b59; continue;
      case 0x707b59:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 707b59: cmp bl, 1
        if (R.cBE) { pc = 0x707cc7; continue; } // 707b5c: jbe 0x707cc7
        pc = 0x707b62; continue;
      case 0x707b62:
        R.push((R.edi >>> 0)); // 707b62: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707b63: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707b68: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707b6b: test eax, eax
        if (R.zf) { pc = 0x707cc7; continue; } // 707b6d: je 0x707cc7
        pc = 0x707b73; continue;
      case 0x707b73:
        R.push(0x5); // 707b73: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707b75: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707b7a: mov cl, byte ptr [esi + 0x100]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707b80: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 707b83: inc al
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 707b85: cmp cl, al
        if (!R.cL) { pc = 0x707cc7; continue; } // 707b87: jge 0x707cc7
        pc = 0x707b8d; continue;
      case 0x707b8d:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707b8d: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ebp >>> 0)) | 0; // 707b93: mov ecx, ebp
        R.push(0x0); // 707b95: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707b97: mov dl, byte ptr [ecx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707b9a: mov cl, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 707b9d: push edx
        R.push((R.ecx >>> 0)); // 707b9e: push ecx
        R.push((R.eax >>> 0)); // 707b9f: push eax
        R.push(0x21d4); // 707ba0: push 0x21d4
        pc = 0x707cbc; continue; // 707ba5: jmp 0x707cbc
      case 0x707baa:
        R.eax = (R.m.u32(((R.ecx + 0xf5ae) | 0) >>> 0)) | 0; // 707baa: mov eax, dword ptr [ecx + 0xf5ae]
        R.push(0x0); // 707bb0: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707bb2: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707bb5: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 707bb8: push edx
        R.push((R.eax >>> 0)); // 707bb9: push eax
        R.push((R.ecx >>> 0)); // 707bba: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 707bbb: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fcd); // 707bc1: push 0x1fcd
        pc = 0x707cc2; continue; // 707bc6: jmp 0x707cc2
      case 0x707bcb:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 707bcb: test dl, dl
        if (!R.zf) { pc = 0x707c68; continue; } // 707bcd: jne 0x707c68
        pc = 0x707bd3; continue;
      case 0x707bd3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707bd3: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707bd6: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 707bd9: push 0
        R.push((R.edx >>> 0)); // 707bdb: push edx
        R.push((R.eax >>> 0)); // 707bdc: push eax
        R.push((R.ecx >>> 0)); // 707bdd: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 707bde: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x20f9); // 707be4: push 0x20f9
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707be9: call 0x7002f0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707bee: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707bf4: mov al, byte ptr [ecx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707bfa: test al, al
        if (R.zf) { pc = 0x707cc7; continue; } // 707bfc: je 0x707cc7
        pc = 0x707c02; continue;
      case 0x707c02:
        R.push(0x8); // 707c02: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707c04: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707c09: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707c0c: test eax, eax
        if (!R.zf) { pc = 0x707cc7; continue; } // 707c0e: jne 0x707cc7
        pc = 0x707c14; continue;
      case 0x707c14:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 707c14: mov edx, dword ptr [esi + 0x69]
        R.edi = (0xa16110) | 0; // 707c17: mov edi, 0xa16110
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 707c1c: mov eax, dword ptr [edx + 8]
        pc = 0x707c1f; continue;
      case 0x707c1f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c1f: mov dl, byte ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c21: mov bl, byte ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 707c23: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 707c25: cmp dl, bl
        if (!R.zf) { pc = 0x707c47; continue; } // 707c27: jne 0x707c47
        pc = 0x707c29; continue;
      case 0x707c29:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 707c29: test cl, cl
        if (R.zf) { pc = 0x707c43; continue; } // 707c2b: je 0x707c43
        pc = 0x707c2d; continue;
      case 0x707c2d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c2d: mov dl, byte ptr [eax + 1]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c30: mov bl, byte ptr [edi + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 707c33: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 707c35: cmp dl, bl
        if (!R.zf) { pc = 0x707c47; continue; } // 707c37: jne 0x707c47
        pc = 0x707c39; continue;
      case 0x707c39:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 707c39: add eax, 2
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 707c3c: add edi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 707c3f: test cl, cl
        if (!R.zf) { pc = 0x707c1f; continue; } // 707c41: jne 0x707c1f
        pc = 0x707c43; continue;
      case 0x707c43:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 707c43: xor eax, eax
        pc = 0x707c4c; continue; // 707c45: jmp 0x707c4c
      case 0x707c47:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 707c47: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 707c49: sbb eax, -1
        pc = 0x707c4c; continue;
      case 0x707c4c:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707c4c: test eax, eax
        if (!R.zf) { pc = 0x707cc7; continue; } // 707c4e: jne 0x707cc7
        pc = 0x707c50; continue;
      case 0x707c50:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c50: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c53: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707c56: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707c5c: push 0
        R.push((R.ecx >>> 0)); // 707c5e: push ecx
        R.push((R.edx >>> 0)); // 707c5f: push edx
        R.push((R.eax >>> 0)); // 707c60: push eax
        R.push(0x216c); // 707c61: push 0x216c
        pc = 0x707cbc; continue; // 707c66: jmp 0x707cbc
      case 0x707c68:
        R.eax = (R.m.u32(((R.ecx + 0xf5ae) | 0) >>> 0)) | 0; // 707c68: mov eax, dword ptr [ecx + 0xf5ae]
        R.push(0x0); // 707c6e: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c70: mov dl, byte ptr [eax + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c73: mov al, byte ptr [eax + 0x2e]
        R.push((R.edx >>> 0)); // 707c76: push edx
        R.push((R.eax >>> 0)); // 707c77: push eax
        R.push((R.ecx >>> 0)); // 707c78: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 707c79: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x20fa); // 707c7f: push 0x20fa
        pc = 0x707cc2; continue; // 707c84: jmp 0x707cc2
      case 0x707c86:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c86: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707c8a: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707c8c: mov eax, dword ptr [esi + 0x19e]
        if (!R.zf) { pc = 0x707ca6; continue; } // 707c92: jne 0x707ca6
        pc = 0x707c94; continue;
      case 0x707c94:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c94: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707c97: mov dl, byte ptr [esi + 0x2e]
        R.push(0x0); // 707c9a: push 0
        R.push((R.ecx >>> 0)); // 707c9c: push ecx
        R.push((R.edx >>> 0)); // 707c9d: push edx
        R.push((R.eax >>> 0)); // 707c9e: push eax
        R.push(0x20f9); // 707c9f: push 0x20f9
        pc = 0x707cbc; continue; // 707ca4: jmp 0x707cbc
      case 0x707ca6:
        R.ecx = (R.m.u32(((R.eax + 0xf5ae) | 0) >>> 0)) | 0; // 707ca6: mov ecx, dword ptr [eax + 0xf5ae]
        R.push(0x0); // 707cac: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707cae: mov dl, byte ptr [ecx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707cb1: mov cl, byte ptr [ecx + 0x2e]
        R.push((R.edx >>> 0)); // 707cb4: push edx
        R.push((R.ecx >>> 0)); // 707cb5: push ecx
        R.push((R.eax >>> 0)); // 707cb6: push eax
        R.push(0x20fa); // 707cb7: push 0x20fa
        pc = 0x707cbc; continue;
      case 0x707cbc:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707cbc: mov ecx, dword ptr [eax + 0x8f7a]
        pc = 0x707cc2; continue;
      case 0x707cc2:
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707cc2: call 0x7002f0
        pc = 0x707cc7; continue;
      case 0x707cc7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707cc7: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 707ccb: cmp al, 0xe
        if (!R.zf) { pc = 0x707d8f; continue; } // 707ccd: jne 0x707d8f
        pc = 0x707cd3; continue;
      case 0x707cd3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707cd3: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707cd6: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707cd9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707cdf: push 0
        R.push((R.edx >>> 0)); // 707ce1: push edx
        R.push((R.ecx >>> 0)); // 707ce2: push ecx
        R.push((R.eax >>> 0)); // 707ce3: push eax
        R.push(0x2175); // 707ce4: push 0x2175
        pc = 0x707ce9; continue;
      case 0x707ce9:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707ce9: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707cef: call 0x7002f0
        pc = 0x707cf4; continue;
      case 0x707cf4:
        R.ebx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 707cf4: mov ebx, dword ptr [esp + 0x48]
        pc = 0x707cf8; continue;
      case 0x707cf8:
        R.push(0x3); // 707cf8: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707cfa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707cff: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707d02: test eax, eax
        if (R.zf) { pc = 0x707e2b; continue; } // 707d04: je 0x707e2b
        pc = 0x707d0a; continue;
      case 0x707d0a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707d0a: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 707d10: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 707d15: cmp al, 0xff
        if (R.cLE) { pc = 0x707e2b; continue; } // 707d17: jle 0x707e2b
        pc = 0x707d1d; continue;
      case 0x707d1d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707d1d: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707d20: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707d26: push 0
        R.push((R.ecx >>> 0)); // 707d28: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707d29: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707d2f: push eax
        R.push(0x20ed); // 707d30: push 0x20ed
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 707d35: call 0x70a860
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707d3a: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 707d40: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707d45: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 707d4b: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 707d4d: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707d52: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 707d55: cmp bl, cl
        if (R.zf) { pc = 0x708893; continue; } // 707d57: je 0x708893
        pc = 0x707d5d; continue;
      case 0x707d5d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707d5d: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707d61: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 707d65: cmp al, cl
        if (R.zf) { pc = 0x707d78; continue; } // 707d67: je 0x707d78
        pc = 0x707d69; continue;
      case 0x707d69:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707d69: movsx edx, al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707d6c: movsx eax, cl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 707d6f: dec edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 707d70: cmp edx, eax
        if (!R.zf) { pc = 0x70892f; continue; } // 707d72: jne 0x70892f
        pc = 0x707d78; continue;
      case 0x707d78:
        R.push(0x28); // 707d78: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707d7a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707d7f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707d82: test eax, eax
        if (!R.zf) { pc = 0x70892f; continue; } // 707d84: jne 0x70892f
        pc = 0x707d8a; continue;
      case 0x707d8a:
        pc = 0x708912; continue; // 707d8a: jmp 0x708912
      case 0x707d8f:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 707d8f: cmp al, 0xf
        if (!R.zf) { pc = 0x707cf4; continue; } // 707d91: jne 0x707cf4
        pc = 0x707d97; continue;
      case 0x707d97:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707d97: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707d9a: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707d9d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707da3: push 0
        R.push((R.edx >>> 0)); // 707da5: push edx
        R.push((R.ecx >>> 0)); // 707da6: push ecx
        R.push((R.eax >>> 0)); // 707da7: push eax
        R.push(0x2176); // 707da8: push 0x2176
        pc = 0x707ce9; continue; // 707dad: jmp 0x707ce9
      case 0x707db2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707db2: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707db5: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707dbb: movsx eax, al
        R.push(0x0); // 707dbe: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 707dc0: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 707dc3: lea edx, [eax + eax*8]
        R.eax = (((R.ecx + R.edx * 2 + 0xf5bc) | 0)) | 0; // 707dc6: lea eax, [ecx + edx*2 + 0xf5bc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0xf5bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707dcd: mov dl, byte ptr [ecx + edx*2 + 0xf5bc]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 707dd4: inc dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 707dd6: mov byte ptr [eax], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707dd8: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707ddb: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707dde: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 707de4: push ecx
        R.push((R.edx >>> 0)); // 707de5: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707de6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707dec: push eax
        R.push(0x2000); // 707ded: push 0x2000
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707df2: call 0x7002f0
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x3, 8); // 707df7: cmp byte ptr [esp + 0x6a4], 3
        if (!R.zf) { pc = 0x707cf8; continue; } // 707dff: jne 0x707cf8
        pc = 0x707e05; continue;
      case 0x707e05:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707e05: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707e08: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707e0b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707e11: push 0
        R.push((R.ecx >>> 0)); // 707e13: push ecx
        R.push((R.edx >>> 0)); // 707e14: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707e15: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707e1b: push eax
        R.push(0x212e); // 707e1c: push 0x212e
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707e21: call 0x7002f0
        pc = 0x707cf8; continue; // 707e26: jmp 0x707cf8
      case 0x707e2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707e2b: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 707e32: cmp al, 3
        if (R.zf) { pc = 0x70882b; continue; } // 707e34: je 0x70882b
        pc = 0x707e3a; continue;
      case 0x707e3a:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 707e3a: cmp al, 4
        if (R.zf) { pc = 0x70882b; continue; } // 707e3c: je 0x70882b
        pc = 0x707e42; continue;
      case 0x707e42:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707e42: mov cl, byte ptr [esp + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 707e46: test cl, cl
        if (!R.zf) { pc = 0x707e86; continue; } // 707e48: jne 0x707e86
        pc = 0x707e4a; continue;
      case 0x707e4a:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), 0x3, 8); // 707e4a: cmp byte ptr [esi + 0xc], 3
        if (!R.zf) { pc = 0x707e86; continue; } // 707e4e: jne 0x707e86
        pc = 0x707e50; continue;
      case 0x707e50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707e50: mov al, byte ptr [esi + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707e53: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707e56: mov cl, byte ptr [esi + 0x2e]
        R.push(0x0); // 707e59: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707e5b: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707e5d: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 707e63: push edx
        R.push((R.ecx >>> 0)); // 707e64: push ecx
        R.push((R.eax >>> 0)); // 707e65: push eax
        if (R.zf) { pc = 0x707e6f; continue; } // 707e66: je 0x707e6f
        pc = 0x707e68; continue;
      case 0x707e68:
        R.push(0x2011); // 707e68: push 0x2011
        pc = 0x707e74; continue; // 707e6d: jmp 0x707e74
      case 0x707e6f:
        R.push(0x1fd5); // 707e6f: push 0x1fd5
        pc = 0x707e74; continue;
      case 0x707e74:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707e74: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707e7a: call 0x7002f0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707e7f: mov al, byte ptr [esp + 0x6a4]
        pc = 0x707e86; continue;
      case 0x707e86:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 707e86: cmp al, 5
        if (R.zf) { pc = 0x70877a; continue; } // 707e88: je 0x70877a
        pc = 0x707e8e; continue;
      case 0x707e8e:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 707e8e: cmp al, 6
        if (R.zf) { pc = 0x70877a; continue; } // 707e90: je 0x70877a
        pc = 0x707e96; continue;
      case 0x707e96:
        R.push(0x3); // 707e96: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707e98: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707e9d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707ea0: test eax, eax
        if (R.zf) { pc = 0x707f80; continue; } // 707ea2: je 0x707f80
        pc = 0x707ea8; continue;
      case 0x707ea8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707ea8: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 707eae: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 707eb3: cmp al, 0xff
        if (R.cLE) { pc = 0x707f80; continue; } // 707eb5: jle 0x707f80
        pc = 0x707ebb; continue;
      case 0x707ebb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707ebb: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707ebe: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707ec4: push 0
        R.push((R.edx >>> 0)); // 707ec6: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707ec7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707ecd: push eax
        R.push(0x20ed); // 707ece: push 0x20ed
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 707ed3: call 0x70a860
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707ed8: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 707ede: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707ee3: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 707ee9: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 707eeb: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707ef0: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 707ef3: cmp bl, cl
        if (!R.zf) { pc = 0x707f42; continue; } // 707ef5: jne 0x707f42
        pc = 0x707ef7; continue;
      case 0x707ef7:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707ef7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707efd: push 0
        R.push((R.ecx >>> 0)); // 707eff: push ecx
        R.push((R.eax >>> 0)); // 707f00: push eax
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707f01: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x20df); // 707f07: push 0x20df
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 707f0c: call 0x70a860
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 707f11: movsx eax, byte ptr [esp + 0x12]
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 707f16: movsx ecx, byte ptr [esp + 0x13]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 707f1b: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 707f1d: add ecx, 3
        R.push((R.ecx >>> 0)); // 707f20: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707f21: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707f26: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707f29: test eax, eax
        if (R.cLE) { pc = 0x7088e6; continue; } // 707f2b: jle 0x7088e6
        pc = 0x707f31; continue;
      case 0x707f31:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707f31: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707f34: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707f3a: push 0
        R.push((R.edx >>> 0)); // 707f3c: push edx
        pc = 0x7088d5; continue; // 707f3d: jmp 0x7088d5
      case 0x707f42:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707f42: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707f46: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 707f4a: cmp al, cl
        if (R.zf) { pc = 0x707f5d; continue; } // 707f4c: je 0x707f5d
        pc = 0x707f4e; continue;
      case 0x707f4e:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707f4e: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 707f51: movsx ecx, cl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 707f54: dec eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 707f55: cmp eax, ecx
        if (!R.zf) { pc = 0x70892f; continue; } // 707f57: jne 0x70892f
        pc = 0x707f5d; continue;
      case 0x707f5d:
        R.push(0x28); // 707f5d: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707f5f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707f64: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707f67: test eax, eax
        if (!R.zf) { pc = 0x70892f; continue; } // 707f69: jne 0x70892f
        pc = 0x707f6f; continue;
      case 0x707f6f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707f6f: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707f72: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707f78: push 0
        R.push((R.edx >>> 0)); // 707f7a: push edx
        pc = 0x70891e; continue; // 707f7b: jmp 0x70891e
      case 0x707f80:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707f80: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 707f84: test al, al
        if (!R.zf) { pc = 0x707fca; continue; } // 707f86: jne 0x707fca
        pc = 0x707f88; continue;
      case 0x707f88:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707f88: mov al, byte ptr [esp + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 707f8c: cmp al, 0x14
        if (R.cL) { pc = 0x707fca; continue; } // 707f8e: jl 0x707fca
        pc = 0x707f90; continue;
      case 0x707f90:
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 707f90: cmp al, 0x28
        if (R.cLE) { pc = 0x707f9b; continue; } // 707f92: jle 0x707f9b
        pc = 0x707f94; continue;
      case 0x707f94:
        R.edi = (0x1fa1) | 0; // 707f94: mov edi, 0x1fa1
        pc = 0x707faa; continue; // 707f99: jmp 0x707faa
      case 0x707f9b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 707f9b: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 707f9d: cmp al, 0x19
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 707f9f: setg cl
        R.ecx = (R.add((R.ecx >>> 0), 0x1f9f, 32)) | 0; // 707fa2: add ecx, 0x1f9f
        R.edi = ((R.ecx >>> 0)) | 0; // 707fa8: mov edi, ecx
        pc = 0x707faa; continue;
      case 0x707faa:
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 707faa: mov edx, dword ptr [esp + 0x64]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707fae: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707fb1: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 707fb7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707fb8: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 707fbb: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707fbc: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 707fc2: push edx
        R.push((R.eax >>> 0)); // 707fc3: push eax
        R.push((R.edi >>> 0)); // 707fc4: push edi
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 707fc5: call 0x7002f0
        pc = 0x707fca; continue;
      case 0x707fca:
        R.push(0x3); // 707fca: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 707fcc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 707fd1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 707fd4: test eax, eax
        if (R.zf) { pc = 0x70802c; continue; } // 707fd6: je 0x70802c
        pc = 0x707fd8; continue;
      case 0x707fd8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707fd8: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 707fde: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 707fe3: cmp al, 0xff
        if (R.cLE) { pc = 0x70802c; continue; } // 707fe5: jle 0x70802c
        pc = 0x707fe7; continue;
      case 0x707fe7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 707fe7: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 707fea: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 707ff0: push 0
        R.push((R.ecx >>> 0)); // 707ff2: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 707ff3: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 707ff9: push eax
        R.push(0x20ed); // 707ffa: push 0x20ed
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 707fff: call 0x70a860
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708004: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70800a: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70800f: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 708015: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 708017: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70801c: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70801f: cmp bl, cl
        if (!R.zf) { pc = 0x7083a6; continue; } // 708021: jne 0x7083a6
        pc = 0x708027; continue;
      case 0x708027:
        pc = 0x708893; continue; // 708027: jmp 0x708893
      case 0x70802c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70802c: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 708030: test al, al
        if (!R.zf) { pc = 0x708349; continue; } // 708032: jne 0x708349
        pc = 0x708038; continue;
      case 0x708038:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708038: mov al, byte ptr [esi + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70803b: test al, al
        if (R.zf) { pc = 0x70808b; continue; } // 70803d: je 0x70808b
        pc = 0x70803f; continue;
      case 0x70803f:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), 0x1, 8); // 70803f: cmp byte ptr [esi + 0xc], 1
        if (!R.zf) { pc = 0x70808b; continue; } // 708043: jne 0x70808b
        pc = 0x708045; continue;
      case 0x708045:
        R.push(0x21b6); // 708045: push 0x21b6
        R.ecx = ((R.esi >>> 0)) | 0; // 70804a: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70804c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708051: test eax, eax
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708053: mov eax, dword ptr [esi + 0x19e]
        if (R.zf) { pc = 0x708073; continue; } // 708059: je 0x708073
        pc = 0x70805b; continue;
      case 0x70805b:
        R.edx = (((R.m.u16(((R.esi + 0x3d) | 0) >>> 0)) << 16 >> 16)) | 0; // 70805b: movsx edx, word ptr [esi + 0x3d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70805f: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 708062: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708063: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 708066: push ecx
        R.push((R.edx >>> 0)); // 708067: push edx
        R.push((R.eax >>> 0)); // 708068: push eax
        R.push(0x21b6); // 708069: push 0x21b6
        pc = 0x708214; continue; // 70806e: jmp 0x708214
      case 0x708073:
        R.ecx = (((R.m.u16(((R.esi + 0x3d) | 0) >>> 0)) << 16 >> 16)) | 0; // 708073: movsx ecx, word ptr [esi + 0x3d]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708077: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 70807a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70807b: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 70807e: push edx
        R.push((R.ecx >>> 0)); // 70807f: push ecx
        R.push((R.eax >>> 0)); // 708080: push eax
        R.push(0x2010); // 708081: push 0x2010
        pc = 0x708214; continue; // 708086: jmp 0x708214
      case 0x70808b:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x3d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70808b: mov di, word ptr [esi + 0x3d]
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 70808f: cmp di, 1
        if (!R.zf) { pc = 0x7080b0; continue; } // 708093: jne 0x7080b0
        pc = 0x708095; continue;
      case 0x708095:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708095: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708098: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70809b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x1); // 7080a1: push 1
        R.push((R.edx >>> 0)); // 7080a3: push edx
        R.push((R.ecx >>> 0)); // 7080a4: push ecx
        R.push((R.eax >>> 0)); // 7080a5: push eax
        R.push(0x200f); // 7080a6: push 0x200f
        pc = 0x708214; continue; // 7080ab: jmp 0x708214
      case 0x7080b0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7080b0: mov ax, word ptr [esi + 0x3f]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7080b4: cmp ax, 1
        if (!R.zf) { pc = 0x7080d5; continue; } // 7080b8: jne 0x7080d5
        pc = 0x7080ba; continue;
      case 0x7080ba:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7080ba: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7080bd: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7080c0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x1); // 7080c6: push 1
        R.push((R.edx >>> 0)); // 7080c8: push edx
        R.push((R.ecx >>> 0)); // 7080c9: push ecx
        R.push((R.eax >>> 0)); // 7080ca: push eax
        R.push(0x200b); // 7080cb: push 0x200b
        pc = 0x708214; continue; // 7080d0: jmp 0x708214
      case 0x7080d5:
        R.sub(R.m.u16(((R.esi + 0x43) | 0) >>> 0), 0x1, 16); // 7080d5: cmp word ptr [esi + 0x43], 1
        if (!R.zf) { pc = 0x7080f7; continue; } // 7080da: jne 0x7080f7
        pc = 0x7080dc; continue;
      case 0x7080dc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7080dc: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7080df: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7080e2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x1); // 7080e8: push 1
        R.push((R.edx >>> 0)); // 7080ea: push edx
        R.push((R.ecx >>> 0)); // 7080eb: push ecx
        R.push((R.eax >>> 0)); // 7080ec: push eax
        R.push(0x2012); // 7080ed: push 0x2012
        pc = 0x708214; continue; // 7080f2: jmp 0x708214
      case 0x7080f7:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7080f7: cmp ax, 0xa
        if (R.cL) { pc = 0x708128; continue; } // 7080fb: jl 0x708128
        pc = 0x7080fd; continue;
      case 0x7080fd:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7080fd: movsx ecx, ax
        R.eax = ((R.ecx >>> 0)) | 0; // 708100: mov eax, ecx
        R.ebp = (0xa) | 0; // 708102: mov ebp, 0xa
        R.edx = R.eax < 0 ? -1 : 0; // 708107: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 708108: idiv ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 70810a: test edx, edx
        if (!R.zf) { pc = 0x708128; continue; } // 70810c: jne 0x708128
        pc = 0x70810e; continue;
      case 0x70810e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70810e: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708111: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 708117: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708118: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 70811b: push edx
        R.push((R.ecx >>> 0)); // 70811c: push ecx
        R.push((R.eax >>> 0)); // 70811d: push eax
        R.push(0x200b); // 70811e: push 0x200b
        pc = 0x708214; continue; // 708123: jmp 0x708214
      case 0x708128:
        R.sub(((R.edi >>> 0) & 0xffff), 0x32, 16); // 708128: cmp di, 0x32
        if (R.zf) { pc = 0x7081fc; continue; } // 70812c: je 0x7081fc
        pc = 0x708132; continue;
      case 0x708132:
        R.sub(((R.edi >>> 0) & 0xffff), 0x64, 16); // 708132: cmp di, 0x64
        if (R.cL) { pc = 0x70814b; continue; } // 708136: jl 0x70814b
        pc = 0x708138; continue;
      case 0x708138:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 708138: movsx eax, di
        R.edx = R.eax < 0 ? -1 : 0; // 70813b: cdq 
        R.ecx = (0x64) | 0; // 70813c: mov ecx, 0x64
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 708141: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 708143: test edx, edx
        if (R.zf) { pc = 0x7081fc; continue; } // 708145: je 0x7081fc
        pc = 0x70814b; continue;
      case 0x70814b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70814b: mov cx, word ptr [esi + 0x41]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 70814f: cmp cx, di
        if (R.zf) { pc = 0x70818c; continue; } // 708152: je 0x70818c
        pc = 0x708154; continue;
      case 0x708154:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x32, 16); // 708154: cmp cx, 0x32
        if (R.zf) { pc = 0x70816f; continue; } // 708158: je 0x70816f
        pc = 0x70815a; continue;
      case 0x70815a:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x64, 16); // 70815a: cmp cx, 0x64
        if (R.cL) { pc = 0x70818c; continue; } // 70815e: jl 0x70818c
        pc = 0x708160; continue;
      case 0x708160:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 708160: movsx eax, cx
        R.edx = R.eax < 0 ? -1 : 0; // 708163: cdq 
        R.edi = (0x64) | 0; // 708164: mov edi, 0x64
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 708169: idiv edi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 70816b: test edx, edx
        if (!R.zf) { pc = 0x70818c; continue; } // 70816d: jne 0x70818c
        pc = 0x70816f; continue;
      case 0x70816f:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70816f: mov eax, dword ptr [esi + 0x19e]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 708175: movsx edx, cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708178: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 70817b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70817c: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 70817f: push ecx
        R.push((R.edx >>> 0)); // 708180: push edx
        R.push((R.eax >>> 0)); // 708181: push eax
        R.push(0x200c); // 708182: push 0x200c
        pc = 0x708214; continue; // 708187: jmp 0x708214
      case 0x70818c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x43) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70818c: mov ax, word ptr [esi + 0x43]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 708190: cmp ax, cx
        if (R.zf) { pc = 0x7081c3; continue; } // 708193: je 0x7081c3
        pc = 0x708195; continue;
      case 0x708195:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 708195: cmp ax, 0x64
        if (R.cL) { pc = 0x7081c3; continue; } // 708199: jl 0x7081c3
        pc = 0x70819b; continue;
      case 0x70819b:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70819b: movsx ecx, ax
        R.eax = ((R.ecx >>> 0)) | 0; // 70819e: mov eax, ecx
        R.edi = (0x64) | 0; // 7081a0: mov edi, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 7081a5: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 7081a6: idiv edi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7081a8: test edx, edx
        if (!R.zf) { pc = 0x7081c3; continue; } // 7081aa: jne 0x7081c3
        pc = 0x7081ac; continue;
      case 0x7081ac:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7081ac: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7081af: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 7081b5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7081b6: mov cl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 7081b9: push ecx
        R.push((R.edx >>> 0)); // 7081ba: push edx
        R.push((R.eax >>> 0)); // 7081bb: push eax
        R.push(0x200d); // 7081bc: push 0x200d
        pc = 0x708214; continue; // 7081c1: jmp 0x708214
      case 0x7081c3:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x45) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7081c3: mov cx, word ptr [esi + 0x45]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 7081c7: cmp cx, 1
        if (R.zf) { pc = 0x7081e2; continue; } // 7081cb: je 0x7081e2
        pc = 0x7081cd; continue;
      case 0x7081cd:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x5, 16); // 7081cd: cmp cx, 5
        if (R.cL) { pc = 0x70821f; continue; } // 7081d1: jl 0x70821f
        pc = 0x7081d3; continue;
      case 0x7081d3:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7081d3: movsx eax, cx
        R.edx = R.eax < 0 ? -1 : 0; // 7081d6: cdq 
        R.edi = (0x5) | 0; // 7081d7: mov edi, 5
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 7081dc: idiv edi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7081de: test edx, edx
        if (!R.zf) { pc = 0x70821f; continue; } // 7081e0: jne 0x70821f
        pc = 0x7081e2; continue;
      case 0x7081e2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7081e2: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7081e5: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7081eb: movsx ecx, cx
        R.push((R.ecx >>> 0)); // 7081ee: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7081ef: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 7081f2: push edx
        R.push((R.ecx >>> 0)); // 7081f3: push ecx
        R.push((R.eax >>> 0)); // 7081f4: push eax
        R.push(0x200e); // 7081f5: push 0x200e
        pc = 0x708214; continue; // 7081fa: jmp 0x708214
      case 0x7081fc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7081fc: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7081ff: mov eax, dword ptr [esi + 0x19e]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 708205: movsx edx, di
        R.push((R.edx >>> 0)); // 708208: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708209: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 70820c: push ecx
        R.push((R.edx >>> 0)); // 70820d: push edx
        R.push((R.eax >>> 0)); // 70820e: push eax
        R.push(0x200a); // 70820f: push 0x200a
        pc = 0x708214; continue;
      case 0x708214:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708214: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70821a: call 0x7002f0
        pc = 0x70821f; continue;
      case 0x70821f:
        R.push(0x219f); // 70821f: push 0x219f
        R.ecx = ((R.esi >>> 0)) | 0; // 708224: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 708226: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70822b: test eax, eax
        if (R.zf) { pc = 0x70824a; continue; } // 70822d: je 0x70824a
        pc = 0x70822f; continue;
      case 0x70822f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70822f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708232: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708235: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70823b: push 0
        R.push((R.ecx >>> 0)); // 70823d: push ecx
        R.push((R.edx >>> 0)); // 70823e: push edx
        R.push((R.eax >>> 0)); // 70823f: push eax
        R.push(0x219f); // 708240: push 0x219f
        pc = 0x70833e; continue; // 708245: jmp 0x70833e
      case 0x70824a:
        R.push(0x21a0); // 70824a: push 0x21a0
        R.ecx = ((R.esi >>> 0)) | 0; // 70824f: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 708251: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708256: test eax, eax
        if (R.zf) { pc = 0x708275; continue; } // 708258: je 0x708275
        pc = 0x70825a; continue;
      case 0x70825a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70825a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70825d: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708260: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708266: push 0
        R.push((R.ecx >>> 0)); // 708268: push ecx
        R.push((R.edx >>> 0)); // 708269: push edx
        R.push((R.eax >>> 0)); // 70826a: push eax
        R.push(0x21a0); // 70826b: push 0x21a0
        pc = 0x70833e; continue; // 708270: jmp 0x70833e
      case 0x708275:
        R.push(0x21a1); // 708275: push 0x21a1
        R.ecx = ((R.esi >>> 0)) | 0; // 70827a: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70827c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708281: test eax, eax
        if (R.zf) { pc = 0x7082a0; continue; } // 708283: je 0x7082a0
        pc = 0x708285; continue;
      case 0x708285:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708285: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708288: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70828b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708291: push 0
        R.push((R.ecx >>> 0)); // 708293: push ecx
        R.push((R.edx >>> 0)); // 708294: push edx
        R.push((R.eax >>> 0)); // 708295: push eax
        R.push(0x21a1); // 708296: push 0x21a1
        pc = 0x70833e; continue; // 70829b: jmp 0x70833e
      case 0x7082a0:
        R.push(0x21b0); // 7082a0: push 0x21b0
        R.ecx = ((R.esi >>> 0)) | 0; // 7082a5: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7082a7: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7082ac: test eax, eax
        if (R.zf) { pc = 0x7082c8; continue; } // 7082ae: je 0x7082c8
        pc = 0x7082b0; continue;
      case 0x7082b0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7082b0: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7082b3: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7082b6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7082bc: push 0
        R.push((R.ecx >>> 0)); // 7082be: push ecx
        R.push((R.edx >>> 0)); // 7082bf: push edx
        R.push((R.eax >>> 0)); // 7082c0: push eax
        R.push(0x21b0); // 7082c1: push 0x21b0
        pc = 0x70833e; continue; // 7082c6: jmp 0x70833e
      case 0x7082c8:
        R.push(0x21b3); // 7082c8: push 0x21b3
        R.ecx = ((R.esi >>> 0)) | 0; // 7082cd: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7082cf: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7082d4: test eax, eax
        if (R.zf) { pc = 0x7082f0; continue; } // 7082d6: je 0x7082f0
        pc = 0x7082d8; continue;
      case 0x7082d8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7082d8: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7082db: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7082de: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7082e4: push 0
        R.push((R.ecx >>> 0)); // 7082e6: push ecx
        R.push((R.edx >>> 0)); // 7082e7: push edx
        R.push((R.eax >>> 0)); // 7082e8: push eax
        R.push(0x21b3); // 7082e9: push 0x21b3
        pc = 0x70833e; continue; // 7082ee: jmp 0x70833e
      case 0x7082f0:
        R.push(0x21b4); // 7082f0: push 0x21b4
        R.ecx = ((R.esi >>> 0)) | 0; // 7082f5: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7082f7: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7082fc: test eax, eax
        if (R.zf) { pc = 0x708318; continue; } // 7082fe: je 0x708318
        pc = 0x708300; continue;
      case 0x708300:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708300: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708303: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708306: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70830c: push 0
        R.push((R.ecx >>> 0)); // 70830e: push ecx
        R.push((R.edx >>> 0)); // 70830f: push edx
        R.push((R.eax >>> 0)); // 708310: push eax
        R.push(0x21b4); // 708311: push 0x21b4
        pc = 0x70833e; continue; // 708316: jmp 0x70833e
      case 0x708318:
        R.push(0x21b5); // 708318: push 0x21b5
        R.ecx = ((R.esi >>> 0)) | 0; // 70831d: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70831f: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708324: test eax, eax
        if (R.zf) { pc = 0x708349; continue; } // 708326: je 0x708349
        pc = 0x708328; continue;
      case 0x708328:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708328: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70832b: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70832e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708334: push 0
        R.push((R.ecx >>> 0)); // 708336: push ecx
        R.push((R.edx >>> 0)); // 708337: push edx
        R.push((R.eax >>> 0)); // 708338: push eax
        R.push(0x21b5); // 708339: push 0x21b5
        pc = 0x70833e; continue;
      case 0x70833e:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70833e: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 708344: call 0x7002f0
        pc = 0x708349; continue;
      case 0x708349:
        R.push(0x3); // 708349: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70834b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 708350: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708353: test eax, eax
        if (R.zf) { pc = 0x7083bb; continue; } // 708355: je 0x7083bb
        pc = 0x708357; continue;
      case 0x708357:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708357: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70835d: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 708362: cmp al, 0xff
        if (R.cLE) { pc = 0x7083bb; continue; } // 708364: jle 0x7083bb
        pc = 0x708366; continue;
      case 0x708366:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708366: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708369: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70836f: push 0
        R.push((R.ecx >>> 0)); // 708371: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708372: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 708378: push eax
        R.push(0x20ed); // 708379: push 0x20ed
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 70837e: call 0x70a860
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708383: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 708389: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70838e: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 708394: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 708396: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70839b: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70839e: cmp bl, cl
        if (R.zf) { pc = 0x708893; continue; } // 7083a0: je 0x708893
        pc = 0x7083a6; continue;
      case 0x7083a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7083a6: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7083aa: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7083ae: cmp al, cl
        if (R.zf) { pc = 0x707d78; continue; } // 7083b0: je 0x707d78
        pc = 0x7083b6; continue;
      case 0x7083b6:
        pc = 0x707d69; continue; // 7083b6: jmp 0x707d69
      case 0x7083bb:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7083bb: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x1a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7083c1: mov al, byte ptr [edx + 0x1a4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7083c7: test al, al
        if (!R.zf) { pc = 0x70840c; continue; } // 7083c9: jne 0x70840c
        pc = 0x7083cb; continue;
      case 0x7083cb:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 7083cb: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7083d1: test ecx, ecx
        if (R.zf) { pc = 0x70840c; continue; } // 7083d3: je 0x70840c
        pc = 0x7083d5; continue;
      case 0x7083d5:
        R.push((R.ebx >>> 0)); // 7083d5: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7083d6: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7083db: cmp ax, 1
        if (!R.zf) { pc = 0x70840c; continue; } // 7083df: jne 0x70840c
        pc = 0x7083e1; continue;
      case 0x7083e1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7083e1: mov cl, byte ptr [esp + 0x20]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7083e5: test cl, cl
        if (R.zf) { pc = 0x70840c; continue; } // 7083e7: je 0x70840c
        pc = 0x7083e9; continue;
      case 0x7083e9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7083e9: mov dl, byte ptr [ebx + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7083ec: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7083f2: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 7083f5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7083f6: mov cl, byte ptr [ebx + 0x2e]
        R.push((R.edx >>> 0)); // 7083f9: push edx
        R.push((R.ecx >>> 0)); // 7083fa: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7083fb: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 708401: push eax
        R.push(0x1fe1); // 708402: push 0x1fe1
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 708407: call 0x7002f0
        pc = 0x70840c; continue;
      case 0x70840c:
        R.push(0x3); // 70840c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70840e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 708413: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708416: test eax, eax
        if (R.zf) { pc = 0x70847e; continue; } // 708418: je 0x70847e
        pc = 0x70841a; continue;
      case 0x70841a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70841a: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 708420: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 708425: cmp al, 0xff
        if (R.cLE) { pc = 0x70847e; continue; } // 708427: jle 0x70847e
        pc = 0x708429; continue;
      case 0x708429:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708429: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70842c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708432: push 0
        R.push((R.edx >>> 0)); // 708434: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708435: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70843b: push eax
        R.push(0x20ed); // 70843c: push 0x20ed
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 708441: call 0x70a860
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708446: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70844c: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708451: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 708457: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 708459: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70845e: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 708461: cmp bl, cl
        if (R.zf) { pc = 0x707ef7; continue; } // 708463: je 0x707ef7
        pc = 0x708469; continue;
      case 0x708469:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708469: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70846d: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 708471: cmp al, cl
        if (R.zf) { pc = 0x707f5d; continue; } // 708473: je 0x707f5d
        pc = 0x708479; continue;
      case 0x708479:
        pc = 0x707f4e; continue; // 708479: jmp 0x707f4e
      case 0x70847e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70847e: mov cl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 708482: inc cl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 708484: mov byte ptr [esp + 0x12], cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708488: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70848e: mov al, byte ptr [ecx + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 708494: test al, al
        if (R.zf) { pc = 0x7084b4; continue; } // 708496: je 0x7084b4
        pc = 0x708498; continue;
      case 0x708498:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708498: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 70849b: push 0
        R.push((R.eax >>> 0)); // 70849d: push eax
        R.push((R.ecx >>> 0)); // 70849e: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70849f: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fd2); // 7084a5: push 0x1fd2
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 7084aa: call 0x70a860
        pc = 0x708844; continue; // 7084af: jmp 0x708844
      case 0x7084b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7084b4: mov al, byte ptr [esp + 0x4f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7084b8: test al, al
        if (!R.zf) { pc = 0x70872d; continue; } // 7084ba: jne 0x70872d
        pc = 0x7084c0; continue;
      case 0x7084c0:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 7084c0: movsx eax, byte ptr [esp + 0x13]
        R.edi = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 7084c5: movsx edi, byte ptr [esp + 0x12]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7084ca: sub edi, eax
        R.ebp = (0x3de) | 0; // 7084cc: mov ebp, 0x3de
        R.sub((R.edi >>> 0), 0x2, 32); // 7084d1: cmp edi, 2
        if (!R.zf) { pc = 0x708521; continue; } // 7084d4: jne 0x708521
        pc = 0x7084d6; continue;
      case 0x7084d6:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 7084d6: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 7084dd: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7084e2: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 7084e4: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 7084e6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7084e8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7084eb: add edx, eax
        R.sub((R.edx >>> 0), 0x46, 32); // 7084ed: cmp edx, 0x46
        if (R.cL) { pc = 0x7084fb; continue; } // 7084f0: jl 0x7084fb
        pc = 0x7084f2; continue;
      case 0x7084f2:
        R.sub(R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 7084f2: cmp word ptr [ecx + 0x8ed4], bp
        if (R.zf) { pc = 0x708500; continue; } // 7084f9: je 0x708500
        pc = 0x7084fb; continue;
      case 0x7084fb:
        R.sub((R.edx >>> 0), 0x6a, 32); // 7084fb: cmp edx, 0x6a
        if (R.cL) { pc = 0x708521; continue; } // 7084fe: jl 0x708521
        pc = 0x708500; continue;
      case 0x708500:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708500: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 708503: push 0
        R.push((R.edx >>> 0)); // 708505: push edx
        R.push((R.ecx >>> 0)); // 708506: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 708507: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fd0); // 70850d: push 0x1fd0
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 708512: call 0x70a860
        R.push(0x3fc66666); // 708517: push 0x3fc66666
        pc = 0x708830; continue; // 70851c: jmp 0x708830
      case 0x708521:
        R.sub((R.edi >>> 0), 0x1, 32); // 708521: cmp edi, 1
        if (R.zf) { pc = 0x70852e; continue; } // 708524: je 0x70852e
        pc = 0x708526; continue;
      case 0x708526:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708526: mov al, byte ptr [esp + 0x26]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70852a: test al, al
        if (R.zf) { pc = 0x708569; continue; } // 70852c: je 0x708569
        pc = 0x70852e; continue;
      case 0x70852e:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70852e: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 708535: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70853a: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70853c: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70853e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 708540: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 708543: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 708545: cmp edx, 0x50
        if (R.cL) { pc = 0x708553; continue; } // 708548: jl 0x708553
        pc = 0x70854a; continue;
      case 0x70854a:
        R.sub(R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 70854a: cmp word ptr [ecx + 0x8ed4], bp
        if (R.zf) { pc = 0x708558; continue; } // 708551: je 0x708558
        pc = 0x708553; continue;
      case 0x708553:
        R.sub((R.edx >>> 0), 0x6e, 32); // 708553: cmp edx, 0x6e
        if (R.cL) { pc = 0x708569; continue; } // 708556: jl 0x708569
        pc = 0x708558; continue;
      case 0x708558:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708558: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70855b: push 0
        R.push((R.edx >>> 0)); // 70855d: push edx
        R.push((R.ecx >>> 0)); // 70855e: push ecx
        R.push(0x1fd1); // 70855f: push 0x1fd1
        pc = 0x708765; continue; // 708564: jmp 0x708765
      case 0x708569:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708569: mov dl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70856d: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 708571: cmp al, dl
        if (!R.zf) { pc = 0x7086a5; continue; } // 708573: jne 0x7086a5
        pc = 0x708579; continue;
      case 0x708579:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708579: mov al, byte ptr [esp + 0x26]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70857d: test al, al
        if (!R.zf) { pc = 0x7086a5; continue; } // 70857f: jne 0x7086a5
        pc = 0x708585; continue;
      case 0x708585:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 708585: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70858c: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 708591: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 708593: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 708595: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 708597: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70859a: add edx, eax
        R.sub((R.edx >>> 0), 0x46, 32); // 70859c: cmp edx, 0x46
        if (R.cL) { pc = 0x7086a5; continue; } // 70859f: jl 0x7086a5
        pc = 0x7085a5; continue;
      case 0x7085a5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7085a5: mov al, byte ptr [esp + 0x4e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7085a9: test al, al
        if (!R.zf) { pc = 0x7086a5; continue; } // 7085ab: jne 0x7086a5
        pc = 0x7085b1; continue;
      case 0x7085b1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7085b1: mov bl, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0xff); // 7085b4: mov byte ptr [esp + 0x27], 0xff
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7085b9: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7085bb: sete dl
        R.push((R.edx >>> 0)); // 7085be: push edx
        R.call(0x6cbbb0, { n: 1, thisEcx: true, calleeClean: true }); // 7085bf: call 0x6cbbb0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7085c4: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7085ca: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7085cc: mov al, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 7085cf: push eax
        R.call(0x6cbbb0, { n: 1, thisEcx: true, calleeClean: true }); // 7085d0: call 0x6cbbb0
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7085d5: cmp al, bl
        if (!R.cL) { pc = 0x7085e9; continue; } // 7085d7: jge 0x7085e9
        pc = 0x7085d9; continue;
      case 0x7085d9:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7085d9: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7085dd: mov edx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7085e3: mov bl, byte ptr [ecx + edx + 4]
        pc = 0x7085ed; continue; // 7085e7: jmp 0x7085ed
      case 0x7085e9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7085e9: mov bl, byte ptr [esp + 0x27]
        pc = 0x7085ed; continue;
      case 0x7085ed:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7085ed: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 7085f3: mov eax, 0x2e8ba2e9
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 7085f8: movsx edx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7085ff: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 708601: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 708603: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 708605: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 708608: add edx, eax
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 70860a: cmp bl, 0xff
        if (!R.zf) { pc = 0x708642; continue; } // 70860d: jne 0x708642
        pc = 0x70860f; continue;
      case 0x70860f:
        R.sub(((R.edx >>> 0) & 0xffff), 0x55, 16); // 70860f: cmp dx, 0x55
        if (R.cL) { pc = 0x70861b; continue; } // 708613: jl 0x70861b
        pc = 0x708615; continue;
      case 0x708615:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5a, 16); // 708615: cmp dx, 0x5a
        if (R.cL) { pc = 0x708621; continue; } // 708619: jl 0x708621
        pc = 0x70861b; continue;
      case 0x70861b:
        R.sub(((R.edx >>> 0) & 0xffff), 0x73, 16); // 70861b: cmp dx, 0x73
        if (R.cL) { pc = 0x708636; continue; } // 70861f: jl 0x708636
        pc = 0x708621; continue;
      case 0x708621:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708621: mov dl, byte ptr [esi + 0x27]
        R.push(0x3fb9999a); // 708624: push 0x3fb9999a
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 708629: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70862b: sete dl
        R.edi = (0x1fd8) | 0; // 70862e: mov edi, 0x1fd8
        R.push((R.edx >>> 0)); // 708633: push edx
        pc = 0x70867c; continue; // 708634: jmp 0x70867c
      case 0x708636:
        R.edi = (0x1fd6) | 0; // 708636: mov edi, 0x1fd6
        R.push(0x3faccccd); // 70863b: push 0x3faccccd
        pc = 0x708673; continue; // 708640: jmp 0x708673
      case 0x708642:
        R.sub(((R.edx >>> 0) & 0xffff), 0x55, 16); // 708642: cmp dx, 0x55
        if (R.cL) { pc = 0x70864e; continue; } // 708646: jl 0x70864e
        pc = 0x708648; continue;
      case 0x708648:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5a, 16); // 708648: cmp dx, 0x5a
        if (R.cL) { pc = 0x708654; continue; } // 70864c: jl 0x708654
        pc = 0x70864e; continue;
      case 0x70864e:
        R.sub(((R.edx >>> 0) & 0xffff), 0x73, 16); // 70864e: cmp dx, 0x73
        if (R.cL) { pc = 0x708669; continue; } // 708652: jl 0x708669
        pc = 0x708654; continue;
      case 0x708654:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708654: mov dl, byte ptr [esi + 0x27]
        R.push(0x3fd33333); // 708657: push 0x3fd33333
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70865c: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70865e: sete dl
        R.edi = (0x1fd9) | 0; // 708661: mov edi, 0x1fd9
        R.push((R.edx >>> 0)); // 708666: push edx
        pc = 0x70867c; continue; // 708667: jmp 0x70867c
      case 0x708669:
        R.edi = (0x1fd7) | 0; // 708669: mov edi, 0x1fd7
        R.push(0x3fb33333); // 70866e: push 0x3fb33333
        pc = 0x708673; continue;
      case 0x708673:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708673: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 708676: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708678: sete al
        R.push((R.eax >>> 0)); // 70867b: push eax
        pc = 0x70867c; continue;
      case 0x70867c:
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 70867c: call 0x6bb950
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708681: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708684: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70868a: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 70868d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70868e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 708694: push edx
        R.push((R.eax >>> 0)); // 708695: push eax
        R.push((R.edi >>> 0)); // 708696: push edi
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 708697: call 0x70a860
        R.ebx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 70869c: mov ebx, dword ptr [esp + 0x48]
        pc = 0x708844; continue; // 7086a0: jmp 0x708844
      case 0x7086a5:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7086a5: test edi, edi
        if (!R.cL) { pc = 0x70872d; continue; } // 7086a7: jge 0x70872d
        pc = 0x7086ad; continue;
      case 0x7086ad:
        R.sub((R.edi >>> 0), 0xfffffffd, 32); // 7086ad: cmp edi, -3
        if (R.cLE) { pc = 0x70872d; continue; } // 7086b0: jle 0x70872d
        pc = 0x7086b2; continue;
      case 0x7086b2:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 7086b2: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 7086b9: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7086be: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 7086c0: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 7086c2: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7086c4: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7086c7: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 7086c9: cmp edx, 0x50
        if (!R.cL) { pc = 0x7086f7; continue; } // 7086cc: jge 0x7086f7
        pc = 0x7086ce; continue;
      case 0x7086ce:
        R.sub((R.edx >>> 0), 0x46, 32); // 7086ce: cmp edx, 0x46
        if (R.cL) { pc = 0x7086da; continue; } // 7086d1: jl 0x7086da
        pc = 0x7086d3; continue;
      case 0x7086d3:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x1, 8); // 7086d3: cmp byte ptr [esp + 0x12], 1
        if (R.zf) { pc = 0x7086f7; continue; } // 7086d8: je 0x7086f7
        pc = 0x7086da; continue;
      case 0x7086da:
        R.sub((R.edx >>> 0), 0x3c, 32); // 7086da: cmp edx, 0x3c
        if (R.cL) { pc = 0x70872d; continue; } // 7086dd: jl 0x70872d
        pc = 0x7086df; continue;
      case 0x7086df:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x1, 8); // 7086df: cmp byte ptr [esp + 0x12], 1
        if (!R.zf) { pc = 0x70872d; continue; } // 7086e4: jne 0x70872d
        pc = 0x7086e6; continue;
      case 0x7086e6:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 7086e6: movsx eax, byte ptr [esp + 0x13]
        R.edi = (0x1) | 0; // 7086eb: mov edi, 1
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7086f0: sub edi, eax
        R.sub((R.edi >>> 0), 0xfffffffe, 32); // 7086f2: cmp edi, -2
        if (!R.zf) { pc = 0x70872d; continue; } // 7086f5: jne 0x70872d
        pc = 0x7086f7; continue;
      case 0x7086f7:
        R.sub(((R.edx >>> 0) & 0xffff), 0x55, 16); // 7086f7: cmp dx, 0x55
        if (R.cL) { pc = 0x708703; continue; } // 7086fb: jl 0x708703
        pc = 0x7086fd; continue;
      case 0x7086fd:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5a, 16); // 7086fd: cmp dx, 0x5a
        if (R.cL) { pc = 0x708709; continue; } // 708701: jl 0x708709
        pc = 0x708703; continue;
      case 0x708703:
        R.sub(((R.edx >>> 0) & 0xffff), 0x73, 16); // 708703: cmp dx, 0x73
        if (R.cL) { pc = 0x708710; continue; } // 708707: jl 0x708710
        pc = 0x708709; continue;
      case 0x708709:
        R.edi = (0x1fdb) | 0; // 708709: mov edi, 0x1fdb
        pc = 0x708715; continue; // 70870e: jmp 0x708715
      case 0x708710:
        R.edi = (0x1fda) | 0; // 708710: mov edi, 0x1fda
        pc = 0x708715; continue;
      case 0x708715:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708715: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 708718: push 0
        R.push((R.edx >>> 0)); // 70871a: push edx
        R.push((R.ecx >>> 0)); // 70871b: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70871c: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push((R.edi >>> 0)); // 708722: push edi
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 708723: call 0x70a860
        pc = 0x708844; continue; // 708728: jmp 0x708844
      case 0x70872d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70872d: mov al, byte ptr [esp + 0x26]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 708731: test al, al
        if (R.zf) { pc = 0x708844; continue; } // 708733: je 0x708844
        pc = 0x708739; continue;
      case 0x708739:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 708739: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 708740: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 708745: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 708747: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 708749: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70874b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70874e: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 708750: cmp edx, 0x50
        if (!R.cL) { pc = 0x708844; continue; } // 708753: jge 0x708844
        pc = 0x708759; continue;
      case 0x708759:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708759: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70875c: push 0
        R.push((R.edx >>> 0)); // 70875e: push edx
        R.push((R.ecx >>> 0)); // 70875f: push ecx
        R.push(0x1fdc); // 708760: push 0x1fdc
        pc = 0x708765; continue;
      case 0x708765:
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 708765: mov ecx, dword ptr [ecx + 0x8f7a]
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 70876b: call 0x70a860
        R.push(0x3fb9999a); // 708770: push 0x3fb9999a
        pc = 0x708830; continue; // 708775: jmp 0x708830
      case 0x70877a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70877a: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 708780: xor edi, edi
        R.push(0x3fb9999a); // 708782: push 0x3fb9999a
        R.push((R.esi >>> 0)); // 708787: push esi
        R.m.w32(((R.ecx + 0x4786) | 0) >>> 0, (R.edi >>> 0)); // 708788: mov dword ptr [ecx + 0x4786], edi
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70878e: mov edx, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 708794: mov ecx, dword ptr [esp + 0x68]
        R.m.w32(((R.edx + 0x4782) | 0) >>> 0, (R.edi >>> 0)); // 708798: mov dword ptr [edx + 0x4782], edi
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70879e: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.eax + 0x4786) | 0) >>> 0)) | 0; // 7087a4: mov edx, dword ptr [eax + 0x4786]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7087aa: add edx, ecx
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, (R.edx >>> 0)); // 7087ac: mov dword ptr [eax + 0x4786], edx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7087b2: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 7087b8: mov edx, dword ptr [esp + 0x64]
        R.ebp = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 7087bc: mov ebp, dword ptr [eax + 0x4782]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 7087c2: add ebp, edx
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ebp >>> 0)); // 7087c4: mov dword ptr [eax + 0x4782], ebp
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7087ca: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 7087d0: call 0x6bb8d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7087d5: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7087d8: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7087db: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 7087e1: push edi
        R.push((R.ecx >>> 0)); // 7087e2: push ecx
        R.push((R.edx >>> 0)); // 7087e3: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7087e4: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7087ea: push eax
        R.push(0x20f7); // 7087eb: push 0x20f7
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7087f0: call 0x7002f0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7087f5: mov ax, word ptr [esp + 0x58]
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7087fa: mov word ptr [esi + 0x39], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7087fe: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 708802: test al, al
        if (R.zf) { pc = 0x704aca; continue; } // 708804: je 0x704aca
        pc = 0x70880a; continue;
      case 0x70880a:
        R.m.w16(((R.esi + 0x3d) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x3d) | 0) >>> 0), -1, 16)); // 70880a: dec word ptr [esi + 0x3d]
        R.m.w16(((R.esi + 0x3f) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x3f) | 0) >>> 0), -1, 16)); // 70880e: dec word ptr [esi + 0x3f]
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x41) | 0) >>> 0), -1, 16)); // 708812: dec word ptr [esi + 0x41]
        R.m.w16(((R.esi + 0x43) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x43) | 0) >>> 0), -1, 16)); // 708816: dec word ptr [esi + 0x43]
        R.m.w16(((R.esi + 0x45) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x45) | 0) >>> 0), -1, 16)); // 70881a: dec word ptr [esi + 0x45]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70881e: mov al, byte ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 708821: dec al
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 708823: mov byte ptr [esi + 0xc], al
        pc = 0x704aca; continue; // 708826: jmp 0x704aca
      case 0x70882b:
        R.push(0x3fa00000); // 70882b: push 0x3fa00000
        pc = 0x708830; continue;
      case 0x708830:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708830: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708833: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 708839: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70883b: sete al
        R.push((R.eax >>> 0)); // 70883e: push eax
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 70883f: call 0x6bb950
        pc = 0x708844; continue;
      case 0x708844:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708844: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70884a: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70884f: cmp al, 0xff
        if (R.cLE) { pc = 0x70897e; continue; } // 708851: jle 0x70897e
        pc = 0x708857; continue;
      case 0x708857:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708857: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70885a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708860: push 0
        R.push((R.ecx >>> 0)); // 708862: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708863: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 708869: push eax
        R.push(0x20ed); // 70886a: push 0x20ed
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 70886f: call 0x70a860
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708874: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70887a: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70887f: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 708885: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 708887: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70888c: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70888f: cmp bl, cl
        if (!R.zf) { pc = 0x7088ed; continue; } // 708891: jne 0x7088ed
        pc = 0x708893; continue;
      case 0x708893:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708893: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708899: push 0
        R.push((R.ecx >>> 0)); // 70889b: push ecx
        R.push((R.eax >>> 0)); // 70889c: push eax
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70889d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x20df); // 7088a3: push 0x20df
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 7088a8: call 0x70a860
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 7088ad: movsx edx, byte ptr [esp + 0x12]
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 7088b2: movsx eax, byte ptr [esp + 0x13]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7088b7: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 7088b9: add eax, 3
        R.push((R.eax >>> 0)); // 7088bc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7088bd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7088c2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7088c5: test eax, eax
        if (R.cLE) { pc = 0x7088e6; continue; } // 7088c7: jle 0x7088e6
        pc = 0x7088c9; continue;
      case 0x7088c9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7088c9: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7088cc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7088d2: push 0
        R.push((R.ecx >>> 0)); // 7088d4: push ecx
        pc = 0x7088d5; continue;
      case 0x7088d5:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7088d5: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7088db: push eax
        R.push(0x20d9); // 7088dc: push 0x20d9
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 7088e1: call 0x70a860
        pc = 0x7088e6; continue;
      case 0x7088e6:
        R.push(0x40400000); // 7088e6: push 0x40400000
        pc = 0x708934; continue; // 7088eb: jmp 0x708934
      case 0x7088ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7088ed: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7088f1: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7088f5: cmp al, cl
        if (R.zf) { pc = 0x708904; continue; } // 7088f7: je 0x708904
        pc = 0x7088f9; continue;
      case 0x7088f9:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7088f9: movsx edx, al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7088fc: movsx eax, cl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7088ff: dec edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 708900: cmp edx, eax
        if (!R.zf) { pc = 0x70892f; continue; } // 708902: jne 0x70892f
        pc = 0x708904; continue;
      case 0x708904:
        R.push(0x28); // 708904: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 708906: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70890b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70890e: test eax, eax
        if (!R.zf) { pc = 0x70892f; continue; } // 708910: jne 0x70892f
        pc = 0x708912; continue;
      case 0x708912:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708912: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708915: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70891b: push 0
        R.push((R.ecx >>> 0)); // 70891d: push ecx
        pc = 0x70891e; continue;
      case 0x70891e:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70891e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 708924: push eax
        R.push(0x20d9); // 708925: push 0x20d9
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 70892a: call 0x70a860
        pc = 0x70892f; continue;
      case 0x70892f:
        R.push(0x3fb9999a); // 70892f: push 0x3fb9999a
        pc = 0x708934; continue;
      case 0x708934:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708934: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 70893a: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 70893b: call 0x6bb8d0
        R.push(0x0); // 708940: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 708942: mov ecx, esi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 708944: call 0x716e10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708949: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70894d: test al, al
        if (R.zf) { pc = 0x704b02; continue; } // 70894f: je 0x704b02
        pc = 0x708955; continue;
      case 0x708955:
        R.m.w16(((R.esi + 0x3d) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x3d) | 0) >>> 0), -1, 16)); // 708955: dec word ptr [esi + 0x3d]
        R.m.w16(((R.esi + 0x3f) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x3f) | 0) >>> 0), -1, 16)); // 708959: dec word ptr [esi + 0x3f]
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x41) | 0) >>> 0), -1, 16)); // 70895d: dec word ptr [esi + 0x41]
        R.m.w16(((R.esi + 0x43) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x43) | 0) >>> 0), -1, 16)); // 708961: dec word ptr [esi + 0x43]
        R.m.w16(((R.esi + 0x45) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x45) | 0) >>> 0), -1, 16)); // 708965: dec word ptr [esi + 0x45]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708969: mov al, byte ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 70896c: dec al
        R.edi = (R.pop()) | 0; // 70896e: pop edi
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70896f: mov byte ptr [esi + 0xc], al
        R.esi = (R.pop()) | 0; // 708972: pop esi
        R.ebp = (R.pop()) | 0; // 708973: pop ebp
        R.ebx = (R.pop()) | 0; // 708974: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 708975: add esp, 0x684
        return R.ret(6); // 70897b: ret 0x18
      case 0x70897e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70897e: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 708982: test al, al
        if (R.zf) { pc = 0x7089c5; continue; } // 708984: je 0x7089c5
        pc = 0x708986; continue;
      case 0x708986:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708986: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70898a: test al, al
        if (!R.zf) { pc = 0x7089c5; continue; } // 70898c: jne 0x7089c5
        pc = 0x70898e; continue;
      case 0x70898e:
        R.ecx = (R.m.u32(((R.ebx + 0x19e) | 0) >>> 0)) | 0; // 70898e: mov ecx, dword ptr [ebx + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 708994: test ecx, ecx
        if (R.zf) { pc = 0x7089c5; continue; } // 708996: je 0x7089c5
        pc = 0x708998; continue;
      case 0x708998:
        R.push((R.ebx >>> 0)); // 708998: push ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 708999: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70899e: cmp ax, 1
        if (!R.zf) { pc = 0x7089c5; continue; } // 7089a2: jne 0x7089c5
        pc = 0x7089a4; continue;
      case 0x7089a4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7089a4: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7089a7: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7089aa: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7089b0: push 0
        R.push((R.edx >>> 0)); // 7089b2: push edx
        R.push((R.ecx >>> 0)); // 7089b3: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7089b4: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7089ba: push eax
        R.push(0x20d5); // 7089bb: push 0x20d5
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7089c0: call 0x7002f0
        pc = 0x7089c5; continue;
      case 0x7089c5:
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x1, 8); // 7089c5: cmp byte ptr [esp + 0x6a4], 1
        if (!R.zf) { pc = 0x708e39; continue; } // 7089cd: jne 0x708e39
        pc = 0x7089d3; continue;
      case 0x7089d3:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7089d3: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x3ca3d70a); // 7089d9: push 0x3ca3d70a
        R.push((R.esi >>> 0)); // 7089de: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 7089df: call 0x6bb8d0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7089e4: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7089e7: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x96); // 7089ed: push 0x96
        R.push((R.edx >>> 0)); // 7089f2: push edx
        R.call(0x6cf710, { n: 2, thisEcx: true, calleeClean: true }); // 7089f3: call 0x6cf710
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7089f8: mov bl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7089fb: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708a01: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708a03: sete al
        R.push(0xffffff79); // 708a06: push 0xffffff79
        R.push((R.eax >>> 0)); // 708a0b: push eax
        R.call(0x6cf710, { n: 2, thisEcx: true, calleeClean: true }); // 708a0c: call 0x6cf710
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708a11: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708a14: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 708a1a: movsx eax, al
        R.push(0x0); // 708a1d: push 0
        R.push(0x21a3); // 708a1f: push 0x21a3
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 708a24: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 708a27: lea edx, [eax + eax*8]
        R.eax = (((R.ecx + R.edx * 2 + 0xf5bd) | 0)) | 0; // 708a2a: lea eax, [ecx + edx*2 + 0xf5bd]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708a31: mov cl, byte ptr [ecx + edx*2 + 0xf5bd]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 708a38: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 708a3a: mov byte ptr [eax], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708a3c: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708a3f: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 708a45: push eax
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708a46: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708a4b: test eax, eax
        if (R.zf) { pc = 0x708a66; continue; } // 708a4d: je 0x708a66
        pc = 0x708a4f; continue;
      case 0x708a4f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708a4f: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708a52: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708a58: push 0
        R.push((R.ecx >>> 0)); // 708a5a: push ecx
        R.push((R.eax >>> 0)); // 708a5b: push eax
        R.push(0x21a3); // 708a5c: push 0x21a3
        pc = 0x708d0b; continue; // 708a61: jmp 0x708d0b
      case 0x708a66:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708a66: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708a69: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 708a6f: push 0
        R.push(0x21a4); // 708a71: push 0x21a4
        R.push((R.edx >>> 0)); // 708a76: push edx
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708a77: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708a7c: test eax, eax
        if (R.zf) { pc = 0x708a97; continue; } // 708a7e: je 0x708a97
        pc = 0x708a80; continue;
      case 0x708a80:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708a80: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708a83: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708a89: push 0
        R.push((R.ecx >>> 0)); // 708a8b: push ecx
        R.push((R.eax >>> 0)); // 708a8c: push eax
        R.push(0x21a4); // 708a8d: push 0x21a4
        pc = 0x708d0b; continue; // 708a92: jmp 0x708d0b
      case 0x708a97:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708a97: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708a9a: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 708aa0: push 0
        R.push(0x21a5); // 708aa2: push 0x21a5
        R.push((R.edx >>> 0)); // 708aa7: push edx
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708aa8: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708aad: test eax, eax
        if (R.zf) { pc = 0x708ac8; continue; } // 708aaf: je 0x708ac8
        pc = 0x708ab1; continue;
      case 0x708ab1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708ab1: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708ab4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708aba: push 0
        R.push((R.ecx >>> 0)); // 708abc: push ecx
        R.push((R.eax >>> 0)); // 708abd: push eax
        R.push(0x21a5); // 708abe: push 0x21a5
        pc = 0x708d0b; continue; // 708ac3: jmp 0x708d0b
      case 0x708ac8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708ac8: mov bl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708acb: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708ad1: test bl, bl
        R.push(0x0); // 708ad3: push 0
        R.push(0x21a6); // 708ad5: push 0x21a6
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708ada: sete dl
        R.push((R.edx >>> 0)); // 708add: push edx
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708ade: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708ae3: test eax, eax
        if (R.zf) { pc = 0x708b03; continue; } // 708ae5: je 0x708b03
        pc = 0x708ae7; continue;
      case 0x708ae7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708ae7: mov bl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708aea: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708af0: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708af2: sete cl
        R.push(0x0); // 708af5: push 0
        R.push((R.ecx >>> 0)); // 708af7: push ecx
        R.push((R.eax >>> 0)); // 708af8: push eax
        R.push(0x21a6); // 708af9: push 0x21a6
        pc = 0x708d0b; continue; // 708afe: jmp 0x708d0b
      case 0x708b03:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708b03: mov bl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708b06: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708b0c: test bl, bl
        R.push(0x0); // 708b0e: push 0
        R.push(0x21a7); // 708b10: push 0x21a7
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708b15: sete dl
        R.push((R.edx >>> 0)); // 708b18: push edx
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708b19: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708b1e: test eax, eax
        if (R.zf) { pc = 0x708b3e; continue; } // 708b20: je 0x708b3e
        pc = 0x708b22; continue;
      case 0x708b22:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708b22: mov bl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708b25: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708b2b: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708b2d: sete cl
        R.push(0x0); // 708b30: push 0
        R.push((R.ecx >>> 0)); // 708b32: push ecx
        R.push((R.eax >>> 0)); // 708b33: push eax
        R.push(0x21a7); // 708b34: push 0x21a7
        pc = 0x708d0b; continue; // 708b39: jmp 0x708d0b
      case 0x708b3e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708b3e: mov bl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708b41: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708b47: test bl, bl
        R.push(0x0); // 708b49: push 0
        R.push(0x21a8); // 708b4b: push 0x21a8
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708b50: sete dl
        R.push((R.edx >>> 0)); // 708b53: push edx
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708b54: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708b59: test eax, eax
        if (R.zf) { pc = 0x708b79; continue; } // 708b5b: je 0x708b79
        pc = 0x708b5d; continue;
      case 0x708b5d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708b5d: mov bl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708b60: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708b66: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708b68: sete cl
        R.push(0x0); // 708b6b: push 0
        R.push((R.ecx >>> 0)); // 708b6d: push ecx
        R.push((R.eax >>> 0)); // 708b6e: push eax
        R.push(0x21a8); // 708b6f: push 0x21a8
        pc = 0x708d0b; continue; // 708b74: jmp 0x708d0b
      case 0x708b79:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708b79: mov bl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708b7c: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708b82: test bl, bl
        R.push(0x0); // 708b84: push 0
        R.push(0x21a9); // 708b86: push 0x21a9
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708b8b: sete dl
        R.push((R.edx >>> 0)); // 708b8e: push edx
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708b8f: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708b94: test eax, eax
        if (R.zf) { pc = 0x708bb4; continue; } // 708b96: je 0x708bb4
        pc = 0x708b98; continue;
      case 0x708b98:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708b98: mov bl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708b9b: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708ba1: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708ba3: sete cl
        R.push(0x0); // 708ba6: push 0
        R.push((R.ecx >>> 0)); // 708ba8: push ecx
        R.push((R.eax >>> 0)); // 708ba9: push eax
        R.push(0x21a9); // 708baa: push 0x21a9
        pc = 0x708d0b; continue; // 708baf: jmp 0x708d0b
      case 0x708bb4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708bb4: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708bb7: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 708bbd: push 0
        R.push(0x21aa); // 708bbf: push 0x21aa
        R.push((R.edx >>> 0)); // 708bc4: push edx
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708bc5: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708bca: test eax, eax
        if (R.zf) { pc = 0x708be5; continue; } // 708bcc: je 0x708be5
        pc = 0x708bce; continue;
      case 0x708bce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708bce: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708bd1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708bd7: push 0
        R.push((R.ecx >>> 0)); // 708bd9: push ecx
        R.push((R.eax >>> 0)); // 708bda: push eax
        R.push(0x21aa); // 708bdb: push 0x21aa
        pc = 0x708d0b; continue; // 708be0: jmp 0x708d0b
      case 0x708be5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708be5: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708be8: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 708bee: lea edx, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 708bf2: push edx
        R.push(0x21ab); // 708bf3: push 0x21ab
        R.push((R.eax >>> 0)); // 708bf8: push eax
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708bf9: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708bfe: test eax, eax
        if (R.zf) { pc = 0x708c1c; continue; } // 708c00: je 0x708c1c
        pc = 0x708c02; continue;
      case 0x708c02:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 708c02: mov ecx, dword ptr [esp + 0x3c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708c06: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708c09: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 708c0f: push ecx
        R.push((R.edx >>> 0)); // 708c10: push edx
        R.push((R.eax >>> 0)); // 708c11: push eax
        R.push(0x21ab); // 708c12: push 0x21ab
        pc = 0x708d0b; continue; // 708c17: jmp 0x708d0b
      case 0x708c1c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708c1c: mov bl, byte ptr [esi + 0x27]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 708c1f: lea eax, [esp + 0x3c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708c23: test bl, bl
        R.push((R.eax >>> 0)); // 708c25: push eax
        R.push(0x21ac); // 708c26: push 0x21ac
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708c2b: sete cl
        R.push((R.ecx >>> 0)); // 708c2e: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708c2f: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708c35: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708c3a: test eax, eax
        if (R.zf) { pc = 0x708c5d; continue; } // 708c3c: je 0x708c5d
        pc = 0x708c3e; continue;
      case 0x708c3e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708c3e: mov bl, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 708c41: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708c45: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 708c4b: push edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708c4c: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708c4e: sete cl
        R.push((R.ecx >>> 0)); // 708c51: push ecx
        R.push((R.eax >>> 0)); // 708c52: push eax
        R.push(0x21ac); // 708c53: push 0x21ac
        pc = 0x708d0b; continue; // 708c58: jmp 0x708d0b
      case 0x708c5d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708c5d: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708c60: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 708c66: lea edx, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 708c6a: push edx
        R.push(0x21ad); // 708c6b: push 0x21ad
        R.push((R.eax >>> 0)); // 708c70: push eax
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708c71: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708c76: test eax, eax
        if (R.zf) { pc = 0x708c91; continue; } // 708c78: je 0x708c91
        pc = 0x708c7a; continue;
      case 0x708c7a:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 708c7a: mov ecx, dword ptr [esp + 0x3c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708c7e: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708c81: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 708c87: push ecx
        R.push((R.edx >>> 0)); // 708c88: push edx
        R.push((R.eax >>> 0)); // 708c89: push eax
        R.push(0x21ad); // 708c8a: push 0x21ad
        pc = 0x708d0b; continue; // 708c8f: jmp 0x708d0b
      case 0x708c91:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708c91: mov bl, byte ptr [esi + 0x27]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 708c94: lea eax, [esp + 0x3c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708c98: test bl, bl
        R.push((R.eax >>> 0)); // 708c9a: push eax
        R.push(0x21ae); // 708c9b: push 0x21ae
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708ca0: sete cl
        R.push((R.ecx >>> 0)); // 708ca3: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708ca4: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708caa: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708caf: test eax, eax
        if (R.zf) { pc = 0x708ccf; continue; } // 708cb1: je 0x708ccf
        pc = 0x708cb3; continue;
      case 0x708cb3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708cb3: mov bl, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 708cb6: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708cba: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 708cc0: push edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708cc1: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708cc3: sete cl
        R.push((R.ecx >>> 0)); // 708cc6: push ecx
        R.push((R.eax >>> 0)); // 708cc7: push eax
        R.push(0x21ae); // 708cc8: push 0x21ae
        pc = 0x708d0b; continue; // 708ccd: jmp 0x708d0b
      case 0x708ccf:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708ccf: mov bl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708cd2: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 708cd8: lea edx, [esp + 0x3c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708cdc: test bl, bl
        R.push((R.edx >>> 0)); // 708cde: push edx
        R.push(0x21af); // 708cdf: push 0x21af
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708ce4: sete al
        R.push((R.eax >>> 0)); // 708ce7: push eax
        R.call(0x6d4b70, { n: 3, thisEcx: true, calleeClean: true }); // 708ce8: call 0x6d4b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708ced: test eax, eax
        if (R.zf) { pc = 0x708d16; continue; } // 708cef: je 0x708d16
        pc = 0x708cf1; continue;
      case 0x708cf1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708cf1: mov bl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 708cf4: mov ecx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708cf8: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 708cfe: push ecx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 708cff: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708d01: sete dl
        R.push((R.edx >>> 0)); // 708d04: push edx
        R.push((R.eax >>> 0)); // 708d05: push eax
        R.push(0x21af); // 708d06: push 0x21af
        pc = 0x708d0b; continue;
      case 0x708d0b:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708d0b: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 708d11: call 0x70a860
        pc = 0x708d16; continue;
      case 0x708d16:
        R.push(0x5); // 708d16: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 708d18: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708d1d: mov cl, byte ptr [esp + 0x16]
        R.edx = ((R.eax >>> 0)) | 0; // 708d21: mov edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708d23: mov al, byte ptr [esp + 0x17]
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 708d27: add edx, 2
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 708d2a: movsx edi, cl
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 708d2d: movsx ebx, al
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 708d30: sub edi, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 708d32: add esp, 4
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 708d35: cmp edi, edx
        if (R.cLE) { pc = 0x708d9a; continue; } // 708d37: jle 0x708d9a
        pc = 0x708d39; continue;
      case 0x708d39:
        R.push(0x2); // 708d39: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 708d3b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 708d40: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708d43: test eax, eax
        if (!R.zf) { pc = 0x708d92; continue; } // 708d45: jne 0x708d92
        pc = 0x708d47; continue;
      case 0x708d47:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708d47: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708d4d: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 708d50: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 708d52: mov edx, dword ptr [eax + 0x4792]
        if (R.zf) { pc = 0x708d5f; continue; } // 708d58: je 0x708d5f
        pc = 0x708d5a; continue;
      case 0x708d5a:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 708d5a: mov edx, dword ptr [edx + 0x20]
        pc = 0x708d62; continue; // 708d5d: jmp 0x708d62
      case 0x708d5f:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 708d5f: mov edx, dword ptr [edx + 0x1c]
        pc = 0x708d62; continue;
      case 0x708d62:
        R.edi = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 708d62: mov edi, dword ptr [edx + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 708d65: test edi, edi
        if (R.zf) { pc = 0x708d92; continue; } // 708d67: je 0x708d92
        pc = 0x708d69; continue;
      case 0x708d69:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 708d69: mov edx, dword ptr [eax + 0x4792]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 708d6f: test cl, cl
        if (R.zf) { pc = 0x708d78; continue; } // 708d71: je 0x708d78
        pc = 0x708d73; continue;
      case 0x708d73:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 708d73: mov edx, dword ptr [edx + 0x20]
        pc = 0x708d7b; continue; // 708d76: jmp 0x708d7b
      case 0x708d78:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 708d78: mov edx, dword ptr [edx + 0x1c]
        pc = 0x708d7b; continue;
      case 0x708d7b:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 708d7b: mov edx, dword ptr [edx + 0x53]
        R.sub(R.m.u8(((R.edx + 0x77) | 0) >>> 0), 0x8, 8); // 708d7e: cmp byte ptr [edx + 0x77], 8
        if (!R.zf) { pc = 0x708d92; continue; } // 708d82: jne 0x708d92
        pc = 0x708d84; continue;
      case 0x708d84:
        R.push(0x0); // 708d84: push 0
        R.push((R.ecx >>> 0)); // 708d86: push ecx
        R.push((R.eax >>> 0)); // 708d87: push eax
        R.push(0x2117); // 708d88: push 0x2117
        pc = 0x708e2e; continue; // 708d8d: jmp 0x708e2e
      case 0x708d92:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708d92: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708d96: mov cl, byte ptr [esp + 0x12]
        pc = 0x708d9a; continue;
      case 0x708d9a:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 708d9a: cmp cl, al
        if (R.zf) { pc = 0x708db5; continue; } // 708d9c: je 0x708db5
        pc = 0x708d9e; continue;
      case 0x708d9e:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 708d9e: movsx ecx, cl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 708da1: movsx edx, al
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 708da4: dec ecx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 708da5: cmp ecx, edx
        if (R.zf) { pc = 0x708db5; continue; } // 708da7: je 0x708db5
        pc = 0x708da9; continue;
      case 0x708da9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708da9: mov al, byte ptr [esp + 0x26]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 708dad: test al, al
        if (R.zf) { pc = 0x708e39; continue; } // 708daf: je 0x708e39
        pc = 0x708db5; continue;
      case 0x708db5:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708db5: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 708dbb: movsx ecx, word ptr [eax + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 708dc2: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 708dc7: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 708dc9: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 708dcb: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 708dcd: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 708dd0: add edx, ecx
        R.push((R.edx >>> 0)); // 708dd2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 708dd3: call 0x90cfc0
        R.push(0x32); // 708dd8: push 0x32
        R.edi = ((R.eax >>> 0)) | 0; // 708dda: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 708ddc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 708de1: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 708de4: cmp edi, eax
        if (R.cLE) { pc = 0x708e39; continue; } // 708de6: jle 0x708e39
        pc = 0x708de8; continue;
      case 0x708de8:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708de8: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708dee: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 708df1: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 708df3: mov edx, dword ptr [eax + 0x4792]
        if (R.zf) { pc = 0x708e00; continue; } // 708df9: je 0x708e00
        pc = 0x708dfb; continue;
      case 0x708dfb:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 708dfb: mov edx, dword ptr [edx + 0x20]
        pc = 0x708e03; continue; // 708dfe: jmp 0x708e03
      case 0x708e00:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 708e00: mov edx, dword ptr [edx + 0x1c]
        pc = 0x708e03; continue;
      case 0x708e03:
        R.edi = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 708e03: mov edi, dword ptr [edx + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 708e06: test edi, edi
        if (R.zf) { pc = 0x708e39; continue; } // 708e08: je 0x708e39
        pc = 0x708e0a; continue;
      case 0x708e0a:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 708e0a: mov edx, dword ptr [eax + 0x4792]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 708e10: test cl, cl
        if (R.zf) { pc = 0x708e19; continue; } // 708e12: je 0x708e19
        pc = 0x708e14; continue;
      case 0x708e14:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 708e14: mov edx, dword ptr [edx + 0x20]
        pc = 0x708e1c; continue; // 708e17: jmp 0x708e1c
      case 0x708e19:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 708e19: mov edx, dword ptr [edx + 0x1c]
        pc = 0x708e1c; continue;
      case 0x708e1c:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 708e1c: mov edx, dword ptr [edx + 0x53]
        R.sub(R.m.u8(((R.edx + 0x77) | 0) >>> 0), 0x8, 8); // 708e1f: cmp byte ptr [edx + 0x77], 8
        if (!R.zf) { pc = 0x708e39; continue; } // 708e23: jne 0x708e39
        pc = 0x708e25; continue;
      case 0x708e25:
        R.push(0x0); // 708e25: push 0
        R.push((R.ecx >>> 0)); // 708e27: push ecx
        R.push((R.eax >>> 0)); // 708e28: push eax
        R.push(0x2116); // 708e29: push 0x2116
        pc = 0x708e2e; continue;
      case 0x708e2e:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708e2e: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 708e34: call 0x70a860
        pc = 0x708e39; continue;
      case 0x708e39:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708e39: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708e3c: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 708e42: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 708e44: sete al
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 708e47: mov byte ptr [ecx + 0x8eae], al
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708e4d: mov edx, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 708e53: pop edi
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, 0x0); // 708e54: mov dword ptr [edx + 0xf582], 0
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708e5e: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x8); // 708e64: mov byte ptr [eax + 0x8eb2], 8
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708e6b: mov ecx, dword ptr [esi + 0x19e]
        R.esi = (R.pop()) | 0; // 708e71: pop esi
        R.ebp = (R.pop()) | 0; // 708e72: pop ebp
        R.m.w8(((R.ecx + 0x1ca) | 0) >>> 0, 0x0); // 708e73: mov byte ptr [ecx + 0x1ca], 0
        R.ebx = (R.pop()) | 0; // 708e7a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 708e7b: add esp, 0x684
        return R.ret(6); // 708e81: ret 0x18
      case 0x708e84:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 708e84: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 61.0); R.fpop(); // 708e88: fcomp dword ptr [0x96d7e8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 708e8e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 708e90: test ah, 0x41
        if (!R.zf) { pc = 0x7092d0; continue; } // 708e93: jne 0x7092d0
        pc = 0x708e99; continue;
      case 0x708e99:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708e99: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 708ea0: cmp al, 4
        if (R.zf) { pc = 0x708efb; continue; } // 708ea2: je 0x708efb
        pc = 0x708ea4; continue;
      case 0x708ea4:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 708ea4: cmp al, 3
        if (R.zf) { pc = 0x708efb; continue; } // 708ea6: je 0x708efb
        pc = 0x708ea8; continue;
      case 0x708ea8:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x33, 8); // 708ea8: cmp byte ptr [esp + 0x698], 0x33
        if (!R.zf) { pc = 0x708f47; continue; } // 708eb0: jne 0x708f47
        pc = 0x708eb6; continue;
      case 0x708eb6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 708eb6: cmp al, 1
        if (!R.zf) { pc = 0x708edb; continue; } // 708eb8: jne 0x708edb
        pc = 0x708eba; continue;
      case 0x708eba:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708eba: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708ebd: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708ec0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708ec6: push 0
        R.push((R.edx >>> 0)); // 708ec8: push edx
        R.push((R.ecx >>> 0)); // 708ec9: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708eca: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 708ed0: push eax
        R.push(0x1fce); // 708ed1: push 0x1fce
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 708ed6: call 0x7002f0
        pc = 0x708edb; continue;
      case 0x708edb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708edb: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708ede: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708ee1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708ee7: push 0
        R.push((R.edx >>> 0)); // 708ee9: push edx
        R.push((R.ecx >>> 0)); // 708eea: push ecx
        R.push((R.eax >>> 0)); // 708eeb: push eax
        R.m.w8(((R.esp + 0x25) | 0) >>> 0, 0x1); // 708eec: mov byte ptr [esp + 0x25], 1
        R.push(0x2122); // 708ef1: push 0x2122
        pc = 0x709092; continue; // 708ef6: jmp 0x709092
      case 0x708efb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708efb: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708efe: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708f01: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708f07: push 0
        R.push((R.edx >>> 0)); // 708f09: push edx
        R.push((R.ecx >>> 0)); // 708f0a: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708f0b: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 708f11: push eax
        R.push(0x2008); // 708f12: push 0x2008
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 708f17: call 0x7002f0
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x3, 8); // 708f1c: cmp byte ptr [esp + 0x6a4], 3
        if (R.zf) { pc = 0x708edb; continue; } // 708f24: je 0x708edb
        pc = 0x708f26; continue;
      case 0x708f26:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708f26: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708f29: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708f2c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708f32: push 0
        R.push((R.edx >>> 0)); // 708f34: push edx
        R.push((R.ecx >>> 0)); // 708f35: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708f36: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 708f3c: push eax
        R.push(0x2174); // 708f3d: push 0x2174
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 708f42: call 0x7002f0
        pc = 0x708f47; continue;
      case 0x708f47:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708f47: mov al, byte ptr [esp + 0x1a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 708f4b: test al, al
        if (R.zf) { pc = 0x70906d; continue; } // 708f4d: je 0x70906d
        pc = 0x708f53; continue;
      case 0x708f53:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708f53: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708f56: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708f59: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708f5f: push 0
        R.push((R.edx >>> 0)); // 708f61: push edx
        R.push((R.ecx >>> 0)); // 708f62: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 708f63: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 708f69: push eax
        R.push(0x2111); // 708f6a: push 0x2111
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 708f6f: call 0x7002f0
        R.push(0x219f); // 708f74: push 0x219f
        R.ecx = ((R.ebx >>> 0)) | 0; // 708f79: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 708f7b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708f80: test eax, eax
        if (R.zf) { pc = 0x708f9f; continue; } // 708f82: je 0x708f9f
        pc = 0x708f84; continue;
      case 0x708f84:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708f84: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708f87: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708f8a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708f90: push 0
        R.push((R.edx >>> 0)); // 708f92: push edx
        R.push((R.ecx >>> 0)); // 708f93: push ecx
        R.push((R.eax >>> 0)); // 708f94: push eax
        R.push(0x219f); // 708f95: push 0x219f
        pc = 0x709092; continue; // 708f9a: jmp 0x709092
      case 0x708f9f:
        R.push(0x21a0); // 708f9f: push 0x21a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 708fa4: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 708fa6: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708fab: test eax, eax
        if (R.zf) { pc = 0x708fca; continue; } // 708fad: je 0x708fca
        pc = 0x708faf; continue;
      case 0x708faf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708faf: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708fb2: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708fb5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708fbb: push 0
        R.push((R.edx >>> 0)); // 708fbd: push edx
        R.push((R.ecx >>> 0)); // 708fbe: push ecx
        R.push((R.eax >>> 0)); // 708fbf: push eax
        R.push(0x21a0); // 708fc0: push 0x21a0
        pc = 0x709092; continue; // 708fc5: jmp 0x709092
      case 0x708fca:
        R.push(0x21b0); // 708fca: push 0x21b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 708fcf: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 708fd1: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 708fd6: test eax, eax
        if (R.zf) { pc = 0x708ff5; continue; } // 708fd8: je 0x708ff5
        pc = 0x708fda; continue;
      case 0x708fda:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708fda: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 708fdd: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 708fe0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 708fe6: push 0
        R.push((R.edx >>> 0)); // 708fe8: push edx
        R.push((R.ecx >>> 0)); // 708fe9: push ecx
        R.push((R.eax >>> 0)); // 708fea: push eax
        R.push(0x21b0); // 708feb: push 0x21b0
        pc = 0x709092; continue; // 708ff0: jmp 0x709092
      case 0x708ff5:
        R.push(0x21b3); // 708ff5: push 0x21b3
        R.ecx = ((R.ebx >>> 0)) | 0; // 708ffa: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 708ffc: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709001: test eax, eax
        if (R.zf) { pc = 0x70901d; continue; } // 709003: je 0x70901d
        pc = 0x709005; continue;
      case 0x709005:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709005: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709008: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70900b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709011: push 0
        R.push((R.edx >>> 0)); // 709013: push edx
        R.push((R.ecx >>> 0)); // 709014: push ecx
        R.push((R.eax >>> 0)); // 709015: push eax
        R.push(0x21b3); // 709016: push 0x21b3
        pc = 0x709092; continue; // 70901b: jmp 0x709092
      case 0x70901d:
        R.push(0x21b4); // 70901d: push 0x21b4
        R.ecx = ((R.ebx >>> 0)) | 0; // 709022: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709024: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709029: test eax, eax
        if (R.zf) { pc = 0x709045; continue; } // 70902b: je 0x709045
        pc = 0x70902d; continue;
      case 0x70902d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70902d: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709030: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709033: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709039: push 0
        R.push((R.edx >>> 0)); // 70903b: push edx
        R.push((R.ecx >>> 0)); // 70903c: push ecx
        R.push((R.eax >>> 0)); // 70903d: push eax
        R.push(0x21b4); // 70903e: push 0x21b4
        pc = 0x709092; continue; // 709043: jmp 0x709092
      case 0x709045:
        R.push(0x21b5); // 709045: push 0x21b5
        R.ecx = ((R.ebx >>> 0)) | 0; // 70904a: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70904c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709051: test eax, eax
        if (R.zf) { pc = 0x70909d; continue; } // 709053: je 0x70909d
        pc = 0x709055; continue;
      case 0x709055:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709055: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709058: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70905b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709061: push 0
        R.push((R.edx >>> 0)); // 709063: push edx
        R.push((R.ecx >>> 0)); // 709064: push ecx
        R.push((R.eax >>> 0)); // 709065: push eax
        R.push(0x21b5); // 709066: push 0x21b5
        pc = 0x709092; continue; // 70906b: jmp 0x709092
      case 0x70906d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70906d: mov al, byte ptr [esp + 0x19]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709071: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709074: mov cl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 709077: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709079: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70907b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 709081: push edx
        R.push((R.ecx >>> 0)); // 709082: push ecx
        R.push((R.eax >>> 0)); // 709083: push eax
        if (R.zf) { pc = 0x70908d; continue; } // 709084: je 0x70908d
        pc = 0x709086; continue;
      case 0x709086:
        R.push(0x210f); // 709086: push 0x210f
        pc = 0x709092; continue; // 70908b: jmp 0x709092
      case 0x70908d:
        R.push(0x1fe6); // 70908d: push 0x1fe6
        pc = 0x709092; continue;
      case 0x709092:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709092: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709098: call 0x7002f0
        pc = 0x70909d; continue;
      case 0x70909d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70909d: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7090a4: cmp al, 5
        if (R.zf) { pc = 0x70920f; continue; } // 7090a6: je 0x70920f
        pc = 0x7090ac; continue;
      case 0x7090ac:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7090ac: cmp al, 6
        if (R.zf) { pc = 0x70920f; continue; } // 7090ae: je 0x70920f
        pc = 0x7090b4; continue;
      case 0x7090b4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7090b4: cmp al, 2
        if (R.zf) { pc = 0x7090d6; continue; } // 7090b6: je 0x7090d6
        pc = 0x7090b8; continue;
      case 0x7090b8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7090b8: mov dl, byte ptr [esp + 0x698]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x33, 8)) & 0xff) << 0)) | 0; // 7090bf: sub dl, 0x33
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7090c2: neg dl
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 7090c4: sbb edx, edx
        R.edx = (R.logic((R.edx >>> 0) & 0xfffffca4, 32)) | 0; // 7090c6: and edx, 0xfffffca4
        R.edx = (R.add((R.edx >>> 0), 0x3e8, 32)) | 0; // 7090cc: add edx, 0x3e8
        R.m.w16(((R.ebx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7090d2: add word ptr [ebx + 0x35], dx
        pc = 0x7090d6; continue;
      case 0x7090d6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7090d6: cmp al, 6
        if (R.zf) { pc = 0x70920f; continue; } // 7090d8: je 0x70920f
        pc = 0x7090de; continue;
      case 0x7090de:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7090de: cmp al, 1
        if (R.zf) { pc = 0x7090ea; continue; } // 7090e0: je 0x7090ea
        pc = 0x7090e2; continue;
      case 0x7090e2:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7090e2: cmp al, 2
        if (!R.zf) { pc = 0x704b02; continue; } // 7090e4: jne 0x704b02
        pc = 0x7090ea; continue;
      case 0x7090ea:
        R.push(0x3); // 7090ea: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7090ec: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7090f1: mov cl, byte ptr [ebx + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7090f4: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7090f7: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7090f9: add cl, al
        R.push(0x0); // 7090fb: push 0
        R.m.w8(((R.ebx + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7090fd: mov byte ptr [ebx + 0x2b], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x69c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709100: mov al, byte ptr [esp + 0x69c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709107: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70910a: mov ecx, dword ptr [esi + 0x19e]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 709110: cmp al, 0x33
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709112: setne al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 709115: test dl, dl
        R.push((R.eax >>> 0)); // 709117: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709118: mov al, byte ptr [ecx + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70911e: sete dl
        R.push(0x0); // 709121: push 0
        R.push((R.edx >>> 0)); // 709123: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709124: mov dl, byte ptr [ecx + 0x8ea7]
        R.push(0x0); // 70912a: push 0
        R.push((R.eax >>> 0)); // 70912c: push eax
        R.push((R.edx >>> 0)); // 70912d: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70912e: call 0x6cd770
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709133: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x1cd) | 0) >>> 0, 0x1); // 709139: mov byte ptr [eax + 0x1cd], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709140: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709144: test al, al
        if (!R.zf) { pc = 0x704b02; continue; } // 709146: jne 0x704b02
        pc = 0x70914c; continue;
      case 0x70914c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70914c: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709152: mov al, byte ptr [ecx + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709158: test al, al
        if (R.zf) { pc = 0x704b02; continue; } // 70915a: je 0x704b02
        pc = 0x709160; continue;
      case 0x709160:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709160: mov dl, byte ptr [esp + 0x6a4]
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 709167: cmp dl, 4
        if (R.zf) { pc = 0x704b02; continue; } // 70916a: je 0x704b02
        pc = 0x709170; continue;
      case 0x709170:
        R.fpush(R.m.s32(((R.ecx + 0x4782) | 0) >>> 0)); // 709170: fild dword ptr [ecx + 0x4782]
        R.fcom(R.st[0], 1680.0); R.fpop(); // 709176: fcomp qword ptr [0x96d810]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70917c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 70917e: test ah, 0x41
        if (R.zf) { pc = 0x7091e7; continue; } // 709181: je 0x7091e7
        pc = 0x709183; continue;
      case 0x709183:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709183: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709187: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709189: mov al, byte ptr [esp + 0x11]
        if (R.zf) { pc = 0x7091a0; continue; } // 70918d: je 0x7091a0
        pc = 0x70918f; continue;
      case 0x70918f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70918f: test al, al
        if (R.zf) { pc = 0x7091e7; continue; } // 709191: je 0x7091e7
        pc = 0x709193; continue;
      case 0x709193:
        R.edi = (R.pop()) | 0; // 709193: pop edi
        R.esi = (R.pop()) | 0; // 709194: pop esi
        R.ebp = (R.pop()) | 0; // 709195: pop ebp
        R.ebx = (R.pop()) | 0; // 709196: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 709197: add esp, 0x684
        return R.ret(6); // 70919d: ret 0x18
      case 0x7091a0:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7091a0: test al, al
        if (!R.zf) { pc = 0x704b02; continue; } // 7091a2: jne 0x704b02
        pc = 0x7091a8; continue;
      case 0x7091a8:
        R.sub(R.m.u8(((R.esp + 0x1b) | 0) >>> 0), 0x19, 8); // 7091a8: cmp byte ptr [esp + 0x1b], 0x19
        if (R.cL) { pc = 0x704b02; continue; } // 7091ad: jl 0x704b02
        pc = 0x7091b3; continue;
      case 0x7091b3:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 7091b3: cmp dl, 1
        if (!R.zf) { pc = 0x704b02; continue; } // 7091b6: jne 0x704b02
        pc = 0x7091bc; continue;
      case 0x7091bc:
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 7091bc: mov edx, dword ptr [esp + 0x64]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7091c0: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 7091c3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7091c4: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 7091c7: push eax
        R.push((R.edx >>> 0)); // 7091c8: push edx
        R.push((R.ecx >>> 0)); // 7091c9: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 7091ca: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1f9e); // 7091d0: push 0x1f9e
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7091d5: call 0x7002f0
        R.edi = (R.pop()) | 0; // 7091da: pop edi
        R.esi = (R.pop()) | 0; // 7091db: pop esi
        R.ebp = (R.pop()) | 0; // 7091dc: pop ebp
        R.ebx = (R.pop()) | 0; // 7091dd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 7091de: add esp, 0x684
        return R.ret(6); // 7091e4: ret 0x18
      case 0x7091e7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7091e7: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7091ea: mov dl, byte ptr [esi + 0x2e]
        R.push(0x0); // 7091ed: push 0
        R.push((R.eax >>> 0)); // 7091ef: push eax
        R.push((R.edx >>> 0)); // 7091f0: push edx
        R.push((R.ecx >>> 0)); // 7091f1: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 7091f2: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2020); // 7091f8: push 0x2020
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7091fd: call 0x7002f0
        R.edi = (R.pop()) | 0; // 709202: pop edi
        R.esi = (R.pop()) | 0; // 709203: pop esi
        R.ebp = (R.pop()) | 0; // 709204: pop ebp
        R.ebx = (R.pop()) | 0; // 709205: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 709206: add esp, 0x684
        return R.ret(6); // 70920c: ret 0x18
      case 0x70920f:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70920f: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 709215: mov edx, dword ptr [esp + 0x60]
        R.push(0x0); // 709219: push 0
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, 0x0); // 70921b: mov dword ptr [eax + 0x4786], 0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709225: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x4782) | 0) >>> 0, 0x0); // 70922b: mov dword ptr [ecx + 0x4782], 0
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709235: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0x4786) | 0) >>> 0)) | 0; // 70923b: mov ecx, dword ptr [eax + 0x4786]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 709241: add ecx, edx
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, (R.ecx >>> 0)); // 709243: mov dword ptr [eax + 0x4786], ecx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709249: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 70924f: mov ecx, dword ptr [esp + 0x60]
        R.ebp = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 709253: mov ebp, dword ptr [eax + 0x4782]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 709259: add ebp, ecx
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ebp >>> 0)); // 70925b: mov dword ptr [eax + 0x4782], ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709261: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709264: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709267: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70926d: push edx
        R.push((R.ecx >>> 0)); // 70926e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70926f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709275: push eax
        R.push(0x20f7); // 709276: push 0x20f7
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70927b: call 0x7002f0
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 709280: mov eax, dword ptr [esp + 0x54]
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 709284: mov ecx, dword ptr [esp + 0x50]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 709288: mov dx, word ptr [esp + 0x58]
        R.push((R.eax >>> 0)); // 70928d: push eax
        R.push((R.ecx >>> 0)); // 70928e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 70928f: mov ecx, esi
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 709291: mov word ptr [esi + 0x39], dx
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 709295: call 0x6f46b0
        R.ecx = ((R.esi >>> 0)) | 0; // 70929a: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 70929c: call 0x6f0630
        R.push(0x0); // 7092a1: push 0
        R.push(0x0); // 7092a3: push 0
        pc = 0x7092a5; continue;
      case 0x7092a5:
        R.edx = (R.m.u32(((R.esp + 0x6a8) | 0) >>> 0)) | 0; // 7092a5: mov edx, dword ptr [esp + 0x6a8]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7092ac: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x6a0) | 0) >>> 0)) | 0; // 7092b0: mov ecx, dword ptr [esp + 0x6a0]
        R.push(0x1); // 7092b7: push 1
        R.push((R.edx >>> 0)); // 7092b9: push edx
        R.push((R.eax >>> 0)); // 7092ba: push eax
        R.push((R.ecx >>> 0)); // 7092bb: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7092bc: mov ecx, esi
        R.call(0x702050, { n: 6, thisEcx: true, calleeClean: true }); // 7092be: call 0x702050
        R.edi = (R.pop()) | 0; // 7092c3: pop edi
        R.esi = (R.pop()) | 0; // 7092c4: pop esi
        R.ebp = (R.pop()) | 0; // 7092c5: pop ebp
        R.ebx = (R.pop()) | 0; // 7092c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 7092c7: add esp, 0x684
        return R.ret(6); // 7092cd: ret 0x18
      case 0x7092d0:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 7092d0: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 51.0); R.fpop(); // 7092d4: fcomp dword ptr [0x96d7e4]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7092da: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7092dc: test ah, 0x41
        if (!R.zf) { pc = 0x7097a9; continue; } // 7092df: jne 0x7097a9
        pc = 0x7092e5; continue;
      case 0x7092e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7092e5: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7092ec: cmp al, 4
        if (R.zf) { pc = 0x709347; continue; } // 7092ee: je 0x709347
        pc = 0x7092f0; continue;
      case 0x7092f0:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7092f0: cmp al, 3
        if (R.zf) { pc = 0x709347; continue; } // 7092f2: je 0x709347
        pc = 0x7092f4; continue;
      case 0x7092f4:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x33, 8); // 7092f4: cmp byte ptr [esp + 0x698], 0x33
        if (!R.zf) { pc = 0x709393; continue; } // 7092fc: jne 0x709393
        pc = 0x709302; continue;
      case 0x709302:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 709302: cmp al, 1
        if (!R.zf) { pc = 0x709327; continue; } // 709304: jne 0x709327
        pc = 0x709306; continue;
      case 0x709306:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709306: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709309: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70930c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709312: push 0
        R.push((R.edx >>> 0)); // 709314: push edx
        R.push((R.ecx >>> 0)); // 709315: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709316: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70931c: push eax
        R.push(0x1fce); // 70931d: push 0x1fce
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709322: call 0x7002f0
        pc = 0x709327; continue;
      case 0x709327:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709327: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70932a: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70932d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709333: push 0
        R.push((R.edx >>> 0)); // 709335: push edx
        R.push((R.ecx >>> 0)); // 709336: push ecx
        R.push((R.eax >>> 0)); // 709337: push eax
        R.m.w8(((R.esp + 0x25) | 0) >>> 0, 0x1); // 709338: mov byte ptr [esp + 0x25], 1
        R.push(0x2122); // 70933d: push 0x2122
        pc = 0x709504; continue; // 709342: jmp 0x709504
      case 0x709347:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709347: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70934a: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70934d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709353: push 0
        R.push((R.edx >>> 0)); // 709355: push edx
        R.push((R.ecx >>> 0)); // 709356: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709357: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70935d: push eax
        R.push(0x2008); // 70935e: push 0x2008
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709363: call 0x7002f0
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x3, 8); // 709368: cmp byte ptr [esp + 0x6a4], 3
        if (R.zf) { pc = 0x709327; continue; } // 709370: je 0x709327
        pc = 0x709372; continue;
      case 0x709372:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709372: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709375: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709378: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70937e: push 0
        R.push((R.edx >>> 0)); // 709380: push edx
        R.push((R.ecx >>> 0)); // 709381: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709382: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709388: push eax
        R.push(0x2174); // 709389: push 0x2174
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70938e: call 0x7002f0
        pc = 0x709393; continue;
      case 0x709393:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709393: mov al, byte ptr [esp + 0x1a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709397: test al, al
        if (R.zf) { pc = 0x7094bc; continue; } // 709399: je 0x7094bc
        pc = 0x70939f; continue;
      case 0x70939f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70939f: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7093a2: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7093a5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7093ab: push 0
        R.push((R.edx >>> 0)); // 7093ad: push edx
        R.push((R.ecx >>> 0)); // 7093ae: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7093af: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7093b5: push eax
        R.push(0x2111); // 7093b6: push 0x2111
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7093bb: call 0x7002f0
        R.push(0x219f); // 7093c0: push 0x219f
        R.ecx = ((R.ebx >>> 0)) | 0; // 7093c5: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7093c7: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7093cc: test eax, eax
        if (R.zf) { pc = 0x7093eb; continue; } // 7093ce: je 0x7093eb
        pc = 0x7093d0; continue;
      case 0x7093d0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7093d0: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7093d3: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7093d6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7093dc: push 0
        R.push((R.edx >>> 0)); // 7093de: push edx
        R.push((R.ecx >>> 0)); // 7093df: push ecx
        R.push((R.eax >>> 0)); // 7093e0: push eax
        R.push(0x219f); // 7093e1: push 0x219f
        pc = 0x709504; continue; // 7093e6: jmp 0x709504
      case 0x7093eb:
        R.push(0x21a0); // 7093eb: push 0x21a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 7093f0: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7093f2: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7093f7: test eax, eax
        if (R.zf) { pc = 0x709416; continue; } // 7093f9: je 0x709416
        pc = 0x7093fb; continue;
      case 0x7093fb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7093fb: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7093fe: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709401: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709407: push 0
        R.push((R.edx >>> 0)); // 709409: push edx
        R.push((R.ecx >>> 0)); // 70940a: push ecx
        R.push((R.eax >>> 0)); // 70940b: push eax
        R.push(0x21a0); // 70940c: push 0x21a0
        pc = 0x709504; continue; // 709411: jmp 0x709504
      case 0x709416:
        R.push(0x21b0); // 709416: push 0x21b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 70941b: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70941d: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709422: test eax, eax
        if (R.zf) { pc = 0x709441; continue; } // 709424: je 0x709441
        pc = 0x709426; continue;
      case 0x709426:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709426: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709429: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70942c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709432: push 0
        R.push((R.edx >>> 0)); // 709434: push edx
        R.push((R.ecx >>> 0)); // 709435: push ecx
        R.push((R.eax >>> 0)); // 709436: push eax
        R.push(0x21b0); // 709437: push 0x21b0
        pc = 0x709504; continue; // 70943c: jmp 0x709504
      case 0x709441:
        R.push(0x21b3); // 709441: push 0x21b3
        R.ecx = ((R.ebx >>> 0)) | 0; // 709446: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709448: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70944d: test eax, eax
        if (R.zf) { pc = 0x70946c; continue; } // 70944f: je 0x70946c
        pc = 0x709451; continue;
      case 0x709451:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709451: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709454: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709457: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70945d: push 0
        R.push((R.edx >>> 0)); // 70945f: push edx
        R.push((R.ecx >>> 0)); // 709460: push ecx
        R.push((R.eax >>> 0)); // 709461: push eax
        R.push(0x21b3); // 709462: push 0x21b3
        pc = 0x709504; continue; // 709467: jmp 0x709504
      case 0x70946c:
        R.push(0x21b4); // 70946c: push 0x21b4
        R.ecx = ((R.ebx >>> 0)) | 0; // 709471: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709473: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709478: test eax, eax
        if (R.zf) { pc = 0x709494; continue; } // 70947a: je 0x709494
        pc = 0x70947c; continue;
      case 0x70947c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70947c: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70947f: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709482: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709488: push 0
        R.push((R.edx >>> 0)); // 70948a: push edx
        R.push((R.ecx >>> 0)); // 70948b: push ecx
        R.push((R.eax >>> 0)); // 70948c: push eax
        R.push(0x21b4); // 70948d: push 0x21b4
        pc = 0x709504; continue; // 709492: jmp 0x709504
      case 0x709494:
        R.push(0x21b5); // 709494: push 0x21b5
        R.ecx = ((R.ebx >>> 0)) | 0; // 709499: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70949b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7094a0: test eax, eax
        if (R.zf) { pc = 0x70950f; continue; } // 7094a2: je 0x70950f
        pc = 0x7094a4; continue;
      case 0x7094a4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7094a4: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7094a7: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7094aa: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7094b0: push 0
        R.push((R.edx >>> 0)); // 7094b2: push edx
        R.push((R.ecx >>> 0)); // 7094b3: push ecx
        R.push((R.eax >>> 0)); // 7094b4: push eax
        R.push(0x21b5); // 7094b5: push 0x21b5
        pc = 0x709504; continue; // 7094ba: jmp 0x709504
      case 0x7094bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7094bc: mov al, byte ptr [esp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7094c0: test al, al
        if (R.zf) { pc = 0x7094dc; continue; } // 7094c2: je 0x7094dc
        pc = 0x7094c4; continue;
      case 0x7094c4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7094c4: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7094c7: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7094ca: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7094d0: push 0
        R.push((R.edx >>> 0)); // 7094d2: push edx
        R.push((R.ecx >>> 0)); // 7094d3: push ecx
        R.push((R.eax >>> 0)); // 7094d4: push eax
        R.push(0x210f); // 7094d5: push 0x210f
        pc = 0x709504; continue; // 7094da: jmp 0x709504
      case 0x7094dc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7094dc: mov al, byte ptr [esp + 0x698]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7094e3: mov dl, byte ptr [ebx + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7094e6: mov cl, byte ptr [ebx + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 7094e9: cmp al, 0x1a
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7094eb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7094f1: push 0
        R.push((R.edx >>> 0)); // 7094f3: push edx
        R.push((R.ecx >>> 0)); // 7094f4: push ecx
        R.push((R.eax >>> 0)); // 7094f5: push eax
        if (!R.zf) { pc = 0x7094ff; continue; } // 7094f6: jne 0x7094ff
        pc = 0x7094f8; continue;
      case 0x7094f8:
        R.push(0x21d0); // 7094f8: push 0x21d0
        pc = 0x709504; continue; // 7094fd: jmp 0x709504
      case 0x7094ff:
        R.push(0x1fe4); // 7094ff: push 0x1fe4
        pc = 0x709504; continue;
      case 0x709504:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709504: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70950a: call 0x7002f0
        pc = 0x70950f; continue;
      case 0x70950f:
        R.push(0x21a1); // 70950f: push 0x21a1
        R.ecx = ((R.esi >>> 0)) | 0; // 709514: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709516: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70951b: test eax, eax
        if (R.zf) { pc = 0x709540; continue; } // 70951d: je 0x709540
        pc = 0x70951f; continue;
      case 0x70951f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70951f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709522: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709525: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70952b: push 0
        R.push((R.edx >>> 0)); // 70952d: push edx
        R.push((R.ecx >>> 0)); // 70952e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70952f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709535: push eax
        R.push(0x21a1); // 709536: push 0x21a1
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70953b: call 0x7002f0
        pc = 0x709540; continue;
      case 0x709540:
        R.push(0x21a2); // 709540: push 0x21a2
        R.ecx = ((R.esi >>> 0)) | 0; // 709545: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709547: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70954c: test eax, eax
        if (R.zf) { pc = 0x709571; continue; } // 70954e: je 0x709571
        pc = 0x709550; continue;
      case 0x709550:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709550: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709553: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709556: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70955c: push 0
        R.push((R.edx >>> 0)); // 70955e: push edx
        R.push((R.ecx >>> 0)); // 70955f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709560: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709566: push eax
        R.push(0x21a2); // 709567: push 0x21a2
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70956c: call 0x7002f0
        pc = 0x709571; continue;
      case 0x709571:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709571: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709575: test al, al
        if (!R.zf) { pc = 0x7095f0; continue; } // 709577: jne 0x7095f0
        pc = 0x709579; continue;
      case 0x709579:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709579: mov ecx, dword ptr [esi + 0x19e]
        R.fpush(R.m.s32(((R.ecx + 0x4782) | 0) >>> 0)); // 70957f: fild dword ptr [ecx + 0x4782]
        R.fcom(R.st[0], 1680.0); R.fpop(); // 709585: fcomp qword ptr [0x96d810]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70958b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 70958d: test ah, 0x41
        if (R.zf) { pc = 0x7095a2; continue; } // 709590: je 0x7095a2
        pc = 0x709592; continue;
      case 0x709592:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709592: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709596: test al, al
        if (R.zf) { pc = 0x7095bd; continue; } // 709598: je 0x7095bd
        pc = 0x70959a; continue;
      case 0x70959a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70959a: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70959e: test al, al
        if (!R.zf) { pc = 0x7095bd; continue; } // 7095a0: jne 0x7095bd
        pc = 0x7095a2; continue;
      case 0x7095a2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7095a2: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7095a5: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 7095a8: push 0
        R.push((R.edx >>> 0)); // 7095aa: push edx
        R.push((R.eax >>> 0)); // 7095ab: push eax
        R.push((R.ecx >>> 0)); // 7095ac: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 7095ad: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2020); // 7095b3: push 0x2020
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7095b8: call 0x7002f0
        pc = 0x7095bd; continue;
      case 0x7095bd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7095bd: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7095c4: cmp al, 5
        if (R.zf) { pc = 0x7095f7; continue; } // 7095c6: je 0x7095f7
        pc = 0x7095c8; continue;
      case 0x7095c8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7095c8: cmp al, 6
        if (R.zf) { pc = 0x7095f7; continue; } // 7095ca: je 0x7095f7
        pc = 0x7095cc; continue;
      case 0x7095cc:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7095cc: cmp al, 2
        if (R.zf) { pc = 0x7095f7; continue; } // 7095ce: je 0x7095f7
        pc = 0x7095d0; continue;
      case 0x7095d0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7095d0: mov cl, byte ptr [esp + 0x698]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0x33, 8)) & 0xff) << 0)) | 0; // 7095d7: sub cl, 0x33
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7095da: neg cl
        R.ecx = (R.sub((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 7095dc: sbb ecx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffc90, 32)) | 0; // 7095de: and ecx, 0xfffffc90
        R.ecx = (R.add((R.ecx >>> 0), 0x3e8, 32)) | 0; // 7095e4: add ecx, 0x3e8
        R.m.w16(((R.ebx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 7095ea: add word ptr [ebx + 0x35], cx
        pc = 0x7095f7; continue; // 7095ee: jmp 0x7095f7
      case 0x7095f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7095f0: mov al, byte ptr [esp + 0x6a4]
        pc = 0x7095f7; continue;
      case 0x7095f7:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7095f7: cmp al, 4
        if (R.zf) { pc = 0x704b02; continue; } // 7095f9: je 0x704b02
        pc = 0x7095ff; continue;
      case 0x7095ff:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7095ff: cmp al, 3
        if (R.zf) { pc = 0x704b02; continue; } // 709601: je 0x704b02
        pc = 0x709607; continue;
      case 0x709607:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 709607: cmp al, 5
        if (R.zf) { pc = 0x70970e; continue; } // 709609: je 0x70970e
        pc = 0x70960f; continue;
      case 0x70960f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70960f: cmp al, 6
        if (R.zf) { pc = 0x70970e; continue; } // 709611: je 0x70970e
        pc = 0x709617; continue;
      case 0x709617:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709617: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70961a: cmp al, 1
        if (!R.zf) { pc = 0x70962d; continue; } // 70961c: jne 0x70962d
        pc = 0x70961e; continue;
      case 0x70961e:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70961e: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, 0xff); // 709624: mov byte ptr [edx + 0x8ea8], 0xff
        pc = 0x70963e; continue; // 70962b: jmp 0x70963e
      case 0x70962d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70962d: test al, al
        if (!R.zf) { pc = 0x709694; continue; } // 70962f: jne 0x709694
        pc = 0x709631; continue;
      case 0x709631:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709631: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, 0xc); // 709637: mov byte ptr [eax + 0x8ea8], 0xc
        pc = 0x70963e; continue;
      case 0x70963e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70963e: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709644: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 709647: push 0
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 709649: mov byte ptr [ecx + 0x8eae], dl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70964f: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0xf582) | 0) >>> 0, 0x0); // 709655: mov dword ptr [eax + 0xf582], 0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70965f: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x3); // 709665: mov byte ptr [ecx + 0x8eb2], 3
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70966c: mov eax, dword ptr [esi + 0x19e]
        pc = 0x709672; continue;
      case 0x709672:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709672: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709675: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70967b: push edx
        R.push((R.eax >>> 0)); // 70967c: push eax
        R.push(0x1f75); // 70967d: push 0x1f75
        R.call(0x70a860, { n: 4, thisEcx: false, calleeClean: true }); // 709682: call 0x70a860
        R.edi = (R.pop()) | 0; // 709687: pop edi
        R.esi = (R.pop()) | 0; // 709688: pop esi
        R.ebp = (R.pop()) | 0; // 709689: pop ebp
        R.ebx = (R.pop()) | 0; // 70968a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 70968b: add esp, 0x684
        return R.ret(6); // 709691: ret 0x18
      case 0x709694:
        R.eax = (((R.esp + 0x394) | 0)) | 0; // 709694: lea eax, [esp + 0x394]
        R.ecx = (((R.esp + 0x594) | 0)) | 0; // 70969b: lea ecx, [esp + 0x594]
        R.push((R.eax >>> 0)); // 7096a2: push eax
        R.push((R.ecx >>> 0)); // 7096a3: push ecx
        R.push(0x0); // 7096a4: push 0
        R.push(0x0); // 7096a6: push 0
        R.push(0xa16058); // 7096a8: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7096ad: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7096b2: add esp, 0x14
        R.edx = (((R.esp + 0x394) | 0)) | 0; // 7096b5: lea edx, [esp + 0x394]
        R.eax = (((R.esp + 0x594) | 0)) | 0; // 7096bc: lea eax, [esp + 0x594]
        R.push(0x3d45); // 7096c3: push 0x3d45
        R.push((R.edx >>> 0)); // 7096c8: push edx
        R.push((R.eax >>> 0)); // 7096c9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7096ca: call 0x90d130
        R.push((R.eax >>> 0)); // 7096cf: push eax
        R.push(0x9870e8); // 7096d0: push 0x9870e8
        R.push(0xae24d0); // 7096d5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7096da: call 0x944c9f
        R.push(0x0); // 7096df: push 0
        R.push(0xae24d0); // 7096e1: push 0xae24d0
        R.push(0x9870e0); // 7096e6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7096eb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7096f0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7096f3: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7096fd: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 709702: call 0x5a8f60
        R.push(0xffffffff); // 709707: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 709709: call 0x945934
        pc = 0x70970e; continue;
      case 0x70970e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70970e: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 709714: push 0
        R.m.w32(((R.ecx + 0x4786) | 0) >>> 0, 0x0); // 709716: mov dword ptr [ecx + 0x4786], 0
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709720: mov edx, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 709726: mov ecx, dword ptr [esp + 0x64]
        R.m.w32(((R.edx + 0x4782) | 0) >>> 0, 0x0); // 70972a: mov dword ptr [edx + 0x4782], 0
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709734: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 70973a: mov edx, dword ptr [esp + 0x60]
        R.ebp = (R.m.u32(((R.eax + 0x4786) | 0) >>> 0)) | 0; // 70973e: mov ebp, dword ptr [eax + 0x4786]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 709744: add ebp, ecx
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, (R.ebp >>> 0)); // 709746: mov dword ptr [eax + 0x4786], ebp
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70974c: mov eax, dword ptr [esi + 0x19e]
        R.ebx = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 709752: mov ebx, dword ptr [eax + 0x4782]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 709758: add ebx, edx
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ebx >>> 0)); // 70975a: mov dword ptr [eax + 0x4782], ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709760: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709763: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709766: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70976c: push ecx
        R.push((R.edx >>> 0)); // 70976d: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70976e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709774: push eax
        R.push(0x20f7); // 709775: push 0x20f7
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70977a: call 0x7002f0
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 70977f: mov ecx, dword ptr [esp + 0x54]
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 709783: mov edx, dword ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 709787: mov ax, word ptr [esp + 0x58]
        R.push((R.ecx >>> 0)); // 70978c: push ecx
        R.push((R.edx >>> 0)); // 70978d: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 70978e: mov ecx, esi
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 709790: mov word ptr [esi + 0x39], ax
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 709794: call 0x6f46b0
        R.ecx = ((R.esi >>> 0)) | 0; // 709799: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 70979b: call 0x6f0630
        R.push(0x0); // 7097a0: push 0
        R.push(0x0); // 7097a2: push 0
        pc = 0x704ae4; continue; // 7097a4: jmp 0x704ae4
      case 0x7097a9:
        R.push(0x3); // 7097a9: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7097ab: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7097b0: mov dl, byte ptr [ebx + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7097b3: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7097b6: add dl, al
        R.m.w8(((R.ebx + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7097b8: mov byte ptr [ebx + 0x2b], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7097bb: mov al, byte ptr [esp + 0x698]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x33, 8)) & 0xff) << 0)) | 0; // 7097c2: sub al, 0x33
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7097c4: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 7097c6: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0xfffffbb4, 32)) | 0; // 7097c8: and eax, 0xfffffbb4
        R.eax = (R.add((R.eax >>> 0), 0x514, 32)) | 0; // 7097cd: add eax, 0x514
        R.m.w16(((R.ebx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 7097d2: add word ptr [ebx + 0x35], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7097d6: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7097dd: cmp al, 4
        if (R.zf) { pc = 0x70983d; continue; } // 7097df: je 0x70983d
        pc = 0x7097e1; continue;
      case 0x7097e1:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7097e1: mov cl, al
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 7097e3: cmp cl, 3
        if (R.zf) { pc = 0x70983d; continue; } // 7097e6: je 0x70983d
        pc = 0x7097e8; continue;
      case 0x7097e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7097e8: mov al, byte ptr [esp + 0x698]
        R.sub(((R.eax >>> 0) & 0xff), 0x33, 8); // 7097ef: cmp al, 0x33
        if (!R.zf) { pc = 0x709890; continue; } // 7097f1: jne 0x709890
        pc = 0x7097f7; continue;
      case 0x7097f7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7097f7: cmp cl, 1
        if (!R.zf) { pc = 0x70981d; continue; } // 7097fa: jne 0x70981d
        pc = 0x7097fc; continue;
      case 0x7097fc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7097fc: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7097ff: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709802: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709808: push 0
        R.push((R.ecx >>> 0)); // 70980a: push ecx
        R.push((R.edx >>> 0)); // 70980b: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70980c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709812: push eax
        R.push(0x1fce); // 709813: push 0x1fce
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709818: call 0x7002f0
        pc = 0x70981d; continue;
      case 0x70981d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70981d: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709820: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709823: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709829: push 0
        R.push((R.ecx >>> 0)); // 70982b: push ecx
        R.push((R.edx >>> 0)); // 70982c: push edx
        R.push((R.eax >>> 0)); // 70982d: push eax
        R.m.w8(((R.esp + 0x25) | 0) >>> 0, 0x1); // 70982e: mov byte ptr [esp + 0x25], 1
        R.push(0x2122); // 709833: push 0x2122
        pc = 0x709af0; continue; // 709838: jmp 0x709af0
      case 0x70983d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70983d: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709840: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709843: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709849: push 0
        R.push((R.ecx >>> 0)); // 70984b: push ecx
        R.push((R.edx >>> 0)); // 70984c: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70984d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709853: push eax
        R.push(0x2008); // 709854: push 0x2008
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709859: call 0x7002f0
        R.sub(R.m.u8(((R.esp + 0x6a4) | 0) >>> 0), 0x3, 8); // 70985e: cmp byte ptr [esp + 0x6a4], 3
        if (R.zf) { pc = 0x70981d; continue; } // 709866: je 0x70981d
        pc = 0x709868; continue;
      case 0x709868:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709868: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70986b: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70986e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709874: push 0
        R.push((R.ecx >>> 0)); // 709876: push ecx
        R.push((R.edx >>> 0)); // 709877: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709878: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70987e: push eax
        R.push(0x2174); // 70987f: push 0x2174
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709884: call 0x7002f0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x698) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709889: mov al, byte ptr [esp + 0x698]
        pc = 0x709890; continue;
      case 0x709890:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709890: mov cl, byte ptr [esp + 0x1a]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709894: test cl, cl
        if (R.zf) { pc = 0x7099c3; continue; } // 709896: je 0x7099c3
        pc = 0x70989c; continue;
      case 0x70989c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70989c: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70989f: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7098a2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7098a8: push 0
        R.push((R.ecx >>> 0)); // 7098aa: push ecx
        R.push((R.edx >>> 0)); // 7098ab: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7098ac: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7098b2: push eax
        R.push(0x2112); // 7098b3: push 0x2112
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 7098b8: call 0x7002f0
        R.push(0x219f); // 7098bd: push 0x219f
        R.ecx = ((R.ebx >>> 0)) | 0; // 7098c2: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7098c4: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7098c9: test eax, eax
        if (R.zf) { pc = 0x7098e8; continue; } // 7098cb: je 0x7098e8
        pc = 0x7098cd; continue;
      case 0x7098cd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7098cd: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7098d0: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7098d3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7098d9: push 0
        R.push((R.ecx >>> 0)); // 7098db: push ecx
        R.push((R.edx >>> 0)); // 7098dc: push edx
        R.push((R.eax >>> 0)); // 7098dd: push eax
        R.push(0x219f); // 7098de: push 0x219f
        pc = 0x709af0; continue; // 7098e3: jmp 0x709af0
      case 0x7098e8:
        R.push(0x21a0); // 7098e8: push 0x21a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 7098ed: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 7098ef: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7098f4: test eax, eax
        if (R.zf) { pc = 0x709913; continue; } // 7098f6: je 0x709913
        pc = 0x7098f8; continue;
      case 0x7098f8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7098f8: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7098fb: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7098fe: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709904: push 0
        R.push((R.ecx >>> 0)); // 709906: push ecx
        R.push((R.edx >>> 0)); // 709907: push edx
        R.push((R.eax >>> 0)); // 709908: push eax
        R.push(0x21a0); // 709909: push 0x21a0
        pc = 0x709af0; continue; // 70990e: jmp 0x709af0
      case 0x709913:
        R.push(0x21b0); // 709913: push 0x21b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 709918: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70991a: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70991f: test eax, eax
        if (R.zf) { pc = 0x70993e; continue; } // 709921: je 0x70993e
        pc = 0x709923; continue;
      case 0x709923:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709923: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709926: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709929: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70992f: push 0
        R.push((R.ecx >>> 0)); // 709931: push ecx
        R.push((R.edx >>> 0)); // 709932: push edx
        R.push((R.eax >>> 0)); // 709933: push eax
        R.push(0x21b0); // 709934: push 0x21b0
        pc = 0x709af0; continue; // 709939: jmp 0x709af0
      case 0x70993e:
        R.push(0x21b3); // 70993e: push 0x21b3
        R.ecx = ((R.ebx >>> 0)) | 0; // 709943: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709945: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70994a: test eax, eax
        if (R.zf) { pc = 0x709969; continue; } // 70994c: je 0x709969
        pc = 0x70994e; continue;
      case 0x70994e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70994e: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709951: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709954: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70995a: push 0
        R.push((R.ecx >>> 0)); // 70995c: push ecx
        R.push((R.edx >>> 0)); // 70995d: push edx
        R.push((R.eax >>> 0)); // 70995e: push eax
        R.push(0x21b3); // 70995f: push 0x21b3
        pc = 0x709af0; continue; // 709964: jmp 0x709af0
      case 0x709969:
        R.push(0x21b4); // 709969: push 0x21b4
        R.ecx = ((R.ebx >>> 0)) | 0; // 70996e: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709970: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709975: test eax, eax
        if (R.zf) { pc = 0x709994; continue; } // 709977: je 0x709994
        pc = 0x709979; continue;
      case 0x709979:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709979: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70997c: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70997f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709985: push 0
        R.push((R.ecx >>> 0)); // 709987: push ecx
        R.push((R.edx >>> 0)); // 709988: push edx
        R.push((R.eax >>> 0)); // 709989: push eax
        R.push(0x21b4); // 70998a: push 0x21b4
        pc = 0x709af0; continue; // 70998f: jmp 0x709af0
      case 0x709994:
        R.push(0x21b5); // 709994: push 0x21b5
        R.ecx = ((R.ebx >>> 0)) | 0; // 709999: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70999b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7099a0: test eax, eax
        if (R.zf) { pc = 0x709afb; continue; } // 7099a2: je 0x709afb
        pc = 0x7099a8; continue;
      case 0x7099a8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7099a8: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7099ab: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7099ae: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7099b4: push 0
        R.push((R.ecx >>> 0)); // 7099b6: push ecx
        R.push((R.edx >>> 0)); // 7099b7: push edx
        R.push((R.eax >>> 0)); // 7099b8: push eax
        R.push(0x21b5); // 7099b9: push 0x21b5
        pc = 0x709af0; continue; // 7099be: jmp 0x709af0
      case 0x7099c3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7099c3: mov cl, byte ptr [esp + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7099c7: test cl, cl
        if (R.zf) { pc = 0x709a0d; continue; } // 7099c9: je 0x709a0d
        pc = 0x7099cb; continue;
      case 0x7099cb:
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 7099cb: cmp al, 0x1a
        if (!R.zf) { pc = 0x7099f2; continue; } // 7099cd: jne 0x7099f2
        pc = 0x7099cf; continue;
      case 0x7099cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7099cf: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7099d3: test al, al
        if (!R.zf) { pc = 0x7099f2; continue; } // 7099d5: jne 0x7099f2
        pc = 0x7099d7; continue;
      case 0x7099d7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7099d7: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7099da: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7099dd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7099e3: push 0
        R.push((R.ecx >>> 0)); // 7099e5: push ecx
        R.push((R.edx >>> 0)); // 7099e6: push edx
        R.push((R.eax >>> 0)); // 7099e7: push eax
        R.push(0x21d0); // 7099e8: push 0x21d0
        pc = 0x709af0; continue; // 7099ed: jmp 0x709af0
      case 0x7099f2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7099f2: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7099f5: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7099f8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7099fe: push 0
        R.push((R.ecx >>> 0)); // 709a00: push ecx
        R.push((R.edx >>> 0)); // 709a01: push edx
        R.push((R.eax >>> 0)); // 709a02: push eax
        R.push(0x2110); // 709a03: push 0x2110
        pc = 0x709af0; continue; // 709a08: jmp 0x709af0
      case 0x709a0d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1a, 8); // 709a0d: cmp al, 0x1a
        if (!R.zf) { pc = 0x709a31; continue; } // 709a0f: jne 0x709a31
        pc = 0x709a11; continue;
      case 0x709a11:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709a11: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709a15: test al, al
        if (!R.zf) { pc = 0x709a31; continue; } // 709a17: jne 0x709a31
        pc = 0x709a19; continue;
      case 0x709a19:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709a19: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709a1c: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709a1f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709a25: push 0
        R.push((R.ecx >>> 0)); // 709a27: push ecx
        R.push((R.edx >>> 0)); // 709a28: push edx
        R.push((R.eax >>> 0)); // 709a29: push eax
        R.push(0x21d0); // 709a2a: push 0x21d0
        pc = 0x709a47; continue; // 709a2f: jmp 0x709a47
      case 0x709a31:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709a31: mov cl, byte ptr [ebx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709a34: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709a37: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709a3d: push 0
        R.push((R.ecx >>> 0)); // 709a3f: push ecx
        R.push((R.edx >>> 0)); // 709a40: push edx
        R.push((R.eax >>> 0)); // 709a41: push eax
        R.push(0x1fe5); // 709a42: push 0x1fe5
        pc = 0x709a47; continue;
      case 0x709a47:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709a47: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709a4d: call 0x7002f0
        R.push(0x219e); // 709a52: push 0x219e
        R.ecx = ((R.esi >>> 0)) | 0; // 709a57: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709a59: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709a5e: test eax, eax
        if (R.zf) { pc = 0x709a7a; continue; } // 709a60: je 0x709a7a
        pc = 0x709a62; continue;
      case 0x709a62:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709a62: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709a65: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709a68: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709a6e: push 0
        R.push((R.ecx >>> 0)); // 709a70: push ecx
        R.push((R.edx >>> 0)); // 709a71: push edx
        R.push((R.eax >>> 0)); // 709a72: push eax
        R.push(0x219e); // 709a73: push 0x219e
        pc = 0x709af0; continue; // 709a78: jmp 0x709af0
      case 0x709a7a:
        R.push(0x21b1); // 709a7a: push 0x21b1
        R.ecx = ((R.esi >>> 0)) | 0; // 709a7f: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709a81: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709a86: test eax, eax
        if (R.zf) { pc = 0x709aa2; continue; } // 709a88: je 0x709aa2
        pc = 0x709a8a; continue;
      case 0x709a8a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709a8a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709a8d: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709a90: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709a96: push 0
        R.push((R.ecx >>> 0)); // 709a98: push ecx
        R.push((R.edx >>> 0)); // 709a99: push edx
        R.push((R.eax >>> 0)); // 709a9a: push eax
        R.push(0x21b1); // 709a9b: push 0x21b1
        pc = 0x709af0; continue; // 709aa0: jmp 0x709af0
      case 0x709aa2:
        R.push(0x21b2); // 709aa2: push 0x21b2
        R.ecx = ((R.esi >>> 0)) | 0; // 709aa7: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709aa9: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709aae: test eax, eax
        if (R.zf) { pc = 0x709aca; continue; } // 709ab0: je 0x709aca
        pc = 0x709ab2; continue;
      case 0x709ab2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709ab2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709ab5: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709ab8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709abe: push 0
        R.push((R.ecx >>> 0)); // 709ac0: push ecx
        R.push((R.edx >>> 0)); // 709ac1: push edx
        R.push((R.eax >>> 0)); // 709ac2: push eax
        R.push(0x21b2); // 709ac3: push 0x21b2
        pc = 0x709af0; continue; // 709ac8: jmp 0x709af0
      case 0x709aca:
        R.push(0x21b7); // 709aca: push 0x21b7
        R.ecx = ((R.esi >>> 0)) | 0; // 709acf: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709ad1: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709ad6: test eax, eax
        if (R.zf) { pc = 0x709afb; continue; } // 709ad8: je 0x709afb
        pc = 0x709ada; continue;
      case 0x709ada:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709ada: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709add: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709ae0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709ae6: push 0
        R.push((R.ecx >>> 0)); // 709ae8: push ecx
        R.push((R.edx >>> 0)); // 709ae9: push edx
        R.push((R.eax >>> 0)); // 709aea: push eax
        R.push(0x21b7); // 709aeb: push 0x21b7
        pc = 0x709af0; continue;
      case 0x709af0:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709af0: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709af6: call 0x7002f0
        pc = 0x709afb; continue;
      case 0x709afb:
        R.push(0x21a1); // 709afb: push 0x21a1
        R.ecx = ((R.esi >>> 0)) | 0; // 709b00: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709b02: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709b07: test eax, eax
        if (R.zf) { pc = 0x709b2c; continue; } // 709b09: je 0x709b2c
        pc = 0x709b0b; continue;
      case 0x709b0b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709b0b: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709b0e: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709b11: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709b17: push 0
        R.push((R.ecx >>> 0)); // 709b19: push ecx
        R.push((R.edx >>> 0)); // 709b1a: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709b1b: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709b21: push eax
        R.push(0x21a1); // 709b22: push 0x21a1
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709b27: call 0x7002f0
        pc = 0x709b2c; continue;
      case 0x709b2c:
        R.push(0x21a2); // 709b2c: push 0x21a2
        R.ecx = ((R.esi >>> 0)) | 0; // 709b31: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709b33: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709b38: test eax, eax
        if (R.zf) { pc = 0x709b5d; continue; } // 709b3a: je 0x709b5d
        pc = 0x709b3c; continue;
      case 0x709b3c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709b3c: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709b3f: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709b42: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709b48: push 0
        R.push((R.ecx >>> 0)); // 709b4a: push ecx
        R.push((R.edx >>> 0)); // 709b4b: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709b4c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709b52: push eax
        R.push(0x21a2); // 709b53: push 0x21a2
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 709b58: call 0x7002f0
        pc = 0x709b5d; continue;
      case 0x709b5d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709b5d: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709b61: test al, al
        if (!R.zf) { pc = 0x70a566; continue; } // 709b63: jne 0x70a566
        pc = 0x709b69; continue;
      case 0x709b69:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709b69: mov edx, dword ptr [esi + 0x19e]
        R.fpush(R.m.s32(((R.edx + 0x4782) | 0) >>> 0)); // 709b6f: fild dword ptr [edx + 0x4782]
        R.fcom(R.st[0], 1680.0); R.fpop(); // 709b75: fcomp qword ptr [0x96d810]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 709b7b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 709b7d: test ah, 0x41
        if (R.zf) { pc = 0x70a54b; continue; } // 709b80: je 0x70a54b
        pc = 0x709b86; continue;
      case 0x709b86:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709b86: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709b8a: test al, al
        if (R.zf) { pc = 0x709b9a; continue; } // 709b8c: je 0x709b9a
        pc = 0x709b8e; continue;
      case 0x709b8e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709b8e: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709b92: test al, al
        if (R.zf) { pc = 0x70a54b; continue; } // 709b94: je 0x70a54b
        pc = 0x709b9a; continue;
      case 0x709b9a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709b9a: mov cl, byte ptr [esp + 0x1a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709b9e: mov al, byte ptr [esp + 0x19]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 709ba2: neg cl
        R.ecx = (R.sub((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 709ba4: sbb ecx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x190, 32)) | 0; // 709ba6: and ecx, 0x190
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 709bac: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 709bae: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0xc8, 32)) | 0; // 709bb0: and eax, 0xc8
        R.eax = (((R.ecx + R.eax + 0x12c) | 0)) | 0; // 709bb5: lea eax, [ecx + eax + 0x12c]
        R.ecx = (((R.m.u16(((R.esi + 0x39) | 0) >>> 0)) << 16 >> 16)) | 0; // 709bbc: movsx ecx, word ptr [esi + 0x39]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 709bc0: cmp ecx, eax
        if (!R.cLE) { pc = 0x70a042; continue; } // 709bc2: jg 0x70a042
        pc = 0x709bc8; continue;
      case 0x709bc8:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x3a, 8); // 709bc8: cmp byte ptr [esp + 0x698], 0x3a
        if (R.zf) { pc = 0x70a042; continue; } // 709bd0: je 0x70a042
        pc = 0x709bd6; continue;
      case 0x709bd6:
        R.sub(R.m.u16(((R.esp + 0x40) | 0) >>> 0), 0xff79, 16); // 709bd6: cmp word ptr [esp + 0x40], 0xff79
        if (!R.cL) { pc = 0x70a566; continue; } // 709bdd: jge 0x70a566
        pc = 0x709be3; continue;
      case 0x709be3:
        R.edi = (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) << 24 >> 24)) | 0; // 709be3: movsx edi, byte ptr [esp + 0x6a8]
        R.edx = ((R.edi >>> 0)) | 0; // 709beb: mov edx, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 709bed: imul edx, edi
        R.edx = (R.add((R.edx >>> 0), 0x3, 32)) | 0; // 709bf0: add edx, 3
        R.push((R.edx >>> 0)); // 709bf3: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 709bf4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 709bf9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709bfc: test eax, eax
        if (R.zf) { pc = 0x70a566; continue; } // 709bfe: je 0x70a566
        pc = 0x709c04; continue;
      case 0x709c04:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 709c04: dec edi
        if (R.zf) { pc = 0x709ef1; continue; } // 709c05: je 0x709ef1
        pc = 0x709c0b; continue;
      case 0x709c0b:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 709c0b: dec edi
        if (R.zf) { pc = 0x709c2f; continue; } // 709c0c: je 0x709c2f
        pc = 0x709c0e; continue;
      case 0x709c0e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709c0e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709c11: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709c14: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709c1a: push 0
        R.push((R.ecx >>> 0)); // 709c1c: push ecx
        R.push((R.edx >>> 0)); // 709c1d: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709c1e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 709c24: push eax
        R.push(0x2132); // 709c25: push 0x2132
        pc = 0x70a561; continue; // 709c2a: jmp 0x70a561
      case 0x709c2f:
        R.push(0x2); // 709c2f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 709c31: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 709c36: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709c39: test eax, eax
        if (R.zf) { pc = 0x709c0e; continue; } // 709c3b: je 0x709c0e
        pc = 0x709c3d; continue;
      case 0x709c3d:
        R.ebx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 709c3d: mov ebx, dword ptr [esp + 0x6ac]
        R.ecx = ((R.ebx >>> 0)) | 0; // 709c44: mov ecx, ebx
        R.eax = (R.m.u32(((R.ebx + 0x2) | 0) >>> 0)) | 0; // 709c46: mov eax, dword ptr [ebx + 2]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 709c49: mov dword ptr [ebx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 709c4c: call 0x68d1b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 709c51: mov ecx, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 709c53: mov edi, eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 709c55: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 709c5a: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709c5c: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709c5f: mov dl, byte ptr [edi + 0x2e]
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709c62: mov ebp, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709c68: mov cl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 709c6b: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709c6d: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709c6f: sete al
        R.push((R.eax >>> 0)); // 709c72: push eax
        R.push((R.ecx >>> 0)); // 709c73: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8f7a) | 0) >>> 0)) | 0; // 709c74: mov ecx, dword ptr [ebp + 0x8f7a]
        R.push((R.eax >>> 0)); // 709c7a: push eax
        R.push((R.edx >>> 0)); // 709c7b: push edx
        R.push((R.ebp >>> 0)); // 709c7c: push ebp
        R.push(0x2155); // 709c7d: push 0x2155
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 709c82: call 0x6d6f70
        R.push(0x219f); // 709c87: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 709c8c: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709c8e: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709c93: test eax, eax
        if (R.zf) { pc = 0x709cbd; continue; } // 709c95: je 0x709cbd
        pc = 0x709c97; continue;
      case 0x709c97:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709c97: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709c9a: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709c9d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709ca3: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709ca5: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709ca7: sete cl
        R.push((R.ecx >>> 0)); // 709caa: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709cab: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709cb1: push edx
        R.push((R.eax >>> 0)); // 709cb2: push eax
        R.push(0x219f); // 709cb3: push 0x219f
        pc = 0x70a561; continue; // 709cb8: jmp 0x70a561
      case 0x709cbd:
        R.push(0x21a0); // 709cbd: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 709cc2: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709cc4: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709cc9: test eax, eax
        if (R.zf) { pc = 0x709cf3; continue; } // 709ccb: je 0x709cf3
        pc = 0x709ccd; continue;
      case 0x709ccd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709ccd: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709cd0: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709cd3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709cd9: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709cdb: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709cdd: sete cl
        R.push((R.ecx >>> 0)); // 709ce0: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709ce1: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709ce7: push edx
        R.push((R.eax >>> 0)); // 709ce8: push eax
        R.push(0x21a0); // 709ce9: push 0x21a0
        pc = 0x70a561; continue; // 709cee: jmp 0x70a561
      case 0x709cf3:
        R.push(0x21b0); // 709cf3: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 709cf8: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709cfa: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709cff: test eax, eax
        if (R.zf) { pc = 0x709d29; continue; } // 709d01: je 0x709d29
        pc = 0x709d03; continue;
      case 0x709d03:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709d03: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709d06: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709d09: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709d0f: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709d11: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709d13: sete cl
        R.push((R.ecx >>> 0)); // 709d16: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709d17: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709d1d: push edx
        R.push((R.eax >>> 0)); // 709d1e: push eax
        R.push(0x21b0); // 709d1f: push 0x21b0
        pc = 0x70a561; continue; // 709d24: jmp 0x70a561
      case 0x709d29:
        R.push(0x21b3); // 709d29: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 709d2e: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709d30: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709d35: test eax, eax
        if (R.zf) { pc = 0x709d5f; continue; } // 709d37: je 0x709d5f
        pc = 0x709d39; continue;
      case 0x709d39:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709d39: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709d3c: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709d3f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709d45: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709d47: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709d49: sete cl
        R.push((R.ecx >>> 0)); // 709d4c: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709d4d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709d53: push edx
        R.push((R.eax >>> 0)); // 709d54: push eax
        R.push(0x21b3); // 709d55: push 0x21b3
        pc = 0x70a561; continue; // 709d5a: jmp 0x70a561
      case 0x709d5f:
        R.push(0x21b4); // 709d5f: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 709d64: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709d66: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709d6b: test eax, eax
        if (R.zf) { pc = 0x709d95; continue; } // 709d6d: je 0x709d95
        pc = 0x709d6f; continue;
      case 0x709d6f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709d6f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709d72: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709d75: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709d7b: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709d7d: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709d7f: sete cl
        R.push((R.ecx >>> 0)); // 709d82: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709d83: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709d89: push edx
        R.push((R.eax >>> 0)); // 709d8a: push eax
        R.push(0x21b4); // 709d8b: push 0x21b4
        pc = 0x70a561; continue; // 709d90: jmp 0x70a561
      case 0x709d95:
        R.push(0x21b5); // 709d95: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 709d9a: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709d9c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709da1: test eax, eax
        if (!R.zf) { pc = 0x70a528; continue; } // 709da3: jne 0x70a528
        pc = 0x709da9; continue;
      case 0x709da9:
        R.push(0x219f); // 709da9: push 0x219f
        R.ecx = ((R.ebx >>> 0)) | 0; // 709dae: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709db0: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709db5: test eax, eax
        if (R.zf) { pc = 0x709ddf; continue; } // 709db7: je 0x709ddf
        pc = 0x709db9; continue;
      case 0x709db9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709db9: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709dbc: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709dbf: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709dc5: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709dc7: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709dc9: sete cl
        R.push((R.ecx >>> 0)); // 709dcc: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709dcd: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709dd3: push edx
        R.push((R.eax >>> 0)); // 709dd4: push eax
        R.push(0x219f); // 709dd5: push 0x219f
        pc = 0x70a561; continue; // 709dda: jmp 0x70a561
      case 0x709ddf:
        R.push(0x21a0); // 709ddf: push 0x21a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 709de4: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709de6: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709deb: test eax, eax
        if (R.zf) { pc = 0x709e15; continue; } // 709ded: je 0x709e15
        pc = 0x709def; continue;
      case 0x709def:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709def: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709df2: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709df5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709dfb: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709dfd: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709dff: sete cl
        R.push((R.ecx >>> 0)); // 709e02: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709e03: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709e09: push edx
        R.push((R.eax >>> 0)); // 709e0a: push eax
        R.push(0x21a0); // 709e0b: push 0x21a0
        pc = 0x70a561; continue; // 709e10: jmp 0x70a561
      case 0x709e15:
        R.push(0x21b0); // 709e15: push 0x21b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 709e1a: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709e1c: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709e21: test eax, eax
        if (R.zf) { pc = 0x709e4b; continue; } // 709e23: je 0x709e4b
        pc = 0x709e25; continue;
      case 0x709e25:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709e25: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709e28: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709e2b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709e31: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709e33: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709e35: sete cl
        R.push((R.ecx >>> 0)); // 709e38: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709e39: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709e3f: push edx
        R.push((R.eax >>> 0)); // 709e40: push eax
        R.push(0x21b0); // 709e41: push 0x21b0
        pc = 0x70a561; continue; // 709e46: jmp 0x70a561
      case 0x709e4b:
        R.push(0x21b3); // 709e4b: push 0x21b3
        R.ecx = ((R.ebx >>> 0)) | 0; // 709e50: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709e52: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709e57: test eax, eax
        if (R.zf) { pc = 0x709e81; continue; } // 709e59: je 0x709e81
        pc = 0x709e5b; continue;
      case 0x709e5b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709e5b: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709e5e: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709e61: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709e67: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709e69: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709e6b: sete cl
        R.push((R.ecx >>> 0)); // 709e6e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709e6f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709e75: push edx
        R.push((R.eax >>> 0)); // 709e76: push eax
        R.push(0x21b3); // 709e77: push 0x21b3
        pc = 0x70a561; continue; // 709e7c: jmp 0x70a561
      case 0x709e81:
        R.push(0x21b4); // 709e81: push 0x21b4
        R.ecx = ((R.ebx >>> 0)) | 0; // 709e86: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709e88: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709e8d: test eax, eax
        if (R.zf) { pc = 0x709eb7; continue; } // 709e8f: je 0x709eb7
        pc = 0x709e91; continue;
      case 0x709e91:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709e91: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709e94: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709e97: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709e9d: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709e9f: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709ea1: sete cl
        R.push((R.ecx >>> 0)); // 709ea4: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709ea5: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709eab: push edx
        R.push((R.eax >>> 0)); // 709eac: push eax
        R.push(0x21b4); // 709ead: push 0x21b4
        pc = 0x70a561; continue; // 709eb2: jmp 0x70a561
      case 0x709eb7:
        R.push(0x21b5); // 709eb7: push 0x21b5
        R.ecx = ((R.ebx >>> 0)) | 0; // 709ebc: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709ebe: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709ec3: test eax, eax
        if (R.zf) { pc = 0x70a566; continue; } // 709ec5: je 0x70a566
        pc = 0x709ecb; continue;
      case 0x709ecb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709ecb: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709ece: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709ed1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709ed7: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709ed9: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709edb: sete cl
        R.push((R.ecx >>> 0)); // 709ede: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709edf: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709ee5: push edx
        R.push((R.eax >>> 0)); // 709ee6: push eax
        R.push(0x21b5); // 709ee7: push 0x21b5
        pc = 0x70a561; continue; // 709eec: jmp 0x70a561
      case 0x709ef1:
        R.ecx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 709ef1: mov ecx, dword ptr [esp + 0x6ac]
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 709ef8: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 709efb: mov dword ptr [ecx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 709efe: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 709f03: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709f05: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 709f08: test al, al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709f0a: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 709f10: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709f12: sete dl
        R.push((R.edx >>> 0)); // 709f15: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709f16: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 709f19: push edx
        R.push((R.eax >>> 0)); // 709f1a: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709f1b: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 709f1e: push eax
        R.push((R.ecx >>> 0)); // 709f1f: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 709f20: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2154); // 709f26: push 0x2154
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 709f2b: call 0x6d6f70
        R.push(0x219f); // 709f30: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 709f35: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709f37: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709f3c: test eax, eax
        if (R.zf) { pc = 0x709f66; continue; } // 709f3e: je 0x709f66
        pc = 0x709f40; continue;
      case 0x709f40:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709f40: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709f43: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709f46: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709f4c: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709f4e: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709f50: sete cl
        R.push((R.ecx >>> 0)); // 709f53: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709f54: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709f5a: push edx
        R.push((R.eax >>> 0)); // 709f5b: push eax
        R.push(0x219f); // 709f5c: push 0x219f
        pc = 0x70a561; continue; // 709f61: jmp 0x70a561
      case 0x709f66:
        R.push(0x21a0); // 709f66: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 709f6b: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709f6d: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709f72: test eax, eax
        if (R.zf) { pc = 0x709f9c; continue; } // 709f74: je 0x709f9c
        pc = 0x709f76; continue;
      case 0x709f76:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709f76: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709f79: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709f7c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709f82: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709f84: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709f86: sete cl
        R.push((R.ecx >>> 0)); // 709f89: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709f8a: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709f90: push edx
        R.push((R.eax >>> 0)); // 709f91: push eax
        R.push(0x21a0); // 709f92: push 0x21a0
        pc = 0x70a561; continue; // 709f97: jmp 0x70a561
      case 0x709f9c:
        R.push(0x21b0); // 709f9c: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 709fa1: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709fa3: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709fa8: test eax, eax
        if (R.zf) { pc = 0x709fd2; continue; } // 709faa: je 0x709fd2
        pc = 0x709fac; continue;
      case 0x709fac:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709fac: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709faf: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709fb2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709fb8: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709fba: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709fbc: sete cl
        R.push((R.ecx >>> 0)); // 709fbf: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709fc0: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709fc6: push edx
        R.push((R.eax >>> 0)); // 709fc7: push eax
        R.push(0x21b0); // 709fc8: push 0x21b0
        pc = 0x70a561; continue; // 709fcd: jmp 0x70a561
      case 0x709fd2:
        R.push(0x21b3); // 709fd2: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 709fd7: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 709fd9: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 709fde: test eax, eax
        if (R.zf) { pc = 0x70a008; continue; } // 709fe0: je 0x70a008
        pc = 0x709fe2; continue;
      case 0x709fe2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709fe2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 709fe5: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 709fe8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 709fee: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 709ff0: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 709ff2: sete cl
        R.push((R.ecx >>> 0)); // 709ff5: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 709ff6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 709ffc: push edx
        R.push((R.eax >>> 0)); // 709ffd: push eax
        R.push(0x21b3); // 709ffe: push 0x21b3
        pc = 0x70a561; continue; // 70a003: jmp 0x70a561
      case 0x70a008:
        R.push(0x21b4); // 70a008: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 70a00d: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a00f: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a014: test eax, eax
        if (R.zf) { pc = 0x70a518; continue; } // 70a016: je 0x70a518
        pc = 0x70a01c; continue;
      case 0x70a01c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a01c: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a01f: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a022: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a028: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a02a: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a02c: sete cl
        R.push((R.ecx >>> 0)); // 70a02f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a030: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a036: push edx
        R.push((R.eax >>> 0)); // 70a037: push eax
        R.push(0x21b4); // 70a038: push 0x21b4
        pc = 0x70a561; continue; // 70a03d: jmp 0x70a561
      case 0x70a042:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a042: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70a045: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a047: mov al, byte ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 70a04a: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a04b: mov al, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 70a04e: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x8f7a) | 0) >>> 0)) | 0; // 70a04f: mov ecx, dword ptr [edx + 0x8f7a]
        R.push((R.eax >>> 0)); // 70a055: push eax
        R.push((R.edx >>> 0)); // 70a056: push edx
        R.push(0x1fdd); // 70a057: push 0x1fdd
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70a05c: call 0x7002f0
        R.sub(R.m.u16(((R.esp + 0x40) | 0) >>> 0), 0xff79, 16); // 70a061: cmp word ptr [esp + 0x40], 0xff79
        if (!R.cL) { pc = 0x70a566; continue; } // 70a068: jge 0x70a566
        pc = 0x70a06e; continue;
      case 0x70a06e:
        R.sub(R.m.u8(((R.esp + 0x698) | 0) >>> 0), 0x3a, 8); // 70a06e: cmp byte ptr [esp + 0x698], 0x3a
        if (R.zf) { pc = 0x70a566; continue; } // 70a076: je 0x70a566
        pc = 0x70a07c; continue;
      case 0x70a07c:
        R.edi = (((R.m.u8(((R.esp + 0x6a8) | 0) >>> 0)) << 24 >> 24)) | 0; // 70a07c: movsx edi, byte ptr [esp + 0x6a8]
        R.ecx = ((R.edi >>> 0)) | 0; // 70a084: mov ecx, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 70a086: imul ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 70a089: add ecx, 3
        R.push((R.ecx >>> 0)); // 70a08c: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70a08d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70a092: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a095: test eax, eax
        if (R.zf) { pc = 0x70a566; continue; } // 70a097: je 0x70a566
        pc = 0x70a09d; continue;
      case 0x70a09d:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 70a09d: dec edi
        if (R.zf) { pc = 0x70a3d1; continue; } // 70a09e: je 0x70a3d1
        pc = 0x70a0a4; continue;
      case 0x70a0a4:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 70a0a4: dec edi
        if (R.zf) { pc = 0x70a0c8; continue; } // 70a0a5: je 0x70a0c8
        pc = 0x70a0a7; continue;
      case 0x70a0a7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a0a7: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a0aa: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a0ad: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a0b3: push 0
        R.push((R.edx >>> 0)); // 70a0b5: push edx
        R.push((R.ecx >>> 0)); // 70a0b6: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a0b7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70a0bd: push eax
        R.push(0x2132); // 70a0be: push 0x2132
        pc = 0x70a561; continue; // 70a0c3: jmp 0x70a561
      case 0x70a0c8:
        R.push(0x2); // 70a0c8: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70a0ca: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70a0cf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a0d2: test eax, eax
        if (R.zf) { pc = 0x70a3b0; continue; } // 70a0d4: je 0x70a3b0
        pc = 0x70a0da; continue;
      case 0x70a0da:
        R.ebx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 70a0da: mov ebx, dword ptr [esp + 0x6ac]
        R.ecx = ((R.ebx >>> 0)) | 0; // 70a0e1: mov ecx, ebx
        R.edx = (R.m.u32(((R.ebx + 0x2) | 0) >>> 0)) | 0; // 70a0e3: mov edx, dword ptr [ebx + 2]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 70a0e6: mov dword ptr [ebx + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 70a0e9: call 0x68d1b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 70a0ee: mov ecx, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 70a0f0: mov edi, eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 70a0f2: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 70a0f7: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a0f9: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a0fc: mov dl, byte ptr [edi + 0x2e]
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a0ff: mov ebp, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a105: mov cl, byte ptr [ebx + 0x2e]
        R.push(0x0); // 70a108: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70a10a: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a10c: sete al
        R.push((R.eax >>> 0)); // 70a10f: push eax
        R.push((R.ecx >>> 0)); // 70a110: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8f7a) | 0) >>> 0)) | 0; // 70a111: mov ecx, dword ptr [ebp + 0x8f7a]
        R.push((R.eax >>> 0)); // 70a117: push eax
        R.push((R.edx >>> 0)); // 70a118: push edx
        R.push((R.ebp >>> 0)); // 70a119: push ebp
        R.push(0x2155); // 70a11a: push 0x2155
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70a11f: call 0x6d6f70
        R.push(0x219f); // 70a124: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70a129: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a12b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a130: test eax, eax
        if (R.zf) { pc = 0x70a15a; continue; } // 70a132: je 0x70a15a
        pc = 0x70a134; continue;
      case 0x70a134:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a134: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a137: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a13a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a140: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a142: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a144: sete cl
        R.push((R.ecx >>> 0)); // 70a147: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a148: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a14e: push edx
        R.push((R.eax >>> 0)); // 70a14f: push eax
        R.push(0x219f); // 70a150: push 0x219f
        pc = 0x70a561; continue; // 70a155: jmp 0x70a561
      case 0x70a15a:
        R.push(0x21a0); // 70a15a: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 70a15f: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a161: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a166: test eax, eax
        if (R.zf) { pc = 0x70a190; continue; } // 70a168: je 0x70a190
        pc = 0x70a16a; continue;
      case 0x70a16a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a16a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a16d: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a170: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a176: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a178: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a17a: sete cl
        R.push((R.ecx >>> 0)); // 70a17d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a17e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a184: push edx
        R.push((R.eax >>> 0)); // 70a185: push eax
        R.push(0x21a0); // 70a186: push 0x21a0
        pc = 0x70a561; continue; // 70a18b: jmp 0x70a561
      case 0x70a190:
        R.push(0x21b0); // 70a190: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 70a195: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a197: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a19c: test eax, eax
        if (R.zf) { pc = 0x70a1c6; continue; } // 70a19e: je 0x70a1c6
        pc = 0x70a1a0; continue;
      case 0x70a1a0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a1a0: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a1a3: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a1a6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a1ac: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a1ae: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a1b0: sete cl
        R.push((R.ecx >>> 0)); // 70a1b3: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a1b4: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a1ba: push edx
        R.push((R.eax >>> 0)); // 70a1bb: push eax
        R.push(0x21b0); // 70a1bc: push 0x21b0
        pc = 0x70a561; continue; // 70a1c1: jmp 0x70a561
      case 0x70a1c6:
        R.push(0x21b3); // 70a1c6: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 70a1cb: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a1cd: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a1d2: test eax, eax
        if (R.zf) { pc = 0x70a1fc; continue; } // 70a1d4: je 0x70a1fc
        pc = 0x70a1d6; continue;
      case 0x70a1d6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a1d6: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a1d9: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a1dc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a1e2: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a1e4: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a1e6: sete cl
        R.push((R.ecx >>> 0)); // 70a1e9: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a1ea: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a1f0: push edx
        R.push((R.eax >>> 0)); // 70a1f1: push eax
        R.push(0x21b3); // 70a1f2: push 0x21b3
        pc = 0x70a561; continue; // 70a1f7: jmp 0x70a561
      case 0x70a1fc:
        R.push(0x21b4); // 70a1fc: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 70a201: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a203: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a208: test eax, eax
        if (R.zf) { pc = 0x70a232; continue; } // 70a20a: je 0x70a232
        pc = 0x70a20c; continue;
      case 0x70a20c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a20c: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a20f: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a212: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a218: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a21a: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a21c: sete cl
        R.push((R.ecx >>> 0)); // 70a21f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a220: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a226: push edx
        R.push((R.eax >>> 0)); // 70a227: push eax
        R.push(0x21b4); // 70a228: push 0x21b4
        pc = 0x70a561; continue; // 70a22d: jmp 0x70a561
      case 0x70a232:
        R.push(0x21b5); // 70a232: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 70a237: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a239: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a23e: test eax, eax
        if (R.zf) { pc = 0x70a268; continue; } // 70a240: je 0x70a268
        pc = 0x70a242; continue;
      case 0x70a242:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a242: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a245: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a248: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a24e: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a250: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a252: sete cl
        R.push((R.ecx >>> 0)); // 70a255: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a256: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a25c: push edx
        R.push((R.eax >>> 0)); // 70a25d: push eax
        R.push(0x21b5); // 70a25e: push 0x21b5
        pc = 0x70a561; continue; // 70a263: jmp 0x70a561
      case 0x70a268:
        R.push(0x219f); // 70a268: push 0x219f
        R.ecx = ((R.ebx >>> 0)) | 0; // 70a26d: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a26f: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a274: test eax, eax
        if (R.zf) { pc = 0x70a29e; continue; } // 70a276: je 0x70a29e
        pc = 0x70a278; continue;
      case 0x70a278:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a278: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a27b: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a27e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a284: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a286: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a288: sete cl
        R.push((R.ecx >>> 0)); // 70a28b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a28c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a292: push edx
        R.push((R.eax >>> 0)); // 70a293: push eax
        R.push(0x219f); // 70a294: push 0x219f
        pc = 0x70a561; continue; // 70a299: jmp 0x70a561
      case 0x70a29e:
        R.push(0x21a0); // 70a29e: push 0x21a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 70a2a3: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a2a5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a2aa: test eax, eax
        if (R.zf) { pc = 0x70a2d4; continue; } // 70a2ac: je 0x70a2d4
        pc = 0x70a2ae; continue;
      case 0x70a2ae:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a2ae: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a2b1: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a2b4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a2ba: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a2bc: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a2be: sete cl
        R.push((R.ecx >>> 0)); // 70a2c1: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a2c2: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a2c8: push edx
        R.push((R.eax >>> 0)); // 70a2c9: push eax
        R.push(0x21a0); // 70a2ca: push 0x21a0
        pc = 0x70a561; continue; // 70a2cf: jmp 0x70a561
      case 0x70a2d4:
        R.push(0x21b0); // 70a2d4: push 0x21b0
        R.ecx = ((R.ebx >>> 0)) | 0; // 70a2d9: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a2db: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a2e0: test eax, eax
        if (R.zf) { pc = 0x70a30a; continue; } // 70a2e2: je 0x70a30a
        pc = 0x70a2e4; continue;
      case 0x70a2e4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a2e4: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a2e7: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a2ea: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a2f0: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a2f2: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a2f4: sete cl
        R.push((R.ecx >>> 0)); // 70a2f7: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a2f8: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a2fe: push edx
        R.push((R.eax >>> 0)); // 70a2ff: push eax
        R.push(0x21b0); // 70a300: push 0x21b0
        pc = 0x70a561; continue; // 70a305: jmp 0x70a561
      case 0x70a30a:
        R.push(0x21b3); // 70a30a: push 0x21b3
        R.ecx = ((R.ebx >>> 0)) | 0; // 70a30f: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a311: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a316: test eax, eax
        if (R.zf) { pc = 0x70a340; continue; } // 70a318: je 0x70a340
        pc = 0x70a31a; continue;
      case 0x70a31a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a31a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a31d: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a320: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a326: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a328: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a32a: sete cl
        R.push((R.ecx >>> 0)); // 70a32d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a32e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a334: push edx
        R.push((R.eax >>> 0)); // 70a335: push eax
        R.push(0x21b3); // 70a336: push 0x21b3
        pc = 0x70a561; continue; // 70a33b: jmp 0x70a561
      case 0x70a340:
        R.push(0x21b4); // 70a340: push 0x21b4
        R.ecx = ((R.ebx >>> 0)) | 0; // 70a345: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a347: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a34c: test eax, eax
        if (R.zf) { pc = 0x70a376; continue; } // 70a34e: je 0x70a376
        pc = 0x70a350; continue;
      case 0x70a350:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a350: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a353: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a356: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a35c: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a35e: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a360: sete cl
        R.push((R.ecx >>> 0)); // 70a363: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a364: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a36a: push edx
        R.push((R.eax >>> 0)); // 70a36b: push eax
        R.push(0x21b4); // 70a36c: push 0x21b4
        pc = 0x70a561; continue; // 70a371: jmp 0x70a561
      case 0x70a376:
        R.push(0x21b5); // 70a376: push 0x21b5
        R.ecx = ((R.ebx >>> 0)) | 0; // 70a37b: mov ecx, ebx
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a37d: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a382: test eax, eax
        if (R.zf) { pc = 0x70a566; continue; } // 70a384: je 0x70a566
        pc = 0x70a38a; continue;
      case 0x70a38a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a38a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a38d: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a390: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a396: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a398: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a39a: sete cl
        R.push((R.ecx >>> 0)); // 70a39d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a39e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a3a4: push edx
        R.push((R.eax >>> 0)); // 70a3a5: push eax
        R.push(0x21b5); // 70a3a6: push 0x21b5
        pc = 0x70a561; continue; // 70a3ab: jmp 0x70a561
      case 0x70a3b0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a3b0: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a3b3: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a3b6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a3bc: push 0
        R.push((R.ecx >>> 0)); // 70a3be: push ecx
        R.push((R.edx >>> 0)); // 70a3bf: push edx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a3c0: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70a3c6: push eax
        R.push(0x2132); // 70a3c7: push 0x2132
        pc = 0x70a561; continue; // 70a3cc: jmp 0x70a561
      case 0x70a3d1:
        R.ecx = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 70a3d1: mov ecx, dword ptr [esp + 0x6ac]
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 70a3d8: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 70a3db: mov dword ptr [ecx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 70a3de: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 70a3e3: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a3e5: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70a3e8: test al, al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a3ea: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a3f0: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a3f2: sete dl
        R.push((R.edx >>> 0)); // 70a3f5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a3f6: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70a3f9: push edx
        R.push((R.eax >>> 0)); // 70a3fa: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a3fb: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 70a3fe: push eax
        R.push((R.ecx >>> 0)); // 70a3ff: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70a400: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2154); // 70a406: push 0x2154
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70a40b: call 0x6d6f70
        R.push(0x219f); // 70a410: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70a415: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a417: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a41c: test eax, eax
        if (R.zf) { pc = 0x70a446; continue; } // 70a41e: je 0x70a446
        pc = 0x70a420; continue;
      case 0x70a420:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a420: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a423: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a426: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a42c: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a42e: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a430: sete cl
        R.push((R.ecx >>> 0)); // 70a433: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a434: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a43a: push edx
        R.push((R.eax >>> 0)); // 70a43b: push eax
        R.push(0x219f); // 70a43c: push 0x219f
        pc = 0x70a561; continue; // 70a441: jmp 0x70a561
      case 0x70a446:
        R.push(0x21a0); // 70a446: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 70a44b: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a44d: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a452: test eax, eax
        if (R.zf) { pc = 0x70a47c; continue; } // 70a454: je 0x70a47c
        pc = 0x70a456; continue;
      case 0x70a456:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a456: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a459: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a45c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a462: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a464: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a466: sete cl
        R.push((R.ecx >>> 0)); // 70a469: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a46a: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a470: push edx
        R.push((R.eax >>> 0)); // 70a471: push eax
        R.push(0x21a0); // 70a472: push 0x21a0
        pc = 0x70a561; continue; // 70a477: jmp 0x70a561
      case 0x70a47c:
        R.push(0x21b0); // 70a47c: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 70a481: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a483: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a488: test eax, eax
        if (R.zf) { pc = 0x70a4b2; continue; } // 70a48a: je 0x70a4b2
        pc = 0x70a48c; continue;
      case 0x70a48c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a48c: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a48f: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a492: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a498: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a49a: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a49c: sete cl
        R.push((R.ecx >>> 0)); // 70a49f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a4a0: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a4a6: push edx
        R.push((R.eax >>> 0)); // 70a4a7: push eax
        R.push(0x21b0); // 70a4a8: push 0x21b0
        pc = 0x70a561; continue; // 70a4ad: jmp 0x70a561
      case 0x70a4b2:
        R.push(0x21b3); // 70a4b2: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 70a4b7: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a4b9: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a4be: test eax, eax
        if (R.zf) { pc = 0x70a4e5; continue; } // 70a4c0: je 0x70a4e5
        pc = 0x70a4c2; continue;
      case 0x70a4c2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a4c2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a4c5: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a4c8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a4ce: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a4d0: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a4d2: sete cl
        R.push((R.ecx >>> 0)); // 70a4d5: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a4d6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a4dc: push edx
        R.push((R.eax >>> 0)); // 70a4dd: push eax
        R.push(0x21b3); // 70a4de: push 0x21b3
        pc = 0x70a561; continue; // 70a4e3: jmp 0x70a561
      case 0x70a4e5:
        R.push(0x21b4); // 70a4e5: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 70a4ea: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a4ec: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a4f1: test eax, eax
        if (R.zf) { pc = 0x70a518; continue; } // 70a4f3: je 0x70a518
        pc = 0x70a4f5; continue;
      case 0x70a4f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a4f5: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a4f8: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a4fb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a501: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a503: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a505: sete cl
        R.push((R.ecx >>> 0)); // 70a508: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a509: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a50f: push edx
        R.push((R.eax >>> 0)); // 70a510: push eax
        R.push(0x21b4); // 70a511: push 0x21b4
        pc = 0x70a561; continue; // 70a516: jmp 0x70a561
      case 0x70a518:
        R.push(0x21b5); // 70a518: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 70a51d: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70a51f: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70a524: test eax, eax
        if (R.zf) { pc = 0x70a566; continue; } // 70a526: je 0x70a566
        pc = 0x70a528; continue;
      case 0x70a528:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a528: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a52b: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a52e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70a534: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70a536: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a538: sete cl
        R.push((R.ecx >>> 0)); // 70a53b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70a53c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a542: push edx
        R.push((R.eax >>> 0)); // 70a543: push eax
        R.push(0x21b5); // 70a544: push 0x21b5
        pc = 0x70a561; continue; // 70a549: jmp 0x70a561
      case 0x70a54b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a54b: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a54e: mov cl, byte ptr [esi + 0x2e]
        R.push(0x0); // 70a551: push 0
        R.push((R.eax >>> 0)); // 70a553: push eax
        R.push((R.ecx >>> 0)); // 70a554: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x8f7a) | 0) >>> 0)) | 0; // 70a555: mov ecx, dword ptr [edx + 0x8f7a]
        R.push((R.edx >>> 0)); // 70a55b: push edx
        R.push(0x2020); // 70a55c: push 0x2020
        pc = 0x70a561; continue;
      case 0x70a561:
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 70a561: call 0x7002f0
        pc = 0x70a566; continue;
      case 0x70a566:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a566: mov al, byte ptr [esp + 0x6a4]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70a56d: cmp al, 5
        if (R.zf) { pc = 0x704a57; continue; } // 70a56f: je 0x704a57
        pc = 0x70a575; continue;
      case 0x70a575:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70a575: cmp al, 6
        if (R.zf) { pc = 0x704a57; continue; } // 70a577: je 0x704a57
        pc = 0x70a57d; continue;
      case 0x70a57d:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 70a57d: mov ecx, dword ptr [esp + 0x48]
        R.call(0x6f0630, { n: 417, thisEcx: true, calleeClean: false }); // 70a581: call 0x6f0630
        R.edi = (R.pop()) | 0; // 70a586: pop edi
        R.esi = (R.pop()) | 0; // 70a587: pop esi
        R.ebp = (R.pop()) | 0; // 70a588: pop ebp
        R.ebx = (R.pop()) | 0; // 70a589: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x684, 32)) | 0; // 70a58a: add esp, 0x684
        return R.ret(6); // 70a590: ret 0x18
      default: throw new Error(`f_702050: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
