// 0x93fa90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93e7d0=0, 944180=2, 9442c0=0, 944350=1, 9445d0=3, 947998=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93fa90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93fa90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93fa90:
        R.push((R.ebp >>> 0)); // 93fa90: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 93fa91: mov ebp, esp
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93fa93: mov eax, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 93fa96: push esi
        R.push((R.edi >>> 0)); // 93fa97: push edi
        R.push(0x0); // 93fa98: push 0
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 93fa9a: mov ecx, dword ptr [eax + 4]
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 93fa9d: add ecx, 0x10
        R.push((R.ecx >>> 0)); // 93faa0: push ecx
        R.call(0x947998, { n: 2, thisEcx: false, calleeClean: false }); // 93faa1: call 0x947998
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 93faa6: mov edx, dword ptr [ebp + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93faa9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93faac: test eax, eax
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 93faae: mov dword ptr [edx], eax
        if (!R.zf) { pc = 0x93fb5c; continue; } // 93fab0: jne 0x93fb5c
        pc = 0x93fab6; continue;
      case 0x93fab6:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93fab6: mov esi, dword ptr [ebp + 8]
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x5a1234a5, 32); // 93fab9: cmp dword ptr [esi], 0x5a1234a5
        if (!R.zf) { pc = 0x93facd; continue; } // 93fabf: jne 0x93facd
        pc = 0x93fac1; continue;
      case 0x93fac1:
        R.sub(R.m.u32(((R.esi + 0x5e9) | 0) >>> 0), 0xa5fedc5a, 32); // 93fac1: cmp dword ptr [esi + 0x5e9], 0xa5fedc5a
        if (R.zf) { pc = 0x93fade; continue; } // 93facb: je 0x93fade
        pc = 0x93facd; continue;
      case 0x93facd:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93facd: mov eax, dword ptr [esi + 4]
        R.push(0x2717); // 93fad0: push 0x2717
        R.push((R.eax >>> 0)); // 93fad5: push eax
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93fad6: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93fadb: add esp, 8
        pc = 0x93fade; continue;
      case 0x93fade:
        R.push(0x2); // 93fade: push 2
        R.push((R.esi >>> 0)); // 93fae0: push esi
        R.call(0x93e7d0, { n: 0, thisEcx: false, calleeClean: false }); // 93fae1: call 0x93e7d0
        R.ecx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93fae6: mov ecx, dword ptr [esi + 0x139]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93faec: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 93faef: mov edx, dword ptr [ecx + 0x38]
        R.push((R.edx >>> 0)); // 93faf2: push edx
        R.push((R.eax >>> 0)); // 93faf3: push eax
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 93faf4: call 0x9445d0
        R.ecx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93faf9: mov ecx, dword ptr [esi + 0x139]
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, 0x0); // 93faff: mov dword ptr [ecx + 0x38], 0
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 93fb06: mov edx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93fb09: mov eax, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 93fb0c: push edx
        R.push((R.eax >>> 0)); // 93fb0d: push eax
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 93fb0e: call 0x9445d0
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 93fb13: mov ecx, dword ptr [esi + 0x24]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93fb16: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 93fb19: push ecx
        R.push((R.edx >>> 0)); // 93fb1a: push edx
        R.call(0x9445d0, { n: 8, thisEcx: false, calleeClean: false }); // 93fb1b: call 0x9445d0
        R.edi = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 93fb20: mov edi, dword ptr [esi + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93fb23: add esp, 0x20
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93fb26: test edi, edi
        if (R.zf) { pc = 0x93fb42; continue; } // 93fb28: je 0x93fb42
        pc = 0x93fb2a; continue;
      case 0x93fb2a:
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 93fb2a: mov eax, dword ptr [edi + 0x10]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93fb2d: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 93fb2f: push eax
        R.push((R.ecx >>> 0)); // 93fb30: push ecx
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 93fb31: call 0x9445d0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93fb36: mov edx, dword ptr [edi]
        R.push((R.edi >>> 0)); // 93fb38: push edi
        R.push((R.edx >>> 0)); // 93fb39: push edx
        R.call(0x9445d0, { n: 4, thisEcx: false, calleeClean: false }); // 93fb3a: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93fb3f: add esp, 0x10
        pc = 0x93fb42; continue;
      case 0x93fb42:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93fb42: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 93fb45: push eax
        R.call(0x9442c0, { n: 0, thisEcx: false, calleeClean: false }); // 93fb46: call 0x9442c0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93fb4b: mov ecx, dword ptr [esi + 4]
        R.push((R.esi >>> 0)); // 93fb4e: push esi
        R.push((R.ecx >>> 0)); // 93fb4f: push ecx
        R.call(0x9445d0, { n: 3, thisEcx: false, calleeClean: false }); // 93fb50: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93fb55: add esp, 0xc
        R.edi = (R.pop()) | 0; // 93fb58: pop edi
        R.esi = (R.pop()) | 0; // 93fb59: pop esi
        R.ebp = (R.pop()) | 0; // 93fb5a: pop ebp
        return R.ret(0); // 93fb5b: ret 
      case 0x93fb5c:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93fb5c: mov edx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 93fb5f: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 93fb62: push eax
        R.call(0x944350, { n: 1, thisEcx: false, calleeClean: false }); // 93fb63: call 0x944350
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93fb68: add esp, 4
        R.edi = (R.pop()) | 0; // 93fb6b: pop edi
        R.esi = (R.pop()) | 0; // 93fb6c: pop esi
        R.ebp = (R.pop()) | 0; // 93fb6d: pop ebp
        return R.ret(0); // 93fb6e: ret 
      default: throw new Error(`f_93fa90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
