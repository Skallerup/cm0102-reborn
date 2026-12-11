// 0x5fe8d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5fe700=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fe8d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fe8d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fe8d0:
        R.push((R.ecx >>> 0)); // 5fe8d0: push ecx
        R.push((R.ebx >>> 0)); // 5fe8d1: push ebx
        R.push((R.ebp >>> 0)); // 5fe8d2: push ebp
        R.push((R.esi >>> 0)); // 5fe8d3: push esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5fe8d4: xor ebx, ebx
        R.push((R.edi >>> 0)); // 5fe8d6: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 5fe8d7: mov ebp, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5fe8d9: xor esi, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x10); // 5fe8db: mov dword ptr [esp + 0x10], 0x10
        pc = 0x5fe8e3; continue;
      case 0x5fe8e3:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5fe8e3: mov eax, dword ptr [0xae2364]
        R.eax = (((R.ebx + R.eax + -0x10) | 0)) | 0; // 5fe8e8: lea eax, [ebx + eax - 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fe8ec: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5fe8ef: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fe8f2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5fe8f5: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fe8fa: mov cl, byte ptr [eax + edx*2 + 0x5f]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5fe8fe: lea eax, [eax + edx*2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5fe901: test cl, cl
        if (R.zf) { pc = 0x5fe930; continue; } // 5fe903: je 0x5fe930
        pc = 0x5fe905; continue;
      case 0x5fe905:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5fe905: mov ecx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 5fe908: push eax
        R.edx = (((R.esi + R.ecx + 0x9ad4) | 0)) | 0; // 5fe909: lea edx, [esi + ecx + 0x9ad4]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5fe910: mov ecx, ebp
        R.push((R.edx >>> 0)); // 5fe912: push edx
        R.call(0x5fe700, { n: 2, thisEcx: false, calleeClean: true }); // 5fe913: call 0x5fe700
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fe918: test eax, eax
        if (!R.zf) { pc = 0x5fe930; continue; } // 5fe91a: jne 0x5fe930
        pc = 0x5fe91c; continue;
      case 0x5fe91c:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5fe91c: mov edx, dword ptr [ebp]
        R.ecx = (0x13) | 0; // 5fe91f: mov ecx, 0x13
        R.edi = (((R.esi + R.edx + 0x9ad4) | 0)) | 0; // 5fe924: lea edi, [esi + edx + 0x9ad4]
        R.str('rep stosd'); // 5fe92b: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 5fe92d: stosw word ptr es:[edi], ax
        R.str('stosb'); // 5fe92f: stosb byte ptr es:[edi], al
        pc = 0x5fe930; continue;
      case 0x5fe930:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fe930: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5fe934: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0xa6ef, 32)) | 0; // 5fe935: add esi, 0xa6ef
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5fe93b: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5fe93c: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x5fe8e3; continue; } // 5fe940: jne 0x5fe8e3
        pc = 0x5fe942; continue;
      case 0x5fe942:
        R.edi = (R.pop()) | 0; // 5fe942: pop edi
        R.esi = (R.pop()) | 0; // 5fe943: pop esi
        R.ebp = (R.pop()) | 0; // 5fe944: pop ebp
        R.eax = (0x1) | 0; // 5fe945: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5fe94a: pop ebx
        R.ecx = (R.pop()) | 0; // 5fe94b: pop ecx
        return R.ret(0); // 5fe94c: ret 
      default: throw new Error(`f_5fe8d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
