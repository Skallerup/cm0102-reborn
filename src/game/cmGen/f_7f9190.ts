// 0x7f9190 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a0590=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f9190(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f9190;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7f9190:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7f9190: sub esp, 0x200
        R.push((R.esi >>> 0)); // 7f9196: push esi
        R.esi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7f9197: mov esi, dword ptr [esp + 0x20c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7f919e: test esi, esi
        if (!R.zf) { pc = 0x7f9228; continue; } // 7f91a0: jne 0x7f9228
        pc = 0x7f91a6; continue;
      case 0x7f91a6:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7f91a6: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7f91ad: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7f91b0: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 7f91b3: mov ecx, dword ptr [eax + 0xb74c26]
        R.esi = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 7f91b9: mov esi, dword ptr [ecx + 0x39]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7f91bc: test esi, esi
        if (!R.zf) { pc = 0x7f9228; continue; } // 7f91be: jne 0x7f9228
        pc = 0x7f91c0; continue;
      case 0x7f91c0:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7f91c0: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7f91c4: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 7f91cb: push edx
        R.push((R.eax >>> 0)); // 7f91cc: push eax
        R.push((R.esi >>> 0)); // 7f91cd: push esi
        R.push((R.esi >>> 0)); // 7f91ce: push esi
        R.push(0xa7b094); // 7f91cf: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f91d4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f91d9: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7f91dc: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 7f91e0: lea edx, [esp + 0x104]
        R.push(0x6bb); // 7f91e7: push 0x6bb
        R.push((R.ecx >>> 0)); // 7f91ec: push ecx
        R.push((R.edx >>> 0)); // 7f91ed: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7f91ee: call 0x90d130
        R.push((R.eax >>> 0)); // 7f91f3: push eax
        R.push(0x9870e8); // 7f91f4: push 0x9870e8
        R.push(0xae24d0); // 7f91f9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7f91fe: call 0x944c9f
        R.push((R.esi >>> 0)); // 7f9203: push esi
        R.push(0xae24d0); // 7f9204: push 0xae24d0
        R.push(0x9870e0); // 7f9209: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7f920e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7f9213: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7f9216: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f921c: xor eax, eax
        R.esi = (R.pop()) | 0; // 7f921e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7f921f: add esp, 0x200
        return R.ret(2); // 7f9225: ret 8
      case 0x7f9228:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 7f9228: mov ecx, dword ptr [0xae2a38]
        R.push((R.esi >>> 0)); // 7f922e: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 7f922f: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f9234: test eax, eax
        if (R.zf) { pc = 0x7f9274; continue; } // 7f9236: je 0x7f9274
        pc = 0x7f9238; continue;
      case 0x7f9238:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7f9238: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f923b: test ecx, ecx
        if (!R.cLE) { pc = 0x7f9274; continue; } // 7f923d: jg 0x7f9274
        pc = 0x7f923f; continue;
      case 0x7f923f:
        if (R.cL) { pc = 0x7f9249; continue; } // 7f923f: jl 0x7f9249
        pc = 0x7f9241; continue;
      case 0x7f9241:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xf4240, 32); // 7f9241: cmp dword ptr [eax], 0xf4240
        if (!R.cf) { pc = 0x7f9274; continue; } // 7f9247: jae 0x7f9274
        pc = 0x7f9249; continue;
      case 0x7f9249:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1388, 16); // 7f9249: cmp word ptr [esi + 0x80], 0x1388
        if (!R.cL) { pc = 0x7f9274; continue; } // 7f9252: jge 0x7f9274
        pc = 0x7f9254; continue;
      case 0x7f9254:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 7f9254: mov eax, dword ptr [esi + 0x53]
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7f9257: mov edx, dword ptr [esp + 0x208]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f925e: mov cl, byte ptr [eax + 0x76]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f9261: mov al, byte ptr [edx + 0x76]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7f9264: cmp cl, al
        if (R.zf) { pc = 0x7f9274; continue; } // 7f9266: je 0x7f9274
        pc = 0x7f9268; continue;
      case 0x7f9268:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f9268: xor eax, eax
        R.esi = (R.pop()) | 0; // 7f926a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7f926b: add esp, 0x200
        return R.ret(2); // 7f9271: ret 8
      case 0x7f9274:
        R.eax = (0x1) | 0; // 7f9274: mov eax, 1
        R.esi = (R.pop()) | 0; // 7f9279: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7f927a: add esp, 0x200
        return R.ret(2); // 7f9280: ret 8
      default: throw new Error(`f_7f9190: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
