// 0x9200e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9200e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9200e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9200e0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9200e0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 9200e4: mov ecx, dword ptr [ecx + 8]
        R.push((R.eax >>> 0)); // 9200e7: push eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 9200e8: call 0x4a4850
        R.sub(R.m.u8(((R.esp + 0x8) | 0) >>> 0), 0x1, 8); // 9200ed: cmp byte ptr [esp + 8], 1
        if (!R.cL) { pc = 0x9201fe; continue; } // 9200f2: jge 0x9201fe
        pc = 0x9200f8; continue;
      case 0x9200f8:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9200f8: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 9200fc: and ecx, 0xff
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 920102: dec ecx
        R.sub((R.ecx >>> 0), 0x5, 32); // 920103: cmp ecx, 5
        if (!R.cBE) { pc = 0x920123; continue; } // 920106: ja 0x920123
        pc = 0x920108; continue;
      case 0x920108:
        pc = [0x92010f, 0x92010f, 0x920113, 0x920117, 0x92011b, 0x92011f][R.ecx >>> 0]; continue; // 920108: jmp dword ptr [ecx*4 + 0x920218]
      case 0x92010f:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 92010f: mov cl, 1
        pc = 0x920127; continue; // 920111: jmp 0x920127
      case 0x920113:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 920113: mov cl, 5
        pc = 0x920127; continue; // 920115: jmp 0x920127
      case 0x920117:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 920117: mov cl, 7
        pc = 0x920127; continue; // 920119: jmp 0x920127
      case 0x92011b:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 92011b: mov cl, 9
        pc = 0x920127; continue; // 92011d: jmp 0x920127
      case 0x92011f:
        R.ecx = ((R.ecx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 92011f: mov cl, 0xb
        pc = 0x920127; continue; // 920121: jmp 0x920127
      case 0x920123:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 920123: mov cl, byte ptr [esp + 0x10]
        pc = 0x920127; continue;
      case 0x920127:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 920127: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 92012b: and edx, 0xff
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 920131: dec edx
        R.sub((R.edx >>> 0), 0x5, 32); // 920132: cmp edx, 5
        if (!R.cBE) { pc = 0x920156; continue; } // 920135: ja 0x920156
        pc = 0x920137; continue;
      case 0x920137:
        pc = [0x92013e, 0x92013e, 0x920145, 0x92014c, 0x920150, 0x920154][R.edx >>> 0]; continue; // 920137: jmp dword ptr [edx*4 + 0x920230]
      case 0x92013e:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x3); // 92013e: mov byte ptr [esp + 0x14], 3
        pc = 0x920156; continue; // 920143: jmp 0x920156
      case 0x920145:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x5); // 920145: mov byte ptr [esp + 0x14], 5
        pc = 0x920156; continue; // 92014a: jmp 0x920156
      case 0x92014c:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 92014c: mov cl, 7
        pc = 0x920156; continue; // 92014e: jmp 0x920156
      case 0x920150:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 920150: mov cl, 9
        pc = 0x920156; continue; // 920152: jmp 0x920156
      case 0x920154:
        R.ecx = ((R.ecx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 920154: mov cl, 0xb
        pc = 0x920156; continue;
      case 0x920156:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 920156: mov edx, dword ptr [esp + 0xc]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 92015a: and edx, 0xff
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 920160: dec edx
        R.sub((R.edx >>> 0), 0x5, 32); // 920161: cmp edx, 5
        if (!R.cBE) { pc = 0x920202; continue; } // 920164: ja 0x920202
        pc = 0x92016a; continue;
      case 0x92016a:
        pc = [0x920171, 0x92018a, 0x9201a3, 0x9201bc, 0x9201d2, 0x9201e8][R.edx >>> 0]; continue; // 92016a: jmp dword ptr [edx*4 + 0x920248]
      case 0x920171:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x1); // 920171: mov byte ptr [esp + 0xc], 1
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 920176: mov byte ptr [eax + 0x74], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 920179: mov dl, byte ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92017d: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 920181: mov byte ptr [eax + 0x73], dl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 920184: mov byte ptr [eax + 0x75], cl
        return R.ret(5); // 920187: ret 0x14
      case 0x92018a:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x3); // 92018a: mov byte ptr [esp + 0xc], 3
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 92018f: mov byte ptr [eax + 0x74], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 920192: mov dl, byte ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 920196: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 92019a: mov byte ptr [eax + 0x73], dl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 92019d: mov byte ptr [eax + 0x75], cl
        return R.ret(5); // 9201a0: ret 0x14
      case 0x9201a3:
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x8); // 9201a3: mov byte ptr [esp + 0xc], 8
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9201a8: mov byte ptr [eax + 0x74], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9201ab: mov dl, byte ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9201af: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 9201b3: mov byte ptr [eax + 0x73], dl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9201b6: mov byte ptr [eax + 0x75], cl
        return R.ret(5); // 9201b9: ret 0x14
      case 0x9201bc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9201bc: mov dl, byte ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 9201c0: mov cl, 7
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9201c2: mov byte ptr [eax + 0x74], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9201c5: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 9201c9: mov byte ptr [eax + 0x73], dl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9201cc: mov byte ptr [eax + 0x75], cl
        return R.ret(5); // 9201cf: ret 0x14
      case 0x9201d2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9201d2: mov dl, byte ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 9201d6: mov cl, 9
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9201d8: mov byte ptr [eax + 0x74], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9201db: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 9201df: mov byte ptr [eax + 0x73], dl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9201e2: mov byte ptr [eax + 0x75], cl
        return R.ret(5); // 9201e5: ret 0x14
      case 0x9201e8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9201e8: mov dl, byte ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 9201ec: mov cl, 0xb
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9201ee: mov byte ptr [eax + 0x74], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9201f1: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 9201f5: mov byte ptr [eax + 0x73], dl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9201f8: mov byte ptr [eax + 0x75], cl
        return R.ret(5); // 9201fb: ret 0x14
      case 0x9201fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9201fe: mov cl, byte ptr [esp + 0x10]
        pc = 0x920202; continue;
      case 0x920202:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 920202: mov dl, byte ptr [esp + 0xc]
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 920206: mov byte ptr [eax + 0x74], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 920209: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 92020d: mov byte ptr [eax + 0x73], dl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 920210: mov byte ptr [eax + 0x75], cl
        return R.ret(5); // 920213: ret 0x14
      default: throw new Error(`f_9200e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
