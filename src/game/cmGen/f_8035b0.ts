// 0x8035b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 564080=3c, 5e8290=9, 77ac30=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8035b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8035b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8035b0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8035b0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 8035b6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8035b7: mov esi, ecx
        R.push((R.edi >>> 0)); // 8035b9: push edi
        R.edi = (((R.esi + 0x37fe) | 0)) | 0; // 8035ba: lea edi, [esi + 0x37fe]
        R.m.w32(((R.esi + 0x3802) | 0) >>> 0, 0x0); // 8035c0: mov dword ptr [esi + 0x3802], 0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8035ca: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8035cd: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 8035d0: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8035d3: cmp ecx, edx
        if (R.cBE) { pc = 0x80363c; continue; } // 8035d5: jbe 0x80363c
        pc = 0x8035d7; continue;
      case 0x8035d7:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8035d7: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 8035db: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 8035e2: push edx
        R.push((R.eax >>> 0)); // 8035e3: push eax
        R.push(0x0); // 8035e4: push 0
        R.push(0x0); // 8035e6: push 0
        R.push(0x9c3734); // 8035e8: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8035ed: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8035f2: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8035f5: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 8035f9: lea edx, [esp + 0x108]
        R.push(0x85); // 803600: push 0x85
        R.push((R.ecx >>> 0)); // 803605: push ecx
        R.push((R.edx >>> 0)); // 803606: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 803607: call 0x90d130
        R.push((R.eax >>> 0)); // 80360c: push eax
        R.push(0x9870e8); // 80360d: push 0x9870e8
        R.push(0xae24d0); // 803612: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 803617: call 0x944c9f
        R.push(0x0); // 80361c: push 0
        R.push(0xae24d0); // 80361e: push 0xae24d0
        R.push(0x9870e0); // 803623: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 803628: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 80362d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 803630: mov dword ptr [0xb67a34], 0
        pc = 0x803649; continue; // 80363a: jmp 0x803649
      case 0x80363c:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 80363c: mov ecx, dword ptr [edi]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x18); // 80363e: mov byte ptr [ecx + eax], 0x18
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 803642: mov eax, dword ptr [edi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 803645: inc eax
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 803646: mov dword ptr [edi + 4], eax
        pc = 0x803649; continue;
      case 0x803649:
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 803649: movsx eax, word ptr [esi + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 803650: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 803653: shl edx, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.esi + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 803656: mov ax, word ptr [edx + esi + 0x7d4]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 80365e: test ax, ax
        if (!R.zf) { pc = 0x803681; continue; } // 803661: jne 0x803681
        pc = 0x803663; continue;
      case 0x803663:
        R.eax = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 803663: mov eax, dword ptr [esi + 0x3840]
        R.push((R.edi >>> 0)); // 803669: push edi
        R.push(0x0); // 80366a: push 0
        R.push((R.eax >>> 0)); // 80366c: push eax
        R.ecx = (((R.esi + 0x3844) | 0)) | 0; // 80366d: lea ecx, [esi + 0x3844]
        R.call(0x564080, { n: 3, thisEcx: false, calleeClean: true }); // 803673: call 0x564080
        R.edi = (R.pop()) | 0; // 803678: pop edi
        R.esi = (R.pop()) | 0; // 803679: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 80367a: add esp, 0x200
        return R.ret(0); // 803680: ret 
      case 0x803681:
        R.ecx = (R.m.u32(((R.esi + 0x3802) | 0) >>> 0)) | 0; // 803681: mov ecx, dword ptr [esi + 0x3802]
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 803687: mov edi, dword ptr [edi]
        R.push((R.eax >>> 0)); // 803689: push eax
        R.push((R.ecx >>> 0)); // 80368a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 80368b: mov ecx, dword ptr [esi + 0x3840]
        R.push((R.edi >>> 0)); // 803691: push edi
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 803692: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 803697: test eax, eax
        if (!R.zf) { pc = 0x8036fc; continue; } // 803699: jne 0x8036fc
        pc = 0x80369b; continue;
      case 0x80369b:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 80369b: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8036a2: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 8036a6: push ecx
        R.push((R.edx >>> 0)); // 8036a7: push edx
        R.push((R.eax >>> 0)); // 8036a8: push eax
        R.push((R.eax >>> 0)); // 8036a9: push eax
        R.push(0xa7ddbc); // 8036aa: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8036af: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8036b4: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 8036b7: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8036be: lea ecx, [esp + 8]
        R.push(0xce7); // 8036c2: push 0xce7
        R.push((R.eax >>> 0)); // 8036c7: push eax
        R.push((R.ecx >>> 0)); // 8036c8: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8036c9: call 0x90d130
        R.push((R.eax >>> 0)); // 8036ce: push eax
        R.push(0x9870e8); // 8036cf: push 0x9870e8
        R.push(0xae24d0); // 8036d4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8036d9: call 0x944c9f
        R.push(0x0); // 8036de: push 0
        R.push(0xae24d0); // 8036e0: push 0xae24d0
        R.push(0x9870e0); // 8036e5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8036ea: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8036ef: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8036f2: mov dword ptr [0xb67a34], 0
        pc = 0x8036fc; continue;
      case 0x8036fc:
        R.edi = (R.pop()) | 0; // 8036fc: pop edi
        R.esi = (R.pop()) | 0; // 8036fd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8036fe: add esp, 0x200
        return R.ret(0); // 803704: ret 
      default: throw new Error(`f_8035b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
