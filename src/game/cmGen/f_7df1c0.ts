// 0x7df1c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 556940=2tc, 557280=3c, 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7df1c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7df1c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7df1c0:
        R.push(0xffffffff); // 7df1c0: push -1
        R.push(0x9601a8); // 7df1c2: push 0x9601a8
        R.eax = (0) | 0; // 7df1c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7df1cd: push eax
        /* fs */ // 7df1ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 7df1d5: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 7df1d8: push ebx
        R.push((R.esi >>> 0)); // 7df1d9: push esi
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7df1da: mov esi, dword ptr [esp + 0x38]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7df1de: xor bl, bl
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0xff); // 7df1e0: mov byte ptr [esp + 0xb], 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df1e5: mov al, byte ptr [esi + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7df1e8: test al, al
        if (!R.zf) { pc = 0x7df1f7; continue; } // 7df1ea: jne 0x7df1f7
        pc = 0x7df1ec; continue;
      case 0x7df1ec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df1ec: mov al, byte ptr [esi + 0x2d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7df1ef: test al, al
        if (R.zf) { pc = 0x7df300; continue; } // 7df1f1: je 0x7df300
        pc = 0x7df1f7; continue;
      case 0x7df1f7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7df1f7: mov eax, dword ptr [esi]
        R.push(0x1); // 7df1f9: push 1
        R.push((R.eax >>> 0)); // 7df1fb: push eax
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 7df1fc: call 0x7e82e0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df201: mov dl, byte ptr [esi + 0x2d]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7df204: mov cl, 2
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 7df206: cmp dl, 1
        if (!R.zf) { pc = 0x7df215; continue; } // 7df209: jne 0x7df215
        pc = 0x7df20b; continue;
      case 0x7df20b:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7df20b: mov bl, 1
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7df20d: mov byte ptr [esp + 0xb], cl
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7df211: mov byte ptr [esp + 0x38], bl
        pc = 0x7df215; continue;
      case 0x7df215:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df215: mov dl, byte ptr [esi + 0x2c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7df218: test dl, dl
        if (R.cBE) { pc = 0x7df244; continue; } // 7df21a: jbe 0x7df244
        pc = 0x7df21c; continue;
      case 0x7df21c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df21c: mov dl, byte ptr [eax + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7df21f: inc dl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7df221: mov byte ptr [eax + 4], dl
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7df224: mov al, dl
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 7df226: and eax, 0xff
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 7df22b: and eax, 0x80000001
        if (!R.sf) { pc = 0x7df237; continue; } // 7df230: jns 0x7df237
        pc = 0x7df232; continue;
      case 0x7df232:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7df232: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 7df233: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7df236: inc eax
        pc = 0x7df237; continue;
      case 0x7df237:
        if (!R.zf) { pc = 0x7df244; continue; } // 7df237: jne 0x7df244
        pc = 0x7df239; continue;
      case 0x7df239:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7df239: inc bl
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0x1); // 7df23b: mov byte ptr [esp + 0xb], 1
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7df240: mov byte ptr [esp + 0x38], cl
        pc = 0x7df244; continue;
      case 0x7df244:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7df244: test bl, bl
        if (R.zf) { pc = 0x7df300; continue; } // 7df246: je 0x7df300
        pc = 0x7df24c; continue;
      case 0x7df24c:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7df24c: lea ecx, [esp + 0x18]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7df250: call 0x54a110
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7df255: lea ecx, [esp + 0xc]
        R.push(0xae2c90); // 7df259: push 0xae2c90
        R.push((R.ecx >>> 0)); // 7df25e: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7df25f: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 7df263: mov dword ptr [esp + 0x38], 0
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7df26b: mov byte ptr [esp + 0x1c], bl
        R.m.w16(((R.esp + 0x1e) | 0) >>> 0, 0xffff); // 7df26f: mov word ptr [esp + 0x1e], 0xffff
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x0); // 7df276: mov byte ptr [esp + 0x1d], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7df27b: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7df280: movsx ax, byte ptr [esp + 0x38]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df286: mov cl, byte ptr [esi + 0x48]
        R.m.w16(((R.esp + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7df289: mov word ptr [esp + 0x25], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df28e: mov al, byte ptr [esp + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7df292: mov dl, byte ptr [esp + 0xb]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 7df296: and al, 0xfd
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7df298: mov byte ptr [esp + 0x24], dl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7df29c: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7df29e: sete cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 7df2a1: and cl, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 7df2a4: and al, 0xfb
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 7df2a6: shl cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7df2a9: or cl, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7df2ab: mov eax, dword ptr [esi]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7df2ad: lea edx, [esp + 0x14]
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7df2b1: mov byte ptr [esp + 0x27], cl
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7df2b5: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7df2bb: push edx
        R.push((R.eax >>> 0)); // 7df2bc: push eax
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0xff); // 7df2bd: mov byte ptr [esp + 0x28], 0xff
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, 0xff); // 7df2c2: mov byte ptr [esp + 0x29], 0xff
        R.m.w8(((R.esp + 0x2a) | 0) >>> 0, 0xff); // 7df2c7: mov byte ptr [esp + 0x2a], 0xff
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, 0x0); // 7df2cc: mov byte ptr [esp + 0x2b], 0
        R.call(0x556940, { n: 2, thisEcx: true, calleeClean: true }); // 7df2d1: call 0x556940
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7df2d6: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7df2d8: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7df2dc: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 7df2e0: push ecx
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 7df2e1: lea eax, [esi + esi*4]
        R.push((R.edx >>> 0)); // 7df2e4: push edx
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7df2e5: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 7df2eb: lea eax, [esi + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7df2ee: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7df2f1: lea eax, [edx + ecx*2]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7df2f4: mov ecx, dword ptr [0xae28f0]
        R.push((R.eax >>> 0)); // 7df2fa: push eax
        R.call(0x557280, { n: 3, thisEcx: false, calleeClean: true }); // 7df2fb: call 0x557280
        pc = 0x7df300; continue;
      case 0x7df300:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7df300: mov ecx, dword ptr [esp + 0x28]
        R.esi = (R.pop()) | 0; // 7df304: pop esi
        R.ebx = (R.pop()) | 0; // 7df305: pop ebx
        /* fs */ // 7df306: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 7df30d: add esp, 0x2c
        return R.ret(2); // 7df310: ret 8
      default: throw new Error(`f_7df1c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
