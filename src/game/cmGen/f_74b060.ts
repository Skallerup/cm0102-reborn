// 0x74b060 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b900=1, 54a110=0t, 5fa7d0=3tc, 600a50=5, 735870=3tc, 73e870=4tc, 757a50=5tc, 757da0=5tc, 76d940=1c, 7751e0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7862d0=2tc, 7863f0=2tc, 786640=2tc, 786780=1tc, 7dab90=3c, 7e4750=3, 7e4de0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';
import { ROT } from './x86';

const RO_74bb38_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0x4, 0x3, 0x3, 0x4, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x0, 0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x0, 0x3, 0x3, 0x1, 0x3, 0x3, 0x3, 0x3, 0x3, 0xd2, 0xb3, 0x74, 0x0, 0xa1, 0xb3, 0x74, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x8d, 0x49, 0x0, 0xe5, 0xb6, 0x74, 0x0, 0xf5, 0xb6, 0x74, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x0, 0x90, 0x3, 0xbb, 0x74, 0x0, 0xda, 0xba, 0x74, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x90, 0x90, 0x6a, 0xff, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x68, 0xa6, 0xd8, 0x95, 0x0, 0x50, 0xb8, 0x58, 0x2f, 0x0, 0x0, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0xe8, 0x21, 0x9a, 0x1f, 0x0, 0x53, 0x55, 0x56, 0x57, 0x8d, 0x4c, 0x24, 0x50, 0xe8, 0x14, 0xe5, 0xdf, 0xff, 0x8b, 0xb4, 0x24, 0x78, 0x2f, 0x0, 0x0, 0x6a, 0x0, 0x8b, 0xce, 0xc7, 0x84, 0x24, 0x74, 0x2f, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0xe8, 0x19, 0x9c, 0x3, 0x0, 0x6a, 0x1, 0x8b, 0xce, 0xe8, 0x10, 0x9c, 0x3, 0x0, 0x6a, 0x2, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x2c, 0xe8, 0x3, 0x9c, 0x3, 0x0, 0x6a, 0x3, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x78, 0xe8, 0xf6, 0x9b];
const RO_74bb68_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x8d, 0x49, 0x0, 0xe5, 0xb6, 0x74, 0x0, 0xf5, 0xb6, 0x74, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x0, 0x90, 0x3, 0xbb, 0x74, 0x0, 0xda, 0xba, 0x74, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x90, 0x90, 0x6a, 0xff, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x68, 0xa6, 0xd8, 0x95, 0x0, 0x50, 0xb8, 0x58, 0x2f, 0x0, 0x0, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0xe8, 0x21, 0x9a, 0x1f, 0x0, 0x53, 0x55, 0x56, 0x57, 0x8d, 0x4c, 0x24, 0x50, 0xe8, 0x14, 0xe5, 0xdf, 0xff, 0x8b, 0xb4, 0x24, 0x78, 0x2f, 0x0, 0x0, 0x6a, 0x0, 0x8b, 0xce, 0xc7, 0x84, 0x24, 0x74, 0x2f, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0xe8, 0x19, 0x9c, 0x3, 0x0, 0x6a, 0x1, 0x8b, 0xce, 0xe8, 0x10, 0x9c, 0x3, 0x0, 0x6a, 0x2, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x2c, 0xe8, 0x3, 0x9c, 0x3, 0x0, 0x6a, 0x3, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x78, 0xe8, 0xf6, 0x9b, 0x3, 0x0, 0x6a, 0x4, 0x8b, 0xce, 0xe8, 0xed, 0x9b, 0x3, 0x0, 0x6a, 0x5, 0x8b, 0xce, 0x8b, 0xd8, 0xe8, 0xe2, 0x9b, 0x3, 0x0, 0x6a, 0x6, 0x8b, 0xce, 0x89, 0x84, 0x24, 0xb4, 0x0, 0x0, 0x0, 0xe8, 0xd2, 0x9b, 0x3, 0x0, 0x6a, 0x7, 0x8b, 0xce, 0x89, 0x84, 0x24, 0xb0, 0x0, 0x0];
const RO_74bb94_1u = [0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x0, 0x90, 0x3, 0xbb, 0x74, 0x0, 0xda, 0xba, 0x74, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x90, 0x90, 0x6a, 0xff, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x68, 0xa6, 0xd8, 0x95, 0x0, 0x50, 0xb8, 0x58, 0x2f, 0x0, 0x0, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0xe8, 0x21, 0x9a, 0x1f, 0x0, 0x53, 0x55, 0x56, 0x57, 0x8d, 0x4c, 0x24, 0x50, 0xe8, 0x14, 0xe5, 0xdf, 0xff, 0x8b, 0xb4, 0x24, 0x78, 0x2f, 0x0, 0x0, 0x6a, 0x0, 0x8b, 0xce, 0xc7, 0x84, 0x24, 0x74, 0x2f, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0xe8, 0x19, 0x9c, 0x3, 0x0, 0x6a, 0x1, 0x8b, 0xce, 0xe8, 0x10, 0x9c, 0x3, 0x0, 0x6a, 0x2, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x2c, 0xe8, 0x3, 0x9c, 0x3, 0x0, 0x6a, 0x3, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x78, 0xe8, 0xf6, 0x9b, 0x3, 0x0, 0x6a, 0x4, 0x8b, 0xce, 0xe8, 0xed, 0x9b, 0x3, 0x0, 0x6a, 0x5, 0x8b, 0xce, 0x8b, 0xd8, 0xe8, 0xe2, 0x9b, 0x3, 0x0, 0x6a, 0x6, 0x8b, 0xce, 0x89, 0x84, 0x24, 0xb4, 0x0, 0x0, 0x0, 0xe8, 0xd2, 0x9b, 0x3, 0x0, 0x6a, 0x7, 0x8b, 0xce, 0x89, 0x84, 0x24, 0xb0, 0x0, 0x0, 0x0, 0xe8, 0xc2, 0x9b, 0x3, 0x0, 0x6a, 0x9, 0x8b, 0xce, 0x8b, 0xe8, 0xe8, 0xb7, 0x9b, 0x3, 0x0, 0x6a, 0xa, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x7c, 0xe8, 0xaa, 0x9b, 0x3, 0x0, 0x6a, 0xb, 0x8b, 0xce, 0x89, 0x84, 0x24, 0x30, 0x1, 0x0, 0x0, 0xe8, 0x9a, 0x9b];
const RO_74bbac_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x90, 0x90, 0x6a, 0xff, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x68, 0xa6, 0xd8, 0x95, 0x0, 0x50, 0xb8, 0x58, 0x2f, 0x0, 0x0, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0xe8, 0x21, 0x9a, 0x1f, 0x0, 0x53, 0x55, 0x56, 0x57, 0x8d, 0x4c, 0x24, 0x50, 0xe8, 0x14, 0xe5, 0xdf, 0xff, 0x8b, 0xb4, 0x24, 0x78, 0x2f, 0x0, 0x0, 0x6a, 0x0, 0x8b, 0xce, 0xc7, 0x84, 0x24, 0x74, 0x2f, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0xe8, 0x19, 0x9c, 0x3, 0x0, 0x6a, 0x1, 0x8b, 0xce, 0xe8, 0x10, 0x9c, 0x3, 0x0, 0x6a, 0x2, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x2c, 0xe8, 0x3, 0x9c, 0x3, 0x0, 0x6a, 0x3, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x78, 0xe8, 0xf6, 0x9b, 0x3, 0x0, 0x6a, 0x4, 0x8b, 0xce, 0xe8, 0xed, 0x9b, 0x3, 0x0, 0x6a, 0x5, 0x8b, 0xce, 0x8b, 0xd8, 0xe8, 0xe2, 0x9b, 0x3, 0x0, 0x6a, 0x6, 0x8b, 0xce, 0x89, 0x84, 0x24, 0xb4, 0x0, 0x0, 0x0, 0xe8, 0xd2, 0x9b, 0x3, 0x0, 0x6a, 0x7, 0x8b, 0xce, 0x89, 0x84, 0x24, 0xb0, 0x0, 0x0, 0x0, 0xe8, 0xc2, 0x9b, 0x3, 0x0, 0x6a, 0x9, 0x8b, 0xce, 0x8b, 0xe8, 0xe8, 0xb7, 0x9b, 0x3, 0x0, 0x6a, 0xa, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x7c, 0xe8, 0xaa, 0x9b, 0x3, 0x0, 0x6a, 0xb, 0x8b, 0xce, 0x89, 0x84, 0x24, 0x30, 0x1, 0x0, 0x0, 0xe8, 0x9a, 0x9b, 0x3, 0x0, 0x6a, 0xc, 0x8b, 0xce, 0x89, 0x84, 0x24, 0x98, 0x0, 0x0, 0x0, 0xe8, 0x8a, 0x9b, 0x3, 0x0, 0x6a, 0xd, 0x8b, 0xce, 0x89, 0x84];

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x74b060, 0x74b0d6, 0x74b0d8, 0x74b0ee, 0x74b0fd, 0x74b102, 0x74b113, 0x74b11c, 0x74b121, 0x74b132, 0x74b13f, 0x74b14b, 0x74b159, 0x74b162, 0x74b176, 0x74b17b, 0x74b184, 0x74b1a9, 0x74b1ad, 0x74b1b4, 0x74b1c0, 0x74b1ee, 0x74b1fd, 0x74b20b, 0x74b216, 0x74b227, 0x74b235, 0x74b245, 0x74b249, 0x74b259, 0x74b25d, 0x74b275, 0x74b277, 0x74b27e, 0x74b2a7, 0x74b2b4, 0x74b2c2, 0x74b2c7, 0x74b2d1, 0x74b2db, 0x74b2e9, 0x74b2f3, 0x74b2f7, 0x74b301, 0x74b305, 0x74b30f, 0x74b313, 0x74b31d, 0x74b32a, 0x74b340, 0x74b348, 0x74b392, 0x74b3a1, 0x74b3b6, 0x74b3d2, 0x74b3da, 0x74b3fb, 0x74b401, 0x74b40c, 0x74b410, 0x74b42b, 0x74b431, 0x74b43c, 0x74b440, 0x74b454, 0x74b459, 0x74b45e, 0x74b46d, 0x74b46f, 0x74b474, 0x74b497, 0x74b4a6, 0x74b4a8, 0x74b514, 0x74b550, 0x74b579, 0x74b594, 0x74b5cc, 0x74b5d9, 0x74b6aa, 0x74b6b1, 0x74b6d6, 0x74b6e5, 0x74b6f5, 0x74b71c, 0x74b723, 0x74b729, 0x74b754, 0x74b769, 0x74b79d, 0x74b7a4, 0x74b7ab, 0x74b7ad, 0x74b7cf, 0x74b7d6, 0x74b7e6, 0x74b7ed, 0x74b7fa, 0x74b804, 0x74b806, 0x74b813, 0x74b81d, 0x74b825, 0x74b82f, 0x74b836, 0x74b840, 0x74b847, 0x74b87f, 0x74b88d, 0x74b8a3, 0x74b8b3, 0x74b8bc, 0x74b8c5, 0x74b8d0, 0x74b8db, 0x74b8e2, 0x74b8ea, 0x74b8f5, 0x74b901, 0x74b914, 0x74b916, 0x74b937, 0x74b942, 0x74b946, 0x74b94a, 0x74b94e, 0x74b952, 0x74b956, 0x74b95a, 0x74b976, 0x74b97d, 0x74b982, 0x74b98d, 0x74b99f, 0x74b9a3, 0x74b9b8, 0x74b9bd, 0x74b9c8, 0x74b9d7, 0x74b9f9, 0x74ba04, 0x74ba2c, 0x74ba34, 0x74ba3f, 0x74ba63, 0x74ba76, 0x74ba7a, 0x74ba80, 0x74ba93, 0x74baa3, 0x74bacb, 0x74bada, 0x74baef, 0x74bb03]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 9, 9, 9, 9, 10, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19]);
function f_74b060_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 74b060
        R.push(0xffffffff); // 74b060: push -1
        R.push(0x95d883); // 74b062: push 0x95d883
        R.eax = (0) | 0; // 74b067: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 74b06d: push eax
        /* fs */ // 74b06e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x128, 32)) | 0; // 74b075: sub esp, 0x128
        R.push((R.ebx >>> 0)); // 74b07b: push ebx
        R.push((R.ebp >>> 0)); // 74b07c: push ebp
        R.push((R.esi >>> 0)); // 74b07d: push esi
        R.push((R.edi >>> 0)); // 74b07e: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 74b07f: mov dword ptr [esp + 0x20], ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 74b083: xor edi, edi
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 74b085: lea ecx, [esp + 0x118]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 74b08c: mov dword ptr [esp + 0x34], edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0xffffffff); // 74b090: mov dword ptr [esp + 0x30], 0xffffffff
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 74b098: mov byte ptr [esp + 0x1b], 0
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x0); // 74b09d: mov byte ptr [esp + 0x1a], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 74b0a2: call 0x54a110
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 74b0a7: mov eax, dword ptr [0xdd6ec8]
        R.ecx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 74b0ac: mov ecx, dword ptr [0xdd6ecc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 74b0b2: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 74b0b9: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 74b0bd: mov dword ptr [esp + 0x2c], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 74b0c1: mov cx, word ptr [esp + 0x2a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 74b0c6: cmp cx, dx
        R.m.w32(((R.esp + 0x140) | 0) >>> 0, (R.edi >>> 0)); // 74b0c9: mov dword ptr [esp + 0x140], edi
        if (!R.cBE) { pc = 153; continue; } // 74b0d0: ja 0x74bb03
        pc = 1; continue;
      case 1: // 74b0d6
        if (R.cf) { pc = 3; continue; } // 74b0d6: jb 0x74b0ee
        pc = 2; continue;
      case 2: // 74b0d8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 74b0d8: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 74b0da: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 74b0e1: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 74b0e4: mov eax, edx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 74b0e6: cmp eax, edi
        if (!R.zf) { pc = 153; continue; } // 74b0e8: jne 0x74bb03
        pc = 3; continue;
      case 3: // 74b0ee
        R.esi = (R.m.u32(((R.esp + 0x148) | 0) >>> 0)) | 0; // 74b0ee: mov esi, dword ptr [esp + 0x148]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 74b0f5: cmp esi, edi
        if (R.zf) { pc = 153; continue; } // 74b0f7: je 0x74bb03
        pc = 4; continue;
      case 4: // 74b0fd
        R.sub(R.m.u32(((R.esi + 0x57) | 0) >>> 0), (R.edi >>> 0), 32); // 74b0fd: cmp dword ptr [esi + 0x57], edi
        if (!R.zf) { pc = 6; continue; } // 74b100: jne 0x74b113
        pc = 5; continue;
      case 5: // 74b102
        R.push((R.esi >>> 0)); // 74b102: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 74b103: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b108: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b10b: test eax, eax
        if (R.zf) { pc = 153; continue; } // 74b10d: je 0x74bb03
        pc = 6; continue;
      case 6: // 74b113
        R.sub(R.m.u32(((R.esi + 0x53) | 0) >>> 0), (R.edi >>> 0), 32); // 74b113: cmp dword ptr [esi + 0x53], edi
        if (R.zf) { pc = 153; continue; } // 74b116: je 0x74bb03
        pc = 7; continue;
      default: return pc;
    }
  }
}
function f_74b060_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 7: // 74b11c
        R.sub(R.m.u32(((R.esi + 0x69) | 0) >>> 0), (R.edi >>> 0), 32); // 74b11c: cmp dword ptr [esi + 0x69], edi
        if (!R.zf) { pc = 9; continue; } // 74b11f: jne 0x74b132
        pc = 8; continue;
      case 8: // 74b121
        R.push((R.esi >>> 0)); // 74b121: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 74b122: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b127: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b12a: test eax, eax
        if (R.zf) { pc = 153; continue; } // 74b12c: je 0x74bb03
        pc = 9; continue;
      case 9: // 74b132
        R.push((R.esi >>> 0)); // 74b132: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 74b133: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b138: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b13b: test eax, eax
        if (!R.zf) { pc = 11; continue; } // 74b13d: jne 0x74b14b
        pc = 10; continue;
      case 10: // 74b13f
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 74b13f: mov eax, dword ptr [esi + 0x69]
        R.sub(R.m.u32(((R.eax + 0x38) | 0) >>> 0), (R.edi >>> 0), 32); // 74b142: cmp dword ptr [eax + 0x38], edi
        if (R.zf) { pc = 153; continue; } // 74b145: je 0x74bb03
        pc = 11; continue;
      case 11: // 74b14b
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 74b14b: mov eax, dword ptr [esi + 0xcf]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 74b151: cmp eax, edi
        if (R.zf) { pc = 153; continue; } // 74b153: je 0x74bb03
        pc = 12; continue;
      case 12: // 74b159
        R.sub(R.m.u32(((R.eax + 0x69) | 0) >>> 0), (R.edi >>> 0), 32); // 74b159: cmp dword ptr [eax + 0x69], edi
        if (R.zf) { pc = 153; continue; } // 74b15c: je 0x74bb03
        pc = 13; continue;
      case 13: // 74b162
        R.push((R.esi >>> 0)); // 74b162: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 74b163: call 0x53b900
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x150) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b168: mov bl, byte ptr [esp + 0x150]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b16f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b172: test eax, eax
        if (R.zf) { pc = 16; continue; } // 74b174: je 0x74b184
        pc = 14; continue;
      case 14: // 74b176
        R.sub(((R.ebx >>> 0) & 0xff), 0x5a, 8); // 74b176: cmp bl, 0x5a
        if (R.zf) { pc = 16; continue; } // 74b179: je 0x74b184
        pc = 15; continue;
      case 15: // 74b17b
        R.sub(((R.ebx >>> 0) & 0xff), 0x44, 8); // 74b17b: cmp bl, 0x44
        if (!R.zf) { pc = 153; continue; } // 74b17e: jne 0x74bb03
        pc = 16; continue;
      default: return pc;
    }
  }
}
function f_74b060_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 16: // 74b184
        R.ebp = (R.m.u32(((R.esp + 0x150) | 0) >>> 0)) | 0; // 74b184: mov ebp, dword ptr [esp + 0x150]
        R.push((R.edi >>> 0)); // 74b18b: push edi
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 74b18c: movsx cx, bl
        R.push((R.ecx >>> 0)); // 74b190: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 74b191: mov ecx, dword ptr [esp + 0x28]
        R.push(0xbdf); // 74b195: push 0xbdf
        R.push((R.esi >>> 0)); // 74b19a: push esi
        R.push((R.ebp >>> 0)); // 74b19b: push ebp
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 74b19c: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b1a1: test eax, eax
        if (!R.zf) { pc = 153; continue; } // 74b1a3: jne 0x74bb03
        pc = 17; continue;
      case 17: // 74b1a9
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 74b1a9: cmp ebp, edi
        if (R.zf) { pc = 20; continue; } // 74b1ab: je 0x74b1c0
        pc = 18; continue;
      case 18: // 74b1ad
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 74b1ad: mov eax, dword ptr [ebp + 0x61]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 74b1b0: cmp eax, edi
        if (R.zf) { pc = 20; continue; } // 74b1b2: je 0x74b1c0
        pc = 19; continue;
      case 19: // 74b1b4
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0xdac, 16); // 74b1b4: cmp word ptr [eax + 0xb], 0xdac
        if (R.cL) { pc = 153; continue; } // 74b1ba: jl 0x74bb03
        pc = 20; continue;
      case 20: // 74b1c0
        R.push((R.edi >>> 0)); // 74b1c0: push edi
        R.push(0xbdf); // 74b1c1: push 0xbdf
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b1c6: lea ecx, [esp + 0x40]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 74b1ca: call 0x77bbe0
        R.push(0xffffffff); // 74b1cf: push -1
        R.push((R.edi >>> 0)); // 74b1d1: push edi
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b1d2: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x148) | 0) >>> 0, 0x1); // 74b1d6: mov byte ptr [esp + 0x148], 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b1de: call 0x785790
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74b1e3: movsx eax, bl
        R.eax = (R.add((R.eax >>> 0), 0xffffffc4, 32)) | 0; // 74b1e6: add eax, -0x3c
        R.sub((R.eax >>> 0), 0x27, 32); // 74b1e9: cmp eax, 0x27
        if (!R.cBE) { pc = 30; continue; } // 74b1ec: ja 0x74b25d
        pc = 21; continue;
      case 21: // 74b1ee
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 74b1ee: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_74bb38_1u, 0x74bb38, 1, ((R.eax + 0x74bb38) | 0))) & 0xff) << 0)) | 0; // 74b1f0: mov dl, byte ptr [eax + 0x74bb38]
        pc = [25, 22, 23, 28, 26, 30][R.edx >>> 0] ?? -2; continue; // 74b1f6: jmp dword ptr [edx*4 + 0x74bb20]
      case 22: // 74b1fd
        R.push(0x4); // 74b1fd: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b1ff: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b204: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 74b207: mov edi, eax
        pc = 33; continue; // 74b209: jmp 0x74b27e
      case 23: // 74b20b
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1482, 16); // 74b20b: cmp word ptr [esi + 0x80], 0x1482
        if (R.cLE) { pc = 25; continue; } // 74b214: jle 0x74b227
        pc = 24; continue;
      default: return pc;
    }
  }
}
function f_74b060_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 24: // 74b216
        R.push(0x2); // 74b216: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b218: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b21d: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b220: inc al
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74b222: movsx edi, al
        pc = 33; continue; // 74b225: jmp 0x74b27e
      case 25: // 74b227
        R.push(0x3); // 74b227: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b229: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b22e: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 74b231: mov edi, eax
        pc = 33; continue; // 74b233: jmp 0x74b27e
      case 26: // 74b235
        R.push(0x2); // 74b235: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b237: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 74b23c: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b23e: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 74b241: test edi, edi
        if (R.zf) { pc = 33; continue; } // 74b243: je 0x74b27e
        pc = 27; continue;
      case 27: // 74b245
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 74b245: xor ebp, ebp
        pc = 33; continue; // 74b247: jmp 0x74b27e
      case 28: // 74b249
        R.push(0x3); // 74b249: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b24b: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 74b250: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b252: add esp, 4
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 74b255: test edi, edi
        if (R.zf) { pc = 33; continue; } // 74b257: je 0x74b27e
        pc = 29; continue;
      case 29: // 74b259
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 74b259: xor ebp, ebp
        pc = 33; continue; // 74b25b: jmp 0x74b27e
      case 30: // 74b25d
        R.push(0x2); // 74b25d: push 2
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 74b25f: xor edi, edi
        R.m.w8(((R.esp + 0x150) | 0) >>> 0, 0x63); // 74b261: mov byte ptr [esp + 0x150], 0x63
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b269: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b26e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b271: test eax, eax
        if (R.zf) { pc = 32; continue; } // 74b273: je 0x74b277
        pc = 31; continue;
      case 31: // 74b275
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 74b275: xor ebp, ebp
        pc = 32; continue;
      case 32: // 74b277
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b277: mov bl, byte ptr [esp + 0x14c]
        pc = 33; continue;
      default: return pc;
    }
  }
}
function f_74b060_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 33: // 74b27e
        R.push((R.edi >>> 0)); // 74b27e: push edi
        R.push(0x1); // 74b27f: push 1
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b281: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b285: call 0x785790
        R.push(0x5dc); // 74b28a: push 0x5dc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b28f: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 74b294: movsx ecx, word ptr [esi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1194, 32)) | 0; // 74b29b: add eax, 0x1194
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b2a0: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 74b2a3: cmp ecx, eax
        if (!R.cLE) { pc = 39; continue; } // 74b2a5: jg 0x74b2db
        pc = 34; continue;
      case 34: // 74b2a7
        R.push((R.esi >>> 0)); // 74b2a7: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 74b2a8: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b2ad: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b2b0: test eax, eax
        if (!R.zf) { pc = 39; continue; } // 74b2b2: jne 0x74b2db
        pc = 35; continue;
      case 35: // 74b2b4
        R.push(0x3); // 74b2b4: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b2b6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b2bb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b2be: test eax, eax
        if (R.cL) { pc = 38; continue; } // 74b2c0: jl 0x74b2d1
        pc = 36; continue;
      case 36: // 74b2c2
        R.sub((R.eax >>> 0), 0x1, 32); // 74b2c2: cmp eax, 1
        if (!R.cLE) { pc = 38; continue; } // 74b2c5: jg 0x74b2d1
        pc = 37; continue;
      case 37: // 74b2c7
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2); // 74b2c7: mov dword ptr [esp + 0x14], 2
        pc = 50; continue; // 74b2cf: jmp 0x74b348
      case 38: // 74b2d1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x4); // 74b2d1: mov dword ptr [esp + 0x14], 4
        pc = 50; continue; // 74b2d9: jmp 0x74b348
      case 39: // 74b2db
        R.push(0x64); // 74b2db: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b2dd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b2e2: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 74b2e5: test al, al
        if (!R.zf) { pc = 41; continue; } // 74b2e7: jne 0x74b2f3
        pc = 40; continue;
      case 40: // 74b2e9
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x6); // 74b2e9: mov dword ptr [esp + 0x14], 6
        pc = 50; continue; // 74b2f1: jmp 0x74b348
      case 41: // 74b2f3
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 74b2f3: cmp al, 8
        if (!R.cL) { pc = 43; continue; } // 74b2f5: jge 0x74b301
        pc = 42; continue;
      case 42: // 74b2f7
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3); // 74b2f7: mov dword ptr [esp + 0x14], 3
        pc = 50; continue; // 74b2ff: jmp 0x74b348
      case 43: // 74b301
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 74b301: cmp al, 0x23
        if (!R.cL) { pc = 45; continue; } // 74b303: jge 0x74b30f
        pc = 44; continue;
      default: return pc;
    }
  }
}
function f_74b060_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 44: // 74b305
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x5); // 74b305: mov dword ptr [esp + 0x14], 5
        pc = 50; continue; // 74b30d: jmp 0x74b348
      case 45: // 74b30f
        R.sub(((R.eax >>> 0) & 0xff), 0x3c, 8); // 74b30f: cmp al, 0x3c
        if (!R.cL) { pc = 47; continue; } // 74b311: jge 0x74b31d
        pc = 46; continue;
      case 46: // 74b313
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 74b313: mov dword ptr [esp + 0x14], 0
        pc = 50; continue; // 74b31b: jmp 0x74b348
      case 47: // 74b31d
        R.push((R.esi >>> 0)); // 74b31d: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 74b31e: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b323: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b326: test eax, eax
        if (!R.zf) { pc = 49; continue; } // 74b328: jne 0x74b340
        pc = 48; continue;
      case 48: // 74b32a
        R.push(0x3); // 74b32a: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b32c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b331: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2); // 74b334: mov dword ptr [esp + 0x14], 2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b33c: test eax, eax
        if (R.zf) { pc = 50; continue; } // 74b33e: je 0x74b348
        pc = 49; continue;
      case 49: // 74b340
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1); // 74b340: mov dword ptr [esp + 0x14], 1
        pc = 50; continue;
      case 50: // 74b348
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 74b348: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74b34c: lea ecx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 74b350: push edx
        R.push(0x2); // 74b351: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b353: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 74b358: mov eax, dword ptr [esi + 0x53]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 74b35b: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 74b35d: push ecx
        R.push(0x3); // 74b35e: push 3
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b360: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b364: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 74b369: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74b36b: lea ecx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 74b36f: push edx
        R.push(0x4); // 74b370: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b372: call 0x785790
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74b377: movsx edi, bl
        R.push((R.edi >>> 0)); // 74b37a: push edi
        R.push(0x9); // 74b37b: push 9
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b37d: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b381: call 0x785790
        R.edi = (R.add((R.edi >>> 0), 0xffffffc2, 32)) | 0; // 74b386: add edi, -0x3e
        R.sub((R.edi >>> 0), 0x20, 32); // 74b389: cmp edi, 0x20
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 74b38c: mov dword ptr [esp + 0x28], edi
        if (!R.cBE) { pc = 52; continue; } // 74b390: ja 0x74b3a1
        pc = 51; continue;
      case 51: // 74b392
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 74b392: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((ROT(RO_74bb68_1u, 0x74bb68, 1, ((R.edi + 0x74bb68) | 0))) & 0xff) << 0)) | 0; // 74b394: mov al, byte ptr [edi + 0x74bb68]
        pc = [54, 52][R.eax >>> 0] ?? -2; continue; // 74b39a: jmp dword ptr [eax*4 + 0x74bb60]
      default: return pc;
    }
  }
}
function f_74b060_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 52: // 74b3a1
        R.push(0x0); // 74b3a1: push 0
        R.push(0x0); // 74b3a3: push 0
        R.push(0x1); // 74b3a5: push 1
        R.push(0x0); // 74b3a7: push 0
        R.push((R.esi >>> 0)); // 74b3a9: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 74b3aa: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 74b3af: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b3b2: test eax, eax
        if (!R.zf) { pc = 54; continue; } // 74b3b4: jne 0x74b3d2
        pc = 53; continue;
      case 53: // 74b3b6
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 74b3b6: mov eax, dword ptr [esi + 0xcf]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 74b3bc: mov ecx, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 74b3c0: movsx dx, bl
        R.push((R.edx >>> 0)); // 74b3c4: push edx
        R.push((R.ebp >>> 0)); // 74b3c5: push ebp
        R.push((R.eax >>> 0)); // 74b3c6: push eax
        R.call(0x735870, { n: 3, thisEcx: true, calleeClean: true }); // 74b3c7: call 0x735870
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 74b3cc: mov dword ptr [esp + 0x1c], eax
        pc = 55; continue; // 74b3d0: jmp 0x74b3da
      case 54: // 74b3d2
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 74b3d2: mov dword ptr [esp + 0x1c], 0
        pc = 55; continue;
      case 55: // 74b3da
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 74b3da: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 74b3de: push ecx
        R.push(0xa); // 74b3df: push 0xa
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b3e1: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b3e5: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 74b3ea: mov eax, dword ptr [esi + 0xcf]
        R.edi = (0x1676) | 0; // 74b3f0: mov edi, 0x1676
        R.sub(R.m.u8(((R.eax + 0x57) | 0) >>> 0), 0xf, 8); // 74b3f5: cmp byte ptr [eax + 0x57], 0xf
        if (R.cLE) { pc = 58; continue; } // 74b3f9: jle 0x74b40c
        pc = 56; continue;
      case 56: // 74b3fb
        R.sub(R.m.u8(((R.eax + 0x5d) | 0) >>> 0), 0x6, 8); // 74b3fb: cmp byte ptr [eax + 0x5d], 6
        if (!R.cL) { pc = 58; continue; } // 74b3ff: jge 0x74b40c
        pc = 57; continue;
      case 57: // 74b401
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 74b401: mov edx, dword ptr [eax + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 74b404: mov al, 1
        R.sub(R.m.u16(((R.edx + 0xa) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 74b406: cmp word ptr [edx + 0xa], di
        if (!R.cLE) { pc = 59; continue; } // 74b40a: jg 0x74b410
        pc = 58; continue;
      case 58: // 74b40c
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b40c: mov al, byte ptr [esp + 0x1b]
        pc = 59; continue;
      case 59: // 74b410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74b410: movsx eax, al
        R.push((R.eax >>> 0)); // 74b413: push eax
        R.push(0x5); // 74b414: push 5
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b416: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b41a: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 74b41f: mov eax, dword ptr [esi + 0xcf]
        R.sub(R.m.u8(((R.eax + 0x57) | 0) >>> 0), 0xf, 8); // 74b425: cmp byte ptr [eax + 0x57], 0xf
        if (!R.cL) { pc = 62; continue; } // 74b429: jge 0x74b43c
        pc = 60; continue;
      default: return pc;
    }
  }
}
function f_74b060_7(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 60: // 74b42b
        R.sub(R.m.u8(((R.eax + 0x5d) | 0) >>> 0), 0xe, 8); // 74b42b: cmp byte ptr [eax + 0x5d], 0xe
        if (R.cLE) { pc = 62; continue; } // 74b42f: jle 0x74b43c
        pc = 61; continue;
      case 61: // 74b431
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 74b431: mov ecx, dword ptr [eax + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 74b434: mov al, 1
        R.sub(R.m.u16(((R.ecx + 0xa) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 74b436: cmp word ptr [ecx + 0xa], di
        if (!R.cLE) { pc = 63; continue; } // 74b43a: jg 0x74b440
        pc = 62; continue;
      case 62: // 74b43c
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b43c: mov al, byte ptr [esp + 0x1a]
        pc = 63; continue;
      case 63: // 74b440
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74b440: movsx edx, al
        R.push((R.edx >>> 0)); // 74b443: push edx
        R.push(0x6); // 74b444: push 6
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b446: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b44a: call 0x785790
        R.sub(((R.ebx >>> 0) & 0xff), 0x5a, 8); // 74b44f: cmp bl, 0x5a
        if (R.zf) { pc = 69; continue; } // 74b452: je 0x74b474
        pc = 64; continue;
      case 64: // 74b454
        R.sub(((R.ebx >>> 0) & 0xff), 0x44, 8); // 74b454: cmp bl, 0x44
        if (R.zf) { pc = 69; continue; } // 74b457: je 0x74b474
        pc = 65; continue;
      case 65: // 74b459
        R.sub(((R.ebx >>> 0) & 0xff), 0x5c, 8); // 74b459: cmp bl, 0x5c
        if (!R.zf) { pc = 68; continue; } // 74b45c: jne 0x74b46f
        pc = 66; continue;
      case 66: // 74b45e
        R.edi = (R.m.u32(((R.esi + 0x1db) | 0) >>> 0)) | 0; // 74b45e: mov edi, dword ptr [esi + 0x1db]
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 74b464: cmp edi, -1
        if (R.zf) { pc = 153; continue; } // 74b467: je 0x74bb03
        pc = 67; continue;
      case 67: // 74b46d
        pc = 72; continue; // 74b46d: jmp 0x74b4a8
      case 68: // 74b46f
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 74b46f: mov eax, dword ptr [esi + 0x57]
        pc = 71; continue; // 74b472: jmp 0x74b4a6
      case 69: // 74b474
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 74b474: mov ecx, dword ptr [esi + 0x53]
        R.push((R.ecx >>> 0)); // 74b477: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 74b478: mov ecx, dword ptr [0xb74318]
        R.call(0x7751e0, { n: 1, thisEcx: true, calleeClean: true }); // 74b47e: call 0x7751e0
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 74b483: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 74b489: push eax
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 74b48a: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b48f: test eax, eax
        if (R.zf) { pc = 153; continue; } // 74b491: je 0x74bb03
        pc = 70; continue;
      case 70: // 74b497
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 74b497: mov edx, dword ptr [esi + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 74b49a: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 74b4a0: push edx
        R.call(0x7751e0, { n: 1, thisEcx: true, calleeClean: true }); // 74b4a1: call 0x7751e0
        pc = 71; continue;
      case 71: // 74b4a6
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 74b4a6: mov edi, dword ptr [eax]
        pc = 72; continue;
      default: return pc;
    }
  }
}
function f_74b060_8(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 72: // 74b4a8
        R.push((R.edi >>> 0)); // 74b4a8: push edi
        R.push(0x7); // 74b4a9: push 7
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b4ab: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b4af: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 74b4b4: mov eax, dword ptr [esi + 0xcf]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 74b4ba: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 74b4bc: push ecx
        R.push(0xb); // 74b4bd: push 0xb
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b4bf: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b4c3: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 74b4c8: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 74b4ce: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 74b4d1: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 74b4d4: push ecx
        R.push(0xc); // 74b4d5: push 0xc
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b4d7: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b4db: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 74b4e0: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 74b4e6: mov eax, dword ptr [edx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 74b4e9: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 74b4ec: push ecx
        R.push(0xd); // 74b4ed: push 0xd
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b4ef: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b4f3: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 74b4f8: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 74b4fe: mov eax, dword ptr [edx + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 74b501: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 74b504: push ecx
        R.push(0xe); // 74b505: push 0xe
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b507: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b50b: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 74b510: test ebp, ebp
        if (R.zf) { pc = 74; continue; } // 74b512: je 0x74b550
        pc = 73; continue;
      case 73: // 74b514
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 74b514: mov edx, dword ptr [ebp]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74b517: lea ecx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 74b51b: push edx
        R.push(0xf); // 74b51c: push 0xf
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b51e: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 74b523: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 74b526: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 74b529: push ecx
        R.push(0x10); // 74b52a: push 0x10
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b52c: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b530: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 74b535: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74b538: lea ecx, [esp + 0x38]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 74b53c: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 74b53f: push eax
        R.push(0x11); // 74b540: push 0x11
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b542: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 74b547: mov ecx, dword ptr [ebp + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 74b54a: mov edx, dword ptr [ecx + 0x33]
        R.push((R.edx >>> 0)); // 74b54d: push edx
        pc = 75; continue; // 74b54e: jmp 0x74b579
      default: return pc;
    }
  }
}
function f_74b060_9(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 74: // 74b550
        R.push(0xffffffff); // 74b550: push -1
        R.push(0xf); // 74b552: push 0xf
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b554: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b558: call 0x785790
        R.push(0xffffffff); // 74b55d: push -1
        R.push(0x10); // 74b55f: push 0x10
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b561: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b565: call 0x785790
        R.push(0xffffffff); // 74b56a: push -1
        R.push(0x11); // 74b56c: push 0x11
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b56e: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b572: call 0x785790
        R.push(0xffffffff); // 74b577: push -1
        pc = 75; continue;
      case 75: // 74b579
        R.push(0x12); // 74b579: push 0x12
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b57b: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b57f: call 0x785790
        R.ebx = (R.m.u32(((R.esp + 0x154) | 0) >>> 0)) | 0; // 74b584: mov ebx, dword ptr [esp + 0x154]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x14); // 74b58b: mov byte ptr [esp + 0x13], 0x14
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 74b590: test ebx, ebx
        if (R.zf) { pc = 77; continue; } // 74b592: je 0x74b5cc
        pc = 76; continue;
      case 76: // 74b594
        R.push(0x1); // 74b594: push 1
        R.push(0x13); // 74b596: push 0x13
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b598: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b59c: call 0x785790
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 74b5a1: lea eax, [esp + 0x118]
        R.push((R.eax >>> 0)); // 74b5a8: push eax
        R.push((R.esi >>> 0)); // 74b5a9: push esi
        R.push((R.ebx >>> 0)); // 74b5aa: push ebx
        R.call(0x7e4750, { n: 3, thisEcx: false, calleeClean: false }); // 74b5ab: call 0x7e4750
        R.ecx = (((R.esp + 0x1f) | 0)) | 0; // 74b5b0: lea ecx, [esp + 0x1f]
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 74b5b4: lea edx, [esp + 0x44]
        R.push((R.ecx >>> 0)); // 74b5b8: push ecx
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 74b5b9: lea eax, [esp + 0x128]
        R.push((R.edx >>> 0)); // 74b5c0: push edx
        R.push((R.eax >>> 0)); // 74b5c1: push eax
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 74b5c2: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 74b5c7: add esp, 0x18
        pc = 78; continue; // 74b5ca: jmp 0x74b5d9
      case 77: // 74b5cc
        R.push(0x0); // 74b5cc: push 0
        R.push(0x13); // 74b5ce: push 0x13
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b5d0: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b5d4: call 0x785790
        pc = 78; continue;
      default: return pc;
    }
  }
}
function f_74b060_10(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 78: // 74b5d9
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b5d9: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b5dd: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b5df: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b5e1: mov byte ptr [esp + 0x13], al
        R.eax = (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) << 24 >> 24)) | 0; // 74b5e5: movsx eax, byte ptr [esp + 0x158]
        R.push((R.eax >>> 0)); // 74b5ed: push eax
        R.push((R.ecx >>> 0)); // 74b5ee: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b5ef: lea ecx, [esp + 0x40]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 74b5f3: mov dword ptr [esp + 0x2c], eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b5f7: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b5fc: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 74b600: mov edx, dword ptr [0xae23d0]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b606: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b608: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b60a: mov byte ptr [esp + 0x13], al
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 74b60e: lea eax, [edi + edi*2]
        R.push(0x0); // 74b611: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 74b613: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 74b616: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 74b619: sub ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 74b61b: add ecx, edx
        R.push((R.ecx >>> 0)); // 74b61d: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 74b61e: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 74b623: add esp, 8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 74b626: xor edx, edx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 74b628: cmp eax, esi
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74b62a: lea ecx, [esp + 0x38]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 74b62e: sete dl
        R.push((R.edx >>> 0)); // 74b631: push edx
        R.push((R.ebx >>> 0)); // 74b632: push ebx
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b633: call 0x785790
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 74b638: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 74b63c: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 74b640: push eax
        R.push((R.ecx >>> 0)); // 74b641: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 74b642: mov ecx, dword ptr [0xb5e134]
        R.push((R.edi >>> 0)); // 74b648: push edi
        R.call(0x5fa7d0, { n: 3, thisEcx: true, calleeClean: true }); // 74b649: call 0x5fa7d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b64e: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 74b652: mov edx, dword ptr [esp + 0x34]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b656: mov cl, al
        R.push((R.edx >>> 0)); // 74b658: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b659: inc al
        R.push((R.ecx >>> 0)); // 74b65b: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b65c: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b660: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b664: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b669: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b66d: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b66f: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b671: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 74b675: mov eax, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 74b679: push eax
        R.push((R.ecx >>> 0)); // 74b67a: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b67b: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b67f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b684: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 74b688: mov edx, dword ptr [esp + 0x15c]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b68f: mov cl, al
        R.push((R.edx >>> 0)); // 74b691: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b692: inc al
        R.push((R.ecx >>> 0)); // 74b694: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b695: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b699: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b69d: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 74b6a2: test ebp, ebp
        if (R.zf) { pc = 88; continue; } // 74b6a4: je 0x74b769
        pc = 79; continue;
      default: return pc;
    }
  }
}
function f_74b060_11(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 79: // 74b6aa
        R.edx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 74b6aa: mov edx, dword ptr [ebp + 0x39]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 74b6ad: test edx, edx
        if (R.zf) { pc = 84; continue; } // 74b6af: je 0x74b71c
        pc = 80; continue;
      case 80: // 74b6b1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b6b1: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b6b5: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b6b7: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b6b9: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 74b6bd: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 74b6bf: push eax
        R.push((R.ecx >>> 0)); // 74b6c0: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b6c1: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b6c5: call 0x785790
        R.eax = (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 74b6ca: movsx eax, byte ptr [ebp + 0x3d]
        R.ecx = (((R.eax + -0x1) | 0)) | 0; // 74b6ce: lea ecx, [eax - 1]
        R.sub((R.ecx >>> 0), 0xe, 32); // 74b6d1: cmp ecx, 0xe
        if (!R.cBE) { pc = 83; continue; } // 74b6d4: ja 0x74b6f5
        pc = 81; continue;
      case 81: // 74b6d6
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 74b6d6: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_74bb94_1u, 0x74bb94, 1, ((R.ecx + 0x74bb94) | 0))) & 0xff) << 0)) | 0; // 74b6d8: mov dl, byte ptr [ecx + 0x74bb94]
        pc = [82, 83][R.edx >>> 0] ?? -2; continue; // 74b6de: jmp dword ptr [edx*4 + 0x74bb8c]
      case 82: // 74b6e5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b6e5: mov cl, byte ptr [esp + 0x13]
        R.push((R.eax >>> 0)); // 74b6e9: push eax
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b6ea: mov dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b6ec: inc cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 74b6ee: mov byte ptr [esp + 0x17], cl
        R.push((R.edx >>> 0)); // 74b6f2: push edx
        pc = 87; continue; // 74b6f3: jmp 0x74b754
      case 83: // 74b6f5
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b6f5: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 74b6f9: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b6fb: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b6fd: inc al
        R.push((R.ecx >>> 0)); // 74b6ff: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b700: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b704: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b708: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b70d: mov bl, byte ptr [ebp + 0x22]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 74b710: xor eax, eax
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 74b712: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 74b714: setne al
        pc = 92; continue; // 74b717: jmp 0x74b7ad
      case 84: // 74b71c
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 74b71c: mov edx, dword ptr [ebp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 74b71f: test edx, edx
        if (R.zf) { pc = 88; continue; } // 74b721: je 0x74b769
        pc = 85; continue;
      case 85: // 74b723
        R.sub(R.m.u8(((R.ebp + 0x28) | 0) >>> 0), 0xb, 8); // 74b723: cmp byte ptr [ebp + 0x28], 0xb
        if (R.zf) { pc = 88; continue; } // 74b727: je 0x74b769
        pc = 86; continue;
      default: return pc;
    }
  }
}
function f_74b060_12(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 86: // 74b729
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b729: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b72d: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b72f: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b731: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 74b735: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 74b737: push eax
        R.push((R.ecx >>> 0)); // 74b738: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b739: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b73d: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b742: mov al, byte ptr [esp + 0x13]
        R.edx = (((R.m.u8(((R.ebp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 74b746: movsx edx, byte ptr [ebp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b74a: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b74c: inc al
        R.push((R.edx >>> 0)); // 74b74e: push edx
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b74f: mov byte ptr [esp + 0x17], al
        R.push((R.ecx >>> 0)); // 74b753: push ecx
        pc = 87; continue;
      case 87: // 74b754
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b754: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b758: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b75d: mov bl, byte ptr [ebp + 0x22]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 74b760: xor eax, eax
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 74b762: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 74b764: setne al
        pc = 92; continue; // 74b767: jmp 0x74b7ad
      case 88: // 74b769
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b769: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 74b76d: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b76f: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b771: inc al
        R.push((R.ecx >>> 0)); // 74b773: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b774: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b778: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b77c: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b781: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 74b785: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b787: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b789: inc al
        R.push((R.ecx >>> 0)); // 74b78b: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b78c: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b790: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b794: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 74b799: test ebp, ebp
        if (R.zf) { pc = 91; continue; } // 74b79b: je 0x74b7ab
        pc = 89; continue;
      case 89: // 74b79d
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b79d: mov al, byte ptr [ebp + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 74b7a0: test al, al
        if (R.zf) { pc = 91; continue; } // 74b7a2: je 0x74b7ab
        pc = 90; continue;
      case 90: // 74b7a4
        R.eax = (0x1) | 0; // 74b7a4: mov eax, 1
        pc = 92; continue; // 74b7a9: jmp 0x74b7ad
      case 91: // 74b7ab
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 74b7ab: xor eax, eax
        pc = 92; continue;
      default: return pc;
    }
  }
}
function f_74b060_13(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 92: // 74b7ad
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b7ad: mov cl, byte ptr [esp + 0x13]
        R.push((R.eax >>> 0)); // 74b7b1: push eax
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b7b2: mov dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b7b4: inc cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 74b7b6: mov byte ptr [esp + 0x17], cl
        R.push((R.edx >>> 0)); // 74b7ba: push edx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b7bb: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b7bf: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x154) | 0) >>> 0)) | 0; // 74b7c4: mov edx, dword ptr [esp + 0x154]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 74b7cb: test edx, edx
        if (R.zf) { pc = 103; continue; } // 74b7cd: je 0x74b82f
        pc = 93; continue;
      case 93: // 74b7cf
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b7cf: mov al, byte ptr [edx + 0x49]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 74b7d2: cmp al, 0xff
        if (!R.zf) { pc = 95; continue; } // 74b7d4: jne 0x74b7e6
        pc = 94; continue;
      case 94: // 74b7d6
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b7d6: mov al, byte ptr [esp + 0x13]
        R.push(0x0); // 74b7da: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b7dc: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b7de: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b7e0: mov byte ptr [esp + 0x17], al
        pc = 102; continue; // 74b7e4: jmp 0x74b825
      case 95: // 74b7e6
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b7e6: mov cl, byte ptr [edx + 0x4a]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 74b7e9: cmp al, cl
        if (R.cLE) { pc = 98; continue; } // 74b7eb: jle 0x74b804
        pc = 96; continue;
      case 96: // 74b7ed
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 74b7ed: mov eax, dword ptr [edx + 0x1c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 74b7f0: cmp eax, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b7f2: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b7f6: mov cl, al
        if (!R.zf) { pc = 101; continue; } // 74b7f8: jne 0x74b81d
        pc = 97; continue;
      case 97: // 74b7fa
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b7fa: inc al
        R.push(0x1); // 74b7fc: push 1
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b7fe: mov byte ptr [esp + 0x17], al
        pc = 102; continue; // 74b802: jmp 0x74b825
      case 98: // 74b804
        if (!R.cL) { pc = 103; continue; } // 74b804: jge 0x74b82f
        pc = 99; continue;
      case 99: // 74b806
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 74b806: mov eax, dword ptr [edx + 0x20]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 74b809: cmp eax, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b80b: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b80f: mov cl, al
        if (!R.zf) { pc = 101; continue; } // 74b811: jne 0x74b81d
        pc = 100; continue;
      case 100: // 74b813
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b813: inc al
        R.push(0x1); // 74b815: push 1
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b817: mov byte ptr [esp + 0x17], al
        pc = 102; continue; // 74b81b: jmp 0x74b825
      default: return pc;
    }
  }
}
function f_74b060_14(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 101: // 74b81d
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b81d: inc al
        R.push(0x2); // 74b81f: push 2
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 74b821: mov byte ptr [esp + 0x17], al
        pc = 102; continue;
      case 102: // 74b825
        R.push((R.ecx >>> 0)); // 74b825: push ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b826: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b82a: call 0x785790
        pc = 103; continue;
      case 103: // 74b82f
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 74b82f: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b832: test eax, eax
        if (R.zf) { pc = 105; continue; } // 74b834: je 0x74b840
        pc = 104; continue;
      case 104: // 74b836
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 74b836: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 74b838: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 74b83c: push eax
        R.push((R.ecx >>> 0)); // 74b83d: push ecx
        pc = 106; continue; // 74b83e: jmp 0x74b847
      case 105: // 74b840
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 74b840: mov edx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 74b844: push -1
        R.push((R.edx >>> 0)); // 74b846: push edx
        pc = 106; continue;
      case 106: // 74b847
        R.ecx = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 74b847: mov ecx, dword ptr [0xb74430]
        R.push((R.esi >>> 0)); // 74b84d: push esi
        R.call(0x7dab90, { n: 3, thisEcx: false, calleeClean: true }); // 74b84e: call 0x7dab90
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b853: mov cl, byte ptr [esp + 0x13]
        R.push((R.eax >>> 0)); // 74b857: push eax
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 74b858: mov dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 74b85a: inc cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 74b85c: mov byte ptr [esp + 0x17], cl
        R.push((R.edx >>> 0)); // 74b860: push edx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 74b861: lea ecx, [esp + 0x40]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74b865: call 0x785790
        R.push(0x0); // 74b86a: push 0
        R.push(0x0); // 74b86c: push 0
        R.push(0x1); // 74b86e: push 1
        R.push(0x1); // 74b870: push 1
        R.push((R.esi >>> 0)); // 74b872: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 74b873: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 74b878: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b87b: test eax, eax
        if (!R.zf) { pc = 109; continue; } // 74b87d: jne 0x74b8a3
        pc = 107; continue;
      case 107: // 74b87f
        R.push(0x2); // 74b87f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b881: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b886: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b889: test eax, eax
        if (R.zf) { pc = 109; continue; } // 74b88b: je 0x74b8a3
        pc = 108; continue;
      default: return pc;
    }
  }
}
function f_74b060_15(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 108: // 74b88d
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 74b88d: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 74b893: lea eax, [esp + 0x38]
        R.push((R.esi >>> 0)); // 74b897: push esi
        R.push((R.eax >>> 0)); // 74b898: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 74b899: call 0x7861e0
        pc = 149; continue; // 74b89e: jmp 0x74baa3
      case 109: // 74b8a3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b8a3: mov cl, byte ptr [esp + 0x14c]
        R.sub(((R.ecx >>> 0) & 0xff), 0x5a, 8); // 74b8aa: cmp cl, 0x5a
        if (R.zf) { pc = 148; continue; } // 74b8ad: je 0x74ba93
        pc = 110; continue;
      case 110: // 74b8b3
        R.sub(((R.ecx >>> 0) & 0xff), 0x44, 8); // 74b8b3: cmp cl, 0x44
        if (R.zf) { pc = 148; continue; } // 74b8b6: je 0x74ba93
        pc = 111; continue;
      case 111: // 74b8bc
        R.sub(((R.ecx >>> 0) & 0xff), 0x5c, 8); // 74b8bc: cmp cl, 0x5c
        if (R.zf) { pc = 128; continue; } // 74b8bf: je 0x74b95a
        pc = 112; continue;
      case 112: // 74b8c5
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 74b8c5: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b8c8: test eax, eax
        if (R.zf) { pc = 130; continue; } // 74b8ca: je 0x74b97d
        pc = 113; continue;
      case 113: // 74b8d0
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x2328, 16); // 74b8d0: cmp word ptr [esi + 0x80], 0x2328
        if (R.cL) { pc = 115; continue; } // 74b8d9: jl 0x74b8e2
        pc = 114; continue;
      case 114: // 74b8db
        R.sub(R.m.u16(((R.eax + 0x69) | 0) >>> 0), 0xf, 16); // 74b8db: cmp word ptr [eax + 0x69], 0xf
        if (!R.cLE) { pc = 128; continue; } // 74b8e0: jg 0x74b95a
        pc = 115; continue;
      case 115: // 74b8e2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b8e2: test eax, eax
        if (R.zf) { pc = 130; continue; } // 74b8e4: je 0x74b97d
        pc = 116; continue;
      case 116: // 74b8ea
        R.sub(R.m.u16(((R.eax + 0x69) | 0) >>> 0), 0xf, 16); // 74b8ea: cmp word ptr [eax + 0x69], 0xf
        if (R.cLE) { pc = 130; continue; } // 74b8ef: jle 0x74b97d
        pc = 117; continue;
      case 117: // 74b8f5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b8f5: mov bl, byte ptr [esp + 0x158]
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 74b8fc: cmp bl, 0x14
        if (R.cLE) { pc = 119; continue; } // 74b8ff: jle 0x74b914
        pc = 118; continue;
      case 118: // 74b901
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 74b901: mov eax, dword ptr [esp + 0x24]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 74b905: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 74b908: lea ecx, [eax + eax*4]
        R.edi = (((R.ecx + R.ecx + 0x3e8) | 0)) | 0; // 74b90b: lea edi, [ecx + ecx + 0x3e8]
        pc = 120; continue; // 74b912: jmp 0x74b916
      case 119: // 74b914
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 74b914: xor edi, edi
        pc = 120; continue;
      default: return pc;
    }
  }
}
function f_74b060_16(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 120: // 74b916
        R.push(0xbb8); // 74b916: push 0xbb8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b91b: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 74b920: movsx ecx, word ptr [esi + 0x80]
        R.edx = (0x1f40) | 0; // 74b927: mov edx, 0x1f40
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b92c: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 74b92f: sub edx, edi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 74b931: add eax, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 74b933: cmp ecx, eax
        if (R.cLE) { pc = 129; continue; } // 74b935: jle 0x74b976
        pc = 121; continue;
      case 121: // 74b937
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b937: mov al, byte ptr [esp + 0x14c]
        R.sub(((R.eax >>> 0) & 0xff), 0x50, 8); // 74b93e: cmp al, 0x50
        if (R.zf) { pc = 135; continue; } // 74b940: je 0x74b9b8
        pc = 122; continue;
      case 122: // 74b942
        R.sub(((R.eax >>> 0) & 0xff), 0x51, 8); // 74b942: cmp al, 0x51
        if (R.zf) { pc = 135; continue; } // 74b944: je 0x74b9b8
        pc = 123; continue;
      case 123: // 74b946
        R.sub(((R.eax >>> 0) & 0xff), 0x41, 8); // 74b946: cmp al, 0x41
        if (R.zf) { pc = 128; continue; } // 74b948: je 0x74b95a
        pc = 124; continue;
      case 124: // 74b94a
        R.sub(((R.eax >>> 0) & 0xff), 0x62, 8); // 74b94a: cmp al, 0x62
        if (R.zf) { pc = 128; continue; } // 74b94c: je 0x74b95a
        pc = 125; continue;
      case 125: // 74b94e
        R.sub(((R.eax >>> 0) & 0xff), 0x63, 8); // 74b94e: cmp al, 0x63
        if (R.zf) { pc = 128; continue; } // 74b950: je 0x74b95a
        pc = 126; continue;
      case 126: // 74b952
        R.sub(((R.eax >>> 0) & 0xff), 0x61, 8); // 74b952: cmp al, 0x61
        if (R.zf) { pc = 128; continue; } // 74b954: je 0x74b95a
        pc = 127; continue;
      case 127: // 74b956
        R.sub(((R.eax >>> 0) & 0xff), 0x5d, 8); // 74b956: cmp al, 0x5d
        if (!R.zf) { pc = 129; continue; } // 74b958: jne 0x74b976
        pc = 128; continue;
      case 128: // 74b95a
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 74b95a: mov edx, dword ptr [esi + 0x53]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74b95d: lea ecx, [esp + 0x38]
        R.eax = (R.m.u32(((R.edx + 0x71) | 0) >>> 0)) | 0; // 74b961: mov eax, dword ptr [edx + 0x71]
        R.push((R.eax >>> 0)); // 74b964: push eax
        R.push((R.ecx >>> 0)); // 74b965: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 74b966: mov ecx, dword ptr [0xb7431c]
        R.call(0x786640, { n: 2, thisEcx: true, calleeClean: true }); // 74b96c: call 0x786640
        pc = 149; continue; // 74b971: jmp 0x74baa3
      case 129: // 74b976
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 74b976: mov cl, byte ptr [esp + 0x14c]
        pc = 130; continue;
      case 130: // 74b97d
        R.sub(((R.ecx >>> 0) & 0xff), 0x3d, 8); // 74b97d: cmp cl, 0x3d
        if (!R.zf) { pc = 136; continue; } // 74b980: jne 0x74b9bd
        pc = 131; continue;
      default: return pc;
    }
  }
}
function f_74b060_17(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 131: // 74b982
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 74b982: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b985: test eax, eax
        if (R.zf) { pc = 147; continue; } // 74b987: je 0x74ba80
        pc = 132; continue;
      case 132: // 74b98d
        R.push(0x3); // 74b98d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 74b98f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 74b994: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b997: test eax, eax
        if (!R.zf) { pc = 147; continue; } // 74b999: jne 0x74ba80
        pc = 133; continue;
      case 133: // 74b99f
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 74b99f: mov edx, dword ptr [esi + 0x57]
        R.push((R.edx >>> 0)); // 74b9a2: push edx
        pc = 134; continue;
      case 134: // 74b9a3
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 74b9a3: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 74b9a9: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 74b9ad: push eax
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 74b9ae: call 0x7862d0
        pc = 149; continue; // 74b9b3: jmp 0x74baa3
      case 135: // 74b9b8
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 74b9b8: cmp bl, 0xf
        if (!R.cLE) { pc = 128; continue; } // 74b9bb: jg 0x74b95a
        pc = 136; continue;
      case 136: // 74b9bd
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 74b9bd: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74b9c0: test eax, eax
        if (R.zf) { pc = 147; continue; } // 74b9c2: je 0x74ba80
        pc = 137; continue;
      case 137: // 74b9c8
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1388, 16); // 74b9c8: cmp word ptr [esi + 0x80], 0x1388
        if (R.cL) { pc = 145; continue; } // 74b9d1: jl 0x74ba76
        pc = 138; continue;
      case 138: // 74b9d7
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 74b9d7: mov edx, dword ptr [esi + 0x53]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 74b9da: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 74b9e0: lea eax, [esp + 0x38]
        R.push((R.edx >>> 0)); // 74b9e4: push edx
        R.push((R.eax >>> 0)); // 74b9e5: push eax
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 74b9e6: call 0x7863f0
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 74b9eb: mov ecx, dword ptr [esi + 0x53]
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 74b9ee: mov eax, dword ptr [0x9cf2e4]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 74b9f3: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 74b9f5: cmp ecx, eax
        if (!R.zf) { pc = 141; continue; } // 74b9f7: jne 0x74ba2c
        pc = 139; continue;
      case 139: // 74b9f9
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1770, 16); // 74b9f9: cmp word ptr [esi + 0x80], 0x1770
        if (R.cL) { pc = 141; continue; } // 74ba02: jl 0x74ba2c
        pc = 140; continue;
      default: return pc;
    }
  }
}
function f_74b060_18(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 140: // 74ba04
        R.eax = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 74ba04: mov eax, dword ptr [0x9cf45c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 74ba09: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 74ba0c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 74ba0f: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 74ba11: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 74ba16: lea ecx, [eax + edx*2]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 74ba19: lea edx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 74ba1d: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 74ba1e: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 74ba24: push edx
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 74ba25: call 0x7863f0
        pc = 149; continue; // 74ba2a: jmp 0x74baa3
      case 141: // 74ba2c
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 74ba2c: cmp ecx, dword ptr [0x9cf45c]
        if (!R.zf) { pc = 144; continue; } // 74ba32: jne 0x74ba63
        pc = 142; continue;
      case 142: // 74ba34
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1964, 16); // 74ba34: cmp word ptr [esi + 0x80], 0x1964
        if (R.cL) { pc = 144; continue; } // 74ba3d: jl 0x74ba63
        pc = 143; continue;
      case 143: // 74ba3f
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 74ba3f: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 74ba45: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 74ba48: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 74ba4b: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 74ba4d: lea eax, [edx + ecx*2]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74ba50: lea ecx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 74ba54: push eax
        R.push((R.ecx >>> 0)); // 74ba55: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 74ba56: mov ecx, dword ptr [0xb7431c]
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 74ba5c: call 0x7863f0
        pc = 149; continue; // 74ba61: jmp 0x74baa3
      case 144: // 74ba63
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 74ba63: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 74ba69: lea edx, [esp + 0x38]
        R.push((R.esi >>> 0)); // 74ba6d: push esi
        R.push((R.edx >>> 0)); // 74ba6e: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 74ba6f: call 0x7861e0
        pc = 149; continue; // 74ba74: jmp 0x74baa3
      case 145: // 74ba76
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74ba76: test eax, eax
        if (R.zf) { pc = 147; continue; } // 74ba78: je 0x74ba80
        pc = 146; continue;
      case 146: // 74ba7a
        R.push((R.eax >>> 0)); // 74ba7a: push eax
        pc = 134; continue; // 74ba7b: jmp 0x74b9a3
      case 147: // 74ba80
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 74ba80: lea ecx, [esp + 0x38]
        R.push((R.esi >>> 0)); // 74ba84: push esi
        R.push((R.ecx >>> 0)); // 74ba85: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 74ba86: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 74ba8c: call 0x7861e0
        pc = 149; continue; // 74ba91: jmp 0x74baa3
      case 148: // 74ba93
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 74ba93: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 74ba99: lea edx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 74ba9d: push edx
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 74ba9e: call 0x786780
        pc = 149; continue;
      default: return pc;
    }
  }
}
function f_74b060_19(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 149: // 74baa3
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 74baa3: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x14c) | 0) >>> 0)) | 0; // 74baa7: mov eax, dword ptr [esp + 0x14c]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 74baae: mov ebx, dword ptr [esp + 0x20]
        R.push((R.edi >>> 0)); // 74bab2: push edi
        R.push((R.eax >>> 0)); // 74bab3: push eax
        R.push(0xbdf); // 74bab4: push 0xbdf
        R.push((R.esi >>> 0)); // 74bab9: push esi
        R.push((R.ebp >>> 0)); // 74baba: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 74babb: mov ecx, ebx
        R.call(0x757a50, { n: 5, thisEcx: true, calleeClean: true }); // 74babd: call 0x757a50
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 74bac2: mov eax, dword ptr [esp + 0x28]
        R.sub((R.eax >>> 0), 0x20, 32); // 74bac6: cmp eax, 0x20
        if (!R.cBE) { pc = 151; continue; } // 74bac9: ja 0x74bada
        pc = 150; continue;
      case 150: // 74bacb
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 74bacb: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_74bbac_1u, 0x74bbac, 1, ((R.eax + 0x74bbac) | 0))) & 0xff) << 0)) | 0; // 74bacd: mov cl, byte ptr [eax + 0x74bbac]
        pc = [153, 151][R.ecx >>> 0] ?? -2; continue; // 74bad3: jmp dword ptr [ecx*4 + 0x74bba4]
      case 151: // 74bada
        R.push(0x0); // 74bada: push 0
        R.push(0x0); // 74badc: push 0
        R.push(0x1); // 74bade: push 1
        R.push(0x0); // 74bae0: push 0
        R.push((R.esi >>> 0)); // 74bae2: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 74bae3: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 74bae8: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74baeb: test eax, eax
        if (!R.zf) { pc = 153; continue; } // 74baed: jne 0x74bb03
        pc = 152; continue;
      case 152: // 74baef
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x14c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 74baef: movsx dx, byte ptr [esp + 0x14c]
        R.push((R.ebp >>> 0)); // 74baf8: push ebp
        R.push((R.edi >>> 0)); // 74baf9: push edi
        R.push((R.edx >>> 0)); // 74bafa: push edx
        R.push((R.esi >>> 0)); // 74bafb: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 74bafc: mov ecx, ebx
        R.call(0x73e870, { n: 4, thisEcx: true, calleeClean: true }); // 74bafe: call 0x73e870
        pc = 153; continue;
      case 153: // 74bb03
        R.ecx = (R.m.u32(((R.esp + 0x138) | 0) >>> 0)) | 0; // 74bb03: mov ecx, dword ptr [esp + 0x138]
        R.edi = (R.pop()) | 0; // 74bb0a: pop edi
        R.esi = (R.pop()) | 0; // 74bb0b: pop esi
        R.ebp = (R.pop()) | 0; // 74bb0c: pop ebp
        R.ebx = (R.pop()) | 0; // 74bb0d: pop ebx
        /* fs */ // 74bb0e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x134, 32)) | 0; // 74bb15: add esp, 0x134
        R.rv = R.ret(6); return -1; // 74bb1b: ret 0x18
      default: return pc;
    }
  }
}
export function f_74b060(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 154) throw new Error(`f_74b060: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_74b060_0(R, pc); break;
      case 1: np = f_74b060_1(R, pc); break;
      case 2: np = f_74b060_2(R, pc); break;
      case 3: np = f_74b060_3(R, pc); break;
      case 4: np = f_74b060_4(R, pc); break;
      case 5: np = f_74b060_5(R, pc); break;
      case 6: np = f_74b060_6(R, pc); break;
      case 7: np = f_74b060_7(R, pc); break;
      case 8: np = f_74b060_8(R, pc); break;
      case 9: np = f_74b060_9(R, pc); break;
      case 10: np = f_74b060_10(R, pc); break;
      case 11: np = f_74b060_11(R, pc); break;
      case 12: np = f_74b060_12(R, pc); break;
      case 13: np = f_74b060_13(R, pc); break;
      case 14: np = f_74b060_14(R, pc); break;
      case 15: np = f_74b060_15(R, pc); break;
      case 16: np = f_74b060_16(R, pc); break;
      case 17: np = f_74b060_17(R, pc); break;
      case 18: np = f_74b060_18(R, pc); break;
      case 19: np = f_74b060_19(R, pc); break;
      default: throw new Error(`f_74b060: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_74b060: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_74b060.shared = true;
