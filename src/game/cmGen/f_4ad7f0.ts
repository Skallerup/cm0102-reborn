// 0x4ad7f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a3250=2tc, 7e4920=2, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ad7f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ad7f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4ad7f0:
        R.push((R.esi >>> 0)); // 4ad7f0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4ad7f1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 4ad7f3: mov eax, dword ptr [esi + 0x19]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ad7f6: test eax, eax
        if (!R.zf) { pc = 0x4ad7fe; continue; } // 4ad7f8: jne 0x4ad7fe
        pc = 0x4ad7fa; continue;
      case 0x4ad7fa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ad7fa: xor eax, eax
        R.esi = (R.pop()) | 0; // 4ad7fc: pop esi
        return R.ret(0); // 4ad7fd: ret 
      case 0x4ad7fe:
        R.sub(R.m.u8(((R.esi + 0x25) | 0) >>> 0), 0x11, 8); // 4ad7fe: cmp byte ptr [esi + 0x25], 0x11
        if (R.zf) { pc = 0x4ad84e; continue; } // 4ad802: je 0x4ad84e
        pc = 0x4ad804; continue;
      case 0x4ad804:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ad804: mov cl, byte ptr [esi + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 4ad807: or al, 0xff
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4ad809: cmp cl, al
        if (R.zf) { pc = 0x4ad82d; continue; } // 4ad80b: je 0x4ad82d
        pc = 0x4ad80d; continue;
      case 0x4ad80d:
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ad80d: mov byte ptr [esi + 0x18], al
        R.m.w32(((0xadae10) | 0) >>> 0, (R.esi >>> 0)); // 4ad810: mov dword ptr [0xadae10], esi
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4ad816: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4ad819: mov ecx, dword ptr [esi + 0xc]
        R.push(0x4ad1a0); // 4ad81c: push 0x4ad1a0
        R.push(0x76); // 4ad821: push 0x76
        R.push((R.eax >>> 0)); // 4ad823: push eax
        R.push((R.ecx >>> 0)); // 4ad824: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4ad825: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4ad82a: add esp, 0x10
        pc = 0x4ad82d; continue;
      case 0x4ad82d:
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, 0x11); // 4ad82d: mov byte ptr [esi + 0x25], 0x11
        R.m.w32(((0xadae10) | 0) >>> 0, (R.esi >>> 0)); // 4ad831: mov dword ptr [0xadae10], esi
        R.edx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4ad837: mov edx, dword ptr [esi + 0x21]
        R.eax = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 4ad83a: mov eax, dword ptr [esi + 0x19]
        R.push(0x4ad250); // 4ad83d: push 0x4ad250
        R.push(0x2d); // 4ad842: push 0x2d
        R.push((R.edx >>> 0)); // 4ad844: push edx
        R.push((R.eax >>> 0)); // 4ad845: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4ad846: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4ad84b: add esp, 0x10
        pc = 0x4ad84e; continue;
      case 0x4ad84e:
        R.push((R.edi >>> 0)); // 4ad84e: push edi
        R.edi = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 4ad84f: mov edi, dword ptr [esi + 0x19]
        R.push(0x11); // 4ad852: push 0x11
        R.push((R.edi >>> 0)); // 4ad854: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 4ad855: mov ecx, esi
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 4ad857: call 0x4a3250
        R.m.wf32(((R.esi + 0x418) | 0) >>> 0, R.st[0]); R.fpop(); // 4ad85c: fstp dword ptr [esi + 0x418]
        R.push(0x1); // 4ad862: push 1
        R.push((R.edi >>> 0)); // 4ad864: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 4ad865: mov ecx, esi
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true }); // 4ad867: call 0x4a3250
        R.ftol(); // 4ad86c: call 0x945640
        R.m.w8(((R.esi + 0x434) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ad871: mov byte ptr [esi + 0x434], al
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4ad877: mov eax, dword ptr [edi + 4]
        R.ecx = (((R.esi + 0x41c) | 0)) | 0; // 4ad87a: lea ecx, [esi + 0x41c]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4ad880: lea edx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 4ad883: push ecx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4ad884: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4ad88a: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4ad88d: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 4ad890: lea edx, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 4ad893: push edx
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4ad894: call 0x7e4920
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 4ad899: mov eax, dword ptr [edi + 8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4ad89c: add esp, 8
        R.m.w32(((R.esi + 0x435) | 0) >>> 0, (R.eax >>> 0)); // 4ad89f: mov dword ptr [esi + 0x435], eax
        R.m.w16(((R.esi + 0x439) | 0) >>> 0, 0x0); // 4ad8a5: mov word ptr [esi + 0x439], 0
        R.edi = (R.pop()) | 0; // 4ad8ae: pop edi
        R.eax = (0x1) | 0; // 4ad8af: mov eax, 1
        R.esi = (R.pop()) | 0; // 4ad8b4: pop esi
        return R.ret(0); // 4ad8b5: ret 
      default: throw new Error(`f_4ad7f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
