// 0x5888a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5888a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5888a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5888a0:
        R.eax = (0) | 0; // 5888a0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5888a6: push -1
        R.push(0x958bdb); // 5888a8: push 0x958bdb
        R.push((R.eax >>> 0)); // 5888ad: push eax
        /* fs */ // 5888ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 5888b5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 5888bb: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 5888bc: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5888c3: test esi, esi
        R.push((R.edi >>> 0)); // 5888c5: push edi
        if (R.zf) { pc = 0x5889c3; continue; } // 5888c6: je 0x5889c3
        pc = 0x5888cc; continue;
      case 0x5888cc:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5888cc: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5888cf: test eax, eax
        if (R.zf) { pc = 0x5889c3; continue; } // 5888d1: je 0x5889c3
        pc = 0x5888d7; continue;
      case 0x5888d7:
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 5888d7: mov edi, dword ptr [esp + 0xfc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5888de: test edi, edi
        if (R.zf) { pc = 0x5889c3; continue; } // 5888e0: je 0x5889c3
        pc = 0x5888e6; continue;
      case 0x5888e6:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 5888e6: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5888e9: test eax, eax
        if (R.zf) { pc = 0x5889c3; continue; } // 5888eb: je 0x5889c3
        pc = 0x5888f1; continue;
      case 0x5888f1:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5888f1: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5888f4: test eax, eax
        if (R.zf) { pc = 0x58890c; continue; } // 5888f6: je 0x58890c
        pc = 0x5888f8; continue;
      case 0x5888f8:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5888f8: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 5888fe: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 5888ff: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 588904: test eax, eax
        if (R.zf) { pc = 0x5889c3; continue; } // 588906: je 0x5889c3
        pc = 0x58890c; continue;
      case 0x58890c:
        R.push(0x0); // 58890c: push 0
        R.push(0xbca); // 58890e: push 0xbca
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 588913: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 588917: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58891c: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 58891e: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 588922: push eax
        R.push(0x0); // 588923: push 0
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x0); // 588925: mov dword ptr [esp + 0xf8], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588930: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 588935: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 588938: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 58893b: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 58893f: push edx
        R.push(0x1); // 588940: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588942: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 588947: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 58894a: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 58894d: push ecx
        R.push(0x2); // 58894e: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 588950: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588954: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 588959: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 58895c: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 588960: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 588963: push eax
        R.push(0x3); // 588964: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588966: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58896b: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 58896d: push ecx
        R.push(0x4); // 58896e: push 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 588970: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588974: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 588979: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 58897c: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 588980: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 588983: push eax
        R.push(0x5); // 588984: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588986: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 58898b: mov ecx, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 58898e: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 588991: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 588995: push edx
        R.push(0x6); // 588996: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588998: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 58899d: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 5889a0: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 5889a3: push ecx
        R.push(0x7); // 5889a4: push 7
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5889a6: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5889aa: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5889af: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5889b2: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5889b8: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 5889bc: push edx
        R.push((R.eax >>> 0)); // 5889bd: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5889be: call 0x7861e0
        pc = 0x5889c3; continue;
      case 0x5889c3:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5889c3: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 5889ca: pop edi
        R.esi = (R.pop()) | 0; // 5889cb: pop esi
        /* fs */ // 5889cc: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 5889d3: add esp, 0xec
        return R.ret(0); // 5889d9: ret 
      default: throw new Error(`f_5888a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
