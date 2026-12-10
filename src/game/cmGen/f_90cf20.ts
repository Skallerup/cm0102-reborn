// 0x90cf20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9466d0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90cf20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90cf20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90cf20:
        R.push((R.ebx >>> 0)); // 90cf20: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 90cf21: mov ebx, dword ptr [esp + 8]
        R.push((R.ebp >>> 0)); // 90cf25: push ebp
        R.push((R.esi >>> 0)); // 90cf26: push esi
        R.push((R.edi >>> 0)); // 90cf27: push edi
        R.edi = ((R.ebx >>> 0)) | 0; // 90cf28: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90cf2a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90cf2d: xor eax, eax
        R.str('repne scasb'); // 90cf2f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90cf31: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 90cf33: dec ecx
        R.sub((R.ecx >>> 0), 0x100, 32); // 90cf34: cmp ecx, 0x100
        if (!R.cL) { pc = 0x90cf60; continue; } // 90cf3a: jge 0x90cf60
        pc = 0x90cf3c; continue;
      case 0x90cf3c:
        R.edi = ((R.ebx >>> 0)) | 0; // 90cf3c: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90cf3e: or ecx, 0xffffffff
        R.str('repne scasb'); // 90cf41: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90cf43: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90cf45: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 90cf47: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90cf49: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90cf4b: mov edi, dword ptr [esp + 0x18]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90cf4f: shr ecx, 2
        R.str('rep movsd'); // 90cf52: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 90cf54: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90cf56: and ecx, 3
        R.str('rep movsb'); // 90cf59: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 90cf5b: pop edi
        R.esi = (R.pop()) | 0; // 90cf5c: pop esi
        R.ebp = (R.pop()) | 0; // 90cf5d: pop ebp
        R.ebx = (R.pop()) | 0; // 90cf5e: pop ebx
        return R.ret(0); // 90cf5f: ret 
      case 0x90cf60:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90cf60: mov al, byte ptr [ebx]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90cf62: mov ebp, dword ptr [esp + 0x18]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 90cf66: xor esi, esi
        R.edx = ((R.ebp >>> 0)) | 0; // 90cf68: mov edx, ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90cf6a: test al, al
        R.edi = (((R.ebx + 0x1) | 0)) | 0; // 90cf6c: lea edi, [ebx + 1]
        if (R.zf) { pc = 0x90cf88; continue; } // 90cf6f: je 0x90cf88
        pc = 0x90cf71; continue;
      case 0x90cf71:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 90cf71: cmp al, 0x20
        if (R.zf) { pc = 0x90cf81; continue; } // 90cf73: je 0x90cf81
        pc = 0x90cf75; continue;
      case 0x90cf75:
        R.sub((R.esi >>> 0), 0xff, 32); // 90cf75: cmp esi, 0xff
        if (R.zf) { pc = 0x90cf91; continue; } // 90cf7b: je 0x90cf91
        pc = 0x90cf7d; continue;
      case 0x90cf7d:
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90cf7d: mov byte ptr [edx], al
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 90cf7f: inc edx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 90cf80: inc esi
        pc = 0x90cf81; continue;
      case 0x90cf81:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90cf81: mov al, byte ptr [edi]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 90cf83: inc edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90cf84: test al, al
        if (!R.zf) { pc = 0x90cf71; continue; } // 90cf86: jne 0x90cf71
        pc = 0x90cf88; continue;
      case 0x90cf88:
        R.m.w8(((R.esi + R.ebp) | 0) >>> 0, 0x0); // 90cf88: mov byte ptr [esi + ebp], 0
        R.edi = (R.pop()) | 0; // 90cf8c: pop edi
        R.esi = (R.pop()) | 0; // 90cf8d: pop esi
        R.ebp = (R.pop()) | 0; // 90cf8e: pop ebp
        R.ebx = (R.pop()) | 0; // 90cf8f: pop ebx
        return R.ret(0); // 90cf90: ret 
      case 0x90cf91:
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 90cf91: mov byte ptr [edx], 0
        R.ecx = (((R.ecx + R.ebx + -0x8) | 0)) | 0; // 90cf94: lea ecx, [ecx + ebx - 8]
        R.push(0x8); // 90cf98: push 8
        R.edx = (((R.ebp + 0xf7) | 0)) | 0; // 90cf9a: lea edx, [ebp + 0xf7]
        R.push((R.ecx >>> 0)); // 90cfa0: push ecx
        R.push((R.edx >>> 0)); // 90cfa1: push edx
        R.call(0x9466d0, { n: 3, thisEcx: false, calleeClean: false }); // 90cfa2: call 0x9466d0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 90cfa7: add esp, 0xc
        R.m.w8(((R.ebp + 0xff) | 0) >>> 0, 0x0); // 90cfaa: mov byte ptr [ebp + 0xff], 0
        R.edi = (R.pop()) | 0; // 90cfb1: pop edi
        R.esi = (R.pop()) | 0; // 90cfb2: pop esi
        R.ebp = (R.pop()) | 0; // 90cfb3: pop ebp
        R.ebx = (R.pop()) | 0; // 90cfb4: pop ebx
        return R.ret(0); // 90cfb5: ret 
      default: throw new Error(`f_90cf20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
