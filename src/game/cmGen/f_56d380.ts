// 0x56d380 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5223a0=133t, 56d780=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56d380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56d380;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56d380:
        R.push(0xffffffff); // 56d380: push -1
        R.push(0x9581f9); // 56d382: push 0x9581f9
        R.eax = (0) | 0; // 56d387: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 56d38d: push eax
        /* fs */ // 56d38e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 56d395: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 56d39b: push ebx
        R.push((R.esi >>> 0)); // 56d39c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56d39d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 56d39f: mov dword ptr [esp + 0xc], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 56d3a3: call 0x518640
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 56d3a8: mov ecx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56d3af: mov ax, word ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56d3b7: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56d3b9: mov dword ptr [esi + 4], ecx
        R.push(0x1); // 56d3bc: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 56d3be: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 56d3c0: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x9699d4); // 56d3c7: mov dword ptr [esi], 0x9699d4
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56d3cd: mov word ptr [esi + 0x40], ax
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d3d1: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 56d3d7: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 56d3db: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 56d3de: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x1); // 56d3e5: mov byte ptr [esi + 0x42], 1
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 56d3e9: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, 0x5); // 56d3ed: mov byte ptr [esi + 0x4a], 5
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x9); // 56d3f1: mov byte ptr [esi + 0x50], 9
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d3f5: mov byte ptr [esi + 0xb1], bl
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 56d3fb: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56d400: test eax, eax
        if (!R.zf) { pc = 0x56d533; continue; } // 56d402: jne 0x56d533
        pc = 0x56d408; continue;
      case 0x56d408:
        R.ecx = ((R.esi >>> 0)) | 0; // 56d408: mov ecx, esi
        R.call(0x56d780, { n: 0, thisEcx: true, calleeClean: false }); // 56d40a: call 0x56d780
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56d40f: test eax, eax
        if (!R.cL) { pc = 0x56d443; continue; } // 56d411: jge 0x56d443
        pc = 0x56d413; continue;
      case 0x56d413:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56d413: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56d417: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 56d41e: push edx
        R.push((R.eax >>> 0)); // 56d41f: push eax
        R.push((R.ebx >>> 0)); // 56d420: push ebx
        R.push((R.ebx >>> 0)); // 56d421: push ebx
        R.push(0x9c425c); // 56d422: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d427: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d42c: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56d42f: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56d433: lea edx, [esp + 0x110]
        R.push(0x43); // 56d43a: push 0x43
        R.push((R.ecx >>> 0)); // 56d43c: push ecx
        R.push((R.edx >>> 0)); // 56d43d: push edx
        pc = 0x56d4fc; continue; // 56d43e: jmp 0x56d4fc
      case 0x56d443:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56d443: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 56d445: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 56d448: push ebx
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 56d449: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 56d44c: push ecx
        R.push((R.edx >>> 0)); // 56d44d: push edx
        R.push(0xffffffff); // 56d44e: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 56d450: mov ecx, esi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0x493e0); // 56d452: mov dword ptr [esi + 0x28], 0x493e0
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 56d459: call dword ptr [eax + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 56d45c: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 56d45e: mov dword ptr [esi + 0xa3], eax
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 56d464: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56d469: test eax, eax
        if (!R.cL) { pc = 0x56d49a; continue; } // 56d46b: jge 0x56d49a
        pc = 0x56d46d; continue;
      case 0x56d46d:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56d46d: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56d474: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 56d478: push eax
        R.push((R.ecx >>> 0)); // 56d479: push ecx
        R.push((R.ebx >>> 0)); // 56d47a: push ebx
        R.push((R.ebx >>> 0)); // 56d47b: push ebx
        R.push(0x9c425c); // 56d47c: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d481: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d486: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56d489: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 56d490: lea eax, [esp + 0x10]
        R.push(0x51); // 56d494: push 0x51
        R.push((R.edx >>> 0)); // 56d496: push edx
        R.push((R.eax >>> 0)); // 56d497: push eax
        pc = 0x56d4fc; continue; // 56d498: jmp 0x56d4fc
      case 0x56d49a:
        R.push(0x5ce); // 56d49a: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 56d49f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56d4a4: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 56d4a7: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d4ab: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 56d4ad: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x56d4c1; continue; } // 56d4b5: je 0x56d4c1
        pc = 0x56d4b7; continue;
      case 0x56d4b7:
        R.push((R.esi >>> 0)); // 56d4b7: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 56d4b8: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 56d4ba: call 0x49ee70
        pc = 0x56d4c3; continue; // 56d4bf: jmp 0x56d4c3
      case 0x56d4c1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56d4c1: xor eax, eax
        pc = 0x56d4c3; continue;
      case 0x56d4c3:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d4c3: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d4c5: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 56d4cc: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x56d52c; continue; } // 56d4cf: jne 0x56d52c
        pc = 0x56d4d1; continue;
      case 0x56d4d1:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 56d4d1: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56d4d8: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 56d4dc: push ecx
        R.push((R.edx >>> 0)); // 56d4dd: push edx
        R.push((R.ebx >>> 0)); // 56d4de: push ebx
        R.push((R.ebx >>> 0)); // 56d4df: push ebx
        R.push(0x9c425c); // 56d4e0: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d4e5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d4ea: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56d4ed: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56d4f4: lea ecx, [esp + 0x10]
        R.push(0x58); // 56d4f8: push 0x58
        R.push((R.eax >>> 0)); // 56d4fa: push eax
        R.push((R.ecx >>> 0)); // 56d4fb: push ecx
        pc = 0x56d4fc; continue;
      case 0x56d4fc:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56d4fc: call 0x90d130
        R.push((R.eax >>> 0)); // 56d501: push eax
        R.push(0x9870e8); // 56d502: push 0x9870e8
        R.push(0xae24d0); // 56d507: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56d50c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56d511: push ebx
        R.push(0xae24d0); // 56d512: push 0xae24d0
        R.push(0x9870e0); // 56d517: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56d51c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56d521: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56d524: mov dword ptr [0xb67a34], ebx
        pc = 0x56d533; continue; // 56d52a: jmp 0x56d533
      case 0x56d52c:
        R.ecx = ((R.esi >>> 0)) | 0; // 56d52c: mov ecx, esi
        R.call(0x5223a0, { n: 133, thisEcx: true, calleeClean: false }); // 56d52e: call 0x5223a0
        pc = 0x56d533; continue;
      case 0x56d533:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 56d533: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 56d53a: mov eax, esi
        R.esi = (R.pop()) | 0; // 56d53c: pop esi
        R.ebx = (R.pop()) | 0; // 56d53d: pop ebx
        /* fs */ // 56d53e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 56d545: add esp, 0x214
        return R.ret(2); // 56d54b: ret 8
      default: throw new Error(`f_56d380: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
