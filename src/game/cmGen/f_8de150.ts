// 0x8de150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8de150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8de150;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8de150:
        R.eax = (0) | 0; // 8de150: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8de156: push -1
        R.push(0x9645db); // 8de158: push 0x9645db
        R.push((R.eax >>> 0)); // 8de15d: push eax
        /* fs */ // 8de15e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 8de165: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 8de16b: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 8de16c: mov ebx, dword ptr [esp + 0xf4]
        R.push((R.ebp >>> 0)); // 8de173: push ebp
        R.push((R.esi >>> 0)); // 8de174: push esi
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8de175: mov eax, dword ptr [ebx + 0xc]
        R.push((R.edi >>> 0)); // 8de178: push edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8de179: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8de17c: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8de17f: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8de185: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8de188: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8de18d: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8de190: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8de191: call 0x4cf5a0
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8de196: mov edi, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8de19c: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8de1a1: test eax, eax
        if (R.zf) { pc = 0x8de1c2; continue; } // 8de1a3: je 0x8de1c2
        pc = 0x8de1a5; continue;
      case 0x8de1a5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8de1a5: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8de1a8: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8de1ab: cmp cl, 5
        if (R.zf) { pc = 0x8de1c2; continue; } // 8de1ae: je 0x8de1c2
        pc = 0x8de1b0; continue;
      case 0x8de1b0:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8de1b0: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8de1b3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8de1b6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8de1b9: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8de1bb: add eax, edi
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 8de1bd: lea ebp, [eax + edx*4]
        pc = 0x8de1c4; continue; // 8de1c0: jmp 0x8de1c4
      case 0x8de1c2:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8de1c2: xor ebp, ebp
        pc = 0x8de1c4; continue;
      case 0x8de1c4:
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 8de1c4: mov eax, dword ptr [ebx + 8]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8de1c7: add edi, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8de1c9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8de1cc: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8de1cf: add ecx, eax
        R.edi = (((R.edi + R.ecx * 4) | 0)) | 0; // 8de1d1: lea edi, [edi + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8de1d4: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 8de1da: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8de1db: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8de1e0: test eax, eax
        if (R.zf) { pc = 0x8de2f6; continue; } // 8de1e2: je 0x8de2f6
        pc = 0x8de1e8; continue;
      case 0x8de1e8:
        R.push(0x0); // 8de1e8: push 0
        R.push(0xfad); // 8de1ea: push 0xfad
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de1ef: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8de1f3: call 0x77bbe0
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8de1f8: mov edx, dword ptr [ebp]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8de1fb: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8de1ff: push edx
        R.push(0x0); // 8de200: push 0
        R.m.w32(((R.esp + 0x100) | 0) >>> 0, 0x0); // 8de202: mov dword ptr [esp + 0x100], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de20d: call 0x785790
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8de212: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8de214: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8de218: push eax
        R.push(0x1); // 8de219: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de21b: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8de220: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 8de222: push ecx
        R.push(0x2); // 8de223: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de225: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de229: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8de22e: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8de231: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8de235: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8de238: push eax
        R.push(0x3); // 8de239: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de23b: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8de240: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8de243: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8de246: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8de24a: push edx
        R.push(0x4); // 8de24b: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de24d: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8de252: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8de255: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8de258: push ecx
        R.push(0x5); // 8de259: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de25b: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de25f: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 8de264: mov esi, dword ptr [esp + 0x104]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8de26b: lea ecx, [esp + 0x10]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8de26f: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 8de271: push edx
        R.push(0x6); // 8de272: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de274: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8de279: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8de27c: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8de27f: push ecx
        R.push(0x7); // 8de280: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de282: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de286: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8de28b: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8de28e: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8de292: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8de295: push eax
        R.push(0x8); // 8de296: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de298: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8de29d: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8de2a0: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8de2a3: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8de2a7: push edx
        R.push(0x9); // 8de2a8: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de2aa: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 8de2af: mov eax, dword ptr [esp + 0x108]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8de2b6: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8de2ba: push eax
        R.push(0xa); // 8de2bb: push 0xa
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de2bd: call 0x785790
        R.ecx = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 8de2c2: mov ecx, dword ptr [ebx + 0x1b]
        R.push((R.ecx >>> 0)); // 8de2c5: push ecx
        R.push(0xb); // 8de2c6: push 0xb
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de2c8: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de2cc: call 0x785790
        R.edx = (((R.m.u16(((R.esp + 0x10c) | 0) >>> 0)) << 16 >> 16)) | 0; // 8de2d1: movsx edx, word ptr [esp + 0x10c]
        R.push((R.edx >>> 0)); // 8de2d9: push edx
        R.push(0xc); // 8de2da: push 0xc
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de2dc: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de2e0: call 0x785790
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8de2e5: lea eax, [esp + 0x10]
        R.push((R.edi >>> 0)); // 8de2e9: push edi
        R.push((R.eax >>> 0)); // 8de2ea: push eax
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8de2eb: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8de2f1: call 0x7861e0
        pc = 0x8de2f6; continue;
      case 0x8de2f6:
        R.ecx = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 8de2f6: mov ecx, dword ptr [esp + 0xf0]
        R.edi = (R.pop()) | 0; // 8de2fd: pop edi
        R.esi = (R.pop()) | 0; // 8de2fe: pop esi
        R.ebp = (R.pop()) | 0; // 8de2ff: pop ebp
        R.ebx = (R.pop()) | 0; // 8de300: pop ebx
        /* fs */ // 8de301: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 8de308: add esp, 0xec
        return R.ret(4); // 8de30e: ret 0x10
      default: throw new Error(`f_8de150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
