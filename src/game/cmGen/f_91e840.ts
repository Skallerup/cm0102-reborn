// 0x91e840 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 775000=1tc, 86bdd0=5tc, 86c000=5tc, 86c1d0=4tc, 92e740=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91e840(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91e840;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91e840:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91e840: mov al, byte ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 91e844: push esi
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 91e845: cmp al, 1
        if (!R.cL) { pc = 0x91e8ac; continue; } // 91e847: jge 0x91e8ac
        pc = 0x91e849; continue;
      case 0x91e849:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91e849: mov al, byte ptr [esp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 91e84d: cmp al, 6
        if (!R.zf) { pc = 0x91e874; continue; } // 91e84f: jne 0x91e874
        pc = 0x91e851; continue;
      case 0x91e851:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 91e851: mov eax, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 91e854: mov ecx, dword ptr [esp + 8]
        R.push(0x14); // 91e858: push 0x14
        R.push(0x82); // 91e85a: push 0x82
        R.push(0x0); // 91e85f: push 0
        R.push((R.eax >>> 0)); // 91e861: push eax
        R.push((R.ecx >>> 0)); // 91e862: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 91e863: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 91e869: call 0x86bdd0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91e86e: xor eax, eax
        R.esi = (R.pop()) | 0; // 91e870: pop esi
        return R.ret(6); // 91e871: ret 0x18
      case 0x91e874:
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 91e874: cmp al, 0xfe
        if (!R.zf) { pc = 0x91e980; continue; } // 91e876: jne 0x91e980
        pc = 0x91e87c; continue;
      case 0x91e87c:
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 91e87c: mov edx, dword ptr [ecx + 4]
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 91e87f: mov esi, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 91e883: mov ecx, dword ptr [0xdd7f00]
        R.push(0x14); // 91e889: push 0x14
        R.push(0x41c); // 91e88b: push 0x41c
        R.push((R.edx >>> 0)); // 91e890: push edx
        R.push((R.esi >>> 0)); // 91e891: push esi
        R.call(0x86c1d0, { n: 4, thisEcx: true, calleeClean: true }); // 91e892: call 0x86c1d0
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 91e897: mov eax, dword ptr [esi + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 91e89a: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 91e8a0: push eax
        R.call(0x775000, { n: 1, thisEcx: true, calleeClean: true }); // 91e8a1: call 0x775000
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91e8a6: xor eax, eax
        R.esi = (R.pop()) | 0; // 91e8a8: pop esi
        return R.ret(6); // 91e8a9: ret 0x18
      case 0x91e8ac:
        if (!R.zf) { pc = 0x91e8e9; continue; } // 91e8ac: jne 0x91e8e9
        pc = 0x91e8ae; continue;
      case 0x91e8ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91e8ae: mov al, byte ptr [esp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 91e8b2: cmp al, 1
        if (!R.zf) { pc = 0x91e8d9; continue; } // 91e8b4: jne 0x91e8d9
        pc = 0x91e8b6; continue;
      case 0x91e8b6:
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 91e8b6: mov ecx, dword ptr [ecx + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 91e8b9: mov edx, dword ptr [esp + 8]
        R.push(0x1e); // 91e8bd: push 0x1e
        R.push(0x0); // 91e8bf: push 0
        R.push(0xa0); // 91e8c1: push 0xa0
        R.push((R.ecx >>> 0)); // 91e8c6: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 91e8c7: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 91e8cd: push edx
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 91e8ce: call 0x86bdd0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91e8d3: xor eax, eax
        R.esi = (R.pop()) | 0; // 91e8d5: pop esi
        return R.ret(6); // 91e8d6: ret 0x18
      case 0x91e8d9:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 91e8d9: cmp al, 2
        if (R.zf) { pc = 0x91e8e5; continue; } // 91e8db: je 0x91e8e5
        pc = 0x91e8dd; continue;
      case 0x91e8dd:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 91e8dd: cmp al, 0xff
        if (!R.zf) { pc = 0x91e980; continue; } // 91e8df: jne 0x91e980
        pc = 0x91e8e5; continue;
      case 0x91e8e5:
        R.push(0x1e); // 91e8e5: push 0x1e
        pc = 0x91e94f; continue; // 91e8e7: jmp 0x91e94f
      case 0x91e8e9:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 91e8e9: cmp al, 2
        if (!R.zf) { pc = 0x91e980; continue; } // 91e8eb: jne 0x91e980
        pc = 0x91e8f1; continue;
      case 0x91e8f1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91e8f1: mov al, byte ptr [esp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 91e8f5: cmp al, 1
        if (!R.zf) { pc = 0x91e949; continue; } // 91e8f7: jne 0x91e949
        pc = 0x91e8f9; continue;
      case 0x91e8f9:
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 91e8f9: mov eax, dword ptr [0x9cf79c]
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 91e8fe: mov esi, dword ptr [0xae23d0]
        R.push(0x64); // 91e904: push 0x64
        R.push(0x0); // 91e906: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 91e908: lea ecx, [eax + eax*2]
        R.push(0x0); // 91e90b: push 0
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 91e90d: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 91e910: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 91e913: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 91e915: add ecx, esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91e917: mov esi, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 91e91b: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 91e91c: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 91e922: push esi
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 91e923: call 0x86bdd0
        R.edx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 91e928: mov edx, dword ptr [0x9cf79c]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 91e92e: mov eax, dword ptr [0xadadfc]
        R.push((R.esi >>> 0)); // 91e933: push esi
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 91e934: mov ecx, dword ptr [eax + edx*4]
        R.call(0x92e740, { n: 1, thisEcx: true, calleeClean: true }); // 91e937: call 0x92e740
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91e93c: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91e940: xor eax, eax
        R.esi = (R.pop()) | 0; // 91e942: pop esi
        R.m.w8(((R.ecx) | 0) >>> 0, 0x4); // 91e943: mov byte ptr [ecx], 4
        return R.ret(6); // 91e946: ret 0x18
      case 0x91e949:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 91e949: cmp al, 2
        if (!R.zf) { pc = 0x91e980; continue; } // 91e94b: jne 0x91e980
        pc = 0x91e94d; continue;
      case 0x91e94d:
        R.push(0x64); // 91e94d: push 0x64
        pc = 0x91e94f; continue;
      case 0x91e94f:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 91e94f: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 91e953: mov ecx, dword ptr [ecx + 4]
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 91e956: mov esi, dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91e95a: mov dx, word ptr [eax + 0x30]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91e95e: mov ax, word ptr [eax + 0x32]
        R.push((R.edx >>> 0)); // 91e962: push edx
        R.push((R.eax >>> 0)); // 91e963: push eax
        R.push((R.ecx >>> 0)); // 91e964: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 91e965: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 91e96b: push esi
        R.call(0x86c000, { n: 5, thisEcx: true, calleeClean: true }); // 91e96c: call 0x86c000
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 91e971: mov edx, dword ptr [esi + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 91e974: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 91e97a: push edx
        R.call(0x775000, { n: 1, thisEcx: true, calleeClean: true }); // 91e97b: call 0x775000
        pc = 0x91e980; continue;
      case 0x91e980:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91e980: xor eax, eax
        R.esi = (R.pop()) | 0; // 91e982: pop esi
        return R.ret(6); // 91e983: ret 0x18
      default: throw new Error(`f_91e840: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
