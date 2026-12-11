// 0x7293f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 729820=3tc, 729ff0=3c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7293f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7293f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7293f0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7293f0: sub esp, 0x200
        R.push((R.ebp >>> 0)); // 7293f6: push ebp
        R.push((R.esi >>> 0)); // 7293f7: push esi
        R.esi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7293f8: mov esi, dword ptr [esp + 0x20c]
        R.push((R.edi >>> 0)); // 7293ff: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 729400: test esi, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 729402: mov ebp, ecx
        if (!R.zf) { pc = 0x729436; continue; } // 729404: jne 0x729436
        pc = 0x729406; continue;
      case 0x729406:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 729406: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 72940a: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 729411: push eax
        R.push((R.ecx >>> 0)); // 729412: push ecx
        R.push((R.esi >>> 0)); // 729413: push esi
        R.push((R.esi >>> 0)); // 729414: push esi
        R.push(0xa17ba0); // 729415: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 72941a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72941f: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 729422: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 729426: lea eax, [esp + 0x10c]
        R.push(0xad); // 72942d: push 0xad
        R.push((R.edx >>> 0)); // 729432: push edx
        R.push((R.eax >>> 0)); // 729433: push eax
        pc = 0x72946f; continue; // 729434: jmp 0x72946f
      case 0x729436:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 729436: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 72943d: test edi, edi
        if (!R.zf) { pc = 0x7294b0; continue; } // 72943f: jne 0x7294b0
        pc = 0x729441; continue;
      case 0x729441:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 729441: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 729448: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 72944c: push ecx
        R.push((R.edx >>> 0)); // 72944d: push edx
        R.push((R.edi >>> 0)); // 72944e: push edi
        R.push((R.edi >>> 0)); // 72944f: push edi
        R.push(0xa17ba0); // 729450: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 729455: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72945a: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 72945d: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 729464: lea ecx, [esp + 0xc]
        R.push(0xb5); // 729468: push 0xb5
        R.push((R.eax >>> 0)); // 72946d: push eax
        R.push((R.ecx >>> 0)); // 72946e: push ecx
        pc = 0x72946f; continue;
      case 0x72946f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 72946f: call 0x90d130
        R.push((R.eax >>> 0)); // 729474: push eax
        R.push(0x9870e8); // 729475: push 0x9870e8
        R.push(0xae24d0); // 72947a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 72947f: call 0x944c9f
        R.push(0x0); // 729484: push 0
        R.push(0xae24d0); // 729486: push 0xae24d0
        R.push(0x9870e0); // 72948b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 729490: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 729495: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 729498: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7294a2: xor eax, eax
        R.edi = (R.pop()) | 0; // 7294a4: pop edi
        R.esi = (R.pop()) | 0; // 7294a5: pop esi
        R.ebp = (R.pop()) | 0; // 7294a6: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7294a7: add esp, 0x200
        return R.ret(2); // 7294ad: ret 8
      case 0x7294b0:
        R.push(0x0); // 7294b0: push 0
        R.push((R.edi >>> 0)); // 7294b2: push edi
        R.push((R.esi >>> 0)); // 7294b3: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 7294b4: mov ecx, ebp
        R.call(0x729ff0, { n: 3, thisEcx: false, calleeClean: true }); // 7294b6: call 0x729ff0
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 7294bb: mov eax, dword ptr [esi + 0x4792]
        R.ecx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7294c1: mov ecx, dword ptr [0x9cf684]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7294c7: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7294c9: cmp edx, ecx
        if (!R.zf) { pc = 0x7294d4; continue; } // 7294cb: jne 0x7294d4
        pc = 0x7294cd; continue;
      case 0x7294cd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7294cd: mov cl, byte ptr [edi + 0x4c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7294d0: test cl, cl
        if (!R.zf) { pc = 0x7294e4; continue; } // 7294d2: jne 0x7294e4
        pc = 0x7294d4; continue;
      case 0x7294d4:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 7294d4: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.ecx >>> 0)); // 7294da: push ecx
        R.push((R.edi >>> 0)); // 7294db: push edi
        R.push((R.eax >>> 0)); // 7294dc: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 7294dd: mov ecx, ebp
        R.call(0x729820, { n: 3, thisEcx: true, calleeClean: true }); // 7294df: call 0x729820
        pc = 0x7294e4; continue;
      case 0x7294e4:
        R.edi = (R.pop()) | 0; // 7294e4: pop edi
        R.esi = (R.pop()) | 0; // 7294e5: pop esi
        R.eax = (0x1) | 0; // 7294e6: mov eax, 1
        R.ebp = (R.pop()) | 0; // 7294eb: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7294ec: add esp, 0x200
        return R.ret(2); // 7294f2: ret 8
      default: throw new Error(`f_7293f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
