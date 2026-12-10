// 0x8b3640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8b2be0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b3640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b3640;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8b3640:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 8b3640: sub esp, 0x208
        R.push((R.esi >>> 0)); // 8b3646: push esi
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8b3647: mov esi, dword ptr [esp + 0x210]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8b364e: test esi, esi
        if (R.zf) { pc = 0x8b3749; continue; } // 8b3650: je 0x8b3749
        pc = 0x8b3656; continue;
      case 0x8b3656:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8b3656: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b3659: test eax, eax
        if (R.zf) { pc = 0x8b3749; continue; } // 8b365b: je 0x8b3749
        pc = 0x8b3661; continue;
      case 0x8b3661:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b3661: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + 0x651d) | 0) >>> 0)) | 0; // 8b3663: mov edx, dword ptr [ecx + 0x651d]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8b3669: lea eax, [eax + eax*2]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 8b366c: lea eax, [edx + eax*2]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 8b366f: mov edx, dword ptr [esp + 0x214]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8b3676: test edx, edx
        if (R.zf) { pc = 0x8b36aa; continue; } // 8b3678: je 0x8b36aa
        pc = 0x8b367a; continue;
      case 0x8b367a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xde1f3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b367a: mov al, byte ptr [0xde1f3f]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0xde1f40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b367f: mov dl, byte ptr [0xde1f40]
        R.m.w8(((R.esp + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b3685: mov byte ptr [esp + 4], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xde1f3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3689: mov al, byte ptr [0xde1f3d]
        R.m.w8(((R.esp + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b368e: mov byte ptr [esp + 5], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0xde1f3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3692: mov dl, byte ptr [0xde1f3c]
        R.m.w8(((R.esp + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b3698: mov byte ptr [esp + 6], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xde1f3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b369c: mov al, byte ptr [0xde1f3e]
        R.m.w8(((R.esp + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b36a1: mov byte ptr [esp + 7], dl
        pc = 0x8b3730; continue; // 8b36a5: jmp 0x8b3730
      case 0x8b36aa:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b36aa: mov dl, byte ptr [eax + 3]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36ad: shl dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36b0: sar dl, 4
        R.m.w8(((0xde1f3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b36b3: mov byte ptr [0xde1f3f], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b36b9: mov dl, byte ptr [eax + 3]
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36bc: sar dl, 4
        R.m.w8(((0xde1f40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b36bf: mov byte ptr [0xde1f40], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b36c5: mov dl, byte ptr [eax + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36c8: shl dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36cb: sar dl, 4
        R.m.w8(((0xde1f3d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b36ce: mov byte ptr [0xde1f3d], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b36d4: mov dl, byte ptr [eax + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36d7: sar dl, 4
        R.m.w8(((0xde1f3c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b36da: mov byte ptr [0xde1f3c], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b36e0: mov dl, byte ptr [eax + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36e3: shl dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36e6: sar dl, 4
        R.m.w8(((0xde1f3e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b36e9: mov byte ptr [0xde1f3e], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b36ef: mov dl, byte ptr [eax + 3]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36f2: shl dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b36f5: sar dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b36f8: neg dl
        R.m.w8(((R.esp + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b36fa: mov byte ptr [esp + 4], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b36fe: mov dl, byte ptr [eax + 3]
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b3701: sar dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b3704: neg dl
        R.m.w8(((R.esp + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b3706: mov byte ptr [esp + 5], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b370a: mov dl, byte ptr [eax + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b370d: shl dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b3710: sar dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b3713: neg dl
        R.m.w8(((R.esp + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b3715: mov byte ptr [esp + 6], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3719: mov dl, byte ptr [eax + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b371c: sar dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b371f: neg dl
        R.m.w8(((R.esp + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b3721: mov byte ptr [esp + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b3725: mov al, byte ptr [eax + 5]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b3728: shl al, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b372b: sar al, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b372e: neg al
        pc = 0x8b3730; continue;
      case 0x8b3730:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 8b3730: lea edx, [esp + 4]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b3734: mov byte ptr [esp + 8], al
        R.push((R.edx >>> 0)); // 8b3738: push edx
        R.push((R.esi >>> 0)); // 8b3739: push esi
        R.call(0x8b2be0, { n: 2, thisEcx: true, calleeClean: true }); // 8b373a: call 0x8b2be0
        R.esi = (R.pop()) | 0; // 8b373f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8b3740: add esp, 0x208
        return R.ret(2); // 8b3746: ret 8
      case 0x8b3749:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8b3749: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 8b374d: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 8b3754: push eax
        R.push((R.ecx >>> 0)); // 8b3755: push ecx
        R.push(0x0); // 8b3756: push 0
        R.push(0x0); // 8b3758: push 0
        R.push(0xa8ccd0); // 8b375a: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b375f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3764: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8b3767: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 8b376b: lea eax, [esp + 0x10c]
        R.push(0x621); // 8b3772: push 0x621
        R.push((R.edx >>> 0)); // 8b3777: push edx
        R.push((R.eax >>> 0)); // 8b3778: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b3779: call 0x90d130
        R.push((R.eax >>> 0)); // 8b377e: push eax
        R.push(0x9870e8); // 8b377f: push 0x9870e8
        R.push(0xae24d0); // 8b3784: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b3789: call 0x944c9f
        R.push(0x0); // 8b378e: push 0
        R.push(0xae24d0); // 8b3790: push 0xae24d0
        R.push(0x9870e0); // 8b3795: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b379a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b379f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8b37a2: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 8b37ac: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8b37ad: add esp, 0x208
        return R.ret(2); // 8b37b3: ret 8
      default: throw new Error(`f_8b3640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
