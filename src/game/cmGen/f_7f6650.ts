// 0x7f6650 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 66f4e0=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f6650(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f6650;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7f6650:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7f6650: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7f6656: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7f6657: mov esi, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7f665b: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7f665c: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f6661: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 7f6663: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x7f671d; continue; } // 7f6668: je 0x7f671d
        pc = 0x7f666e; continue;
      case 0x7f666e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7f666e: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7f6671: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7f6677: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7f6679: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7f667c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7f667f: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 7f6681: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f6684: test eax, eax
        if (R.zf) { pc = 0x7f671d; continue; } // 7f6686: je 0x7f671d
        pc = 0x7f668c; continue;
      case 0x7f668c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7f668c: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7f6692: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7f6693: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f6698: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 7f669a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x7f66b9; continue; } // 7f669f: je 0x7f66b9
        pc = 0x7f66a1; continue;
      case 0x7f66a1:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7f66a1: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7f66a4: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7f66aa: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7f66ad: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7f66b0: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7f66b2: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 7f66b4: lea eax, [edx + ecx*4]
        pc = 0x7f66bb; continue; // 7f66b7: jmp 0x7f66bb
      case 0x7f66b9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f66b9: xor eax, eax
        pc = 0x7f66bb; continue;
      case 0x7f66bb:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7f66bb: mov ecx, dword ptr [esp + 8]
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 7f66bf: mov edx, dword ptr [eax + 0x57]
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 7f66c2: mov ecx, dword ptr [ecx + 0x57]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7f66c5: cmp ecx, edx
        if (!R.zf) { pc = 0x7f671d; continue; } // 7f66c7: jne 0x7f671d
        pc = 0x7f66c9; continue;
      case 0x7f66c9:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f66c9: test ecx, ecx
        if (R.zf) { pc = 0x7f671d; continue; } // 7f66cb: je 0x7f671d
        pc = 0x7f66cd; continue;
      case 0x7f66cd:
        R.eax = (R.m.u32(((0x9cf5dc) | 0) >>> 0)) | 0; // 7f66cd: mov eax, dword ptr [0x9cf5dc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7f66d2: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7f66d4: cmp edx, eax
        if (!R.zf) { pc = 0x7f671d; continue; } // 7f66d6: jne 0x7f671d
        pc = 0x7f66d8; continue;
      case 0x7f66d8:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f66d8: mov edx, dword ptr [esp + 0x10]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7f66dc: test edx, edx
        if (R.zf) { pc = 0x7f670a; continue; } // 7f66de: je 0x7f670a
        pc = 0x7f66e0; continue;
      case 0x7f66e0:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7f66e0: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7f66e3: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 7f66e6: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7f66e9: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7f66eb: mov eax, dword ptr [0xae23d0]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7f66f0: add eax, ecx
        R.ecx = (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 7f66f2: movsx ecx, byte ptr [eax + 0x37]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7f66f6: add eax, 4
        R.push((R.eax >>> 0)); // 7f66f9: push eax
        R.push((R.ecx >>> 0)); // 7f66fa: push ecx
        R.push((R.ecx >>> 0)); // 7f66fb: push ecx
        R.push(0x9c4590); // 7f66fc: push 0x9c4590
        R.push((R.edx >>> 0)); // 7f6701: push edx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 7f6702: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f6707: add esp, 0x14
        pc = 0x7f670a; continue;
      case 0x7f670a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7f670a: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f670e: test eax, eax
        if (R.zf) { pc = 0x7f6717; continue; } // 7f6710: je 0x7f6717
        pc = 0x7f6712; continue;
      case 0x7f6712:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1d); // 7f6712: mov word ptr [eax], 0x1d
        pc = 0x7f6717; continue;
      case 0x7f6717:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f6717: xor eax, eax
        R.esi = (R.pop()) | 0; // 7f6719: pop esi
        return R.ret(4); // 7f671a: ret 0x10
      case 0x7f671d:
        R.eax = (0x1) | 0; // 7f671d: mov eax, 1
        R.esi = (R.pop()) | 0; // 7f6722: pop esi
        return R.ret(4); // 7f6723: ret 0x10
      default: throw new Error(`f_7f6650: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
