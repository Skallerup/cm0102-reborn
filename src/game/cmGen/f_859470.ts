// 0x859470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859470;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x859470:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 859470: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 859476: push ebx
        R.push((R.esi >>> 0)); // 859477: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 859478: mov esi, ecx
        R.push(0x18); // 85947a: push 0x18
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x2); // 85947c: mov byte ptr [esi + 8], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 859480: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 859485: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 859487: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 85948a: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85948c: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x8594f3; continue; } // 85948f: jne 0x8594f3
        pc = 0x859491; continue;
      case 0x859491:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 859491: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 859495: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 85949c: push eax
        R.push((R.ecx >>> 0)); // 85949d: push ecx
        R.push((R.ebx >>> 0)); // 85949e: push ebx
        R.push((R.ebx >>> 0)); // 85949f: push ebx
        R.push(0xa82ac8); // 8594a0: push 0xa82ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8594a5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8594aa: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8594ad: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 8594b1: lea eax, [esp + 0x108]
        R.push(0x54); // 8594b8: push 0x54
        R.push((R.edx >>> 0)); // 8594ba: push edx
        R.push((R.eax >>> 0)); // 8594bb: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8594bc: call 0x90d130
        R.push((R.eax >>> 0)); // 8594c1: push eax
        R.push(0x9870e8); // 8594c2: push 0x9870e8
        R.push(0xae24d0); // 8594c7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8594cc: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8594d1: push ebx
        R.push(0xae24d0); // 8594d2: push 0xae24d0
        R.push(0x9870e0); // 8594d7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8594dc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8594e1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8594e4: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 8594ea: pop esi
        R.ebx = (R.pop()) | 0; // 8594eb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8594ec: add esp, 0x200
        return R.ret(0); // 8594f2: ret 
      case 0x8594f3:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8594f3: mov cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, 0x16); // 8594f5: mov byte ptr [eax], 0x16
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8594f8: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x3); // 8594fb: mov byte ptr [eax + 2], 3
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x11); // 8594ff: mov byte ptr [eax + 3], 0x11
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 859503: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 859507: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85950a: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 85950d: add eax, 6
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 859510: or dl, 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0x16); // 859513: mov byte ptr [eax], 0x16
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 859516: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x4); // 859519: mov byte ptr [eax + 2], 4
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x14); // 85951d: mov byte ptr [eax + 3], 0x14
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x7); // 859521: mov byte ptr [eax + 4], 7
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 859525: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 859528: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x16); // 85952b: mov byte ptr [eax + 0xc], 0x16
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 85952f: add eax, 0xc
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 859532: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 859535: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xf); // 859538: mov byte ptr [eax + 3], 0xf
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xb); // 85953c: mov byte ptr [eax + 4], 0xb
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 859540: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 859543: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 859546: add eax, 0x12
        R.esi = (R.pop()) | 0; // 859549: pop esi
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85954a: mov byte ptr [eax + 4], bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85954d: mov byte ptr [eax + 5], bl
        R.m.w8(((R.eax) | 0) >>> 0, 0x16); // 859550: mov byte ptr [eax], 0x16
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 859553: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 859556: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1f); // 859559: mov byte ptr [eax + 3], 0x1f
        R.ebx = (R.pop()) | 0; // 85955d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85955e: add esp, 0x200
        return R.ret(0); // 859564: ret 
      default: throw new Error(`f_859470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
