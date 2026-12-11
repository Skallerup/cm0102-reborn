// 0x4b4850 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4e0=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_4b95bc_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x5, 0x1b, 0x1b, 0x1b, 0x1b, 0x6, 0x7, 0x8, 0x9, 0xa, 0x1b, 0x1b, 0x1b, 0x1b, 0x1b, 0xb, 0xc, 0xd, 0xe, 0xf, 0x10, 0x1b, 0x1b, 0x1b, 0x1b, 0x11, 0x12, 0x13, 0x14, 0x15, 0x1b, 0x1b, 0x1b, 0x1b, 0x1b, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x8d, 0x49, 0x0, 0xe5, 0x4b, 0x4b, 0x0, 0xff, 0x4b, 0x4b, 0x0, 0x19, 0x4c, 0x4b, 0x0, 0x33, 0x4c, 0x4b, 0x0, 0x4d, 0x4c, 0x4b, 0x0, 0x67, 0x4c, 0x4b, 0x0, 0x81, 0x4c, 0x4b, 0x0, 0x9b, 0x4c, 0x4b, 0x0, 0xb5, 0x4c, 0x4b, 0x0, 0xcf, 0x4c, 0x4b, 0x0, 0xe9, 0x4c, 0x4b, 0x0, 0x3, 0x4d, 0x4b, 0x0, 0x1d, 0x4d, 0x4b, 0x0, 0x37, 0x4d, 0x4b, 0x0, 0x51, 0x4d, 0x4b, 0x0, 0x6b, 0x4d, 0x4b, 0x0, 0x85, 0x4d, 0x4b, 0x0, 0x9f, 0x4d, 0x4b, 0x0, 0xb9, 0x4d, 0x4b, 0x0, 0xd3, 0x4d, 0x4b, 0x0, 0xed, 0x4d, 0x4b, 0x0, 0x7, 0x4e, 0x4b, 0x0, 0x21, 0x4e, 0x4b, 0x0, 0x3b, 0x4e, 0x4b, 0x0, 0x55, 0x4e, 0x4b, 0x0, 0x8c, 0x87, 0x4b, 0x0, 0x0, 0x1, 0x2, 0x3, 0x4, 0x19, 0x19, 0x19, 0x19, 0x19, 0x5, 0x6, 0x7, 0x8, 0x9, 0x19, 0x19, 0x19, 0x19, 0x19, 0xa, 0xb, 0xc, 0xd, 0xe, 0x19, 0x19, 0x19, 0x19, 0x19, 0xf, 0x10, 0x11, 0x12, 0x13, 0x19, 0x19, 0x19, 0x19, 0x19, 0x14, 0x15, 0x16, 0x17, 0x18, 0x8d, 0x49, 0x0, 0x97, 0x4e, 0x4b, 0x0, 0xb1, 0x4e, 0x4b, 0x0, 0xcb, 0x4e, 0x4b, 0x0, 0xe5, 0x4e, 0x4b, 0x0, 0xff, 0x4e, 0x4b, 0x0, 0x19, 0x4f, 0x4b, 0x0, 0x33, 0x4f, 0x4b, 0x0, 0x4d, 0x4f, 0x4b, 0x0, 0x67, 0x4f, 0x4b, 0x0, 0x81, 0x4f, 0x4b, 0x0, 0x9b, 0x4f, 0x4b, 0x0, 0xb5, 0x4f, 0x4b, 0x0, 0xcf, 0x4f, 0x4b, 0x0, 0xe9, 0x4f, 0x4b, 0x0];
const RO_4b9654_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x19, 0x19, 0x19, 0x19, 0x19, 0x5, 0x6, 0x7, 0x8, 0x9, 0x19, 0x19, 0x19, 0x19, 0x19, 0xa, 0xb, 0xc, 0xd, 0xe, 0x19, 0x19, 0x19, 0x19, 0x19, 0xf, 0x10, 0x11, 0x12, 0x13, 0x19, 0x19, 0x19, 0x19, 0x19, 0x14, 0x15, 0x16, 0x17, 0x18, 0x8d, 0x49, 0x0, 0x97, 0x4e, 0x4b, 0x0, 0xb1, 0x4e, 0x4b, 0x0, 0xcb, 0x4e, 0x4b, 0x0, 0xe5, 0x4e, 0x4b, 0x0, 0xff, 0x4e, 0x4b, 0x0, 0x19, 0x4f, 0x4b, 0x0, 0x33, 0x4f, 0x4b, 0x0, 0x4d, 0x4f, 0x4b, 0x0, 0x67, 0x4f, 0x4b, 0x0, 0x81, 0x4f, 0x4b, 0x0, 0x9b, 0x4f, 0x4b, 0x0, 0xb5, 0x4f, 0x4b, 0x0, 0xcf, 0x4f, 0x4b, 0x0, 0xe9, 0x4f, 0x4b, 0x0, 0x3, 0x50, 0x4b, 0x0, 0x1d, 0x50, 0x4b, 0x0, 0x37, 0x50, 0x4b, 0x0, 0x51, 0x50, 0x4b, 0x0, 0x6b, 0x50, 0x4b, 0x0, 0x85, 0x50, 0x4b, 0x0, 0x9f, 0x50, 0x4b, 0x0, 0xb9, 0x50, 0x4b, 0x0, 0xd3, 0x50, 0x4b, 0x0, 0xed, 0x50, 0x4b, 0x0, 0x7, 0x51, 0x4b, 0x0, 0x21, 0x51, 0x4b, 0x0, 0x3b, 0x51, 0x4b, 0x0, 0x55, 0x51, 0x4b, 0x0, 0x6f, 0x51, 0x4b, 0x0, 0x89, 0x51, 0x4b, 0x0, 0xa3, 0x51, 0x4b, 0x0, 0xbd, 0x51, 0x4b, 0x0, 0xd7, 0x51, 0x4b, 0x0, 0x8c, 0x87, 0x4b, 0x0, 0x0, 0x1, 0x2, 0x3, 0x4, 0x21, 0x21, 0x21, 0x21, 0x21, 0x5, 0x6, 0x7, 0x8, 0x9, 0x21, 0x21, 0x21, 0x21, 0x21, 0xa, 0xb, 0xc, 0xd, 0xe, 0xf, 0x21, 0x21, 0x21, 0x21, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x21, 0x21, 0x21, 0x21, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x21, 0x21, 0x21, 0x21, 0x21, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x20, 0x1e, 0x52, 0x4b, 0x0, 0x38, 0x52, 0x4b, 0x0, 0x52, 0x52, 0x4b, 0x0, 0x6c, 0x52, 0x4b, 0x0];
const RO_4b970c_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x21, 0x21, 0x21, 0x21, 0x21, 0x5, 0x6, 0x7, 0x8, 0x9, 0x21, 0x21, 0x21, 0x21, 0x21, 0xa, 0xb, 0xc, 0xd, 0xe, 0xf, 0x21, 0x21, 0x21, 0x21, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x21, 0x21, 0x21, 0x21, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x21, 0x21, 0x21, 0x21, 0x21, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x20, 0x1e, 0x52, 0x4b, 0x0, 0x38, 0x52, 0x4b, 0x0, 0x52, 0x52, 0x4b, 0x0, 0x6c, 0x52, 0x4b, 0x0, 0x86, 0x52, 0x4b, 0x0, 0xa0, 0x52, 0x4b, 0x0, 0xba, 0x52, 0x4b, 0x0, 0xd4, 0x52, 0x4b, 0x0, 0xee, 0x52, 0x4b, 0x0, 0x8, 0x53, 0x4b, 0x0, 0x22, 0x53, 0x4b, 0x0, 0x3c, 0x53, 0x4b, 0x0, 0x56, 0x53, 0x4b, 0x0, 0x70, 0x53, 0x4b, 0x0, 0x8a, 0x53, 0x4b, 0x0, 0xa4, 0x53, 0x4b, 0x0, 0xbe, 0x53, 0x4b, 0x0, 0xd8, 0x53, 0x4b, 0x0, 0xf2, 0x53, 0x4b, 0x0, 0xc, 0x54, 0x4b, 0x0, 0x26, 0x54, 0x4b, 0x0, 0x40, 0x54, 0x4b, 0x0, 0x5a, 0x54, 0x4b, 0x0, 0x74, 0x54, 0x4b, 0x0, 0x8e, 0x54, 0x4b, 0x0, 0xa8, 0x54, 0x4b, 0x0, 0xc2, 0x54, 0x4b, 0x0, 0xdc, 0x54, 0x4b, 0x0, 0xf6, 0x54, 0x4b, 0x0, 0x10, 0x55, 0x4b, 0x0, 0x2a, 0x55, 0x4b, 0x0, 0x44, 0x55, 0x4b, 0x0, 0x5e, 0x55, 0x4b, 0x0, 0x78, 0x55, 0x4b, 0x0, 0x92, 0x55, 0x4b, 0x0, 0xac, 0x55, 0x4b, 0x0, 0xc6, 0x55, 0x4b, 0x0, 0xe0, 0x55, 0x4b, 0x0, 0xfa, 0x55, 0x4b, 0x0, 0x14, 0x56, 0x4b, 0x0, 0x2e, 0x56, 0x4b, 0x0, 0x48, 0x56, 0x4b, 0x0, 0x62, 0x56, 0x4b, 0x0, 0x7c, 0x56, 0x4b, 0x0, 0x96, 0x56, 0x4b, 0x0, 0xb0, 0x56, 0x4b, 0x0, 0xca, 0x56, 0x4b, 0x0, 0xe4, 0x56, 0x4b, 0x0, 0xfe, 0x56, 0x4b, 0x0, 0x18, 0x57, 0x4b, 0x0];
const RO_4b9890_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x52, 0x52, 0x52, 0x52, 0x52, 0x5, 0x6, 0x7, 0x8, 0x9, 0x52, 0x52, 0x52, 0x52, 0x52, 0xa, 0xb, 0xc, 0xd, 0xe, 0x52, 0x52, 0x52, 0x52, 0x52, 0xf, 0x10, 0x11, 0x12, 0x13, 0x52, 0x52, 0x52, 0x52, 0x52, 0x14, 0x15, 0x16, 0x17, 0x18, 0x52, 0x52, 0x52, 0x52, 0x52, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x52, 0x52, 0x52, 0x52, 0x52, 0x1e, 0x1f, 0x20, 0x21, 0x22, 0x52, 0x52, 0x52, 0x52, 0x52, 0x23, 0x24, 0x25, 0x26, 0x27, 0x52, 0x52, 0x52, 0x52, 0x52, 0x28, 0x52, 0x52, 0x29, 0x2a, 0x52, 0x52, 0x52, 0x52, 0x52, 0x2b, 0x52, 0x52, 0x2c, 0x2d, 0x52, 0x52, 0x52, 0x52, 0x52, 0x2e, 0x52, 0x52, 0x2f, 0x30, 0x52, 0x52, 0x52, 0x52, 0x52, 0x31, 0x52, 0x52, 0x32, 0x33, 0x52, 0x52, 0x52, 0x52, 0x52, 0x34, 0x52, 0x52, 0x35, 0x36, 0x52, 0x52, 0x52, 0x52, 0x52, 0x37, 0x52, 0x52, 0x38, 0x39, 0x52, 0x52, 0x52, 0x52, 0x52, 0x3a, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f, 0x52, 0x52, 0x52, 0x52, 0x52, 0x40, 0x52, 0x52, 0x41, 0x42, 0x52, 0x52, 0x52, 0x52, 0x52, 0x43, 0x52, 0x52, 0x44, 0x45, 0x52, 0x52, 0x52, 0x52, 0x52, 0x46, 0x52, 0x52, 0x47, 0x48, 0x52, 0x52, 0x52, 0x52, 0x52, 0x49, 0x52, 0x52, 0x4a, 0x4b, 0x52, 0x52, 0x52, 0x52, 0x52, 0x4c, 0x52, 0x52, 0x4d, 0x4e, 0x52, 0x52, 0x52, 0x52, 0x52, 0x4f, 0x52, 0x52, 0x50, 0x51, 0x90, 0x13, 0x5a, 0x4b, 0x0, 0x2d, 0x5a, 0x4b, 0x0, 0x47, 0x5a, 0x4b, 0x0, 0x61, 0x5a, 0x4b, 0x0, 0x7b, 0x5a, 0x4b, 0x0, 0x95, 0x5a, 0x4b, 0x0, 0xaf, 0x5a, 0x4b, 0x0, 0xc9, 0x5a, 0x4b, 0x0, 0xe3, 0x5a, 0x4b, 0x0, 0xfd, 0x5a, 0x4b, 0x0];
const RO_4b9c48_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x5, 0x1b, 0x1b, 0x1b, 0x1b, 0x6, 0x7, 0x8, 0x9, 0xa, 0x1b, 0x1b, 0x1b, 0x1b, 0x1b, 0xb, 0xc, 0xd, 0xe, 0xf, 0x10, 0x1b, 0x1b, 0x1b, 0x1b, 0x11, 0x12, 0x13, 0x14, 0x15, 0x1b, 0x1b, 0x1b, 0x1b, 0x1b, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x8d, 0x49, 0x0, 0xfe, 0x6b, 0x4b, 0x0, 0x1d, 0x6c, 0x4b, 0x0, 0x37, 0x6c, 0x4b, 0x0, 0x51, 0x6c, 0x4b, 0x0, 0x6b, 0x6c, 0x4b, 0x0, 0x85, 0x6c, 0x4b, 0x0, 0xa4, 0x6c, 0x4b, 0x0, 0xbe, 0x6c, 0x4b, 0x0, 0xd8, 0x6c, 0x4b, 0x0, 0xf2, 0x6c, 0x4b, 0x0, 0xc, 0x6d, 0x4b, 0x0, 0x2b, 0x6d, 0x4b, 0x0, 0x45, 0x6d, 0x4b, 0x0, 0x5f, 0x6d, 0x4b, 0x0, 0x79, 0x6d, 0x4b, 0x0, 0x93, 0x6d, 0x4b, 0x0, 0xb2, 0x6d, 0x4b, 0x0, 0xcc, 0x6d, 0x4b, 0x0, 0xe6, 0x6d, 0x4b, 0x0, 0x0, 0x6e, 0x4b, 0x0, 0x1a, 0x6e, 0x4b, 0x0, 0x39, 0x6e, 0x4b, 0x0, 0x53, 0x6e, 0x4b, 0x0, 0x6d, 0x6e, 0x4b, 0x0, 0x87, 0x6e, 0x4b, 0x0, 0x8c, 0x87, 0x4b, 0x0, 0x0, 0x1, 0x2, 0x3, 0x4, 0x19, 0x19, 0x19, 0x19, 0x19, 0x5, 0x6, 0x7, 0x8, 0x9, 0x19, 0x19, 0x19, 0x19, 0x19, 0xa, 0xb, 0xc, 0xd, 0xe, 0x19, 0x19, 0x19, 0x19, 0x19, 0xf, 0x10, 0x11, 0x12, 0x13, 0x19, 0x19, 0x19, 0x19, 0x19, 0x14, 0x15, 0x16, 0x17, 0x18, 0x8d, 0x49, 0x0, 0xc9, 0x6e, 0x4b, 0x0, 0xe8, 0x6e, 0x4b, 0x0, 0x2, 0x6f, 0x4b, 0x0, 0x1c, 0x6f, 0x4b, 0x0, 0x36, 0x6f, 0x4b, 0x0, 0x50, 0x6f, 0x4b, 0x0, 0x6f, 0x6f, 0x4b, 0x0, 0x89, 0x6f, 0x4b, 0x0, 0xa3, 0x6f, 0x4b, 0x0, 0xbd, 0x6f, 0x4b, 0x0, 0xd7, 0x6f, 0x4b, 0x0, 0xf1, 0x6f, 0x4b, 0x0, 0xb, 0x70, 0x4b, 0x0, 0x25, 0x70, 0x4b, 0x0];
const RO_4b9ce0_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x19, 0x19, 0x19, 0x19, 0x19, 0x5, 0x6, 0x7, 0x8, 0x9, 0x19, 0x19, 0x19, 0x19, 0x19, 0xa, 0xb, 0xc, 0xd, 0xe, 0x19, 0x19, 0x19, 0x19, 0x19, 0xf, 0x10, 0x11, 0x12, 0x13, 0x19, 0x19, 0x19, 0x19, 0x19, 0x14, 0x15, 0x16, 0x17, 0x18, 0x8d, 0x49, 0x0, 0xc9, 0x6e, 0x4b, 0x0, 0xe8, 0x6e, 0x4b, 0x0, 0x2, 0x6f, 0x4b, 0x0, 0x1c, 0x6f, 0x4b, 0x0, 0x36, 0x6f, 0x4b, 0x0, 0x50, 0x6f, 0x4b, 0x0, 0x6f, 0x6f, 0x4b, 0x0, 0x89, 0x6f, 0x4b, 0x0, 0xa3, 0x6f, 0x4b, 0x0, 0xbd, 0x6f, 0x4b, 0x0, 0xd7, 0x6f, 0x4b, 0x0, 0xf1, 0x6f, 0x4b, 0x0, 0xb, 0x70, 0x4b, 0x0, 0x25, 0x70, 0x4b, 0x0, 0x3f, 0x70, 0x4b, 0x0, 0x59, 0x70, 0x4b, 0x0, 0x73, 0x70, 0x4b, 0x0, 0x8d, 0x70, 0x4b, 0x0, 0xa7, 0x70, 0x4b, 0x0, 0xc1, 0x70, 0x4b, 0x0, 0xdb, 0x70, 0x4b, 0x0, 0xf5, 0x70, 0x4b, 0x0, 0xf, 0x71, 0x4b, 0x0, 0x29, 0x71, 0x4b, 0x0, 0x43, 0x71, 0x4b, 0x0, 0x5d, 0x71, 0x4b, 0x0, 0x77, 0x71, 0x4b, 0x0, 0x91, 0x71, 0x4b, 0x0, 0xab, 0x71, 0x4b, 0x0, 0xc5, 0x71, 0x4b, 0x0, 0xdf, 0x71, 0x4b, 0x0, 0xf9, 0x71, 0x4b, 0x0, 0x13, 0x72, 0x4b, 0x0, 0x8c, 0x87, 0x4b, 0x0, 0x0, 0x1, 0x2, 0x3, 0x4, 0x21, 0x21, 0x21, 0x21, 0x21, 0x5, 0x6, 0x7, 0x8, 0x9, 0x21, 0x21, 0x21, 0x21, 0x21, 0xa, 0xb, 0xc, 0xd, 0xe, 0xf, 0x21, 0x21, 0x21, 0x21, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x21, 0x21, 0x21, 0x21, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x21, 0x21, 0x21, 0x21, 0x21, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x20, 0x5a, 0x72, 0x4b, 0x0, 0x74, 0x72, 0x4b, 0x0, 0x8e, 0x72, 0x4b, 0x0, 0xa8, 0x72, 0x4b, 0x0];
const RO_4b9d98_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x21, 0x21, 0x21, 0x21, 0x21, 0x5, 0x6, 0x7, 0x8, 0x9, 0x21, 0x21, 0x21, 0x21, 0x21, 0xa, 0xb, 0xc, 0xd, 0xe, 0xf, 0x21, 0x21, 0x21, 0x21, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x21, 0x21, 0x21, 0x21, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x21, 0x21, 0x21, 0x21, 0x21, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x20, 0x5a, 0x72, 0x4b, 0x0, 0x74, 0x72, 0x4b, 0x0, 0x8e, 0x72, 0x4b, 0x0, 0xa8, 0x72, 0x4b, 0x0, 0xc2, 0x72, 0x4b, 0x0, 0xdc, 0x72, 0x4b, 0x0, 0xf6, 0x72, 0x4b, 0x0, 0x10, 0x73, 0x4b, 0x0, 0x2a, 0x73, 0x4b, 0x0, 0x44, 0x73, 0x4b, 0x0, 0x5e, 0x73, 0x4b, 0x0, 0x78, 0x73, 0x4b, 0x0, 0x92, 0x73, 0x4b, 0x0, 0xac, 0x73, 0x4b, 0x0, 0xc6, 0x73, 0x4b, 0x0, 0xe0, 0x73, 0x4b, 0x0, 0xfa, 0x73, 0x4b, 0x0, 0x14, 0x74, 0x4b, 0x0, 0x2e, 0x74, 0x4b, 0x0, 0x48, 0x74, 0x4b, 0x0, 0x62, 0x74, 0x4b, 0x0, 0x81, 0x74, 0x4b, 0x0, 0x9b, 0x74, 0x4b, 0x0, 0xb5, 0x74, 0x4b, 0x0, 0xcf, 0x74, 0x4b, 0x0, 0xe9, 0x74, 0x4b, 0x0, 0x8, 0x75, 0x4b, 0x0, 0x22, 0x75, 0x4b, 0x0, 0x3c, 0x75, 0x4b, 0x0, 0x56, 0x75, 0x4b, 0x0, 0x70, 0x75, 0x4b, 0x0, 0x8f, 0x75, 0x4b, 0x0, 0xa9, 0x75, 0x4b, 0x0, 0xc3, 0x75, 0x4b, 0x0, 0xdd, 0x75, 0x4b, 0x0, 0xf7, 0x75, 0x4b, 0x0, 0x16, 0x76, 0x4b, 0x0, 0x30, 0x76, 0x4b, 0x0, 0x4a, 0x76, 0x4b, 0x0, 0x64, 0x76, 0x4b, 0x0, 0x2e, 0x56, 0x4b, 0x0, 0x48, 0x56, 0x4b, 0x0, 0x62, 0x56, 0x4b, 0x0, 0x7c, 0x56, 0x4b, 0x0, 0x7e, 0x76, 0x4b, 0x0, 0x98, 0x76, 0x4b, 0x0, 0xca, 0x56, 0x4b, 0x0, 0xb2, 0x76, 0x4b, 0x0, 0xcc, 0x76, 0x4b, 0x0, 0x18, 0x57, 0x4b, 0x0];
const RO_4b9f1c_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x52, 0x52, 0x52, 0x52, 0x52, 0x5, 0x6, 0x7, 0x8, 0x9, 0x52, 0x52, 0x52, 0x52, 0x52, 0xa, 0xb, 0xc, 0xd, 0xe, 0x52, 0x52, 0x52, 0x52, 0x52, 0xf, 0x10, 0x11, 0x12, 0x13, 0x52, 0x52, 0x52, 0x52, 0x52, 0x14, 0x15, 0x16, 0x17, 0x18, 0x52, 0x52, 0x52, 0x52, 0x52, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x52, 0x52, 0x52, 0x52, 0x52, 0x1e, 0x1f, 0x20, 0x21, 0x22, 0x52, 0x52, 0x52, 0x52, 0x52, 0x23, 0x24, 0x25, 0x26, 0x27, 0x52, 0x52, 0x52, 0x52, 0x52, 0x28, 0x52, 0x52, 0x29, 0x2a, 0x52, 0x52, 0x52, 0x52, 0x52, 0x2b, 0x52, 0x52, 0x2c, 0x2d, 0x52, 0x52, 0x52, 0x52, 0x52, 0x2e, 0x52, 0x52, 0x2f, 0x30, 0x52, 0x52, 0x52, 0x52, 0x52, 0x31, 0x52, 0x52, 0x32, 0x33, 0x52, 0x52, 0x52, 0x52, 0x52, 0x34, 0x52, 0x52, 0x35, 0x36, 0x52, 0x52, 0x52, 0x52, 0x52, 0x37, 0x52, 0x52, 0x38, 0x39, 0x52, 0x52, 0x52, 0x52, 0x52, 0x3a, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f, 0x52, 0x52, 0x52, 0x52, 0x52, 0x40, 0x52, 0x52, 0x41, 0x42, 0x52, 0x52, 0x52, 0x52, 0x52, 0x43, 0x52, 0x52, 0x44, 0x45, 0x52, 0x52, 0x52, 0x52, 0x52, 0x46, 0x52, 0x52, 0x47, 0x48, 0x52, 0x52, 0x52, 0x52, 0x52, 0x49, 0x52, 0x52, 0x4a, 0x4b, 0x52, 0x52, 0x52, 0x52, 0x52, 0x4c, 0x52, 0x52, 0x4d, 0x4e, 0x52, 0x52, 0x52, 0x52, 0x52, 0x4f, 0x52, 0x52, 0x50, 0x51, 0x90, 0x13, 0x5a, 0x4b, 0x0, 0x2d, 0x5a, 0x4b, 0x0, 0x47, 0x5a, 0x4b, 0x0, 0x61, 0x5a, 0x4b, 0x0, 0x7b, 0x5a, 0x4b, 0x0, 0x95, 0x5a, 0x4b, 0x0, 0xaf, 0x5a, 0x4b, 0x0, 0xc9, 0x5a, 0x4b, 0x0, 0xe3, 0x5a, 0x4b, 0x0, 0xfd, 0x5a, 0x4b, 0x0];
const RO_4ba2d0_1u = [0x0, 0x1, 0x1, 0x2, 0x3, 0x4, 0x1a, 0x1a, 0x1a, 0x1a, 0x5, 0x6, 0x7, 0x8, 0x9, 0x1a, 0x1a, 0x1a, 0x1a, 0x1a, 0xa, 0xb, 0xc, 0xd, 0xe, 0xf, 0x1a, 0x1a, 0x1a, 0x1a, 0x10, 0x11, 0x12, 0x13, 0x14, 0x1a, 0x1a, 0x1a, 0x1a, 0x1a, 0x15, 0x16, 0x17, 0x18, 0x19, 0x8d, 0x49, 0x0, 0xa9, 0x7d, 0x4b, 0x0, 0xc3, 0x7d, 0x4b, 0x0, 0xdd, 0x7d, 0x4b, 0x0, 0xf7, 0x7d, 0x4b, 0x0, 0x11, 0x7e, 0x4b, 0x0, 0x2b, 0x7e, 0x4b, 0x0, 0x45, 0x7e, 0x4b, 0x0, 0x5f, 0x7e, 0x4b, 0x0, 0x79, 0x7e, 0x4b, 0x0, 0x93, 0x7e, 0x4b, 0x0, 0xad, 0x7e, 0x4b, 0x0, 0xc7, 0x7e, 0x4b, 0x0, 0xe1, 0x7e, 0x4b, 0x0, 0xfb, 0x7e, 0x4b, 0x0, 0x15, 0x7f, 0x4b, 0x0, 0x2f, 0x7f, 0x4b, 0x0, 0x49, 0x7f, 0x4b, 0x0, 0x63, 0x7f, 0x4b, 0x0, 0x7d, 0x7f, 0x4b, 0x0, 0x97, 0x7f, 0x4b, 0x0, 0xb1, 0x7f, 0x4b, 0x0, 0xcb, 0x7f, 0x4b, 0x0, 0xe5, 0x7f, 0x4b, 0x0, 0xff, 0x7f, 0x4b, 0x0, 0x19, 0x80, 0x4b, 0x0, 0x8c, 0x87, 0x4b, 0x0, 0x0, 0x1, 0x2, 0x3, 0x4, 0x19, 0x19, 0x19, 0x19, 0x19, 0x5, 0x6, 0x7, 0x8, 0x9, 0x19, 0x19, 0x19, 0x19, 0x19, 0xa, 0xb, 0xc, 0xd, 0xe, 0x19, 0x19, 0x19, 0x19, 0x19, 0xf, 0x10, 0x11, 0x12, 0x13, 0x19, 0x19, 0x19, 0x19, 0x19, 0x14, 0x15, 0x16, 0x17, 0x18, 0x8d, 0x49, 0x0, 0x5b, 0x80, 0x4b, 0x0, 0x75, 0x80, 0x4b, 0x0, 0x8f, 0x80, 0x4b, 0x0, 0xa9, 0x80, 0x4b, 0x0, 0xc3, 0x80, 0x4b, 0x0, 0xdd, 0x80, 0x4b, 0x0, 0xf7, 0x80, 0x4b, 0x0, 0x11, 0x81, 0x4b, 0x0, 0x2b, 0x81, 0x4b, 0x0, 0x45, 0x81, 0x4b, 0x0, 0x5f, 0x81, 0x4b, 0x0, 0x79, 0x81, 0x4b, 0x0, 0x93, 0x81, 0x4b, 0x0, 0xad, 0x81, 0x4b, 0x0];
const RO_4ba368_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x19, 0x19, 0x19, 0x19, 0x19, 0x5, 0x6, 0x7, 0x8, 0x9, 0x19, 0x19, 0x19, 0x19, 0x19, 0xa, 0xb, 0xc, 0xd, 0xe, 0x19, 0x19, 0x19, 0x19, 0x19, 0xf, 0x10, 0x11, 0x12, 0x13, 0x19, 0x19, 0x19, 0x19, 0x19, 0x14, 0x15, 0x16, 0x17, 0x18, 0x8d, 0x49, 0x0, 0x5b, 0x80, 0x4b, 0x0, 0x75, 0x80, 0x4b, 0x0, 0x8f, 0x80, 0x4b, 0x0, 0xa9, 0x80, 0x4b, 0x0, 0xc3, 0x80, 0x4b, 0x0, 0xdd, 0x80, 0x4b, 0x0, 0xf7, 0x80, 0x4b, 0x0, 0x11, 0x81, 0x4b, 0x0, 0x2b, 0x81, 0x4b, 0x0, 0x45, 0x81, 0x4b, 0x0, 0x5f, 0x81, 0x4b, 0x0, 0x79, 0x81, 0x4b, 0x0, 0x93, 0x81, 0x4b, 0x0, 0xad, 0x81, 0x4b, 0x0, 0xc7, 0x81, 0x4b, 0x0, 0xe1, 0x81, 0x4b, 0x0, 0xfb, 0x81, 0x4b, 0x0, 0x15, 0x82, 0x4b, 0x0, 0x2f, 0x82, 0x4b, 0x0, 0x49, 0x82, 0x4b, 0x0, 0x63, 0x82, 0x4b, 0x0, 0x7d, 0x82, 0x4b, 0x0, 0x97, 0x82, 0x4b, 0x0, 0xb1, 0x82, 0x4b, 0x0, 0xcb, 0x82, 0x4b, 0x0, 0xe5, 0x82, 0x4b, 0x0, 0xff, 0x82, 0x4b, 0x0, 0x19, 0x83, 0x4b, 0x0, 0x33, 0x83, 0x4b, 0x0, 0x4d, 0x83, 0x4b, 0x0, 0x67, 0x83, 0x4b, 0x0, 0x81, 0x83, 0x4b, 0x0, 0x9b, 0x83, 0x4b, 0x0, 0x8c, 0x87, 0x4b, 0x0, 0x0, 0x1, 0x2, 0x3, 0x4, 0x21, 0x21, 0x21, 0x21, 0x21, 0x5, 0x6, 0x7, 0x8, 0x9, 0x21, 0x21, 0x21, 0x21, 0x21, 0xa, 0xb, 0xc, 0xd, 0xe, 0xf, 0x21, 0x21, 0x21, 0x21, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x21, 0x21, 0x21, 0x21, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x21, 0x21, 0x21, 0x21, 0x21, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x20, 0xe2, 0x83, 0x4b, 0x0, 0xfc, 0x83, 0x4b, 0x0, 0x3, 0x84, 0x4b, 0x0, 0xa, 0x84, 0x4b, 0x0];
const RO_4ba420_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x21, 0x21, 0x21, 0x21, 0x21, 0x5, 0x6, 0x7, 0x8, 0x9, 0x21, 0x21, 0x21, 0x21, 0x21, 0xa, 0xb, 0xc, 0xd, 0xe, 0xf, 0x21, 0x21, 0x21, 0x21, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x21, 0x21, 0x21, 0x21, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x21, 0x21, 0x21, 0x21, 0x21, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x20, 0xe2, 0x83, 0x4b, 0x0, 0xfc, 0x83, 0x4b, 0x0, 0x3, 0x84, 0x4b, 0x0, 0xa, 0x84, 0x4b, 0x0, 0x11, 0x84, 0x4b, 0x0, 0x18, 0x84, 0x4b, 0x0, 0x1f, 0x84, 0x4b, 0x0, 0x26, 0x84, 0x4b, 0x0, 0x2d, 0x84, 0x4b, 0x0, 0x34, 0x84, 0x4b, 0x0, 0x3b, 0x84, 0x4b, 0x0, 0x42, 0x84, 0x4b, 0x0, 0x49, 0x84, 0x4b, 0x0, 0x50, 0x84, 0x4b, 0x0, 0x57, 0x84, 0x4b, 0x0, 0x5e, 0x84, 0x4b, 0x0, 0x65, 0x84, 0x4b, 0x0, 0x6f, 0x84, 0x4b, 0x0, 0x79, 0x84, 0x4b, 0x0, 0x83, 0x84, 0x4b, 0x0, 0x8d, 0x84, 0x4b, 0x0, 0x97, 0x84, 0x4b, 0x0, 0xa1, 0x84, 0x4b, 0x0, 0xab, 0x84, 0x4b, 0x0, 0xb5, 0x84, 0x4b, 0x0, 0xbf, 0x84, 0x4b, 0x0, 0xc9, 0x84, 0x4b, 0x0, 0xd3, 0x84, 0x4b, 0x0, 0xdd, 0x84, 0x4b, 0x0, 0xe7, 0x84, 0x4b, 0x0, 0xf1, 0x84, 0x4b, 0x0, 0xfb, 0x84, 0x4b, 0x0, 0x5, 0x85, 0x4b, 0x0, 0xf, 0x85, 0x4b, 0x0, 0x19, 0x85, 0x4b, 0x0, 0x23, 0x85, 0x4b, 0x0, 0x2d, 0x85, 0x4b, 0x0, 0x37, 0x85, 0x4b, 0x0, 0x41, 0x85, 0x4b, 0x0, 0x4b, 0x85, 0x4b, 0x0, 0x55, 0x85, 0x4b, 0x0, 0x5f, 0x85, 0x4b, 0x0, 0x69, 0x85, 0x4b, 0x0, 0x73, 0x85, 0x4b, 0x0, 0x7d, 0x85, 0x4b, 0x0, 0x87, 0x85, 0x4b, 0x0, 0x91, 0x85, 0x4b, 0x0, 0x9b, 0x85, 0x4b, 0x0, 0xa5, 0x85, 0x4b, 0x0, 0xaf, 0x85, 0x4b, 0x0];
const RO_4ba5a4_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x52, 0x52, 0x52, 0x52, 0x52, 0x5, 0x6, 0x7, 0x8, 0x9, 0x52, 0x52, 0x52, 0x52, 0x52, 0xa, 0xb, 0xc, 0xd, 0xe, 0x52, 0x52, 0x52, 0x52, 0x52, 0xf, 0x10, 0x11, 0x12, 0x13, 0x52, 0x52, 0x52, 0x52, 0x52, 0x14, 0x15, 0x16, 0x17, 0x18, 0x52, 0x52, 0x52, 0x52, 0x52, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x52, 0x52, 0x52, 0x52, 0x52, 0x1e, 0x1f, 0x20, 0x21, 0x22, 0x52, 0x52, 0x52, 0x52, 0x52, 0x23, 0x24, 0x25, 0x26, 0x27, 0x52, 0x52, 0x52, 0x52, 0x52, 0x28, 0x52, 0x52, 0x29, 0x2a, 0x52, 0x52, 0x52, 0x52, 0x52, 0x2b, 0x52, 0x52, 0x2c, 0x2d, 0x52, 0x52, 0x52, 0x52, 0x52, 0x2e, 0x52, 0x52, 0x2f, 0x30, 0x52, 0x52, 0x52, 0x52, 0x52, 0x31, 0x52, 0x52, 0x32, 0x33, 0x52, 0x52, 0x52, 0x52, 0x52, 0x34, 0x52, 0x52, 0x35, 0x36, 0x52, 0x52, 0x52, 0x52, 0x52, 0x37, 0x52, 0x52, 0x38, 0x39, 0x52, 0x52, 0x52, 0x52, 0x52, 0x3a, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x52, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f, 0x52, 0x52, 0x52, 0x52, 0x52, 0x40, 0x52, 0x52, 0x41, 0x42, 0x52, 0x52, 0x52, 0x52, 0x52, 0x43, 0x52, 0x52, 0x44, 0x45, 0x52, 0x52, 0x52, 0x52, 0x52, 0x46, 0x52, 0x52, 0x47, 0x48, 0x52, 0x52, 0x52, 0x52, 0x52, 0x49, 0x52, 0x52, 0x4a, 0x4b, 0x52, 0x52, 0x52, 0x52, 0x52, 0x4c, 0x52, 0x52, 0x4d, 0x4e, 0x52, 0x52, 0x52, 0x52, 0x52, 0x4f, 0x52, 0x52, 0x50, 0x51, 0x90, 0xce, 0x87, 0x4b, 0x0, 0xd8, 0x87, 0x4b, 0x0, 0xe2, 0x87, 0x4b, 0x0, 0xec, 0x87, 0x4b, 0x0, 0xf6, 0x87, 0x4b, 0x0, 0x0, 0x88, 0x4b, 0x0, 0xa, 0x88, 0x4b, 0x0, 0x14, 0x88, 0x4b, 0x0, 0x1e, 0x88, 0x4b, 0x0, 0x28, 0x88, 0x4b, 0x0];

export function f_4b4850(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4b4850;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4b4850:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4b4850: sub esp, 0x200
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4b4856: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4b4859: xor eax, eax
        R.push((R.ebx >>> 0)); // 4b485b: push ebx
        R.push((R.esi >>> 0)); // 4b485c: push esi
        R.push((R.edi >>> 0)); // 4b485d: push edi
        R.edi = (0xad9c64) | 0; // 4b485e: mov edi, 0xad9c64
        R.str('repne scasb'); // 4b4863: repne scasb al, byte ptr es:[edi]
        R.ebx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 4b4865: mov ebx, dword ptr [esp + 0x210]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4b486c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4b486e: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4b4870: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4b4872: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 4b4874: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4b4876: shr ecx, 2
        R.str('rep movsd'); // 4b4879: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4b487b: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4b487d: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4b4884: and ecx, 3
        R.sub((R.eax >>> 0), 0x1e, 32); // 4b4887: cmp eax, 0x1e
        R.str('rep movsb'); // 4b488a: rep movsb byte ptr es:[edi], byte ptr [esi]
        if (!R.cL) { pc = 0x4b48c3; continue; } // 4b488c: jge 0x4b48c3
        pc = 0x4b488e; continue;
      case 0x4b488e:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4b488e: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 4b4892: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 4b4899: push ecx
        R.push((R.edx >>> 0)); // 4b489a: push edx
        R.push(0x0); // 4b489b: push 0
        R.push(0x0); // 4b489d: push 0
        R.push(0x99ec20); // 4b489f: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4b48a4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4b48a9: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4b48ac: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4b48b0: lea ecx, [esp + 0x10c]
        R.push(0x110f); // 4b48b7: push 0x110f
        R.push((R.eax >>> 0)); // 4b48bc: push eax
        R.push((R.ecx >>> 0)); // 4b48bd: push ecx
        pc = 0x4b950c; continue; // 4b48be: jmp 0x4b950c
      case 0x4b48c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b48c3: mov al, byte ptr [esp + 0x21c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4b48ca: test al, al
        if (!R.zf) { pc = 0x4b6937; continue; } // 4b48cc: jne 0x4b6937
        pc = 0x4b48d2; continue;
      case 0x4b48d2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x218) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4b48d2: mov ax, word ptr [esp + 0x218]
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 4b48da: cmp ax, 0x32
        if (!R.cL) { pc = 0x4b4bbd; continue; } // 4b48de: jge 0x4b4bbd
        pc = 0x4b48e4; continue;
      case 0x4b48e4:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b48e4: movsx eax, ax
        R.sub((R.eax >>> 0), 0x2c, 32); // 4b48e7: cmp eax, 0x2c
        if (!R.cBE) { pc = 0x4b7d62; continue; } // 4b48ea: ja 0x4b7d62
        pc = 0x4b48f0; continue;
      case 0x4b48f0:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b48f0: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_4b95bc_1u, 0x4b95bc, 1, ((R.eax + 0x4b95bc) | 0))) & 0xff) << 0)) | 0; // 4b48f2: mov dl, byte ptr [eax + 0x4b95bc]
        pc = [0x4b48ff, 0x4b4919, 0x4b4933, 0x4b494d, 0x4b4967, 0x4b4981, 0x4b499b, 0x4b49b5, 0x4b49cf, 0x4b49e9, 0x4b4a03, 0x4b4a1d, 0x4b4a37, 0x4b4a51, 0x4b4a6b, 0x4b4a85, 0x4b4a9f, 0x4b4ab9, 0x4b4ad3, 0x4b4aed, 0x4b4b07, 0x4b4b21, 0x4b4b3b, 0x4b4b55, 0x4b4b6f, 0x4b4b89, 0x4b4ba3, 0x4b7d62][R.edx >>> 0]; continue; // 4b48f8: jmp dword ptr [edx*4 + 0x4b954c]
      case 0x4b48ff:
        R.push(0xad9c64); // 4b48ff: push 0xad9c64
        R.push((R.ebx >>> 0)); // 4b4904: push ebx
        R.call(0x944c9f, { n: 2, thisEcx: false, calleeClean: false }); // 4b4905: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b490a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b490d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b490f: pop edi
        R.esi = (R.pop()) | 0; // 4b4910: pop esi
        R.ebx = (R.pop()) | 0; // 4b4911: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4912: add esp, 0x200
        return R.ret(0); // 4b4918: ret 
      case 0x4b4919:
        R.push(0x9a7c3c); // 4b4919: push 0x9a7c3c
        R.push((R.ebx >>> 0)); // 4b491e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b491f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4924: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4927: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4929: pop edi
        R.esi = (R.pop()) | 0; // 4b492a: pop esi
        R.ebx = (R.pop()) | 0; // 4b492b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b492c: add esp, 0x200
        return R.ret(0); // 4b4932: ret 
      case 0x4b4933:
        R.push(0x9a7c30); // 4b4933: push 0x9a7c30
        R.push((R.ebx >>> 0)); // 4b4938: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4939: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b493e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4941: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4943: pop edi
        R.esi = (R.pop()) | 0; // 4b4944: pop esi
        R.ebx = (R.pop()) | 0; // 4b4945: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4946: add esp, 0x200
        return R.ret(0); // 4b494c: ret 
      case 0x4b494d:
        R.push(0x9a7c24); // 4b494d: push 0x9a7c24
        R.push((R.ebx >>> 0)); // 4b4952: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4953: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4958: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b495b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b495d: pop edi
        R.esi = (R.pop()) | 0; // 4b495e: pop esi
        R.ebx = (R.pop()) | 0; // 4b495f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4960: add esp, 0x200
        return R.ret(0); // 4b4966: ret 
      case 0x4b4967:
        R.push(0x9a7c18); // 4b4967: push 0x9a7c18
        R.push((R.ebx >>> 0)); // 4b496c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b496d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4972: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4975: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4977: pop edi
        R.esi = (R.pop()) | 0; // 4b4978: pop esi
        R.ebx = (R.pop()) | 0; // 4b4979: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b497a: add esp, 0x200
        return R.ret(0); // 4b4980: ret 
      case 0x4b4981:
        R.push(0x9a7c10); // 4b4981: push 0x9a7c10
        R.push((R.ebx >>> 0)); // 4b4986: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4987: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b498c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b498f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4991: pop edi
        R.esi = (R.pop()) | 0; // 4b4992: pop esi
        R.ebx = (R.pop()) | 0; // 4b4993: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4994: add esp, 0x200
        return R.ret(0); // 4b499a: ret 
      case 0x4b499b:
        R.push(0x9a7c04); // 4b499b: push 0x9a7c04
        R.push((R.ebx >>> 0)); // 4b49a0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b49a1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b49a6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b49a9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b49ab: pop edi
        R.esi = (R.pop()) | 0; // 4b49ac: pop esi
        R.ebx = (R.pop()) | 0; // 4b49ad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b49ae: add esp, 0x200
        return R.ret(0); // 4b49b4: ret 
      case 0x4b49b5:
        R.push(0x9a7bf0); // 4b49b5: push 0x9a7bf0
        R.push((R.ebx >>> 0)); // 4b49ba: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b49bb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b49c0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b49c3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b49c5: pop edi
        R.esi = (R.pop()) | 0; // 4b49c6: pop esi
        R.ebx = (R.pop()) | 0; // 4b49c7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b49c8: add esp, 0x200
        return R.ret(0); // 4b49ce: ret 
      case 0x4b49cf:
        R.push(0x9a7bd4); // 4b49cf: push 0x9a7bd4
        R.push((R.ebx >>> 0)); // 4b49d4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b49d5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b49da: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b49dd: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b49df: pop edi
        R.esi = (R.pop()) | 0; // 4b49e0: pop esi
        R.ebx = (R.pop()) | 0; // 4b49e1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b49e2: add esp, 0x200
        return R.ret(0); // 4b49e8: ret 
      case 0x4b49e9:
        R.push(0x9a7bbc); // 4b49e9: push 0x9a7bbc
        R.push((R.ebx >>> 0)); // 4b49ee: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b49ef: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b49f4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b49f7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b49f9: pop edi
        R.esi = (R.pop()) | 0; // 4b49fa: pop esi
        R.ebx = (R.pop()) | 0; // 4b49fb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b49fc: add esp, 0x200
        return R.ret(0); // 4b4a02: ret 
      case 0x4b4a03:
        R.push(0x9a7ba4); // 4b4a03: push 0x9a7ba4
        R.push((R.ebx >>> 0)); // 4b4a08: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4a09: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4a0e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4a11: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4a13: pop edi
        R.esi = (R.pop()) | 0; // 4b4a14: pop esi
        R.ebx = (R.pop()) | 0; // 4b4a15: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4a16: add esp, 0x200
        return R.ret(0); // 4b4a1c: ret 
      case 0x4b4a1d:
        R.push(0x9a7b94); // 4b4a1d: push 0x9a7b94
        R.push((R.ebx >>> 0)); // 4b4a22: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4a23: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4a28: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4a2b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4a2d: pop edi
        R.esi = (R.pop()) | 0; // 4b4a2e: pop esi
        R.ebx = (R.pop()) | 0; // 4b4a2f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4a30: add esp, 0x200
        return R.ret(0); // 4b4a36: ret 
      case 0x4b4a37:
        R.push(0x9a7b80); // 4b4a37: push 0x9a7b80
        R.push((R.ebx >>> 0)); // 4b4a3c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4a3d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4a42: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4a45: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4a47: pop edi
        R.esi = (R.pop()) | 0; // 4b4a48: pop esi
        R.ebx = (R.pop()) | 0; // 4b4a49: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4a4a: add esp, 0x200
        return R.ret(0); // 4b4a50: ret 
      case 0x4b4a51:
        R.push(0x9a7b64); // 4b4a51: push 0x9a7b64
        R.push((R.ebx >>> 0)); // 4b4a56: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4a57: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4a5c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4a5f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4a61: pop edi
        R.esi = (R.pop()) | 0; // 4b4a62: pop esi
        R.ebx = (R.pop()) | 0; // 4b4a63: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4a64: add esp, 0x200
        return R.ret(0); // 4b4a6a: ret 
      case 0x4b4a6b:
        R.push(0x9a7b4c); // 4b4a6b: push 0x9a7b4c
        R.push((R.ebx >>> 0)); // 4b4a70: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4a71: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4a76: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4a79: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4a7b: pop edi
        R.esi = (R.pop()) | 0; // 4b4a7c: pop esi
        R.ebx = (R.pop()) | 0; // 4b4a7d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4a7e: add esp, 0x200
        return R.ret(0); // 4b4a84: ret 
      case 0x4b4a85:
        R.push(0x9a7b34); // 4b4a85: push 0x9a7b34
        R.push((R.ebx >>> 0)); // 4b4a8a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4a8b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4a90: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4a93: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4a95: pop edi
        R.esi = (R.pop()) | 0; // 4b4a96: pop esi
        R.ebx = (R.pop()) | 0; // 4b4a97: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4a98: add esp, 0x200
        return R.ret(0); // 4b4a9e: ret 
      case 0x4b4a9f:
        R.push(0x9a7b1c); // 4b4a9f: push 0x9a7b1c
        R.push((R.ebx >>> 0)); // 4b4aa4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4aa5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4aaa: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4aad: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4aaf: pop edi
        R.esi = (R.pop()) | 0; // 4b4ab0: pop esi
        R.ebx = (R.pop()) | 0; // 4b4ab1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4ab2: add esp, 0x200
        return R.ret(0); // 4b4ab8: ret 
      case 0x4b4ab9:
        R.push(0x9a7b10); // 4b4ab9: push 0x9a7b10
        R.push((R.ebx >>> 0)); // 4b4abe: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4abf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4ac4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4ac7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4ac9: pop edi
        R.esi = (R.pop()) | 0; // 4b4aca: pop esi
        R.ebx = (R.pop()) | 0; // 4b4acb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4acc: add esp, 0x200
        return R.ret(0); // 4b4ad2: ret 
      case 0x4b4ad3:
        R.push(0x9a7afc); // 4b4ad3: push 0x9a7afc
        R.push((R.ebx >>> 0)); // 4b4ad8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4ad9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4ade: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4ae1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4ae3: pop edi
        R.esi = (R.pop()) | 0; // 4b4ae4: pop esi
        R.ebx = (R.pop()) | 0; // 4b4ae5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4ae6: add esp, 0x200
        return R.ret(0); // 4b4aec: ret 
      case 0x4b4aed:
        R.push(0x9a7ae0); // 4b4aed: push 0x9a7ae0
        R.push((R.ebx >>> 0)); // 4b4af2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4af3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4af8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4afb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4afd: pop edi
        R.esi = (R.pop()) | 0; // 4b4afe: pop esi
        R.ebx = (R.pop()) | 0; // 4b4aff: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4b00: add esp, 0x200
        return R.ret(0); // 4b4b06: ret 
      case 0x4b4b07:
        R.push(0x9a7ac8); // 4b4b07: push 0x9a7ac8
        R.push((R.ebx >>> 0)); // 4b4b0c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4b0d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4b12: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4b15: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4b17: pop edi
        R.esi = (R.pop()) | 0; // 4b4b18: pop esi
        R.ebx = (R.pop()) | 0; // 4b4b19: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4b1a: add esp, 0x200
        return R.ret(0); // 4b4b20: ret 
      case 0x4b4b21:
        R.push(0x9a7ab0); // 4b4b21: push 0x9a7ab0
        R.push((R.ebx >>> 0)); // 4b4b26: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4b27: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4b2c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4b2f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4b31: pop edi
        R.esi = (R.pop()) | 0; // 4b4b32: pop esi
        R.ebx = (R.pop()) | 0; // 4b4b33: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4b34: add esp, 0x200
        return R.ret(0); // 4b4b3a: ret 
      case 0x4b4b3b:
        R.push(0x9a7aa0); // 4b4b3b: push 0x9a7aa0
        R.push((R.ebx >>> 0)); // 4b4b40: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4b41: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4b46: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4b49: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4b4b: pop edi
        R.esi = (R.pop()) | 0; // 4b4b4c: pop esi
        R.ebx = (R.pop()) | 0; // 4b4b4d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4b4e: add esp, 0x200
        return R.ret(0); // 4b4b54: ret 
      case 0x4b4b55:
        R.push(0x9a7a8c); // 4b4b55: push 0x9a7a8c
        R.push((R.ebx >>> 0)); // 4b4b5a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4b5b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4b60: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4b63: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4b65: pop edi
        R.esi = (R.pop()) | 0; // 4b4b66: pop esi
        R.ebx = (R.pop()) | 0; // 4b4b67: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4b68: add esp, 0x200
        return R.ret(0); // 4b4b6e: ret 
      case 0x4b4b6f:
        R.push(0x9a7a70); // 4b4b6f: push 0x9a7a70
        R.push((R.ebx >>> 0)); // 4b4b74: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4b75: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4b7a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4b7d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4b7f: pop edi
        R.esi = (R.pop()) | 0; // 4b4b80: pop esi
        R.ebx = (R.pop()) | 0; // 4b4b81: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4b82: add esp, 0x200
        return R.ret(0); // 4b4b88: ret 
      case 0x4b4b89:
        R.push(0x9a7a58); // 4b4b89: push 0x9a7a58
        R.push((R.ebx >>> 0)); // 4b4b8e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4b8f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4b94: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4b97: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4b99: pop edi
        R.esi = (R.pop()) | 0; // 4b4b9a: pop esi
        R.ebx = (R.pop()) | 0; // 4b4b9b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4b9c: add esp, 0x200
        return R.ret(0); // 4b4ba2: ret 
      case 0x4b4ba3:
        R.push(0x9a7a40); // 4b4ba3: push 0x9a7a40
        R.push((R.ebx >>> 0)); // 4b4ba8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4ba9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4bae: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4bb1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4bb3: pop edi
        R.esi = (R.pop()) | 0; // 4b4bb4: pop esi
        R.ebx = (R.pop()) | 0; // 4b4bb5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4bb6: add esp, 0x200
        return R.ret(0); // 4b4bbc: ret 
      case 0x4b4bbd:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 4b4bbd: cmp ax, 0x64
        if (!R.cL) { pc = 0x4b4e6f; continue; } // 4b4bc1: jge 0x4b4e6f
        pc = 0x4b4bc7; continue;
      case 0x4b4bc7:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b4bc7: movsx esi, ax
        R.eax = (((R.esi + -0x32) | 0)) | 0; // 4b4bca: lea eax, [esi - 0x32]
        R.sub((R.eax >>> 0), 0x2c, 32); // 4b4bcd: cmp eax, 0x2c
        if (!R.cBE) { pc = 0x4b878c; continue; } // 4b4bd0: ja 0x4b878c
        pc = 0x4b4bd6; continue;
      case 0x4b4bd6:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b4bd6: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_4b9654_1u, 0x4b9654, 1, ((R.eax + 0x4b9654) | 0))) & 0xff) << 0)) | 0; // 4b4bd8: mov cl, byte ptr [eax + 0x4b9654]
        pc = [0x4b4be5, 0x4b4bff, 0x4b4c19, 0x4b4c33, 0x4b4c4d, 0x4b4c67, 0x4b4c81, 0x4b4c9b, 0x4b4cb5, 0x4b4ccf, 0x4b4ce9, 0x4b4d03, 0x4b4d1d, 0x4b4d37, 0x4b4d51, 0x4b4d6b, 0x4b4d85, 0x4b4d9f, 0x4b4db9, 0x4b4dd3, 0x4b4ded, 0x4b4e07, 0x4b4e21, 0x4b4e3b, 0x4b4e55, 0x4b878c][R.ecx >>> 0]; continue; // 4b4bde: jmp dword ptr [ecx*4 + 0x4b95ec]
      case 0x4b4be5:
        R.push(0x9a7a34); // 4b4be5: push 0x9a7a34
        R.push((R.ebx >>> 0)); // 4b4bea: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4beb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4bf0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4bf3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4bf5: pop edi
        R.esi = (R.pop()) | 0; // 4b4bf6: pop esi
        R.ebx = (R.pop()) | 0; // 4b4bf7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4bf8: add esp, 0x200
        return R.ret(0); // 4b4bfe: ret 
      case 0x4b4bff:
        R.push(0x9a7a20); // 4b4bff: push 0x9a7a20
        R.push((R.ebx >>> 0)); // 4b4c04: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4c05: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4c0a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4c0d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4c0f: pop edi
        R.esi = (R.pop()) | 0; // 4b4c10: pop esi
        R.ebx = (R.pop()) | 0; // 4b4c11: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4c12: add esp, 0x200
        return R.ret(0); // 4b4c18: ret 
      case 0x4b4c19:
        R.push(0x9a7a04); // 4b4c19: push 0x9a7a04
        R.push((R.ebx >>> 0)); // 4b4c1e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4c1f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4c24: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4c27: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4c29: pop edi
        R.esi = (R.pop()) | 0; // 4b4c2a: pop esi
        R.ebx = (R.pop()) | 0; // 4b4c2b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4c2c: add esp, 0x200
        return R.ret(0); // 4b4c32: ret 
      case 0x4b4c33:
        R.push(0x9a79ec); // 4b4c33: push 0x9a79ec
        R.push((R.ebx >>> 0)); // 4b4c38: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4c39: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4c3e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4c41: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4c43: pop edi
        R.esi = (R.pop()) | 0; // 4b4c44: pop esi
        R.ebx = (R.pop()) | 0; // 4b4c45: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4c46: add esp, 0x200
        return R.ret(0); // 4b4c4c: ret 
      case 0x4b4c4d:
        R.push(0x9a79d4); // 4b4c4d: push 0x9a79d4
        R.push((R.ebx >>> 0)); // 4b4c52: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4c53: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4c58: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4c5b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4c5d: pop edi
        R.esi = (R.pop()) | 0; // 4b4c5e: pop esi
        R.ebx = (R.pop()) | 0; // 4b4c5f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4c60: add esp, 0x200
        return R.ret(0); // 4b4c66: ret 
      case 0x4b4c67:
        R.push(0x9a79c8); // 4b4c67: push 0x9a79c8
        R.push((R.ebx >>> 0)); // 4b4c6c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4c6d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4c72: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4c75: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4c77: pop edi
        R.esi = (R.pop()) | 0; // 4b4c78: pop esi
        R.ebx = (R.pop()) | 0; // 4b4c79: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4c7a: add esp, 0x200
        return R.ret(0); // 4b4c80: ret 
      case 0x4b4c81:
        R.push(0x9a79b4); // 4b4c81: push 0x9a79b4
        R.push((R.ebx >>> 0)); // 4b4c86: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4c87: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4c8c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4c8f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4c91: pop edi
        R.esi = (R.pop()) | 0; // 4b4c92: pop esi
        R.ebx = (R.pop()) | 0; // 4b4c93: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4c94: add esp, 0x200
        return R.ret(0); // 4b4c9a: ret 
      case 0x4b4c9b:
        R.push(0x9a7998); // 4b4c9b: push 0x9a7998
        R.push((R.ebx >>> 0)); // 4b4ca0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4ca1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4ca6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4ca9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4cab: pop edi
        R.esi = (R.pop()) | 0; // 4b4cac: pop esi
        R.ebx = (R.pop()) | 0; // 4b4cad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4cae: add esp, 0x200
        return R.ret(0); // 4b4cb4: ret 
      case 0x4b4cb5:
        R.push(0x9a7980); // 4b4cb5: push 0x9a7980
        R.push((R.ebx >>> 0)); // 4b4cba: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4cbb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4cc0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4cc3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4cc5: pop edi
        R.esi = (R.pop()) | 0; // 4b4cc6: pop esi
        R.ebx = (R.pop()) | 0; // 4b4cc7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4cc8: add esp, 0x200
        return R.ret(0); // 4b4cce: ret 
      case 0x4b4ccf:
        R.push(0x9a7968); // 4b4ccf: push 0x9a7968
        R.push((R.ebx >>> 0)); // 4b4cd4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4cd5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4cda: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4cdd: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4cdf: pop edi
        R.esi = (R.pop()) | 0; // 4b4ce0: pop esi
        R.ebx = (R.pop()) | 0; // 4b4ce1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4ce2: add esp, 0x200
        return R.ret(0); // 4b4ce8: ret 
      case 0x4b4ce9:
        R.push(0x9a7958); // 4b4ce9: push 0x9a7958
        R.push((R.ebx >>> 0)); // 4b4cee: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4cef: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4cf4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4cf7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4cf9: pop edi
        R.esi = (R.pop()) | 0; // 4b4cfa: pop esi
        R.ebx = (R.pop()) | 0; // 4b4cfb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4cfc: add esp, 0x200
        return R.ret(0); // 4b4d02: ret 
      case 0x4b4d03:
        R.push(0x9a7940); // 4b4d03: push 0x9a7940
        R.push((R.ebx >>> 0)); // 4b4d08: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4d09: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4d0e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4d11: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4d13: pop edi
        R.esi = (R.pop()) | 0; // 4b4d14: pop esi
        R.ebx = (R.pop()) | 0; // 4b4d15: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4d16: add esp, 0x200
        return R.ret(0); // 4b4d1c: ret 
      case 0x4b4d1d:
        R.push(0x9a7924); // 4b4d1d: push 0x9a7924
        R.push((R.ebx >>> 0)); // 4b4d22: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4d23: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4d28: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4d2b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4d2d: pop edi
        R.esi = (R.pop()) | 0; // 4b4d2e: pop esi
        R.ebx = (R.pop()) | 0; // 4b4d2f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4d30: add esp, 0x200
        return R.ret(0); // 4b4d36: ret 
      case 0x4b4d37:
        R.push(0x9a790c); // 4b4d37: push 0x9a790c
        R.push((R.ebx >>> 0)); // 4b4d3c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4d3d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4d42: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4d45: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4d47: pop edi
        R.esi = (R.pop()) | 0; // 4b4d48: pop esi
        R.ebx = (R.pop()) | 0; // 4b4d49: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4d4a: add esp, 0x200
        return R.ret(0); // 4b4d50: ret 
      case 0x4b4d51:
        R.push(0x9a78f0); // 4b4d51: push 0x9a78f0
        R.push((R.ebx >>> 0)); // 4b4d56: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4d57: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4d5c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4d5f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4d61: pop edi
        R.esi = (R.pop()) | 0; // 4b4d62: pop esi
        R.ebx = (R.pop()) | 0; // 4b4d63: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4d64: add esp, 0x200
        return R.ret(0); // 4b4d6a: ret 
      case 0x4b4d6b:
        R.push(0x9a78e0); // 4b4d6b: push 0x9a78e0
        R.push((R.ebx >>> 0)); // 4b4d70: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4d71: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4d76: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4d79: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4d7b: pop edi
        R.esi = (R.pop()) | 0; // 4b4d7c: pop esi
        R.ebx = (R.pop()) | 0; // 4b4d7d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4d7e: add esp, 0x200
        return R.ret(0); // 4b4d84: ret 
      case 0x4b4d85:
        R.push(0x9a78cc); // 4b4d85: push 0x9a78cc
        R.push((R.ebx >>> 0)); // 4b4d8a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4d8b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4d90: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4d93: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4d95: pop edi
        R.esi = (R.pop()) | 0; // 4b4d96: pop esi
        R.ebx = (R.pop()) | 0; // 4b4d97: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4d98: add esp, 0x200
        return R.ret(0); // 4b4d9e: ret 
      case 0x4b4d9f:
        R.push(0x9a78b0); // 4b4d9f: push 0x9a78b0
        R.push((R.ebx >>> 0)); // 4b4da4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4da5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4daa: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4dad: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4daf: pop edi
        R.esi = (R.pop()) | 0; // 4b4db0: pop esi
        R.ebx = (R.pop()) | 0; // 4b4db1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4db2: add esp, 0x200
        return R.ret(0); // 4b4db8: ret 
      case 0x4b4db9:
        R.push(0x9a7898); // 4b4db9: push 0x9a7898
        R.push((R.ebx >>> 0)); // 4b4dbe: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4dbf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4dc4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4dc7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4dc9: pop edi
        R.esi = (R.pop()) | 0; // 4b4dca: pop esi
        R.ebx = (R.pop()) | 0; // 4b4dcb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4dcc: add esp, 0x200
        return R.ret(0); // 4b4dd2: ret 
      case 0x4b4dd3:
        R.push(0x9a7880); // 4b4dd3: push 0x9a7880
        R.push((R.ebx >>> 0)); // 4b4dd8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4dd9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4dde: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4de1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4de3: pop edi
        R.esi = (R.pop()) | 0; // 4b4de4: pop esi
        R.ebx = (R.pop()) | 0; // 4b4de5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4de6: add esp, 0x200
        return R.ret(0); // 4b4dec: ret 
      case 0x4b4ded:
        R.push(0x9a7874); // 4b4ded: push 0x9a7874
        R.push((R.ebx >>> 0)); // 4b4df2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4df3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4df8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4dfb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4dfd: pop edi
        R.esi = (R.pop()) | 0; // 4b4dfe: pop esi
        R.ebx = (R.pop()) | 0; // 4b4dff: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4e00: add esp, 0x200
        return R.ret(0); // 4b4e06: ret 
      case 0x4b4e07:
        R.push(0x9a7860); // 4b4e07: push 0x9a7860
        R.push((R.ebx >>> 0)); // 4b4e0c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4e0d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4e12: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4e15: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4e17: pop edi
        R.esi = (R.pop()) | 0; // 4b4e18: pop esi
        R.ebx = (R.pop()) | 0; // 4b4e19: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4e1a: add esp, 0x200
        return R.ret(0); // 4b4e20: ret 
      case 0x4b4e21:
        R.push(0x9a7844); // 4b4e21: push 0x9a7844
        R.push((R.ebx >>> 0)); // 4b4e26: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4e27: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4e2c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4e2f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4e31: pop edi
        R.esi = (R.pop()) | 0; // 4b4e32: pop esi
        R.ebx = (R.pop()) | 0; // 4b4e33: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4e34: add esp, 0x200
        return R.ret(0); // 4b4e3a: ret 
      case 0x4b4e3b:
        R.push(0x9a782c); // 4b4e3b: push 0x9a782c
        R.push((R.ebx >>> 0)); // 4b4e40: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4e41: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4e46: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4e49: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4e4b: pop edi
        R.esi = (R.pop()) | 0; // 4b4e4c: pop esi
        R.ebx = (R.pop()) | 0; // 4b4e4d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4e4e: add esp, 0x200
        return R.ret(0); // 4b4e54: ret 
      case 0x4b4e55:
        R.push(0x9a7814); // 4b4e55: push 0x9a7814
        R.push((R.ebx >>> 0)); // 4b4e5a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4e5b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4e60: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4e63: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4e65: pop edi
        R.esi = (R.pop()) | 0; // 4b4e66: pop esi
        R.ebx = (R.pop()) | 0; // 4b4e67: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4e68: add esp, 0x200
        return R.ret(0); // 4b4e6e: ret 
      case 0x4b4e6f:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa0, 16); // 4b4e6f: cmp ax, 0xa0
        if (!R.cL) { pc = 0x4b51f1; continue; } // 4b4e73: jge 0x4b51f1
        pc = 0x4b4e79; continue;
      case 0x4b4e79:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b4e79: movsx esi, ax
        R.eax = (((R.esi + -0x64) | 0)) | 0; // 4b4e7c: lea eax, [esi - 0x64]
        R.sub((R.eax >>> 0), 0x37, 32); // 4b4e7f: cmp eax, 0x37
        if (!R.cBE) { pc = 0x4b878c; continue; } // 4b4e82: ja 0x4b878c
        pc = 0x4b4e88; continue;
      case 0x4b4e88:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b4e88: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_4b970c_1u, 0x4b970c, 1, ((R.eax + 0x4b970c) | 0))) & 0xff) << 0)) | 0; // 4b4e8a: mov dl, byte ptr [eax + 0x4b970c]
        pc = [0x4b4e97, 0x4b4eb1, 0x4b4ecb, 0x4b4ee5, 0x4b4eff, 0x4b4f19, 0x4b4f33, 0x4b4f4d, 0x4b4f67, 0x4b4f81, 0x4b4f9b, 0x4b4fb5, 0x4b4fcf, 0x4b4fe9, 0x4b5003, 0x4b501d, 0x4b5037, 0x4b5051, 0x4b506b, 0x4b5085, 0x4b509f, 0x4b50b9, 0x4b50d3, 0x4b50ed, 0x4b5107, 0x4b5121, 0x4b513b, 0x4b5155, 0x4b516f, 0x4b5189, 0x4b51a3, 0x4b51bd, 0x4b51d7, 0x4b878c][R.edx >>> 0]; continue; // 4b4e90: jmp dword ptr [edx*4 + 0x4b9684]
      case 0x4b4e97:
        R.push(0x9a7808); // 4b4e97: push 0x9a7808
        R.push((R.ebx >>> 0)); // 4b4e9c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4e9d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4ea2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4ea5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4ea7: pop edi
        R.esi = (R.pop()) | 0; // 4b4ea8: pop esi
        R.ebx = (R.pop()) | 0; // 4b4ea9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4eaa: add esp, 0x200
        return R.ret(0); // 4b4eb0: ret 
      case 0x4b4eb1:
        R.push(0x9a77f4); // 4b4eb1: push 0x9a77f4
        R.push((R.ebx >>> 0)); // 4b4eb6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4eb7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4ebc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4ebf: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4ec1: pop edi
        R.esi = (R.pop()) | 0; // 4b4ec2: pop esi
        R.ebx = (R.pop()) | 0; // 4b4ec3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4ec4: add esp, 0x200
        return R.ret(0); // 4b4eca: ret 
      case 0x4b4ecb:
        R.push(0x9a77d8); // 4b4ecb: push 0x9a77d8
        R.push((R.ebx >>> 0)); // 4b4ed0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4ed1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4ed6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4ed9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4edb: pop edi
        R.esi = (R.pop()) | 0; // 4b4edc: pop esi
        R.ebx = (R.pop()) | 0; // 4b4edd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4ede: add esp, 0x200
        return R.ret(0); // 4b4ee4: ret 
      case 0x4b4ee5:
        R.push(0x9a77c0); // 4b4ee5: push 0x9a77c0
        R.push((R.ebx >>> 0)); // 4b4eea: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4eeb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4ef0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4ef3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4ef5: pop edi
        R.esi = (R.pop()) | 0; // 4b4ef6: pop esi
        R.ebx = (R.pop()) | 0; // 4b4ef7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4ef8: add esp, 0x200
        return R.ret(0); // 4b4efe: ret 
      case 0x4b4eff:
        R.push(0x9a77a8); // 4b4eff: push 0x9a77a8
        R.push((R.ebx >>> 0)); // 4b4f04: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4f05: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4f0a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4f0d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4f0f: pop edi
        R.esi = (R.pop()) | 0; // 4b4f10: pop esi
        R.ebx = (R.pop()) | 0; // 4b4f11: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4f12: add esp, 0x200
        return R.ret(0); // 4b4f18: ret 
      case 0x4b4f19:
        R.push(0x9a7798); // 4b4f19: push 0x9a7798
        R.push((R.ebx >>> 0)); // 4b4f1e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4f1f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4f24: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4f27: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4f29: pop edi
        R.esi = (R.pop()) | 0; // 4b4f2a: pop esi
        R.ebx = (R.pop()) | 0; // 4b4f2b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4f2c: add esp, 0x200
        return R.ret(0); // 4b4f32: ret 
      case 0x4b4f33:
        R.push(0x9a7780); // 4b4f33: push 0x9a7780
        R.push((R.ebx >>> 0)); // 4b4f38: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4f39: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4f3e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4f41: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4f43: pop edi
        R.esi = (R.pop()) | 0; // 4b4f44: pop esi
        R.ebx = (R.pop()) | 0; // 4b4f45: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4f46: add esp, 0x200
        return R.ret(0); // 4b4f4c: ret 
      case 0x4b4f4d:
        R.push(0x9a7760); // 4b4f4d: push 0x9a7760
        R.push((R.ebx >>> 0)); // 4b4f52: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4f53: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4f58: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4f5b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4f5d: pop edi
        R.esi = (R.pop()) | 0; // 4b4f5e: pop esi
        R.ebx = (R.pop()) | 0; // 4b4f5f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4f60: add esp, 0x200
        return R.ret(0); // 4b4f66: ret 
      case 0x4b4f67:
        R.push(0x9a7744); // 4b4f67: push 0x9a7744
        R.push((R.ebx >>> 0)); // 4b4f6c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4f6d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4f72: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4f75: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4f77: pop edi
        R.esi = (R.pop()) | 0; // 4b4f78: pop esi
        R.ebx = (R.pop()) | 0; // 4b4f79: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4f7a: add esp, 0x200
        return R.ret(0); // 4b4f80: ret 
      case 0x4b4f81:
        R.push(0x9a7728); // 4b4f81: push 0x9a7728
        R.push((R.ebx >>> 0)); // 4b4f86: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4f87: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4f8c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4f8f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4f91: pop edi
        R.esi = (R.pop()) | 0; // 4b4f92: pop esi
        R.ebx = (R.pop()) | 0; // 4b4f93: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4f94: add esp, 0x200
        return R.ret(0); // 4b4f9a: ret 
      case 0x4b4f9b:
        R.push(0x9a7718); // 4b4f9b: push 0x9a7718
        R.push((R.ebx >>> 0)); // 4b4fa0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4fa1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4fa6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4fa9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4fab: pop edi
        R.esi = (R.pop()) | 0; // 4b4fac: pop esi
        R.ebx = (R.pop()) | 0; // 4b4fad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4fae: add esp, 0x200
        return R.ret(0); // 4b4fb4: ret 
      case 0x4b4fb5:
        R.push(0x9a7700); // 4b4fb5: push 0x9a7700
        R.push((R.ebx >>> 0)); // 4b4fba: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4fbb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4fc0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4fc3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4fc5: pop edi
        R.esi = (R.pop()) | 0; // 4b4fc6: pop esi
        R.ebx = (R.pop()) | 0; // 4b4fc7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4fc8: add esp, 0x200
        return R.ret(0); // 4b4fce: ret 
      case 0x4b4fcf:
        R.push(0x9a76e4); // 4b4fcf: push 0x9a76e4
        R.push((R.ebx >>> 0)); // 4b4fd4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4fd5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4fda: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4fdd: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4fdf: pop edi
        R.esi = (R.pop()) | 0; // 4b4fe0: pop esi
        R.ebx = (R.pop()) | 0; // 4b4fe1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4fe2: add esp, 0x200
        return R.ret(0); // 4b4fe8: ret 
      case 0x4b4fe9:
        R.push(0x9a76cc); // 4b4fe9: push 0x9a76cc
        R.push((R.ebx >>> 0)); // 4b4fee: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b4fef: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b4ff4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b4ff7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b4ff9: pop edi
        R.esi = (R.pop()) | 0; // 4b4ffa: pop esi
        R.ebx = (R.pop()) | 0; // 4b4ffb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b4ffc: add esp, 0x200
        return R.ret(0); // 4b5002: ret 
      case 0x4b5003:
        R.push(0x9a76b0); // 4b5003: push 0x9a76b0
        R.push((R.ebx >>> 0)); // 4b5008: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5009: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b500e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5011: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5013: pop edi
        R.esi = (R.pop()) | 0; // 4b5014: pop esi
        R.ebx = (R.pop()) | 0; // 4b5015: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5016: add esp, 0x200
        return R.ret(0); // 4b501c: ret 
      case 0x4b501d:
        R.push(0x9a7698); // 4b501d: push 0x9a7698
        R.push((R.ebx >>> 0)); // 4b5022: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5023: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5028: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b502b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b502d: pop edi
        R.esi = (R.pop()) | 0; // 4b502e: pop esi
        R.ebx = (R.pop()) | 0; // 4b502f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5030: add esp, 0x200
        return R.ret(0); // 4b5036: ret 
      case 0x4b5037:
        R.push(0x9a768c); // 4b5037: push 0x9a768c
        R.push((R.ebx >>> 0)); // 4b503c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b503d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5042: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5045: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5047: pop edi
        R.esi = (R.pop()) | 0; // 4b5048: pop esi
        R.ebx = (R.pop()) | 0; // 4b5049: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b504a: add esp, 0x200
        return R.ret(0); // 4b5050: ret 
      case 0x4b5051:
        R.push(0x9a7678); // 4b5051: push 0x9a7678
        R.push((R.ebx >>> 0)); // 4b5056: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5057: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b505c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b505f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5061: pop edi
        R.esi = (R.pop()) | 0; // 4b5062: pop esi
        R.ebx = (R.pop()) | 0; // 4b5063: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5064: add esp, 0x200
        return R.ret(0); // 4b506a: ret 
      case 0x4b506b:
        R.push(0x9a765c); // 4b506b: push 0x9a765c
        R.push((R.ebx >>> 0)); // 4b5070: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5071: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5076: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5079: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b507b: pop edi
        R.esi = (R.pop()) | 0; // 4b507c: pop esi
        R.ebx = (R.pop()) | 0; // 4b507d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b507e: add esp, 0x200
        return R.ret(0); // 4b5084: ret 
      case 0x4b5085:
        R.push(0x9a7644); // 4b5085: push 0x9a7644
        R.push((R.ebx >>> 0)); // 4b508a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b508b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5090: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5093: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5095: pop edi
        R.esi = (R.pop()) | 0; // 4b5096: pop esi
        R.ebx = (R.pop()) | 0; // 4b5097: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5098: add esp, 0x200
        return R.ret(0); // 4b509e: ret 
      case 0x4b509f:
        R.push(0x9a762c); // 4b509f: push 0x9a762c
        R.push((R.ebx >>> 0)); // 4b50a4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b50a5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b50aa: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b50ad: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b50af: pop edi
        R.esi = (R.pop()) | 0; // 4b50b0: pop esi
        R.ebx = (R.pop()) | 0; // 4b50b1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b50b2: add esp, 0x200
        return R.ret(0); // 4b50b8: ret 
      case 0x4b50b9:
        R.push(0x9a7618); // 4b50b9: push 0x9a7618
        R.push((R.ebx >>> 0)); // 4b50be: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b50bf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b50c4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b50c7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b50c9: pop edi
        R.esi = (R.pop()) | 0; // 4b50ca: pop esi
        R.ebx = (R.pop()) | 0; // 4b50cb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b50cc: add esp, 0x200
        return R.ret(0); // 4b50d2: ret 
      case 0x4b50d3:
        R.push(0x9a7604); // 4b50d3: push 0x9a7604
        R.push((R.ebx >>> 0)); // 4b50d8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b50d9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b50de: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b50e1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b50e3: pop edi
        R.esi = (R.pop()) | 0; // 4b50e4: pop esi
        R.ebx = (R.pop()) | 0; // 4b50e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b50e6: add esp, 0x200
        return R.ret(0); // 4b50ec: ret 
      case 0x4b50ed:
        R.push(0x9a75e8); // 4b50ed: push 0x9a75e8
        R.push((R.ebx >>> 0)); // 4b50f2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b50f3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b50f8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b50fb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b50fd: pop edi
        R.esi = (R.pop()) | 0; // 4b50fe: pop esi
        R.ebx = (R.pop()) | 0; // 4b50ff: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5100: add esp, 0x200
        return R.ret(0); // 4b5106: ret 
      case 0x4b5107:
        R.push(0x9a75c4); // 4b5107: push 0x9a75c4
        R.push((R.ebx >>> 0)); // 4b510c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b510d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5112: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5115: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5117: pop edi
        R.esi = (R.pop()) | 0; // 4b5118: pop esi
        R.ebx = (R.pop()) | 0; // 4b5119: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b511a: add esp, 0x200
        return R.ret(0); // 4b5120: ret 
      case 0x4b5121:
        R.push(0x9a75a4); // 4b5121: push 0x9a75a4
        R.push((R.ebx >>> 0)); // 4b5126: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5127: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b512c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b512f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5131: pop edi
        R.esi = (R.pop()) | 0; // 4b5132: pop esi
        R.ebx = (R.pop()) | 0; // 4b5133: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5134: add esp, 0x200
        return R.ret(0); // 4b513a: ret 
      case 0x4b513b:
        R.push(0x9a7584); // 4b513b: push 0x9a7584
        R.push((R.ebx >>> 0)); // 4b5140: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5141: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5146: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5149: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b514b: pop edi
        R.esi = (R.pop()) | 0; // 4b514c: pop esi
        R.ebx = (R.pop()) | 0; // 4b514d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b514e: add esp, 0x200
        return R.ret(0); // 4b5154: ret 
      case 0x4b5155:
        R.push(0x9a757c); // 4b5155: push 0x9a757c
        R.push((R.ebx >>> 0)); // 4b515a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b515b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5160: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5163: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5165: pop edi
        R.esi = (R.pop()) | 0; // 4b5166: pop esi
        R.ebx = (R.pop()) | 0; // 4b5167: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5168: add esp, 0x200
        return R.ret(0); // 4b516e: ret 
      case 0x4b516f:
        R.push(0x9a756c); // 4b516f: push 0x9a756c
        R.push((R.ebx >>> 0)); // 4b5174: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5175: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b517a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b517d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b517f: pop edi
        R.esi = (R.pop()) | 0; // 4b5180: pop esi
        R.ebx = (R.pop()) | 0; // 4b5181: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5182: add esp, 0x200
        return R.ret(0); // 4b5188: ret 
      case 0x4b5189:
        R.push(0x9a7558); // 4b5189: push 0x9a7558
        R.push((R.ebx >>> 0)); // 4b518e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b518f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5194: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5197: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5199: pop edi
        R.esi = (R.pop()) | 0; // 4b519a: pop esi
        R.ebx = (R.pop()) | 0; // 4b519b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b519c: add esp, 0x200
        return R.ret(0); // 4b51a2: ret 
      case 0x4b51a3:
        R.push(0x9a7548); // 4b51a3: push 0x9a7548
        R.push((R.ebx >>> 0)); // 4b51a8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b51a9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b51ae: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b51b1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b51b3: pop edi
        R.esi = (R.pop()) | 0; // 4b51b4: pop esi
        R.ebx = (R.pop()) | 0; // 4b51b5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b51b6: add esp, 0x200
        return R.ret(0); // 4b51bc: ret 
      case 0x4b51bd:
        R.push(0x9a7534); // 4b51bd: push 0x9a7534
        R.push((R.ebx >>> 0)); // 4b51c2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b51c3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b51c8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b51cb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b51cd: pop edi
        R.esi = (R.pop()) | 0; // 4b51ce: pop esi
        R.ebx = (R.pop()) | 0; // 4b51cf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b51d0: add esp, 0x200
        return R.ret(0); // 4b51d6: ret 
      case 0x4b51d7:
        R.push(0x9a7524); // 4b51d7: push 0x9a7524
        R.push((R.ebx >>> 0)); // 4b51dc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b51dd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b51e2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b51e5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b51e7: pop edi
        R.esi = (R.pop()) | 0; // 4b51e8: pop esi
        R.ebx = (R.pop()) | 0; // 4b51e9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b51ea: add esp, 0x200
        return R.ret(0); // 4b51f0: ret 
      case 0x4b51f1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 4b51f1: cmp ax, 0x3e8
        if (!R.cL) { pc = 0x4b59f0; continue; } // 4b51f5: jge 0x4b59f0
        pc = 0x4b51fb; continue;
      case 0x4b51fb:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b51fb: movsx esi, ax
        R.eax = (((R.esi + -0xa0) | 0)) | 0; // 4b51fe: lea eax, [esi - 0xa0]
        R.sub((R.eax >>> 0), 0xd6, 32); // 4b5204: cmp eax, 0xd6
        if (!R.cBE) { pc = 0x4b878c; continue; } // 4b5209: ja 0x4b878c
        pc = 0x4b520f; continue;
      case 0x4b520f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b520f: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_4b9890_1u, 0x4b9890, 1, ((R.eax + 0x4b9890) | 0))) & 0xff) << 0)) | 0; // 4b5211: mov cl, byte ptr [eax + 0x4b9890]
        pc = [0x4b521e, 0x4b5238, 0x4b5252, 0x4b526c, 0x4b5286, 0x4b52a0, 0x4b52ba, 0x4b52d4, 0x4b52ee, 0x4b5308, 0x4b5322, 0x4b533c, 0x4b5356, 0x4b5370, 0x4b538a, 0x4b53a4, 0x4b53be, 0x4b53d8, 0x4b53f2, 0x4b540c, 0x4b5426, 0x4b5440, 0x4b545a, 0x4b5474, 0x4b548e, 0x4b54a8, 0x4b54c2, 0x4b54dc, 0x4b54f6, 0x4b5510, 0x4b552a, 0x4b5544, 0x4b555e, 0x4b5578, 0x4b5592, 0x4b55ac, 0x4b55c6, 0x4b55e0, 0x4b55fa, 0x4b5614, 0x4b562e, 0x4b5648, 0x4b5662, 0x4b567c, 0x4b5696, 0x4b56b0, 0x4b56ca, 0x4b56e4, 0x4b56fe, 0x4b5718, 0x4b5732, 0x4b574c, 0x4b5766, 0x4b5780, 0x4b579a, 0x4b57b4, 0x4b57ce, 0x4b57e8, 0x4b5802, 0x4b50d3, 0x4b50ed, 0x4b5107, 0x4b5121, 0x4b513b, 0x4b581c, 0x4b5836, 0x4b5850, 0x4b586a, 0x4b5884, 0x4b589e, 0x4b58b8, 0x4b58d2, 0x4b58ec, 0x4b5906, 0x4b5920, 0x4b593a, 0x4b5954, 0x4b596e, 0x4b5988, 0x4b59a2, 0x4b59bc, 0x4b59d6, 0x4b878c][R.ecx >>> 0]; continue; // 4b5217: jmp dword ptr [ecx*4 + 0x4b9744]
      case 0x4b521e:
        R.push(0x9a751c); // 4b521e: push 0x9a751c
        R.push((R.ebx >>> 0)); // 4b5223: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5224: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5229: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b522c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b522e: pop edi
        R.esi = (R.pop()) | 0; // 4b522f: pop esi
        R.ebx = (R.pop()) | 0; // 4b5230: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5231: add esp, 0x200
        return R.ret(0); // 4b5237: ret 
      case 0x4b5238:
        R.push(0x9a750c); // 4b5238: push 0x9a750c
        R.push((R.ebx >>> 0)); // 4b523d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b523e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5243: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5246: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5248: pop edi
        R.esi = (R.pop()) | 0; // 4b5249: pop esi
        R.ebx = (R.pop()) | 0; // 4b524a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b524b: add esp, 0x200
        return R.ret(0); // 4b5251: ret 
      case 0x4b5252:
        R.push(0x9a74f4); // 4b5252: push 0x9a74f4
        R.push((R.ebx >>> 0)); // 4b5257: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5258: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b525d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5260: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5262: pop edi
        R.esi = (R.pop()) | 0; // 4b5263: pop esi
        R.ebx = (R.pop()) | 0; // 4b5264: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5265: add esp, 0x200
        return R.ret(0); // 4b526b: ret 
      case 0x4b526c:
        R.push(0x9a74e0); // 4b526c: push 0x9a74e0
        R.push((R.ebx >>> 0)); // 4b5271: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5272: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5277: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b527a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b527c: pop edi
        R.esi = (R.pop()) | 0; // 4b527d: pop esi
        R.ebx = (R.pop()) | 0; // 4b527e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b527f: add esp, 0x200
        return R.ret(0); // 4b5285: ret 
      case 0x4b5286:
        R.push(0x9a74cc); // 4b5286: push 0x9a74cc
        R.push((R.ebx >>> 0)); // 4b528b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b528c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5291: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5294: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5296: pop edi
        R.esi = (R.pop()) | 0; // 4b5297: pop esi
        R.ebx = (R.pop()) | 0; // 4b5298: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5299: add esp, 0x200
        return R.ret(0); // 4b529f: ret 
      case 0x4b52a0:
        R.push(0x9a74bc); // 4b52a0: push 0x9a74bc
        R.push((R.ebx >>> 0)); // 4b52a5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b52a6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b52ab: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b52ae: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b52b0: pop edi
        R.esi = (R.pop()) | 0; // 4b52b1: pop esi
        R.ebx = (R.pop()) | 0; // 4b52b2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b52b3: add esp, 0x200
        return R.ret(0); // 4b52b9: ret 
      case 0x4b52ba:
        R.push(0x9a74a4); // 4b52ba: push 0x9a74a4
        R.push((R.ebx >>> 0)); // 4b52bf: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b52c0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b52c5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b52c8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b52ca: pop edi
        R.esi = (R.pop()) | 0; // 4b52cb: pop esi
        R.ebx = (R.pop()) | 0; // 4b52cc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b52cd: add esp, 0x200
        return R.ret(0); // 4b52d3: ret 
      case 0x4b52d4:
        R.push(0x9a7488); // 4b52d4: push 0x9a7488
        R.push((R.ebx >>> 0)); // 4b52d9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b52da: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b52df: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b52e2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b52e4: pop edi
        R.esi = (R.pop()) | 0; // 4b52e5: pop esi
        R.ebx = (R.pop()) | 0; // 4b52e6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b52e7: add esp, 0x200
        return R.ret(0); // 4b52ed: ret 
      case 0x4b52ee:
        R.push(0x9a7470); // 4b52ee: push 0x9a7470
        R.push((R.ebx >>> 0)); // 4b52f3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b52f4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b52f9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b52fc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b52fe: pop edi
        R.esi = (R.pop()) | 0; // 4b52ff: pop esi
        R.ebx = (R.pop()) | 0; // 4b5300: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5301: add esp, 0x200
        return R.ret(0); // 4b5307: ret 
      case 0x4b5308:
        R.push(0x9a7454); // 4b5308: push 0x9a7454
        R.push((R.ebx >>> 0)); // 4b530d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b530e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5313: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5316: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5318: pop edi
        R.esi = (R.pop()) | 0; // 4b5319: pop esi
        R.ebx = (R.pop()) | 0; // 4b531a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b531b: add esp, 0x200
        return R.ret(0); // 4b5321: ret 
      case 0x4b5322:
        R.push(0x9a7440); // 4b5322: push 0x9a7440
        R.push((R.ebx >>> 0)); // 4b5327: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5328: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b532d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5330: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5332: pop edi
        R.esi = (R.pop()) | 0; // 4b5333: pop esi
        R.ebx = (R.pop()) | 0; // 4b5334: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5335: add esp, 0x200
        return R.ret(0); // 4b533b: ret 
      case 0x4b533c:
        R.push(0x9a7424); // 4b533c: push 0x9a7424
        R.push((R.ebx >>> 0)); // 4b5341: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5342: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5347: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b534a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b534c: pop edi
        R.esi = (R.pop()) | 0; // 4b534d: pop esi
        R.ebx = (R.pop()) | 0; // 4b534e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b534f: add esp, 0x200
        return R.ret(0); // 4b5355: ret 
      case 0x4b5356:
        R.push(0x9a7400); // 4b5356: push 0x9a7400
        R.push((R.ebx >>> 0)); // 4b535b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b535c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5361: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5364: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5366: pop edi
        R.esi = (R.pop()) | 0; // 4b5367: pop esi
        R.ebx = (R.pop()) | 0; // 4b5368: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5369: add esp, 0x200
        return R.ret(0); // 4b536f: ret 
      case 0x4b5370:
        R.push(0x9a73e0); // 4b5370: push 0x9a73e0
        R.push((R.ebx >>> 0)); // 4b5375: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5376: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b537b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b537e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5380: pop edi
        R.esi = (R.pop()) | 0; // 4b5381: pop esi
        R.ebx = (R.pop()) | 0; // 4b5382: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5383: add esp, 0x200
        return R.ret(0); // 4b5389: ret 
      case 0x4b538a:
        R.push(0x9a73c0); // 4b538a: push 0x9a73c0
        R.push((R.ebx >>> 0)); // 4b538f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5390: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5395: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5398: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b539a: pop edi
        R.esi = (R.pop()) | 0; // 4b539b: pop esi
        R.ebx = (R.pop()) | 0; // 4b539c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b539d: add esp, 0x200
        return R.ret(0); // 4b53a3: ret 
      case 0x4b53a4:
        R.push(0x9a73b8); // 4b53a4: push 0x9a73b8
        R.push((R.ebx >>> 0)); // 4b53a9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b53aa: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b53af: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b53b2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b53b4: pop edi
        R.esi = (R.pop()) | 0; // 4b53b5: pop esi
        R.ebx = (R.pop()) | 0; // 4b53b6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b53b7: add esp, 0x200
        return R.ret(0); // 4b53bd: ret 
      case 0x4b53be:
        R.push(0x9a73a8); // 4b53be: push 0x9a73a8
        R.push((R.ebx >>> 0)); // 4b53c3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b53c4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b53c9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b53cc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b53ce: pop edi
        R.esi = (R.pop()) | 0; // 4b53cf: pop esi
        R.ebx = (R.pop()) | 0; // 4b53d0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b53d1: add esp, 0x200
        return R.ret(0); // 4b53d7: ret 
      case 0x4b53d8:
        R.push(0x9a7390); // 4b53d8: push 0x9a7390
        R.push((R.ebx >>> 0)); // 4b53dd: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b53de: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b53e3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b53e6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b53e8: pop edi
        R.esi = (R.pop()) | 0; // 4b53e9: pop esi
        R.ebx = (R.pop()) | 0; // 4b53ea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b53eb: add esp, 0x200
        return R.ret(0); // 4b53f1: ret 
      case 0x4b53f2:
        R.push(0x9a737c); // 4b53f2: push 0x9a737c
        R.push((R.ebx >>> 0)); // 4b53f7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b53f8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b53fd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5400: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5402: pop edi
        R.esi = (R.pop()) | 0; // 4b5403: pop esi
        R.ebx = (R.pop()) | 0; // 4b5404: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5405: add esp, 0x200
        return R.ret(0); // 4b540b: ret 
      case 0x4b540c:
        R.push(0x9a7368); // 4b540c: push 0x9a7368
        R.push((R.ebx >>> 0)); // 4b5411: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5412: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5417: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b541a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b541c: pop edi
        R.esi = (R.pop()) | 0; // 4b541d: pop esi
        R.ebx = (R.pop()) | 0; // 4b541e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b541f: add esp, 0x200
        return R.ret(0); // 4b5425: ret 
      case 0x4b5426:
        R.push(0x9a7350); // 4b5426: push 0x9a7350
        R.push((R.ebx >>> 0)); // 4b542b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b542c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5431: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5434: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5436: pop edi
        R.esi = (R.pop()) | 0; // 4b5437: pop esi
        R.ebx = (R.pop()) | 0; // 4b5438: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5439: add esp, 0x200
        return R.ret(0); // 4b543f: ret 
      case 0x4b5440:
        R.push(0x9a7330); // 4b5440: push 0x9a7330
        R.push((R.ebx >>> 0)); // 4b5445: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5446: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b544b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b544e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5450: pop edi
        R.esi = (R.pop()) | 0; // 4b5451: pop esi
        R.ebx = (R.pop()) | 0; // 4b5452: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5453: add esp, 0x200
        return R.ret(0); // 4b5459: ret 
      case 0x4b545a:
        R.push(0x9a7308); // 4b545a: push 0x9a7308
        R.push((R.ebx >>> 0)); // 4b545f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5460: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5465: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5468: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b546a: pop edi
        R.esi = (R.pop()) | 0; // 4b546b: pop esi
        R.ebx = (R.pop()) | 0; // 4b546c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b546d: add esp, 0x200
        return R.ret(0); // 4b5473: ret 
      case 0x4b5474:
        R.push(0x9a72e4); // 4b5474: push 0x9a72e4
        R.push((R.ebx >>> 0)); // 4b5479: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b547a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b547f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5482: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5484: pop edi
        R.esi = (R.pop()) | 0; // 4b5485: pop esi
        R.ebx = (R.pop()) | 0; // 4b5486: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5487: add esp, 0x200
        return R.ret(0); // 4b548d: ret 
      case 0x4b548e:
        R.push(0x9a72c0); // 4b548e: push 0x9a72c0
        R.push((R.ebx >>> 0)); // 4b5493: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5494: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5499: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b549c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b549e: pop edi
        R.esi = (R.pop()) | 0; // 4b549f: pop esi
        R.ebx = (R.pop()) | 0; // 4b54a0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b54a1: add esp, 0x200
        return R.ret(0); // 4b54a7: ret 
      case 0x4b54a8:
        R.push(0x9a72a4); // 4b54a8: push 0x9a72a4
        R.push((R.ebx >>> 0)); // 4b54ad: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b54ae: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b54b3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b54b6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b54b8: pop edi
        R.esi = (R.pop()) | 0; // 4b54b9: pop esi
        R.ebx = (R.pop()) | 0; // 4b54ba: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b54bb: add esp, 0x200
        return R.ret(0); // 4b54c1: ret 
      case 0x4b54c2:
        R.push(0x9a7284); // 4b54c2: push 0x9a7284
        R.push((R.ebx >>> 0)); // 4b54c7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b54c8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b54cd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b54d0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b54d2: pop edi
        R.esi = (R.pop()) | 0; // 4b54d3: pop esi
        R.ebx = (R.pop()) | 0; // 4b54d4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b54d5: add esp, 0x200
        return R.ret(0); // 4b54db: ret 
      case 0x4b54dc:
        R.push(0x9a725c); // 4b54dc: push 0x9a725c
        R.push((R.ebx >>> 0)); // 4b54e1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b54e2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b54e7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b54ea: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b54ec: pop edi
        R.esi = (R.pop()) | 0; // 4b54ed: pop esi
        R.ebx = (R.pop()) | 0; // 4b54ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b54ef: add esp, 0x200
        return R.ret(0); // 4b54f5: ret 
      case 0x4b54f6:
        R.push(0x9a7238); // 4b54f6: push 0x9a7238
        R.push((R.ebx >>> 0)); // 4b54fb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b54fc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5501: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5504: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5506: pop edi
        R.esi = (R.pop()) | 0; // 4b5507: pop esi
        R.ebx = (R.pop()) | 0; // 4b5508: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5509: add esp, 0x200
        return R.ret(0); // 4b550f: ret 
      case 0x4b5510:
        R.push(0x9a7214); // 4b5510: push 0x9a7214
        R.push((R.ebx >>> 0)); // 4b5515: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5516: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b551b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b551e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5520: pop edi
        R.esi = (R.pop()) | 0; // 4b5521: pop esi
        R.ebx = (R.pop()) | 0; // 4b5522: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5523: add esp, 0x200
        return R.ret(0); // 4b5529: ret 
      case 0x4b552a:
        R.push(0x9a7200); // 4b552a: push 0x9a7200
        R.push((R.ebx >>> 0)); // 4b552f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5530: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5535: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5538: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b553a: pop edi
        R.esi = (R.pop()) | 0; // 4b553b: pop esi
        R.ebx = (R.pop()) | 0; // 4b553c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b553d: add esp, 0x200
        return R.ret(0); // 4b5543: ret 
      case 0x4b5544:
        R.push(0x9a71e8); // 4b5544: push 0x9a71e8
        R.push((R.ebx >>> 0)); // 4b5549: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b554a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b554f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5552: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5554: pop edi
        R.esi = (R.pop()) | 0; // 4b5555: pop esi
        R.ebx = (R.pop()) | 0; // 4b5556: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5557: add esp, 0x200
        return R.ret(0); // 4b555d: ret 
      case 0x4b555e:
        R.push(0x9a71c8); // 4b555e: push 0x9a71c8
        R.push((R.ebx >>> 0)); // 4b5563: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5564: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5569: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b556c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b556e: pop edi
        R.esi = (R.pop()) | 0; // 4b556f: pop esi
        R.ebx = (R.pop()) | 0; // 4b5570: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5571: add esp, 0x200
        return R.ret(0); // 4b5577: ret 
      case 0x4b5578:
        R.push(0x9a71ac); // 4b5578: push 0x9a71ac
        R.push((R.ebx >>> 0)); // 4b557d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b557e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5583: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5586: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5588: pop edi
        R.esi = (R.pop()) | 0; // 4b5589: pop esi
        R.ebx = (R.pop()) | 0; // 4b558a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b558b: add esp, 0x200
        return R.ret(0); // 4b5591: ret 
      case 0x4b5592:
        R.push(0x9a7190); // 4b5592: push 0x9a7190
        R.push((R.ebx >>> 0)); // 4b5597: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5598: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b559d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b55a0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b55a2: pop edi
        R.esi = (R.pop()) | 0; // 4b55a3: pop esi
        R.ebx = (R.pop()) | 0; // 4b55a4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b55a5: add esp, 0x200
        return R.ret(0); // 4b55ab: ret 
      case 0x4b55ac:
        R.push(0x9a717c); // 4b55ac: push 0x9a717c
        R.push((R.ebx >>> 0)); // 4b55b1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b55b2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b55b7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b55ba: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b55bc: pop edi
        R.esi = (R.pop()) | 0; // 4b55bd: pop esi
        R.ebx = (R.pop()) | 0; // 4b55be: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b55bf: add esp, 0x200
        return R.ret(0); // 4b55c5: ret 
      case 0x4b55c6:
        R.push(0x9a7160); // 4b55c6: push 0x9a7160
        R.push((R.ebx >>> 0)); // 4b55cb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b55cc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b55d1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b55d4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b55d6: pop edi
        R.esi = (R.pop()) | 0; // 4b55d7: pop esi
        R.ebx = (R.pop()) | 0; // 4b55d8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b55d9: add esp, 0x200
        return R.ret(0); // 4b55df: ret 
      case 0x4b55e0:
        R.push(0x9a7140); // 4b55e0: push 0x9a7140
        R.push((R.ebx >>> 0)); // 4b55e5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b55e6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b55eb: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b55ee: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b55f0: pop edi
        R.esi = (R.pop()) | 0; // 4b55f1: pop esi
        R.ebx = (R.pop()) | 0; // 4b55f2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b55f3: add esp, 0x200
        return R.ret(0); // 4b55f9: ret 
      case 0x4b55fa:
        R.push(0x9a7124); // 4b55fa: push 0x9a7124
        R.push((R.ebx >>> 0)); // 4b55ff: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5600: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5605: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5608: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b560a: pop edi
        R.esi = (R.pop()) | 0; // 4b560b: pop esi
        R.ebx = (R.pop()) | 0; // 4b560c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b560d: add esp, 0x200
        return R.ret(0); // 4b5613: ret 
      case 0x4b5614:
        R.push(0x9a7104); // 4b5614: push 0x9a7104
        R.push((R.ebx >>> 0)); // 4b5619: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b561a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b561f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5622: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5624: pop edi
        R.esi = (R.pop()) | 0; // 4b5625: pop esi
        R.ebx = (R.pop()) | 0; // 4b5626: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5627: add esp, 0x200
        return R.ret(0); // 4b562d: ret 
      case 0x4b562e:
        R.push(0x9a70f4); // 4b562e: push 0x9a70f4
        R.push((R.ebx >>> 0)); // 4b5633: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5634: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5639: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b563c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b563e: pop edi
        R.esi = (R.pop()) | 0; // 4b563f: pop esi
        R.ebx = (R.pop()) | 0; // 4b5640: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5641: add esp, 0x200
        return R.ret(0); // 4b5647: ret 
      case 0x4b5648:
        R.push(0x9a70d8); // 4b5648: push 0x9a70d8
        R.push((R.ebx >>> 0)); // 4b564d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b564e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5653: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5656: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5658: pop edi
        R.esi = (R.pop()) | 0; // 4b5659: pop esi
        R.ebx = (R.pop()) | 0; // 4b565a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b565b: add esp, 0x200
        return R.ret(0); // 4b5661: ret 
      case 0x4b5662:
        R.push(0x9a70bc); // 4b5662: push 0x9a70bc
        R.push((R.ebx >>> 0)); // 4b5667: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5668: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b566d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5670: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5672: pop edi
        R.esi = (R.pop()) | 0; // 4b5673: pop esi
        R.ebx = (R.pop()) | 0; // 4b5674: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5675: add esp, 0x200
        return R.ret(0); // 4b567b: ret 
      case 0x4b567c:
        R.push(0x9a70a4); // 4b567c: push 0x9a70a4
        R.push((R.ebx >>> 0)); // 4b5681: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5682: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5687: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b568a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b568c: pop edi
        R.esi = (R.pop()) | 0; // 4b568d: pop esi
        R.ebx = (R.pop()) | 0; // 4b568e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b568f: add esp, 0x200
        return R.ret(0); // 4b5695: ret 
      case 0x4b5696:
        R.push(0x9a7080); // 4b5696: push 0x9a7080
        R.push((R.ebx >>> 0)); // 4b569b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b569c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b56a1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b56a4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b56a6: pop edi
        R.esi = (R.pop()) | 0; // 4b56a7: pop esi
        R.ebx = (R.pop()) | 0; // 4b56a8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b56a9: add esp, 0x200
        return R.ret(0); // 4b56af: ret 
      case 0x4b56b0:
        R.push(0x9a705c); // 4b56b0: push 0x9a705c
        R.push((R.ebx >>> 0)); // 4b56b5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b56b6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b56bb: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b56be: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b56c0: pop edi
        R.esi = (R.pop()) | 0; // 4b56c1: pop esi
        R.ebx = (R.pop()) | 0; // 4b56c2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b56c3: add esp, 0x200
        return R.ret(0); // 4b56c9: ret 
      case 0x4b56ca:
        R.push(0x9a7044); // 4b56ca: push 0x9a7044
        R.push((R.ebx >>> 0)); // 4b56cf: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b56d0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b56d5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b56d8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b56da: pop edi
        R.esi = (R.pop()) | 0; // 4b56db: pop esi
        R.ebx = (R.pop()) | 0; // 4b56dc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b56dd: add esp, 0x200
        return R.ret(0); // 4b56e3: ret 
      case 0x4b56e4:
        R.push(0x9a7020); // 4b56e4: push 0x9a7020
        R.push((R.ebx >>> 0)); // 4b56e9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b56ea: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b56ef: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b56f2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b56f4: pop edi
        R.esi = (R.pop()) | 0; // 4b56f5: pop esi
        R.ebx = (R.pop()) | 0; // 4b56f6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b56f7: add esp, 0x200
        return R.ret(0); // 4b56fd: ret 
      case 0x4b56fe:
        R.push(0x9a6ffc); // 4b56fe: push 0x9a6ffc
        R.push((R.ebx >>> 0)); // 4b5703: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5704: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5709: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b570c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b570e: pop edi
        R.esi = (R.pop()) | 0; // 4b570f: pop esi
        R.ebx = (R.pop()) | 0; // 4b5710: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5711: add esp, 0x200
        return R.ret(0); // 4b5717: ret 
      case 0x4b5718:
        R.push(0x9a6fe4); // 4b5718: push 0x9a6fe4
        R.push((R.ebx >>> 0)); // 4b571d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b571e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5723: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5726: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5728: pop edi
        R.esi = (R.pop()) | 0; // 4b5729: pop esi
        R.ebx = (R.pop()) | 0; // 4b572a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b572b: add esp, 0x200
        return R.ret(0); // 4b5731: ret 
      case 0x4b5732:
        R.push(0x9a6fc0); // 4b5732: push 0x9a6fc0
        R.push((R.ebx >>> 0)); // 4b5737: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5738: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b573d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5740: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5742: pop edi
        R.esi = (R.pop()) | 0; // 4b5743: pop esi
        R.ebx = (R.pop()) | 0; // 4b5744: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5745: add esp, 0x200
        return R.ret(0); // 4b574b: ret 
      case 0x4b574c:
        R.push(0x9a6f9c); // 4b574c: push 0x9a6f9c
        R.push((R.ebx >>> 0)); // 4b5751: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5752: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5757: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b575a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b575c: pop edi
        R.esi = (R.pop()) | 0; // 4b575d: pop esi
        R.ebx = (R.pop()) | 0; // 4b575e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b575f: add esp, 0x200
        return R.ret(0); // 4b5765: ret 
      case 0x4b5766:
        R.push(0x9a6f90); // 4b5766: push 0x9a6f90
        R.push((R.ebx >>> 0)); // 4b576b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b576c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5771: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5774: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5776: pop edi
        R.esi = (R.pop()) | 0; // 4b5777: pop esi
        R.ebx = (R.pop()) | 0; // 4b5778: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5779: add esp, 0x200
        return R.ret(0); // 4b577f: ret 
      case 0x4b5780:
        R.push(0x9a6f7c); // 4b5780: push 0x9a6f7c
        R.push((R.ebx >>> 0)); // 4b5785: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5786: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b578b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b578e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5790: pop edi
        R.esi = (R.pop()) | 0; // 4b5791: pop esi
        R.ebx = (R.pop()) | 0; // 4b5792: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5793: add esp, 0x200
        return R.ret(0); // 4b5799: ret 
      case 0x4b579a:
        R.push(0x9a6f64); // 4b579a: push 0x9a6f64
        R.push((R.ebx >>> 0)); // 4b579f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b57a0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b57a5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b57a8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b57aa: pop edi
        R.esi = (R.pop()) | 0; // 4b57ab: pop esi
        R.ebx = (R.pop()) | 0; // 4b57ac: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b57ad: add esp, 0x200
        return R.ret(0); // 4b57b3: ret 
      case 0x4b57b4:
        R.push(0x9a6f58); // 4b57b4: push 0x9a6f58
        R.push((R.ebx >>> 0)); // 4b57b9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b57ba: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b57bf: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b57c2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b57c4: pop edi
        R.esi = (R.pop()) | 0; // 4b57c5: pop esi
        R.ebx = (R.pop()) | 0; // 4b57c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b57c7: add esp, 0x200
        return R.ret(0); // 4b57cd: ret 
      case 0x4b57ce:
        R.push(0x9a6f44); // 4b57ce: push 0x9a6f44
        R.push((R.ebx >>> 0)); // 4b57d3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b57d4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b57d9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b57dc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b57de: pop edi
        R.esi = (R.pop()) | 0; // 4b57df: pop esi
        R.ebx = (R.pop()) | 0; // 4b57e0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b57e1: add esp, 0x200
        return R.ret(0); // 4b57e7: ret 
      case 0x4b57e8:
        R.push(0x9a6f2c); // 4b57e8: push 0x9a6f2c
        R.push((R.ebx >>> 0)); // 4b57ed: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b57ee: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b57f3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b57f6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b57f8: pop edi
        R.esi = (R.pop()) | 0; // 4b57f9: pop esi
        R.ebx = (R.pop()) | 0; // 4b57fa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b57fb: add esp, 0x200
        return R.ret(0); // 4b5801: ret 
      case 0x4b5802:
        R.push(0x9a6f1c); // 4b5802: push 0x9a6f1c
        R.push((R.ebx >>> 0)); // 4b5807: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5808: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b580d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5810: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5812: pop edi
        R.esi = (R.pop()) | 0; // 4b5813: pop esi
        R.ebx = (R.pop()) | 0; // 4b5814: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5815: add esp, 0x200
        return R.ret(0); // 4b581b: ret 
      case 0x4b581c:
        R.push(0x9a6f08); // 4b581c: push 0x9a6f08
        R.push((R.ebx >>> 0)); // 4b5821: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5822: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5827: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b582a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b582c: pop edi
        R.esi = (R.pop()) | 0; // 4b582d: pop esi
        R.ebx = (R.pop()) | 0; // 4b582e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b582f: add esp, 0x200
        return R.ret(0); // 4b5835: ret 
      case 0x4b5836:
        R.push(0x9a6eec); // 4b5836: push 0x9a6eec
        R.push((R.ebx >>> 0)); // 4b583b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b583c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5841: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5844: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5846: pop edi
        R.esi = (R.pop()) | 0; // 4b5847: pop esi
        R.ebx = (R.pop()) | 0; // 4b5848: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5849: add esp, 0x200
        return R.ret(0); // 4b584f: ret 
      case 0x4b5850:
        R.push(0x9a6ecc); // 4b5850: push 0x9a6ecc
        R.push((R.ebx >>> 0)); // 4b5855: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5856: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b585b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b585e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5860: pop edi
        R.esi = (R.pop()) | 0; // 4b5861: pop esi
        R.ebx = (R.pop()) | 0; // 4b5862: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5863: add esp, 0x200
        return R.ret(0); // 4b5869: ret 
      case 0x4b586a:
        R.push(0x9a6eb8); // 4b586a: push 0x9a6eb8
        R.push((R.ebx >>> 0)); // 4b586f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5870: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5875: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5878: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b587a: pop edi
        R.esi = (R.pop()) | 0; // 4b587b: pop esi
        R.ebx = (R.pop()) | 0; // 4b587c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b587d: add esp, 0x200
        return R.ret(0); // 4b5883: ret 
      case 0x4b5884:
        R.push(0x9a6e9c); // 4b5884: push 0x9a6e9c
        R.push((R.ebx >>> 0)); // 4b5889: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b588a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b588f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5892: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5894: pop edi
        R.esi = (R.pop()) | 0; // 4b5895: pop esi
        R.ebx = (R.pop()) | 0; // 4b5896: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5897: add esp, 0x200
        return R.ret(0); // 4b589d: ret 
      case 0x4b589e:
        R.push(0x9a6e80); // 4b589e: push 0x9a6e80
        R.push((R.ebx >>> 0)); // 4b58a3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b58a4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b58a9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b58ac: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b58ae: pop edi
        R.esi = (R.pop()) | 0; // 4b58af: pop esi
        R.ebx = (R.pop()) | 0; // 4b58b0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b58b1: add esp, 0x200
        return R.ret(0); // 4b58b7: ret 
      case 0x4b58b8:
        R.push(0x9a6e6c); // 4b58b8: push 0x9a6e6c
        R.push((R.ebx >>> 0)); // 4b58bd: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b58be: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b58c3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b58c6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b58c8: pop edi
        R.esi = (R.pop()) | 0; // 4b58c9: pop esi
        R.ebx = (R.pop()) | 0; // 4b58ca: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b58cb: add esp, 0x200
        return R.ret(0); // 4b58d1: ret 
      case 0x4b58d2:
        R.push(0x9a6e50); // 4b58d2: push 0x9a6e50
        R.push((R.ebx >>> 0)); // 4b58d7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b58d8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b58dd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b58e0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b58e2: pop edi
        R.esi = (R.pop()) | 0; // 4b58e3: pop esi
        R.ebx = (R.pop()) | 0; // 4b58e4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b58e5: add esp, 0x200
        return R.ret(0); // 4b58eb: ret 
      case 0x4b58ec:
        R.push(0x9a6e34); // 4b58ec: push 0x9a6e34
        R.push((R.ebx >>> 0)); // 4b58f1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b58f2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b58f7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b58fa: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b58fc: pop edi
        R.esi = (R.pop()) | 0; // 4b58fd: pop esi
        R.ebx = (R.pop()) | 0; // 4b58fe: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b58ff: add esp, 0x200
        return R.ret(0); // 4b5905: ret 
      case 0x4b5906:
        R.push(0x9a6e20); // 4b5906: push 0x9a6e20
        R.push((R.ebx >>> 0)); // 4b590b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b590c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5911: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5914: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5916: pop edi
        R.esi = (R.pop()) | 0; // 4b5917: pop esi
        R.ebx = (R.pop()) | 0; // 4b5918: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5919: add esp, 0x200
        return R.ret(0); // 4b591f: ret 
      case 0x4b5920:
        R.push(0x9a6e04); // 4b5920: push 0x9a6e04
        R.push((R.ebx >>> 0)); // 4b5925: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5926: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b592b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b592e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5930: pop edi
        R.esi = (R.pop()) | 0; // 4b5931: pop esi
        R.ebx = (R.pop()) | 0; // 4b5932: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5933: add esp, 0x200
        return R.ret(0); // 4b5939: ret 
      case 0x4b593a:
        R.push(0x9a6de4); // 4b593a: push 0x9a6de4
        R.push((R.ebx >>> 0)); // 4b593f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5940: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5945: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5948: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b594a: pop edi
        R.esi = (R.pop()) | 0; // 4b594b: pop esi
        R.ebx = (R.pop()) | 0; // 4b594c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b594d: add esp, 0x200
        return R.ret(0); // 4b5953: ret 
      case 0x4b5954:
        R.push(0x9a6dd8); // 4b5954: push 0x9a6dd8
        R.push((R.ebx >>> 0)); // 4b5959: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b595a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b595f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5962: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5964: pop edi
        R.esi = (R.pop()) | 0; // 4b5965: pop esi
        R.ebx = (R.pop()) | 0; // 4b5966: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5967: add esp, 0x200
        return R.ret(0); // 4b596d: ret 
      case 0x4b596e:
        R.push(0x9a6dc0); // 4b596e: push 0x9a6dc0
        R.push((R.ebx >>> 0)); // 4b5973: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5974: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5979: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b597c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b597e: pop edi
        R.esi = (R.pop()) | 0; // 4b597f: pop esi
        R.ebx = (R.pop()) | 0; // 4b5980: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5981: add esp, 0x200
        return R.ret(0); // 4b5987: ret 
      case 0x4b5988:
        R.push(0x9a6da8); // 4b5988: push 0x9a6da8
        R.push((R.ebx >>> 0)); // 4b598d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b598e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5993: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5996: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5998: pop edi
        R.esi = (R.pop()) | 0; // 4b5999: pop esi
        R.ebx = (R.pop()) | 0; // 4b599a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b599b: add esp, 0x200
        return R.ret(0); // 4b59a1: ret 
      case 0x4b59a2:
        R.push(0x9a6d94); // 4b59a2: push 0x9a6d94
        R.push((R.ebx >>> 0)); // 4b59a7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b59a8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b59ad: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b59b0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b59b2: pop edi
        R.esi = (R.pop()) | 0; // 4b59b3: pop esi
        R.ebx = (R.pop()) | 0; // 4b59b4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b59b5: add esp, 0x200
        return R.ret(0); // 4b59bb: ret 
      case 0x4b59bc:
        R.push(0x9a6d78); // 4b59bc: push 0x9a6d78
        R.push((R.ebx >>> 0)); // 4b59c1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b59c2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b59c7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b59ca: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b59cc: pop edi
        R.esi = (R.pop()) | 0; // 4b59cd: pop esi
        R.ebx = (R.pop()) | 0; // 4b59ce: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b59cf: add esp, 0x200
        return R.ret(0); // 4b59d5: ret 
      case 0x4b59d6:
        R.push(0x9a6d58); // 4b59d6: push 0x9a6d58
        R.push((R.ebx >>> 0)); // 4b59db: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b59dc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b59e1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b59e4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b59e6: pop edi
        R.esi = (R.pop()) | 0; // 4b59e7: pop esi
        R.ebx = (R.pop()) | 0; // 4b59e8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b59e9: add esp, 0x200
        return R.ret(0); // 4b59ef: ret 
      case 0x4b59f0:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3fc, 16); // 4b59f0: cmp ax, 0x3fc
        if (!R.cL) { pc = 0x4b5c1b; continue; } // 4b59f4: jge 0x4b5c1b
        pc = 0x4b59fa; continue;
      case 0x4b59fa:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b59fa: movsx ecx, ax
        R.eax = (((R.ecx + -0x3e8) | 0)) | 0; // 4b59fd: lea eax, [ecx - 0x3e8]
        R.sub((R.eax >>> 0), 0x13, 32); // 4b5a03: cmp eax, 0x13
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b5a06: ja 0x4b94bd
        pc = 0x4b5a0c; continue;
      case 0x4b5a0c:
        pc = [0x4b5a13, 0x4b5a2d, 0x4b5a47, 0x4b5a61, 0x4b5a7b, 0x4b5a95, 0x4b5aaf, 0x4b5ac9, 0x4b5ae3, 0x4b5afd, 0x4b5b17, 0x4b5b31, 0x4b5b4b, 0x4b5b65, 0x4b5b7f, 0x4b5b99, 0x4b5bb3, 0x4b5bcd, 0x4b5be7, 0x4b5c01][R.eax >>> 0]; continue; // 4b5a0c: jmp dword ptr [eax*4 + 0x4b9968]
      case 0x4b5a13:
        R.push(0x9a6d50); // 4b5a13: push 0x9a6d50
        R.push((R.ebx >>> 0)); // 4b5a18: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5a19: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5a1e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5a21: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5a23: pop edi
        R.esi = (R.pop()) | 0; // 4b5a24: pop esi
        R.ebx = (R.pop()) | 0; // 4b5a25: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5a26: add esp, 0x200
        return R.ret(0); // 4b5a2c: ret 
      case 0x4b5a2d:
        R.push(0x9a6d48); // 4b5a2d: push 0x9a6d48
        R.push((R.ebx >>> 0)); // 4b5a32: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5a33: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5a38: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5a3b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5a3d: pop edi
        R.esi = (R.pop()) | 0; // 4b5a3e: pop esi
        R.ebx = (R.pop()) | 0; // 4b5a3f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5a40: add esp, 0x200
        return R.ret(0); // 4b5a46: ret 
      case 0x4b5a47:
        R.push(0x9a6d40); // 4b5a47: push 0x9a6d40
        R.push((R.ebx >>> 0)); // 4b5a4c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5a4d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5a52: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5a55: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5a57: pop edi
        R.esi = (R.pop()) | 0; // 4b5a58: pop esi
        R.ebx = (R.pop()) | 0; // 4b5a59: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5a5a: add esp, 0x200
        return R.ret(0); // 4b5a60: ret 
      case 0x4b5a61:
        R.push(0x9a6d38); // 4b5a61: push 0x9a6d38
        R.push((R.ebx >>> 0)); // 4b5a66: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5a67: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5a6c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5a6f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5a71: pop edi
        R.esi = (R.pop()) | 0; // 4b5a72: pop esi
        R.ebx = (R.pop()) | 0; // 4b5a73: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5a74: add esp, 0x200
        return R.ret(0); // 4b5a7a: ret 
      case 0x4b5a7b:
        R.push(0x9a6d30); // 4b5a7b: push 0x9a6d30
        R.push((R.ebx >>> 0)); // 4b5a80: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5a81: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5a86: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5a89: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5a8b: pop edi
        R.esi = (R.pop()) | 0; // 4b5a8c: pop esi
        R.ebx = (R.pop()) | 0; // 4b5a8d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5a8e: add esp, 0x200
        return R.ret(0); // 4b5a94: ret 
      case 0x4b5a95:
        R.push(0x9a6d28); // 4b5a95: push 0x9a6d28
        R.push((R.ebx >>> 0)); // 4b5a9a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5a9b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5aa0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5aa3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5aa5: pop edi
        R.esi = (R.pop()) | 0; // 4b5aa6: pop esi
        R.ebx = (R.pop()) | 0; // 4b5aa7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5aa8: add esp, 0x200
        return R.ret(0); // 4b5aae: ret 
      case 0x4b5aaf:
        R.push(0x9a6d20); // 4b5aaf: push 0x9a6d20
        R.push((R.ebx >>> 0)); // 4b5ab4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5ab5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5aba: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5abd: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5abf: pop edi
        R.esi = (R.pop()) | 0; // 4b5ac0: pop esi
        R.ebx = (R.pop()) | 0; // 4b5ac1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5ac2: add esp, 0x200
        return R.ret(0); // 4b5ac8: ret 
      case 0x4b5ac9:
        R.push(0x9a6d18); // 4b5ac9: push 0x9a6d18
        R.push((R.ebx >>> 0)); // 4b5ace: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5acf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5ad4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5ad7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5ad9: pop edi
        R.esi = (R.pop()) | 0; // 4b5ada: pop esi
        R.ebx = (R.pop()) | 0; // 4b5adb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5adc: add esp, 0x200
        return R.ret(0); // 4b5ae2: ret 
      case 0x4b5ae3:
        R.push(0x9a6d10); // 4b5ae3: push 0x9a6d10
        R.push((R.ebx >>> 0)); // 4b5ae8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5ae9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5aee: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5af1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5af3: pop edi
        R.esi = (R.pop()) | 0; // 4b5af4: pop esi
        R.ebx = (R.pop()) | 0; // 4b5af5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5af6: add esp, 0x200
        return R.ret(0); // 4b5afc: ret 
      case 0x4b5afd:
        R.push(0x9a6d04); // 4b5afd: push 0x9a6d04
        R.push((R.ebx >>> 0)); // 4b5b02: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5b03: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5b08: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5b0b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5b0d: pop edi
        R.esi = (R.pop()) | 0; // 4b5b0e: pop esi
        R.ebx = (R.pop()) | 0; // 4b5b0f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5b10: add esp, 0x200
        return R.ret(0); // 4b5b16: ret 
      case 0x4b5b17:
        R.push(0x9a6cf8); // 4b5b17: push 0x9a6cf8
        R.push((R.ebx >>> 0)); // 4b5b1c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5b1d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5b22: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5b25: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5b27: pop edi
        R.esi = (R.pop()) | 0; // 4b5b28: pop esi
        R.ebx = (R.pop()) | 0; // 4b5b29: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5b2a: add esp, 0x200
        return R.ret(0); // 4b5b30: ret 
      case 0x4b5b31:
        R.push(0x9a6cec); // 4b5b31: push 0x9a6cec
        R.push((R.ebx >>> 0)); // 4b5b36: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5b37: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5b3c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5b3f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5b41: pop edi
        R.esi = (R.pop()) | 0; // 4b5b42: pop esi
        R.ebx = (R.pop()) | 0; // 4b5b43: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5b44: add esp, 0x200
        return R.ret(0); // 4b5b4a: ret 
      case 0x4b5b4b:
        R.push(0x9a6ce0); // 4b5b4b: push 0x9a6ce0
        R.push((R.ebx >>> 0)); // 4b5b50: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5b51: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5b56: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5b59: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5b5b: pop edi
        R.esi = (R.pop()) | 0; // 4b5b5c: pop esi
        R.ebx = (R.pop()) | 0; // 4b5b5d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5b5e: add esp, 0x200
        return R.ret(0); // 4b5b64: ret 
      case 0x4b5b65:
        R.push(0x9a6cd4); // 4b5b65: push 0x9a6cd4
        R.push((R.ebx >>> 0)); // 4b5b6a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5b6b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5b70: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5b73: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5b75: pop edi
        R.esi = (R.pop()) | 0; // 4b5b76: pop esi
        R.ebx = (R.pop()) | 0; // 4b5b77: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5b78: add esp, 0x200
        return R.ret(0); // 4b5b7e: ret 
      case 0x4b5b7f:
        R.push(0x9a6cc8); // 4b5b7f: push 0x9a6cc8
        R.push((R.ebx >>> 0)); // 4b5b84: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5b85: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5b8a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5b8d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5b8f: pop edi
        R.esi = (R.pop()) | 0; // 4b5b90: pop esi
        R.ebx = (R.pop()) | 0; // 4b5b91: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5b92: add esp, 0x200
        return R.ret(0); // 4b5b98: ret 
      case 0x4b5b99:
        R.push(0x9a6cbc); // 4b5b99: push 0x9a6cbc
        R.push((R.ebx >>> 0)); // 4b5b9e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5b9f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5ba4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5ba7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5ba9: pop edi
        R.esi = (R.pop()) | 0; // 4b5baa: pop esi
        R.ebx = (R.pop()) | 0; // 4b5bab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5bac: add esp, 0x200
        return R.ret(0); // 4b5bb2: ret 
      case 0x4b5bb3:
        R.push(0x9a6cb0); // 4b5bb3: push 0x9a6cb0
        R.push((R.ebx >>> 0)); // 4b5bb8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5bb9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5bbe: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5bc1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5bc3: pop edi
        R.esi = (R.pop()) | 0; // 4b5bc4: pop esi
        R.ebx = (R.pop()) | 0; // 4b5bc5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5bc6: add esp, 0x200
        return R.ret(0); // 4b5bcc: ret 
      case 0x4b5bcd:
        R.push(0x9a6ca4); // 4b5bcd: push 0x9a6ca4
        R.push((R.ebx >>> 0)); // 4b5bd2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5bd3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5bd8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5bdb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5bdd: pop edi
        R.esi = (R.pop()) | 0; // 4b5bde: pop esi
        R.ebx = (R.pop()) | 0; // 4b5bdf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5be0: add esp, 0x200
        return R.ret(0); // 4b5be6: ret 
      case 0x4b5be7:
        R.push(0x9a6c98); // 4b5be7: push 0x9a6c98
        R.push((R.ebx >>> 0)); // 4b5bec: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5bed: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5bf2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5bf5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5bf7: pop edi
        R.esi = (R.pop()) | 0; // 4b5bf8: pop esi
        R.ebx = (R.pop()) | 0; // 4b5bf9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5bfa: add esp, 0x200
        return R.ret(0); // 4b5c00: ret 
      case 0x4b5c01:
        R.push(0x9a6c8c); // 4b5c01: push 0x9a6c8c
        R.push((R.ebx >>> 0)); // 4b5c06: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5c07: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5c0c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5c0f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5c11: pop edi
        R.esi = (R.pop()) | 0; // 4b5c12: pop esi
        R.ebx = (R.pop()) | 0; // 4b5c13: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5c14: add esp, 0x200
        return R.ret(0); // 4b5c1a: ret 
      case 0x4b5c1b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x40c, 16); // 4b5c1b: cmp ax, 0x40c
        if (!R.cL) { pc = 0x4b5dde; continue; } // 4b5c1f: jge 0x4b5dde
        pc = 0x4b5c25; continue;
      case 0x4b5c25:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b5c25: movsx ecx, ax
        R.eax = (((R.ecx + -0x3fc) | 0)) | 0; // 4b5c28: lea eax, [ecx - 0x3fc]
        R.sub((R.eax >>> 0), 0xf, 32); // 4b5c2e: cmp eax, 0xf
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b5c31: ja 0x4b94bd
        pc = 0x4b5c37; continue;
      case 0x4b5c37:
        pc = [0x4b5c3e, 0x4b5c58, 0x4b5c72, 0x4b5c8c, 0x4b5ca6, 0x4b5cc0, 0x4b5cda, 0x4b5cf4, 0x4b5d0e, 0x4b5d28, 0x4b5d42, 0x4b5d5c, 0x4b5d76, 0x4b5d90, 0x4b5daa, 0x4b5dc4][R.eax >>> 0]; continue; // 4b5c37: jmp dword ptr [eax*4 + 0x4b99b8]
      case 0x4b5c3e:
        R.push(0x9a6c78); // 4b5c3e: push 0x9a6c78
        R.push((R.ebx >>> 0)); // 4b5c43: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5c44: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5c49: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5c4c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5c4e: pop edi
        R.esi = (R.pop()) | 0; // 4b5c4f: pop esi
        R.ebx = (R.pop()) | 0; // 4b5c50: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5c51: add esp, 0x200
        return R.ret(0); // 4b5c57: ret 
      case 0x4b5c58:
        R.push(0x9a6c64); // 4b5c58: push 0x9a6c64
        R.push((R.ebx >>> 0)); // 4b5c5d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5c5e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5c63: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5c66: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5c68: pop edi
        R.esi = (R.pop()) | 0; // 4b5c69: pop esi
        R.ebx = (R.pop()) | 0; // 4b5c6a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5c6b: add esp, 0x200
        return R.ret(0); // 4b5c71: ret 
      case 0x4b5c72:
        R.push(0x9a6c50); // 4b5c72: push 0x9a6c50
        R.push((R.ebx >>> 0)); // 4b5c77: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5c78: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5c7d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5c80: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5c82: pop edi
        R.esi = (R.pop()) | 0; // 4b5c83: pop esi
        R.ebx = (R.pop()) | 0; // 4b5c84: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5c85: add esp, 0x200
        return R.ret(0); // 4b5c8b: ret 
      case 0x4b5c8c:
        R.push(0x9a6c3c); // 4b5c8c: push 0x9a6c3c
        R.push((R.ebx >>> 0)); // 4b5c91: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5c92: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5c97: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5c9a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5c9c: pop edi
        R.esi = (R.pop()) | 0; // 4b5c9d: pop esi
        R.ebx = (R.pop()) | 0; // 4b5c9e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5c9f: add esp, 0x200
        return R.ret(0); // 4b5ca5: ret 
      case 0x4b5ca6:
        R.push(0x9a6c28); // 4b5ca6: push 0x9a6c28
        R.push((R.ebx >>> 0)); // 4b5cab: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5cac: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5cb1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5cb4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5cb6: pop edi
        R.esi = (R.pop()) | 0; // 4b5cb7: pop esi
        R.ebx = (R.pop()) | 0; // 4b5cb8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5cb9: add esp, 0x200
        return R.ret(0); // 4b5cbf: ret 
      case 0x4b5cc0:
        R.push(0x9a6c14); // 4b5cc0: push 0x9a6c14
        R.push((R.ebx >>> 0)); // 4b5cc5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5cc6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5ccb: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5cce: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5cd0: pop edi
        R.esi = (R.pop()) | 0; // 4b5cd1: pop esi
        R.ebx = (R.pop()) | 0; // 4b5cd2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5cd3: add esp, 0x200
        return R.ret(0); // 4b5cd9: ret 
      case 0x4b5cda:
        R.push(0x9a6c00); // 4b5cda: push 0x9a6c00
        R.push((R.ebx >>> 0)); // 4b5cdf: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5ce0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5ce5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5ce8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5cea: pop edi
        R.esi = (R.pop()) | 0; // 4b5ceb: pop esi
        R.ebx = (R.pop()) | 0; // 4b5cec: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5ced: add esp, 0x200
        return R.ret(0); // 4b5cf3: ret 
      case 0x4b5cf4:
        R.push(0x9a6bec); // 4b5cf4: push 0x9a6bec
        R.push((R.ebx >>> 0)); // 4b5cf9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5cfa: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5cff: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5d02: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5d04: pop edi
        R.esi = (R.pop()) | 0; // 4b5d05: pop esi
        R.ebx = (R.pop()) | 0; // 4b5d06: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5d07: add esp, 0x200
        return R.ret(0); // 4b5d0d: ret 
      case 0x4b5d0e:
        R.push(0x9a6bd8); // 4b5d0e: push 0x9a6bd8
        R.push((R.ebx >>> 0)); // 4b5d13: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5d14: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5d19: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5d1c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5d1e: pop edi
        R.esi = (R.pop()) | 0; // 4b5d1f: pop esi
        R.ebx = (R.pop()) | 0; // 4b5d20: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5d21: add esp, 0x200
        return R.ret(0); // 4b5d27: ret 
      case 0x4b5d28:
        R.push(0x9a6bc4); // 4b5d28: push 0x9a6bc4
        R.push((R.ebx >>> 0)); // 4b5d2d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5d2e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5d33: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5d36: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5d38: pop edi
        R.esi = (R.pop()) | 0; // 4b5d39: pop esi
        R.ebx = (R.pop()) | 0; // 4b5d3a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5d3b: add esp, 0x200
        return R.ret(0); // 4b5d41: ret 
      case 0x4b5d42:
        R.push(0x9a6bac); // 4b5d42: push 0x9a6bac
        R.push((R.ebx >>> 0)); // 4b5d47: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5d48: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5d4d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5d50: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5d52: pop edi
        R.esi = (R.pop()) | 0; // 4b5d53: pop esi
        R.ebx = (R.pop()) | 0; // 4b5d54: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5d55: add esp, 0x200
        return R.ret(0); // 4b5d5b: ret 
      case 0x4b5d5c:
        R.push(0x9a6b94); // 4b5d5c: push 0x9a6b94
        R.push((R.ebx >>> 0)); // 4b5d61: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5d62: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5d67: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5d6a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5d6c: pop edi
        R.esi = (R.pop()) | 0; // 4b5d6d: pop esi
        R.ebx = (R.pop()) | 0; // 4b5d6e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5d6f: add esp, 0x200
        return R.ret(0); // 4b5d75: ret 
      case 0x4b5d76:
        R.push(0x9a6b7c); // 4b5d76: push 0x9a6b7c
        R.push((R.ebx >>> 0)); // 4b5d7b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5d7c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5d81: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5d84: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5d86: pop edi
        R.esi = (R.pop()) | 0; // 4b5d87: pop esi
        R.ebx = (R.pop()) | 0; // 4b5d88: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5d89: add esp, 0x200
        return R.ret(0); // 4b5d8f: ret 
      case 0x4b5d90:
        R.push(0x9a6b64); // 4b5d90: push 0x9a6b64
        R.push((R.ebx >>> 0)); // 4b5d95: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5d96: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5d9b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5d9e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5da0: pop edi
        R.esi = (R.pop()) | 0; // 4b5da1: pop esi
        R.ebx = (R.pop()) | 0; // 4b5da2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5da3: add esp, 0x200
        return R.ret(0); // 4b5da9: ret 
      case 0x4b5daa:
        R.push(0x9a6b4c); // 4b5daa: push 0x9a6b4c
        R.push((R.ebx >>> 0)); // 4b5daf: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5db0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5db5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5db8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5dba: pop edi
        R.esi = (R.pop()) | 0; // 4b5dbb: pop esi
        R.ebx = (R.pop()) | 0; // 4b5dbc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5dbd: add esp, 0x200
        return R.ret(0); // 4b5dc3: ret 
      case 0x4b5dc4:
        R.push(0x9a6b34); // 4b5dc4: push 0x9a6b34
        R.push((R.ebx >>> 0)); // 4b5dc9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5dca: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5dcf: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5dd2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5dd4: pop edi
        R.esi = (R.pop()) | 0; // 4b5dd5: pop esi
        R.ebx = (R.pop()) | 0; // 4b5dd6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5dd7: add esp, 0x200
        return R.ret(0); // 4b5ddd: ret 
      case 0x4b5dde:
        R.sub(((R.eax >>> 0) & 0xffff), 0x418, 16); // 4b5dde: cmp ax, 0x418
        if (!R.cL) { pc = 0x4b5f39; continue; } // 4b5de2: jge 0x4b5f39
        pc = 0x4b5de8; continue;
      case 0x4b5de8:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b5de8: movsx ecx, ax
        R.eax = (((R.ecx + -0x40c) | 0)) | 0; // 4b5deb: lea eax, [ecx - 0x40c]
        R.sub((R.eax >>> 0), 0xb, 32); // 4b5df1: cmp eax, 0xb
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b5df4: ja 0x4b94bd
        pc = 0x4b5dfa; continue;
      case 0x4b5dfa:
        pc = [0x4b5e01, 0x4b5e1b, 0x4b5e35, 0x4b5e4f, 0x4b5e69, 0x4b5e83, 0x4b5e9d, 0x4b5eb7, 0x4b5ed1, 0x4b5eeb, 0x4b5f05, 0x4b5f1f][R.eax >>> 0]; continue; // 4b5dfa: jmp dword ptr [eax*4 + 0x4b99f8]
      case 0x4b5e01:
        R.push(0x9a6b20); // 4b5e01: push 0x9a6b20
        R.push((R.ebx >>> 0)); // 4b5e06: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5e07: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5e0c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5e0f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5e11: pop edi
        R.esi = (R.pop()) | 0; // 4b5e12: pop esi
        R.ebx = (R.pop()) | 0; // 4b5e13: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5e14: add esp, 0x200
        return R.ret(0); // 4b5e1a: ret 
      case 0x4b5e1b:
        R.push(0x9a6b0c); // 4b5e1b: push 0x9a6b0c
        R.push((R.ebx >>> 0)); // 4b5e20: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5e21: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5e26: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5e29: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5e2b: pop edi
        R.esi = (R.pop()) | 0; // 4b5e2c: pop esi
        R.ebx = (R.pop()) | 0; // 4b5e2d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5e2e: add esp, 0x200
        return R.ret(0); // 4b5e34: ret 
      case 0x4b5e35:
        R.push(0x9a6af8); // 4b5e35: push 0x9a6af8
        R.push((R.ebx >>> 0)); // 4b5e3a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5e3b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5e40: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5e43: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5e45: pop edi
        R.esi = (R.pop()) | 0; // 4b5e46: pop esi
        R.ebx = (R.pop()) | 0; // 4b5e47: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5e48: add esp, 0x200
        return R.ret(0); // 4b5e4e: ret 
      case 0x4b5e4f:
        R.push(0x9a6ae8); // 4b5e4f: push 0x9a6ae8
        R.push((R.ebx >>> 0)); // 4b5e54: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5e55: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5e5a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5e5d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5e5f: pop edi
        R.esi = (R.pop()) | 0; // 4b5e60: pop esi
        R.ebx = (R.pop()) | 0; // 4b5e61: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5e62: add esp, 0x200
        return R.ret(0); // 4b5e68: ret 
      case 0x4b5e69:
        R.push(0x9a6ad0); // 4b5e69: push 0x9a6ad0
        R.push((R.ebx >>> 0)); // 4b5e6e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5e6f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5e74: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5e77: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5e79: pop edi
        R.esi = (R.pop()) | 0; // 4b5e7a: pop esi
        R.ebx = (R.pop()) | 0; // 4b5e7b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5e7c: add esp, 0x200
        return R.ret(0); // 4b5e82: ret 
      case 0x4b5e83:
        R.push(0x9a6ab8); // 4b5e83: push 0x9a6ab8
        R.push((R.ebx >>> 0)); // 4b5e88: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5e89: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5e8e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5e91: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5e93: pop edi
        R.esi = (R.pop()) | 0; // 4b5e94: pop esi
        R.ebx = (R.pop()) | 0; // 4b5e95: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5e96: add esp, 0x200
        return R.ret(0); // 4b5e9c: ret 
      case 0x4b5e9d:
        R.push(0x9a6aa0); // 4b5e9d: push 0x9a6aa0
        R.push((R.ebx >>> 0)); // 4b5ea2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5ea3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5ea8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5eab: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5ead: pop edi
        R.esi = (R.pop()) | 0; // 4b5eae: pop esi
        R.ebx = (R.pop()) | 0; // 4b5eaf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5eb0: add esp, 0x200
        return R.ret(0); // 4b5eb6: ret 
      case 0x4b5eb7:
        R.push(0x9a6a8c); // 4b5eb7: push 0x9a6a8c
        R.push((R.ebx >>> 0)); // 4b5ebc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5ebd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5ec2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5ec5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5ec7: pop edi
        R.esi = (R.pop()) | 0; // 4b5ec8: pop esi
        R.ebx = (R.pop()) | 0; // 4b5ec9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5eca: add esp, 0x200
        return R.ret(0); // 4b5ed0: ret 
      case 0x4b5ed1:
        R.push(0x9a6a78); // 4b5ed1: push 0x9a6a78
        R.push((R.ebx >>> 0)); // 4b5ed6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5ed7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5edc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5edf: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5ee1: pop edi
        R.esi = (R.pop()) | 0; // 4b5ee2: pop esi
        R.ebx = (R.pop()) | 0; // 4b5ee3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5ee4: add esp, 0x200
        return R.ret(0); // 4b5eea: ret 
      case 0x4b5eeb:
        R.push(0x9a6a5c); // 4b5eeb: push 0x9a6a5c
        R.push((R.ebx >>> 0)); // 4b5ef0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5ef1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5ef6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5ef9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5efb: pop edi
        R.esi = (R.pop()) | 0; // 4b5efc: pop esi
        R.ebx = (R.pop()) | 0; // 4b5efd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5efe: add esp, 0x200
        return R.ret(0); // 4b5f04: ret 
      case 0x4b5f05:
        R.push(0x9a6a40); // 4b5f05: push 0x9a6a40
        R.push((R.ebx >>> 0)); // 4b5f0a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5f0b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5f10: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5f13: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5f15: pop edi
        R.esi = (R.pop()) | 0; // 4b5f16: pop esi
        R.ebx = (R.pop()) | 0; // 4b5f17: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5f18: add esp, 0x200
        return R.ret(0); // 4b5f1e: ret 
      case 0x4b5f1f:
        R.push(0x9a6a38); // 4b5f1f: push 0x9a6a38
        R.push((R.ebx >>> 0)); // 4b5f24: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5f25: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5f2a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5f2d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5f2f: pop edi
        R.esi = (R.pop()) | 0; // 4b5f30: pop esi
        R.ebx = (R.pop()) | 0; // 4b5f31: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5f32: add esp, 0x200
        return R.ret(0); // 4b5f38: ret 
      case 0x4b5f39:
        R.sub(((R.eax >>> 0) & 0xffff), 0x41f, 16); // 4b5f39: cmp ax, 0x41f
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b5f3d: movsx ecx, ax
        if (!R.cL) { pc = 0x4b6012; continue; } // 4b5f40: jge 0x4b6012
        pc = 0x4b5f46; continue;
      case 0x4b5f46:
        R.eax = (((R.ecx + -0x418) | 0)) | 0; // 4b5f46: lea eax, [ecx - 0x418]
        R.sub((R.eax >>> 0), 0x6, 32); // 4b5f4c: cmp eax, 6
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b5f4f: ja 0x4b94bd
        pc = 0x4b5f55; continue;
      case 0x4b5f55:
        pc = [0x4b5f5c, 0x4b5f76, 0x4b5f90, 0x4b5faa, 0x4b5fc4, 0x4b5fde, 0x4b5ff8][R.eax >>> 0]; continue; // 4b5f55: jmp dword ptr [eax*4 + 0x4b9a28]
      case 0x4b5f5c:
        R.push(0x9a6a28); // 4b5f5c: push 0x9a6a28
        R.push((R.ebx >>> 0)); // 4b5f61: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5f62: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5f67: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5f6a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5f6c: pop edi
        R.esi = (R.pop()) | 0; // 4b5f6d: pop esi
        R.ebx = (R.pop()) | 0; // 4b5f6e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5f6f: add esp, 0x200
        return R.ret(0); // 4b5f75: ret 
      case 0x4b5f76:
        R.push(0x9a6a18); // 4b5f76: push 0x9a6a18
        R.push((R.ebx >>> 0)); // 4b5f7b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5f7c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5f81: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5f84: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5f86: pop edi
        R.esi = (R.pop()) | 0; // 4b5f87: pop esi
        R.ebx = (R.pop()) | 0; // 4b5f88: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5f89: add esp, 0x200
        return R.ret(0); // 4b5f8f: ret 
      case 0x4b5f90:
        R.push(0x9a6a08); // 4b5f90: push 0x9a6a08
        R.push((R.ebx >>> 0)); // 4b5f95: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5f96: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5f9b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5f9e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5fa0: pop edi
        R.esi = (R.pop()) | 0; // 4b5fa1: pop esi
        R.ebx = (R.pop()) | 0; // 4b5fa2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5fa3: add esp, 0x200
        return R.ret(0); // 4b5fa9: ret 
      case 0x4b5faa:
        R.push(0x9a69f8); // 4b5faa: push 0x9a69f8
        R.push((R.ebx >>> 0)); // 4b5faf: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5fb0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5fb5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5fb8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5fba: pop edi
        R.esi = (R.pop()) | 0; // 4b5fbb: pop esi
        R.ebx = (R.pop()) | 0; // 4b5fbc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5fbd: add esp, 0x200
        return R.ret(0); // 4b5fc3: ret 
      case 0x4b5fc4:
        R.push(0x99b800); // 4b5fc4: push 0x99b800
        R.push((R.ebx >>> 0)); // 4b5fc9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5fca: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5fcf: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5fd2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5fd4: pop edi
        R.esi = (R.pop()) | 0; // 4b5fd5: pop esi
        R.ebx = (R.pop()) | 0; // 4b5fd6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5fd7: add esp, 0x200
        return R.ret(0); // 4b5fdd: ret 
      case 0x4b5fde:
        R.push(0x9a69e4); // 4b5fde: push 0x9a69e4
        R.push((R.ebx >>> 0)); // 4b5fe3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5fe4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b5fe9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b5fec: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b5fee: pop edi
        R.esi = (R.pop()) | 0; // 4b5fef: pop esi
        R.ebx = (R.pop()) | 0; // 4b5ff0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b5ff1: add esp, 0x200
        return R.ret(0); // 4b5ff7: ret 
      case 0x4b5ff8:
        R.push(0x9a69d0); // 4b5ff8: push 0x9a69d0
        R.push((R.ebx >>> 0)); // 4b5ffd: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b5ffe: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6003: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6006: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6008: pop edi
        R.esi = (R.pop()) | 0; // 4b6009: pop esi
        R.ebx = (R.pop()) | 0; // 4b600a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b600b: add esp, 0x200
        return R.ret(0); // 4b6011: ret 
      case 0x4b6012:
        R.eax = (((R.ecx + -0x41f) | 0)) | 0; // 4b6012: lea eax, [ecx - 0x41f]
        R.sub((R.eax >>> 0), 0x64, 32); // 4b6018: cmp eax, 0x64
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b601b: ja 0x4b94bd
        pc = 0x4b6021; continue;
      case 0x4b6021:
        pc = [0x4b6028, 0x4b6042, 0x4b605c, 0x4b6076, 0x4b6090, 0x4b60aa, 0x4b60c4, 0x4b60de, 0x4b60f8, 0x4b6112, 0x4b612c, 0x4b6146, 0x4b6160, 0x4b617a, 0x4b6194, 0x4b61ae, 0x4b61c8, 0x4b61e2, 0x4b61fc, 0x4b6216, 0x4b6230, 0x4b624a, 0x4b6264, 0x4b627e, 0x4b6298, 0x4b62b2, 0x4b62cc, 0x4b62e6, 0x4b6300, 0x4b631a, 0x4b6334, 0x4b634e, 0x4b6368, 0x4b6382, 0x4b639c, 0x4b63b6, 0x4b63d0, 0x4b63ea, 0x4b6404, 0x4b641e, 0x4b6438, 0x4b6452, 0x4b646c, 0x4b6486, 0x4b64a0, 0x4b64ba, 0x4b64d4, 0x4b64ee, 0x4b6508, 0x4b6522, 0x4b653c, 0x4b6556, 0x4b6570, 0x4b658a, 0x4b65a4, 0x4b65be, 0x4b65d8, 0x4b65f7, 0x4b6611, 0x4b662b, 0x4b6645, 0x4b665f, 0x4b6679, 0x4b6693, 0x4b66ad, 0x4b66c7, 0x4b66e1, 0x4b66fb, 0x4b5a13, 0x4b5a2d, 0x4b5a47, 0x4b5a61, 0x4b5a7b, 0x4b5a95, 0x4b5aaf, 0x4b5ac9, 0x4b7a1c, 0x4b6570, 0x4b6715, 0x4b672f, 0x4b6749, 0x4b6763, 0x4b677d, 0x4b6797, 0x4b67b1, 0x4b67cb, 0x4b67e5, 0x4b67ff, 0x4b6819, 0x4b6833, 0x4b684d, 0x4b6867, 0x4b6881, 0x4b689b, 0x4b68b5, 0x4b68cf, 0x4b68e9, 0x4b9455, 0x4b946f, 0x4b6903, 0x4b691d][R.eax >>> 0]; continue; // 4b6021: jmp dword ptr [eax*4 + 0x4b9a44]
      case 0x4b6028:
        R.push(0x9a69c8); // 4b6028: push 0x9a69c8
        R.push((R.ebx >>> 0)); // 4b602d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b602e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6033: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6036: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6038: pop edi
        R.esi = (R.pop()) | 0; // 4b6039: pop esi
        R.ebx = (R.pop()) | 0; // 4b603a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b603b: add esp, 0x200
        return R.ret(0); // 4b6041: ret 
      case 0x4b6042:
        R.push(0x9a69c0); // 4b6042: push 0x9a69c0
        R.push((R.ebx >>> 0)); // 4b6047: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6048: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b604d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6050: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6052: pop edi
        R.esi = (R.pop()) | 0; // 4b6053: pop esi
        R.ebx = (R.pop()) | 0; // 4b6054: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6055: add esp, 0x200
        return R.ret(0); // 4b605b: ret 
      case 0x4b605c:
        R.push(0x9a69b8); // 4b605c: push 0x9a69b8
        R.push((R.ebx >>> 0)); // 4b6061: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6062: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6067: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b606a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b606c: pop edi
        R.esi = (R.pop()) | 0; // 4b606d: pop esi
        R.ebx = (R.pop()) | 0; // 4b606e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b606f: add esp, 0x200
        return R.ret(0); // 4b6075: ret 
      case 0x4b6076:
        R.push(0x9a69b0); // 4b6076: push 0x9a69b0
        R.push((R.ebx >>> 0)); // 4b607b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b607c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6081: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6084: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6086: pop edi
        R.esi = (R.pop()) | 0; // 4b6087: pop esi
        R.ebx = (R.pop()) | 0; // 4b6088: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6089: add esp, 0x200
        return R.ret(0); // 4b608f: ret 
      case 0x4b6090:
        R.push(0x9a69a8); // 4b6090: push 0x9a69a8
        R.push((R.ebx >>> 0)); // 4b6095: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6096: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b609b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b609e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b60a0: pop edi
        R.esi = (R.pop()) | 0; // 4b60a1: pop esi
        R.ebx = (R.pop()) | 0; // 4b60a2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b60a3: add esp, 0x200
        return R.ret(0); // 4b60a9: ret 
      case 0x4b60aa:
        R.push(0x9a69a0); // 4b60aa: push 0x9a69a0
        R.push((R.ebx >>> 0)); // 4b60af: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b60b0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b60b5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b60b8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b60ba: pop edi
        R.esi = (R.pop()) | 0; // 4b60bb: pop esi
        R.ebx = (R.pop()) | 0; // 4b60bc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b60bd: add esp, 0x200
        return R.ret(0); // 4b60c3: ret 
      case 0x4b60c4:
        R.push(0x9a6998); // 4b60c4: push 0x9a6998
        R.push((R.ebx >>> 0)); // 4b60c9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b60ca: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b60cf: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b60d2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b60d4: pop edi
        R.esi = (R.pop()) | 0; // 4b60d5: pop esi
        R.ebx = (R.pop()) | 0; // 4b60d6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b60d7: add esp, 0x200
        return R.ret(0); // 4b60dd: ret 
      case 0x4b60de:
        R.push(0x9a6990); // 4b60de: push 0x9a6990
        R.push((R.ebx >>> 0)); // 4b60e3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b60e4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b60e9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b60ec: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b60ee: pop edi
        R.esi = (R.pop()) | 0; // 4b60ef: pop esi
        R.ebx = (R.pop()) | 0; // 4b60f0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b60f1: add esp, 0x200
        return R.ret(0); // 4b60f7: ret 
      case 0x4b60f8:
        R.push(0x9a6988); // 4b60f8: push 0x9a6988
        R.push((R.ebx >>> 0)); // 4b60fd: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b60fe: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6103: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6106: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6108: pop edi
        R.esi = (R.pop()) | 0; // 4b6109: pop esi
        R.ebx = (R.pop()) | 0; // 4b610a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b610b: add esp, 0x200
        return R.ret(0); // 4b6111: ret 
      case 0x4b6112:
        R.push(0x9a6980); // 4b6112: push 0x9a6980
        R.push((R.ebx >>> 0)); // 4b6117: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6118: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b611d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6120: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6122: pop edi
        R.esi = (R.pop()) | 0; // 4b6123: pop esi
        R.ebx = (R.pop()) | 0; // 4b6124: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6125: add esp, 0x200
        return R.ret(0); // 4b612b: ret 
      case 0x4b612c:
        R.push(0x9a6978); // 4b612c: push 0x9a6978
        R.push((R.ebx >>> 0)); // 4b6131: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6132: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6137: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b613a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b613c: pop edi
        R.esi = (R.pop()) | 0; // 4b613d: pop esi
        R.ebx = (R.pop()) | 0; // 4b613e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b613f: add esp, 0x200
        return R.ret(0); // 4b6145: ret 
      case 0x4b6146:
        R.push(0x9a6970); // 4b6146: push 0x9a6970
        R.push((R.ebx >>> 0)); // 4b614b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b614c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6151: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6154: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6156: pop edi
        R.esi = (R.pop()) | 0; // 4b6157: pop esi
        R.ebx = (R.pop()) | 0; // 4b6158: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6159: add esp, 0x200
        return R.ret(0); // 4b615f: ret 
      case 0x4b6160:
        R.push(0x9a6968); // 4b6160: push 0x9a6968
        R.push((R.ebx >>> 0)); // 4b6165: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6166: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b616b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b616e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6170: pop edi
        R.esi = (R.pop()) | 0; // 4b6171: pop esi
        R.ebx = (R.pop()) | 0; // 4b6172: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6173: add esp, 0x200
        return R.ret(0); // 4b6179: ret 
      case 0x4b617a:
        R.push(0x9a6960); // 4b617a: push 0x9a6960
        R.push((R.ebx >>> 0)); // 4b617f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6180: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6185: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6188: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b618a: pop edi
        R.esi = (R.pop()) | 0; // 4b618b: pop esi
        R.ebx = (R.pop()) | 0; // 4b618c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b618d: add esp, 0x200
        return R.ret(0); // 4b6193: ret 
      case 0x4b6194:
        R.push(0x9a6958); // 4b6194: push 0x9a6958
        R.push((R.ebx >>> 0)); // 4b6199: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b619a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b619f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b61a2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b61a4: pop edi
        R.esi = (R.pop()) | 0; // 4b61a5: pop esi
        R.ebx = (R.pop()) | 0; // 4b61a6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b61a7: add esp, 0x200
        return R.ret(0); // 4b61ad: ret 
      case 0x4b61ae:
        R.push(0x9a6950); // 4b61ae: push 0x9a6950
        R.push((R.ebx >>> 0)); // 4b61b3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b61b4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b61b9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b61bc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b61be: pop edi
        R.esi = (R.pop()) | 0; // 4b61bf: pop esi
        R.ebx = (R.pop()) | 0; // 4b61c0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b61c1: add esp, 0x200
        return R.ret(0); // 4b61c7: ret 
      case 0x4b61c8:
        R.push(0x9a6938); // 4b61c8: push 0x9a6938
        R.push((R.ebx >>> 0)); // 4b61cd: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b61ce: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b61d3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b61d6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b61d8: pop edi
        R.esi = (R.pop()) | 0; // 4b61d9: pop esi
        R.ebx = (R.pop()) | 0; // 4b61da: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b61db: add esp, 0x200
        return R.ret(0); // 4b61e1: ret 
      case 0x4b61e2:
        R.push(0x9a6924); // 4b61e2: push 0x9a6924
        R.push((R.ebx >>> 0)); // 4b61e7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b61e8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b61ed: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b61f0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b61f2: pop edi
        R.esi = (R.pop()) | 0; // 4b61f3: pop esi
        R.ebx = (R.pop()) | 0; // 4b61f4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b61f5: add esp, 0x200
        return R.ret(0); // 4b61fb: ret 
      case 0x4b61fc:
        R.push(0x9a6910); // 4b61fc: push 0x9a6910
        R.push((R.ebx >>> 0)); // 4b6201: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6202: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6207: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b620a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b620c: pop edi
        R.esi = (R.pop()) | 0; // 4b620d: pop esi
        R.ebx = (R.pop()) | 0; // 4b620e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b620f: add esp, 0x200
        return R.ret(0); // 4b6215: ret 
      case 0x4b6216:
        R.push(0x9a6904); // 4b6216: push 0x9a6904
        R.push((R.ebx >>> 0)); // 4b621b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b621c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6221: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6224: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6226: pop edi
        R.esi = (R.pop()) | 0; // 4b6227: pop esi
        R.ebx = (R.pop()) | 0; // 4b6228: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6229: add esp, 0x200
        return R.ret(0); // 4b622f: ret 
      case 0x4b6230:
        R.push(0x9a68f4); // 4b6230: push 0x9a68f4
        R.push((R.ebx >>> 0)); // 4b6235: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6236: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b623b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b623e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6240: pop edi
        R.esi = (R.pop()) | 0; // 4b6241: pop esi
        R.ebx = (R.pop()) | 0; // 4b6242: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6243: add esp, 0x200
        return R.ret(0); // 4b6249: ret 
      case 0x4b624a:
        R.push(0x9a68e4); // 4b624a: push 0x9a68e4
        R.push((R.ebx >>> 0)); // 4b624f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6250: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6255: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6258: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b625a: pop edi
        R.esi = (R.pop()) | 0; // 4b625b: pop esi
        R.ebx = (R.pop()) | 0; // 4b625c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b625d: add esp, 0x200
        return R.ret(0); // 4b6263: ret 
      case 0x4b6264:
        R.push(0x9a68d4); // 4b6264: push 0x9a68d4
        R.push((R.ebx >>> 0)); // 4b6269: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b626a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b626f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6272: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6274: pop edi
        R.esi = (R.pop()) | 0; // 4b6275: pop esi
        R.ebx = (R.pop()) | 0; // 4b6276: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6277: add esp, 0x200
        return R.ret(0); // 4b627d: ret 
      case 0x4b627e:
        R.push(0x9a68c4); // 4b627e: push 0x9a68c4
        R.push((R.ebx >>> 0)); // 4b6283: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6284: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6289: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b628c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b628e: pop edi
        R.esi = (R.pop()) | 0; // 4b628f: pop esi
        R.ebx = (R.pop()) | 0; // 4b6290: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6291: add esp, 0x200
        return R.ret(0); // 4b6297: ret 
      case 0x4b6298:
        R.push(0x9a68b0); // 4b6298: push 0x9a68b0
        R.push((R.ebx >>> 0)); // 4b629d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b629e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b62a3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b62a6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b62a8: pop edi
        R.esi = (R.pop()) | 0; // 4b62a9: pop esi
        R.ebx = (R.pop()) | 0; // 4b62aa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b62ab: add esp, 0x200
        return R.ret(0); // 4b62b1: ret 
      case 0x4b62b2:
        R.push(0x9a68a4); // 4b62b2: push 0x9a68a4
        R.push((R.ebx >>> 0)); // 4b62b7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b62b8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b62bd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b62c0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b62c2: pop edi
        R.esi = (R.pop()) | 0; // 4b62c3: pop esi
        R.ebx = (R.pop()) | 0; // 4b62c4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b62c5: add esp, 0x200
        return R.ret(0); // 4b62cb: ret 
      case 0x4b62cc:
        R.push(0x9a6894); // 4b62cc: push 0x9a6894
        R.push((R.ebx >>> 0)); // 4b62d1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b62d2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b62d7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b62da: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b62dc: pop edi
        R.esi = (R.pop()) | 0; // 4b62dd: pop esi
        R.ebx = (R.pop()) | 0; // 4b62de: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b62df: add esp, 0x200
        return R.ret(0); // 4b62e5: ret 
      case 0x4b62e6:
        R.push(0x9a6884); // 4b62e6: push 0x9a6884
        R.push((R.ebx >>> 0)); // 4b62eb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b62ec: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b62f1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b62f4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b62f6: pop edi
        R.esi = (R.pop()) | 0; // 4b62f7: pop esi
        R.ebx = (R.pop()) | 0; // 4b62f8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b62f9: add esp, 0x200
        return R.ret(0); // 4b62ff: ret 
      case 0x4b6300:
        R.push(0x9a6874); // 4b6300: push 0x9a6874
        R.push((R.ebx >>> 0)); // 4b6305: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6306: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b630b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b630e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6310: pop edi
        R.esi = (R.pop()) | 0; // 4b6311: pop esi
        R.ebx = (R.pop()) | 0; // 4b6312: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6313: add esp, 0x200
        return R.ret(0); // 4b6319: ret 
      case 0x4b631a:
        R.push(0x9a6864); // 4b631a: push 0x9a6864
        R.push((R.ebx >>> 0)); // 4b631f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6320: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6325: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6328: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b632a: pop edi
        R.esi = (R.pop()) | 0; // 4b632b: pop esi
        R.ebx = (R.pop()) | 0; // 4b632c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b632d: add esp, 0x200
        return R.ret(0); // 4b6333: ret 
      case 0x4b6334:
        R.push(0x9a6854); // 4b6334: push 0x9a6854
        R.push((R.ebx >>> 0)); // 4b6339: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b633a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b633f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6342: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6344: pop edi
        R.esi = (R.pop()) | 0; // 4b6345: pop esi
        R.ebx = (R.pop()) | 0; // 4b6346: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6347: add esp, 0x200
        return R.ret(0); // 4b634d: ret 
      case 0x4b634e:
        R.push(0x9a6844); // 4b634e: push 0x9a6844
        R.push((R.ebx >>> 0)); // 4b6353: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6354: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6359: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b635c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b635e: pop edi
        R.esi = (R.pop()) | 0; // 4b635f: pop esi
        R.ebx = (R.pop()) | 0; // 4b6360: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6361: add esp, 0x200
        return R.ret(0); // 4b6367: ret 
      case 0x4b6368:
        R.push(0x9a6834); // 4b6368: push 0x9a6834
        R.push((R.ebx >>> 0)); // 4b636d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b636e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6373: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6376: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6378: pop edi
        R.esi = (R.pop()) | 0; // 4b6379: pop esi
        R.ebx = (R.pop()) | 0; // 4b637a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b637b: add esp, 0x200
        return R.ret(0); // 4b6381: ret 
      case 0x4b6382:
        R.push(0x9a6824); // 4b6382: push 0x9a6824
        R.push((R.ebx >>> 0)); // 4b6387: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6388: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b638d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6390: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6392: pop edi
        R.esi = (R.pop()) | 0; // 4b6393: pop esi
        R.ebx = (R.pop()) | 0; // 4b6394: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6395: add esp, 0x200
        return R.ret(0); // 4b639b: ret 
      case 0x4b639c:
        R.push(0x9a6814); // 4b639c: push 0x9a6814
        R.push((R.ebx >>> 0)); // 4b63a1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b63a2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b63a7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b63aa: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b63ac: pop edi
        R.esi = (R.pop()) | 0; // 4b63ad: pop esi
        R.ebx = (R.pop()) | 0; // 4b63ae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b63af: add esp, 0x200
        return R.ret(0); // 4b63b5: ret 
      case 0x4b63b6:
        R.push(0x9a6804); // 4b63b6: push 0x9a6804
        R.push((R.ebx >>> 0)); // 4b63bb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b63bc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b63c1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b63c4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b63c6: pop edi
        R.esi = (R.pop()) | 0; // 4b63c7: pop esi
        R.ebx = (R.pop()) | 0; // 4b63c8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b63c9: add esp, 0x200
        return R.ret(0); // 4b63cf: ret 
      case 0x4b63d0:
        R.push(0x9a67f4); // 4b63d0: push 0x9a67f4
        R.push((R.ebx >>> 0)); // 4b63d5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b63d6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b63db: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b63de: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b63e0: pop edi
        R.esi = (R.pop()) | 0; // 4b63e1: pop esi
        R.ebx = (R.pop()) | 0; // 4b63e2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b63e3: add esp, 0x200
        return R.ret(0); // 4b63e9: ret 
      case 0x4b63ea:
        R.push(0x9a67e4); // 4b63ea: push 0x9a67e4
        R.push((R.ebx >>> 0)); // 4b63ef: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b63f0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b63f5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b63f8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b63fa: pop edi
        R.esi = (R.pop()) | 0; // 4b63fb: pop esi
        R.ebx = (R.pop()) | 0; // 4b63fc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b63fd: add esp, 0x200
        return R.ret(0); // 4b6403: ret 
      case 0x4b6404:
        R.push(0x9a67d4); // 4b6404: push 0x9a67d4
        R.push((R.ebx >>> 0)); // 4b6409: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b640a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b640f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6412: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6414: pop edi
        R.esi = (R.pop()) | 0; // 4b6415: pop esi
        R.ebx = (R.pop()) | 0; // 4b6416: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6417: add esp, 0x200
        return R.ret(0); // 4b641d: ret 
      case 0x4b641e:
        R.push(0x9a67c4); // 4b641e: push 0x9a67c4
        R.push((R.ebx >>> 0)); // 4b6423: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6424: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6429: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b642c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b642e: pop edi
        R.esi = (R.pop()) | 0; // 4b642f: pop esi
        R.ebx = (R.pop()) | 0; // 4b6430: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6431: add esp, 0x200
        return R.ret(0); // 4b6437: ret 
      case 0x4b6438:
        R.push(0x9a67b4); // 4b6438: push 0x9a67b4
        R.push((R.ebx >>> 0)); // 4b643d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b643e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6443: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6446: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6448: pop edi
        R.esi = (R.pop()) | 0; // 4b6449: pop esi
        R.ebx = (R.pop()) | 0; // 4b644a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b644b: add esp, 0x200
        return R.ret(0); // 4b6451: ret 
      case 0x4b6452:
        R.push(0x9a67a4); // 4b6452: push 0x9a67a4
        R.push((R.ebx >>> 0)); // 4b6457: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6458: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b645d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6460: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6462: pop edi
        R.esi = (R.pop()) | 0; // 4b6463: pop esi
        R.ebx = (R.pop()) | 0; // 4b6464: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6465: add esp, 0x200
        return R.ret(0); // 4b646b: ret 
      case 0x4b646c:
        R.push(0x9a6790); // 4b646c: push 0x9a6790
        R.push((R.ebx >>> 0)); // 4b6471: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6472: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6477: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b647a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b647c: pop edi
        R.esi = (R.pop()) | 0; // 4b647d: pop esi
        R.ebx = (R.pop()) | 0; // 4b647e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b647f: add esp, 0x200
        return R.ret(0); // 4b6485: ret 
      case 0x4b6486:
        R.push(0x9a677c); // 4b6486: push 0x9a677c
        R.push((R.ebx >>> 0)); // 4b648b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b648c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6491: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6494: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6496: pop edi
        R.esi = (R.pop()) | 0; // 4b6497: pop esi
        R.ebx = (R.pop()) | 0; // 4b6498: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6499: add esp, 0x200
        return R.ret(0); // 4b649f: ret 
      case 0x4b64a0:
        R.push(0x9a6768); // 4b64a0: push 0x9a6768
        R.push((R.ebx >>> 0)); // 4b64a5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b64a6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b64ab: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b64ae: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b64b0: pop edi
        R.esi = (R.pop()) | 0; // 4b64b1: pop esi
        R.ebx = (R.pop()) | 0; // 4b64b2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b64b3: add esp, 0x200
        return R.ret(0); // 4b64b9: ret 
      case 0x4b64ba:
        R.push(0x9a6754); // 4b64ba: push 0x9a6754
        R.push((R.ebx >>> 0)); // 4b64bf: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b64c0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b64c5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b64c8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b64ca: pop edi
        R.esi = (R.pop()) | 0; // 4b64cb: pop esi
        R.ebx = (R.pop()) | 0; // 4b64cc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b64cd: add esp, 0x200
        return R.ret(0); // 4b64d3: ret 
      case 0x4b64d4:
        R.push(0x9a6740); // 4b64d4: push 0x9a6740
        R.push((R.ebx >>> 0)); // 4b64d9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b64da: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b64df: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b64e2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b64e4: pop edi
        R.esi = (R.pop()) | 0; // 4b64e5: pop esi
        R.ebx = (R.pop()) | 0; // 4b64e6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b64e7: add esp, 0x200
        return R.ret(0); // 4b64ed: ret 
      case 0x4b64ee:
        R.push(0x9a672c); // 4b64ee: push 0x9a672c
        R.push((R.ebx >>> 0)); // 4b64f3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b64f4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b64f9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b64fc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b64fe: pop edi
        R.esi = (R.pop()) | 0; // 4b64ff: pop esi
        R.ebx = (R.pop()) | 0; // 4b6500: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6501: add esp, 0x200
        return R.ret(0); // 4b6507: ret 
      case 0x4b6508:
        R.push(0x9a6718); // 4b6508: push 0x9a6718
        R.push((R.ebx >>> 0)); // 4b650d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b650e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6513: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6516: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6518: pop edi
        R.esi = (R.pop()) | 0; // 4b6519: pop esi
        R.ebx = (R.pop()) | 0; // 4b651a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b651b: add esp, 0x200
        return R.ret(0); // 4b6521: ret 
      case 0x4b6522:
        R.push(0x9a6704); // 4b6522: push 0x9a6704
        R.push((R.ebx >>> 0)); // 4b6527: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6528: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b652d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6530: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6532: pop edi
        R.esi = (R.pop()) | 0; // 4b6533: pop esi
        R.ebx = (R.pop()) | 0; // 4b6534: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6535: add esp, 0x200
        return R.ret(0); // 4b653b: ret 
      case 0x4b653c:
        R.push(0x9a66ec); // 4b653c: push 0x9a66ec
        R.push((R.ebx >>> 0)); // 4b6541: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6542: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6547: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b654a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b654c: pop edi
        R.esi = (R.pop()) | 0; // 4b654d: pop esi
        R.ebx = (R.pop()) | 0; // 4b654e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b654f: add esp, 0x200
        return R.ret(0); // 4b6555: ret 
      case 0x4b6556:
        R.push(0x9a66d8); // 4b6556: push 0x9a66d8
        R.push((R.ebx >>> 0)); // 4b655b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b655c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6561: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6564: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6566: pop edi
        R.esi = (R.pop()) | 0; // 4b6567: pop esi
        R.ebx = (R.pop()) | 0; // 4b6568: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6569: add esp, 0x200
        return R.ret(0); // 4b656f: ret 
      case 0x4b6570:
        R.push(0x9a66d0); // 4b6570: push 0x9a66d0
        R.push((R.ebx >>> 0)); // 4b6575: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6576: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b657b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b657e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6580: pop edi
        R.esi = (R.pop()) | 0; // 4b6581: pop esi
        R.ebx = (R.pop()) | 0; // 4b6582: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6583: add esp, 0x200
        return R.ret(0); // 4b6589: ret 
      case 0x4b658a:
        R.push(0x9a66c4); // 4b658a: push 0x9a66c4
        R.push((R.ebx >>> 0)); // 4b658f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6590: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6595: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6598: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b659a: pop edi
        R.esi = (R.pop()) | 0; // 4b659b: pop esi
        R.ebx = (R.pop()) | 0; // 4b659c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b659d: add esp, 0x200
        return R.ret(0); // 4b65a3: ret 
      case 0x4b65a4:
        R.push(0x9a66b4); // 4b65a4: push 0x9a66b4
        R.push((R.ebx >>> 0)); // 4b65a9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b65aa: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b65af: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b65b2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b65b4: pop edi
        R.esi = (R.pop()) | 0; // 4b65b5: pop esi
        R.ebx = (R.pop()) | 0; // 4b65b6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b65b7: add esp, 0x200
        return R.ret(0); // 4b65bd: ret 
      case 0x4b65be:
        R.push(0x9a66ac); // 4b65be: push 0x9a66ac
        R.push((R.ebx >>> 0)); // 4b65c3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b65c4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b65c9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b65cc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b65ce: pop edi
        R.esi = (R.pop()) | 0; // 4b65cf: pop esi
        R.ebx = (R.pop()) | 0; // 4b65d0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b65d1: add esp, 0x200
        return R.ret(0); // 4b65d7: ret 
      case 0x4b65d8:
        R.push(0xad9c64); // 4b65d8: push 0xad9c64
        R.push(0x9a6684); // 4b65dd: push 0x9a6684
        R.push((R.ebx >>> 0)); // 4b65e2: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b65e3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b65e8: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b65eb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b65ed: pop edi
        R.esi = (R.pop()) | 0; // 4b65ee: pop esi
        R.ebx = (R.pop()) | 0; // 4b65ef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b65f0: add esp, 0x200
        return R.ret(0); // 4b65f6: ret 
      case 0x4b65f7:
        R.push(0x9a6670); // 4b65f7: push 0x9a6670
        R.push((R.ebx >>> 0)); // 4b65fc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b65fd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6602: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6605: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6607: pop edi
        R.esi = (R.pop()) | 0; // 4b6608: pop esi
        R.ebx = (R.pop()) | 0; // 4b6609: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b660a: add esp, 0x200
        return R.ret(0); // 4b6610: ret 
      case 0x4b6611:
        R.push(0x9a6660); // 4b6611: push 0x9a6660
        R.push((R.ebx >>> 0)); // 4b6616: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6617: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b661c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b661f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6621: pop edi
        R.esi = (R.pop()) | 0; // 4b6622: pop esi
        R.ebx = (R.pop()) | 0; // 4b6623: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6624: add esp, 0x200
        return R.ret(0); // 4b662a: ret 
      case 0x4b662b:
        R.push(0x9a664c); // 4b662b: push 0x9a664c
        R.push((R.ebx >>> 0)); // 4b6630: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6631: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6636: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6639: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b663b: pop edi
        R.esi = (R.pop()) | 0; // 4b663c: pop esi
        R.ebx = (R.pop()) | 0; // 4b663d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b663e: add esp, 0x200
        return R.ret(0); // 4b6644: ret 
      case 0x4b6645:
        R.push(0x9a663c); // 4b6645: push 0x9a663c
        R.push((R.ebx >>> 0)); // 4b664a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b664b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6650: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6653: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6655: pop edi
        R.esi = (R.pop()) | 0; // 4b6656: pop esi
        R.ebx = (R.pop()) | 0; // 4b6657: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6658: add esp, 0x200
        return R.ret(0); // 4b665e: ret 
      case 0x4b665f:
        R.push(0x9a6628); // 4b665f: push 0x9a6628
        R.push((R.ebx >>> 0)); // 4b6664: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6665: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b666a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b666d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b666f: pop edi
        R.esi = (R.pop()) | 0; // 4b6670: pop esi
        R.ebx = (R.pop()) | 0; // 4b6671: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6672: add esp, 0x200
        return R.ret(0); // 4b6678: ret 
      case 0x4b6679:
        R.push(0x9a6610); // 4b6679: push 0x9a6610
        R.push((R.ebx >>> 0)); // 4b667e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b667f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6684: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6687: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6689: pop edi
        R.esi = (R.pop()) | 0; // 4b668a: pop esi
        R.ebx = (R.pop()) | 0; // 4b668b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b668c: add esp, 0x200
        return R.ret(0); // 4b6692: ret 
      case 0x4b6693:
        R.push(0x9a65f8); // 4b6693: push 0x9a65f8
        R.push((R.ebx >>> 0)); // 4b6698: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6699: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b669e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b66a1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b66a3: pop edi
        R.esi = (R.pop()) | 0; // 4b66a4: pop esi
        R.ebx = (R.pop()) | 0; // 4b66a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b66a6: add esp, 0x200
        return R.ret(0); // 4b66ac: ret 
      case 0x4b66ad:
        R.push(0x9a65e0); // 4b66ad: push 0x9a65e0
        R.push((R.ebx >>> 0)); // 4b66b2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b66b3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b66b8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b66bb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b66bd: pop edi
        R.esi = (R.pop()) | 0; // 4b66be: pop esi
        R.ebx = (R.pop()) | 0; // 4b66bf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b66c0: add esp, 0x200
        return R.ret(0); // 4b66c6: ret 
      case 0x4b66c7:
        R.push(0x9a65c8); // 4b66c7: push 0x9a65c8
        R.push((R.ebx >>> 0)); // 4b66cc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b66cd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b66d2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b66d5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b66d7: pop edi
        R.esi = (R.pop()) | 0; // 4b66d8: pop esi
        R.ebx = (R.pop()) | 0; // 4b66d9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b66da: add esp, 0x200
        return R.ret(0); // 4b66e0: ret 
      case 0x4b66e1:
        R.push(0x9a65b0); // 4b66e1: push 0x9a65b0
        R.push((R.ebx >>> 0)); // 4b66e6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b66e7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b66ec: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b66ef: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b66f1: pop edi
        R.esi = (R.pop()) | 0; // 4b66f2: pop esi
        R.ebx = (R.pop()) | 0; // 4b66f3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b66f4: add esp, 0x200
        return R.ret(0); // 4b66fa: ret 
      case 0x4b66fb:
        R.push(0x9a6598); // 4b66fb: push 0x9a6598
        R.push((R.ebx >>> 0)); // 4b6700: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6701: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6706: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6709: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b670b: pop edi
        R.esi = (R.pop()) | 0; // 4b670c: pop esi
        R.ebx = (R.pop()) | 0; // 4b670d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b670e: add esp, 0x200
        return R.ret(0); // 4b6714: ret 
      case 0x4b6715:
        R.push(0x9a6588); // 4b6715: push 0x9a6588
        R.push((R.ebx >>> 0)); // 4b671a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b671b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6720: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6723: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6725: pop edi
        R.esi = (R.pop()) | 0; // 4b6726: pop esi
        R.ebx = (R.pop()) | 0; // 4b6727: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6728: add esp, 0x200
        return R.ret(0); // 4b672e: ret 
      case 0x4b672f:
        R.push(0x9a6578); // 4b672f: push 0x9a6578
        R.push((R.ebx >>> 0)); // 4b6734: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6735: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b673a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b673d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b673f: pop edi
        R.esi = (R.pop()) | 0; // 4b6740: pop esi
        R.ebx = (R.pop()) | 0; // 4b6741: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6742: add esp, 0x200
        return R.ret(0); // 4b6748: ret 
      case 0x4b6749:
        R.push(0x9a6568); // 4b6749: push 0x9a6568
        R.push((R.ebx >>> 0)); // 4b674e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b674f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6754: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6757: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6759: pop edi
        R.esi = (R.pop()) | 0; // 4b675a: pop esi
        R.ebx = (R.pop()) | 0; // 4b675b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b675c: add esp, 0x200
        return R.ret(0); // 4b6762: ret 
      case 0x4b6763:
        R.push(0x9a6558); // 4b6763: push 0x9a6558
        R.push((R.ebx >>> 0)); // 4b6768: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6769: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b676e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6771: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6773: pop edi
        R.esi = (R.pop()) | 0; // 4b6774: pop esi
        R.ebx = (R.pop()) | 0; // 4b6775: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6776: add esp, 0x200
        return R.ret(0); // 4b677c: ret 
      case 0x4b677d:
        R.push(0x9a6548); // 4b677d: push 0x9a6548
        R.push((R.ebx >>> 0)); // 4b6782: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6783: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6788: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b678b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b678d: pop edi
        R.esi = (R.pop()) | 0; // 4b678e: pop esi
        R.ebx = (R.pop()) | 0; // 4b678f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6790: add esp, 0x200
        return R.ret(0); // 4b6796: ret 
      case 0x4b6797:
        R.push(0x9a6530); // 4b6797: push 0x9a6530
        R.push((R.ebx >>> 0)); // 4b679c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b679d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b67a2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b67a5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b67a7: pop edi
        R.esi = (R.pop()) | 0; // 4b67a8: pop esi
        R.ebx = (R.pop()) | 0; // 4b67a9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b67aa: add esp, 0x200
        return R.ret(0); // 4b67b0: ret 
      case 0x4b67b1:
        R.push(0x9a6510); // 4b67b1: push 0x9a6510
        R.push((R.ebx >>> 0)); // 4b67b6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b67b7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b67bc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b67bf: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b67c1: pop edi
        R.esi = (R.pop()) | 0; // 4b67c2: pop esi
        R.ebx = (R.pop()) | 0; // 4b67c3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b67c4: add esp, 0x200
        return R.ret(0); // 4b67ca: ret 
      case 0x4b67cb:
        R.push(0x9a64f0); // 4b67cb: push 0x9a64f0
        R.push((R.ebx >>> 0)); // 4b67d0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b67d1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b67d6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b67d9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b67db: pop edi
        R.esi = (R.pop()) | 0; // 4b67dc: pop esi
        R.ebx = (R.pop()) | 0; // 4b67dd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b67de: add esp, 0x200
        return R.ret(0); // 4b67e4: ret 
      case 0x4b67e5:
        R.push(0x9a64d8); // 4b67e5: push 0x9a64d8
        R.push((R.ebx >>> 0)); // 4b67ea: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b67eb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b67f0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b67f3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b67f5: pop edi
        R.esi = (R.pop()) | 0; // 4b67f6: pop esi
        R.ebx = (R.pop()) | 0; // 4b67f7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b67f8: add esp, 0x200
        return R.ret(0); // 4b67fe: ret 
      case 0x4b67ff:
        R.push(0x9a64c0); // 4b67ff: push 0x9a64c0
        R.push((R.ebx >>> 0)); // 4b6804: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6805: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b680a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b680d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b680f: pop edi
        R.esi = (R.pop()) | 0; // 4b6810: pop esi
        R.ebx = (R.pop()) | 0; // 4b6811: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6812: add esp, 0x200
        return R.ret(0); // 4b6818: ret 
      case 0x4b6819:
        R.push(0x9a64a8); // 4b6819: push 0x9a64a8
        R.push((R.ebx >>> 0)); // 4b681e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b681f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6824: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6827: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6829: pop edi
        R.esi = (R.pop()) | 0; // 4b682a: pop esi
        R.ebx = (R.pop()) | 0; // 4b682b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b682c: add esp, 0x200
        return R.ret(0); // 4b6832: ret 
      case 0x4b6833:
        R.push(0x9a6490); // 4b6833: push 0x9a6490
        R.push((R.ebx >>> 0)); // 4b6838: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6839: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b683e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6841: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6843: pop edi
        R.esi = (R.pop()) | 0; // 4b6844: pop esi
        R.ebx = (R.pop()) | 0; // 4b6845: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6846: add esp, 0x200
        return R.ret(0); // 4b684c: ret 
      case 0x4b684d:
        R.push(0x9a6478); // 4b684d: push 0x9a6478
        R.push((R.ebx >>> 0)); // 4b6852: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6853: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6858: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b685b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b685d: pop edi
        R.esi = (R.pop()) | 0; // 4b685e: pop esi
        R.ebx = (R.pop()) | 0; // 4b685f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6860: add esp, 0x200
        return R.ret(0); // 4b6866: ret 
      case 0x4b6867:
        R.push(0x9a6460); // 4b6867: push 0x9a6460
        R.push((R.ebx >>> 0)); // 4b686c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b686d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6872: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6875: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6877: pop edi
        R.esi = (R.pop()) | 0; // 4b6878: pop esi
        R.ebx = (R.pop()) | 0; // 4b6879: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b687a: add esp, 0x200
        return R.ret(0); // 4b6880: ret 
      case 0x4b6881:
        R.push(0x9a644c); // 4b6881: push 0x9a644c
        R.push((R.ebx >>> 0)); // 4b6886: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6887: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b688c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b688f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6891: pop edi
        R.esi = (R.pop()) | 0; // 4b6892: pop esi
        R.ebx = (R.pop()) | 0; // 4b6893: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6894: add esp, 0x200
        return R.ret(0); // 4b689a: ret 
      case 0x4b689b:
        R.push(0x9a6430); // 4b689b: push 0x9a6430
        R.push((R.ebx >>> 0)); // 4b68a0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b68a1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b68a6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b68a9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b68ab: pop edi
        R.esi = (R.pop()) | 0; // 4b68ac: pop esi
        R.ebx = (R.pop()) | 0; // 4b68ad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b68ae: add esp, 0x200
        return R.ret(0); // 4b68b4: ret 
      case 0x4b68b5:
        R.push(0x9a6414); // 4b68b5: push 0x9a6414
        R.push((R.ebx >>> 0)); // 4b68ba: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b68bb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b68c0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b68c3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b68c5: pop edi
        R.esi = (R.pop()) | 0; // 4b68c6: pop esi
        R.ebx = (R.pop()) | 0; // 4b68c7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b68c8: add esp, 0x200
        return R.ret(0); // 4b68ce: ret 
      case 0x4b68cf:
        R.push(0x9a6400); // 4b68cf: push 0x9a6400
        R.push((R.ebx >>> 0)); // 4b68d4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b68d5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b68da: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b68dd: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b68df: pop edi
        R.esi = (R.pop()) | 0; // 4b68e0: pop esi
        R.ebx = (R.pop()) | 0; // 4b68e1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b68e2: add esp, 0x200
        return R.ret(0); // 4b68e8: ret 
      case 0x4b68e9:
        R.push(0x9a63ec); // 4b68e9: push 0x9a63ec
        R.push((R.ebx >>> 0)); // 4b68ee: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b68ef: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b68f4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b68f7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b68f9: pop edi
        R.esi = (R.pop()) | 0; // 4b68fa: pop esi
        R.ebx = (R.pop()) | 0; // 4b68fb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b68fc: add esp, 0x200
        return R.ret(0); // 4b6902: ret 
      case 0x4b6903:
        R.push(0x9a63d8); // 4b6903: push 0x9a63d8
        R.push((R.ebx >>> 0)); // 4b6908: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6909: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b690e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6911: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6913: pop edi
        R.esi = (R.pop()) | 0; // 4b6914: pop esi
        R.ebx = (R.pop()) | 0; // 4b6915: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6916: add esp, 0x200
        return R.ret(0); // 4b691c: ret 
      case 0x4b691d:
        R.push(0x9a63c4); // 4b691d: push 0x9a63c4
        R.push((R.ebx >>> 0)); // 4b6922: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6923: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6928: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b692b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b692d: pop edi
        R.esi = (R.pop()) | 0; // 4b692e: pop esi
        R.ebx = (R.pop()) | 0; // 4b692f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6930: add esp, 0x200
        return R.ret(0); // 4b6936: ret 
      case 0x4b6937:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 4b6937: cmp al, 3
        if (!R.zf) { pc = 0x4b7a84; continue; } // 4b6939: jne 0x4b7a84
        pc = 0x4b693f; continue;
      case 0x4b693f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x218) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4b693f: mov ax, word ptr [esp + 0x218]
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 4b6947: cmp ax, 0x32
        if (!R.cL) { pc = 0x4b6bd6; continue; } // 4b694b: jge 0x4b6bd6
        pc = 0x4b6951; continue;
      case 0x4b6951:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b6951: movsx eax, ax
        R.sub((R.eax >>> 0), 0x2c, 32); // 4b6954: cmp eax, 0x2c
        if (!R.cBE) { pc = 0x4b7d62; continue; } // 4b6957: ja 0x4b7d62
        pc = 0x4b695d; continue;
      case 0x4b695d:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b695d: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_4b9c48_1u, 0x4b9c48, 1, ((R.eax + 0x4b9c48) | 0))) & 0xff) << 0)) | 0; // 4b695f: mov dl, byte ptr [eax + 0x4b9c48]
        pc = [0x4b48ff, 0x4b4919, 0x4b4933, 0x4b696c, 0x4b6986, 0x4b4981, 0x4b69a0, 0x4b69bf, 0x4b69d9, 0x4b69f3, 0x4b6a0d, 0x4b6a27, 0x4b6a46, 0x4b6a60, 0x4b6a7a, 0x4b6a94, 0x4b6aae, 0x4b6ac8, 0x4b6ae7, 0x4b6b01, 0x4b6b1b, 0x4b6b35, 0x4b6b4f, 0x4b6b6e, 0x4b6b88, 0x4b6ba2, 0x4b6bbc, 0x4b7d62][R.edx >>> 0]; continue; // 4b6965: jmp dword ptr [edx*4 + 0x4b9bd8]
      case 0x4b696c:
        R.push(0x9a63b8); // 4b696c: push 0x9a63b8
        R.push((R.ebx >>> 0)); // 4b6971: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6972: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6977: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b697a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b697c: pop edi
        R.esi = (R.pop()) | 0; // 4b697d: pop esi
        R.ebx = (R.pop()) | 0; // 4b697e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b697f: add esp, 0x200
        return R.ret(0); // 4b6985: ret 
      case 0x4b6986:
        R.push(0x9a63ac); // 4b6986: push 0x9a63ac
        R.push((R.ebx >>> 0)); // 4b698b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b698c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6991: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6994: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6996: pop edi
        R.esi = (R.pop()) | 0; // 4b6997: pop esi
        R.ebx = (R.pop()) | 0; // 4b6998: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6999: add esp, 0x200
        return R.ret(0); // 4b699f: ret 
      case 0x4b69a0:
        R.push(0xad9c64); // 4b69a0: push 0xad9c64
        R.push(0x9a6384); // 4b69a5: push 0x9a6384
        R.push((R.ebx >>> 0)); // 4b69aa: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b69ab: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b69b0: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b69b3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b69b5: pop edi
        R.esi = (R.pop()) | 0; // 4b69b6: pop esi
        R.ebx = (R.pop()) | 0; // 4b69b7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b69b8: add esp, 0x200
        return R.ret(0); // 4b69be: ret 
      case 0x4b69bf:
        R.push(0x9a6370); // 4b69bf: push 0x9a6370
        R.push((R.ebx >>> 0)); // 4b69c4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b69c5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b69ca: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b69cd: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b69cf: pop edi
        R.esi = (R.pop()) | 0; // 4b69d0: pop esi
        R.ebx = (R.pop()) | 0; // 4b69d1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b69d2: add esp, 0x200
        return R.ret(0); // 4b69d8: ret 
      case 0x4b69d9:
        R.push(0x9a6354); // 4b69d9: push 0x9a6354
        R.push((R.ebx >>> 0)); // 4b69de: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b69df: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b69e4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b69e7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b69e9: pop edi
        R.esi = (R.pop()) | 0; // 4b69ea: pop esi
        R.ebx = (R.pop()) | 0; // 4b69eb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b69ec: add esp, 0x200
        return R.ret(0); // 4b69f2: ret 
      case 0x4b69f3:
        R.push(0x9a633c); // 4b69f3: push 0x9a633c
        R.push((R.ebx >>> 0)); // 4b69f8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b69f9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b69fe: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6a01: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6a03: pop edi
        R.esi = (R.pop()) | 0; // 4b6a04: pop esi
        R.ebx = (R.pop()) | 0; // 4b6a05: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6a06: add esp, 0x200
        return R.ret(0); // 4b6a0c: ret 
      case 0x4b6a0d:
        R.push(0x9a6324); // 4b6a0d: push 0x9a6324
        R.push((R.ebx >>> 0)); // 4b6a12: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6a13: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6a18: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6a1b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6a1d: pop edi
        R.esi = (R.pop()) | 0; // 4b6a1e: pop esi
        R.ebx = (R.pop()) | 0; // 4b6a1f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6a20: add esp, 0x200
        return R.ret(0); // 4b6a26: ret 
      case 0x4b6a27:
        R.push(0xad9c64); // 4b6a27: push 0xad9c64
        R.push(0x9a62fc); // 4b6a2c: push 0x9a62fc
        R.push((R.ebx >>> 0)); // 4b6a31: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6a32: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6a37: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6a3a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6a3c: pop edi
        R.esi = (R.pop()) | 0; // 4b6a3d: pop esi
        R.ebx = (R.pop()) | 0; // 4b6a3e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6a3f: add esp, 0x200
        return R.ret(0); // 4b6a45: ret 
      case 0x4b6a46:
        R.push(0x9a62e4); // 4b6a46: push 0x9a62e4
        R.push((R.ebx >>> 0)); // 4b6a4b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6a4c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6a51: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6a54: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6a56: pop edi
        R.esi = (R.pop()) | 0; // 4b6a57: pop esi
        R.ebx = (R.pop()) | 0; // 4b6a58: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6a59: add esp, 0x200
        return R.ret(0); // 4b6a5f: ret 
      case 0x4b6a60:
        R.push(0x9a62c8); // 4b6a60: push 0x9a62c8
        R.push((R.ebx >>> 0)); // 4b6a65: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6a66: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6a6b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6a6e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6a70: pop edi
        R.esi = (R.pop()) | 0; // 4b6a71: pop esi
        R.ebx = (R.pop()) | 0; // 4b6a72: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6a73: add esp, 0x200
        return R.ret(0); // 4b6a79: ret 
      case 0x4b6a7a:
        R.push(0x9a62b0); // 4b6a7a: push 0x9a62b0
        R.push((R.ebx >>> 0)); // 4b6a7f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6a80: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6a85: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6a88: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6a8a: pop edi
        R.esi = (R.pop()) | 0; // 4b6a8b: pop esi
        R.ebx = (R.pop()) | 0; // 4b6a8c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6a8d: add esp, 0x200
        return R.ret(0); // 4b6a93: ret 
      case 0x4b6a94:
        R.push(0x9a6294); // 4b6a94: push 0x9a6294
        R.push((R.ebx >>> 0)); // 4b6a99: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6a9a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6a9f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6aa2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6aa4: pop edi
        R.esi = (R.pop()) | 0; // 4b6aa5: pop esi
        R.ebx = (R.pop()) | 0; // 4b6aa6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6aa7: add esp, 0x200
        return R.ret(0); // 4b6aad: ret 
      case 0x4b6aae:
        R.push(0x9a627c); // 4b6aae: push 0x9a627c
        R.push((R.ebx >>> 0)); // 4b6ab3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6ab4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6ab9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6abc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6abe: pop edi
        R.esi = (R.pop()) | 0; // 4b6abf: pop esi
        R.ebx = (R.pop()) | 0; // 4b6ac0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6ac1: add esp, 0x200
        return R.ret(0); // 4b6ac7: ret 
      case 0x4b6ac8:
        R.push(0xad9c64); // 4b6ac8: push 0xad9c64
        R.push(0x9a6254); // 4b6acd: push 0x9a6254
        R.push((R.ebx >>> 0)); // 4b6ad2: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6ad3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6ad8: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6adb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6add: pop edi
        R.esi = (R.pop()) | 0; // 4b6ade: pop esi
        R.ebx = (R.pop()) | 0; // 4b6adf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6ae0: add esp, 0x200
        return R.ret(0); // 4b6ae6: ret 
      case 0x4b6ae7:
        R.push(0x9a6240); // 4b6ae7: push 0x9a6240
        R.push((R.ebx >>> 0)); // 4b6aec: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6aed: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6af2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6af5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6af7: pop edi
        R.esi = (R.pop()) | 0; // 4b6af8: pop esi
        R.ebx = (R.pop()) | 0; // 4b6af9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6afa: add esp, 0x200
        return R.ret(0); // 4b6b00: ret 
      case 0x4b6b01:
        R.push(0x9a6224); // 4b6b01: push 0x9a6224
        R.push((R.ebx >>> 0)); // 4b6b06: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6b07: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6b0c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6b0f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6b11: pop edi
        R.esi = (R.pop()) | 0; // 4b6b12: pop esi
        R.ebx = (R.pop()) | 0; // 4b6b13: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6b14: add esp, 0x200
        return R.ret(0); // 4b6b1a: ret 
      case 0x4b6b1b:
        R.push(0x9a620c); // 4b6b1b: push 0x9a620c
        R.push((R.ebx >>> 0)); // 4b6b20: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6b21: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6b26: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6b29: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6b2b: pop edi
        R.esi = (R.pop()) | 0; // 4b6b2c: pop esi
        R.ebx = (R.pop()) | 0; // 4b6b2d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6b2e: add esp, 0x200
        return R.ret(0); // 4b6b34: ret 
      case 0x4b6b35:
        R.push(0x9a61f4); // 4b6b35: push 0x9a61f4
        R.push((R.ebx >>> 0)); // 4b6b3a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6b3b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6b40: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6b43: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6b45: pop edi
        R.esi = (R.pop()) | 0; // 4b6b46: pop esi
        R.ebx = (R.pop()) | 0; // 4b6b47: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6b48: add esp, 0x200
        return R.ret(0); // 4b6b4e: ret 
      case 0x4b6b4f:
        R.push(0xad9c64); // 4b6b4f: push 0xad9c64
        R.push(0x9a61cc); // 4b6b54: push 0x9a61cc
        R.push((R.ebx >>> 0)); // 4b6b59: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6b5a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6b5f: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6b62: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6b64: pop edi
        R.esi = (R.pop()) | 0; // 4b6b65: pop esi
        R.ebx = (R.pop()) | 0; // 4b6b66: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6b67: add esp, 0x200
        return R.ret(0); // 4b6b6d: ret 
      case 0x4b6b6e:
        R.push(0x9a61b4); // 4b6b6e: push 0x9a61b4
        R.push((R.ebx >>> 0)); // 4b6b73: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6b74: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6b79: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6b7c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6b7e: pop edi
        R.esi = (R.pop()) | 0; // 4b6b7f: pop esi
        R.ebx = (R.pop()) | 0; // 4b6b80: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6b81: add esp, 0x200
        return R.ret(0); // 4b6b87: ret 
      case 0x4b6b88:
        R.push(0x9a6198); // 4b6b88: push 0x9a6198
        R.push((R.ebx >>> 0)); // 4b6b8d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6b8e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6b93: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6b96: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6b98: pop edi
        R.esi = (R.pop()) | 0; // 4b6b99: pop esi
        R.ebx = (R.pop()) | 0; // 4b6b9a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6b9b: add esp, 0x200
        return R.ret(0); // 4b6ba1: ret 
      case 0x4b6ba2:
        R.push(0x9a6180); // 4b6ba2: push 0x9a6180
        R.push((R.ebx >>> 0)); // 4b6ba7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6ba8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6bad: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6bb0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6bb2: pop edi
        R.esi = (R.pop()) | 0; // 4b6bb3: pop esi
        R.ebx = (R.pop()) | 0; // 4b6bb4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6bb5: add esp, 0x200
        return R.ret(0); // 4b6bbb: ret 
      case 0x4b6bbc:
        R.push(0x9a6164); // 4b6bbc: push 0x9a6164
        R.push((R.ebx >>> 0)); // 4b6bc1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6bc2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6bc7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6bca: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6bcc: pop edi
        R.esi = (R.pop()) | 0; // 4b6bcd: pop esi
        R.ebx = (R.pop()) | 0; // 4b6bce: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6bcf: add esp, 0x200
        return R.ret(0); // 4b6bd5: ret 
      case 0x4b6bd6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 4b6bd6: cmp ax, 0x64
        if (!R.cL) { pc = 0x4b6ea1; continue; } // 4b6bda: jge 0x4b6ea1
        pc = 0x4b6be0; continue;
      case 0x4b6be0:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b6be0: movsx esi, ax
        R.eax = (((R.esi + -0x32) | 0)) | 0; // 4b6be3: lea eax, [esi - 0x32]
        R.sub((R.eax >>> 0), 0x2c, 32); // 4b6be6: cmp eax, 0x2c
        if (!R.cBE) { pc = 0x4b878c; continue; } // 4b6be9: ja 0x4b878c
        pc = 0x4b6bef; continue;
      case 0x4b6bef:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b6bef: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_4b9ce0_1u, 0x4b9ce0, 1, ((R.eax + 0x4b9ce0) | 0))) & 0xff) << 0)) | 0; // 4b6bf1: mov cl, byte ptr [eax + 0x4b9ce0]
        pc = [0x4b6bfe, 0x4b6c1d, 0x4b6c37, 0x4b6c51, 0x4b6c6b, 0x4b6c85, 0x4b6ca4, 0x4b6cbe, 0x4b6cd8, 0x4b6cf2, 0x4b6d0c, 0x4b6d2b, 0x4b6d45, 0x4b6d5f, 0x4b6d79, 0x4b6d93, 0x4b6db2, 0x4b6dcc, 0x4b6de6, 0x4b6e00, 0x4b6e1a, 0x4b6e39, 0x4b6e53, 0x4b6e6d, 0x4b6e87, 0x4b878c][R.ecx >>> 0]; continue; // 4b6bf7: jmp dword ptr [ecx*4 + 0x4b9c78]
      case 0x4b6bfe:
        R.push(0xad9c64); // 4b6bfe: push 0xad9c64
        R.push(0x9a613c); // 4b6c03: push 0x9a613c
        R.push((R.ebx >>> 0)); // 4b6c08: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6c09: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6c0e: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6c11: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6c13: pop edi
        R.esi = (R.pop()) | 0; // 4b6c14: pop esi
        R.ebx = (R.pop()) | 0; // 4b6c15: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6c16: add esp, 0x200
        return R.ret(0); // 4b6c1c: ret 
      case 0x4b6c1d:
        R.push(0x9a6128); // 4b6c1d: push 0x9a6128
        R.push((R.ebx >>> 0)); // 4b6c22: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6c23: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6c28: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6c2b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6c2d: pop edi
        R.esi = (R.pop()) | 0; // 4b6c2e: pop esi
        R.ebx = (R.pop()) | 0; // 4b6c2f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6c30: add esp, 0x200
        return R.ret(0); // 4b6c36: ret 
      case 0x4b6c37:
        R.push(0x9a610c); // 4b6c37: push 0x9a610c
        R.push((R.ebx >>> 0)); // 4b6c3c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6c3d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6c42: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6c45: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6c47: pop edi
        R.esi = (R.pop()) | 0; // 4b6c48: pop esi
        R.ebx = (R.pop()) | 0; // 4b6c49: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6c4a: add esp, 0x200
        return R.ret(0); // 4b6c50: ret 
      case 0x4b6c51:
        R.push(0x9a60f4); // 4b6c51: push 0x9a60f4
        R.push((R.ebx >>> 0)); // 4b6c56: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6c57: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6c5c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6c5f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6c61: pop edi
        R.esi = (R.pop()) | 0; // 4b6c62: pop esi
        R.ebx = (R.pop()) | 0; // 4b6c63: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6c64: add esp, 0x200
        return R.ret(0); // 4b6c6a: ret 
      case 0x4b6c6b:
        R.push(0x9a60dc); // 4b6c6b: push 0x9a60dc
        R.push((R.ebx >>> 0)); // 4b6c70: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6c71: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6c76: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6c79: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6c7b: pop edi
        R.esi = (R.pop()) | 0; // 4b6c7c: pop esi
        R.ebx = (R.pop()) | 0; // 4b6c7d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6c7e: add esp, 0x200
        return R.ret(0); // 4b6c84: ret 
      case 0x4b6c85:
        R.push(0xad9c64); // 4b6c85: push 0xad9c64
        R.push(0x9a60b4); // 4b6c8a: push 0x9a60b4
        R.push((R.ebx >>> 0)); // 4b6c8f: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6c90: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6c95: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6c98: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6c9a: pop edi
        R.esi = (R.pop()) | 0; // 4b6c9b: pop esi
        R.ebx = (R.pop()) | 0; // 4b6c9c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6c9d: add esp, 0x200
        return R.ret(0); // 4b6ca3: ret 
      case 0x4b6ca4:
        R.push(0x9a60a0); // 4b6ca4: push 0x9a60a0
        R.push((R.ebx >>> 0)); // 4b6ca9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6caa: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6caf: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6cb2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6cb4: pop edi
        R.esi = (R.pop()) | 0; // 4b6cb5: pop esi
        R.ebx = (R.pop()) | 0; // 4b6cb6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6cb7: add esp, 0x200
        return R.ret(0); // 4b6cbd: ret 
      case 0x4b6cbe:
        R.push(0x9a6084); // 4b6cbe: push 0x9a6084
        R.push((R.ebx >>> 0)); // 4b6cc3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6cc4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6cc9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6ccc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6cce: pop edi
        R.esi = (R.pop()) | 0; // 4b6ccf: pop esi
        R.ebx = (R.pop()) | 0; // 4b6cd0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6cd1: add esp, 0x200
        return R.ret(0); // 4b6cd7: ret 
      case 0x4b6cd8:
        R.push(0x9a606c); // 4b6cd8: push 0x9a606c
        R.push((R.ebx >>> 0)); // 4b6cdd: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6cde: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6ce3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6ce6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6ce8: pop edi
        R.esi = (R.pop()) | 0; // 4b6ce9: pop esi
        R.ebx = (R.pop()) | 0; // 4b6cea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6ceb: add esp, 0x200
        return R.ret(0); // 4b6cf1: ret 
      case 0x4b6cf2:
        R.push(0x9a6054); // 4b6cf2: push 0x9a6054
        R.push((R.ebx >>> 0)); // 4b6cf7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6cf8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6cfd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6d00: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6d02: pop edi
        R.esi = (R.pop()) | 0; // 4b6d03: pop esi
        R.ebx = (R.pop()) | 0; // 4b6d04: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6d05: add esp, 0x200
        return R.ret(0); // 4b6d0b: ret 
      case 0x4b6d0c:
        R.push(0xad9c64); // 4b6d0c: push 0xad9c64
        R.push(0x9a6028); // 4b6d11: push 0x9a6028
        R.push((R.ebx >>> 0)); // 4b6d16: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6d17: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6d1c: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6d1f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6d21: pop edi
        R.esi = (R.pop()) | 0; // 4b6d22: pop esi
        R.ebx = (R.pop()) | 0; // 4b6d23: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6d24: add esp, 0x200
        return R.ret(0); // 4b6d2a: ret 
      case 0x4b6d2b:
        R.push(0x9a6010); // 4b6d2b: push 0x9a6010
        R.push((R.ebx >>> 0)); // 4b6d30: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6d31: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6d36: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6d39: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6d3b: pop edi
        R.esi = (R.pop()) | 0; // 4b6d3c: pop esi
        R.ebx = (R.pop()) | 0; // 4b6d3d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6d3e: add esp, 0x200
        return R.ret(0); // 4b6d44: ret 
      case 0x4b6d45:
        R.push(0x9a5ff0); // 4b6d45: push 0x9a5ff0
        R.push((R.ebx >>> 0)); // 4b6d4a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6d4b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6d50: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6d53: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6d55: pop edi
        R.esi = (R.pop()) | 0; // 4b6d56: pop esi
        R.ebx = (R.pop()) | 0; // 4b6d57: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6d58: add esp, 0x200
        return R.ret(0); // 4b6d5e: ret 
      case 0x4b6d5f:
        R.push(0x9a5fd4); // 4b6d5f: push 0x9a5fd4
        R.push((R.ebx >>> 0)); // 4b6d64: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6d65: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6d6a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6d6d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6d6f: pop edi
        R.esi = (R.pop()) | 0; // 4b6d70: pop esi
        R.ebx = (R.pop()) | 0; // 4b6d71: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6d72: add esp, 0x200
        return R.ret(0); // 4b6d78: ret 
      case 0x4b6d79:
        R.push(0x9a5fb8); // 4b6d79: push 0x9a5fb8
        R.push((R.ebx >>> 0)); // 4b6d7e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6d7f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6d84: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6d87: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6d89: pop edi
        R.esi = (R.pop()) | 0; // 4b6d8a: pop esi
        R.ebx = (R.pop()) | 0; // 4b6d8b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6d8c: add esp, 0x200
        return R.ret(0); // 4b6d92: ret 
      case 0x4b6d93:
        R.push(0xad9c64); // 4b6d93: push 0xad9c64
        R.push(0x9a5f90); // 4b6d98: push 0x9a5f90
        R.push((R.ebx >>> 0)); // 4b6d9d: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6d9e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6da3: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6da6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6da8: pop edi
        R.esi = (R.pop()) | 0; // 4b6da9: pop esi
        R.ebx = (R.pop()) | 0; // 4b6daa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6dab: add esp, 0x200
        return R.ret(0); // 4b6db1: ret 
      case 0x4b6db2:
        R.push(0x9a5f78); // 4b6db2: push 0x9a5f78
        R.push((R.ebx >>> 0)); // 4b6db7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6db8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6dbd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6dc0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6dc2: pop edi
        R.esi = (R.pop()) | 0; // 4b6dc3: pop esi
        R.ebx = (R.pop()) | 0; // 4b6dc4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6dc5: add esp, 0x200
        return R.ret(0); // 4b6dcb: ret 
      case 0x4b6dcc:
        R.push(0x9a5f5c); // 4b6dcc: push 0x9a5f5c
        R.push((R.ebx >>> 0)); // 4b6dd1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6dd2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6dd7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6dda: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6ddc: pop edi
        R.esi = (R.pop()) | 0; // 4b6ddd: pop esi
        R.ebx = (R.pop()) | 0; // 4b6dde: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6ddf: add esp, 0x200
        return R.ret(0); // 4b6de5: ret 
      case 0x4b6de6:
        R.push(0x9a5f44); // 4b6de6: push 0x9a5f44
        R.push((R.ebx >>> 0)); // 4b6deb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6dec: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6df1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6df4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6df6: pop edi
        R.esi = (R.pop()) | 0; // 4b6df7: pop esi
        R.ebx = (R.pop()) | 0; // 4b6df8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6df9: add esp, 0x200
        return R.ret(0); // 4b6dff: ret 
      case 0x4b6e00:
        R.push(0x9a5f28); // 4b6e00: push 0x9a5f28
        R.push((R.ebx >>> 0)); // 4b6e05: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6e06: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6e0b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6e0e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6e10: pop edi
        R.esi = (R.pop()) | 0; // 4b6e11: pop esi
        R.ebx = (R.pop()) | 0; // 4b6e12: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6e13: add esp, 0x200
        return R.ret(0); // 4b6e19: ret 
      case 0x4b6e1a:
        R.push(0xad9c64); // 4b6e1a: push 0xad9c64
        R.push(0x9a5f00); // 4b6e1f: push 0x9a5f00
        R.push((R.ebx >>> 0)); // 4b6e24: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6e25: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6e2a: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6e2d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6e2f: pop edi
        R.esi = (R.pop()) | 0; // 4b6e30: pop esi
        R.ebx = (R.pop()) | 0; // 4b6e31: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6e32: add esp, 0x200
        return R.ret(0); // 4b6e38: ret 
      case 0x4b6e39:
        R.push(0x9a5eec); // 4b6e39: push 0x9a5eec
        R.push((R.ebx >>> 0)); // 4b6e3e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6e3f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6e44: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6e47: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6e49: pop edi
        R.esi = (R.pop()) | 0; // 4b6e4a: pop esi
        R.ebx = (R.pop()) | 0; // 4b6e4b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6e4c: add esp, 0x200
        return R.ret(0); // 4b6e52: ret 
      case 0x4b6e53:
        R.push(0x9a5ed0); // 4b6e53: push 0x9a5ed0
        R.push((R.ebx >>> 0)); // 4b6e58: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6e59: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6e5e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6e61: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6e63: pop edi
        R.esi = (R.pop()) | 0; // 4b6e64: pop esi
        R.ebx = (R.pop()) | 0; // 4b6e65: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6e66: add esp, 0x200
        return R.ret(0); // 4b6e6c: ret 
      case 0x4b6e6d:
        R.push(0x9a5eb8); // 4b6e6d: push 0x9a5eb8
        R.push((R.ebx >>> 0)); // 4b6e72: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6e73: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6e78: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6e7b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6e7d: pop edi
        R.esi = (R.pop()) | 0; // 4b6e7e: pop esi
        R.ebx = (R.pop()) | 0; // 4b6e7f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6e80: add esp, 0x200
        return R.ret(0); // 4b6e86: ret 
      case 0x4b6e87:
        R.push(0x9a5ea0); // 4b6e87: push 0x9a5ea0
        R.push((R.ebx >>> 0)); // 4b6e8c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6e8d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6e92: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6e95: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6e97: pop edi
        R.esi = (R.pop()) | 0; // 4b6e98: pop esi
        R.ebx = (R.pop()) | 0; // 4b6e99: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6e9a: add esp, 0x200
        return R.ret(0); // 4b6ea0: ret 
      case 0x4b6ea1:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa0, 16); // 4b6ea1: cmp ax, 0xa0
        if (!R.cL) { pc = 0x4b722d; continue; } // 4b6ea5: jge 0x4b722d
        pc = 0x4b6eab; continue;
      case 0x4b6eab:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b6eab: movsx esi, ax
        R.eax = (((R.esi + -0x64) | 0)) | 0; // 4b6eae: lea eax, [esi - 0x64]
        R.sub((R.eax >>> 0), 0x37, 32); // 4b6eb1: cmp eax, 0x37
        if (!R.cBE) { pc = 0x4b878c; continue; } // 4b6eb4: ja 0x4b878c
        pc = 0x4b6eba; continue;
      case 0x4b6eba:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b6eba: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_4b9d98_1u, 0x4b9d98, 1, ((R.eax + 0x4b9d98) | 0))) & 0xff) << 0)) | 0; // 4b6ebc: mov dl, byte ptr [eax + 0x4b9d98]
        pc = [0x4b6ec9, 0x4b6ee8, 0x4b6f02, 0x4b6f1c, 0x4b6f36, 0x4b6f50, 0x4b6f6f, 0x4b6f89, 0x4b6fa3, 0x4b6fbd, 0x4b6fd7, 0x4b6ff1, 0x4b700b, 0x4b7025, 0x4b703f, 0x4b7059, 0x4b7073, 0x4b708d, 0x4b70a7, 0x4b70c1, 0x4b70db, 0x4b70f5, 0x4b710f, 0x4b7129, 0x4b7143, 0x4b715d, 0x4b7177, 0x4b7191, 0x4b71ab, 0x4b71c5, 0x4b71df, 0x4b71f9, 0x4b7213, 0x4b878c][R.edx >>> 0]; continue; // 4b6ec2: jmp dword ptr [edx*4 + 0x4b9d10]
      case 0x4b6ec9:
        R.push(0xad9c64); // 4b6ec9: push 0xad9c64
        R.push(0x9a5e78); // 4b6ece: push 0x9a5e78
        R.push((R.ebx >>> 0)); // 4b6ed3: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6ed4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6ed9: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6edc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6ede: pop edi
        R.esi = (R.pop()) | 0; // 4b6edf: pop esi
        R.ebx = (R.pop()) | 0; // 4b6ee0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6ee1: add esp, 0x200
        return R.ret(0); // 4b6ee7: ret 
      case 0x4b6ee8:
        R.push(0x9a5e64); // 4b6ee8: push 0x9a5e64
        R.push((R.ebx >>> 0)); // 4b6eed: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6eee: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6ef3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6ef6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6ef8: pop edi
        R.esi = (R.pop()) | 0; // 4b6ef9: pop esi
        R.ebx = (R.pop()) | 0; // 4b6efa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6efb: add esp, 0x200
        return R.ret(0); // 4b6f01: ret 
      case 0x4b6f02:
        R.push(0x9a5e48); // 4b6f02: push 0x9a5e48
        R.push((R.ebx >>> 0)); // 4b6f07: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6f08: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6f0d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6f10: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6f12: pop edi
        R.esi = (R.pop()) | 0; // 4b6f13: pop esi
        R.ebx = (R.pop()) | 0; // 4b6f14: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6f15: add esp, 0x200
        return R.ret(0); // 4b6f1b: ret 
      case 0x4b6f1c:
        R.push(0x9a5e30); // 4b6f1c: push 0x9a5e30
        R.push((R.ebx >>> 0)); // 4b6f21: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6f22: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6f27: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6f2a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6f2c: pop edi
        R.esi = (R.pop()) | 0; // 4b6f2d: pop esi
        R.ebx = (R.pop()) | 0; // 4b6f2e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6f2f: add esp, 0x200
        return R.ret(0); // 4b6f35: ret 
      case 0x4b6f36:
        R.push(0x9a5e18); // 4b6f36: push 0x9a5e18
        R.push((R.ebx >>> 0)); // 4b6f3b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6f3c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6f41: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6f44: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6f46: pop edi
        R.esi = (R.pop()) | 0; // 4b6f47: pop esi
        R.ebx = (R.pop()) | 0; // 4b6f48: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6f49: add esp, 0x200
        return R.ret(0); // 4b6f4f: ret 
      case 0x4b6f50:
        R.push(0xad9c64); // 4b6f50: push 0xad9c64
        R.push(0x9a5dec); // 4b6f55: push 0x9a5dec
        R.push((R.ebx >>> 0)); // 4b6f5a: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b6f5b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b6f60: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6f63: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6f65: pop edi
        R.esi = (R.pop()) | 0; // 4b6f66: pop esi
        R.ebx = (R.pop()) | 0; // 4b6f67: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6f68: add esp, 0x200
        return R.ret(0); // 4b6f6e: ret 
      case 0x4b6f6f:
        R.push(0x9a5dd4); // 4b6f6f: push 0x9a5dd4
        R.push((R.ebx >>> 0)); // 4b6f74: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6f75: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6f7a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6f7d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6f7f: pop edi
        R.esi = (R.pop()) | 0; // 4b6f80: pop esi
        R.ebx = (R.pop()) | 0; // 4b6f81: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6f82: add esp, 0x200
        return R.ret(0); // 4b6f88: ret 
      case 0x4b6f89:
        R.push(0x9a5db4); // 4b6f89: push 0x9a5db4
        R.push((R.ebx >>> 0)); // 4b6f8e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6f8f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6f94: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6f97: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6f99: pop edi
        R.esi = (R.pop()) | 0; // 4b6f9a: pop esi
        R.ebx = (R.pop()) | 0; // 4b6f9b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6f9c: add esp, 0x200
        return R.ret(0); // 4b6fa2: ret 
      case 0x4b6fa3:
        R.push(0x9a5d98); // 4b6fa3: push 0x9a5d98
        R.push((R.ebx >>> 0)); // 4b6fa8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6fa9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6fae: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6fb1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6fb3: pop edi
        R.esi = (R.pop()) | 0; // 4b6fb4: pop esi
        R.ebx = (R.pop()) | 0; // 4b6fb5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6fb6: add esp, 0x200
        return R.ret(0); // 4b6fbc: ret 
      case 0x4b6fbd:
        R.push(0x9a5d7c); // 4b6fbd: push 0x9a5d7c
        R.push((R.ebx >>> 0)); // 4b6fc2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6fc3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6fc8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6fcb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6fcd: pop edi
        R.esi = (R.pop()) | 0; // 4b6fce: pop esi
        R.ebx = (R.pop()) | 0; // 4b6fcf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6fd0: add esp, 0x200
        return R.ret(0); // 4b6fd6: ret 
      case 0x4b6fd7:
        R.push(0x9a5d6c); // 4b6fd7: push 0x9a5d6c
        R.push((R.ebx >>> 0)); // 4b6fdc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6fdd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6fe2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6fe5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b6fe7: pop edi
        R.esi = (R.pop()) | 0; // 4b6fe8: pop esi
        R.ebx = (R.pop()) | 0; // 4b6fe9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b6fea: add esp, 0x200
        return R.ret(0); // 4b6ff0: ret 
      case 0x4b6ff1:
        R.push(0x9a5d54); // 4b6ff1: push 0x9a5d54
        R.push((R.ebx >>> 0)); // 4b6ff6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b6ff7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b6ffc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b6fff: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7001: pop edi
        R.esi = (R.pop()) | 0; // 4b7002: pop esi
        R.ebx = (R.pop()) | 0; // 4b7003: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7004: add esp, 0x200
        return R.ret(0); // 4b700a: ret 
      case 0x4b700b:
        R.push(0x9a5d34); // 4b700b: push 0x9a5d34
        R.push((R.ebx >>> 0)); // 4b7010: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7011: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7016: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7019: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b701b: pop edi
        R.esi = (R.pop()) | 0; // 4b701c: pop esi
        R.ebx = (R.pop()) | 0; // 4b701d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b701e: add esp, 0x200
        return R.ret(0); // 4b7024: ret 
      case 0x4b7025:
        R.push(0x9a5d18); // 4b7025: push 0x9a5d18
        R.push((R.ebx >>> 0)); // 4b702a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b702b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7030: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7033: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7035: pop edi
        R.esi = (R.pop()) | 0; // 4b7036: pop esi
        R.ebx = (R.pop()) | 0; // 4b7037: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7038: add esp, 0x200
        return R.ret(0); // 4b703e: ret 
      case 0x4b703f:
        R.push(0x9a5cfc); // 4b703f: push 0x9a5cfc
        R.push((R.ebx >>> 0)); // 4b7044: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7045: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b704a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b704d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b704f: pop edi
        R.esi = (R.pop()) | 0; // 4b7050: pop esi
        R.ebx = (R.pop()) | 0; // 4b7051: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7052: add esp, 0x200
        return R.ret(0); // 4b7058: ret 
      case 0x4b7059:
        R.push(0x9a5ce4); // 4b7059: push 0x9a5ce4
        R.push((R.ebx >>> 0)); // 4b705e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b705f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7064: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7067: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7069: pop edi
        R.esi = (R.pop()) | 0; // 4b706a: pop esi
        R.ebx = (R.pop()) | 0; // 4b706b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b706c: add esp, 0x200
        return R.ret(0); // 4b7072: ret 
      case 0x4b7073:
        R.push(0x9a5cd8); // 4b7073: push 0x9a5cd8
        R.push((R.ebx >>> 0)); // 4b7078: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7079: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b707e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7081: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7083: pop edi
        R.esi = (R.pop()) | 0; // 4b7084: pop esi
        R.ebx = (R.pop()) | 0; // 4b7085: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7086: add esp, 0x200
        return R.ret(0); // 4b708c: ret 
      case 0x4b708d:
        R.push(0x9a5cc4); // 4b708d: push 0x9a5cc4
        R.push((R.ebx >>> 0)); // 4b7092: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7093: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7098: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b709b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b709d: pop edi
        R.esi = (R.pop()) | 0; // 4b709e: pop esi
        R.ebx = (R.pop()) | 0; // 4b709f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b70a0: add esp, 0x200
        return R.ret(0); // 4b70a6: ret 
      case 0x4b70a7:
        R.push(0x9a5ca8); // 4b70a7: push 0x9a5ca8
        R.push((R.ebx >>> 0)); // 4b70ac: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b70ad: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b70b2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b70b5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b70b7: pop edi
        R.esi = (R.pop()) | 0; // 4b70b8: pop esi
        R.ebx = (R.pop()) | 0; // 4b70b9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b70ba: add esp, 0x200
        return R.ret(0); // 4b70c0: ret 
      case 0x4b70c1:
        R.push(0x9a5c90); // 4b70c1: push 0x9a5c90
        R.push((R.ebx >>> 0)); // 4b70c6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b70c7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b70cc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b70cf: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b70d1: pop edi
        R.esi = (R.pop()) | 0; // 4b70d2: pop esi
        R.ebx = (R.pop()) | 0; // 4b70d3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b70d4: add esp, 0x200
        return R.ret(0); // 4b70da: ret 
      case 0x4b70db:
        R.push(0x9a5c78); // 4b70db: push 0x9a5c78
        R.push((R.ebx >>> 0)); // 4b70e0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b70e1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b70e6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b70e9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b70eb: pop edi
        R.esi = (R.pop()) | 0; // 4b70ec: pop esi
        R.ebx = (R.pop()) | 0; // 4b70ed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b70ee: add esp, 0x200
        return R.ret(0); // 4b70f4: ret 
      case 0x4b70f5:
        R.push(0x9a5c64); // 4b70f5: push 0x9a5c64
        R.push((R.ebx >>> 0)); // 4b70fa: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b70fb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7100: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7103: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7105: pop edi
        R.esi = (R.pop()) | 0; // 4b7106: pop esi
        R.ebx = (R.pop()) | 0; // 4b7107: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7108: add esp, 0x200
        return R.ret(0); // 4b710e: ret 
      case 0x4b710f:
        R.push(0x9a5c4c); // 4b710f: push 0x9a5c4c
        R.push((R.ebx >>> 0)); // 4b7114: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7115: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b711a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b711d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b711f: pop edi
        R.esi = (R.pop()) | 0; // 4b7120: pop esi
        R.ebx = (R.pop()) | 0; // 4b7121: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7122: add esp, 0x200
        return R.ret(0); // 4b7128: ret 
      case 0x4b7129:
        R.push(0x9a5c30); // 4b7129: push 0x9a5c30
        R.push((R.ebx >>> 0)); // 4b712e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b712f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7134: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7137: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7139: pop edi
        R.esi = (R.pop()) | 0; // 4b713a: pop esi
        R.ebx = (R.pop()) | 0; // 4b713b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b713c: add esp, 0x200
        return R.ret(0); // 4b7142: ret 
      case 0x4b7143:
        R.push(0x9a5c0c); // 4b7143: push 0x9a5c0c
        R.push((R.ebx >>> 0)); // 4b7148: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7149: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b714e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7151: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7153: pop edi
        R.esi = (R.pop()) | 0; // 4b7154: pop esi
        R.ebx = (R.pop()) | 0; // 4b7155: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7156: add esp, 0x200
        return R.ret(0); // 4b715c: ret 
      case 0x4b715d:
        R.push(0x9a5bec); // 4b715d: push 0x9a5bec
        R.push((R.ebx >>> 0)); // 4b7162: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7163: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7168: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b716b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b716d: pop edi
        R.esi = (R.pop()) | 0; // 4b716e: pop esi
        R.ebx = (R.pop()) | 0; // 4b716f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7170: add esp, 0x200
        return R.ret(0); // 4b7176: ret 
      case 0x4b7177:
        R.push(0x9a5bcc); // 4b7177: push 0x9a5bcc
        R.push((R.ebx >>> 0)); // 4b717c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b717d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7182: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7185: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7187: pop edi
        R.esi = (R.pop()) | 0; // 4b7188: pop esi
        R.ebx = (R.pop()) | 0; // 4b7189: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b718a: add esp, 0x200
        return R.ret(0); // 4b7190: ret 
      case 0x4b7191:
        R.push(0x9a5bc4); // 4b7191: push 0x9a5bc4
        R.push((R.ebx >>> 0)); // 4b7196: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7197: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b719c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b719f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b71a1: pop edi
        R.esi = (R.pop()) | 0; // 4b71a2: pop esi
        R.ebx = (R.pop()) | 0; // 4b71a3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b71a4: add esp, 0x200
        return R.ret(0); // 4b71aa: ret 
      case 0x4b71ab:
        R.push(0x9a5bb4); // 4b71ab: push 0x9a5bb4
        R.push((R.ebx >>> 0)); // 4b71b0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b71b1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b71b6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b71b9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b71bb: pop edi
        R.esi = (R.pop()) | 0; // 4b71bc: pop esi
        R.ebx = (R.pop()) | 0; // 4b71bd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b71be: add esp, 0x200
        return R.ret(0); // 4b71c4: ret 
      case 0x4b71c5:
        R.push(0x9a5b9c); // 4b71c5: push 0x9a5b9c
        R.push((R.ebx >>> 0)); // 4b71ca: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b71cb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b71d0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b71d3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b71d5: pop edi
        R.esi = (R.pop()) | 0; // 4b71d6: pop esi
        R.ebx = (R.pop()) | 0; // 4b71d7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b71d8: add esp, 0x200
        return R.ret(0); // 4b71de: ret 
      case 0x4b71df:
        R.push(0x9a5b88); // 4b71df: push 0x9a5b88
        R.push((R.ebx >>> 0)); // 4b71e4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b71e5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b71ea: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b71ed: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b71ef: pop edi
        R.esi = (R.pop()) | 0; // 4b71f0: pop esi
        R.ebx = (R.pop()) | 0; // 4b71f1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b71f2: add esp, 0x200
        return R.ret(0); // 4b71f8: ret 
      case 0x4b71f9:
        R.push(0x9a5b74); // 4b71f9: push 0x9a5b74
        R.push((R.ebx >>> 0)); // 4b71fe: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b71ff: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7204: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7207: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7209: pop edi
        R.esi = (R.pop()) | 0; // 4b720a: pop esi
        R.ebx = (R.pop()) | 0; // 4b720b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b720c: add esp, 0x200
        return R.ret(0); // 4b7212: ret 
      case 0x4b7213:
        R.push(0x9a5b64); // 4b7213: push 0x9a5b64
        R.push((R.ebx >>> 0)); // 4b7218: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7219: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b721e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7221: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7223: pop edi
        R.esi = (R.pop()) | 0; // 4b7224: pop esi
        R.ebx = (R.pop()) | 0; // 4b7225: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7226: add esp, 0x200
        return R.ret(0); // 4b722c: ret 
      case 0x4b722d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 4b722d: cmp ax, 0x3e8
        if (!R.cL) { pc = 0x4b7956; continue; } // 4b7231: jge 0x4b7956
        pc = 0x4b7237; continue;
      case 0x4b7237:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b7237: movsx esi, ax
        R.eax = (((R.esi + -0xa0) | 0)) | 0; // 4b723a: lea eax, [esi - 0xa0]
        R.sub((R.eax >>> 0), 0xd6, 32); // 4b7240: cmp eax, 0xd6
        if (!R.cBE) { pc = 0x4b878c; continue; } // 4b7245: ja 0x4b878c
        pc = 0x4b724b; continue;
      case 0x4b724b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b724b: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_4b9f1c_1u, 0x4b9f1c, 1, ((R.eax + 0x4b9f1c) | 0))) & 0xff) << 0)) | 0; // 4b724d: mov cl, byte ptr [eax + 0x4b9f1c]
        pc = [0x4b725a, 0x4b7274, 0x4b728e, 0x4b72a8, 0x4b72c2, 0x4b72dc, 0x4b72f6, 0x4b7310, 0x4b732a, 0x4b7344, 0x4b735e, 0x4b7378, 0x4b7392, 0x4b73ac, 0x4b73c6, 0x4b73e0, 0x4b73fa, 0x4b7414, 0x4b742e, 0x4b7448, 0x4b7462, 0x4b7481, 0x4b749b, 0x4b74b5, 0x4b74cf, 0x4b74e9, 0x4b7508, 0x4b7522, 0x4b753c, 0x4b7556, 0x4b7570, 0x4b758f, 0x4b75a9, 0x4b75c3, 0x4b75dd, 0x4b75f7, 0x4b7616, 0x4b7630, 0x4b764a, 0x4b7664, 0x4b562e, 0x4b5648, 0x4b5662, 0x4b567c, 0x4b767e, 0x4b7698, 0x4b56ca, 0x4b76b2, 0x4b76cc, 0x4b5718, 0x4b76e6, 0x4b7700, 0x4b5766, 0x4b771a, 0x4b7734, 0x4b57b4, 0x4b774e, 0x4b7768, 0x4b5802, 0x4b710f, 0x4b7129, 0x4b7143, 0x4b715d, 0x4b7177, 0x4b7782, 0x4b779c, 0x4b77b6, 0x4b77d0, 0x4b77ea, 0x4b7804, 0x4b781e, 0x4b7838, 0x4b7852, 0x4b786c, 0x4b7886, 0x4b78a0, 0x4b78ba, 0x4b78d4, 0x4b78ee, 0x4b7908, 0x4b7922, 0x4b793c, 0x4b878c][R.ecx >>> 0]; continue; // 4b7253: jmp dword ptr [ecx*4 + 0x4b9dd0]
      case 0x4b725a:
        R.push(0x9a5b58); // 4b725a: push 0x9a5b58
        R.push((R.ebx >>> 0)); // 4b725f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7260: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7265: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7268: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b726a: pop edi
        R.esi = (R.pop()) | 0; // 4b726b: pop esi
        R.ebx = (R.pop()) | 0; // 4b726c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b726d: add esp, 0x200
        return R.ret(0); // 4b7273: ret 
      case 0x4b7274:
        R.push(0x9a5b48); // 4b7274: push 0x9a5b48
        R.push((R.ebx >>> 0)); // 4b7279: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b727a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b727f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7282: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7284: pop edi
        R.esi = (R.pop()) | 0; // 4b7285: pop esi
        R.ebx = (R.pop()) | 0; // 4b7286: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7287: add esp, 0x200
        return R.ret(0); // 4b728d: ret 
      case 0x4b728e:
        R.push(0x9a5b30); // 4b728e: push 0x9a5b30
        R.push((R.ebx >>> 0)); // 4b7293: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7294: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7299: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b729c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b729e: pop edi
        R.esi = (R.pop()) | 0; // 4b729f: pop esi
        R.ebx = (R.pop()) | 0; // 4b72a0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b72a1: add esp, 0x200
        return R.ret(0); // 4b72a7: ret 
      case 0x4b72a8:
        R.push(0x9a5b1c); // 4b72a8: push 0x9a5b1c
        R.push((R.ebx >>> 0)); // 4b72ad: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b72ae: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b72b3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b72b6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b72b8: pop edi
        R.esi = (R.pop()) | 0; // 4b72b9: pop esi
        R.ebx = (R.pop()) | 0; // 4b72ba: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b72bb: add esp, 0x200
        return R.ret(0); // 4b72c1: ret 
      case 0x4b72c2:
        R.push(0x9a5b08); // 4b72c2: push 0x9a5b08
        R.push((R.ebx >>> 0)); // 4b72c7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b72c8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b72cd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b72d0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b72d2: pop edi
        R.esi = (R.pop()) | 0; // 4b72d3: pop esi
        R.ebx = (R.pop()) | 0; // 4b72d4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b72d5: add esp, 0x200
        return R.ret(0); // 4b72db: ret 
      case 0x4b72dc:
        R.push(0x9a5af8); // 4b72dc: push 0x9a5af8
        R.push((R.ebx >>> 0)); // 4b72e1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b72e2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b72e7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b72ea: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b72ec: pop edi
        R.esi = (R.pop()) | 0; // 4b72ed: pop esi
        R.ebx = (R.pop()) | 0; // 4b72ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b72ef: add esp, 0x200
        return R.ret(0); // 4b72f5: ret 
      case 0x4b72f6:
        R.push(0x9a5ae0); // 4b72f6: push 0x9a5ae0
        R.push((R.ebx >>> 0)); // 4b72fb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b72fc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7301: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7304: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7306: pop edi
        R.esi = (R.pop()) | 0; // 4b7307: pop esi
        R.ebx = (R.pop()) | 0; // 4b7308: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7309: add esp, 0x200
        return R.ret(0); // 4b730f: ret 
      case 0x4b7310:
        R.push(0x9a5ac0); // 4b7310: push 0x9a5ac0
        R.push((R.ebx >>> 0)); // 4b7315: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7316: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b731b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b731e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7320: pop edi
        R.esi = (R.pop()) | 0; // 4b7321: pop esi
        R.ebx = (R.pop()) | 0; // 4b7322: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7323: add esp, 0x200
        return R.ret(0); // 4b7329: ret 
      case 0x4b732a:
        R.push(0x9a5aa4); // 4b732a: push 0x9a5aa4
        R.push((R.ebx >>> 0)); // 4b732f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7330: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7335: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7338: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b733a: pop edi
        R.esi = (R.pop()) | 0; // 4b733b: pop esi
        R.ebx = (R.pop()) | 0; // 4b733c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b733d: add esp, 0x200
        return R.ret(0); // 4b7343: ret 
      case 0x4b7344:
        R.push(0x9a5a88); // 4b7344: push 0x9a5a88
        R.push((R.ebx >>> 0)); // 4b7349: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b734a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b734f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7352: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7354: pop edi
        R.esi = (R.pop()) | 0; // 4b7355: pop esi
        R.ebx = (R.pop()) | 0; // 4b7356: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7357: add esp, 0x200
        return R.ret(0); // 4b735d: ret 
      case 0x4b735e:
        R.push(0x9a5a74); // 4b735e: push 0x9a5a74
        R.push((R.ebx >>> 0)); // 4b7363: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7364: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7369: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b736c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b736e: pop edi
        R.esi = (R.pop()) | 0; // 4b736f: pop esi
        R.ebx = (R.pop()) | 0; // 4b7370: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7371: add esp, 0x200
        return R.ret(0); // 4b7377: ret 
      case 0x4b7378:
        R.push(0x9a5a58); // 4b7378: push 0x9a5a58
        R.push((R.ebx >>> 0)); // 4b737d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b737e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7383: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7386: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7388: pop edi
        R.esi = (R.pop()) | 0; // 4b7389: pop esi
        R.ebx = (R.pop()) | 0; // 4b738a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b738b: add esp, 0x200
        return R.ret(0); // 4b7391: ret 
      case 0x4b7392:
        R.push(0x9a5a34); // 4b7392: push 0x9a5a34
        R.push((R.ebx >>> 0)); // 4b7397: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7398: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b739d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b73a0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b73a2: pop edi
        R.esi = (R.pop()) | 0; // 4b73a3: pop esi
        R.ebx = (R.pop()) | 0; // 4b73a4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b73a5: add esp, 0x200
        return R.ret(0); // 4b73ab: ret 
      case 0x4b73ac:
        R.push(0x9a5a14); // 4b73ac: push 0x9a5a14
        R.push((R.ebx >>> 0)); // 4b73b1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b73b2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b73b7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b73ba: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b73bc: pop edi
        R.esi = (R.pop()) | 0; // 4b73bd: pop esi
        R.ebx = (R.pop()) | 0; // 4b73be: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b73bf: add esp, 0x200
        return R.ret(0); // 4b73c5: ret 
      case 0x4b73c6:
        R.push(0x9a59f4); // 4b73c6: push 0x9a59f4
        R.push((R.ebx >>> 0)); // 4b73cb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b73cc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b73d1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b73d4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b73d6: pop edi
        R.esi = (R.pop()) | 0; // 4b73d7: pop esi
        R.ebx = (R.pop()) | 0; // 4b73d8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b73d9: add esp, 0x200
        return R.ret(0); // 4b73df: ret 
      case 0x4b73e0:
        R.push(0x9a59e8); // 4b73e0: push 0x9a59e8
        R.push((R.ebx >>> 0)); // 4b73e5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b73e6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b73eb: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b73ee: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b73f0: pop edi
        R.esi = (R.pop()) | 0; // 4b73f1: pop esi
        R.ebx = (R.pop()) | 0; // 4b73f2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b73f3: add esp, 0x200
        return R.ret(0); // 4b73f9: ret 
      case 0x4b73fa:
        R.push(0x9a59d8); // 4b73fa: push 0x9a59d8
        R.push((R.ebx >>> 0)); // 4b73ff: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7400: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7405: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7408: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b740a: pop edi
        R.esi = (R.pop()) | 0; // 4b740b: pop esi
        R.ebx = (R.pop()) | 0; // 4b740c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b740d: add esp, 0x200
        return R.ret(0); // 4b7413: ret 
      case 0x4b7414:
        R.push(0x9a59c0); // 4b7414: push 0x9a59c0
        R.push((R.ebx >>> 0)); // 4b7419: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b741a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b741f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7422: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7424: pop edi
        R.esi = (R.pop()) | 0; // 4b7425: pop esi
        R.ebx = (R.pop()) | 0; // 4b7426: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7427: add esp, 0x200
        return R.ret(0); // 4b742d: ret 
      case 0x4b742e:
        R.push(0x9a59ac); // 4b742e: push 0x9a59ac
        R.push((R.ebx >>> 0)); // 4b7433: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7434: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7439: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b743c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b743e: pop edi
        R.esi = (R.pop()) | 0; // 4b743f: pop esi
        R.ebx = (R.pop()) | 0; // 4b7440: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7441: add esp, 0x200
        return R.ret(0); // 4b7447: ret 
      case 0x4b7448:
        R.push(0x9a5998); // 4b7448: push 0x9a5998
        R.push((R.ebx >>> 0)); // 4b744d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b744e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7453: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7456: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7458: pop edi
        R.esi = (R.pop()) | 0; // 4b7459: pop esi
        R.ebx = (R.pop()) | 0; // 4b745a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b745b: add esp, 0x200
        return R.ret(0); // 4b7461: ret 
      case 0x4b7462:
        R.push(0xad9c64); // 4b7462: push 0xad9c64
        R.push(0x9a5964); // 4b7467: push 0x9a5964
        R.push((R.ebx >>> 0)); // 4b746c: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b746d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b7472: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7475: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7477: pop edi
        R.esi = (R.pop()) | 0; // 4b7478: pop esi
        R.ebx = (R.pop()) | 0; // 4b7479: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b747a: add esp, 0x200
        return R.ret(0); // 4b7480: ret 
      case 0x4b7481:
        R.push(0x9a5944); // 4b7481: push 0x9a5944
        R.push((R.ebx >>> 0)); // 4b7486: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7487: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b748c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b748f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7491: pop edi
        R.esi = (R.pop()) | 0; // 4b7492: pop esi
        R.ebx = (R.pop()) | 0; // 4b7493: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7494: add esp, 0x200
        return R.ret(0); // 4b749a: ret 
      case 0x4b749b:
        R.push(0x9a591c); // 4b749b: push 0x9a591c
        R.push((R.ebx >>> 0)); // 4b74a0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b74a1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b74a6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b74a9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b74ab: pop edi
        R.esi = (R.pop()) | 0; // 4b74ac: pop esi
        R.ebx = (R.pop()) | 0; // 4b74ad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b74ae: add esp, 0x200
        return R.ret(0); // 4b74b4: ret 
      case 0x4b74b5:
        R.push(0x9a58f8); // 4b74b5: push 0x9a58f8
        R.push((R.ebx >>> 0)); // 4b74ba: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b74bb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b74c0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b74c3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b74c5: pop edi
        R.esi = (R.pop()) | 0; // 4b74c6: pop esi
        R.ebx = (R.pop()) | 0; // 4b74c7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b74c8: add esp, 0x200
        return R.ret(0); // 4b74ce: ret 
      case 0x4b74cf:
        R.push(0x9a58d4); // 4b74cf: push 0x9a58d4
        R.push((R.ebx >>> 0)); // 4b74d4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b74d5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b74da: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b74dd: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b74df: pop edi
        R.esi = (R.pop()) | 0; // 4b74e0: pop esi
        R.ebx = (R.pop()) | 0; // 4b74e1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b74e2: add esp, 0x200
        return R.ret(0); // 4b74e8: ret 
      case 0x4b74e9:
        R.push(0xad9c64); // 4b74e9: push 0xad9c64
        R.push(0x9a58a0); // 4b74ee: push 0x9a58a0
        R.push((R.ebx >>> 0)); // 4b74f3: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b74f4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b74f9: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b74fc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b74fe: pop edi
        R.esi = (R.pop()) | 0; // 4b74ff: pop esi
        R.ebx = (R.pop()) | 0; // 4b7500: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7501: add esp, 0x200
        return R.ret(0); // 4b7507: ret 
      case 0x4b7508:
        R.push(0x9a587c); // 4b7508: push 0x9a587c
        R.push((R.ebx >>> 0)); // 4b750d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b750e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7513: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7516: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7518: pop edi
        R.esi = (R.pop()) | 0; // 4b7519: pop esi
        R.ebx = (R.pop()) | 0; // 4b751a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b751b: add esp, 0x200
        return R.ret(0); // 4b7521: ret 
      case 0x4b7522:
        R.push(0x9a5854); // 4b7522: push 0x9a5854
        R.push((R.ebx >>> 0)); // 4b7527: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7528: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b752d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7530: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7532: pop edi
        R.esi = (R.pop()) | 0; // 4b7533: pop esi
        R.ebx = (R.pop()) | 0; // 4b7534: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7535: add esp, 0x200
        return R.ret(0); // 4b753b: ret 
      case 0x4b753c:
        R.push(0x9a5830); // 4b753c: push 0x9a5830
        R.push((R.ebx >>> 0)); // 4b7541: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7542: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7547: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b754a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b754c: pop edi
        R.esi = (R.pop()) | 0; // 4b754d: pop esi
        R.ebx = (R.pop()) | 0; // 4b754e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b754f: add esp, 0x200
        return R.ret(0); // 4b7555: ret 
      case 0x4b7556:
        R.push(0x9a5808); // 4b7556: push 0x9a5808
        R.push((R.ebx >>> 0)); // 4b755b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b755c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7561: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7564: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7566: pop edi
        R.esi = (R.pop()) | 0; // 4b7567: pop esi
        R.ebx = (R.pop()) | 0; // 4b7568: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7569: add esp, 0x200
        return R.ret(0); // 4b756f: ret 
      case 0x4b7570:
        R.push(0xad9c64); // 4b7570: push 0xad9c64
        R.push(0x9a57dc); // 4b7575: push 0x9a57dc
        R.push((R.ebx >>> 0)); // 4b757a: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b757b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b7580: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7583: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7585: pop edi
        R.esi = (R.pop()) | 0; // 4b7586: pop esi
        R.ebx = (R.pop()) | 0; // 4b7587: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7588: add esp, 0x200
        return R.ret(0); // 4b758e: ret 
      case 0x4b758f:
        R.push(0x9a57c0); // 4b758f: push 0x9a57c0
        R.push((R.ebx >>> 0)); // 4b7594: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7595: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b759a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b759d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b759f: pop edi
        R.esi = (R.pop()) | 0; // 4b75a0: pop esi
        R.ebx = (R.pop()) | 0; // 4b75a1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b75a2: add esp, 0x200
        return R.ret(0); // 4b75a8: ret 
      case 0x4b75a9:
        R.push(0x9a57a0); // 4b75a9: push 0x9a57a0
        R.push((R.ebx >>> 0)); // 4b75ae: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b75af: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b75b4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b75b7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b75b9: pop edi
        R.esi = (R.pop()) | 0; // 4b75ba: pop esi
        R.ebx = (R.pop()) | 0; // 4b75bb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b75bc: add esp, 0x200
        return R.ret(0); // 4b75c2: ret 
      case 0x4b75c3:
        R.push(0x9a5784); // 4b75c3: push 0x9a5784
        R.push((R.ebx >>> 0)); // 4b75c8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b75c9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b75ce: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b75d1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b75d3: pop edi
        R.esi = (R.pop()) | 0; // 4b75d4: pop esi
        R.ebx = (R.pop()) | 0; // 4b75d5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b75d6: add esp, 0x200
        return R.ret(0); // 4b75dc: ret 
      case 0x4b75dd:
        R.push(0x9a5764); // 4b75dd: push 0x9a5764
        R.push((R.ebx >>> 0)); // 4b75e2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b75e3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b75e8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b75eb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b75ed: pop edi
        R.esi = (R.pop()) | 0; // 4b75ee: pop esi
        R.ebx = (R.pop()) | 0; // 4b75ef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b75f0: add esp, 0x200
        return R.ret(0); // 4b75f6: ret 
      case 0x4b75f7:
        R.push(0xad9c64); // 4b75f7: push 0xad9c64
        R.push(0x9a5734); // 4b75fc: push 0x9a5734
        R.push((R.ebx >>> 0)); // 4b7601: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b7602: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b7607: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b760a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b760c: pop edi
        R.esi = (R.pop()) | 0; // 4b760d: pop esi
        R.ebx = (R.pop()) | 0; // 4b760e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b760f: add esp, 0x200
        return R.ret(0); // 4b7615: ret 
      case 0x4b7616:
        R.push(0x9a5718); // 4b7616: push 0x9a5718
        R.push((R.ebx >>> 0)); // 4b761b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b761c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7621: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7624: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7626: pop edi
        R.esi = (R.pop()) | 0; // 4b7627: pop esi
        R.ebx = (R.pop()) | 0; // 4b7628: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7629: add esp, 0x200
        return R.ret(0); // 4b762f: ret 
      case 0x4b7630:
        R.push(0x9a56f4); // 4b7630: push 0x9a56f4
        R.push((R.ebx >>> 0)); // 4b7635: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7636: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b763b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b763e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7640: pop edi
        R.esi = (R.pop()) | 0; // 4b7641: pop esi
        R.ebx = (R.pop()) | 0; // 4b7642: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7643: add esp, 0x200
        return R.ret(0); // 4b7649: ret 
      case 0x4b764a:
        R.push(0x9a56d4); // 4b764a: push 0x9a56d4
        R.push((R.ebx >>> 0)); // 4b764f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7650: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7655: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7658: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b765a: pop edi
        R.esi = (R.pop()) | 0; // 4b765b: pop esi
        R.ebx = (R.pop()) | 0; // 4b765c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b765d: add esp, 0x200
        return R.ret(0); // 4b7663: ret 
      case 0x4b7664:
        R.push(0x9a56b4); // 4b7664: push 0x9a56b4
        R.push((R.ebx >>> 0)); // 4b7669: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b766a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b766f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7672: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7674: pop edi
        R.esi = (R.pop()) | 0; // 4b7675: pop esi
        R.ebx = (R.pop()) | 0; // 4b7676: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7677: add esp, 0x200
        return R.ret(0); // 4b767d: ret 
      case 0x4b767e:
        R.push(0x9a5690); // 4b767e: push 0x9a5690
        R.push((R.ebx >>> 0)); // 4b7683: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7684: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7689: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b768c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b768e: pop edi
        R.esi = (R.pop()) | 0; // 4b768f: pop esi
        R.ebx = (R.pop()) | 0; // 4b7690: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7691: add esp, 0x200
        return R.ret(0); // 4b7697: ret 
      case 0x4b7698:
        R.push(0x9a566c); // 4b7698: push 0x9a566c
        R.push((R.ebx >>> 0)); // 4b769d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b769e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b76a3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b76a6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b76a8: pop edi
        R.esi = (R.pop()) | 0; // 4b76a9: pop esi
        R.ebx = (R.pop()) | 0; // 4b76aa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b76ab: add esp, 0x200
        return R.ret(0); // 4b76b1: ret 
      case 0x4b76b2:
        R.push(0x9a5648); // 4b76b2: push 0x9a5648
        R.push((R.ebx >>> 0)); // 4b76b7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b76b8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b76bd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b76c0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b76c2: pop edi
        R.esi = (R.pop()) | 0; // 4b76c3: pop esi
        R.ebx = (R.pop()) | 0; // 4b76c4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b76c5: add esp, 0x200
        return R.ret(0); // 4b76cb: ret 
      case 0x4b76cc:
        R.push(0x9a5624); // 4b76cc: push 0x9a5624
        R.push((R.ebx >>> 0)); // 4b76d1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b76d2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b76d7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b76da: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b76dc: pop edi
        R.esi = (R.pop()) | 0; // 4b76dd: pop esi
        R.ebx = (R.pop()) | 0; // 4b76de: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b76df: add esp, 0x200
        return R.ret(0); // 4b76e5: ret 
      case 0x4b76e6:
        R.push(0x9a5600); // 4b76e6: push 0x9a5600
        R.push((R.ebx >>> 0)); // 4b76eb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b76ec: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b76f1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b76f4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b76f6: pop edi
        R.esi = (R.pop()) | 0; // 4b76f7: pop esi
        R.ebx = (R.pop()) | 0; // 4b76f8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b76f9: add esp, 0x200
        return R.ret(0); // 4b76ff: ret 
      case 0x4b7700:
        R.push(0x9a55dc); // 4b7700: push 0x9a55dc
        R.push((R.ebx >>> 0)); // 4b7705: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7706: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b770b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b770e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7710: pop edi
        R.esi = (R.pop()) | 0; // 4b7711: pop esi
        R.ebx = (R.pop()) | 0; // 4b7712: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7713: add esp, 0x200
        return R.ret(0); // 4b7719: ret 
      case 0x4b771a:
        R.push(0x9a55c4); // 4b771a: push 0x9a55c4
        R.push((R.ebx >>> 0)); // 4b771f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7720: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7725: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7728: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b772a: pop edi
        R.esi = (R.pop()) | 0; // 4b772b: pop esi
        R.ebx = (R.pop()) | 0; // 4b772c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b772d: add esp, 0x200
        return R.ret(0); // 4b7733: ret 
      case 0x4b7734:
        R.push(0x9a55ac); // 4b7734: push 0x9a55ac
        R.push((R.ebx >>> 0)); // 4b7739: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b773a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b773f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7742: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7744: pop edi
        R.esi = (R.pop()) | 0; // 4b7745: pop esi
        R.ebx = (R.pop()) | 0; // 4b7746: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7747: add esp, 0x200
        return R.ret(0); // 4b774d: ret 
      case 0x4b774e:
        R.push(0x9a5594); // 4b774e: push 0x9a5594
        R.push((R.ebx >>> 0)); // 4b7753: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7754: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7759: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b775c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b775e: pop edi
        R.esi = (R.pop()) | 0; // 4b775f: pop esi
        R.ebx = (R.pop()) | 0; // 4b7760: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7761: add esp, 0x200
        return R.ret(0); // 4b7767: ret 
      case 0x4b7768:
        R.push(0x9a557c); // 4b7768: push 0x9a557c
        R.push((R.ebx >>> 0)); // 4b776d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b776e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7773: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7776: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7778: pop edi
        R.esi = (R.pop()) | 0; // 4b7779: pop esi
        R.ebx = (R.pop()) | 0; // 4b777a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b777b: add esp, 0x200
        return R.ret(0); // 4b7781: ret 
      case 0x4b7782:
        R.push(0x9a5568); // 4b7782: push 0x9a5568
        R.push((R.ebx >>> 0)); // 4b7787: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7788: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b778d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7790: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7792: pop edi
        R.esi = (R.pop()) | 0; // 4b7793: pop esi
        R.ebx = (R.pop()) | 0; // 4b7794: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7795: add esp, 0x200
        return R.ret(0); // 4b779b: ret 
      case 0x4b779c:
        R.push(0x9a5548); // 4b779c: push 0x9a5548
        R.push((R.ebx >>> 0)); // 4b77a1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b77a2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b77a7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b77aa: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b77ac: pop edi
        R.esi = (R.pop()) | 0; // 4b77ad: pop esi
        R.ebx = (R.pop()) | 0; // 4b77ae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b77af: add esp, 0x200
        return R.ret(0); // 4b77b5: ret 
      case 0x4b77b6:
        R.push(0x9a5528); // 4b77b6: push 0x9a5528
        R.push((R.ebx >>> 0)); // 4b77bb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b77bc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b77c1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b77c4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b77c6: pop edi
        R.esi = (R.pop()) | 0; // 4b77c7: pop esi
        R.ebx = (R.pop()) | 0; // 4b77c8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b77c9: add esp, 0x200
        return R.ret(0); // 4b77cf: ret 
      case 0x4b77d0:
        R.push(0x9a5514); // 4b77d0: push 0x9a5514
        R.push((R.ebx >>> 0)); // 4b77d5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b77d6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b77db: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b77de: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b77e0: pop edi
        R.esi = (R.pop()) | 0; // 4b77e1: pop esi
        R.ebx = (R.pop()) | 0; // 4b77e2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b77e3: add esp, 0x200
        return R.ret(0); // 4b77e9: ret 
      case 0x4b77ea:
        R.push(0x9a54f8); // 4b77ea: push 0x9a54f8
        R.push((R.ebx >>> 0)); // 4b77ef: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b77f0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b77f5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b77f8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b77fa: pop edi
        R.esi = (R.pop()) | 0; // 4b77fb: pop esi
        R.ebx = (R.pop()) | 0; // 4b77fc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b77fd: add esp, 0x200
        return R.ret(0); // 4b7803: ret 
      case 0x4b7804:
        R.push(0x9a54d8); // 4b7804: push 0x9a54d8
        R.push((R.ebx >>> 0)); // 4b7809: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b780a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b780f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7812: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7814: pop edi
        R.esi = (R.pop()) | 0; // 4b7815: pop esi
        R.ebx = (R.pop()) | 0; // 4b7816: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7817: add esp, 0x200
        return R.ret(0); // 4b781d: ret 
      case 0x4b781e:
        R.push(0x9a54c4); // 4b781e: push 0x9a54c4
        R.push((R.ebx >>> 0)); // 4b7823: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7824: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7829: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b782c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b782e: pop edi
        R.esi = (R.pop()) | 0; // 4b782f: pop esi
        R.ebx = (R.pop()) | 0; // 4b7830: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7831: add esp, 0x200
        return R.ret(0); // 4b7837: ret 
      case 0x4b7838:
        R.push(0x9a54a8); // 4b7838: push 0x9a54a8
        R.push((R.ebx >>> 0)); // 4b783d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b783e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7843: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7846: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7848: pop edi
        R.esi = (R.pop()) | 0; // 4b7849: pop esi
        R.ebx = (R.pop()) | 0; // 4b784a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b784b: add esp, 0x200
        return R.ret(0); // 4b7851: ret 
      case 0x4b7852:
        R.push(0x9a5488); // 4b7852: push 0x9a5488
        R.push((R.ebx >>> 0)); // 4b7857: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7858: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b785d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7860: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7862: pop edi
        R.esi = (R.pop()) | 0; // 4b7863: pop esi
        R.ebx = (R.pop()) | 0; // 4b7864: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7865: add esp, 0x200
        return R.ret(0); // 4b786b: ret 
      case 0x4b786c:
        R.push(0x9a5474); // 4b786c: push 0x9a5474
        R.push((R.ebx >>> 0)); // 4b7871: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7872: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7877: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b787a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b787c: pop edi
        R.esi = (R.pop()) | 0; // 4b787d: pop esi
        R.ebx = (R.pop()) | 0; // 4b787e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b787f: add esp, 0x200
        return R.ret(0); // 4b7885: ret 
      case 0x4b7886:
        R.push(0x9a5454); // 4b7886: push 0x9a5454
        R.push((R.ebx >>> 0)); // 4b788b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b788c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7891: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7894: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7896: pop edi
        R.esi = (R.pop()) | 0; // 4b7897: pop esi
        R.ebx = (R.pop()) | 0; // 4b7898: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7899: add esp, 0x200
        return R.ret(0); // 4b789f: ret 
      case 0x4b78a0:
        R.push(0x9a5434); // 4b78a0: push 0x9a5434
        R.push((R.ebx >>> 0)); // 4b78a5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b78a6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b78ab: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b78ae: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b78b0: pop edi
        R.esi = (R.pop()) | 0; // 4b78b1: pop esi
        R.ebx = (R.pop()) | 0; // 4b78b2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b78b3: add esp, 0x200
        return R.ret(0); // 4b78b9: ret 
      case 0x4b78ba:
        R.push(0x9a5424); // 4b78ba: push 0x9a5424
        R.push((R.ebx >>> 0)); // 4b78bf: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b78c0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b78c5: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b78c8: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b78ca: pop edi
        R.esi = (R.pop()) | 0; // 4b78cb: pop esi
        R.ebx = (R.pop()) | 0; // 4b78cc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b78cd: add esp, 0x200
        return R.ret(0); // 4b78d3: ret 
      case 0x4b78d4:
        R.push(0x9a540c); // 4b78d4: push 0x9a540c
        R.push((R.ebx >>> 0)); // 4b78d9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b78da: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b78df: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b78e2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b78e4: pop edi
        R.esi = (R.pop()) | 0; // 4b78e5: pop esi
        R.ebx = (R.pop()) | 0; // 4b78e6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b78e7: add esp, 0x200
        return R.ret(0); // 4b78ed: ret 
      case 0x4b78ee:
        R.push(0x9a53f4); // 4b78ee: push 0x9a53f4
        R.push((R.ebx >>> 0)); // 4b78f3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b78f4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b78f9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b78fc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b78fe: pop edi
        R.esi = (R.pop()) | 0; // 4b78ff: pop esi
        R.ebx = (R.pop()) | 0; // 4b7900: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7901: add esp, 0x200
        return R.ret(0); // 4b7907: ret 
      case 0x4b7908:
        R.push(0x9a53e0); // 4b7908: push 0x9a53e0
        R.push((R.ebx >>> 0)); // 4b790d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b790e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7913: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7916: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7918: pop edi
        R.esi = (R.pop()) | 0; // 4b7919: pop esi
        R.ebx = (R.pop()) | 0; // 4b791a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b791b: add esp, 0x200
        return R.ret(0); // 4b7921: ret 
      case 0x4b7922:
        R.push(0x9a53c0); // 4b7922: push 0x9a53c0
        R.push((R.ebx >>> 0)); // 4b7927: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7928: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b792d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7930: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7932: pop edi
        R.esi = (R.pop()) | 0; // 4b7933: pop esi
        R.ebx = (R.pop()) | 0; // 4b7934: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7935: add esp, 0x200
        return R.ret(0); // 4b793b: ret 
      case 0x4b793c:
        R.push(0x9a53a0); // 4b793c: push 0x9a53a0
        R.push((R.ebx >>> 0)); // 4b7941: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7942: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7947: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b794a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b794c: pop edi
        R.esi = (R.pop()) | 0; // 4b794d: pop esi
        R.ebx = (R.pop()) | 0; // 4b794e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b794f: add esp, 0x200
        return R.ret(0); // 4b7955: ret 
      case 0x4b7956:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3fc, 16); // 4b7956: cmp ax, 0x3fc
        if (!R.cL) { pc = 0x4b7975; continue; } // 4b795a: jge 0x4b7975
        pc = 0x4b795c; continue;
      case 0x4b795c:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b795c: movsx ecx, ax
        R.eax = (((R.ecx + -0x3e8) | 0)) | 0; // 4b795f: lea eax, [ecx - 0x3e8]
        R.sub((R.eax >>> 0), 0x13, 32); // 4b7965: cmp eax, 0x13
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b7968: ja 0x4b94bd
        pc = 0x4b796e; continue;
      case 0x4b796e:
        pc = [0x4b5a13, 0x4b5a2d, 0x4b5a47, 0x4b5a61, 0x4b5a7b, 0x4b5a95, 0x4b5aaf, 0x4b5ac9, 0x4b5ae3, 0x4b5afd, 0x4b5b17, 0x4b5b31, 0x4b5b4b, 0x4b5b65, 0x4b5b7f, 0x4b5b99, 0x4b5bb3, 0x4b5bcd, 0x4b5be7, 0x4b5c01][R.eax >>> 0]; continue; // 4b796e: jmp dword ptr [eax*4 + 0x4b9ff4]
      case 0x4b7975:
        R.sub(((R.eax >>> 0) & 0xffff), 0x40c, 16); // 4b7975: cmp ax, 0x40c
        if (!R.cL) { pc = 0x4b7994; continue; } // 4b7979: jge 0x4b7994
        pc = 0x4b797b; continue;
      case 0x4b797b:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b797b: movsx ecx, ax
        R.eax = (((R.ecx + -0x3fc) | 0)) | 0; // 4b797e: lea eax, [ecx - 0x3fc]
        R.sub((R.eax >>> 0), 0xf, 32); // 4b7984: cmp eax, 0xf
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b7987: ja 0x4b94bd
        pc = 0x4b798d; continue;
      case 0x4b798d:
        pc = [0x4b5c3e, 0x4b5c58, 0x4b5c72, 0x4b5c8c, 0x4b5ca6, 0x4b5cc0, 0x4b5cda, 0x4b5cf4, 0x4b5d0e, 0x4b5d28, 0x4b5d42, 0x4b5d5c, 0x4b5d76, 0x4b5d90, 0x4b5daa, 0x4b5dc4][R.eax >>> 0]; continue; // 4b798d: jmp dword ptr [eax*4 + 0x4ba044]
      case 0x4b7994:
        R.sub(((R.eax >>> 0) & 0xffff), 0x418, 16); // 4b7994: cmp ax, 0x418
        if (!R.cL) { pc = 0x4b79e7; continue; } // 4b7998: jge 0x4b79e7
        pc = 0x4b799a; continue;
      case 0x4b799a:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b799a: movsx ecx, ax
        R.eax = (((R.ecx + -0x40c) | 0)) | 0; // 4b799d: lea eax, [ecx - 0x40c]
        R.sub((R.eax >>> 0), 0xb, 32); // 4b79a3: cmp eax, 0xb
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b79a6: ja 0x4b94bd
        pc = 0x4b79ac; continue;
      case 0x4b79ac:
        pc = [0x4b5e01, 0x4b5e1b, 0x4b5e35, 0x4b5e4f, 0x4b5e69, 0x4b5e83, 0x4b5e9d, 0x4b5eb7, 0x4b5ed1, 0x4b79b3, 0x4b79cd, 0x4b5f1f][R.eax >>> 0]; continue; // 4b79ac: jmp dword ptr [eax*4 + 0x4ba084]
      case 0x4b79b3:
        R.push(0x9a5384); // 4b79b3: push 0x9a5384
        R.push((R.ebx >>> 0)); // 4b79b8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b79b9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b79be: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b79c1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b79c3: pop edi
        R.esi = (R.pop()) | 0; // 4b79c4: pop esi
        R.ebx = (R.pop()) | 0; // 4b79c5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b79c6: add esp, 0x200
        return R.ret(0); // 4b79cc: ret 
      case 0x4b79cd:
        R.push(0x9a5368); // 4b79cd: push 0x9a5368
        R.push((R.ebx >>> 0)); // 4b79d2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b79d3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b79d8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b79db: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b79dd: pop edi
        R.esi = (R.pop()) | 0; // 4b79de: pop esi
        R.ebx = (R.pop()) | 0; // 4b79df: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b79e0: add esp, 0x200
        return R.ret(0); // 4b79e6: ret 
      case 0x4b79e7:
        R.sub(((R.eax >>> 0) & 0xffff), 0x41f, 16); // 4b79e7: cmp ax, 0x41f
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b79eb: movsx ecx, ax
        if (!R.cL) { pc = 0x4b7a06; continue; } // 4b79ee: jge 0x4b7a06
        pc = 0x4b79f0; continue;
      case 0x4b79f0:
        R.eax = (((R.ecx + -0x418) | 0)) | 0; // 4b79f0: lea eax, [ecx - 0x418]
        R.sub((R.eax >>> 0), 0x6, 32); // 4b79f6: cmp eax, 6
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b79f9: ja 0x4b94bd
        pc = 0x4b79ff; continue;
      case 0x4b79ff:
        pc = [0x4b5f5c, 0x4b5f76, 0x4b5f90, 0x4b5faa, 0x4b94bd, 0x4b5fde, 0x4b5ff8][R.eax >>> 0]; continue; // 4b79ff: jmp dword ptr [eax*4 + 0x4ba0b4]
      case 0x4b7a06:
        R.eax = (((R.ecx + -0x41f) | 0)) | 0; // 4b7a06: lea eax, [ecx - 0x41f]
        R.sub((R.eax >>> 0), 0x64, 32); // 4b7a0c: cmp eax, 0x64
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b7a0f: ja 0x4b94bd
        pc = 0x4b7a15; continue;
      case 0x4b7a15:
        pc = [0x4b6028, 0x4b6042, 0x4b605c, 0x4b6076, 0x4b6090, 0x4b60aa, 0x4b60c4, 0x4b60de, 0x4b60f8, 0x4b6112, 0x4b612c, 0x4b6146, 0x4b6160, 0x4b617a, 0x4b6194, 0x4b61ae, 0x4b61c8, 0x4b61e2, 0x4b61fc, 0x4b6216, 0x4b6230, 0x4b624a, 0x4b6264, 0x4b627e, 0x4b6298, 0x4b62b2, 0x4b62cc, 0x4b62e6, 0x4b6300, 0x4b631a, 0x4b6334, 0x4b634e, 0x4b6368, 0x4b6382, 0x4b639c, 0x4b63b6, 0x4b63d0, 0x4b63ea, 0x4b6404, 0x4b641e, 0x4b6438, 0x4b6452, 0x4b646c, 0x4b6486, 0x4b64a0, 0x4b64ba, 0x4b64d4, 0x4b64ee, 0x4b6508, 0x4b6522, 0x4b653c, 0x4b6556, 0x4b6570, 0x4b658a, 0x4b65a4, 0x4b65be, 0x4b65d8, 0x4b65f7, 0x4b6611, 0x4b662b, 0x4b6645, 0x4b665f, 0x4b6679, 0x4b6693, 0x4b66ad, 0x4b66c7, 0x4b66e1, 0x4b66fb, 0x4b5a13, 0x4b5a2d, 0x4b5a47, 0x4b5a61, 0x4b5a7b, 0x4b5a95, 0x4b5aaf, 0x4b5ac9, 0x4b7a1c, 0x4b6570, 0x4b6715, 0x4b672f, 0x4b6749, 0x4b6763, 0x4b677d, 0x4b6797, 0x4b67b1, 0x4b67cb, 0x4b67e5, 0x4b67ff, 0x4b6819, 0x4b6833, 0x4b684d, 0x4b6867, 0x4b6881, 0x4b689b, 0x4b68b5, 0x4b68cf, 0x4b7a36, 0x4b9455, 0x4b946f, 0x4b7a50, 0x4b7a6a][R.eax >>> 0]; continue; // 4b7a15: jmp dword ptr [eax*4 + 0x4ba0d0]
      case 0x4b7a1c:
        R.push(0x9a5358); // 4b7a1c: push 0x9a5358
        R.push((R.ebx >>> 0)); // 4b7a21: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7a22: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7a27: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7a2a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7a2c: pop edi
        R.esi = (R.pop()) | 0; // 4b7a2d: pop esi
        R.ebx = (R.pop()) | 0; // 4b7a2e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7a2f: add esp, 0x200
        return R.ret(0); // 4b7a35: ret 
      case 0x4b7a36:
        R.push(0x9a63ec); // 4b7a36: push 0x9a63ec
        R.push((R.ebx >>> 0)); // 4b7a3b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7a3c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7a41: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7a44: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7a46: pop edi
        R.esi = (R.pop()) | 0; // 4b7a47: pop esi
        R.ebx = (R.pop()) | 0; // 4b7a48: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7a49: add esp, 0x200
        return R.ret(0); // 4b7a4f: ret 
      case 0x4b7a50:
        R.push(0x9a5344); // 4b7a50: push 0x9a5344
        R.push((R.ebx >>> 0)); // 4b7a55: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7a56: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7a5b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7a5e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7a60: pop edi
        R.esi = (R.pop()) | 0; // 4b7a61: pop esi
        R.ebx = (R.pop()) | 0; // 4b7a62: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7a63: add esp, 0x200
        return R.ret(0); // 4b7a69: ret 
      case 0x4b7a6a:
        R.push(0x9a5330); // 4b7a6a: push 0x9a5330
        R.push((R.ebx >>> 0)); // 4b7a6f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7a70: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7a75: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7a78: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7a7a: pop edi
        R.esi = (R.pop()) | 0; // 4b7a7b: pop esi
        R.ebx = (R.pop()) | 0; // 4b7a7c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7a7d: add esp, 0x200
        return R.ret(0); // 4b7a83: ret 
      case 0x4b7a84:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4b7a84: cmp al, 1
        if (!R.zf) { pc = 0x4b94dc; continue; } // 4b7a86: jne 0x4b94dc
        pc = 0x4b7a8c; continue;
      case 0x4b7a8c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x218) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4b7a8c: mov ax, word ptr [esp + 0x218]
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 4b7a94: cmp ax, 0x32
        if (!R.cL) { pc = 0x4b7d81; continue; } // 4b7a98: jge 0x4b7d81
        pc = 0x4b7a9e; continue;
      case 0x4b7a9e:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b7a9e: movsx eax, ax
        R.sub((R.eax >>> 0), 0x2c, 32); // 4b7aa1: cmp eax, 0x2c
        if (!R.cBE) { pc = 0x4b7d62; continue; } // 4b7aa4: ja 0x4b7d62
        pc = 0x4b7aaa; continue;
      case 0x4b7aaa:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b7aaa: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_4ba2d0_1u, 0x4ba2d0, 1, ((R.eax + 0x4ba2d0) | 0))) & 0xff) << 0)) | 0; // 4b7aac: mov dl, byte ptr [eax + 0x4ba2d0]
        pc = [0x4b7ab9, 0x4b7ad3, 0x4b7af2, 0x4b7b0c, 0x4b7b26, 0x4b7b40, 0x4b7b5a, 0x4b7b74, 0x4b7b8e, 0x4b7ba8, 0x4b7bc2, 0x4b7bdc, 0x4b7bf6, 0x4b7c10, 0x4b7c2a, 0x4b7c44, 0x4b7c5e, 0x4b7c78, 0x4b7c92, 0x4b7cac, 0x4b7cc6, 0x4b7ce0, 0x4b7cfa, 0x4b7d14, 0x4b7d2e, 0x4b7d48, 0x4b7d62][R.edx >>> 0]; continue; // 4b7ab2: jmp dword ptr [edx*4 + 0x4ba264]
      case 0x4b7ab9:
        R.push(0xad9c64); // 4b7ab9: push 0xad9c64
        R.push((R.ebx >>> 0)); // 4b7abe: push ebx
        R.call(0x944c9f, { n: 2, thisEcx: false, calleeClean: false }); // 4b7abf: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7ac4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7ac7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7ac9: pop edi
        R.esi = (R.pop()) | 0; // 4b7aca: pop esi
        R.ebx = (R.pop()) | 0; // 4b7acb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7acc: add esp, 0x200
        return R.ret(0); // 4b7ad2: ret 
      case 0x4b7ad3:
        R.push(0xad9c64); // 4b7ad3: push 0xad9c64
        R.push(0x9a5314); // 4b7ad8: push 0x9a5314
        R.push((R.ebx >>> 0)); // 4b7add: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b7ade: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b7ae3: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7ae6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7ae8: pop edi
        R.esi = (R.pop()) | 0; // 4b7ae9: pop esi
        R.ebx = (R.pop()) | 0; // 4b7aea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7aeb: add esp, 0x200
        return R.ret(0); // 4b7af1: ret 
      case 0x4b7af2:
        R.push(0x9a530c); // 4b7af2: push 0x9a530c
        R.push((R.ebx >>> 0)); // 4b7af7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7af8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7afd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7b00: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7b02: pop edi
        R.esi = (R.pop()) | 0; // 4b7b03: pop esi
        R.ebx = (R.pop()) | 0; // 4b7b04: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7b05: add esp, 0x200
        return R.ret(0); // 4b7b0b: ret 
      case 0x4b7b0c:
        R.push(0x9a5304); // 4b7b0c: push 0x9a5304
        R.push((R.ebx >>> 0)); // 4b7b11: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7b12: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7b17: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7b1a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7b1c: pop edi
        R.esi = (R.pop()) | 0; // 4b7b1d: pop esi
        R.ebx = (R.pop()) | 0; // 4b7b1e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7b1f: add esp, 0x200
        return R.ret(0); // 4b7b25: ret 
      case 0x4b7b26:
        R.push(0x9a7c10); // 4b7b26: push 0x9a7c10
        R.push((R.ebx >>> 0)); // 4b7b2b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7b2c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7b31: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7b34: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7b36: pop edi
        R.esi = (R.pop()) | 0; // 4b7b37: pop esi
        R.ebx = (R.pop()) | 0; // 4b7b38: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7b39: add esp, 0x200
        return R.ret(0); // 4b7b3f: ret 
      case 0x4b7b40:
        R.push(0x9a52fc); // 4b7b40: push 0x9a52fc
        R.push((R.ebx >>> 0)); // 4b7b45: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7b46: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7b4b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7b4e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7b50: pop edi
        R.esi = (R.pop()) | 0; // 4b7b51: pop esi
        R.ebx = (R.pop()) | 0; // 4b7b52: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7b53: add esp, 0x200
        return R.ret(0); // 4b7b59: ret 
      case 0x4b7b5a:
        R.push(0x9a52ec); // 4b7b5a: push 0x9a52ec
        R.push((R.ebx >>> 0)); // 4b7b5f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7b60: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7b65: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7b68: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7b6a: pop edi
        R.esi = (R.pop()) | 0; // 4b7b6b: pop esi
        R.ebx = (R.pop()) | 0; // 4b7b6c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7b6d: add esp, 0x200
        return R.ret(0); // 4b7b73: ret 
      case 0x4b7b74:
        R.push(0x9a52dc); // 4b7b74: push 0x9a52dc
        R.push((R.ebx >>> 0)); // 4b7b79: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7b7a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7b7f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7b82: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7b84: pop edi
        R.esi = (R.pop()) | 0; // 4b7b85: pop esi
        R.ebx = (R.pop()) | 0; // 4b7b86: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7b87: add esp, 0x200
        return R.ret(0); // 4b7b8d: ret 
      case 0x4b7b8e:
        R.push(0x9a52cc); // 4b7b8e: push 0x9a52cc
        R.push((R.ebx >>> 0)); // 4b7b93: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7b94: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7b99: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7b9c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7b9e: pop edi
        R.esi = (R.pop()) | 0; // 4b7b9f: pop esi
        R.ebx = (R.pop()) | 0; // 4b7ba0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7ba1: add esp, 0x200
        return R.ret(0); // 4b7ba7: ret 
      case 0x4b7ba8:
        R.push(0x9a52bc); // 4b7ba8: push 0x9a52bc
        R.push((R.ebx >>> 0)); // 4b7bad: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7bae: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7bb3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7bb6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7bb8: pop edi
        R.esi = (R.pop()) | 0; // 4b7bb9: pop esi
        R.ebx = (R.pop()) | 0; // 4b7bba: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7bbb: add esp, 0x200
        return R.ret(0); // 4b7bc1: ret 
      case 0x4b7bc2:
        R.push(0x9a52b4); // 4b7bc2: push 0x9a52b4
        R.push((R.ebx >>> 0)); // 4b7bc7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7bc8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7bcd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7bd0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7bd2: pop edi
        R.esi = (R.pop()) | 0; // 4b7bd3: pop esi
        R.ebx = (R.pop()) | 0; // 4b7bd4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7bd5: add esp, 0x200
        return R.ret(0); // 4b7bdb: ret 
      case 0x4b7bdc:
        R.push(0x9a52a4); // 4b7bdc: push 0x9a52a4
        R.push((R.ebx >>> 0)); // 4b7be1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7be2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7be7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7bea: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7bec: pop edi
        R.esi = (R.pop()) | 0; // 4b7bed: pop esi
        R.ebx = (R.pop()) | 0; // 4b7bee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7bef: add esp, 0x200
        return R.ret(0); // 4b7bf5: ret 
      case 0x4b7bf6:
        R.push(0x9a5290); // 4b7bf6: push 0x9a5290
        R.push((R.ebx >>> 0)); // 4b7bfb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7bfc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7c01: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7c04: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7c06: pop edi
        R.esi = (R.pop()) | 0; // 4b7c07: pop esi
        R.ebx = (R.pop()) | 0; // 4b7c08: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7c09: add esp, 0x200
        return R.ret(0); // 4b7c0f: ret 
      case 0x4b7c10:
        R.push(0x9a5280); // 4b7c10: push 0x9a5280
        R.push((R.ebx >>> 0)); // 4b7c15: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7c16: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7c1b: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7c1e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7c20: pop edi
        R.esi = (R.pop()) | 0; // 4b7c21: pop esi
        R.ebx = (R.pop()) | 0; // 4b7c22: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7c23: add esp, 0x200
        return R.ret(0); // 4b7c29: ret 
      case 0x4b7c2a:
        R.push(0x9a5270); // 4b7c2a: push 0x9a5270
        R.push((R.ebx >>> 0)); // 4b7c2f: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7c30: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7c35: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7c38: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7c3a: pop edi
        R.esi = (R.pop()) | 0; // 4b7c3b: pop esi
        R.ebx = (R.pop()) | 0; // 4b7c3c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7c3d: add esp, 0x200
        return R.ret(0); // 4b7c43: ret 
      case 0x4b7c44:
        R.push(0x9a5260); // 4b7c44: push 0x9a5260
        R.push((R.ebx >>> 0)); // 4b7c49: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7c4a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7c4f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7c52: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7c54: pop edi
        R.esi = (R.pop()) | 0; // 4b7c55: pop esi
        R.ebx = (R.pop()) | 0; // 4b7c56: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7c57: add esp, 0x200
        return R.ret(0); // 4b7c5d: ret 
      case 0x4b7c5e:
        R.push(0x9a5258); // 4b7c5e: push 0x9a5258
        R.push((R.ebx >>> 0)); // 4b7c63: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7c64: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7c69: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7c6c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7c6e: pop edi
        R.esi = (R.pop()) | 0; // 4b7c6f: pop esi
        R.ebx = (R.pop()) | 0; // 4b7c70: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7c71: add esp, 0x200
        return R.ret(0); // 4b7c77: ret 
      case 0x4b7c78:
        R.push(0x9a5248); // 4b7c78: push 0x9a5248
        R.push((R.ebx >>> 0)); // 4b7c7d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7c7e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7c83: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7c86: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7c88: pop edi
        R.esi = (R.pop()) | 0; // 4b7c89: pop esi
        R.ebx = (R.pop()) | 0; // 4b7c8a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7c8b: add esp, 0x200
        return R.ret(0); // 4b7c91: ret 
      case 0x4b7c92:
        R.push(0x9a5234); // 4b7c92: push 0x9a5234
        R.push((R.ebx >>> 0)); // 4b7c97: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7c98: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7c9d: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7ca0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7ca2: pop edi
        R.esi = (R.pop()) | 0; // 4b7ca3: pop esi
        R.ebx = (R.pop()) | 0; // 4b7ca4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7ca5: add esp, 0x200
        return R.ret(0); // 4b7cab: ret 
      case 0x4b7cac:
        R.push(0x9a5224); // 4b7cac: push 0x9a5224
        R.push((R.ebx >>> 0)); // 4b7cb1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7cb2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7cb7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7cba: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7cbc: pop edi
        R.esi = (R.pop()) | 0; // 4b7cbd: pop esi
        R.ebx = (R.pop()) | 0; // 4b7cbe: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7cbf: add esp, 0x200
        return R.ret(0); // 4b7cc5: ret 
      case 0x4b7cc6:
        R.push(0x9a5214); // 4b7cc6: push 0x9a5214
        R.push((R.ebx >>> 0)); // 4b7ccb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7ccc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7cd1: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7cd4: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7cd6: pop edi
        R.esi = (R.pop()) | 0; // 4b7cd7: pop esi
        R.ebx = (R.pop()) | 0; // 4b7cd8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7cd9: add esp, 0x200
        return R.ret(0); // 4b7cdf: ret 
      case 0x4b7ce0:
        R.push(0x9a520c); // 4b7ce0: push 0x9a520c
        R.push((R.ebx >>> 0)); // 4b7ce5: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7ce6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7ceb: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7cee: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7cf0: pop edi
        R.esi = (R.pop()) | 0; // 4b7cf1: pop esi
        R.ebx = (R.pop()) | 0; // 4b7cf2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7cf3: add esp, 0x200
        return R.ret(0); // 4b7cf9: ret 
      case 0x4b7cfa:
        R.push(0x9a51fc); // 4b7cfa: push 0x9a51fc
        R.push((R.ebx >>> 0)); // 4b7cff: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7d00: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7d05: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7d08: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7d0a: pop edi
        R.esi = (R.pop()) | 0; // 4b7d0b: pop esi
        R.ebx = (R.pop()) | 0; // 4b7d0c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7d0d: add esp, 0x200
        return R.ret(0); // 4b7d13: ret 
      case 0x4b7d14:
        R.push(0x9a51e8); // 4b7d14: push 0x9a51e8
        R.push((R.ebx >>> 0)); // 4b7d19: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7d1a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7d1f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7d22: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7d24: pop edi
        R.esi = (R.pop()) | 0; // 4b7d25: pop esi
        R.ebx = (R.pop()) | 0; // 4b7d26: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7d27: add esp, 0x200
        return R.ret(0); // 4b7d2d: ret 
      case 0x4b7d2e:
        R.push(0x9a51d8); // 4b7d2e: push 0x9a51d8
        R.push((R.ebx >>> 0)); // 4b7d33: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7d34: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7d39: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7d3c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7d3e: pop edi
        R.esi = (R.pop()) | 0; // 4b7d3f: pop esi
        R.ebx = (R.pop()) | 0; // 4b7d40: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7d41: add esp, 0x200
        return R.ret(0); // 4b7d47: ret 
      case 0x4b7d48:
        R.push(0x9a51c8); // 4b7d48: push 0x9a51c8
        R.push((R.ebx >>> 0)); // 4b7d4d: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7d4e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7d53: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7d56: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7d58: pop edi
        R.esi = (R.pop()) | 0; // 4b7d59: pop esi
        R.ebx = (R.pop()) | 0; // 4b7d5a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7d5b: add esp, 0x200
        return R.ret(0); // 4b7d61: ret 
      case 0x4b7d62:
        R.push((R.eax >>> 0)); // 4b7d62: push eax
        R.push(0x9a51b0); // 4b7d63: push 0x9a51b0
        R.push(0xde1f64); // 4b7d68: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 4b7d6d: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b7d72: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7d75: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7d77: pop edi
        R.esi = (R.pop()) | 0; // 4b7d78: pop esi
        R.ebx = (R.pop()) | 0; // 4b7d79: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7d7a: add esp, 0x200
        return R.ret(0); // 4b7d80: ret 
      case 0x4b7d81:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 4b7d81: cmp ax, 0x64
        if (!R.cL) { pc = 0x4b8033; continue; } // 4b7d85: jge 0x4b8033
        pc = 0x4b7d8b; continue;
      case 0x4b7d8b:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b7d8b: movsx esi, ax
        R.eax = (((R.esi + -0x32) | 0)) | 0; // 4b7d8e: lea eax, [esi - 0x32]
        R.sub((R.eax >>> 0), 0x2c, 32); // 4b7d91: cmp eax, 0x2c
        if (!R.cBE) { pc = 0x4b878c; continue; } // 4b7d94: ja 0x4b878c
        pc = 0x4b7d9a; continue;
      case 0x4b7d9a:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b7d9a: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_4ba368_1u, 0x4ba368, 1, ((R.eax + 0x4ba368) | 0))) & 0xff) << 0)) | 0; // 4b7d9c: mov cl, byte ptr [eax + 0x4ba368]
        pc = [0x4b7da9, 0x4b7dc3, 0x4b7ddd, 0x4b7df7, 0x4b7e11, 0x4b7e2b, 0x4b7e45, 0x4b7e5f, 0x4b7e79, 0x4b7e93, 0x4b7ead, 0x4b7ec7, 0x4b7ee1, 0x4b7efb, 0x4b7f15, 0x4b7f2f, 0x4b7f49, 0x4b7f63, 0x4b7f7d, 0x4b7f97, 0x4b7fb1, 0x4b7fcb, 0x4b7fe5, 0x4b7fff, 0x4b8019, 0x4b878c][R.ecx >>> 0]; continue; // 4b7da2: jmp dword ptr [ecx*4 + 0x4ba300]
      case 0x4b7da9:
        R.push(0x9a51a8); // 4b7da9: push 0x9a51a8
        R.push((R.ebx >>> 0)); // 4b7dae: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7daf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7db4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7db7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7db9: pop edi
        R.esi = (R.pop()) | 0; // 4b7dba: pop esi
        R.ebx = (R.pop()) | 0; // 4b7dbb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7dbc: add esp, 0x200
        return R.ret(0); // 4b7dc2: ret 
      case 0x4b7dc3:
        R.push(0x9a5198); // 4b7dc3: push 0x9a5198
        R.push((R.ebx >>> 0)); // 4b7dc8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7dc9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7dce: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7dd1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7dd3: pop edi
        R.esi = (R.pop()) | 0; // 4b7dd4: pop esi
        R.ebx = (R.pop()) | 0; // 4b7dd5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7dd6: add esp, 0x200
        return R.ret(0); // 4b7ddc: ret 
      case 0x4b7ddd:
        R.push(0x9a5184); // 4b7ddd: push 0x9a5184
        R.push((R.ebx >>> 0)); // 4b7de2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7de3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7de8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7deb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7ded: pop edi
        R.esi = (R.pop()) | 0; // 4b7dee: pop esi
        R.ebx = (R.pop()) | 0; // 4b7def: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7df0: add esp, 0x200
        return R.ret(0); // 4b7df6: ret 
      case 0x4b7df7:
        R.push(0x9a5174); // 4b7df7: push 0x9a5174
        R.push((R.ebx >>> 0)); // 4b7dfc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7dfd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7e02: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7e05: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7e07: pop edi
        R.esi = (R.pop()) | 0; // 4b7e08: pop esi
        R.ebx = (R.pop()) | 0; // 4b7e09: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7e0a: add esp, 0x200
        return R.ret(0); // 4b7e10: ret 
      case 0x4b7e11:
        R.push(0x9a5164); // 4b7e11: push 0x9a5164
        R.push((R.ebx >>> 0)); // 4b7e16: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7e17: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7e1c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7e1f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7e21: pop edi
        R.esi = (R.pop()) | 0; // 4b7e22: pop esi
        R.ebx = (R.pop()) | 0; // 4b7e23: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7e24: add esp, 0x200
        return R.ret(0); // 4b7e2a: ret 
      case 0x4b7e2b:
        R.push(0x9a515c); // 4b7e2b: push 0x9a515c
        R.push((R.ebx >>> 0)); // 4b7e30: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7e31: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7e36: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7e39: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7e3b: pop edi
        R.esi = (R.pop()) | 0; // 4b7e3c: pop esi
        R.ebx = (R.pop()) | 0; // 4b7e3d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7e3e: add esp, 0x200
        return R.ret(0); // 4b7e44: ret 
      case 0x4b7e45:
        R.push(0x9a514c); // 4b7e45: push 0x9a514c
        R.push((R.ebx >>> 0)); // 4b7e4a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7e4b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7e50: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7e53: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7e55: pop edi
        R.esi = (R.pop()) | 0; // 4b7e56: pop esi
        R.ebx = (R.pop()) | 0; // 4b7e57: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7e58: add esp, 0x200
        return R.ret(0); // 4b7e5e: ret 
      case 0x4b7e5f:
        R.push(0x9a5138); // 4b7e5f: push 0x9a5138
        R.push((R.ebx >>> 0)); // 4b7e64: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7e65: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7e6a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7e6d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7e6f: pop edi
        R.esi = (R.pop()) | 0; // 4b7e70: pop esi
        R.ebx = (R.pop()) | 0; // 4b7e71: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7e72: add esp, 0x200
        return R.ret(0); // 4b7e78: ret 
      case 0x4b7e79:
        R.push(0x9a512c); // 4b7e79: push 0x9a512c
        R.push((R.ebx >>> 0)); // 4b7e7e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7e7f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7e84: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7e87: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7e89: pop edi
        R.esi = (R.pop()) | 0; // 4b7e8a: pop esi
        R.ebx = (R.pop()) | 0; // 4b7e8b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7e8c: add esp, 0x200
        return R.ret(0); // 4b7e92: ret 
      case 0x4b7e93:
        R.push(0x9a5120); // 4b7e93: push 0x9a5120
        R.push((R.ebx >>> 0)); // 4b7e98: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7e99: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7e9e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7ea1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7ea3: pop edi
        R.esi = (R.pop()) | 0; // 4b7ea4: pop esi
        R.ebx = (R.pop()) | 0; // 4b7ea5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7ea6: add esp, 0x200
        return R.ret(0); // 4b7eac: ret 
      case 0x4b7ead:
        R.push(0x9a5114); // 4b7ead: push 0x9a5114
        R.push((R.ebx >>> 0)); // 4b7eb2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7eb3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7eb8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7ebb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7ebd: pop edi
        R.esi = (R.pop()) | 0; // 4b7ebe: pop esi
        R.ebx = (R.pop()) | 0; // 4b7ebf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7ec0: add esp, 0x200
        return R.ret(0); // 4b7ec6: ret 
      case 0x4b7ec7:
        R.push(0x9a5104); // 4b7ec7: push 0x9a5104
        R.push((R.ebx >>> 0)); // 4b7ecc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7ecd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7ed2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7ed5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7ed7: pop edi
        R.esi = (R.pop()) | 0; // 4b7ed8: pop esi
        R.ebx = (R.pop()) | 0; // 4b7ed9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7eda: add esp, 0x200
        return R.ret(0); // 4b7ee0: ret 
      case 0x4b7ee1:
        R.push(0x9a50f0); // 4b7ee1: push 0x9a50f0
        R.push((R.ebx >>> 0)); // 4b7ee6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7ee7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7eec: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7eef: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7ef1: pop edi
        R.esi = (R.pop()) | 0; // 4b7ef2: pop esi
        R.ebx = (R.pop()) | 0; // 4b7ef3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7ef4: add esp, 0x200
        return R.ret(0); // 4b7efa: ret 
      case 0x4b7efb:
        R.push(0x9a50e0); // 4b7efb: push 0x9a50e0
        R.push((R.ebx >>> 0)); // 4b7f00: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7f01: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7f06: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7f09: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7f0b: pop edi
        R.esi = (R.pop()) | 0; // 4b7f0c: pop esi
        R.ebx = (R.pop()) | 0; // 4b7f0d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7f0e: add esp, 0x200
        return R.ret(0); // 4b7f14: ret 
      case 0x4b7f15:
        R.push(0x9a50d0); // 4b7f15: push 0x9a50d0
        R.push((R.ebx >>> 0)); // 4b7f1a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7f1b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7f20: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7f23: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7f25: pop edi
        R.esi = (R.pop()) | 0; // 4b7f26: pop esi
        R.ebx = (R.pop()) | 0; // 4b7f27: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7f28: add esp, 0x200
        return R.ret(0); // 4b7f2e: ret 
      case 0x4b7f2f:
        R.push(0x9a50c8); // 4b7f2f: push 0x9a50c8
        R.push((R.ebx >>> 0)); // 4b7f34: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7f35: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7f3a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7f3d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7f3f: pop edi
        R.esi = (R.pop()) | 0; // 4b7f40: pop esi
        R.ebx = (R.pop()) | 0; // 4b7f41: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7f42: add esp, 0x200
        return R.ret(0); // 4b7f48: ret 
      case 0x4b7f49:
        R.push(0x9a50b8); // 4b7f49: push 0x9a50b8
        R.push((R.ebx >>> 0)); // 4b7f4e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7f4f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7f54: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7f57: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7f59: pop edi
        R.esi = (R.pop()) | 0; // 4b7f5a: pop esi
        R.ebx = (R.pop()) | 0; // 4b7f5b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7f5c: add esp, 0x200
        return R.ret(0); // 4b7f62: ret 
      case 0x4b7f63:
        R.push(0x9a50a4); // 4b7f63: push 0x9a50a4
        R.push((R.ebx >>> 0)); // 4b7f68: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7f69: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7f6e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7f71: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7f73: pop edi
        R.esi = (R.pop()) | 0; // 4b7f74: pop esi
        R.ebx = (R.pop()) | 0; // 4b7f75: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7f76: add esp, 0x200
        return R.ret(0); // 4b7f7c: ret 
      case 0x4b7f7d:
        R.push(0x9a5094); // 4b7f7d: push 0x9a5094
        R.push((R.ebx >>> 0)); // 4b7f82: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7f83: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7f88: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7f8b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7f8d: pop edi
        R.esi = (R.pop()) | 0; // 4b7f8e: pop esi
        R.ebx = (R.pop()) | 0; // 4b7f8f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7f90: add esp, 0x200
        return R.ret(0); // 4b7f96: ret 
      case 0x4b7f97:
        R.push(0x9a5084); // 4b7f97: push 0x9a5084
        R.push((R.ebx >>> 0)); // 4b7f9c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7f9d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7fa2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7fa5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7fa7: pop edi
        R.esi = (R.pop()) | 0; // 4b7fa8: pop esi
        R.ebx = (R.pop()) | 0; // 4b7fa9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7faa: add esp, 0x200
        return R.ret(0); // 4b7fb0: ret 
      case 0x4b7fb1:
        R.push(0x9a507c); // 4b7fb1: push 0x9a507c
        R.push((R.ebx >>> 0)); // 4b7fb6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7fb7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7fbc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7fbf: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7fc1: pop edi
        R.esi = (R.pop()) | 0; // 4b7fc2: pop esi
        R.ebx = (R.pop()) | 0; // 4b7fc3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7fc4: add esp, 0x200
        return R.ret(0); // 4b7fca: ret 
      case 0x4b7fcb:
        R.push(0x9a506c); // 4b7fcb: push 0x9a506c
        R.push((R.ebx >>> 0)); // 4b7fd0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7fd1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7fd6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7fd9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7fdb: pop edi
        R.esi = (R.pop()) | 0; // 4b7fdc: pop esi
        R.ebx = (R.pop()) | 0; // 4b7fdd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7fde: add esp, 0x200
        return R.ret(0); // 4b7fe4: ret 
      case 0x4b7fe5:
        R.push(0x9a5058); // 4b7fe5: push 0x9a5058
        R.push((R.ebx >>> 0)); // 4b7fea: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b7feb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b7ff0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b7ff3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b7ff5: pop edi
        R.esi = (R.pop()) | 0; // 4b7ff6: pop esi
        R.ebx = (R.pop()) | 0; // 4b7ff7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b7ff8: add esp, 0x200
        return R.ret(0); // 4b7ffe: ret 
      case 0x4b7fff:
        R.push(0x9a5048); // 4b7fff: push 0x9a5048
        R.push((R.ebx >>> 0)); // 4b8004: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8005: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b800a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b800d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b800f: pop edi
        R.esi = (R.pop()) | 0; // 4b8010: pop esi
        R.ebx = (R.pop()) | 0; // 4b8011: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8012: add esp, 0x200
        return R.ret(0); // 4b8018: ret 
      case 0x4b8019:
        R.push(0x9a5038); // 4b8019: push 0x9a5038
        R.push((R.ebx >>> 0)); // 4b801e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b801f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8024: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8027: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8029: pop edi
        R.esi = (R.pop()) | 0; // 4b802a: pop esi
        R.ebx = (R.pop()) | 0; // 4b802b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b802c: add esp, 0x200
        return R.ret(0); // 4b8032: ret 
      case 0x4b8033:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa0, 16); // 4b8033: cmp ax, 0xa0
        if (!R.cL) { pc = 0x4b83b5; continue; } // 4b8037: jge 0x4b83b5
        pc = 0x4b803d; continue;
      case 0x4b803d:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b803d: movsx esi, ax
        R.eax = (((R.esi + -0x64) | 0)) | 0; // 4b8040: lea eax, [esi - 0x64]
        R.sub((R.eax >>> 0), 0x37, 32); // 4b8043: cmp eax, 0x37
        if (!R.cBE) { pc = 0x4b878c; continue; } // 4b8046: ja 0x4b878c
        pc = 0x4b804c; continue;
      case 0x4b804c:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b804c: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_4ba420_1u, 0x4ba420, 1, ((R.eax + 0x4ba420) | 0))) & 0xff) << 0)) | 0; // 4b804e: mov dl, byte ptr [eax + 0x4ba420]
        pc = [0x4b805b, 0x4b8075, 0x4b808f, 0x4b80a9, 0x4b80c3, 0x4b80dd, 0x4b80f7, 0x4b8111, 0x4b812b, 0x4b8145, 0x4b815f, 0x4b8179, 0x4b8193, 0x4b81ad, 0x4b81c7, 0x4b81e1, 0x4b81fb, 0x4b8215, 0x4b822f, 0x4b8249, 0x4b8263, 0x4b827d, 0x4b8297, 0x4b82b1, 0x4b82cb, 0x4b82e5, 0x4b82ff, 0x4b8319, 0x4b8333, 0x4b834d, 0x4b8367, 0x4b8381, 0x4b839b, 0x4b878c][R.edx >>> 0]; continue; // 4b8054: jmp dword ptr [edx*4 + 0x4ba398]
      case 0x4b805b:
        R.push(0x9a502c); // 4b805b: push 0x9a502c
        R.push((R.ebx >>> 0)); // 4b8060: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8061: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8066: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8069: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b806b: pop edi
        R.esi = (R.pop()) | 0; // 4b806c: pop esi
        R.ebx = (R.pop()) | 0; // 4b806d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b806e: add esp, 0x200
        return R.ret(0); // 4b8074: ret 
      case 0x4b8075:
        R.push(0x9a501c); // 4b8075: push 0x9a501c
        R.push((R.ebx >>> 0)); // 4b807a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b807b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8080: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8083: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8085: pop edi
        R.esi = (R.pop()) | 0; // 4b8086: pop esi
        R.ebx = (R.pop()) | 0; // 4b8087: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8088: add esp, 0x200
        return R.ret(0); // 4b808e: ret 
      case 0x4b808f:
        R.push(0x9a5008); // 4b808f: push 0x9a5008
        R.push((R.ebx >>> 0)); // 4b8094: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8095: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b809a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b809d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b809f: pop edi
        R.esi = (R.pop()) | 0; // 4b80a0: pop esi
        R.ebx = (R.pop()) | 0; // 4b80a1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b80a2: add esp, 0x200
        return R.ret(0); // 4b80a8: ret 
      case 0x4b80a9:
        R.push(0x9a4ff8); // 4b80a9: push 0x9a4ff8
        R.push((R.ebx >>> 0)); // 4b80ae: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b80af: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b80b4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b80b7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b80b9: pop edi
        R.esi = (R.pop()) | 0; // 4b80ba: pop esi
        R.ebx = (R.pop()) | 0; // 4b80bb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b80bc: add esp, 0x200
        return R.ret(0); // 4b80c2: ret 
      case 0x4b80c3:
        R.push(0x9a4fe8); // 4b80c3: push 0x9a4fe8
        R.push((R.ebx >>> 0)); // 4b80c8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b80c9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b80ce: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b80d1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b80d3: pop edi
        R.esi = (R.pop()) | 0; // 4b80d4: pop esi
        R.ebx = (R.pop()) | 0; // 4b80d5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b80d6: add esp, 0x200
        return R.ret(0); // 4b80dc: ret 
      case 0x4b80dd:
        R.push(0x9a4fdc); // 4b80dd: push 0x9a4fdc
        R.push((R.ebx >>> 0)); // 4b80e2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b80e3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b80e8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b80eb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b80ed: pop edi
        R.esi = (R.pop()) | 0; // 4b80ee: pop esi
        R.ebx = (R.pop()) | 0; // 4b80ef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b80f0: add esp, 0x200
        return R.ret(0); // 4b80f6: ret 
      case 0x4b80f7:
        R.push(0x9a4fcc); // 4b80f7: push 0x9a4fcc
        R.push((R.ebx >>> 0)); // 4b80fc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b80fd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8102: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8105: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8107: pop edi
        R.esi = (R.pop()) | 0; // 4b8108: pop esi
        R.ebx = (R.pop()) | 0; // 4b8109: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b810a: add esp, 0x200
        return R.ret(0); // 4b8110: ret 
      case 0x4b8111:
        R.push(0x9a4fb8); // 4b8111: push 0x9a4fb8
        R.push((R.ebx >>> 0)); // 4b8116: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8117: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b811c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b811f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8121: pop edi
        R.esi = (R.pop()) | 0; // 4b8122: pop esi
        R.ebx = (R.pop()) | 0; // 4b8123: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8124: add esp, 0x200
        return R.ret(0); // 4b812a: ret 
      case 0x4b812b:
        R.push(0x9a4fa8); // 4b812b: push 0x9a4fa8
        R.push((R.ebx >>> 0)); // 4b8130: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8131: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8136: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8139: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b813b: pop edi
        R.esi = (R.pop()) | 0; // 4b813c: pop esi
        R.ebx = (R.pop()) | 0; // 4b813d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b813e: add esp, 0x200
        return R.ret(0); // 4b8144: ret 
      case 0x4b8145:
        R.push(0x9a4f98); // 4b8145: push 0x9a4f98
        R.push((R.ebx >>> 0)); // 4b814a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b814b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8150: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8153: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8155: pop edi
        R.esi = (R.pop()) | 0; // 4b8156: pop esi
        R.ebx = (R.pop()) | 0; // 4b8157: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8158: add esp, 0x200
        return R.ret(0); // 4b815e: ret 
      case 0x4b815f:
        R.push(0x9a4f8c); // 4b815f: push 0x9a4f8c
        R.push((R.ebx >>> 0)); // 4b8164: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8165: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b816a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b816d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b816f: pop edi
        R.esi = (R.pop()) | 0; // 4b8170: pop esi
        R.ebx = (R.pop()) | 0; // 4b8171: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8172: add esp, 0x200
        return R.ret(0); // 4b8178: ret 
      case 0x4b8179:
        R.push(0x9a4f78); // 4b8179: push 0x9a4f78
        R.push((R.ebx >>> 0)); // 4b817e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b817f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8184: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8187: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8189: pop edi
        R.esi = (R.pop()) | 0; // 4b818a: pop esi
        R.ebx = (R.pop()) | 0; // 4b818b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b818c: add esp, 0x200
        return R.ret(0); // 4b8192: ret 
      case 0x4b8193:
        R.push(0x9a4f64); // 4b8193: push 0x9a4f64
        R.push((R.ebx >>> 0)); // 4b8198: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8199: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b819e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b81a1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b81a3: pop edi
        R.esi = (R.pop()) | 0; // 4b81a4: pop esi
        R.ebx = (R.pop()) | 0; // 4b81a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b81a6: add esp, 0x200
        return R.ret(0); // 4b81ac: ret 
      case 0x4b81ad:
        R.push(0x9a4f54); // 4b81ad: push 0x9a4f54
        R.push((R.ebx >>> 0)); // 4b81b2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b81b3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b81b8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b81bb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b81bd: pop edi
        R.esi = (R.pop()) | 0; // 4b81be: pop esi
        R.ebx = (R.pop()) | 0; // 4b81bf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b81c0: add esp, 0x200
        return R.ret(0); // 4b81c6: ret 
      case 0x4b81c7:
        R.push(0x9a4f44); // 4b81c7: push 0x9a4f44
        R.push((R.ebx >>> 0)); // 4b81cc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b81cd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b81d2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b81d5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b81d7: pop edi
        R.esi = (R.pop()) | 0; // 4b81d8: pop esi
        R.ebx = (R.pop()) | 0; // 4b81d9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b81da: add esp, 0x200
        return R.ret(0); // 4b81e0: ret 
      case 0x4b81e1:
        R.push(0x9a4f30); // 4b81e1: push 0x9a4f30
        R.push((R.ebx >>> 0)); // 4b81e6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b81e7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b81ec: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b81ef: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b81f1: pop edi
        R.esi = (R.pop()) | 0; // 4b81f2: pop esi
        R.ebx = (R.pop()) | 0; // 4b81f3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b81f4: add esp, 0x200
        return R.ret(0); // 4b81fa: ret 
      case 0x4b81fb:
        R.push(0x9a768c); // 4b81fb: push 0x9a768c
        R.push((R.ebx >>> 0)); // 4b8200: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8201: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8206: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8209: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b820b: pop edi
        R.esi = (R.pop()) | 0; // 4b820c: pop esi
        R.ebx = (R.pop()) | 0; // 4b820d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b820e: add esp, 0x200
        return R.ret(0); // 4b8214: ret 
      case 0x4b8215:
        R.push(0x9a7678); // 4b8215: push 0x9a7678
        R.push((R.ebx >>> 0)); // 4b821a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b821b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8220: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8223: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8225: pop edi
        R.esi = (R.pop()) | 0; // 4b8226: pop esi
        R.ebx = (R.pop()) | 0; // 4b8227: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8228: add esp, 0x200
        return R.ret(0); // 4b822e: ret 
      case 0x4b822f:
        R.push(0x9a4f1c); // 4b822f: push 0x9a4f1c
        R.push((R.ebx >>> 0)); // 4b8234: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8235: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b823a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b823d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b823f: pop edi
        R.esi = (R.pop()) | 0; // 4b8240: pop esi
        R.ebx = (R.pop()) | 0; // 4b8241: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8242: add esp, 0x200
        return R.ret(0); // 4b8248: ret 
      case 0x4b8249:
        R.push(0x9a4f08); // 4b8249: push 0x9a4f08
        R.push((R.ebx >>> 0)); // 4b824e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b824f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8254: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8257: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8259: pop edi
        R.esi = (R.pop()) | 0; // 4b825a: pop esi
        R.ebx = (R.pop()) | 0; // 4b825b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b825c: add esp, 0x200
        return R.ret(0); // 4b8262: ret 
      case 0x4b8263:
        R.push(0x9a4ef4); // 4b8263: push 0x9a4ef4
        R.push((R.ebx >>> 0)); // 4b8268: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8269: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b826e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8271: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8273: pop edi
        R.esi = (R.pop()) | 0; // 4b8274: pop esi
        R.ebx = (R.pop()) | 0; // 4b8275: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8276: add esp, 0x200
        return R.ret(0); // 4b827c: ret 
      case 0x4b827d:
        R.push(0x9a7618); // 4b827d: push 0x9a7618
        R.push((R.ebx >>> 0)); // 4b8282: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8283: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8288: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b828b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b828d: pop edi
        R.esi = (R.pop()) | 0; // 4b828e: pop esi
        R.ebx = (R.pop()) | 0; // 4b828f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8290: add esp, 0x200
        return R.ret(0); // 4b8296: ret 
      case 0x4b8297:
        R.push(0x9a4ee0); // 4b8297: push 0x9a4ee0
        R.push((R.ebx >>> 0)); // 4b829c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b829d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b82a2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b82a5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b82a7: pop edi
        R.esi = (R.pop()) | 0; // 4b82a8: pop esi
        R.ebx = (R.pop()) | 0; // 4b82a9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b82aa: add esp, 0x200
        return R.ret(0); // 4b82b0: ret 
      case 0x4b82b1:
        R.push(0x9a4ecc); // 4b82b1: push 0x9a4ecc
        R.push((R.ebx >>> 0)); // 4b82b6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b82b7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b82bc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b82bf: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b82c1: pop edi
        R.esi = (R.pop()) | 0; // 4b82c2: pop esi
        R.ebx = (R.pop()) | 0; // 4b82c3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b82c4: add esp, 0x200
        return R.ret(0); // 4b82ca: ret 
      case 0x4b82cb:
        R.push(0x9a4eb8); // 4b82cb: push 0x9a4eb8
        R.push((R.ebx >>> 0)); // 4b82d0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b82d1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b82d6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b82d9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b82db: pop edi
        R.esi = (R.pop()) | 0; // 4b82dc: pop esi
        R.ebx = (R.pop()) | 0; // 4b82dd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b82de: add esp, 0x200
        return R.ret(0); // 4b82e4: ret 
      case 0x4b82e5:
        R.push(0x9a4ea4); // 4b82e5: push 0x9a4ea4
        R.push((R.ebx >>> 0)); // 4b82ea: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b82eb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b82f0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b82f3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b82f5: pop edi
        R.esi = (R.pop()) | 0; // 4b82f6: pop esi
        R.ebx = (R.pop()) | 0; // 4b82f7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b82f8: add esp, 0x200
        return R.ret(0); // 4b82fe: ret 
      case 0x4b82ff:
        R.push(0x9a4e90); // 4b82ff: push 0x9a4e90
        R.push((R.ebx >>> 0)); // 4b8304: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8305: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b830a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b830d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b830f: pop edi
        R.esi = (R.pop()) | 0; // 4b8310: pop esi
        R.ebx = (R.pop()) | 0; // 4b8311: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8312: add esp, 0x200
        return R.ret(0); // 4b8318: ret 
      case 0x4b8319:
        R.push(0x9a757c); // 4b8319: push 0x9a757c
        R.push((R.ebx >>> 0)); // 4b831e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b831f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8324: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8327: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8329: pop edi
        R.esi = (R.pop()) | 0; // 4b832a: pop esi
        R.ebx = (R.pop()) | 0; // 4b832b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b832c: add esp, 0x200
        return R.ret(0); // 4b8332: ret 
      case 0x4b8333:
        R.push(0x9a756c); // 4b8333: push 0x9a756c
        R.push((R.ebx >>> 0)); // 4b8338: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8339: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b833e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8341: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8343: pop edi
        R.esi = (R.pop()) | 0; // 4b8344: pop esi
        R.ebx = (R.pop()) | 0; // 4b8345: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8346: add esp, 0x200
        return R.ret(0); // 4b834c: ret 
      case 0x4b834d:
        R.push(0x9a4e80); // 4b834d: push 0x9a4e80
        R.push((R.ebx >>> 0)); // 4b8352: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8353: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8358: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b835b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b835d: pop edi
        R.esi = (R.pop()) | 0; // 4b835e: pop esi
        R.ebx = (R.pop()) | 0; // 4b835f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8360: add esp, 0x200
        return R.ret(0); // 4b8366: ret 
      case 0x4b8367:
        R.push(0x9a4e74); // 4b8367: push 0x9a4e74
        R.push((R.ebx >>> 0)); // 4b836c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b836d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8372: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8375: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8377: pop edi
        R.esi = (R.pop()) | 0; // 4b8378: pop esi
        R.ebx = (R.pop()) | 0; // 4b8379: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b837a: add esp, 0x200
        return R.ret(0); // 4b8380: ret 
      case 0x4b8381:
        R.push(0x9a4e68); // 4b8381: push 0x9a4e68
        R.push((R.ebx >>> 0)); // 4b8386: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8387: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b838c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b838f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8391: pop edi
        R.esi = (R.pop()) | 0; // 4b8392: pop esi
        R.ebx = (R.pop()) | 0; // 4b8393: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8394: add esp, 0x200
        return R.ret(0); // 4b839a: ret 
      case 0x4b839b:
        R.push(0x9a7524); // 4b839b: push 0x9a7524
        R.push((R.ebx >>> 0)); // 4b83a0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b83a1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b83a6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b83a9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b83ab: pop edi
        R.esi = (R.pop()) | 0; // 4b83ac: pop esi
        R.ebx = (R.pop()) | 0; // 4b83ad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b83ae: add esp, 0x200
        return R.ret(0); // 4b83b4: ret 
      case 0x4b83b5:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 4b83b5: cmp ax, 0x3e8
        if (!R.cL) { pc = 0x4b87ab; continue; } // 4b83b9: jge 0x4b87ab
        pc = 0x4b83bf; continue;
      case 0x4b83bf:
        R.esi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b83bf: movsx esi, ax
        R.eax = (((R.esi + -0xa0) | 0)) | 0; // 4b83c2: lea eax, [esi - 0xa0]
        R.sub((R.eax >>> 0), 0xd6, 32); // 4b83c8: cmp eax, 0xd6
        if (!R.cBE) { pc = 0x4b878c; continue; } // 4b83cd: ja 0x4b878c
        pc = 0x4b83d3; continue;
      case 0x4b83d3:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b83d3: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_4ba5a4_1u, 0x4ba5a4, 1, ((R.eax + 0x4ba5a4) | 0))) & 0xff) << 0)) | 0; // 4b83d5: mov cl, byte ptr [eax + 0x4ba5a4]
        pc = [0x4b83e2, 0x4b83fc, 0x4b8403, 0x4b840a, 0x4b8411, 0x4b8418, 0x4b841f, 0x4b8426, 0x4b842d, 0x4b8434, 0x4b843b, 0x4b8442, 0x4b8449, 0x4b8450, 0x4b8457, 0x4b845e, 0x4b8465, 0x4b846f, 0x4b8479, 0x4b8483, 0x4b848d, 0x4b8497, 0x4b84a1, 0x4b84ab, 0x4b84b5, 0x4b84bf, 0x4b84c9, 0x4b84d3, 0x4b84dd, 0x4b84e7, 0x4b84f1, 0x4b84fb, 0x4b8505, 0x4b850f, 0x4b8519, 0x4b8523, 0x4b852d, 0x4b8537, 0x4b8541, 0x4b854b, 0x4b8555, 0x4b855f, 0x4b8569, 0x4b8573, 0x4b857d, 0x4b8587, 0x4b8591, 0x4b859b, 0x4b85a5, 0x4b85af, 0x4b85b9, 0x4b85c3, 0x4b85cd, 0x4b85ec, 0x4b860b, 0x4b862a, 0x4b8649, 0x4b8668, 0x4b8687, 0x4b86a6, 0x4b86b0, 0x4b86ba, 0x4b86c4, 0x4b86ce, 0x4b86d8, 0x4b86e2, 0x4b86ec, 0x4b86f6, 0x4b8700, 0x4b870a, 0x4b8714, 0x4b871e, 0x4b8728, 0x4b8732, 0x4b873c, 0x4b8746, 0x4b8750, 0x4b875a, 0x4b8764, 0x4b876e, 0x4b8778, 0x4b8782, 0x4b878c][R.ecx >>> 0]; continue; // 4b83db: jmp dword ptr [ecx*4 + 0x4ba458]
      case 0x4b83e2:
        R.push(0x9a751c); // 4b83e2: push 0x9a751c
        pc = 0x4b83e7; continue;
      case 0x4b83e7:
        R.push((R.ebx >>> 0)); // 4b83e7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b83e8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b83ed: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b83f0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b83f2: pop edi
        R.esi = (R.pop()) | 0; // 4b83f3: pop esi
        R.ebx = (R.pop()) | 0; // 4b83f4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b83f5: add esp, 0x200
        return R.ret(0); // 4b83fb: ret 
      case 0x4b83fc:
        R.push(0x9a750c); // 4b83fc: push 0x9a750c
        pc = 0x4b83e7; continue; // 4b8401: jmp 0x4b83e7
      case 0x4b8403:
        R.push(0x9a4e54); // 4b8403: push 0x9a4e54
        pc = 0x4b83e7; continue; // 4b8408: jmp 0x4b83e7
      case 0x4b840a:
        R.push(0x9a4e44); // 4b840a: push 0x9a4e44
        pc = 0x4b83e7; continue; // 4b840f: jmp 0x4b83e7
      case 0x4b8411:
        R.push(0x9a4e34); // 4b8411: push 0x9a4e34
        pc = 0x4b83e7; continue; // 4b8416: jmp 0x4b83e7
      case 0x4b8418:
        R.push(0x9a4e28); // 4b8418: push 0x9a4e28
        pc = 0x4b83e7; continue; // 4b841d: jmp 0x4b83e7
      case 0x4b841f:
        R.push(0x9a4e14); // 4b841f: push 0x9a4e14
        pc = 0x4b83e7; continue; // 4b8424: jmp 0x4b83e7
      case 0x4b8426:
        R.push(0x9a4e00); // 4b8426: push 0x9a4e00
        pc = 0x4b83e7; continue; // 4b842b: jmp 0x4b83e7
      case 0x4b842d:
        R.push(0x9a4df0); // 4b842d: push 0x9a4df0
        pc = 0x4b83e7; continue; // 4b8432: jmp 0x4b83e7
      case 0x4b8434:
        R.push(0x9a4de0); // 4b8434: push 0x9a4de0
        pc = 0x4b83e7; continue; // 4b8439: jmp 0x4b83e7
      case 0x4b843b:
        R.push(0x9a4dd0); // 4b843b: push 0x9a4dd0
        pc = 0x4b83e7; continue; // 4b8440: jmp 0x4b83e7
      case 0x4b8442:
        R.push(0x9a4dbc); // 4b8442: push 0x9a4dbc
        pc = 0x4b83e7; continue; // 4b8447: jmp 0x4b83e7
      case 0x4b8449:
        R.push(0x9a4da4); // 4b8449: push 0x9a4da4
        pc = 0x4b83e7; continue; // 4b844e: jmp 0x4b83e7
      case 0x4b8450:
        R.push(0x9a4d8c); // 4b8450: push 0x9a4d8c
        pc = 0x4b83e7; continue; // 4b8455: jmp 0x4b83e7
      case 0x4b8457:
        R.push(0x9a4d74); // 4b8457: push 0x9a4d74
        pc = 0x4b83e7; continue; // 4b845c: jmp 0x4b83e7
      case 0x4b845e:
        R.push(0x9a73b8); // 4b845e: push 0x9a73b8
        pc = 0x4b83e7; continue; // 4b8463: jmp 0x4b83e7
      case 0x4b8465:
        R.push(0x9a73a8); // 4b8465: push 0x9a73a8
        pc = 0x4b83e7; continue; // 4b846a: jmp 0x4b83e7
      case 0x4b846f:
        R.push(0x9a4d60); // 4b846f: push 0x9a4d60
        pc = 0x4b83e7; continue; // 4b8474: jmp 0x4b83e7
      case 0x4b8479:
        R.push(0x9a4d50); // 4b8479: push 0x9a4d50
        pc = 0x4b83e7; continue; // 4b847e: jmp 0x4b83e7
      case 0x4b8483:
        R.push(0x9a4d40); // 4b8483: push 0x9a4d40
        pc = 0x4b83e7; continue; // 4b8488: jmp 0x4b83e7
      case 0x4b848d:
        R.push(0x9a4d30); // 4b848d: push 0x9a4d30
        pc = 0x4b83e7; continue; // 4b8492: jmp 0x4b83e7
      case 0x4b8497:
        R.push(0x9a4d1c); // 4b8497: push 0x9a4d1c
        pc = 0x4b83e7; continue; // 4b849c: jmp 0x4b83e7
      case 0x4b84a1:
        R.push(0x9a4d04); // 4b84a1: push 0x9a4d04
        pc = 0x4b83e7; continue; // 4b84a6: jmp 0x4b83e7
      case 0x4b84ab:
        R.push(0x9a4cf0); // 4b84ab: push 0x9a4cf0
        pc = 0x4b83e7; continue; // 4b84b0: jmp 0x4b83e7
      case 0x4b84b5:
        R.push(0x9a4cdc); // 4b84b5: push 0x9a4cdc
        pc = 0x4b83e7; continue; // 4b84ba: jmp 0x4b83e7
      case 0x4b84bf:
        R.push(0x9a4ccc); // 4b84bf: push 0x9a4ccc
        pc = 0x4b83e7; continue; // 4b84c4: jmp 0x4b83e7
      case 0x4b84c9:
        R.push(0x9a4cb8); // 4b84c9: push 0x9a4cb8
        pc = 0x4b83e7; continue; // 4b84ce: jmp 0x4b83e7
      case 0x4b84d3:
        R.push(0x9a4ca0); // 4b84d3: push 0x9a4ca0
        pc = 0x4b83e7; continue; // 4b84d8: jmp 0x4b83e7
      case 0x4b84dd:
        R.push(0x9a4c8c); // 4b84dd: push 0x9a4c8c
        pc = 0x4b83e7; continue; // 4b84e2: jmp 0x4b83e7
      case 0x4b84e7:
        R.push(0x9a4c78); // 4b84e7: push 0x9a4c78
        pc = 0x4b83e7; continue; // 4b84ec: jmp 0x4b83e7
      case 0x4b84f1:
        R.push(0x9a4c6c); // 4b84f1: push 0x9a4c6c
        pc = 0x4b83e7; continue; // 4b84f6: jmp 0x4b83e7
      case 0x4b84fb:
        R.push(0x9a4c5c); // 4b84fb: push 0x9a4c5c
        pc = 0x4b83e7; continue; // 4b8500: jmp 0x4b83e7
      case 0x4b8505:
        R.push(0x9a4c48); // 4b8505: push 0x9a4c48
        pc = 0x4b83e7; continue; // 4b850a: jmp 0x4b83e7
      case 0x4b850f:
        R.push(0x9a4c38); // 4b850f: push 0x9a4c38
        pc = 0x4b83e7; continue; // 4b8514: jmp 0x4b83e7
      case 0x4b8519:
        R.push(0x9a4c28); // 4b8519: push 0x9a4c28
        pc = 0x4b83e7; continue; // 4b851e: jmp 0x4b83e7
      case 0x4b8523:
        R.push(0x9a4c1c); // 4b8523: push 0x9a4c1c
        pc = 0x4b83e7; continue; // 4b8528: jmp 0x4b83e7
      case 0x4b852d:
        R.push(0x9a4c08); // 4b852d: push 0x9a4c08
        pc = 0x4b83e7; continue; // 4b8532: jmp 0x4b83e7
      case 0x4b8537:
        R.push(0x9a4bf4); // 4b8537: push 0x9a4bf4
        pc = 0x4b83e7; continue; // 4b853c: jmp 0x4b83e7
      case 0x4b8541:
        R.push(0x9a4be0); // 4b8541: push 0x9a4be0
        pc = 0x4b83e7; continue; // 4b8546: jmp 0x4b83e7
      case 0x4b854b:
        R.push(0x9a4bcc); // 4b854b: push 0x9a4bcc
        pc = 0x4b83e7; continue; // 4b8550: jmp 0x4b83e7
      case 0x4b8555:
        R.push(0x9a4bc0); // 4b8555: push 0x9a4bc0
        pc = 0x4b83e7; continue; // 4b855a: jmp 0x4b83e7
      case 0x4b855f:
        R.push(0x9a4bac); // 4b855f: push 0x9a4bac
        pc = 0x4b83e7; continue; // 4b8564: jmp 0x4b83e7
      case 0x4b8569:
        R.push(0x9a4b98); // 4b8569: push 0x9a4b98
        pc = 0x4b83e7; continue; // 4b856e: jmp 0x4b83e7
      case 0x4b8573:
        R.push(0x9a4b90); // 4b8573: push 0x9a4b90
        pc = 0x4b83e7; continue; // 4b8578: jmp 0x4b83e7
      case 0x4b857d:
        R.push(0x9a4b80); // 4b857d: push 0x9a4b80
        pc = 0x4b83e7; continue; // 4b8582: jmp 0x4b83e7
      case 0x4b8587:
        R.push(0x9a4b70); // 4b8587: push 0x9a4b70
        pc = 0x4b83e7; continue; // 4b858c: jmp 0x4b83e7
      case 0x4b8591:
        R.push(0x9a4b68); // 4b8591: push 0x9a4b68
        pc = 0x4b83e7; continue; // 4b8596: jmp 0x4b83e7
      case 0x4b859b:
        R.push(0x9a4b58); // 4b859b: push 0x9a4b58
        pc = 0x4b83e7; continue; // 4b85a0: jmp 0x4b83e7
      case 0x4b85a5:
        R.push(0x9a4b48); // 4b85a5: push 0x9a4b48
        pc = 0x4b83e7; continue; // 4b85aa: jmp 0x4b83e7
      case 0x4b85af:
        R.push(0x9a4b40); // 4b85af: push 0x9a4b40
        pc = 0x4b83e7; continue; // 4b85b4: jmp 0x4b83e7
      case 0x4b85b9:
        R.push(0x9a4b30); // 4b85b9: push 0x9a4b30
        pc = 0x4b83e7; continue; // 4b85be: jmp 0x4b83e7
      case 0x4b85c3:
        R.push(0x9a4b20); // 4b85c3: push 0x9a4b20
        pc = 0x4b83e7; continue; // 4b85c8: jmp 0x4b83e7
      case 0x4b85cd:
        R.push(0xad9c64); // 4b85cd: push 0xad9c64
        R.push(0x9a4af4); // 4b85d2: push 0x9a4af4
        R.push((R.ebx >>> 0)); // 4b85d7: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b85d8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b85dd: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b85e0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b85e2: pop edi
        R.esi = (R.pop()) | 0; // 4b85e3: pop esi
        R.ebx = (R.pop()) | 0; // 4b85e4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b85e5: add esp, 0x200
        return R.ret(0); // 4b85eb: ret 
      case 0x4b85ec:
        R.push(0xad9c64); // 4b85ec: push 0xad9c64
        R.push(0x9a4ac0); // 4b85f1: push 0x9a4ac0
        R.push((R.ebx >>> 0)); // 4b85f6: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b85f7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b85fc: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b85ff: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8601: pop edi
        R.esi = (R.pop()) | 0; // 4b8602: pop esi
        R.ebx = (R.pop()) | 0; // 4b8603: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8604: add esp, 0x200
        return R.ret(0); // 4b860a: ret 
      case 0x4b860b:
        R.push(0xad9c64); // 4b860b: push 0xad9c64
        R.push(0x9a4a8c); // 4b8610: push 0x9a4a8c
        R.push((R.ebx >>> 0)); // 4b8615: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b8616: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b861b: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b861e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8620: pop edi
        R.esi = (R.pop()) | 0; // 4b8621: pop esi
        R.ebx = (R.pop()) | 0; // 4b8622: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8623: add esp, 0x200
        return R.ret(0); // 4b8629: ret 
      case 0x4b862a:
        R.push(0xad9c64); // 4b862a: push 0xad9c64
        R.push(0x9a4a60); // 4b862f: push 0x9a4a60
        R.push((R.ebx >>> 0)); // 4b8634: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b8635: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b863a: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b863d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b863f: pop edi
        R.esi = (R.pop()) | 0; // 4b8640: pop esi
        R.ebx = (R.pop()) | 0; // 4b8641: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8642: add esp, 0x200
        return R.ret(0); // 4b8648: ret 
      case 0x4b8649:
        R.push(0xad9c64); // 4b8649: push 0xad9c64
        R.push(0x9a4a2c); // 4b864e: push 0x9a4a2c
        R.push((R.ebx >>> 0)); // 4b8653: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b8654: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b8659: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b865c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b865e: pop edi
        R.esi = (R.pop()) | 0; // 4b865f: pop esi
        R.ebx = (R.pop()) | 0; // 4b8660: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8661: add esp, 0x200
        return R.ret(0); // 4b8667: ret 
      case 0x4b8668:
        R.push(0xad9c64); // 4b8668: push 0xad9c64
        R.push(0x9a49f8); // 4b866d: push 0x9a49f8
        R.push((R.ebx >>> 0)); // 4b8672: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b8673: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b8678: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b867b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b867d: pop edi
        R.esi = (R.pop()) | 0; // 4b867e: pop esi
        R.ebx = (R.pop()) | 0; // 4b867f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8680: add esp, 0x200
        return R.ret(0); // 4b8686: ret 
      case 0x4b8687:
        R.push(0xad9c64); // 4b8687: push 0xad9c64
        R.push(0x9a49d0); // 4b868c: push 0x9a49d0
        R.push((R.ebx >>> 0)); // 4b8691: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b8692: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b8697: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b869a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b869c: pop edi
        R.esi = (R.pop()) | 0; // 4b869d: pop esi
        R.ebx = (R.pop()) | 0; // 4b869e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b869f: add esp, 0x200
        return R.ret(0); // 4b86a5: ret 
      case 0x4b86a6:
        R.push(0x9a4ee0); // 4b86a6: push 0x9a4ee0
        pc = 0x4b83e7; continue; // 4b86ab: jmp 0x4b83e7
      case 0x4b86b0:
        R.push(0x9a4ecc); // 4b86b0: push 0x9a4ecc
        pc = 0x4b83e7; continue; // 4b86b5: jmp 0x4b83e7
      case 0x4b86ba:
        R.push(0x9a4eb8); // 4b86ba: push 0x9a4eb8
        pc = 0x4b83e7; continue; // 4b86bf: jmp 0x4b83e7
      case 0x4b86c4:
        R.push(0x9a4ea4); // 4b86c4: push 0x9a4ea4
        pc = 0x4b83e7; continue; // 4b86c9: jmp 0x4b83e7
      case 0x4b86ce:
        R.push(0x9a4e90); // 4b86ce: push 0x9a4e90
        pc = 0x4b83e7; continue; // 4b86d3: jmp 0x4b83e7
      case 0x4b86d8:
        R.push(0x9a49c4); // 4b86d8: push 0x9a49c4
        pc = 0x4b83e7; continue; // 4b86dd: jmp 0x4b83e7
      case 0x4b86e2:
        R.push(0x9a49b0); // 4b86e2: push 0x9a49b0
        pc = 0x4b83e7; continue; // 4b86e7: jmp 0x4b83e7
      case 0x4b86ec:
        R.push(0x9a499c); // 4b86ec: push 0x9a499c
        pc = 0x4b83e7; continue; // 4b86f1: jmp 0x4b83e7
      case 0x4b86f6:
        R.push(0x9a6eb8); // 4b86f6: push 0x9a6eb8
        pc = 0x4b83e7; continue; // 4b86fb: jmp 0x4b83e7
      case 0x4b8700:
        R.push(0x9a4984); // 4b8700: push 0x9a4984
        pc = 0x4b83e7; continue; // 4b8705: jmp 0x4b83e7
      case 0x4b870a:
        R.push(0x9a496c); // 4b870a: push 0x9a496c
        pc = 0x4b83e7; continue; // 4b870f: jmp 0x4b83e7
      case 0x4b8714:
        R.push(0x9a6e6c); // 4b8714: push 0x9a6e6c
        pc = 0x4b83e7; continue; // 4b8719: jmp 0x4b83e7
      case 0x4b871e:
        R.push(0x9a4954); // 4b871e: push 0x9a4954
        pc = 0x4b83e7; continue; // 4b8723: jmp 0x4b83e7
      case 0x4b8728:
        R.push(0x9a493c); // 4b8728: push 0x9a493c
        pc = 0x4b83e7; continue; // 4b872d: jmp 0x4b83e7
      case 0x4b8732:
        R.push(0x9a492c); // 4b8732: push 0x9a492c
        pc = 0x4b83e7; continue; // 4b8737: jmp 0x4b83e7
      case 0x4b873c:
        R.push(0x9a4918); // 4b873c: push 0x9a4918
        pc = 0x4b83e7; continue; // 4b8741: jmp 0x4b83e7
      case 0x4b8746:
        R.push(0x9a4904); // 4b8746: push 0x9a4904
        pc = 0x4b83e7; continue; // 4b874b: jmp 0x4b83e7
      case 0x4b8750:
        R.push(0x9a6dd8); // 4b8750: push 0x9a6dd8
        pc = 0x4b83e7; continue; // 4b8755: jmp 0x4b83e7
      case 0x4b875a:
        R.push(0x9a48f0); // 4b875a: push 0x9a48f0
        pc = 0x4b83e7; continue; // 4b875f: jmp 0x4b83e7
      case 0x4b8764:
        R.push(0x9a48dc); // 4b8764: push 0x9a48dc
        pc = 0x4b83e7; continue; // 4b8769: jmp 0x4b83e7
      case 0x4b876e:
        R.push(0x9a48cc); // 4b876e: push 0x9a48cc
        pc = 0x4b83e7; continue; // 4b8773: jmp 0x4b83e7
      case 0x4b8778:
        R.push(0x9a48b8); // 4b8778: push 0x9a48b8
        pc = 0x4b83e7; continue; // 4b877d: jmp 0x4b83e7
      case 0x4b8782:
        R.push(0x9a48a4); // 4b8782: push 0x9a48a4
        pc = 0x4b83e7; continue; // 4b8787: jmp 0x4b83e7
      case 0x4b878c:
        R.push((R.esi >>> 0)); // 4b878c: push esi
        R.push(0x9a51b0); // 4b878d: push 0x9a51b0
        R.push(0xde1f64); // 4b8792: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 4b8797: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b879c: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b879f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b87a1: pop edi
        R.esi = (R.pop()) | 0; // 4b87a2: pop esi
        R.ebx = (R.pop()) | 0; // 4b87a3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b87a4: add esp, 0x200
        return R.ret(0); // 4b87aa: ret 
      case 0x4b87ab:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3fc, 16); // 4b87ab: cmp ax, 0x3fc
        if (!R.cL) { pc = 0x4b8896; continue; } // 4b87af: jge 0x4b8896
        pc = 0x4b87b5; continue;
      case 0x4b87b5:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b87b5: movsx ecx, ax
        R.eax = (((R.ecx + -0x3e8) | 0)) | 0; // 4b87b8: lea eax, [ecx - 0x3e8]
        R.sub((R.eax >>> 0), 0x13, 32); // 4b87be: cmp eax, 0x13
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b87c1: ja 0x4b94bd
        pc = 0x4b87c7; continue;
      case 0x4b87c7:
        pc = [0x4b87ce, 0x4b87d8, 0x4b87e2, 0x4b87ec, 0x4b87f6, 0x4b8800, 0x4b880a, 0x4b8814, 0x4b881e, 0x4b8828, 0x4b8832, 0x4b883c, 0x4b8846, 0x4b8850, 0x4b885a, 0x4b8864, 0x4b886e, 0x4b8878, 0x4b8882, 0x4b888c][R.eax >>> 0]; continue; // 4b87c7: jmp dword ptr [eax*4 + 0x4ba67c]
      case 0x4b87ce:
        R.push(0x9a489c); // 4b87ce: push 0x9a489c
        pc = 0x4b83e7; continue; // 4b87d3: jmp 0x4b83e7
      case 0x4b87d8:
        R.push(0x9a4894); // 4b87d8: push 0x9a4894
        pc = 0x4b83e7; continue; // 4b87dd: jmp 0x4b83e7
      case 0x4b87e2:
        R.push(0x9a488c); // 4b87e2: push 0x9a488c
        pc = 0x4b83e7; continue; // 4b87e7: jmp 0x4b83e7
      case 0x4b87ec:
        R.push(0x9a4884); // 4b87ec: push 0x9a4884
        pc = 0x4b83e7; continue; // 4b87f1: jmp 0x4b83e7
      case 0x4b87f6:
        R.push(0x9a487c); // 4b87f6: push 0x9a487c
        pc = 0x4b83e7; continue; // 4b87fb: jmp 0x4b83e7
      case 0x4b8800:
        R.push(0x9a4874); // 4b8800: push 0x9a4874
        pc = 0x4b83e7; continue; // 4b8805: jmp 0x4b83e7
      case 0x4b880a:
        R.push(0x9a486c); // 4b880a: push 0x9a486c
        pc = 0x4b83e7; continue; // 4b880f: jmp 0x4b83e7
      case 0x4b8814:
        R.push(0x9a4864); // 4b8814: push 0x9a4864
        pc = 0x4b83e7; continue; // 4b8819: jmp 0x4b83e7
      case 0x4b881e:
        R.push(0x9a485c); // 4b881e: push 0x9a485c
        pc = 0x4b83e7; continue; // 4b8823: jmp 0x4b83e7
      case 0x4b8828:
        R.push(0x9a4854); // 4b8828: push 0x9a4854
        pc = 0x4b83e7; continue; // 4b882d: jmp 0x4b83e7
      case 0x4b8832:
        R.push(0x9a484c); // 4b8832: push 0x9a484c
        pc = 0x4b83e7; continue; // 4b8837: jmp 0x4b83e7
      case 0x4b883c:
        R.push(0x9a4844); // 4b883c: push 0x9a4844
        pc = 0x4b83e7; continue; // 4b8841: jmp 0x4b83e7
      case 0x4b8846:
        R.push(0x9a483c); // 4b8846: push 0x9a483c
        pc = 0x4b83e7; continue; // 4b884b: jmp 0x4b83e7
      case 0x4b8850:
        R.push(0x9a4834); // 4b8850: push 0x9a4834
        pc = 0x4b83e7; continue; // 4b8855: jmp 0x4b83e7
      case 0x4b885a:
        R.push(0x9a482c); // 4b885a: push 0x9a482c
        pc = 0x4b83e7; continue; // 4b885f: jmp 0x4b83e7
      case 0x4b8864:
        R.push(0x9a4824); // 4b8864: push 0x9a4824
        pc = 0x4b83e7; continue; // 4b8869: jmp 0x4b83e7
      case 0x4b886e:
        R.push(0x9a481c); // 4b886e: push 0x9a481c
        pc = 0x4b83e7; continue; // 4b8873: jmp 0x4b83e7
      case 0x4b8878:
        R.push(0x9a4814); // 4b8878: push 0x9a4814
        pc = 0x4b83e7; continue; // 4b887d: jmp 0x4b83e7
      case 0x4b8882:
        R.push(0x9a480c); // 4b8882: push 0x9a480c
        pc = 0x4b83e7; continue; // 4b8887: jmp 0x4b83e7
      case 0x4b888c:
        R.push(0x9a4804); // 4b888c: push 0x9a4804
        pc = 0x4b83e7; continue; // 4b8891: jmp 0x4b83e7
      case 0x4b8896:
        R.sub(((R.eax >>> 0) & 0xffff), 0x40c, 16); // 4b8896: cmp ax, 0x40c
        if (!R.cL) { pc = 0x4b8959; continue; } // 4b889a: jge 0x4b8959
        pc = 0x4b88a0; continue;
      case 0x4b88a0:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b88a0: movsx ecx, ax
        R.eax = (((R.ecx + -0x3fc) | 0)) | 0; // 4b88a3: lea eax, [ecx - 0x3fc]
        R.sub((R.eax >>> 0), 0xf, 32); // 4b88a9: cmp eax, 0xf
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b88ac: ja 0x4b94bd
        pc = 0x4b88b2; continue;
      case 0x4b88b2:
        pc = [0x4b88b9, 0x4b88c3, 0x4b88cd, 0x4b88d7, 0x4b88e1, 0x4b88eb, 0x4b88f5, 0x4b88ff, 0x4b8909, 0x4b8913, 0x4b891d, 0x4b8927, 0x4b8931, 0x4b893b, 0x4b8945, 0x4b894f][R.eax >>> 0]; continue; // 4b88b2: jmp dword ptr [eax*4 + 0x4ba6cc]
      case 0x4b88b9:
        R.push(0x9a6c78); // 4b88b9: push 0x9a6c78
        pc = 0x4b83e7; continue; // 4b88be: jmp 0x4b83e7
      case 0x4b88c3:
        R.push(0x9a47f4); // 4b88c3: push 0x9a47f4
        pc = 0x4b83e7; continue; // 4b88c8: jmp 0x4b83e7
      case 0x4b88cd:
        R.push(0x9a47e4); // 4b88cd: push 0x9a47e4
        pc = 0x4b83e7; continue; // 4b88d2: jmp 0x4b83e7
      case 0x4b88d7:
        R.push(0x9a47d4); // 4b88d7: push 0x9a47d4
        pc = 0x4b83e7; continue; // 4b88dc: jmp 0x4b83e7
      case 0x4b88e1:
        R.push(0x9a47c4); // 4b88e1: push 0x9a47c4
        pc = 0x4b83e7; continue; // 4b88e6: jmp 0x4b83e7
      case 0x4b88eb:
        R.push(0x9a47b4); // 4b88eb: push 0x9a47b4
        pc = 0x4b83e7; continue; // 4b88f0: jmp 0x4b83e7
      case 0x4b88f5:
        R.push(0x9a47a4); // 4b88f5: push 0x9a47a4
        pc = 0x4b83e7; continue; // 4b88fa: jmp 0x4b83e7
      case 0x4b88ff:
        R.push(0x9a4794); // 4b88ff: push 0x9a4794
        pc = 0x4b83e7; continue; // 4b8904: jmp 0x4b83e7
      case 0x4b8909:
        R.push(0x9a4784); // 4b8909: push 0x9a4784
        pc = 0x4b83e7; continue; // 4b890e: jmp 0x4b83e7
      case 0x4b8913:
        R.push(0x9a4774); // 4b8913: push 0x9a4774
        pc = 0x4b83e7; continue; // 4b8918: jmp 0x4b83e7
      case 0x4b891d:
        R.push(0x9a4764); // 4b891d: push 0x9a4764
        pc = 0x4b83e7; continue; // 4b8922: jmp 0x4b83e7
      case 0x4b8927:
        R.push(0x9a4754); // 4b8927: push 0x9a4754
        pc = 0x4b83e7; continue; // 4b892c: jmp 0x4b83e7
      case 0x4b8931:
        R.push(0x9a4744); // 4b8931: push 0x9a4744
        pc = 0x4b83e7; continue; // 4b8936: jmp 0x4b83e7
      case 0x4b893b:
        R.push(0x9a4734); // 4b893b: push 0x9a4734
        pc = 0x4b83e7; continue; // 4b8940: jmp 0x4b83e7
      case 0x4b8945:
        R.push(0x9a4724); // 4b8945: push 0x9a4724
        pc = 0x4b83e7; continue; // 4b894a: jmp 0x4b83e7
      case 0x4b894f:
        R.push(0x9a4714); // 4b894f: push 0x9a4714
        pc = 0x4b83e7; continue; // 4b8954: jmp 0x4b83e7
      case 0x4b8959:
        R.sub(((R.eax >>> 0) & 0xffff), 0x418, 16); // 4b8959: cmp ax, 0x418
        if (!R.cL) { pc = 0x4b8a40; continue; } // 4b895d: jge 0x4b8a40
        pc = 0x4b8963; continue;
      case 0x4b8963:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b8963: movsx ecx, ax
        R.eax = (((R.ecx + -0x40c) | 0)) | 0; // 4b8966: lea eax, [ecx - 0x40c]
        R.sub((R.eax >>> 0), 0xb, 32); // 4b896c: cmp eax, 0xb
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b896f: ja 0x4b94bd
        pc = 0x4b8975; continue;
      case 0x4b8975:
        pc = [0x4b897c, 0x4b8986, 0x4b8990, 0x4b899a, 0x4b89a4, 0x4b83e2, 0x4b83e2, 0x4b89be, 0x4b89d8, 0x4b89f2, 0x4b8a0c, 0x4b8a26][R.eax >>> 0]; continue; // 4b8975: jmp dword ptr [eax*4 + 0x4ba70c]
      case 0x4b897c:
        R.push(0x9a4700); // 4b897c: push 0x9a4700
        pc = 0x4b83e7; continue; // 4b8981: jmp 0x4b83e7
      case 0x4b8986:
        R.push(0x9a46ec); // 4b8986: push 0x9a46ec
        pc = 0x4b83e7; continue; // 4b898b: jmp 0x4b83e7
      case 0x4b8990:
        R.push(0x9a46d8); // 4b8990: push 0x9a46d8
        pc = 0x4b83e7; continue; // 4b8995: jmp 0x4b83e7
      case 0x4b899a:
        R.push(0x9a46cc); // 4b899a: push 0x9a46cc
        pc = 0x4b83e7; continue; // 4b899f: jmp 0x4b83e7
      case 0x4b89a4:
        R.push(0x9a46bc); // 4b89a4: push 0x9a46bc
        R.push((R.ebx >>> 0)); // 4b89a9: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b89aa: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b89af: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b89b2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b89b4: pop edi
        R.esi = (R.pop()) | 0; // 4b89b5: pop esi
        R.ebx = (R.pop()) | 0; // 4b89b6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b89b7: add esp, 0x200
        return R.ret(0); // 4b89bd: ret 
      case 0x4b89be:
        R.push(0x9a46b0); // 4b89be: push 0x9a46b0
        R.push((R.ebx >>> 0)); // 4b89c3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b89c4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b89c9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b89cc: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b89ce: pop edi
        R.esi = (R.pop()) | 0; // 4b89cf: pop esi
        R.ebx = (R.pop()) | 0; // 4b89d0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b89d1: add esp, 0x200
        return R.ret(0); // 4b89d7: ret 
      case 0x4b89d8:
        R.push(0x9a46a4); // 4b89d8: push 0x9a46a4
        R.push((R.ebx >>> 0)); // 4b89dd: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b89de: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b89e3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b89e6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b89e8: pop edi
        R.esi = (R.pop()) | 0; // 4b89e9: pop esi
        R.ebx = (R.pop()) | 0; // 4b89ea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b89eb: add esp, 0x200
        return R.ret(0); // 4b89f1: ret 
      case 0x4b89f2:
        R.push(0x9a4690); // 4b89f2: push 0x9a4690
        R.push((R.ebx >>> 0)); // 4b89f7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b89f8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b89fd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8a00: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8a02: pop edi
        R.esi = (R.pop()) | 0; // 4b8a03: pop esi
        R.ebx = (R.pop()) | 0; // 4b8a04: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8a05: add esp, 0x200
        return R.ret(0); // 4b8a0b: ret 
      case 0x4b8a0c:
        R.push(0x9a467c); // 4b8a0c: push 0x9a467c
        R.push((R.ebx >>> 0)); // 4b8a11: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8a12: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8a17: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8a1a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8a1c: pop edi
        R.esi = (R.pop()) | 0; // 4b8a1d: pop esi
        R.ebx = (R.pop()) | 0; // 4b8a1e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8a1f: add esp, 0x200
        return R.ret(0); // 4b8a25: ret 
      case 0x4b8a26:
        R.push(0x9a6a38); // 4b8a26: push 0x9a6a38
        R.push((R.ebx >>> 0)); // 4b8a2b: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8a2c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8a31: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8a34: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8a36: pop edi
        R.esi = (R.pop()) | 0; // 4b8a37: pop esi
        R.ebx = (R.pop()) | 0; // 4b8a38: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8a39: add esp, 0x200
        return R.ret(0); // 4b8a3f: ret 
      case 0x4b8a40:
        R.sub(((R.eax >>> 0) & 0xffff), 0x41f, 16); // 4b8a40: cmp ax, 0x41f
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b8a44: movsx ecx, ax
        if (!R.cL) { pc = 0x4b8b19; continue; } // 4b8a47: jge 0x4b8b19
        pc = 0x4b8a4d; continue;
      case 0x4b8a4d:
        R.eax = (((R.ecx + -0x418) | 0)) | 0; // 4b8a4d: lea eax, [ecx - 0x418]
        R.sub((R.eax >>> 0), 0x6, 32); // 4b8a53: cmp eax, 6
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b8a56: ja 0x4b94bd
        pc = 0x4b8a5c; continue;
      case 0x4b8a5c:
        pc = [0x4b8a63, 0x4b8a7d, 0x4b8a97, 0x4b8ab1, 0x4b8acb, 0x4b8ae5, 0x4b8aff][R.eax >>> 0]; continue; // 4b8a5c: jmp dword ptr [eax*4 + 0x4ba73c]
      case 0x4b8a63:
        R.push(0x9a466c); // 4b8a63: push 0x9a466c
        R.push((R.ebx >>> 0)); // 4b8a68: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8a69: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8a6e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8a71: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8a73: pop edi
        R.esi = (R.pop()) | 0; // 4b8a74: pop esi
        R.ebx = (R.pop()) | 0; // 4b8a75: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8a76: add esp, 0x200
        return R.ret(0); // 4b8a7c: ret 
      case 0x4b8a7d:
        R.push(0x9a465c); // 4b8a7d: push 0x9a465c
        R.push((R.ebx >>> 0)); // 4b8a82: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8a83: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8a88: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8a8b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8a8d: pop edi
        R.esi = (R.pop()) | 0; // 4b8a8e: pop esi
        R.ebx = (R.pop()) | 0; // 4b8a8f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8a90: add esp, 0x200
        return R.ret(0); // 4b8a96: ret 
      case 0x4b8a97:
        R.push(0x9a4654); // 4b8a97: push 0x9a4654
        R.push((R.ebx >>> 0)); // 4b8a9c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8a9d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8aa2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8aa5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8aa7: pop edi
        R.esi = (R.pop()) | 0; // 4b8aa8: pop esi
        R.ebx = (R.pop()) | 0; // 4b8aa9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8aaa: add esp, 0x200
        return R.ret(0); // 4b8ab0: ret 
      case 0x4b8ab1:
        R.push(0x9a464c); // 4b8ab1: push 0x9a464c
        R.push((R.ebx >>> 0)); // 4b8ab6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8ab7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8abc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8abf: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8ac1: pop edi
        R.esi = (R.pop()) | 0; // 4b8ac2: pop esi
        R.ebx = (R.pop()) | 0; // 4b8ac3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8ac4: add esp, 0x200
        return R.ret(0); // 4b8aca: ret 
      case 0x4b8acb:
        R.push(0x99b800); // 4b8acb: push 0x99b800
        R.push((R.ebx >>> 0)); // 4b8ad0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8ad1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8ad6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8ad9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8adb: pop edi
        R.esi = (R.pop()) | 0; // 4b8adc: pop esi
        R.ebx = (R.pop()) | 0; // 4b8add: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8ade: add esp, 0x200
        return R.ret(0); // 4b8ae4: ret 
      case 0x4b8ae5:
        R.push(0x9a66d0); // 4b8ae5: push 0x9a66d0
        R.push((R.ebx >>> 0)); // 4b8aea: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8aeb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8af0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8af3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8af5: pop edi
        R.esi = (R.pop()) | 0; // 4b8af6: pop esi
        R.ebx = (R.pop()) | 0; // 4b8af7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8af8: add esp, 0x200
        return R.ret(0); // 4b8afe: ret 
      case 0x4b8aff:
        R.push(0x9a66ac); // 4b8aff: push 0x9a66ac
        R.push((R.ebx >>> 0)); // 4b8b04: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8b05: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8b0a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8b0d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8b0f: pop edi
        R.esi = (R.pop()) | 0; // 4b8b10: pop esi
        R.ebx = (R.pop()) | 0; // 4b8b11: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8b12: add esp, 0x200
        return R.ret(0); // 4b8b18: ret 
      case 0x4b8b19:
        R.eax = (((R.ecx + -0x41f) | 0)) | 0; // 4b8b19: lea eax, [ecx - 0x41f]
        R.sub((R.eax >>> 0), 0x64, 32); // 4b8b1f: cmp eax, 0x64
        if (!R.cBE) { pc = 0x4b94bd; continue; } // 4b8b22: ja 0x4b94bd
        pc = 0x4b8b28; continue;
      case 0x4b8b28:
        pc = [0x4b8b2f, 0x4b8b49, 0x4b8b63, 0x4b8b7d, 0x4b8b97, 0x4b8bb1, 0x4b8bcb, 0x4b8be5, 0x4b8bff, 0x4b8c19, 0x4b8c33, 0x4b8c4d, 0x4b8c67, 0x4b8c81, 0x4b8c9b, 0x4b8cb5, 0x4b83e2, 0x4b8ccf, 0x4b8ce9, 0x4b8d03, 0x4b8d1d, 0x4b8d37, 0x4b8d51, 0x4b8d6b, 0x4b8d85, 0x4b8d9f, 0x4b8db9, 0x4b8dd3, 0x4b8ded, 0x4b8e07, 0x4b8e21, 0x4b8e3b, 0x4b8e55, 0x4b8e6f, 0x4b8e89, 0x4b8ea3, 0x4b8ebd, 0x4b8ed7, 0x4b8ef1, 0x4b8f0b, 0x4b8f25, 0x4b8f3f, 0x4b8f59, 0x4b8f73, 0x4b8f8d, 0x4b8fa7, 0x4b8fc1, 0x4b8fdb, 0x4b8ff5, 0x4b900f, 0x4b9029, 0x4b9043, 0x4b922f, 0x4b9062, 0x4b9081, 0x4b90a0, 0x4b90bf, 0x4b90de, 0x4b90f8, 0x4b9117, 0x4b9136, 0x4b9155, 0x4b9174, 0x4b918e, 0x4b91a8, 0x4b91c2, 0x4b91dc, 0x4b91f6, 0x4b87ce, 0x4b87d8, 0x4b87e2, 0x4b87ec, 0x4b87f6, 0x4b8800, 0x4b880a, 0x4b8814, 0x4b9210, 0x4b922f, 0x4b924e, 0x4b926d, 0x4b928c, 0x4b92ab, 0x4b92ca, 0x4b92e9, 0x4b9303, 0x4b931d, 0x4b9337, 0x4b9351, 0x4b936b, 0x4b9385, 0x4b939f, 0x4b93b9, 0x4b93d3, 0x4b93ed, 0x4b9407, 0x4b9421, 0x4b943b, 0x4b9455, 0x4b946f, 0x4b9489, 0x4b94a3][R.eax >>> 0]; continue; // 4b8b28: jmp dword ptr [eax*4 + 0x4ba758]
      case 0x4b8b2f:
        R.push(0x9a4644); // 4b8b2f: push 0x9a4644
        R.push((R.ebx >>> 0)); // 4b8b34: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8b35: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8b3a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8b3d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8b3f: pop edi
        R.esi = (R.pop()) | 0; // 4b8b40: pop esi
        R.ebx = (R.pop()) | 0; // 4b8b41: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8b42: add esp, 0x200
        return R.ret(0); // 4b8b48: ret 
      case 0x4b8b49:
        R.push(0x9a463c); // 4b8b49: push 0x9a463c
        R.push((R.ebx >>> 0)); // 4b8b4e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8b4f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8b54: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8b57: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8b59: pop edi
        R.esi = (R.pop()) | 0; // 4b8b5a: pop esi
        R.ebx = (R.pop()) | 0; // 4b8b5b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8b5c: add esp, 0x200
        return R.ret(0); // 4b8b62: ret 
      case 0x4b8b63:
        R.push(0x9a4634); // 4b8b63: push 0x9a4634
        R.push((R.ebx >>> 0)); // 4b8b68: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8b69: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8b6e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8b71: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8b73: pop edi
        R.esi = (R.pop()) | 0; // 4b8b74: pop esi
        R.ebx = (R.pop()) | 0; // 4b8b75: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8b76: add esp, 0x200
        return R.ret(0); // 4b8b7c: ret 
      case 0x4b8b7d:
        R.push(0x9a462c); // 4b8b7d: push 0x9a462c
        R.push((R.ebx >>> 0)); // 4b8b82: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8b83: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8b88: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8b8b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8b8d: pop edi
        R.esi = (R.pop()) | 0; // 4b8b8e: pop esi
        R.ebx = (R.pop()) | 0; // 4b8b8f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8b90: add esp, 0x200
        return R.ret(0); // 4b8b96: ret 
      case 0x4b8b97:
        R.push(0x9a4624); // 4b8b97: push 0x9a4624
        R.push((R.ebx >>> 0)); // 4b8b9c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8b9d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8ba2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8ba5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8ba7: pop edi
        R.esi = (R.pop()) | 0; // 4b8ba8: pop esi
        R.ebx = (R.pop()) | 0; // 4b8ba9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8baa: add esp, 0x200
        return R.ret(0); // 4b8bb0: ret 
      case 0x4b8bb1:
        R.push(0x9a461c); // 4b8bb1: push 0x9a461c
        R.push((R.ebx >>> 0)); // 4b8bb6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8bb7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8bbc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8bbf: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8bc1: pop edi
        R.esi = (R.pop()) | 0; // 4b8bc2: pop esi
        R.ebx = (R.pop()) | 0; // 4b8bc3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8bc4: add esp, 0x200
        return R.ret(0); // 4b8bca: ret 
      case 0x4b8bcb:
        R.push(0x9a4614); // 4b8bcb: push 0x9a4614
        R.push((R.ebx >>> 0)); // 4b8bd0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8bd1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8bd6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8bd9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8bdb: pop edi
        R.esi = (R.pop()) | 0; // 4b8bdc: pop esi
        R.ebx = (R.pop()) | 0; // 4b8bdd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8bde: add esp, 0x200
        return R.ret(0); // 4b8be4: ret 
      case 0x4b8be5:
        R.push(0x9a460c); // 4b8be5: push 0x9a460c
        R.push((R.ebx >>> 0)); // 4b8bea: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8beb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8bf0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8bf3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8bf5: pop edi
        R.esi = (R.pop()) | 0; // 4b8bf6: pop esi
        R.ebx = (R.pop()) | 0; // 4b8bf7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8bf8: add esp, 0x200
        return R.ret(0); // 4b8bfe: ret 
      case 0x4b8bff:
        R.push(0x9a4604); // 4b8bff: push 0x9a4604
        R.push((R.ebx >>> 0)); // 4b8c04: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8c05: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8c0a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8c0d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8c0f: pop edi
        R.esi = (R.pop()) | 0; // 4b8c10: pop esi
        R.ebx = (R.pop()) | 0; // 4b8c11: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8c12: add esp, 0x200
        return R.ret(0); // 4b8c18: ret 
      case 0x4b8c19:
        R.push(0x9a45fc); // 4b8c19: push 0x9a45fc
        R.push((R.ebx >>> 0)); // 4b8c1e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8c1f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8c24: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8c27: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8c29: pop edi
        R.esi = (R.pop()) | 0; // 4b8c2a: pop esi
        R.ebx = (R.pop()) | 0; // 4b8c2b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8c2c: add esp, 0x200
        return R.ret(0); // 4b8c32: ret 
      case 0x4b8c33:
        R.push(0x9a45f4); // 4b8c33: push 0x9a45f4
        R.push((R.ebx >>> 0)); // 4b8c38: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8c39: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8c3e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8c41: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8c43: pop edi
        R.esi = (R.pop()) | 0; // 4b8c44: pop esi
        R.ebx = (R.pop()) | 0; // 4b8c45: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8c46: add esp, 0x200
        return R.ret(0); // 4b8c4c: ret 
      case 0x4b8c4d:
        R.push(0x9a45ec); // 4b8c4d: push 0x9a45ec
        R.push((R.ebx >>> 0)); // 4b8c52: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8c53: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8c58: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8c5b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8c5d: pop edi
        R.esi = (R.pop()) | 0; // 4b8c5e: pop esi
        R.ebx = (R.pop()) | 0; // 4b8c5f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8c60: add esp, 0x200
        return R.ret(0); // 4b8c66: ret 
      case 0x4b8c67:
        R.push(0x9a45e4); // 4b8c67: push 0x9a45e4
        R.push((R.ebx >>> 0)); // 4b8c6c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8c6d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8c72: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8c75: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8c77: pop edi
        R.esi = (R.pop()) | 0; // 4b8c78: pop esi
        R.ebx = (R.pop()) | 0; // 4b8c79: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8c7a: add esp, 0x200
        return R.ret(0); // 4b8c80: ret 
      case 0x4b8c81:
        R.push(0x9a45dc); // 4b8c81: push 0x9a45dc
        R.push((R.ebx >>> 0)); // 4b8c86: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8c87: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8c8c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8c8f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8c91: pop edi
        R.esi = (R.pop()) | 0; // 4b8c92: pop esi
        R.ebx = (R.pop()) | 0; // 4b8c93: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8c94: add esp, 0x200
        return R.ret(0); // 4b8c9a: ret 
      case 0x4b8c9b:
        R.push(0x9a45d4); // 4b8c9b: push 0x9a45d4
        R.push((R.ebx >>> 0)); // 4b8ca0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8ca1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8ca6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8ca9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8cab: pop edi
        R.esi = (R.pop()) | 0; // 4b8cac: pop esi
        R.ebx = (R.pop()) | 0; // 4b8cad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8cae: add esp, 0x200
        return R.ret(0); // 4b8cb4: ret 
      case 0x4b8cb5:
        R.push(0x9a45cc); // 4b8cb5: push 0x9a45cc
        R.push((R.ebx >>> 0)); // 4b8cba: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8cbb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8cc0: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8cc3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8cc5: pop edi
        R.esi = (R.pop()) | 0; // 4b8cc6: pop esi
        R.ebx = (R.pop()) | 0; // 4b8cc7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8cc8: add esp, 0x200
        return R.ret(0); // 4b8cce: ret 
      case 0x4b8ccf:
        R.push(0x9a6924); // 4b8ccf: push 0x9a6924
        R.push((R.ebx >>> 0)); // 4b8cd4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8cd5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8cda: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8cdd: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8cdf: pop edi
        R.esi = (R.pop()) | 0; // 4b8ce0: pop esi
        R.ebx = (R.pop()) | 0; // 4b8ce1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8ce2: add esp, 0x200
        return R.ret(0); // 4b8ce8: ret 
      case 0x4b8ce9:
        R.push(0x9a6910); // 4b8ce9: push 0x9a6910
        R.push((R.ebx >>> 0)); // 4b8cee: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8cef: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8cf4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8cf7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8cf9: pop edi
        R.esi = (R.pop()) | 0; // 4b8cfa: pop esi
        R.ebx = (R.pop()) | 0; // 4b8cfb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8cfc: add esp, 0x200
        return R.ret(0); // 4b8d02: ret 
      case 0x4b8d03:
        R.push(0x9a45c0); // 4b8d03: push 0x9a45c0
        R.push((R.ebx >>> 0)); // 4b8d08: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8d09: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8d0e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8d11: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8d13: pop edi
        R.esi = (R.pop()) | 0; // 4b8d14: pop esi
        R.ebx = (R.pop()) | 0; // 4b8d15: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8d16: add esp, 0x200
        return R.ret(0); // 4b8d1c: ret 
      case 0x4b8d1d:
        R.push(0x9a45b4); // 4b8d1d: push 0x9a45b4
        R.push((R.ebx >>> 0)); // 4b8d22: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8d23: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8d28: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8d2b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8d2d: pop edi
        R.esi = (R.pop()) | 0; // 4b8d2e: pop esi
        R.ebx = (R.pop()) | 0; // 4b8d2f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8d30: add esp, 0x200
        return R.ret(0); // 4b8d36: ret 
      case 0x4b8d37:
        R.push(0x9a45ac); // 4b8d37: push 0x9a45ac
        R.push((R.ebx >>> 0)); // 4b8d3c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8d3d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8d42: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8d45: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8d47: pop edi
        R.esi = (R.pop()) | 0; // 4b8d48: pop esi
        R.ebx = (R.pop()) | 0; // 4b8d49: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8d4a: add esp, 0x200
        return R.ret(0); // 4b8d50: ret 
      case 0x4b8d51:
        R.push(0x9a45a4); // 4b8d51: push 0x9a45a4
        R.push((R.ebx >>> 0)); // 4b8d56: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8d57: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8d5c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8d5f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8d61: pop edi
        R.esi = (R.pop()) | 0; // 4b8d62: pop esi
        R.ebx = (R.pop()) | 0; // 4b8d63: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8d64: add esp, 0x200
        return R.ret(0); // 4b8d6a: ret 
      case 0x4b8d6b:
        R.push(0x9a459c); // 4b8d6b: push 0x9a459c
        R.push((R.ebx >>> 0)); // 4b8d70: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8d71: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8d76: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8d79: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8d7b: pop edi
        R.esi = (R.pop()) | 0; // 4b8d7c: pop esi
        R.ebx = (R.pop()) | 0; // 4b8d7d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8d7e: add esp, 0x200
        return R.ret(0); // 4b8d84: ret 
      case 0x4b8d85:
        R.push(0x9a4594); // 4b8d85: push 0x9a4594
        R.push((R.ebx >>> 0)); // 4b8d8a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8d8b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8d90: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8d93: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8d95: pop edi
        R.esi = (R.pop()) | 0; // 4b8d96: pop esi
        R.ebx = (R.pop()) | 0; // 4b8d97: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8d98: add esp, 0x200
        return R.ret(0); // 4b8d9e: ret 
      case 0x4b8d9f:
        R.push(0x9a458c); // 4b8d9f: push 0x9a458c
        R.push((R.ebx >>> 0)); // 4b8da4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8da5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8daa: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8dad: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8daf: pop edi
        R.esi = (R.pop()) | 0; // 4b8db0: pop esi
        R.ebx = (R.pop()) | 0; // 4b8db1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8db2: add esp, 0x200
        return R.ret(0); // 4b8db8: ret 
      case 0x4b8db9:
        R.push(0x9a4580); // 4b8db9: push 0x9a4580
        R.push((R.ebx >>> 0)); // 4b8dbe: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8dbf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8dc4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8dc7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8dc9: pop edi
        R.esi = (R.pop()) | 0; // 4b8dca: pop esi
        R.ebx = (R.pop()) | 0; // 4b8dcb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8dcc: add esp, 0x200
        return R.ret(0); // 4b8dd2: ret 
      case 0x4b8dd3:
        R.push(0x9a4574); // 4b8dd3: push 0x9a4574
        R.push((R.ebx >>> 0)); // 4b8dd8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8dd9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8dde: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8de1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8de3: pop edi
        R.esi = (R.pop()) | 0; // 4b8de4: pop esi
        R.ebx = (R.pop()) | 0; // 4b8de5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8de6: add esp, 0x200
        return R.ret(0); // 4b8dec: ret 
      case 0x4b8ded:
        R.push(0x9a4568); // 4b8ded: push 0x9a4568
        R.push((R.ebx >>> 0)); // 4b8df2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8df3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8df8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8dfb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8dfd: pop edi
        R.esi = (R.pop()) | 0; // 4b8dfe: pop esi
        R.ebx = (R.pop()) | 0; // 4b8dff: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8e00: add esp, 0x200
        return R.ret(0); // 4b8e06: ret 
      case 0x4b8e07:
        R.push(0x9a455c); // 4b8e07: push 0x9a455c
        R.push((R.ebx >>> 0)); // 4b8e0c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8e0d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8e12: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8e15: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8e17: pop edi
        R.esi = (R.pop()) | 0; // 4b8e18: pop esi
        R.ebx = (R.pop()) | 0; // 4b8e19: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8e1a: add esp, 0x200
        return R.ret(0); // 4b8e20: ret 
      case 0x4b8e21:
        R.push(0x9a4550); // 4b8e21: push 0x9a4550
        R.push((R.ebx >>> 0)); // 4b8e26: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8e27: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8e2c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8e2f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8e31: pop edi
        R.esi = (R.pop()) | 0; // 4b8e32: pop esi
        R.ebx = (R.pop()) | 0; // 4b8e33: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8e34: add esp, 0x200
        return R.ret(0); // 4b8e3a: ret 
      case 0x4b8e3b:
        R.push(0x9a4544); // 4b8e3b: push 0x9a4544
        R.push((R.ebx >>> 0)); // 4b8e40: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8e41: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8e46: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8e49: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8e4b: pop edi
        R.esi = (R.pop()) | 0; // 4b8e4c: pop esi
        R.ebx = (R.pop()) | 0; // 4b8e4d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8e4e: add esp, 0x200
        return R.ret(0); // 4b8e54: ret 
      case 0x4b8e55:
        R.push(0x9a4538); // 4b8e55: push 0x9a4538
        R.push((R.ebx >>> 0)); // 4b8e5a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8e5b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8e60: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8e63: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8e65: pop edi
        R.esi = (R.pop()) | 0; // 4b8e66: pop esi
        R.ebx = (R.pop()) | 0; // 4b8e67: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8e68: add esp, 0x200
        return R.ret(0); // 4b8e6e: ret 
      case 0x4b8e6f:
        R.push(0x9a452c); // 4b8e6f: push 0x9a452c
        R.push((R.ebx >>> 0)); // 4b8e74: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8e75: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8e7a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8e7d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8e7f: pop edi
        R.esi = (R.pop()) | 0; // 4b8e80: pop esi
        R.ebx = (R.pop()) | 0; // 4b8e81: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8e82: add esp, 0x200
        return R.ret(0); // 4b8e88: ret 
      case 0x4b8e89:
        R.push(0x9a4520); // 4b8e89: push 0x9a4520
        R.push((R.ebx >>> 0)); // 4b8e8e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8e8f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8e94: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8e97: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8e99: pop edi
        R.esi = (R.pop()) | 0; // 4b8e9a: pop esi
        R.ebx = (R.pop()) | 0; // 4b8e9b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8e9c: add esp, 0x200
        return R.ret(0); // 4b8ea2: ret 
      case 0x4b8ea3:
        R.push(0x9a4514); // 4b8ea3: push 0x9a4514
        R.push((R.ebx >>> 0)); // 4b8ea8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8ea9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8eae: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8eb1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8eb3: pop edi
        R.esi = (R.pop()) | 0; // 4b8eb4: pop esi
        R.ebx = (R.pop()) | 0; // 4b8eb5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8eb6: add esp, 0x200
        return R.ret(0); // 4b8ebc: ret 
      case 0x4b8ebd:
        R.push(0x9a4508); // 4b8ebd: push 0x9a4508
        R.push((R.ebx >>> 0)); // 4b8ec2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8ec3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8ec8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8ecb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8ecd: pop edi
        R.esi = (R.pop()) | 0; // 4b8ece: pop esi
        R.ebx = (R.pop()) | 0; // 4b8ecf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8ed0: add esp, 0x200
        return R.ret(0); // 4b8ed6: ret 
      case 0x4b8ed7:
        R.push(0x9a44fc); // 4b8ed7: push 0x9a44fc
        R.push((R.ebx >>> 0)); // 4b8edc: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8edd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8ee2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8ee5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8ee7: pop edi
        R.esi = (R.pop()) | 0; // 4b8ee8: pop esi
        R.ebx = (R.pop()) | 0; // 4b8ee9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8eea: add esp, 0x200
        return R.ret(0); // 4b8ef0: ret 
      case 0x4b8ef1:
        R.push(0x9a44f0); // 4b8ef1: push 0x9a44f0
        R.push((R.ebx >>> 0)); // 4b8ef6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8ef7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8efc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8eff: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8f01: pop edi
        R.esi = (R.pop()) | 0; // 4b8f02: pop esi
        R.ebx = (R.pop()) | 0; // 4b8f03: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8f04: add esp, 0x200
        return R.ret(0); // 4b8f0a: ret 
      case 0x4b8f0b:
        R.push(0x9a44e4); // 4b8f0b: push 0x9a44e4
        R.push((R.ebx >>> 0)); // 4b8f10: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8f11: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8f16: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8f19: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8f1b: pop edi
        R.esi = (R.pop()) | 0; // 4b8f1c: pop esi
        R.ebx = (R.pop()) | 0; // 4b8f1d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8f1e: add esp, 0x200
        return R.ret(0); // 4b8f24: ret 
      case 0x4b8f25:
        R.push(0x9a44d8); // 4b8f25: push 0x9a44d8
        R.push((R.ebx >>> 0)); // 4b8f2a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8f2b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8f30: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8f33: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8f35: pop edi
        R.esi = (R.pop()) | 0; // 4b8f36: pop esi
        R.ebx = (R.pop()) | 0; // 4b8f37: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8f38: add esp, 0x200
        return R.ret(0); // 4b8f3e: ret 
      case 0x4b8f3f:
        R.push(0x9a44cc); // 4b8f3f: push 0x9a44cc
        R.push((R.ebx >>> 0)); // 4b8f44: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8f45: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8f4a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8f4d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8f4f: pop edi
        R.esi = (R.pop()) | 0; // 4b8f50: pop esi
        R.ebx = (R.pop()) | 0; // 4b8f51: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8f52: add esp, 0x200
        return R.ret(0); // 4b8f58: ret 
      case 0x4b8f59:
        R.push(0x9a44c4); // 4b8f59: push 0x9a44c4
        R.push((R.ebx >>> 0)); // 4b8f5e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8f5f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8f64: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8f67: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8f69: pop edi
        R.esi = (R.pop()) | 0; // 4b8f6a: pop esi
        R.ebx = (R.pop()) | 0; // 4b8f6b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8f6c: add esp, 0x200
        return R.ret(0); // 4b8f72: ret 
      case 0x4b8f73:
        R.push(0x9a44bc); // 4b8f73: push 0x9a44bc
        R.push((R.ebx >>> 0)); // 4b8f78: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8f79: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8f7e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8f81: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8f83: pop edi
        R.esi = (R.pop()) | 0; // 4b8f84: pop esi
        R.ebx = (R.pop()) | 0; // 4b8f85: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8f86: add esp, 0x200
        return R.ret(0); // 4b8f8c: ret 
      case 0x4b8f8d:
        R.push(0x9a44b0); // 4b8f8d: push 0x9a44b0
        R.push((R.ebx >>> 0)); // 4b8f92: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8f93: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8f98: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8f9b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8f9d: pop edi
        R.esi = (R.pop()) | 0; // 4b8f9e: pop esi
        R.ebx = (R.pop()) | 0; // 4b8f9f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8fa0: add esp, 0x200
        return R.ret(0); // 4b8fa6: ret 
      case 0x4b8fa7:
        R.push(0x9a44a4); // 4b8fa7: push 0x9a44a4
        R.push((R.ebx >>> 0)); // 4b8fac: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8fad: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8fb2: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8fb5: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8fb7: pop edi
        R.esi = (R.pop()) | 0; // 4b8fb8: pop esi
        R.ebx = (R.pop()) | 0; // 4b8fb9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8fba: add esp, 0x200
        return R.ret(0); // 4b8fc0: ret 
      case 0x4b8fc1:
        R.push(0x9a4498); // 4b8fc1: push 0x9a4498
        R.push((R.ebx >>> 0)); // 4b8fc6: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8fc7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8fcc: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8fcf: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8fd1: pop edi
        R.esi = (R.pop()) | 0; // 4b8fd2: pop esi
        R.ebx = (R.pop()) | 0; // 4b8fd3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8fd4: add esp, 0x200
        return R.ret(0); // 4b8fda: ret 
      case 0x4b8fdb:
        R.push(0x9a448c); // 4b8fdb: push 0x9a448c
        R.push((R.ebx >>> 0)); // 4b8fe0: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8fe1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b8fe6: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b8fe9: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b8feb: pop edi
        R.esi = (R.pop()) | 0; // 4b8fec: pop esi
        R.ebx = (R.pop()) | 0; // 4b8fed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b8fee: add esp, 0x200
        return R.ret(0); // 4b8ff4: ret 
      case 0x4b8ff5:
        R.push(0x9a4480); // 4b8ff5: push 0x9a4480
        R.push((R.ebx >>> 0)); // 4b8ffa: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b8ffb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9000: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9003: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9005: pop edi
        R.esi = (R.pop()) | 0; // 4b9006: pop esi
        R.ebx = (R.pop()) | 0; // 4b9007: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9008: add esp, 0x200
        return R.ret(0); // 4b900e: ret 
      case 0x4b900f:
        R.push(0x9a4474); // 4b900f: push 0x9a4474
        R.push((R.ebx >>> 0)); // 4b9014: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b9015: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b901a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b901d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b901f: pop edi
        R.esi = (R.pop()) | 0; // 4b9020: pop esi
        R.ebx = (R.pop()) | 0; // 4b9021: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9022: add esp, 0x200
        return R.ret(0); // 4b9028: ret 
      case 0x4b9029:
        R.push(0x9a4460); // 4b9029: push 0x9a4460
        R.push((R.ebx >>> 0)); // 4b902e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b902f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9034: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9037: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9039: pop edi
        R.esi = (R.pop()) | 0; // 4b903a: pop esi
        R.ebx = (R.pop()) | 0; // 4b903b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b903c: add esp, 0x200
        return R.ret(0); // 4b9042: ret 
      case 0x4b9043:
        R.push(0xad9c64); // 4b9043: push 0xad9c64
        R.push(0x9a4434); // 4b9048: push 0x9a4434
        R.push((R.ebx >>> 0)); // 4b904d: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b904e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b9053: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9056: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9058: pop edi
        R.esi = (R.pop()) | 0; // 4b9059: pop esi
        R.ebx = (R.pop()) | 0; // 4b905a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b905b: add esp, 0x200
        return R.ret(0); // 4b9061: ret 
      case 0x4b9062:
        R.push(0xad9c64); // 4b9062: push 0xad9c64
        R.push(0x9a4414); // 4b9067: push 0x9a4414
        R.push((R.ebx >>> 0)); // 4b906c: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b906d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b9072: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9075: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9077: pop edi
        R.esi = (R.pop()) | 0; // 4b9078: pop esi
        R.ebx = (R.pop()) | 0; // 4b9079: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b907a: add esp, 0x200
        return R.ret(0); // 4b9080: ret 
      case 0x4b9081:
        R.push(0xad9c64); // 4b9081: push 0xad9c64
        R.push(0x9a43f0); // 4b9086: push 0x9a43f0
        R.push((R.ebx >>> 0)); // 4b908b: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b908c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b9091: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9094: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9096: pop edi
        R.esi = (R.pop()) | 0; // 4b9097: pop esi
        R.ebx = (R.pop()) | 0; // 4b9098: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9099: add esp, 0x200
        return R.ret(0); // 4b909f: ret 
      case 0x4b90a0:
        R.push(0xad9c64); // 4b90a0: push 0xad9c64
        R.push(0x9a43d8); // 4b90a5: push 0x9a43d8
        R.push((R.ebx >>> 0)); // 4b90aa: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b90ab: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b90b0: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b90b3: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b90b5: pop edi
        R.esi = (R.pop()) | 0; // 4b90b6: pop esi
        R.ebx = (R.pop()) | 0; // 4b90b7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b90b8: add esp, 0x200
        return R.ret(0); // 4b90be: ret 
      case 0x4b90bf:
        R.push(0xad9c64); // 4b90bf: push 0xad9c64
        R.push(0x9a43a4); // 4b90c4: push 0x9a43a4
        R.push((R.ebx >>> 0)); // 4b90c9: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b90ca: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b90cf: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b90d2: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b90d4: pop edi
        R.esi = (R.pop()) | 0; // 4b90d5: pop esi
        R.ebx = (R.pop()) | 0; // 4b90d6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b90d7: add esp, 0x200
        return R.ret(0); // 4b90dd: ret 
      case 0x4b90de:
        R.push(0x9a4394); // 4b90de: push 0x9a4394
        R.push((R.ebx >>> 0)); // 4b90e3: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b90e4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b90e9: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b90ec: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b90ee: pop edi
        R.esi = (R.pop()) | 0; // 4b90ef: pop esi
        R.ebx = (R.pop()) | 0; // 4b90f0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b90f1: add esp, 0x200
        return R.ret(0); // 4b90f7: ret 
      case 0x4b90f8:
        R.push(0xad9c64); // 4b90f8: push 0xad9c64
        R.push(0x9a4360); // 4b90fd: push 0x9a4360
        R.push((R.ebx >>> 0)); // 4b9102: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b9103: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b9108: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b910b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b910d: pop edi
        R.esi = (R.pop()) | 0; // 4b910e: pop esi
        R.ebx = (R.pop()) | 0; // 4b910f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9110: add esp, 0x200
        return R.ret(0); // 4b9116: ret 
      case 0x4b9117:
        R.push(0xad9c64); // 4b9117: push 0xad9c64
        R.push(0x9a432c); // 4b911c: push 0x9a432c
        R.push((R.ebx >>> 0)); // 4b9121: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b9122: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b9127: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b912a: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b912c: pop edi
        R.esi = (R.pop()) | 0; // 4b912d: pop esi
        R.ebx = (R.pop()) | 0; // 4b912e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b912f: add esp, 0x200
        return R.ret(0); // 4b9135: ret 
      case 0x4b9136:
        R.push(0xad9c64); // 4b9136: push 0xad9c64
        R.push(0x9a42f8); // 4b913b: push 0x9a42f8
        R.push((R.ebx >>> 0)); // 4b9140: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b9141: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b9146: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9149: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b914b: pop edi
        R.esi = (R.pop()) | 0; // 4b914c: pop esi
        R.ebx = (R.pop()) | 0; // 4b914d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b914e: add esp, 0x200
        return R.ret(0); // 4b9154: ret 
      case 0x4b9155:
        R.push(0xad9c64); // 4b9155: push 0xad9c64
        R.push(0x9a42c4); // 4b915a: push 0x9a42c4
        R.push((R.ebx >>> 0)); // 4b915f: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b9160: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b9165: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9168: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b916a: pop edi
        R.esi = (R.pop()) | 0; // 4b916b: pop esi
        R.ebx = (R.pop()) | 0; // 4b916c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b916d: add esp, 0x200
        return R.ret(0); // 4b9173: ret 
      case 0x4b9174:
        R.push(0x9a42b4); // 4b9174: push 0x9a42b4
        R.push((R.ebx >>> 0)); // 4b9179: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b917a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b917f: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9182: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9184: pop edi
        R.esi = (R.pop()) | 0; // 4b9185: pop esi
        R.ebx = (R.pop()) | 0; // 4b9186: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9187: add esp, 0x200
        return R.ret(0); // 4b918d: ret 
      case 0x4b918e:
        R.push(0x9a42a4); // 4b918e: push 0x9a42a4
        R.push((R.ebx >>> 0)); // 4b9193: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b9194: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9199: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b919c: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b919e: pop edi
        R.esi = (R.pop()) | 0; // 4b919f: pop esi
        R.ebx = (R.pop()) | 0; // 4b91a0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b91a1: add esp, 0x200
        return R.ret(0); // 4b91a7: ret 
      case 0x4b91a8:
        R.push(0x9a4294); // 4b91a8: push 0x9a4294
        R.push((R.ebx >>> 0)); // 4b91ad: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b91ae: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b91b3: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b91b6: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b91b8: pop edi
        R.esi = (R.pop()) | 0; // 4b91b9: pop esi
        R.ebx = (R.pop()) | 0; // 4b91ba: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b91bb: add esp, 0x200
        return R.ret(0); // 4b91c1: ret 
      case 0x4b91c2:
        R.push(0x9a4284); // 4b91c2: push 0x9a4284
        R.push((R.ebx >>> 0)); // 4b91c7: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b91c8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b91cd: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b91d0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b91d2: pop edi
        R.esi = (R.pop()) | 0; // 4b91d3: pop esi
        R.ebx = (R.pop()) | 0; // 4b91d4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b91d5: add esp, 0x200
        return R.ret(0); // 4b91db: ret 
      case 0x4b91dc:
        R.push(0x9a4274); // 4b91dc: push 0x9a4274
        R.push((R.ebx >>> 0)); // 4b91e1: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b91e2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b91e7: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b91ea: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b91ec: pop edi
        R.esi = (R.pop()) | 0; // 4b91ed: pop esi
        R.ebx = (R.pop()) | 0; // 4b91ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b91ef: add esp, 0x200
        return R.ret(0); // 4b91f5: ret 
      case 0x4b91f6:
        R.push(0x9a4264); // 4b91f6: push 0x9a4264
        R.push((R.ebx >>> 0)); // 4b91fb: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b91fc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9201: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9204: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9206: pop edi
        R.esi = (R.pop()) | 0; // 4b9207: pop esi
        R.ebx = (R.pop()) | 0; // 4b9208: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9209: add esp, 0x200
        return R.ret(0); // 4b920f: ret 
      case 0x4b9210:
        R.push(0xad9c64); // 4b9210: push 0xad9c64
        R.push(0x9a4234); // 4b9215: push 0x9a4234
        R.push((R.ebx >>> 0)); // 4b921a: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b921b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b9220: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9223: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9225: pop edi
        R.esi = (R.pop()) | 0; // 4b9226: pop esi
        R.ebx = (R.pop()) | 0; // 4b9227: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9228: add esp, 0x200
        return R.ret(0); // 4b922e: ret 
      case 0x4b922f:
        R.push(0xad9c64); // 4b922f: push 0xad9c64
        R.push(0x9a421c); // 4b9234: push 0x9a421c
        R.push((R.ebx >>> 0)); // 4b9239: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b923a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b923f: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9242: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9244: pop edi
        R.esi = (R.pop()) | 0; // 4b9245: pop esi
        R.ebx = (R.pop()) | 0; // 4b9246: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9247: add esp, 0x200
        return R.ret(0); // 4b924d: ret 
      case 0x4b924e:
        R.push(0xad9c64); // 4b924e: push 0xad9c64
        R.push(0x9a41f8); // 4b9253: push 0x9a41f8
        R.push((R.ebx >>> 0)); // 4b9258: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b9259: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b925e: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9261: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9263: pop edi
        R.esi = (R.pop()) | 0; // 4b9264: pop esi
        R.ebx = (R.pop()) | 0; // 4b9265: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9266: add esp, 0x200
        return R.ret(0); // 4b926c: ret 
      case 0x4b926d:
        R.push(0xad9c64); // 4b926d: push 0xad9c64
        R.push(0x9a41d4); // 4b9272: push 0x9a41d4
        R.push((R.ebx >>> 0)); // 4b9277: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b9278: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b927d: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9280: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9282: pop edi
        R.esi = (R.pop()) | 0; // 4b9283: pop esi
        R.ebx = (R.pop()) | 0; // 4b9284: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9285: add esp, 0x200
        return R.ret(0); // 4b928b: ret 
      case 0x4b928c:
        R.push(0xad9c64); // 4b928c: push 0xad9c64
        R.push(0x9a41b0); // 4b9291: push 0x9a41b0
        R.push((R.ebx >>> 0)); // 4b9296: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b9297: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b929c: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b929f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b92a1: pop edi
        R.esi = (R.pop()) | 0; // 4b92a2: pop esi
        R.ebx = (R.pop()) | 0; // 4b92a3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b92a4: add esp, 0x200
        return R.ret(0); // 4b92aa: ret 
      case 0x4b92ab:
        R.push(0xad9c64); // 4b92ab: push 0xad9c64
        R.push(0x9a418c); // 4b92b0: push 0x9a418c
        R.push((R.ebx >>> 0)); // 4b92b5: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b92b6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b92bb: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b92be: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b92c0: pop edi
        R.esi = (R.pop()) | 0; // 4b92c1: pop esi
        R.ebx = (R.pop()) | 0; // 4b92c2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b92c3: add esp, 0x200
        return R.ret(0); // 4b92c9: ret 
      case 0x4b92ca:
        R.push(0xad9c64); // 4b92ca: push 0xad9c64
        R.push(0x9a4168); // 4b92cf: push 0x9a4168
        R.push((R.ebx >>> 0)); // 4b92d4: push ebx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 4b92d5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b92da: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b92dd: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b92df: pop edi
        R.esi = (R.pop()) | 0; // 4b92e0: pop esi
        R.ebx = (R.pop()) | 0; // 4b92e1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b92e2: add esp, 0x200
        return R.ret(0); // 4b92e8: ret 
      case 0x4b92e9:
        R.push(0x9a4158); // 4b92e9: push 0x9a4158
        R.push((R.ebx >>> 0)); // 4b92ee: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b92ef: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b92f4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b92f7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b92f9: pop edi
        R.esi = (R.pop()) | 0; // 4b92fa: pop esi
        R.ebx = (R.pop()) | 0; // 4b92fb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b92fc: add esp, 0x200
        return R.ret(0); // 4b9302: ret 
      case 0x4b9303:
        R.push(0x9a4140); // 4b9303: push 0x9a4140
        R.push((R.ebx >>> 0)); // 4b9308: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b9309: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b930e: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9311: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9313: pop edi
        R.esi = (R.pop()) | 0; // 4b9314: pop esi
        R.ebx = (R.pop()) | 0; // 4b9315: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9316: add esp, 0x200
        return R.ret(0); // 4b931c: ret 
      case 0x4b931d:
        R.push(0x9a4128); // 4b931d: push 0x9a4128
        R.push((R.ebx >>> 0)); // 4b9322: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b9323: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9328: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b932b: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b932d: pop edi
        R.esi = (R.pop()) | 0; // 4b932e: pop esi
        R.ebx = (R.pop()) | 0; // 4b932f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9330: add esp, 0x200
        return R.ret(0); // 4b9336: ret 
      case 0x4b9337:
        R.push(0x9a411c); // 4b9337: push 0x9a411c
        R.push((R.ebx >>> 0)); // 4b933c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b933d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9342: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9345: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9347: pop edi
        R.esi = (R.pop()) | 0; // 4b9348: pop esi
        R.ebx = (R.pop()) | 0; // 4b9349: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b934a: add esp, 0x200
        return R.ret(0); // 4b9350: ret 
      case 0x4b9351:
        R.push(0x9a4110); // 4b9351: push 0x9a4110
        R.push((R.ebx >>> 0)); // 4b9356: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b9357: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b935c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b935f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9361: pop edi
        R.esi = (R.pop()) | 0; // 4b9362: pop esi
        R.ebx = (R.pop()) | 0; // 4b9363: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9364: add esp, 0x200
        return R.ret(0); // 4b936a: ret 
      case 0x4b936b:
        R.push(0x9a4104); // 4b936b: push 0x9a4104
        R.push((R.ebx >>> 0)); // 4b9370: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b9371: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9376: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9379: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b937b: pop edi
        R.esi = (R.pop()) | 0; // 4b937c: pop esi
        R.ebx = (R.pop()) | 0; // 4b937d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b937e: add esp, 0x200
        return R.ret(0); // 4b9384: ret 
      case 0x4b9385:
        R.push(0x9a40f8); // 4b9385: push 0x9a40f8
        R.push((R.ebx >>> 0)); // 4b938a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b938b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9390: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9393: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9395: pop edi
        R.esi = (R.pop()) | 0; // 4b9396: pop esi
        R.ebx = (R.pop()) | 0; // 4b9397: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9398: add esp, 0x200
        return R.ret(0); // 4b939e: ret 
      case 0x4b939f:
        R.push(0x9a40ec); // 4b939f: push 0x9a40ec
        R.push((R.ebx >>> 0)); // 4b93a4: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b93a5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b93aa: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b93ad: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b93af: pop edi
        R.esi = (R.pop()) | 0; // 4b93b0: pop esi
        R.ebx = (R.pop()) | 0; // 4b93b1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b93b2: add esp, 0x200
        return R.ret(0); // 4b93b8: ret 
      case 0x4b93b9:
        R.push(0x9a40e0); // 4b93b9: push 0x9a40e0
        R.push((R.ebx >>> 0)); // 4b93be: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b93bf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b93c4: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b93c7: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b93c9: pop edi
        R.esi = (R.pop()) | 0; // 4b93ca: pop esi
        R.ebx = (R.pop()) | 0; // 4b93cb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b93cc: add esp, 0x200
        return R.ret(0); // 4b93d2: ret 
      case 0x4b93d3:
        R.push(0x9a40d4); // 4b93d3: push 0x9a40d4
        R.push((R.ebx >>> 0)); // 4b93d8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b93d9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b93de: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b93e1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b93e3: pop edi
        R.esi = (R.pop()) | 0; // 4b93e4: pop esi
        R.ebx = (R.pop()) | 0; // 4b93e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b93e6: add esp, 0x200
        return R.ret(0); // 4b93ec: ret 
      case 0x4b93ed:
        R.push(0x9a40c8); // 4b93ed: push 0x9a40c8
        R.push((R.ebx >>> 0)); // 4b93f2: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b93f3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b93f8: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b93fb: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b93fd: pop edi
        R.esi = (R.pop()) | 0; // 4b93fe: pop esi
        R.ebx = (R.pop()) | 0; // 4b93ff: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9400: add esp, 0x200
        return R.ret(0); // 4b9406: ret 
      case 0x4b9407:
        R.push(0x9a40bc); // 4b9407: push 0x9a40bc
        R.push((R.ebx >>> 0)); // 4b940c: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b940d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9412: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9415: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9417: pop edi
        R.esi = (R.pop()) | 0; // 4b9418: pop esi
        R.ebx = (R.pop()) | 0; // 4b9419: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b941a: add esp, 0x200
        return R.ret(0); // 4b9420: ret 
      case 0x4b9421:
        R.push(0x9a40ac); // 4b9421: push 0x9a40ac
        R.push((R.ebx >>> 0)); // 4b9426: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b9427: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b942c: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b942f: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9431: pop edi
        R.esi = (R.pop()) | 0; // 4b9432: pop esi
        R.ebx = (R.pop()) | 0; // 4b9433: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9434: add esp, 0x200
        return R.ret(0); // 4b943a: ret 
      case 0x4b943b:
        R.push(0x9a409c); // 4b943b: push 0x9a409c
        R.push((R.ebx >>> 0)); // 4b9440: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b9441: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9446: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9449: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b944b: pop edi
        R.esi = (R.pop()) | 0; // 4b944c: pop esi
        R.ebx = (R.pop()) | 0; // 4b944d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b944e: add esp, 0x200
        return R.ret(0); // 4b9454: ret 
      case 0x4b9455:
        R.push(0x9a4094); // 4b9455: push 0x9a4094
        R.push((R.ebx >>> 0)); // 4b945a: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b945b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9460: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9463: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9465: pop edi
        R.esi = (R.pop()) | 0; // 4b9466: pop esi
        R.ebx = (R.pop()) | 0; // 4b9467: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9468: add esp, 0x200
        return R.ret(0); // 4b946e: ret 
      case 0x4b946f:
        R.push(0x9a408c); // 4b946f: push 0x9a408c
        R.push((R.ebx >>> 0)); // 4b9474: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b9475: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b947a: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b947d: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b947f: pop edi
        R.esi = (R.pop()) | 0; // 4b9480: pop esi
        R.ebx = (R.pop()) | 0; // 4b9481: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9482: add esp, 0x200
        return R.ret(0); // 4b9488: ret 
      case 0x4b9489:
        R.push(0x9a407c); // 4b9489: push 0x9a407c
        R.push((R.ebx >>> 0)); // 4b948e: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b948f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b9494: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9497: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b9499: pop edi
        R.esi = (R.pop()) | 0; // 4b949a: pop esi
        R.ebx = (R.pop()) | 0; // 4b949b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b949c: add esp, 0x200
        return R.ret(0); // 4b94a2: ret 
      case 0x4b94a3:
        R.push(0x9a406c); // 4b94a3: push 0x9a406c
        R.push((R.ebx >>> 0)); // 4b94a8: push ebx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4b94a9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4b94ae: add esp, 8
        R.eax = ((R.ebx >>> 0)) | 0; // 4b94b1: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b94b3: pop edi
        R.esi = (R.pop()) | 0; // 4b94b4: pop esi
        R.ebx = (R.pop()) | 0; // 4b94b5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b94b6: add esp, 0x200
        return R.ret(0); // 4b94bc: ret 
      case 0x4b94bd:
        R.push((R.ecx >>> 0)); // 4b94bd: push ecx
        R.push(0x9a51b0); // 4b94be: push 0x9a51b0
        R.push(0xde1f64); // 4b94c3: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 4b94c8: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4b94cd: add esp, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 4b94d0: mov eax, ebx
        R.edi = (R.pop()) | 0; // 4b94d2: pop edi
        R.esi = (R.pop()) | 0; // 4b94d3: pop esi
        R.ebx = (R.pop()) | 0; // 4b94d4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b94d5: add esp, 0x200
        return R.ret(0); // 4b94db: ret 
      case 0x4b94dc:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 4b94dc: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4b94e3: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 4b94e7: push edx
        R.push((R.eax >>> 0)); // 4b94e8: push eax
        R.push(0x0); // 4b94e9: push 0
        R.push(0x0); // 4b94eb: push 0
        R.push(0x99ec20); // 4b94ed: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4b94f2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4b94f7: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4b94fa: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4b9501: lea edx, [esp + 0xc]
        R.push(0x15e2); // 4b9505: push 0x15e2
        R.push((R.ecx >>> 0)); // 4b950a: push ecx
        R.push((R.edx >>> 0)); // 4b950b: push edx
        pc = 0x4b950c; continue;
      case 0x4b950c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4b950c: call 0x90d130
        R.push((R.eax >>> 0)); // 4b9511: push eax
        R.push(0x9870e8); // 4b9512: push 0x9870e8
        R.push(0xae24d0); // 4b9517: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4b951c: call 0x944c9f
        R.push(0x0); // 4b9521: push 0
        R.push(0xae24d0); // 4b9523: push 0xae24d0
        R.push(0x9870e0); // 4b9528: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4b952d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4b9532: add esp, 0x24
        R.eax = ((R.ebx >>> 0)) | 0; // 4b9535: mov eax, ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4b9537: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 4b9541: pop edi
        R.esi = (R.pop()) | 0; // 4b9542: pop esi
        R.ebx = (R.pop()) | 0; // 4b9543: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4b9544: add esp, 0x200
        return R.ret(0); // 4b954a: ret 
      default: throw new Error(`f_4b4850: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
