// 0x7c2150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x7c2150, 0x7c2161, 0x7c2194, 0x7c21a6, 0x7c21ad, 0x7c21c3, 0x7c21da, 0x7c21f1, 0x7c2208, 0x7c221f, 0x7c2236, 0x7c224d, 0x7c2264, 0x7c227b, 0x7c2292, 0x7c22a9, 0x7c22c0, 0x7c22ca, 0x7c22ee, 0x7c22fb, 0x7c2322, 0x7c232c, 0x7c2350, 0x7c235a, 0x7c237e, 0x7c238b, 0x7c23b2, 0x7c23b9, 0x7c23f1, 0x7c2415, 0x7c241b, 0x7c242b, 0x7c2430, 0x7c2475, 0x7c24a5, 0x7c24af, 0x7c24d3, 0x7c24e0, 0x7c250e, 0x7c253c]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6]);
function f_7c2150_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 7c2150
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c2150: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 7c2154: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 7c215a: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c215b: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c215d: cmp eax, ebx
        if (!R.zf) { pc = 2; continue; } // 7c215f: jne 0x7c2194
        pc = 1; continue;
      case 1: // 7c2161
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7c2161: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7c2165: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 7c216c: push eax
        R.push((R.ecx >>> 0)); // 7c216d: push ecx
        R.push((R.ebx >>> 0)); // 7c216e: push ebx
        R.push((R.ebx >>> 0)); // 7c216f: push ebx
        R.push(0xa78310); // 7c2170: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c2175: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c217a: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7c217d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7c2181: lea eax, [esp + 0x10c]
        R.push(0x6d9); // 7c2188: push 0x6d9
        R.push((R.edx >>> 0)); // 7c218d: push edx
        R.push((R.eax >>> 0)); // 7c218e: push eax
        pc = 38; continue; // 7c218f: jmp 0x7c250e
      case 2: // 7c2194
        R.ecx = (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) << 24 >> 24)) | 0; // 7c2194: movsx ecx, byte ptr [esp + 0x214]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c219c: dec ecx
        R.sub((R.ecx >>> 0), 0x15, 32); // 7c219d: cmp ecx, 0x15
        if (!R.cBE) { pc = 37; continue; } // 7c21a0: ja 0x7c24e0
        pc = 3; continue;
      case 3: // 7c21a6
        pc = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 18, 20, 22, 24, 16, 26, 37, 29, 34, 36][R.ecx >>> 0] ?? -2; continue; // 7c21a6: jmp dword ptr [ecx*4 + 0x7c254c]
      case 4: // 7c21ad
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c21ad: xor ecx, ecx
        R.ebx = (R.pop()) | 0; // 7c21af: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c21b0: mov cl, byte ptr [eax]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 7c21b2: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c21b6: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c21ba: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c21c0: ret 0xc
      case 5: // 7c21c3
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c21c3: xor edx, edx
        R.ebx = (R.pop()) | 0; // 7c21c5: pop ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c21c6: mov dl, byte ptr [eax + 2]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 7c21c9: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c21cd: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c21d1: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c21d7: ret 0xc
      case 6: // 7c21da
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c21da: xor ecx, ecx
        R.ebx = (R.pop()) | 0; // 7c21dc: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c21dd: mov cl, byte ptr [eax + 3]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 7c21e0: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c21e4: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c21e8: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c21ee: ret 0xc
      default: return pc;
    }
  }
}
function f_7c2150_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 7: // 7c21f1
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c21f1: xor edx, edx
        R.ebx = (R.pop()) | 0; // 7c21f3: pop ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c21f4: mov dl, byte ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 7c21f7: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c21fb: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c21ff: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c2205: ret 0xc
      case 8: // 7c2208
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2208: xor ecx, ecx
        R.ebx = (R.pop()) | 0; // 7c220a: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c220b: mov cl, byte ptr [eax + 6]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 7c220e: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c2212: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c2216: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c221c: ret 0xc
      case 9: // 7c221f
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c221f: xor edx, edx
        R.ebx = (R.pop()) | 0; // 7c2221: pop ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2222: mov dl, byte ptr [eax + 7]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 7c2225: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c2229: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c222d: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c2233: ret 0xc
      case 10: // 7c2236
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2236: xor ecx, ecx
        R.ebx = (R.pop()) | 0; // 7c2238: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2239: mov cl, byte ptr [eax + 8]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 7c223c: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c2240: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c2244: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c224a: ret 0xc
      case 11: // 7c224d
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c224d: xor edx, edx
        R.ebx = (R.pop()) | 0; // 7c224f: pop ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2250: mov dl, byte ptr [eax + 9]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 7c2253: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c2257: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c225b: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c2261: ret 0xc
      case 12: // 7c2264
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2264: xor ecx, ecx
        R.ebx = (R.pop()) | 0; // 7c2266: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2267: mov cl, byte ptr [eax + 0xa]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 7c226a: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c226e: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c2272: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c2278: ret 0xc
      case 13: // 7c227b
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c227b: xor edx, edx
        R.ebx = (R.pop()) | 0; // 7c227d: pop ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c227e: mov dl, byte ptr [eax + 0xb]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 7c2281: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c2285: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c2289: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c228f: ret 0xc
      default: return pc;
    }
  }
}
function f_7c2150_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 14: // 7c2292
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c2292: xor ecx, ecx
        R.ebx = (R.pop()) | 0; // 7c2294: pop ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2295: mov cl, byte ptr [eax + 0xc]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 7c2298: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c229c: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c22a0: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c22a6: ret 0xc
      case 15: // 7c22a9
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c22a9: xor edx, edx
        R.ebx = (R.pop()) | 0; // 7c22ab: pop ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c22ac: mov dl, byte ptr [eax + 0xd]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 7c22af: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c22b3: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c22b7: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c22bd: ret 0xc
      case 16: // 7c22c0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c22c0: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7c22c2: cmp cl, bl
        if (R.zf) { pc = 39; continue; } // 7c22c4: je 0x7c253c
        pc = 17; continue;
      case 17: // 7c22ca
        R.eax = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c22ca: movsx eax, word ptr [eax + 0xe]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7c22ce: mov dword ptr [esp + 4], eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c22d2: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 7c22d8: fild dword ptr [esp + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7c22dc: mov dword ptr [esp + 4], ecx
        R.ebx = (R.pop()) | 0; // 7c22e0: pop ebx
        R.st[0] = R.st[0] / R.m.s32(((R.esp) | 0) >>> 0); // 7c22e1: fidiv dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c22e5: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c22eb: ret 0xc
      case 18: // 7c22ee
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c22ee: mov cx, word ptr [eax + 0x10]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7c22f2: cmp cx, bx
        if (R.cLE) { pc = 39; continue; } // 7c22f5: jle 0x7c253c
        pc = 19; continue;
      case 19: // 7c22fb
        R.edx = (((R.m.u16(((R.eax + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c22fb: movsx edx, word ptr [eax + 0x12]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7c22ff: mov dword ptr [esp + 4], edx
        R.ebx = (R.pop()) | 0; // 7c2303: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c2304: fild dword ptr [esp]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c2308: movsx eax, cx
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 7c230b: mov dword ptr [esp], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp) | 0) >>> 0); // 7c230f: fidiv dword ptr [esp]
        R.st[0] = R.st[0] * 100.0; // 7c2313: fmul dword ptr [0x968960]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c2319: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c231f: ret 0xc
      case 20: // 7c2322
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2322: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7c2324: cmp cl, bl
        if (R.cBE) { pc = 39; continue; } // 7c2326: jbe 0x7c253c
        pc = 21; continue;
      default: return pc;
    }
  }
}
function f_7c2150_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 21: // 7c232c
        R.edx = (((R.m.u16(((R.eax + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c232c: movsx edx, word ptr [eax + 0x14]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7c2330: mov dword ptr [esp + 4], edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2334: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 7c233a: fild dword ptr [esp + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7c233e: mov dword ptr [esp + 4], ecx
        R.ebx = (R.pop()) | 0; // 7c2342: pop ebx
        R.st[0] = R.st[0] / R.m.s32(((R.esp) | 0) >>> 0); // 7c2343: fidiv dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c2347: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c234d: ret 0xc
      case 22: // 7c2350
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2350: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7c2352: cmp cl, bl
        if (R.cBE) { pc = 39; continue; } // 7c2354: jbe 0x7c253c
        pc = 23; continue;
      case 23: // 7c235a
        R.eax = (((R.m.u16(((R.eax + 0x16) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c235a: movsx eax, word ptr [eax + 0x16]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7c235e: mov dword ptr [esp + 4], eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2362: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 7c2368: fild dword ptr [esp + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7c236c: mov dword ptr [esp + 4], ecx
        R.ebx = (R.pop()) | 0; // 7c2370: pop ebx
        R.st[0] = R.st[0] / R.m.s32(((R.esp) | 0) >>> 0); // 7c2371: fidiv dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c2375: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c237b: ret 0xc
      case 24: // 7c237e
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c237e: mov cx, word ptr [eax + 0x18]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7c2382: cmp cx, bx
        if (R.cLE) { pc = 39; continue; } // 7c2385: jle 0x7c253c
        pc = 25; continue;
      case 25: // 7c238b
        R.edx = (((R.m.u16(((R.eax + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c238b: movsx edx, word ptr [eax + 0x1a]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7c238f: mov dword ptr [esp + 4], edx
        R.ebx = (R.pop()) | 0; // 7c2393: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c2394: fild dword ptr [esp]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c2398: movsx eax, cx
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 7c239b: mov dword ptr [esp], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp) | 0) >>> 0); // 7c239f: fidiv dword ptr [esp]
        R.st[0] = R.st[0] * 100.0; // 7c23a3: fmul dword ptr [0x968960]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c23a9: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c23af: ret 0xc
      case 26: // 7c23b2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c23b2: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 7c23b4: cmp cl, 0x14
        if (!R.cf) { pc = 28; continue; } // 7c23b7: jae 0x7c23f1
        pc = 27; continue;
      case 27: // 7c23b9
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c23b9: and ecx, 0xff
        R.edx = (0x14) | 0; // 7c23bf: mov edx, 0x14
        R.eax = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c23c4: movsx eax, word ptr [eax + 0xe]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c23c8: sub edx, ecx
        R.ebx = (R.pop()) | 0; // 7c23ca: pop ebx
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 7c23cb: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c23cf: fild dword ptr [esp]
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 7c23d3: mov dword ptr [esp], eax
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x214) | 0)); // 7c23d7: fmul dword ptr [esp + 0x214]
        R.st[0] = R.st[0] + R.m.s32(((R.esp) | 0) >>> 0); // 7c23de: fiadd dword ptr [esp]
        R.st[0] = R.st[0] * 0.05000000074505806; // 7c23e2: fmul dword ptr [0x96d61c]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c23e8: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c23ee: ret 0xc
      default: return pc;
    }
  }
}
function f_7c2150_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 28: // 7c23f1
        R.edx = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c23f1: movsx edx, word ptr [eax + 0xe]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7c23f5: mov dword ptr [esp + 4], edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c23f9: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 7c23ff: fild dword ptr [esp + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7c2403: mov dword ptr [esp + 4], ecx
        R.ebx = (R.pop()) | 0; // 7c2407: pop ebx
        R.st[0] = R.st[0] / R.m.s32(((R.esp) | 0) >>> 0); // 7c2408: fidiv dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c240c: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c2412: ret 0xc
      case 29: // 7c2415
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2415: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7c2417: cmp cl, bl
        if (!R.zf) { pc = 31; continue; } // 7c2419: jne 0x7c242b
        pc = 30; continue;
      case 30: // 7c241b
        R.fpush(1.5); // 7c241b: fld dword ptr [0x96b004]
        R.ebx = (R.pop()) | 0; // 7c2421: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c2422: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c2428: ret 0xc
      case 31: // 7c242b
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 7c242b: cmp cl, 0x14
        if (!R.cf) { pc = 33; continue; } // 7c242e: jae 0x7c2475
        pc = 32; continue;
      case 32: // 7c2430
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2430: xor edx, edx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c2432: xor ebx, ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2434: mov dl, byte ptr [eax + 9]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2437: mov bl, byte ptr [eax + 0xa]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7c243a: shl edx, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c243c: and ecx, 0xff
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c2442: sub edx, ebx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c2444: add edx, ecx
        R.eax = (0x14) | 0; // 7c2446: mov eax, 0x14
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7c244b: mov dword ptr [esp + 4], edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c244f: sub eax, ecx
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 7c2451: fild dword ptr [esp + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7c2455: mov dword ptr [esp + 4], eax
        R.ebx = (R.pop()) | 0; // 7c2459: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c245a: fild dword ptr [esp]
        R.st[0] = R.st[0] * 1.5; // 7c245e: fmul qword ptr [0x968940]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7c2464: faddp st(1)
        R.st[0] = R.st[0] * 0.05000000074505806; // 7c2466: fmul dword ptr [0x96d61c]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c246c: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c2472: ret 0xc
      default: return pc;
    }
  }
}
function f_7c2150_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 33: // 7c2475
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c2475: xor edx, edx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c2477: xor ebx, ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2479: mov dl, byte ptr [eax + 9]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c247c: mov bl, byte ptr [eax + 0xa]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7c247f: shl edx, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2481: and ecx, 0xff
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c2487: sub edx, ebx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c2489: add edx, ecx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 7c248b: mov dword ptr [esp + 8], ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7c248f: mov dword ptr [esp + 4], edx
        R.ebx = (R.pop()) | 0; // 7c2493: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 7c2494: fild dword ptr [esp]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x4) | 0) >>> 0); // 7c2498: fidiv dword ptr [esp + 4]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c249c: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c24a2: ret 0xc
      case 34: // 7c24a5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c24a5: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7c24a7: cmp cl, bl
        if (R.cBE) { pc = 39; continue; } // 7c24a9: jbe 0x7c253c
        pc = 35; continue;
      case 35: // 7c24af
        R.eax = (((R.m.u16(((R.eax + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c24af: movsx eax, word ptr [eax + 0x18]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7c24b3: mov dword ptr [esp + 8], eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c24b7: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 7c24bd: fild dword ptr [esp + 8]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 7c24c1: mov dword ptr [esp + 8], ecx
        R.ebx = (R.pop()) | 0; // 7c24c5: pop ebx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x4) | 0) >>> 0); // 7c24c6: fidiv dword ptr [esp + 4]
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c24ca: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c24d0: ret 0xc
      case 36: // 7c24d3
        R.fpush(R.m.s32(((R.eax + 0x1c) | 0) >>> 0)); // 7c24d3: fild dword ptr [eax + 0x1c]
        R.ebx = (R.pop()) | 0; // 7c24d6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c24d7: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c24dd: ret 0xc
      case 37: // 7c24e0
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7c24e0: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7c24e7: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 7c24eb: push ecx
        R.push((R.edx >>> 0)); // 7c24ec: push edx
        R.push((R.ebx >>> 0)); // 7c24ed: push ebx
        R.push((R.ebx >>> 0)); // 7c24ee: push ebx
        R.push(0xa78310); // 7c24ef: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c24f4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c24f9: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7c24fc: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7c2503: lea ecx, [esp + 0xc]
        R.push(0x7ab); // 7c2507: push 0x7ab
        R.push((R.eax >>> 0)); // 7c250c: push eax
        R.push((R.ecx >>> 0)); // 7c250d: push ecx
        pc = 38; continue;
      default: return pc;
    }
  }
}
function f_7c2150_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 38: // 7c250e
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c250e: call 0x90d130
        R.push((R.eax >>> 0)); // 7c2513: push eax
        R.push(0x9870e8); // 7c2514: push 0x9870e8
        R.push(0xae24d0); // 7c2519: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c251e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7c2523: push ebx
        R.push(0xae24d0); // 7c2524: push 0xae24d0
        R.push(0x9870e0); // 7c2529: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c252e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c2533: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7c2536: mov dword ptr [0xb67a34], ebx
        pc = 39; continue;
      case 39: // 7c253c
        R.fpush(0.0); // 7c253c: fld dword ptr [0x968970]
        R.ebx = (R.pop()) | 0; // 7c2542: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 7c2543: add esp, 0x208
        R.rv = R.ret(3, true); return -1; // 7c2549: ret 0xc
      default: return pc;
    }
  }
}
export function f_7c2150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 40) throw new Error(`f_7c2150: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_7c2150_0(R, pc); break;
      case 1: np = f_7c2150_1(R, pc); break;
      case 2: np = f_7c2150_2(R, pc); break;
      case 3: np = f_7c2150_3(R, pc); break;
      case 4: np = f_7c2150_4(R, pc); break;
      case 5: np = f_7c2150_5(R, pc); break;
      case 6: np = f_7c2150_6(R, pc); break;
      default: throw new Error(`f_7c2150: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_7c2150: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_7c2150.shared = true;
