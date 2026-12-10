// 0x77a890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8ae2a0=0t, 8aec90=6tc, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_77a890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x77a890;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x77a890:
        R.push(0xffffffff); // 77a890: push -1
        R.push(0x95e08b); // 77a892: push 0x95e08b
        R.eax = (0) | 0; // 77a897: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 77a89d: push eax
        /* fs */ // 77a89e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x7d4, 32)) | 0; // 77a8a5: sub esp, 0x7d4
        R.push((R.ebx >>> 0)); // 77a8ab: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 77a8ac: mov ebx, ecx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 77a8ae: mov dword ptr [esp + 4], ebx
        R.eax = (R.m.u32(((R.ebx + 0xc3a5e) | 0) >>> 0)) | 0; // 77a8b2: mov eax, dword ptr [ebx + 0xc3a5e]
        R.m.w32(((R.esp + 0x7e0) | 0) >>> 0, 0x0); // 77a8b8: mov dword ptr [esp + 0x7e0], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77a8c3: test eax, eax
        if (R.zf) { pc = 0x77a937; continue; } // 77a8c5: je 0x77a937
        pc = 0x77a8c7; continue;
      case 0x77a8c7:
        R.push((R.esi >>> 0)); // 77a8c7: push esi
        R.push((R.edi >>> 0)); // 77a8c8: push edi
        R.edi = (0xa64980) | 0; // 77a8c9: mov edi, 0xa64980
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 77a8ce: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 77a8d1: xor eax, eax
        R.esi = (0xa64980) | 0; // 77a8d3: mov esi, 0xa64980
        R.str('repne scasb'); // 77a8d8: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 77a8da: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 77a8dc: dec ecx
        R.edi = (((R.esp + 0x10) | 0)) | 0; // 77a8dd: lea edi, [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 77a8e1: mov eax, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 77a8e3: shr ecx, 2
        R.str('rep movsd'); // 77a8e6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 77a8e8: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 77a8ea: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 77a8ec: and ecx, 3
        R.push((R.eax >>> 0)); // 77a8ef: push eax
        R.str('rep movsb'); // 77a8f0: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (0xa64980) | 0; // 77a8f2: mov edi, 0xa64980
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 77a8f7: or ecx, 0xffffffff
        R.str('repne scasb'); // 77a8fa: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 77a8fc: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 77a8fe: dec ecx
        R.esi = (((R.ebx + 0xc3c60) | 0)) | 0; // 77a8ff: lea esi, [ebx + 0xc3c60]
        R.push((R.eax >>> 0)); // 77a905: push eax
        R.push((R.eax >>> 0)); // 77a906: push eax
        R.edi = (((R.esp + R.ecx + 0x1c) | 0)) | 0; // 77a907: lea edi, [esp + ecx + 0x1c]
        R.ecx = (0xc) | 0; // 77a90b: mov ecx, 0xc
        R.str('rep movsd'); // 77a910: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 77a912: movsw word ptr es:[edi], word ptr [esi]
        R.edi = (0xa64980) | 0; // 77a914: mov edi, 0xa64980
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 77a919: or ecx, 0xffffffff
        R.str('repne scasb'); // 77a91c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 77a91e: not ecx
        R.ecx = (R.add((R.ecx >>> 0), 0x63, 32)) | 0; // 77a920: add ecx, 0x63
        R.push(0x1a0b); // 77a923: push 0x1a0b
        R.push((R.ecx >>> 0)); // 77a928: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 77a929: lea ecx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 77a92d: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 77a92e: mov ecx, ebx
        R.call(0x8aec90, { n: 6, thisEcx: true, calleeClean: true }); // 77a930: call 0x8aec90
        R.edi = (R.pop()) | 0; // 77a935: pop edi
        R.esi = (R.pop()) | 0; // 77a936: pop esi
        pc = 0x77a937; continue;
      case 0x77a937:
        R.ecx = ((R.ebx >>> 0)) | 0; // 77a937: mov ecx, ebx
        R.call(0x8ae2a0, { n: 0, thisEcx: true, calleeClean: false }); // 77a939: call 0x8ae2a0
        R.ecx = ((R.ebx >>> 0)) | 0; // 77a93e: mov ecx, ebx
        R.m.w32(((R.esp + 0x7e0) | 0) >>> 0, 0xffffffff); // 77a940: mov dword ptr [esp + 0x7e0], 0xffffffff
        R.call(0x8ae2a0, { n: 0, thisEcx: true, calleeClean: false }); // 77a94b: call 0x8ae2a0
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 77a950: mov ebx, dword ptr [ebx]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 77a952: test ebx, ebx
        if (R.zf) { pc = 0x77a95f; continue; } // 77a954: je 0x77a95f
        pc = 0x77a956; continue;
      case 0x77a956:
        R.push((R.ebx >>> 0)); // 77a956: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 77a957: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77a95c: add esp, 4
        pc = 0x77a95f; continue;
      case 0x77a95f:
        R.ecx = (R.m.u32(((R.esp + 0x7d8) | 0) >>> 0)) | 0; // 77a95f: mov ecx, dword ptr [esp + 0x7d8]
        R.ebx = (R.pop()) | 0; // 77a966: pop ebx
        /* fs */ // 77a967: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x7e0, 32)) | 0; // 77a96e: add esp, 0x7e0
        return R.ret(0); // 77a974: ret 
      default: throw new Error(`f_77a890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
