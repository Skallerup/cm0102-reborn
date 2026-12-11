// 0x539b90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945e40=4c, 945e80=4c, 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_539b90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x539b90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x539b90:
        R.push((R.ecx >>> 0)); // 539b90: push ecx
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 539b91: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 539b95: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 539b96: or bl, 0xff
        R.push((R.esi >>> 0)); // 539b99: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 539b9a: test eax, eax
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0x0); // 539b9c: mov dword ptr [esp + 8], 0
        if (R.zf) { pc = 0x539c24; continue; } // 539ba4: je 0x539c24
        pc = 0x539ba6; continue;
      case 0x539ba6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 539ba6: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 539ba8: mov ecx, dword ptr [0xae2338]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 539bae: lea eax, [eax + eax*8]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 539bb1: lea ecx, [ecx + eax*4]
        R.eax = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 539bb4: mov eax, dword ptr [ecx + 0x18]
        R.sub((R.eax >>> 0), 0xf, 32); // 539bb7: cmp eax, 0xf
        if (R.cLE) { pc = 0x539c24; continue; } // 539bba: jle 0x539c24
        pc = 0x539bbc; continue;
      case 0x539bbc:
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 539bbc: mov esi, dword ptr [ecx]
        R.push((R.ebp >>> 0)); // 539bbe: push ebp
        R.edx = R.eax < 0 ? -1 : 0; // 539bbf: cdq 
        R.push((R.edi >>> 0)); // 539bc0: push edi
        R.edi = ((R.eax >>> 0)) | 0; // 539bc1: mov edi, eax
        R.ebp = ((R.edx >>> 0)) | 0; // 539bc3: mov ebp, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3); // 539bc5: mov dword ptr [esp + 0x18], 3
        pc = 0x539bcd; continue;
      case 0x539bcd:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 539bcd: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 539bd2: cdq 
        R.push((R.ebp >>> 0)); // 539bd3: push ebp
        R.push((R.edi >>> 0)); // 539bd4: push edi
        R.push((R.edx >>> 0)); // 539bd5: push edx
        R.push((R.eax >>> 0)); // 539bd6: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 539bd7: call 0x945e40
        R.push(0x0); // 539bdc: push 0
        R.push(0x8000); // 539bde: push 0x8000
        R.push((R.edx >>> 0)); // 539be3: push edx
        R.push((R.eax >>> 0)); // 539be4: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 539be5: call 0x945e80
        R.edx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 539bea: mov edx, dword ptr [0xae23f0]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 539bf0: add eax, esi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 539bf2: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 539bf5: lea ecx, [ecx + ecx*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 4 + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539bf8: mov cl, byte ptr [edx + ecx*4 + 0x3b]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 539bfc: cmp cl, bl
        if (R.cLE) { pc = 0x539c06; continue; } // 539bfe: jle 0x539c06
        pc = 0x539c00; continue;
      case 0x539c00:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 539c00: mov bl, cl
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 539c02: mov dword ptr [esp + 0x10], eax
        pc = 0x539c06; continue;
      case 0x539c06:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 539c06: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 539c0a: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 539c0b: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x539bcd; continue; } // 539c0f: jne 0x539bcd
        pc = 0x539c11; continue;
      case 0x539c11:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 539c11: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 539c15: pop edi
        R.ebp = (R.pop()) | 0; // 539c16: pop ebp
        R.esi = (R.pop()) | 0; // 539c17: pop esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 539c18: lea eax, [eax + eax*2]
        R.ebx = (R.pop()) | 0; // 539c1b: pop ebx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 539c1c: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 539c1f: lea eax, [edx + eax*4]
        R.ecx = (R.pop()) | 0; // 539c22: pop ecx
        return R.ret(0); // 539c23: ret 
      case 0x539c24:
        R.esi = (R.m.u32(((0xae2398) | 0) >>> 0)) | 0; // 539c24: mov esi, dword ptr [0xae2398]
        R.sub((R.esi >>> 0), 0x7fff, 32); // 539c2a: cmp esi, 0x7fff
        if (R.cLE) { pc = 0x539c37; continue; } // 539c30: jle 0x539c37
        pc = 0x539c32; continue;
      case 0x539c32:
        R.esi = (0x7fff) | 0; // 539c32: mov esi, 0x7fff
        pc = 0x539c37; continue;
      case 0x539c37:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 539c37: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 539c3c: imul esi
        R.push(0x0); // 539c3e: push 0
        R.push(0x8000); // 539c40: push 0x8000
        R.push((R.edx >>> 0)); // 539c45: push edx
        R.push((R.eax >>> 0)); // 539c46: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 539c47: call 0x945e80
        R.edx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 539c4c: mov edx, dword ptr [0xae23f0]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 539c52: lea eax, [eax + eax*2]
        R.esi = (R.pop()) | 0; // 539c55: pop esi
        R.ebx = (R.pop()) | 0; // 539c56: pop ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 539c57: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 539c5a: lea eax, [edx + ecx*4]
        R.ecx = (R.pop()) | 0; // 539c5d: pop ecx
        return R.ret(0); // 539c5e: ret 
      default: throw new Error(`f_539b90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
