// 0x53a0e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945e40=4c, 945e80=4c, 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53a0e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53a0e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53a0e0:
        R.push((R.ecx >>> 0)); // 53a0e0: push ecx
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 53a0e1: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 53a0e5: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 53a0e6: or bl, 0xff
        R.push((R.esi >>> 0)); // 53a0e9: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53a0ea: test eax, eax
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0x0); // 53a0ec: mov dword ptr [esp + 8], 0
        if (R.zf) { pc = 0x53a175; continue; } // 53a0f4: je 0x53a175
        pc = 0x53a0f6; continue;
      case 0x53a0f6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 53a0f6: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 53a0f8: mov ecx, dword ptr [0xae2338]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 53a0fe: lea eax, [eax + eax*8]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 53a101: lea ecx, [ecx + eax*4]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 53a104: mov eax, dword ptr [ecx + 0x1c]
        R.sub((R.eax >>> 0), 0xa, 32); // 53a107: cmp eax, 0xa
        if (R.cLE) { pc = 0x53a175; continue; } // 53a10a: jle 0x53a175
        pc = 0x53a10c; continue;
      case 0x53a10c:
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 53a10c: mov esi, dword ptr [ecx + 4]
        R.push((R.ebp >>> 0)); // 53a10f: push ebp
        R.edx = R.eax < 0 ? -1 : 0; // 53a110: cdq 
        R.push((R.edi >>> 0)); // 53a111: push edi
        R.edi = ((R.eax >>> 0)) | 0; // 53a112: mov edi, eax
        R.ebp = ((R.edx >>> 0)) | 0; // 53a114: mov ebp, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3); // 53a116: mov dword ptr [esp + 0x18], 3
        pc = 0x53a11e; continue;
      case 0x53a11e:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a11e: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 53a123: cdq 
        R.push((R.ebp >>> 0)); // 53a124: push ebp
        R.push((R.edi >>> 0)); // 53a125: push edi
        R.push((R.edx >>> 0)); // 53a126: push edx
        R.push((R.eax >>> 0)); // 53a127: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 53a128: call 0x945e40
        R.push(0x0); // 53a12d: push 0
        R.push(0x8000); // 53a12f: push 0x8000
        R.push((R.edx >>> 0)); // 53a134: push edx
        R.push((R.eax >>> 0)); // 53a135: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a136: call 0x945e80
        R.edx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 53a13b: mov edx, dword ptr [0xae23f4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 53a141: add eax, esi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 53a143: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 53a146: lea ecx, [ecx + ecx*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 4 + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53a149: mov cl, byte ptr [edx + ecx*4 + 0x3b]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 53a14d: cmp cl, bl
        if (R.cLE) { pc = 0x53a157; continue; } // 53a14f: jle 0x53a157
        pc = 0x53a151; continue;
      case 0x53a151:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 53a151: mov bl, cl
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 53a153: mov dword ptr [esp + 0x10], eax
        pc = 0x53a157; continue;
      case 0x53a157:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 53a157: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 53a15b: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 53a15c: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x53a11e; continue; } // 53a160: jne 0x53a11e
        pc = 0x53a162; continue;
      case 0x53a162:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53a162: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 53a166: pop edi
        R.ebp = (R.pop()) | 0; // 53a167: pop ebp
        R.esi = (R.pop()) | 0; // 53a168: pop esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a169: lea eax, [eax + eax*2]
        R.ebx = (R.pop()) | 0; // 53a16c: pop ebx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 53a16d: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 53a170: lea eax, [edx + eax*4]
        R.ecx = (R.pop()) | 0; // 53a173: pop ecx
        return R.ret(0); // 53a174: ret 
      case 0x53a175:
        R.esi = (R.m.u32(((0xae239c) | 0) >>> 0)) | 0; // 53a175: mov esi, dword ptr [0xae239c]
        R.sub((R.esi >>> 0), 0x7fff, 32); // 53a17b: cmp esi, 0x7fff
        if (R.cLE) { pc = 0x53a188; continue; } // 53a181: jle 0x53a188
        pc = 0x53a183; continue;
      case 0x53a183:
        R.esi = (0x7fff) | 0; // 53a183: mov esi, 0x7fff
        pc = 0x53a188; continue;
      case 0x53a188:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 53a188: call 0x946a04
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 53a18d: imul esi
        R.push(0x0); // 53a18f: push 0
        R.push(0x8000); // 53a191: push 0x8000
        R.push((R.edx >>> 0)); // 53a196: push edx
        R.push((R.eax >>> 0)); // 53a197: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 53a198: call 0x945e80
        R.edx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 53a19d: mov edx, dword ptr [0xae23f4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53a1a3: lea eax, [eax + eax*2]
        R.esi = (R.pop()) | 0; // 53a1a6: pop esi
        R.ebx = (R.pop()) | 0; // 53a1a7: pop ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 53a1a8: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 53a1ab: lea eax, [edx + ecx*4]
        R.ecx = (R.pop()) | 0; // 53a1ae: pop ecx
        return R.ret(0); // 53a1af: ret 
      default: throw new Error(`f_53a0e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
