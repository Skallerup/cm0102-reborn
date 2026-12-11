// 0x58b310 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 58bdb0=133t, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 944c9f=0, 944cf1=2, 944cff=5t, 944e46=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58b310(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58b310;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58b310:
        R.push(0xffffffff); // 58b310: push -1
        R.push(0x958d69); // 58b312: push 0x958d69
        R.eax = (0) | 0; // 58b317: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 58b31d: push eax
        /* fs */ // 58b31e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 58b325: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 58b32b: push ebx
        R.push((R.esi >>> 0)); // 58b32c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 58b32d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 58b32f: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 58b333: call 0x682200
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58b338: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 58b340: mov ecx, dword ptr [esp + 0x224]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 58b347: xor ebx, ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96a270); // 58b349: mov dword ptr [esi], 0x96a270
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 58b34f: mov dword ptr [esp + 0x218], ebx
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 58b356: mov word ptr [esi + 0x40], ax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 58b35a: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 58b35d: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 58b361: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 58b368: mov dword ptr [esi + 0x20], 0xffffffff
        pc = 0x58b36f; continue;
      case 0x58b36f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58b36f: mov ax, word ptr [esi + 0x40]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58b373: movsx edx, ax
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 58b376: and edx, 0x80000001
        if (!R.sf) { pc = 0x58b383; continue; } // 58b37c: jns 0x58b383
        pc = 0x58b37e; continue;
      case 0x58b37e:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 58b37e: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 58b37f: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 58b382: inc edx
        pc = 0x58b383; continue;
      case 0x58b383:
        if (R.zf) { pc = 0x58b38b; continue; } // 58b383: je 0x58b38b
        pc = 0x58b385; continue;
      case 0x58b385:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d1, 16); // 58b385: cmp ax, 0x7d1
        if (!R.zf) { pc = 0x58b392; continue; } // 58b389: jne 0x58b392
        pc = 0x58b38b; continue;
      case 0x58b38b:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 58b38b: inc eax
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 58b38c: mov word ptr [esi + 0x40], ax
        pc = 0x58b36f; continue; // 58b390: jmp 0x58b36f
      case 0x58b392:
        R.push(0x1); // 58b392: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 58b394: mov ecx, esi
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58b396: mov byte ptr [esi + 0x50], bl
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 58b399: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 58b39d: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58b3a2: test eax, eax
        if (!R.zf) { pc = 0x58b462; continue; } // 58b3a4: jne 0x58b462
        pc = 0x58b3aa; continue;
      case 0x58b3aa:
        R.push(0x8); // 58b3aa: push 8
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 58b3ac: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 58b3af: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 58b3b3: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x2); // 58b3ba: mov dword ptr [esi + 0x2c], 2
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 58b3c1: call 0x944e46
        R.push(0x5ce); // 58b3c6: push 0x5ce
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 58b3cb: mov dword ptr [esi + 0xc], eax
        R.call(0x944cf1, { n: 2, thisEcx: false, calleeClean: false }); // 58b3ce: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58b3d3: add esp, 8
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 58b3d6: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 58b3da: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 58b3dc: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x58b3f0; continue; } // 58b3e4: je 0x58b3f0
        pc = 0x58b3e6; continue;
      case 0x58b3e6:
        R.push((R.esi >>> 0)); // 58b3e6: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 58b3e7: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 58b3e9: call 0x49ee70
        pc = 0x58b3f2; continue; // 58b3ee: jmp 0x58b3f2
      case 0x58b3f0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58b3f0: xor eax, eax
        pc = 0x58b3f2; continue;
      case 0x58b3f2:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 58b3f2: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58b3f4: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 58b3fb: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x58b45b; continue; } // 58b3fe: jne 0x58b45b
        pc = 0x58b400; continue;
      case 0x58b400:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 58b400: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 58b404: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 58b40b: push eax
        R.push((R.ecx >>> 0)); // 58b40c: push ecx
        R.push((R.ebx >>> 0)); // 58b40d: push ebx
        R.push((R.ebx >>> 0)); // 58b40e: push ebx
        R.push(0x9c7474); // 58b40f: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58b414: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58b419: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 58b41c: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 58b420: lea eax, [esp + 0x110]
        R.push(0x53); // 58b427: push 0x53
        R.push((R.edx >>> 0)); // 58b429: push edx
        R.push((R.eax >>> 0)); // 58b42a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58b42b: call 0x90d130
        R.push((R.eax >>> 0)); // 58b430: push eax
        R.push(0x9870e8); // 58b431: push 0x9870e8
        R.push(0xae24d0); // 58b436: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58b43b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 58b440: push ebx
        R.push(0xae24d0); // 58b441: push 0xae24d0
        R.push(0x9870e0); // 58b446: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58b44b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58b450: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 58b453: mov dword ptr [0xb67a34], ebx
        pc = 0x58b462; continue; // 58b459: jmp 0x58b462
      case 0x58b45b:
        R.ecx = ((R.esi >>> 0)) | 0; // 58b45b: mov ecx, esi
        R.call(0x58bdb0, { n: 133, thisEcx: true, calleeClean: false }); // 58b45d: call 0x58bdb0
        pc = 0x58b462; continue;
      case 0x58b462:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 58b462: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 58b469: mov eax, esi
        R.esi = (R.pop()) | 0; // 58b46b: pop esi
        R.ebx = (R.pop()) | 0; // 58b46c: pop ebx
        /* fs */ // 58b46d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 58b474: add esp, 0x214
        return R.ret(2); // 58b47a: ret 8
      default: throw new Error(`f_58b310: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
