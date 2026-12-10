// 0x589300 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_589300(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x589300;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x589300:
        R.eax = (0) | 0; // 589300: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 589306: push -1
        R.push(0x958c1b); // 589308: push 0x958c1b
        R.push((R.eax >>> 0)); // 58930d: push eax
        /* fs */ // 58930e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 589315: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 58931b: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 58931c: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 589323: test esi, esi
        R.push((R.edi >>> 0)); // 589325: push edi
        if (R.zf) { pc = 0x589463; continue; } // 589326: je 0x589463
        pc = 0x58932c; continue;
      case 0x58932c:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 58932c: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58932f: test eax, eax
        if (R.zf) { pc = 0x589463; continue; } // 589331: je 0x589463
        pc = 0x589337; continue;
      case 0x589337:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 589337: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58933a: test eax, eax
        if (R.zf) { pc = 0x589463; continue; } // 58933c: je 0x589463
        pc = 0x589342; continue;
      case 0x589342:
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 589342: mov edi, dword ptr [esp + 0xfc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 589349: test edi, edi
        if (R.zf) { pc = 0x589463; continue; } // 58934b: je 0x589463
        pc = 0x589351; continue;
      case 0x589351:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 589351: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 589354: test eax, eax
        if (R.zf) { pc = 0x589463; continue; } // 589356: je 0x589463
        pc = 0x58935c; continue;
      case 0x58935c:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 58935c: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58935f: test eax, eax
        if (R.zf) { pc = 0x589463; continue; } // 589361: je 0x589463
        pc = 0x589367; continue;
      case 0x589367:
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 589367: mov ecx, dword ptr [eax + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 58936a: test ecx, ecx
        if (R.zf) { pc = 0x589463; continue; } // 58936c: je 0x589463
        pc = 0x589372; continue;
      case 0x589372:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 589372: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 589378: test eax, eax
        if (R.zf) { pc = 0x589463; continue; } // 58937a: je 0x589463
        pc = 0x589380; continue;
      case 0x589380:
        R.push(0x0); // 589380: push 0
        R.push(0xbde); // 589382: push 0xbde
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 589387: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 58938b: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 589390: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 589392: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 589396: push eax
        R.push(0x0); // 589397: push 0
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x0); // 589399: mov dword ptr [esp + 0xf8], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5893a4: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5893a9: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 5893ac: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5893af: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 5893b3: push edx
        R.push(0x1); // 5893b4: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5893b6: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5893bb: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 5893be: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 5893c1: push ecx
        R.push(0x2); // 5893c2: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5893c4: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5893c8: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5893cd: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5893d0: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 5893d4: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 5893d7: push eax
        R.push(0x3); // 5893d8: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5893da: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5893df: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 5893e1: push ecx
        R.push(0x4); // 5893e2: push 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5893e4: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5893e8: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5893ed: mov edx, dword ptr [esi + 0x61]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5893f0: xor eax, eax
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5893f2: lea ecx, [esp + 8]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1c52, 16); // 5893f6: cmp word ptr [edx + 0xb], 0x1c52
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5893fc: setg al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5893ff: inc eax
        R.push((R.eax >>> 0)); // 589400: push eax
        R.push(0x5); // 589401: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 589403: call 0x785790
        R.esi = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 589408: mov esi, dword ptr [edi + 0xcf]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 58940e: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 589412: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 589414: push eax
        R.push(0x6); // 589415: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 589417: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58941c: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 58941f: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 589422: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 589426: push edx
        R.push(0x7); // 589427: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 589429: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 58942e: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 589431: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 589434: push ecx
        R.push(0x8); // 589435: push 8
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 589437: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58943b: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 589440: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 589443: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 589447: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 58944a: push eax
        R.push(0x9); // 58944b: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 58944d: call 0x785790
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 589452: lea ecx, [esp + 8]
        R.push((R.edi >>> 0)); // 589456: push edi
        R.push((R.ecx >>> 0)); // 589457: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 589458: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 58945e: call 0x7861e0
        pc = 0x589463; continue;
      case 0x589463:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 589463: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 58946a: pop edi
        R.esi = (R.pop()) | 0; // 58946b: pop esi
        /* fs */ // 58946c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 589473: add esp, 0xec
        return R.ret(0); // 589479: ret 
      default: throw new Error(`f_589300: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
