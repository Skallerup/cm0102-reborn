// 0x7dd450 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 556940=2tc, 557280=3c, 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7dd450(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7dd450;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7dd450:
        R.push(0xffffffff); // 7dd450: push -1
        R.push(0x95ffb8); // 7dd452: push 0x95ffb8
        R.eax = (0) | 0; // 7dd457: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7dd45d: push eax
        /* fs */ // 7dd45e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 7dd465: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 7dd468: push ebx
        R.push((R.esi >>> 0)); // 7dd469: push esi
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7dd46a: mov esi, dword ptr [esp + 0x38]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7dd46e: xor bl, bl
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0xff); // 7dd470: mov byte ptr [esp + 0xb], 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd475: mov al, byte ptr [esi + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7dd478: test al, al
        if (!R.zf) { pc = 0x7dd487; continue; } // 7dd47a: jne 0x7dd487
        pc = 0x7dd47c; continue;
      case 0x7dd47c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd47c: mov al, byte ptr [esi + 0x2d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7dd47f: test al, al
        if (R.zf) { pc = 0x7dd58a; continue; } // 7dd481: je 0x7dd58a
        pc = 0x7dd487; continue;
      case 0x7dd487:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7dd487: mov eax, dword ptr [esi]
        R.push(0x1); // 7dd489: push 1
        R.push((R.eax >>> 0)); // 7dd48b: push eax
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 7dd48c: call 0x7e82e0
        R.sub(R.m.u8(((R.esi + 0x2d) | 0) >>> 0), 0x1, 8); // 7dd491: cmp byte ptr [esi + 0x2d], 1
        if (!R.zf) { pc = 0x7dd4a2; continue; } // 7dd495: jne 0x7dd4a2
        pc = 0x7dd497; continue;
      case 0x7dd497:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7dd497: mov bl, 1
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0x2); // 7dd499: mov byte ptr [esp + 0xb], 2
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7dd49e: mov byte ptr [esp + 0x38], bl
        pc = 0x7dd4a2; continue;
      case 0x7dd4a2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd4a2: mov cl, byte ptr [esi + 0x2c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7dd4a5: test cl, cl
        if (R.cBE) { pc = 0x7dd4cf; continue; } // 7dd4a7: jbe 0x7dd4cf
        pc = 0x7dd4a9; continue;
      case 0x7dd4a9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd4a9: mov dl, byte ptr [eax + 4]
        R.ecx = (0x3) | 0; // 7dd4ac: mov ecx, 3
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7dd4b1: inc dl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7dd4b3: mov byte ptr [eax + 4], dl
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7dd4b6: mov al, dl
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 7dd4b8: and eax, 0xff
        R.edx = R.eax < 0 ? -1 : 0; // 7dd4bd: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 7dd4be: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7dd4c0: test edx, edx
        if (!R.zf) { pc = 0x7dd4cf; continue; } // 7dd4c2: jne 0x7dd4cf
        pc = 0x7dd4c4; continue;
      case 0x7dd4c4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7dd4c4: inc bl
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0x1); // 7dd4c6: mov byte ptr [esp + 0xb], 1
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7dd4cb: mov byte ptr [esp + 0x38], cl
        pc = 0x7dd4cf; continue;
      case 0x7dd4cf:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7dd4cf: test bl, bl
        if (R.zf) { pc = 0x7dd58a; continue; } // 7dd4d1: je 0x7dd58a
        pc = 0x7dd4d7; continue;
      case 0x7dd4d7:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7dd4d7: lea ecx, [esp + 0x18]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7dd4db: call 0x54a110
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7dd4e0: lea edx, [esp + 0xc]
        R.push(0xae2c90); // 7dd4e4: push 0xae2c90
        R.push((R.edx >>> 0)); // 7dd4e9: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7dd4ea: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 7dd4ee: mov dword ptr [esp + 0x38], 0
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7dd4f6: mov byte ptr [esp + 0x1c], bl
        R.m.w16(((R.esp + 0x1e) | 0) >>> 0, 0xffff); // 7dd4fa: mov word ptr [esp + 0x1e], 0xffff
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x0); // 7dd501: mov byte ptr [esp + 0x1d], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7dd506: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd50b: mov al, byte ptr [esp + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd50f: mov dl, byte ptr [esi + 0x48]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7dd512: mov byte ptr [esp + 0x24], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd516: mov al, byte ptr [esp + 0x27]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7dd51a: movsx cx, byte ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 7dd520: and al, 0xfd
        R.m.w16(((R.esp + 0x25) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7dd522: mov word ptr [esp + 0x25], cx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7dd527: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7dd529: sete dl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7dd52c: mov ecx, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 7dd52e: and dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 7dd531: shl dl, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 7dd534: and al, 0xfb
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0xff); // 7dd536: mov byte ptr [esp + 0x20], 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7dd53b: or dl, al
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7dd53d: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7dd541: push eax
        R.push((R.ecx >>> 0)); // 7dd542: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7dd543: mov ecx, dword ptr [0xae28f0]
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, 0xff); // 7dd549: mov byte ptr [esp + 0x29], 0xff
        R.m.w8(((R.esp + 0x2a) | 0) >>> 0, 0x1); // 7dd54e: mov byte ptr [esp + 0x2a], 1
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, 0xff); // 7dd553: mov byte ptr [esp + 0x2b], 0xff
        R.m.w8(((R.esp + 0x2f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7dd558: mov byte ptr [esp + 0x2f], dl
        R.call(0x556940, { n: 2, thisEcx: true, calleeClean: true }); // 7dd55c: call 0x556940
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7dd561: mov edx, dword ptr [esp + 0x3c]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7dd565: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 7dd569: push edx
        R.push((R.eax >>> 0)); // 7dd56a: push eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7dd56b: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7dd56d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7dd570: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7dd573: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7dd576: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7dd57b: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7dd57e: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7dd57f: mov ecx, dword ptr [0xae28f0]
        R.call(0x557280, { n: 3, thisEcx: false, calleeClean: true }); // 7dd585: call 0x557280
        pc = 0x7dd58a; continue;
      case 0x7dd58a:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7dd58a: mov ecx, dword ptr [esp + 0x28]
        R.esi = (R.pop()) | 0; // 7dd58e: pop esi
        R.ebx = (R.pop()) | 0; // 7dd58f: pop ebx
        /* fs */ // 7dd590: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 7dd597: add esp, 0x2c
        return R.ret(2); // 7dd59a: ret 8
      default: throw new Error(`f_7dd450: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
