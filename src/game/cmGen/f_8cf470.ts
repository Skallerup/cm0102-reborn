// 0x8cf470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 54c5b0=2tc, 5e8290=9, 8e8e50=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cf470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cf470;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cf470:
        R.push(0xffffffff); // 8cf470: push -1
        R.push(0x963fd6); // 8cf472: push 0x963fd6
        R.eax = (0) | 0; // 8cf477: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8cf47d: push eax
        /* fs */ // 8cf47e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 8cf485: sub esp, 0x220
        R.push((R.esi >>> 0)); // 8cf48b: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8cf48c: mov esi, ecx
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 8cf48e: lea ecx, [esp + 4]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8cf492: call 0x54a110
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8cf497: lea eax, [esp + 0xc]
        R.push(0x16d); // 8cf49b: push 0x16d
        R.push((R.eax >>> 0)); // 8cf4a0: push eax
        R.ecx = (0xae2c90) | 0; // 8cf4a1: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, 0x0); // 8cf4a6: mov dword ptr [esp + 0x234], 0
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 8cf4b1: call 0x54c5b0
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 8cf4b6: mov ecx, dword ptr [esp + 0x234]
        R.m.w8(((R.esp + 0x22c) | 0) >>> 0, 0x1); // 8cf4bd: mov byte ptr [esp + 0x22c], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8cf4c5: xor al, al
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 8cf4c7: mov edx, dword ptr [ecx + 0x53]
        R.ecx = (((R.esi + 0x8ac) | 0)) | 0; // 8cf4ca: lea ecx, [esi + 0x8ac]
        pc = 0x8cf4d0; continue;
      case 0x8cf4d0:
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cf4d0: mov esi, dword ptr [ecx]
        R.sub(R.m.u32(((R.esi + 0xa) | 0) >>> 0), (R.edx >>> 0), 32); // 8cf4d2: cmp dword ptr [esi + 0xa], edx
        if (R.zf) { pc = 0x8cf547; continue; } // 8cf4d5: je 0x8cf547
        pc = 0x8cf4d7; continue;
      case 0x8cf4d7:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf4d7: inc al
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8cf4d9: add ecx, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x1c, 8); // 8cf4dc: cmp al, 0x1c
        if (R.cL) { pc = 0x8cf4d0; continue; } // 8cf4de: jl 0x8cf4d0
        pc = 0x8cf4e0; continue;
      case 0x8cf4e0:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8cf4e0: xor esi, esi
        pc = 0x8cf4e2; continue;
      case 0x8cf4e2:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8cf4e2: lea edx, [esp + 0x14]
        R.push(0xae2c90); // 8cf4e6: push 0xae2c90
        R.push((R.edx >>> 0)); // 8cf4eb: push edx
        pc = 0x8cf4ec; continue;
      case 0x8cf4ec:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8cf4ec: lea ecx, [esp + 0xc]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cf4f0: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cf4f5: mov ax, word ptr [esp + 0xe]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cf4fa: mov cx, word ptr [esp + 6]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8cf4ff: cmp ax, cx
        if (!R.cBE) { pc = 0x8cf519; continue; } // 8cf502: ja 0x8cf519
        pc = 0x8cf504; continue;
      case 0x8cf504:
        if (R.cf) { pc = 0x8cf563; continue; } // 8cf504: jb 0x8cf563
        pc = 0x8cf506; continue;
      case 0x8cf506:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cf506: mov cx, word ptr [esp + 0xc]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cf50b: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x4) | 0) >>> 0), 16); // 8cf50d: cmp cx, word ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8cf512: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf515: test eax, eax
        if (R.zf) { pc = 0x8cf563; continue; } // 8cf517: je 0x8cf563
        pc = 0x8cf519; continue;
      case 0x8cf519:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cf519: test esi, esi
        if (R.zf) { pc = 0x8cf54b; continue; } // 8cf51b: je 0x8cf54b
        pc = 0x8cf51d; continue;
      case 0x8cf51d:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 8cf51d: lea edx, [esp + 4]
        R.push(0x0); // 8cf521: push 0
        R.push((R.edx >>> 0)); // 8cf523: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8cf524: mov ecx, esi
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 8cf526: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf52b: test eax, eax
        if (!R.zf) { pc = 0x8cf54b; continue; } // 8cf52d: jne 0x8cf54b
        pc = 0x8cf52f; continue;
      case 0x8cf52f:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8cf52f: lea eax, [esp + 0x14]
        R.push(0x1); // 8cf533: push 1
        R.push((R.eax >>> 0)); // 8cf535: push eax
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8cf536: lea ecx, [esp + 0xc]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 8cf53a: call 0x54c5b0
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8cf53f: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 8cf543: push eax
        R.push((R.ecx >>> 0)); // 8cf544: push ecx
        pc = 0x8cf4ec; continue; // 8cf545: jmp 0x8cf4ec
      case 0x8cf547:
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cf547: mov esi, dword ptr [ecx]
        pc = 0x8cf4e2; continue; // 8cf549: jmp 0x8cf4e2
      case 0x8cf54b:
        R.ecx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 8cf54b: mov ecx, dword ptr [esp + 0x238]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 8cf552: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8cf556: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8cf55a: push edx
        R.push((R.eax >>> 0)); // 8cf55b: push eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cf55c: call 0x417c10
        pc = 0x8cf5c6; continue; // 8cf561: jmp 0x8cf5c6
      case 0x8cf563:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8cf563: lea ecx, [esp + 0x24]
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 8cf567: lea edx, [esp + 0x124]
        R.push((R.ecx >>> 0)); // 8cf56e: push ecx
        R.push((R.edx >>> 0)); // 8cf56f: push edx
        R.push(0x0); // 8cf570: push 0
        R.push(0x0); // 8cf572: push 0
        R.push(0xa8d514); // 8cf574: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cf579: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cf57e: add esp, 0x14
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 8cf581: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 8cf585: lea ecx, [esp + 0x124]
        R.push(0x32c6); // 8cf58c: push 0x32c6
        R.push((R.eax >>> 0)); // 8cf591: push eax
        R.push((R.ecx >>> 0)); // 8cf592: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cf593: call 0x90d130
        R.push((R.eax >>> 0)); // 8cf598: push eax
        R.push(0x9870e8); // 8cf599: push 0x9870e8
        R.push(0xae24d0); // 8cf59e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8cf5a3: call 0x944c9f
        R.push(0x0); // 8cf5a8: push 0
        R.push(0xae24d0); // 8cf5aa: push 0xae24d0
        R.push(0x9870e0); // 8cf5af: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8cf5b4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8cf5b9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8cf5bc: mov dword ptr [0xb67a34], 0
        pc = 0x8cf5c6; continue;
      case 0x8cf5c6:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 8cf5c6: mov ecx, dword ptr [esp + 0x224]
        R.esi = (R.pop()) | 0; // 8cf5cd: pop esi
        /* fs */ // 8cf5ce: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x22c, 32)) | 0; // 8cf5d5: add esp, 0x22c
        return R.ret(2); // 8cf5db: ret 8
      default: throw new Error(`f_8cf470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
