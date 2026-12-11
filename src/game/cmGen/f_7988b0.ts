// 0x7988b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 799690=0t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7988b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7988b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7988b0:
        R.push(0xffffffff); // 7988b0: push -1
        R.push(0x95eb79); // 7988b2: push 0x95eb79
        R.eax = (0) | 0; // 7988b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7988bd: push eax
        /* fs */ // 7988be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 7988c5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 7988cb: push ebx
        R.push((R.esi >>> 0)); // 7988cc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7988cd: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 7988cf: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 7988d3: call 0x682200
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7988d8: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7988e0: mov ecx, dword ptr [esp + 0x224]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7988e7: xor ebx, ebx
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d2, 16); // 7988e9: cmp ax, 0x7d2
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 7988ed: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96e0cc); // 7988f4: mov dword ptr [esi], 0x96e0cc
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7988fa: mov word ptr [esi + 0x40], ax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7988fe: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 798901: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 798905: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 79890c: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 798913: mov byte ptr [esi + 0x50], bl
        if (!R.cL) { pc = 0x79891e; continue; } // 798916: jge 0x79891e
        pc = 0x798918; continue;
      case 0x798918:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, 0x7d2); // 798918: mov word ptr [esi + 0x40], 0x7d2
        pc = 0x79891e; continue;
      case 0x79891e:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79891e: movsx edx, word ptr [esi + 0x40]
        R.edx = (R.sub((R.edx >>> 0), 0x7cc, 32)) | 0; // 798922: sub edx, 0x7cc
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 798928: and edx, 0x80000001
        if (!R.sf) { pc = 0x798935; continue; } // 79892e: jns 0x798935
        pc = 0x798930; continue;
      case 0x798930:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 798930: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 798931: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 798934: inc edx
        pc = 0x798935; continue;
      case 0x798935:
        if (R.zf) { pc = 0x798952; continue; } // 798935: je 0x798952
        pc = 0x798937; continue;
      case 0x798937:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 798937: inc word ptr [esi + 0x40]
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79893b: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7cc, 32)) | 0; // 79893f: sub eax, 0x7cc
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 798944: and eax, 0x80000001
        if (!R.sf) { pc = 0x798950; continue; } // 798949: jns 0x798950
        pc = 0x79894b; continue;
      case 0x79894b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 79894b: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 79894c: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79894f: inc eax
        pc = 0x798950; continue;
      case 0x798950:
        if (!R.zf) { pc = 0x798937; continue; } // 798950: jne 0x798937
        pc = 0x798952; continue;
      case 0x798952:
        R.push(0x1); // 798952: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 798954: mov ecx, esi
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 798956: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 79895a: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79895f: test eax, eax
        if (!R.zf) { pc = 0x798a5a; continue; } // 798961: jne 0x798a5a
        pc = 0x798967; continue;
      case 0x798967:
        R.push(0x8); // 798967: push 8
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 798969: mov word ptr [esi + 0xd9], 0x28
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 798972: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 798975: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 798979: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x2); // 798980: mov dword ptr [esi + 0x2c], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 798987: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79898c: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 79898f: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 798991: mov dword ptr [esi + 0xc], eax
        R.call(0x799690, { n: 0, thisEcx: true, calleeClean: false }); // 798994: call 0x799690
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 798999: test eax, eax
        if (!R.zf) { pc = 0x7989ca; continue; } // 79899b: jne 0x7989ca
        pc = 0x79899d; continue;
      case 0x79899d:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 79899d: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7989a1: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 7989a8: push ecx
        R.push((R.edx >>> 0)); // 7989a9: push edx
        R.push((R.ebx >>> 0)); // 7989aa: push ebx
        R.push((R.ebx >>> 0)); // 7989ab: push ebx
        R.push(0xa6a0ec); // 7989ac: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7989b1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7989b6: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7989b9: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7989bd: lea ecx, [esp + 0x110]
        R.push(0x57); // 7989c4: push 0x57
        R.push((R.eax >>> 0)); // 7989c6: push eax
        R.push((R.ecx >>> 0)); // 7989c7: push ecx
        pc = 0x798a2c; continue; // 7989c8: jmp 0x798a2c
      case 0x7989ca:
        R.push(0x5ce); // 7989ca: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7989cf: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7989d4: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7989d7: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7989db: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 7989dd: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x7989f1; continue; } // 7989e5: je 0x7989f1
        pc = 0x7989e7; continue;
      case 0x7989e7:
        R.push((R.esi >>> 0)); // 7989e7: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 7989e8: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 7989ea: call 0x49ee70
        pc = 0x7989f3; continue; // 7989ef: jmp 0x7989f3
      case 0x7989f1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7989f1: xor eax, eax
        pc = 0x7989f3; continue;
      case 0x7989f3:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7989f3: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7989f5: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7989fc: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x798a5a; continue; } // 7989ff: jne 0x798a5a
        pc = 0x798a01; continue;
      case 0x798a01:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 798a01: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 798a08: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 798a0c: push edx
        R.push((R.eax >>> 0)); // 798a0d: push eax
        R.push((R.ebx >>> 0)); // 798a0e: push ebx
        R.push((R.ebx >>> 0)); // 798a0f: push ebx
        R.push(0xa6a0ec); // 798a10: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 798a15: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 798a1a: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 798a1d: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 798a24: lea edx, [esp + 0x10]
        R.push(0x5e); // 798a28: push 0x5e
        R.push((R.ecx >>> 0)); // 798a2a: push ecx
        R.push((R.edx >>> 0)); // 798a2b: push edx
        pc = 0x798a2c; continue;
      case 0x798a2c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 798a2c: call 0x90d130
        R.push((R.eax >>> 0)); // 798a31: push eax
        R.push(0x9870e8); // 798a32: push 0x9870e8
        R.push(0xae24d0); // 798a37: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 798a3c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 798a41: push ebx
        R.push(0xae24d0); // 798a42: push 0xae24d0
        R.push(0x9870e0); // 798a47: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 798a4c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 798a51: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 798a54: mov dword ptr [0xb67a34], ebx
        pc = 0x798a5a; continue;
      case 0x798a5a:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 798a5a: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 798a61: mov eax, esi
        R.esi = (R.pop()) | 0; // 798a63: pop esi
        R.ebx = (R.pop()) | 0; // 798a64: pop ebx
        /* fs */ // 798a65: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 798a6c: add esp, 0x214
        return R.ret(2); // 798a72: ret 8
      default: throw new Error(`f_7988b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
