// 0x79f530 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 7a0230=0t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79f530(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79f530;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79f530:
        R.push(0xffffffff); // 79f530: push -1
        R.push(0x95efb9); // 79f532: push 0x95efb9
        R.eax = (0) | 0; // 79f537: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 79f53d: push eax
        /* fs */ // 79f53e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 79f545: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 79f54b: push ebx
        R.push((R.esi >>> 0)); // 79f54c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 79f54d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 79f54f: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 79f553: call 0x682200
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79f558: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 79f560: mov ecx, dword ptr [esp + 0x224]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79f567: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x7cc, 32)) | 0; // 79f56a: sub edx, 0x7cc
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79f570: xor ebx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 79f572: and edx, 0x80000003
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 79f578: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96e1d0); // 79f57f: mov dword ptr [esi], 0x96e1d0
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79f585: mov word ptr [esi + 0x40], ax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 79f589: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 79f58c: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 79f590: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 79f597: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79f59e: mov byte ptr [esi + 0x50], bl
        if (!R.sf) { pc = 0x79f5a8; continue; } // 79f5a1: jns 0x79f5a8
        pc = 0x79f5a3; continue;
      case 0x79f5a3:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 79f5a3: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 79f5a4: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 79f5a7: inc edx
        pc = 0x79f5a8; continue;
      case 0x79f5a8:
        if (R.zf) { pc = 0x79f5c5; continue; } // 79f5a8: je 0x79f5c5
        pc = 0x79f5aa; continue;
      case 0x79f5aa:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 79f5aa: inc word ptr [esi + 0x40]
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79f5ae: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7cc, 32)) | 0; // 79f5b2: sub eax, 0x7cc
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 79f5b7: and eax, 0x80000003
        if (!R.sf) { pc = 0x79f5c3; continue; } // 79f5bc: jns 0x79f5c3
        pc = 0x79f5be; continue;
      case 0x79f5be:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 79f5be: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 79f5bf: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79f5c2: inc eax
        pc = 0x79f5c3; continue;
      case 0x79f5c3:
        if (!R.zf) { pc = 0x79f5aa; continue; } // 79f5c3: jne 0x79f5aa
        pc = 0x79f5c5; continue;
      case 0x79f5c5:
        R.push(0x1); // 79f5c5: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 79f5c7: mov ecx, esi
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 79f5c9: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 79f5cd: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79f5d2: test eax, eax
        if (!R.zf) { pc = 0x79f6cd; continue; } // 79f5d4: jne 0x79f6cd
        pc = 0x79f5da; continue;
      case 0x79f5da:
        R.push(0x10); // 79f5da: push 0x10
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 79f5dc: mov word ptr [esi + 0xd9], 0x28
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 79f5e5: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 79f5e8: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 79f5ec: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x4); // 79f5f3: mov dword ptr [esi + 0x2c], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 79f5fa: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79f5ff: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 79f602: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 79f604: mov dword ptr [esi + 0xc], eax
        R.call(0x7a0230, { n: 0, thisEcx: true, calleeClean: false }); // 79f607: call 0x7a0230
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79f60c: test eax, eax
        if (!R.zf) { pc = 0x79f63d; continue; } // 79f60e: jne 0x79f63d
        pc = 0x79f610; continue;
      case 0x79f610:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 79f610: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 79f614: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 79f61b: push ecx
        R.push((R.edx >>> 0)); // 79f61c: push edx
        R.push((R.ebx >>> 0)); // 79f61d: push ebx
        R.push((R.ebx >>> 0)); // 79f61e: push ebx
        R.push(0xa6a360); // 79f61f: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79f624: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79f629: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 79f62c: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 79f630: lea ecx, [esp + 0x110]
        R.push(0x56); // 79f637: push 0x56
        R.push((R.eax >>> 0)); // 79f639: push eax
        R.push((R.ecx >>> 0)); // 79f63a: push ecx
        pc = 0x79f69f; continue; // 79f63b: jmp 0x79f69f
      case 0x79f63d:
        R.push(0x5ce); // 79f63d: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 79f642: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79f647: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 79f64a: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79f64e: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 79f650: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x79f664; continue; } // 79f658: je 0x79f664
        pc = 0x79f65a; continue;
      case 0x79f65a:
        R.push((R.esi >>> 0)); // 79f65a: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 79f65b: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 79f65d: call 0x49ee70
        pc = 0x79f666; continue; // 79f662: jmp 0x79f666
      case 0x79f664:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79f664: xor eax, eax
        pc = 0x79f666; continue;
      case 0x79f666:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79f666: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79f668: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 79f66f: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x79f6cd; continue; } // 79f672: jne 0x79f6cd
        pc = 0x79f674; continue;
      case 0x79f674:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 79f674: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 79f67b: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 79f67f: push edx
        R.push((R.eax >>> 0)); // 79f680: push eax
        R.push((R.ebx >>> 0)); // 79f681: push ebx
        R.push((R.ebx >>> 0)); // 79f682: push ebx
        R.push(0xa6a360); // 79f683: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79f688: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79f68d: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 79f690: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 79f697: lea edx, [esp + 0x10]
        R.push(0x5d); // 79f69b: push 0x5d
        R.push((R.ecx >>> 0)); // 79f69d: push ecx
        R.push((R.edx >>> 0)); // 79f69e: push edx
        pc = 0x79f69f; continue;
      case 0x79f69f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 79f69f: call 0x90d130
        R.push((R.eax >>> 0)); // 79f6a4: push eax
        R.push(0x9870e8); // 79f6a5: push 0x9870e8
        R.push(0xae24d0); // 79f6aa: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 79f6af: call 0x944c9f
        R.push((R.ebx >>> 0)); // 79f6b4: push ebx
        R.push(0xae24d0); // 79f6b5: push 0xae24d0
        R.push(0x9870e0); // 79f6ba: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 79f6bf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79f6c4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 79f6c7: mov dword ptr [0xb67a34], ebx
        pc = 0x79f6cd; continue;
      case 0x79f6cd:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 79f6cd: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 79f6d4: mov eax, esi
        R.esi = (R.pop()) | 0; // 79f6d6: pop esi
        R.ebx = (R.pop()) | 0; // 79f6d7: pop ebx
        /* fs */ // 79f6d8: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 79f6df: add esp, 0x214
        return R.ret(2); // 79f6e5: ret 8
      default: throw new Error(`f_79f530: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
