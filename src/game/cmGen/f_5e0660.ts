// 0x5e0660 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 5e12d0=0t, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e0660(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e0660;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e0660:
        R.push(0xffffffff); // 5e0660: push -1
        R.push(0x95a829); // 5e0662: push 0x95a829
        R.eax = (0) | 0; // 5e0667: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5e066d: push eax
        /* fs */ // 5e066e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5e0675: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 5e067b: push ebx
        R.push((R.esi >>> 0)); // 5e067c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5e067d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5e067f: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 5e0683: call 0x682200
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e0688: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5e0690: mov ecx, dword ptr [esp + 0x224]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e0697: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x7cc, 32)) | 0; // 5e069a: sub edx, 0x7cc
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e06a0: xor ebx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 5e06a2: and edx, 0x80000001
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 5e06a8: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96b400); // 5e06af: mov dword ptr [esi], 0x96b400
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5e06b5: mov word ptr [esi + 0x40], ax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5e06b9: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 5e06bc: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 5e06c0: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 5e06c7: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e06ce: mov byte ptr [esi + 0x50], bl
        if (!R.sf) { pc = 0x5e06d8; continue; } // 5e06d1: jns 0x5e06d8
        pc = 0x5e06d3; continue;
      case 0x5e06d3:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e06d3: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 5e06d4: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e06d7: inc edx
        pc = 0x5e06d8; continue;
      case 0x5e06d8:
        R.sub((R.edx >>> 0), 0x1, 32); // 5e06d8: cmp edx, 1
        if (R.zf) { pc = 0x5e06fb; continue; } // 5e06db: je 0x5e06fb
        pc = 0x5e06dd; continue;
      case 0x5e06dd:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 5e06dd: inc word ptr [esi + 0x40]
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e06e1: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7cc, 32)) | 0; // 5e06e5: sub eax, 0x7cc
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 5e06ea: and eax, 0x80000001
        if (!R.sf) { pc = 0x5e06f6; continue; } // 5e06ef: jns 0x5e06f6
        pc = 0x5e06f1; continue;
      case 0x5e06f1:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e06f1: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 5e06f2: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e06f5: inc eax
        pc = 0x5e06f6; continue;
      case 0x5e06f6:
        R.sub((R.eax >>> 0), 0x1, 32); // 5e06f6: cmp eax, 1
        if (!R.zf) { pc = 0x5e06dd; continue; } // 5e06f9: jne 0x5e06dd
        pc = 0x5e06fb; continue;
      case 0x5e06fb:
        R.push(0x1); // 5e06fb: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5e06fd: mov ecx, esi
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 5e06ff: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 5e0703: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e0708: test eax, eax
        if (!R.zf) { pc = 0x5e0803; continue; } // 5e070a: jne 0x5e0803
        pc = 0x5e0710; continue;
      case 0x5e0710:
        R.push(0xc); // 5e0710: push 0xc
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 5e0712: mov word ptr [esi + 0xd9], 0x28
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 5e071b: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 5e071e: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 5e0722: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x3); // 5e0729: mov dword ptr [esi + 0x2c], 3
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5e0730: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e0735: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 5e0738: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5e073a: mov dword ptr [esi + 0xc], eax
        R.call(0x5e12d0, { n: 0, thisEcx: true, calleeClean: false }); // 5e073d: call 0x5e12d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e0742: test eax, eax
        if (!R.zf) { pc = 0x5e0773; continue; } // 5e0744: jne 0x5e0773
        pc = 0x5e0746; continue;
      case 0x5e0746:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5e0746: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 5e074a: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 5e0751: push ecx
        R.push((R.edx >>> 0)); // 5e0752: push edx
        R.push((R.ebx >>> 0)); // 5e0753: push ebx
        R.push((R.ebx >>> 0)); // 5e0754: push ebx
        R.push(0x9cd640); // 5e0755: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e075a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e075f: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5e0762: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5e0766: lea ecx, [esp + 0x110]
        R.push(0x56); // 5e076d: push 0x56
        R.push((R.eax >>> 0)); // 5e076f: push eax
        R.push((R.ecx >>> 0)); // 5e0770: push ecx
        pc = 0x5e07d5; continue; // 5e0771: jmp 0x5e07d5
      case 0x5e0773:
        R.push(0x5ce); // 5e0773: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5e0778: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e077d: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5e0780: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e0784: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 5e0786: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x5e079a; continue; } // 5e078e: je 0x5e079a
        pc = 0x5e0790; continue;
      case 0x5e0790:
        R.push((R.esi >>> 0)); // 5e0790: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 5e0791: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 5e0793: call 0x49ee70
        pc = 0x5e079c; continue; // 5e0798: jmp 0x5e079c
      case 0x5e079a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e079a: xor eax, eax
        pc = 0x5e079c; continue;
      case 0x5e079c:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e079c: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e079e: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5e07a5: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x5e0803; continue; } // 5e07a8: jne 0x5e0803
        pc = 0x5e07aa; continue;
      case 0x5e07aa:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 5e07aa: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5e07b1: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5e07b5: push edx
        R.push((R.eax >>> 0)); // 5e07b6: push eax
        R.push((R.ebx >>> 0)); // 5e07b7: push ebx
        R.push((R.ebx >>> 0)); // 5e07b8: push ebx
        R.push(0x9cd640); // 5e07b9: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e07be: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e07c3: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5e07c6: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5e07cd: lea edx, [esp + 0x10]
        R.push(0x5d); // 5e07d1: push 0x5d
        R.push((R.ecx >>> 0)); // 5e07d3: push ecx
        R.push((R.edx >>> 0)); // 5e07d4: push edx
        pc = 0x5e07d5; continue;
      case 0x5e07d5:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e07d5: call 0x90d130
        R.push((R.eax >>> 0)); // 5e07da: push eax
        R.push(0x9870e8); // 5e07db: push 0x9870e8
        R.push(0xae24d0); // 5e07e0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e07e5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5e07ea: push ebx
        R.push(0xae24d0); // 5e07eb: push 0xae24d0
        R.push(0x9870e0); // 5e07f0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e07f5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e07fa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5e07fd: mov dword ptr [0xb67a34], ebx
        pc = 0x5e0803; continue;
      case 0x5e0803:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 5e0803: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 5e080a: mov eax, esi
        R.esi = (R.pop()) | 0; // 5e080c: pop esi
        R.ebx = (R.pop()) | 0; // 5e080d: pop ebx
        /* fs */ // 5e080e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 5e0815: add esp, 0x214
        return R.ret(2); // 5e081b: ret 8
      default: throw new Error(`f_5e0660: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
