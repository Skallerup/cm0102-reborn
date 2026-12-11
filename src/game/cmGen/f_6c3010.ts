// 0x6c3010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f09b0=2tcf, 714d30=0t, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c3010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c3010;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c3010:
        R.push((R.ebx >>> 0)); // 6c3010: push ebx
        R.push((R.ebp >>> 0)); // 6c3011: push ebp
        R.push((R.esi >>> 0)); // 6c3012: push esi
        R.push((R.edi >>> 0)); // 6c3013: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c3014: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 6c3018: mov esi, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c301a: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c301c: call 0x714d30
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c3021: mov ebp, dword ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c3025: mov bl, al
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c3027: mov eax, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 6c302b: push ebp
        R.push((R.eax >>> 0)); // 6c302c: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6c302d: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c302f: call 0x6f09b0
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); // 6c3034: fst dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6c3038: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c303e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3040: test ah, 0x40
        if (R.zf) { pc = 0x6c3052; continue; } // 6c3043: je 0x6c3052
        pc = 0x6c3045; continue;
      case 0x6c3045:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c3045: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3047: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c304c: cmp ax, 1
        if (!R.zf) { pc = 0x6c30c6; continue; } // 6c3050: jne 0x6c30c6
        pc = 0x6c3052; continue;
      case 0x6c3052:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c3052: movsx ecx, bl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c3055: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c305c: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c305e: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c3061: sub eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c3063: xor bl, bl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c3065: lea ecx, [eax + eax*4]
        R.esi = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6c3068: lea esi, [esi + ecx*8 + 0x4796]
        pc = 0x6c306f; continue;
      case 0x6c306f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c306f: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3072: test al, al
        if (R.cL) { pc = 0x6c30b9; continue; } // 6c3074: jl 0x6c30b9
        pc = 0x6c3076; continue;
      case 0x6c3076:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 6c3076: cmp edi, esi
        if (R.zf) { pc = 0x6c30b9; continue; } // 6c3078: je 0x6c30b9
        pc = 0x6c307a; continue;
      case 0x6c307a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c307a: mov al, byte ptr [esi + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c307d: test al, al
        if (!R.zf) { pc = 0x6c30b9; continue; } // 6c307f: jne 0x6c30b9
        pc = 0x6c3081; continue;
      case 0x6c3081:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c3081: mov edx, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 6c3085: push ebp
        R.push((R.edx >>> 0)); // 6c3086: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3087: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3089: call 0x6f09b0
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); // 6c308e: fst dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x1c) | 0))); R.fpop(); // 6c3092: fcomp dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3096: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c3098: test ah, 1
        if (!R.zf) { pc = 0x6c30cf; continue; } // 6c309b: jne 0x6c30cf
        pc = 0x6c309d; continue;
      case 0x6c309d:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c309d: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c309f: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c30a4: cmp ax, 1
        if (!R.zf) { pc = 0x6c30b9; continue; } // 6c30a8: jne 0x6c30b9
        pc = 0x6c30aa; continue;
      case 0x6c30aa:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6c30aa: fld dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x1c) | 0))); R.fpop(); // 6c30ae: fcomp dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c30b2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c30b4: test ah, 0x40
        if (!R.zf) { pc = 0x6c30cf; continue; } // 6c30b7: jne 0x6c30cf
        pc = 0x6c30b9; continue;
      case 0x6c30b9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c30b9: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c30bb: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c30c1: cmp bl, 0x14
        if (R.cL) { pc = 0x6c306f; continue; } // 6c30c4: jl 0x6c306f
        pc = 0x6c30c6; continue;
      case 0x6c30c6:
        R.edi = (R.pop()) | 0; // 6c30c6: pop edi
        R.esi = (R.pop()) | 0; // 6c30c7: pop esi
        R.ebp = (R.pop()) | 0; // 6c30c8: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6c30c9: mov al, 1
        R.ebx = (R.pop()) | 0; // 6c30cb: pop ebx
        return R.ret(3); // 6c30cc: ret 0xc
      case 0x6c30cf:
        R.edi = (R.pop()) | 0; // 6c30cf: pop edi
        R.esi = (R.pop()) | 0; // 6c30d0: pop esi
        R.ebp = (R.pop()) | 0; // 6c30d1: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c30d2: xor al, al
        R.ebx = (R.pop()) | 0; // 6c30d4: pop ebx
        return R.ret(3); // 6c30d5: ret 0xc
      default: throw new Error(`f_6c3010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
