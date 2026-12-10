// 0x8e1f10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e1f10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e1f10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e1f10:
        R.eax = (0) | 0; // 8e1f10: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8e1f16: push -1
        R.push(0x96474b); // 8e1f18: push 0x96474b
        R.push((R.eax >>> 0)); // 8e1f1d: push eax
        /* fs */ // 8e1f1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x158, 32)) | 0; // 8e1f25: sub esp, 0x158
        R.push((R.ebx >>> 0)); // 8e1f2b: push ebx
        R.push((R.esi >>> 0)); // 8e1f2c: push esi
        R.push((R.edi >>> 0)); // 8e1f2d: push edi
        R.edi = (R.m.u32(((R.esp + 0x174) | 0) >>> 0)) | 0; // 8e1f2e: mov edi, dword ptr [esp + 0x174]
        R.push(0x1e); // 8e1f35: push 0x1e
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8e1f37: mov eax, dword ptr [edi + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e1f3a: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8e1f3d: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e1f40: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8e1f46: lea eax, [eax + eax*4]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 8e1f49: lea esi, [edx + eax*2]
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 8e1f4c: lea eax, [esp + 0xf0]
        R.push((R.eax >>> 0)); // 8e1f53: push eax
        R.push(0x5f); // 8e1f54: push 0x5f
        R.push((R.edi >>> 0)); // 8e1f56: push edi
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8e1f57: call 0x8d1130
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e1f5c: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e1f5e: test bl, bl
        if (R.zf) { pc = 0x8e2079; continue; } // 8e1f60: je 0x8e2079
        pc = 0x8e1f66; continue;
      case 0x8e1f66:
        R.push(0x0); // 8e1f66: push 0
        R.push(0xfb6); // 8e1f68: push 0xfb6
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e1f6d: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e1f71: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e1f76: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x16c) | 0) >>> 0, 0x0); // 8e1f78: mov dword ptr [esp + 0x16c], 0
        R.push((R.ecx >>> 0)); // 8e1f83: push ecx
        R.push(0x0); // 8e1f84: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e1f86: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1f8a: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e1f8f: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e1f92: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e1f96: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e1f99: push eax
        R.push(0x1); // 8e1f9a: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1f9c: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e1fa1: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e1fa4: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e1fa7: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e1fab: push edx
        R.push(0x2); // 8e1fac: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1fae: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e1fb3: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e1fb6: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e1fb9: push ecx
        R.push(0x3); // 8e1fba: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e1fbc: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1fc0: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e1fc5: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e1fc8: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e1fcc: push edx
        R.push(0x4); // 8e1fcd: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1fcf: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e1fd4: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e1fda: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e1fdb: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e1fe0: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e1fe2: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e200c; continue; } // 8e1fe7: je 0x8e200c
        pc = 0x8e1fe9; continue;
      case 0x8e1fe9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e1fe9: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e1fec: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8e1fef: cmp cl, 5
        if (R.zf) { pc = 0x8e200c; continue; } // 8e1ff2: je 0x8e200c
        pc = 0x8e1ff4; continue;
      case 0x8e1ff4:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e1ff4: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e1ff7: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e1ffd: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e2000: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2003: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e2005: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e2007: lea eax, [ecx + edx*4]
        pc = 0x8e200e; continue; // 8e200a: jmp 0x8e200e
      case 0x8e200c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e200c: xor eax, eax
        pc = 0x8e200e; continue;
      case 0x8e200e:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e200e: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e2010: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e2014: push edx
        R.push(0x5); // 8e2015: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2017: call 0x785790
        R.push(0x0); // 8e201c: push 0
        R.push(0x7); // 8e201e: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e2020: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e2024: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x178) | 0) >>> 0)) | 0; // 8e2029: mov esi, dword ptr [esp + 0x178]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e2030: lea ecx, [esp + 0xc]
        R.eax = (((R.m.u16(((R.esi + 0x2d) | 0) >>> 0)) << 16 >> 16)) | 0; // 8e2034: movsx eax, word ptr [esi + 0x2d]
        R.push((R.eax >>> 0)); // 8e2038: push eax
        R.push(0x8); // 8e2039: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e203b: call 0x785790
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8e2040: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8e2042: mov cx, word ptr [esi + 0x2f]
        R.push((R.ecx >>> 0)); // 8e2046: push ecx
        R.push(0x9); // 8e2047: push 9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e2049: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e204d: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e2052: test bl, bl
        if (R.cLE) { pc = 0x8e2079; continue; } // 8e2054: jle 0x8e2079
        pc = 0x8e2056; continue;
      case 0x8e2056:
        R.esi = (((R.esp + 0xec) | 0)) | 0; // 8e2056: lea esi, [esp + 0xec]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e205d: movsx edi, bl
        pc = 0x8e2060; continue;
      case 0x8e2060:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e2060: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e2062: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8e2068: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e206c: push edx
        R.push((R.eax >>> 0)); // 8e206d: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e206e: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e2073: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8e2076: dec edi
        if (!R.zf) { pc = 0x8e2060; continue; } // 8e2077: jne 0x8e2060
        pc = 0x8e2079; continue;
      case 0x8e2079:
        R.ecx = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 8e2079: mov ecx, dword ptr [esp + 0x164]
        R.edi = (R.pop()) | 0; // 8e2080: pop edi
        R.esi = (R.pop()) | 0; // 8e2081: pop esi
        R.ebx = (R.pop()) | 0; // 8e2082: pop ebx
        /* fs */ // 8e2083: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x164, 32)) | 0; // 8e208a: add esp, 0x164
        return R.ret(2); // 8e2090: ret 8
      default: throw new Error(`f_8e1f10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
