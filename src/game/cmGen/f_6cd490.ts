// 0x6cd490 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6d6f70=7tc, 6f0970=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cd490(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cd490;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cd490:
        R.push((R.esi >>> 0)); // 6cd490: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6cd491: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd493: mov al, byte ptr [esi + 0x8eb2]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd499: test al, al
        if (!R.zf) { pc = 0x6cd5e4; continue; } // 6cd49b: jne 0x6cd5e4
        pc = 0x6cd4a1; continue;
      case 0x6cd4a1:
        R.sub(R.m.u8(((R.esi + 0x8eae) | 0) >>> 0), 0xff, 8); // 6cd4a1: cmp byte ptr [esi + 0x8eae], 0xff
        if (R.zf) { pc = 0x6cd4b1; continue; } // 6cd4a8: je 0x6cd4b1
        pc = 0x6cd4aa; continue;
      case 0x6cd4aa:
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, 0xff); // 6cd4aa: mov byte ptr [esi + 0x8eae], 0xff
        pc = 0x6cd4b1; continue;
      case 0x6cd4b1:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6cd4b1: mov ecx, dword ptr [esi + 0xf582]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6cd4b7: test ecx, ecx
        if (R.zf) { pc = 0x6cd4c0; continue; } // 6cd4b9: je 0x6cd4c0
        pc = 0x6cd4bb; continue;
      case 0x6cd4bb:
        R.call(0x6f0970, { n: 0, thisEcx: true, calleeClean: false }); // 6cd4bb: call 0x6f0970
        pc = 0x6cd4c0; continue;
      case 0x6cd4c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd4c0: mov al, byte ptr [esi + 0x8ea7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd4c6: test al, al
        if (R.cL) { pc = 0x6cd5b4; continue; } // 6cd4c8: jl 0x6cd5b4
        pc = 0x6cd4ce; continue;
      case 0x6cd4ce:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6cd4ce: cmp al, 9
        if (!R.cL) { pc = 0x6cd5b4; continue; } // 6cd4d0: jge 0x6cd5b4
        pc = 0x6cd4d6; continue;
      case 0x6cd4d6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd4d6: mov al, byte ptr [esi + 0x8ea8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd4dc: test al, al
        if (!R.cL) { pc = 0x6cd545; continue; } // 6cd4de: jge 0x6cd545
        pc = 0x6cd4e0; continue;
      case 0x6cd4e0:
        R.sub(R.m.u8(((R.esp + 0x8) | 0) >>> 0), 0x1, 8); // 6cd4e0: cmp byte ptr [esp + 8], 1
        if (!R.zf) { pc = 0x6cd516; continue; } // 6cd4e5: jne 0x6cd516
        pc = 0x6cd4e7; continue;
      case 0x6cd4e7:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cd4e7: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6cd4ed: push 0
        R.push(0xffffffff); // 6cd4ef: push -1
        R.push(0xffffffff); // 6cd4f1: push -1
        R.push(0x0); // 6cd4f3: push 0
        R.push(0xffffffff); // 6cd4f5: push -1
        R.push((R.esi >>> 0)); // 6cd4f7: push esi
        R.push(0x1f77); // 6cd4f8: push 0x1f77
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x4); // 6cd4fd: mov byte ptr [esi + 0x8eb2], 4
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, 0x0); // 6cd504: mov byte ptr [esi + 0x8eae], 0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cd50b: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cd510: mov al, 1
        R.esi = (R.pop()) | 0; // 6cd512: pop esi
        return R.ret(1); // 6cd513: ret 4
      case 0x6cd516:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cd516: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6cd51c: push 0
        R.push(0xffffffff); // 6cd51e: push -1
        R.push(0xffffffff); // 6cd520: push -1
        R.push(0x1); // 6cd522: push 1
        R.push(0xffffffff); // 6cd524: push -1
        R.push((R.esi >>> 0)); // 6cd526: push esi
        R.push(0x1f75); // 6cd527: push 0x1f75
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x3); // 6cd52c: mov byte ptr [esi + 0x8eb2], 3
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, 0x1); // 6cd533: mov byte ptr [esi + 0x8eae], 1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cd53a: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cd53f: mov al, 1
        R.esi = (R.pop()) | 0; // 6cd541: pop esi
        return R.ret(1); // 6cd542: ret 4
      case 0x6cd545:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6cd545: cmp al, 0xc
        if (R.cL) { pc = 0x6cd5ae; continue; } // 6cd547: jl 0x6cd5ae
        pc = 0x6cd549; continue;
      case 0x6cd549:
        R.sub(R.m.u8(((R.esp + 0x8) | 0) >>> 0), 0x1, 8); // 6cd549: cmp byte ptr [esp + 8], 1
        if (!R.zf) { pc = 0x6cd57f; continue; } // 6cd54e: jne 0x6cd57f
        pc = 0x6cd550; continue;
      case 0x6cd550:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cd550: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6cd556: push 0
        R.push(0xffffffff); // 6cd558: push -1
        R.push(0xffffffff); // 6cd55a: push -1
        R.push(0x0); // 6cd55c: push 0
        R.push(0xffffffff); // 6cd55e: push -1
        R.push((R.esi >>> 0)); // 6cd560: push esi
        R.push(0x1f75); // 6cd561: push 0x1f75
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x3); // 6cd566: mov byte ptr [esi + 0x8eb2], 3
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, 0x0); // 6cd56d: mov byte ptr [esi + 0x8eae], 0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cd574: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cd579: mov al, 1
        R.esi = (R.pop()) | 0; // 6cd57b: pop esi
        return R.ret(1); // 6cd57c: ret 4
      case 0x6cd57f:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cd57f: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6cd585: push 0
        R.push(0xffffffff); // 6cd587: push -1
        R.push(0xffffffff); // 6cd589: push -1
        R.push(0x1); // 6cd58b: push 1
        R.push(0xffffffff); // 6cd58d: push -1
        R.push((R.esi >>> 0)); // 6cd58f: push esi
        R.push(0x1f77); // 6cd590: push 0x1f77
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x4); // 6cd595: mov byte ptr [esi + 0x8eb2], 4
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, 0x1); // 6cd59c: mov byte ptr [esi + 0x8eae], 1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cd5a3: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cd5a8: mov al, 1
        R.esi = (R.pop()) | 0; // 6cd5aa: pop esi
        return R.ret(1); // 6cd5ab: ret 4
      case 0x6cd5ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cd5ae: xor al, al
        R.esi = (R.pop()) | 0; // 6cd5b0: pop esi
        return R.ret(1); // 6cd5b1: ret 4
      case 0x6cd5b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd5b4: mov al, byte ptr [esp + 8]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6cd5b8: mov ecx, dword ptr [esi + 0x8f7a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cd5be: test al, al
        R.push(0x0); // 6cd5c0: push 0
        R.push(0xffffffff); // 6cd5c2: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cd5c4: sete al
        R.push(0xffffffff); // 6cd5c7: push -1
        R.push((R.eax >>> 0)); // 6cd5c9: push eax
        R.push(0xffffffff); // 6cd5ca: push -1
        R.push((R.esi >>> 0)); // 6cd5cc: push esi
        R.push(0x1f76); // 6cd5cd: push 0x1f76
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x2); // 6cd5d2: mov byte ptr [esi + 0x8eb2], 2
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cd5d9: mov byte ptr [esi + 0x8eae], al
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6cd5df: call 0x6d6f70
        pc = 0x6cd5e4; continue;
      case 0x6cd5e4:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cd5e4: mov al, 1
        R.esi = (R.pop()) | 0; // 6cd5e6: pop esi
        return R.ret(1); // 6cd5e7: ret 4
      default: throw new Error(`f_6cd490: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
