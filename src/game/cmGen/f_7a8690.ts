// 0x7a8690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7a8780=1tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a8690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a8690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a8690:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7a8690: mov edx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 7a8694: push ebx
        R.push((R.esi >>> 0)); // 7a8695: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7a8696: mov esi, ecx
        R.push(0x7ae2a0); // 7a8698: push 0x7ae2a0
        R.push(0x1a); // 7a869d: push 0x1a
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a869f: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a86a2: mov ecx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 7a86a5: push eax
        R.push((R.ecx >>> 0)); // 7a86a6: push ecx
        R.push((R.edx >>> 0)); // 7a86a7: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 7a86a8: call 0x946464
        R.ecx = ((R.eax >>> 0)) | 0; // 7a86ad: mov ecx, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a86af: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a86b1: add esp, 0x14
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 7a86b4: cmp ecx, ebx
        if (R.zf) { pc = 0x7a876c; continue; } // 7a86b6: je 0x7a876c
        pc = 0x7a86bc; continue;
      case 0x7a86bc:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a86bc: mov eax, dword ptr [esi + 4]
        R.push((R.edi >>> 0)); // 7a86bf: push edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a86c0: sub ecx, eax
        R.eax = (0x4ec4ec4f) | 0; // 7a86c2: mov eax, 0x4ec4ec4f
        { const p = BigInt(R.eax >>> 0) * BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 7a86c7: mul ecx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a86c9: mov eax, dword ptr [esi + 8]
        R.edi = ((R.edx >>> 0)) | 0; // 7a86cc: mov edi, edx
        R.edi = (R.shr((R.edi >>> 0), 0x3, 32)) | 0; // 7a86ce: shr edi, 3
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7a86d1: dec eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7a86d2: cmp edi, eax
        if (!R.cL) { pc = 0x7a86fc; continue; } // 7a86d4: jge 0x7a86fc
        pc = 0x7a86d6; continue;
      case 0x7a86d6:
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 7a86d6: lea ecx, [edi + edi*2]
        R.push((R.ebp >>> 0)); // 7a86d9: push ebp
        R.ebp = (((R.edi + R.ecx * 4) | 0)) | 0; // 7a86da: lea ebp, [edi + ecx*4]
        R.ebp = (R.shl((R.ebp >>> 0), 0x1, 32)) | 0; // 7a86dd: shl ebp, 1
        pc = 0x7a86df; continue;
      case 0x7a86df:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a86df: mov eax, dword ptr [esi + 4]
        R.edx = (((R.eax + R.ebp + 0x1a) | 0)) | 0; // 7a86e2: lea edx, [eax + ebp + 0x1a]
        R.ecx = (((R.eax + R.ebp) | 0)) | 0; // 7a86e6: lea ecx, [eax + ebp]
        R.push((R.edx >>> 0)); // 7a86e9: push edx
        R.call(0x7a8780, { n: 1, thisEcx: true, calleeClean: true }); // 7a86ea: call 0x7a8780
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a86ef: mov eax, dword ptr [esi + 8]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a86f2: inc edi
        R.ebp = (R.add((R.ebp >>> 0), 0x1a, 32)) | 0; // 7a86f3: add ebp, 0x1a
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7a86f6: dec eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7a86f7: cmp edi, eax
        if (R.cL) { pc = 0x7a86df; continue; } // 7a86f9: jl 0x7a86df
        pc = 0x7a86fb; continue;
      case 0x7a86fb:
        R.ebp = (R.pop()) | 0; // 7a86fb: pop ebp
        pc = 0x7a86fc; continue;
      case 0x7a86fc:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a86fc: mov eax, dword ptr [esi + 8]
        R.edi = (R.pop()) | 0; // 7a86ff: pop edi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a8700: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7a8703: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a8706: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.eax + R.edx * 2 + -0x1a) | 0) >>> 0, 0xffffffff); // 7a8709: mov dword ptr [eax + edx*2 - 0x1a], 0xffffffff
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8711: mov eax, dword ptr [esi + 8]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a8714: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7a8717: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a871a: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + R.edx * 2 + -0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a871d: mov byte ptr [eax + edx*2 - 2], bl
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8721: mov eax, dword ptr [esi + 8]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a8724: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7a8727: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a872a: mov eax, dword ptr [esi + 4]
        R.m.w16(((R.eax + R.edx * 2 + -0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7a872d: mov word ptr [eax + edx*2 - 0x12], bx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8732: mov eax, dword ptr [esi + 8]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a8735: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7a8738: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a873b: mov eax, dword ptr [esi + 4]
        R.m.w16(((R.eax + R.edx * 2 + -0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7a873e: mov word ptr [eax + edx*2 - 0x10], bx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8743: mov eax, dword ptr [esi + 8]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a8746: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7a8749: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a874c: mov eax, dword ptr [esi + 4]
        R.m.w16(((R.eax + R.edx * 2 + -0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7a874f: mov word ptr [eax + edx*2 - 0xa], bx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8754: mov eax, dword ptr [esi + 8]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a8757: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7a875a: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a875d: mov eax, dword ptr [esi + 4]
        R.m.w16(((R.eax + R.edx * 2 + -0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7a8760: mov word ptr [eax + edx*2 - 8], bx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8765: mov eax, dword ptr [esi + 8]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7a8768: dec eax
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7a8769: mov dword ptr [esi + 8], eax
        pc = 0x7a876c; continue;
      case 0x7a876c:
        R.esi = (R.pop()) | 0; // 7a876c: pop esi
        R.ebx = (R.pop()) | 0; // 7a876d: pop ebx
        return R.ret(1); // 7a876e: ret 4
      default: throw new Error(`f_7a8690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
