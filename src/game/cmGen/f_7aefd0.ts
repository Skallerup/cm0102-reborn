// 0x7aefd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53e990=5, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7aefd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7aefd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7aefd0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7aefd0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 7aefd6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7aefd7: mov esi, ecx
        R.sub(R.m.u8(((R.esi + 0xa) | 0) >>> 0), 0x4, 8); // 7aefd9: cmp byte ptr [esi + 0xa], 4
        if (!R.zf) { pc = 0x7af0f1; continue; } // 7aefdd: jne 0x7af0f1
        pc = 0x7aefe3; continue;
      case 0x7aefe3:
        R.eax = (R.m.u32(((R.esi + 0x180) | 0) >>> 0)) | 0; // 7aefe3: mov eax, dword ptr [esi + 0x180]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7aefe9: cmp eax, -1
        if (R.cLE) { pc = 0x7af0f1; continue; } // 7aefec: jle 0x7af0f1
        pc = 0x7aeff2; continue;
      case 0x7aeff2:
        R.edx = (R.m.u32(((R.esi + 0x17c) | 0) >>> 0)) | 0; // 7aeff2: mov edx, dword ptr [esi + 0x17c]
        R.ecx = (((R.esi + 0x184) | 0)) | 0; // 7aeff8: lea ecx, [esi + 0x184]
        R.push((R.ecx >>> 0)); // 7aeffe: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x178) | 0) >>> 0)) | 0; // 7aefff: mov ecx, dword ptr [esi + 0x178]
        R.push((R.edx >>> 0)); // 7af005: push edx
        R.edx = (R.m.u32(((R.esi + 0x174) | 0) >>> 0)) | 0; // 7af006: mov edx, dword ptr [esi + 0x174]
        R.push((R.ecx >>> 0)); // 7af00c: push ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7af00d: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 7af010: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7af011: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7af014: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7af017: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7af01c: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7af01f: push ecx
        R.call(0x53e990, { n: 5, thisEcx: false, calleeClean: false }); // 7af020: call 0x53e990
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7af025: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7af028: test eax, eax
        if (R.zf) { pc = 0x7af0f1; continue; } // 7af02a: je 0x7af0f1
        pc = 0x7af030; continue;
      case 0x7af030:
        R.eax = (R.m.u32(((R.esi + 0x180) | 0) >>> 0)) | 0; // 7af030: mov eax, dword ptr [esi + 0x180]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7af036: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7af03c: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7af03f: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7af042: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7af045: lea eax, [ecx + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7af048: test eax, eax
        if (R.zf) { pc = 0x7af0f1; continue; } // 7af04a: je 0x7af0f1
        pc = 0x7af050; continue;
      case 0x7af050:
        R.eax = (R.m.u32(((R.esi + 0x190) | 0) >>> 0)) | 0; // 7af050: mov eax, dword ptr [esi + 0x190]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7af056: cmp eax, -1
        if (!R.cLE) { pc = 0x7af08e; continue; } // 7af059: jg 0x7af08e
        pc = 0x7af05b; continue;
      case 0x7af05b:
        R.sub(R.m.u32(((R.esi + 0x18c) | 0) >>> 0), 0xffffffff, 32); // 7af05b: cmp dword ptr [esi + 0x18c], -1
        if (!R.cLE) { pc = 0x7af08e; continue; } // 7af062: jg 0x7af08e
        pc = 0x7af064; continue;
      case 0x7af064:
        R.sub(R.m.u8(((R.esi + 0x194) | 0) >>> 0), 0xff, 8); // 7af064: cmp byte ptr [esi + 0x194], 0xff
        if (!R.cLE) { pc = 0x7af08e; continue; } // 7af06b: jg 0x7af08e
        pc = 0x7af06d; continue;
      case 0x7af06d:
        R.sub(R.m.u32(((R.esi + 0x195) | 0) >>> 0), 0xffffffff, 32); // 7af06d: cmp dword ptr [esi + 0x195], -1
        if (!R.cLE) { pc = 0x7af08e; continue; } // 7af074: jg 0x7af08e
        pc = 0x7af076; continue;
      case 0x7af076:
        R.ecx = (R.m.u32(((R.esi + 0x199) | 0) >>> 0)) | 0; // 7af076: mov ecx, dword ptr [esi + 0x199]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7af07c: test ecx, ecx
        if (!R.zf) { pc = 0x7af08e; continue; } // 7af07e: jne 0x7af08e
        pc = 0x7af080; continue;
      case 0x7af080:
        R.ecx = (R.m.u32(((R.esi + 0x19d) | 0) >>> 0)) | 0; // 7af080: mov ecx, dword ptr [esi + 0x19d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7af086: test ecx, ecx
        if (R.zf) { pc = 0x7af154; continue; } // 7af088: je 0x7af154
        pc = 0x7af08e; continue;
      case 0x7af08e:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7af08e: mov edx, dword ptr [esp + 0x208]
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7af095: mov ecx, dword ptr [esp + 0x20c]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 7af09c: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.esi + 0x18c) | 0) >>> 0)) | 0; // 7af09e: mov eax, dword ptr [esi + 0x18c]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 7af0a4: mov dword ptr [ecx], eax
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 7af0a6: mov eax, dword ptr [esp + 0x210]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x194) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7af0ad: mov dl, byte ptr [esi + 0x194]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7af0b3: mov byte ptr [eax], dl
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7af0b5: mov edx, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esi + 0x195) | 0) >>> 0)) | 0; // 7af0bc: mov ecx, dword ptr [esi + 0x195]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 7af0c2: mov dword ptr [edx], ecx
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7af0c4: mov ecx, dword ptr [esp + 0x218]
        R.eax = (R.m.u32(((R.esi + 0x199) | 0) >>> 0)) | 0; // 7af0cb: mov eax, dword ptr [esi + 0x199]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 7af0d1: mov dword ptr [ecx], eax
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7af0d3: mov eax, dword ptr [esp + 0x21c]
        R.edx = (R.m.u32(((R.esi + 0x19d) | 0) >>> 0)) | 0; // 7af0da: mov edx, dword ptr [esi + 0x19d]
        R.esi = (R.pop()) | 0; // 7af0e0: pop esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 7af0e1: mov dword ptr [eax], edx
        R.eax = (0x1) | 0; // 7af0e3: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7af0e8: add esp, 0x200
        return R.ret(6); // 7af0ee: ret 0x18
      case 0x7af0f1:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7af0f1: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 7af0f5: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 7af0fc: push ecx
        R.push((R.edx >>> 0)); // 7af0fd: push edx
        R.push(0x0); // 7af0fe: push 0
        R.push(0x0); // 7af100: push 0
        R.push(0xa701b0); // 7af102: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7af107: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7af10c: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7af10f: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7af113: lea ecx, [esp + 0x104]
        R.push(0x268); // 7af11a: push 0x268
        R.push((R.eax >>> 0)); // 7af11f: push eax
        R.push((R.ecx >>> 0)); // 7af120: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7af121: call 0x90d130
        R.push((R.eax >>> 0)); // 7af126: push eax
        R.push(0x9870e8); // 7af127: push 0x9870e8
        R.push(0xae24d0); // 7af12c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7af131: call 0x944c9f
        R.push(0x0); // 7af136: push 0
        R.push(0xae24d0); // 7af138: push 0xae24d0
        R.push(0x9870e0); // 7af13d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7af142: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7af147: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7af14a: mov dword ptr [0xb67a34], 0
        pc = 0x7af154; continue;
      case 0x7af154:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7af154: xor eax, eax
        R.esi = (R.pop()) | 0; // 7af156: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7af157: add esp, 0x200
        return R.ret(6); // 7af15d: ret 0x18
      default: throw new Error(`f_7aefd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
