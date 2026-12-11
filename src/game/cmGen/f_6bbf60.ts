// 0x6bbf60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b57c0=1tc, 5b5910=2tc, 6d4330=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bbf60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bbf60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bbf60:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 6bbf60: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 6bbf63: push ebx
        R.push((R.ebp >>> 0)); // 6bbf64: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 6bbf65: mov ebp, ecx
        R.push((R.esi >>> 0)); // 6bbf67: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bbf68: xor bl, bl
        R.push((R.edi >>> 0)); // 6bbf6a: push edi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bbf6b: mov byte ptr [esp + 0x14], bl
        R.edi = (((R.ebp + 0x91e2) | 0)) | 0; // 6bbf6f: lea edi, [ebp + 0x91e2]
        R.esi = (((R.ebp + 0x47af) | 0)) | 0; // 6bbf75: lea esi, [ebp + 0x47af]
        pc = 0x6bbf7b; continue;
      case 0x6bbf7b:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6bbf7b: mov byte ptr [esp + 0x10], 0
        pc = 0x6bbf80; continue;
      case 0x6bbf80:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbf80: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bbf82: test al, al
        if (R.cL) { pc = 0x6bbff1; continue; } // 6bbf84: jl 0x6bbff1
        pc = 0x6bbf86; continue;
      case 0x6bbf86:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bbf86: mov byte ptr [esp + 0x18], al
        R.ecx = ((R.edi >>> 0)) | 0; // 6bbf8a: mov ecx, edi
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bbf8c: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6bbf90: push eax
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6bbf91: call 0x5b57c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6bbf96: test al, 0x10
        if (R.zf) { pc = 0x6bbff1; continue; } // 6bbf98: je 0x6bbff1
        pc = 0x6bbf9a; continue;
      case 0x6bbf9a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbf9a: mov cl, byte ptr [esi]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bbf9c: mov byte ptr [esp + 0x1c], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 6bbfa0: mov ecx, edi
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bbfa2: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6bbfa6: push edx
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6bbfa7: call 0x5b57c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6bbfac: test al, 4
        if (R.zf) { pc = 0x6bbff1; continue; } // 6bbfae: je 0x6bbff1
        pc = 0x6bbfb0; continue;
      case 0x6bbfb0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6bbfb0: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6bbfb4: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 6bbfb8: push eax
        R.push((R.ecx >>> 0)); // 6bbfb9: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bbfba: mov ecx, ebp
        R.call(0x6d4330, { n: 2, thisEcx: true, calleeClean: true }); // 6bbfbc: call 0x6d4330
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bbfc1: xor ecx, ecx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bbfc3: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bbfc5: sete cl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bbfc8: movsx eax, al
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6bbfcb: lea edx, [ecx + ecx*4]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6bbfce: lea eax, [eax + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bbfd1: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbfd8: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bbfda: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbfdd: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbfdf: mov al, byte ptr [esi]
        R.edx = (R.m.u32(((R.ebp + R.ecx * 2 + 0x47ff) | 0) >>> 0)) | 0; // 6bbfe1: mov edx, dword ptr [ebp + ecx*2 + 0x47ff]
        R.ecx = ((R.edi >>> 0)) | 0; // 6bbfe8: mov ecx, edi
        R.push((R.edx >>> 0)); // 6bbfea: push edx
        R.push((R.eax >>> 0)); // 6bbfeb: push eax
        R.call(0x5b5910, { n: 2, thisEcx: true, calleeClean: true }); // 6bbfec: call 0x5b5910
        pc = 0x6bbff1; continue;
      case 0x6bbff1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbff1: mov al, byte ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6bbff5: add esi, 0x1be
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bbffb: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6bbffd: cmp al, 0x14
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bbfff: mov byte ptr [esp + 0x10], al
        if (R.cL) { pc = 0x6bbf80; continue; } // 6bc003: jl 0x6bbf80
        pc = 0x6bc009; continue;
      case 0x6bc009:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bc009: inc bl
        R.edi = (R.add((R.edi >>> 0), 0x18e3, 32)) | 0; // 6bc00b: add edi, 0x18e3
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6bc011: cmp bl, 2
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bc014: mov byte ptr [esp + 0x14], bl
        if (R.cL) { pc = 0x6bbf7b; continue; } // 6bc018: jl 0x6bbf7b
        pc = 0x6bc01e; continue;
      case 0x6bc01e:
        R.edi = (R.pop()) | 0; // 6bc01e: pop edi
        R.esi = (R.pop()) | 0; // 6bc01f: pop esi
        R.ebp = (R.pop()) | 0; // 6bc020: pop ebp
        R.ebx = (R.pop()) | 0; // 6bc021: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6bc022: add esp, 0x10
        return R.ret(0); // 6bc025: ret 
      default: throw new Error(`f_6bbf60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
