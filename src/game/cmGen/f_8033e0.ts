// 0x8033e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 564080=3c, 5e8290=9, 77ac30=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8033e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8033e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8033e0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8033e0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 8033e6: push ebx
        R.push((R.esi >>> 0)); // 8033e7: push esi
        R.push((R.edi >>> 0)); // 8033e8: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8033e9: mov edi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8033eb: xor ebx, ebx
        R.esi = (((R.edi + 0x37fe) | 0)) | 0; // 8033ed: lea esi, [edi + 0x37fe]
        R.m.w32(((R.edi + 0x3802) | 0) >>> 0, (R.ebx >>> 0)); // 8033f3: mov dword ptr [edi + 0x3802], ebx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8033f9: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8033fc: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 8033ff: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 803402: cmp ecx, edx
        if (R.cBE) { pc = 0x803464; continue; } // 803404: jbe 0x803464
        pc = 0x803406; continue;
      case 0x803406:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 803406: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 80340a: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 803411: push edx
        R.push((R.eax >>> 0)); // 803412: push eax
        R.push((R.ebx >>> 0)); // 803413: push ebx
        R.push((R.ebx >>> 0)); // 803414: push ebx
        R.push(0x9c3734); // 803415: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 80341a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 80341f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 803422: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 803426: lea edx, [esp + 0x10c]
        R.push(0x85); // 80342d: push 0x85
        R.push((R.ecx >>> 0)); // 803432: push ecx
        R.push((R.edx >>> 0)); // 803433: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 803434: call 0x90d130
        R.push((R.eax >>> 0)); // 803439: push eax
        R.push(0x9870e8); // 80343a: push 0x9870e8
        R.push(0xae24d0); // 80343f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 803444: call 0x944c9f
        R.push((R.ebx >>> 0)); // 803449: push ebx
        R.push(0xae24d0); // 80344a: push 0xae24d0
        R.push(0x9870e0); // 80344f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 803454: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 803459: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 80345c: mov dword ptr [0xb67a34], ebx
        pc = 0x803471; continue; // 803462: jmp 0x803471
      case 0x803464:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 803464: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x17); // 803466: mov byte ptr [ecx + eax], 0x17
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 80346a: mov eax, dword ptr [esi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 80346d: inc eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 80346e: mov dword ptr [esi + 4], eax
        pc = 0x803471; continue;
      case 0x803471:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 803471: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 803474: mov ecx, dword ptr [esi + 8]
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 803477: lea edx, [eax + 2]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 80347a: cmp edx, ecx
        if (R.cBE) { pc = 0x8034dc; continue; } // 80347c: jbe 0x8034dc
        pc = 0x80347e; continue;
      case 0x80347e:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 80347e: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 803485: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 803489: push eax
        R.push((R.ecx >>> 0)); // 80348a: push ecx
        R.push((R.ebx >>> 0)); // 80348b: push ebx
        R.push((R.ebx >>> 0)); // 80348c: push ebx
        R.push(0x9c3734); // 80348d: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 803492: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 803497: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 80349a: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8034a1: lea eax, [esp + 0xc]
        R.push(0x86); // 8034a5: push 0x86
        R.push((R.edx >>> 0)); // 8034aa: push edx
        R.push((R.eax >>> 0)); // 8034ab: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8034ac: call 0x90d130
        R.push((R.eax >>> 0)); // 8034b1: push eax
        R.push(0x9870e8); // 8034b2: push 0x9870e8
        R.push(0xae24d0); // 8034b7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8034bc: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8034c1: push ebx
        R.push(0xae24d0); // 8034c2: push 0xae24d0
        R.push(0x9870e0); // 8034c7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8034cc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8034d1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8034d4: mov dword ptr [0xb67a34], ebx
        pc = 0x8034f3; continue; // 8034da: jmp 0x8034f3
      case 0x8034dc:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8034dc: mov ecx, dword ptr [esi]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x210) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8034de: mov dx, word ptr [esp + 0x210]
        R.m.w16(((R.ecx + R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8034e6: mov word ptr [ecx + eax], dx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8034ea: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 8034ed: add eax, 2
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8034f0: mov dword ptr [esi + 4], eax
        pc = 0x8034f3; continue;
      case 0x8034f3:
        R.eax = (((R.m.u16(((R.edi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 8034f3: movsx eax, word ptr [edi + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8034fa: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 8034fd: shl eax, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 803500: mov ax, word ptr [eax + edi + 0x7d4]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 803508: cmp ax, bx
        if (!R.zf) { pc = 0x80352d; continue; } // 80350b: jne 0x80352d
        pc = 0x80350d; continue;
      case 0x80350d:
        R.ecx = (R.m.u32(((R.edi + 0x3840) | 0) >>> 0)) | 0; // 80350d: mov ecx, dword ptr [edi + 0x3840]
        R.push((R.esi >>> 0)); // 803513: push esi
        R.push((R.ebx >>> 0)); // 803514: push ebx
        R.push((R.ecx >>> 0)); // 803515: push ecx
        R.ecx = (((R.edi + 0x3844) | 0)) | 0; // 803516: lea ecx, [edi + 0x3844]
        R.call(0x564080, { n: 3, thisEcx: false, calleeClean: true }); // 80351c: call 0x564080
        R.edi = (R.pop()) | 0; // 803521: pop edi
        R.esi = (R.pop()) | 0; // 803522: pop esi
        R.ebx = (R.pop()) | 0; // 803523: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 803524: add esp, 0x200
        return R.ret(1); // 80352a: ret 4
      case 0x80352d:
        R.ecx = (R.m.u32(((R.edi + 0x3802) | 0) >>> 0)) | 0; // 80352d: mov ecx, dword ptr [edi + 0x3802]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 803533: mov esi, dword ptr [esi]
        R.push((R.eax >>> 0)); // 803535: push eax
        R.push((R.ecx >>> 0)); // 803536: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x3840) | 0) >>> 0)) | 0; // 803537: mov ecx, dword ptr [edi + 0x3840]
        R.push((R.esi >>> 0)); // 80353d: push esi
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 80353e: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 803543: test eax, eax
        if (!R.zf) { pc = 0x8035a3; continue; } // 803545: jne 0x8035a3
        pc = 0x803547; continue;
      case 0x803547:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 803547: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 80354e: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 803552: push edx
        R.push((R.eax >>> 0)); // 803553: push eax
        R.push((R.ebx >>> 0)); // 803554: push ebx
        R.push((R.ebx >>> 0)); // 803555: push ebx
        R.push(0xa7ddbc); // 803556: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 80355b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 803560: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 803563: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 80356a: lea edx, [esp + 0xc]
        R.push(0xcd0); // 80356e: push 0xcd0
        R.push((R.ecx >>> 0)); // 803573: push ecx
        R.push((R.edx >>> 0)); // 803574: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 803575: call 0x90d130
        R.push((R.eax >>> 0)); // 80357a: push eax
        R.push(0x9870e8); // 80357b: push 0x9870e8
        R.push(0xae24d0); // 803580: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 803585: call 0x944c9f
        R.push((R.ebx >>> 0)); // 80358a: push ebx
        R.push(0xae24d0); // 80358b: push 0xae24d0
        R.push(0x9870e0); // 803590: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 803595: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 80359a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 80359d: mov dword ptr [0xb67a34], ebx
        pc = 0x8035a3; continue;
      case 0x8035a3:
        R.edi = (R.pop()) | 0; // 8035a3: pop edi
        R.esi = (R.pop()) | 0; // 8035a4: pop esi
        R.ebx = (R.pop()) | 0; // 8035a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8035a6: add esp, 0x200
        return R.ret(1); // 8035ac: ret 4
      default: throw new Error(`f_8033e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
