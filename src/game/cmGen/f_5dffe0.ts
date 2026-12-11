// 0x5dffe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5dffe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5dffe0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5dffe0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5dffe0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5dffe6: push ebx
        R.push((R.esi >>> 0)); // 5dffe7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5dffe8: mov esi, ecx
        R.push(0x18); // 5dffea: push 0x18
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x2); // 5dffec: mov byte ptr [esi + 8], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5dfff0: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5dfff5: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5dfff7: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5dfffa: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5dfffc: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x5e0063; continue; } // 5dffff: jne 0x5e0063
        pc = 0x5e0001; continue;
      case 0x5e0001:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5e0001: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5e0005: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 5e000c: push eax
        R.push((R.ecx >>> 0)); // 5e000d: push ecx
        R.push((R.ebx >>> 0)); // 5e000e: push ebx
        R.push((R.ebx >>> 0)); // 5e000f: push ebx
        R.push(0x9cd538); // 5e0010: push 0x9cd538
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e0015: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e001a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5e001d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5e0021: lea eax, [esp + 0x108]
        R.push(0x4d); // 5e0028: push 0x4d
        R.push((R.edx >>> 0)); // 5e002a: push edx
        R.push((R.eax >>> 0)); // 5e002b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e002c: call 0x90d130
        R.push((R.eax >>> 0)); // 5e0031: push eax
        R.push(0x9870e8); // 5e0032: push 0x9870e8
        R.push(0xae24d0); // 5e0037: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e003c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5e0041: push ebx
        R.push(0xae24d0); // 5e0042: push 0xae24d0
        R.push(0x9870e0); // 5e0047: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e004c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e0051: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5e0054: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 5e005a: pop esi
        R.ebx = (R.pop()) | 0; // 5e005b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e005c: add esp, 0x200
        return R.ret(0); // 5e0062: ret 
      case 0x5e0063:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5e0063: or dl, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5e0066: mov cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, 0xa); // 5e0068: mov byte ptr [eax], 0xa
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e006b: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e006e: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e0071: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x6); // 5e0074: mov byte ptr [eax + 4], 6
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e0078: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e007b: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0xa); // 5e007e: mov byte ptr [eax + 6], 0xa
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5e0082: add eax, 6
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0085: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e0088: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xf); // 5e008b: mov byte ptr [eax + 3], 0xf
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x7); // 5e008f: mov byte ptr [eax + 4], 7
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e0093: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e0096: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 5e0099: add eax, 0xc
        R.m.w8(((R.eax) | 0) >>> 0, 0xa); // 5e009c: mov byte ptr [eax], 0xa
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e009f: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e00a2: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e00a5: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x6); // 5e00a8: mov byte ptr [eax + 4], 6
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e00ac: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e00af: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e00b2: mov byte ptr [eax + 0x16], bl
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 5e00b5: add eax, 0x12
        R.esi = (R.pop()) | 0; // 5e00b8: pop esi
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e00b9: mov byte ptr [eax + 5], bl
        R.m.w8(((R.eax) | 0) >>> 0, 0xa); // 5e00bc: mov byte ptr [eax], 0xa
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e00bf: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e00c2: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xf); // 5e00c5: mov byte ptr [eax + 3], 0xf
        R.ebx = (R.pop()) | 0; // 5e00c9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e00ca: add esp, 0x200
        return R.ret(0); // 5e00d0: ret 
      default: throw new Error(`f_5dffe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
