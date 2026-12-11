// 0x518500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_518500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x518500;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x518500:
        R.push(0xffffffff); // 518500: push -1
        R.push(0x9575bb); // 518502: push 0x9575bb
        R.eax = (0) | 0; // 518507: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 51850d: push eax
        /* fs */ // 51850e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 518515: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 51851b: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 518522: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 518529: push ebx
        R.push((R.esi >>> 0)); // 51852a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 51852b: mov esi, ecx
        R.push((R.eax >>> 0)); // 51852d: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 51852e: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 518535: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 51853c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 51853d: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 518544: push edx
        R.push((R.eax >>> 0)); // 518545: push eax
        R.push((R.ecx >>> 0)); // 518546: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 518547: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 518549: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 51854d: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 518552: xor ebx, ebx
        R.push(0xc); // 518554: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 518556: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969394); // 51855d: mov dword ptr [esi], 0x969394
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 518563: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 518567: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 51856c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 51856f: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 518571: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x5185d1; continue; } // 518574: jne 0x5185d1
        pc = 0x518576; continue;
      case 0x518576:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 518576: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 51857a: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 518581: push edx
        R.push((R.eax >>> 0)); // 518582: push eax
        R.push((R.ebx >>> 0)); // 518583: push ebx
        R.push((R.ebx >>> 0)); // 518584: push ebx
        R.push(0x9b5570); // 518585: push 0x9b5570
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51858a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51858f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 518592: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 518596: lea edx, [esp + 0x10c]
        R.push(0x4e); // 51859d: push 0x4e
        R.push((R.ecx >>> 0)); // 51859f: push ecx
        R.push((R.edx >>> 0)); // 5185a0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5185a1: call 0x90d130
        R.push((R.eax >>> 0)); // 5185a6: push eax
        R.push(0x9870e8); // 5185a7: push 0x9870e8
        R.push(0xae24d0); // 5185ac: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5185b1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5185b6: push ebx
        R.push(0xae24d0); // 5185b7: push 0xae24d0
        R.push(0x9870e0); // 5185bc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5185c1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5185c6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5185c9: mov dword ptr [0xb67a34], ebx
        pc = 0x518603; continue; // 5185cf: jmp 0x518603
      case 0x5185d1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5185d1: or cl, 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5185d4: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5185d7: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5185da: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1); // 5185dd: mov byte ptr [eax + 3], 1
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 5185e1: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 5185e5: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5185e9: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5185ec: add eax, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0x5); // 5185ef: mov byte ptr [eax], 5
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5185f2: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5185f5: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1e); // 5185f8: mov byte ptr [eax + 3], 0x1e
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x2); // 5185fc: mov byte ptr [eax + 4], 2
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 518600: mov byte ptr [eax + 5], bl
        pc = 0x518603; continue;
      case 0x518603:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 518603: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.esi >>> 0)) | 0; // 51860a: mov eax, esi
        R.esi = (R.pop()) | 0; // 51860c: pop esi
        R.ebx = (R.pop()) | 0; // 51860d: pop ebx
        /* fs */ // 51860e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 518615: add esp, 0x210
        return R.ret(5); // 51861b: ret 0x14
      default: throw new Error(`f_518500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
