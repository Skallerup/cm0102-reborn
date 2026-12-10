// 0x946aae – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94c552=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_946aae(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x946aae;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x946aae:
        R.push((R.ebp >>> 0)); // 946aae: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 946aaf: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 946ab1: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 946ab4: push ebx
        R.push((R.esi >>> 0)); // 946ab5: push esi
        R.push((R.edi >>> 0)); // 946ab6: push edi
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 946ab7: mov edi, dword ptr [ebp + 8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 946aba: xor ebx, ebx
        R.esi = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 946abc: mov esi, dword ptr [edi + 0x10]
        R.sub(R.m.u32(((R.edi + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 946abf: cmp dword ptr [edi + 4], ebx
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.esi >>> 0)); // 946ac2: mov dword ptr [ebp - 0xc], esi
        if (!R.cL) { pc = 0x946aca; continue; } // 946ac5: jge 0x946aca
        pc = 0x946ac7; continue;
      case 0x946ac7:
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 946ac7: mov dword ptr [edi + 4], ebx
        pc = 0x946aca; continue;
      case 0x946aca:
        R.push(0x1); // 946aca: push 1
        R.push((R.ebx >>> 0)); // 946acc: push ebx
        R.push((R.esi >>> 0)); // 946acd: push esi
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 946ace: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 946ad3: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 946ad6: cmp eax, ebx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 946ad8: mov dword ptr [ebp - 4], eax
        if (R.cL) { pc = 0x946b38; continue; } // 946adb: jl 0x946b38
        pc = 0x946add; continue;
      case 0x946add:
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 946add: mov edx, dword ptr [edi + 0xc]
        R.logic(((R.edx >>> 0) & 0xffff) & 0x108, 16); // 946ae0: test dx, 0x108
        if (!R.zf) { pc = 0x946aef; continue; } // 946ae5: jne 0x946aef
        pc = 0x946ae7; continue;
      case 0x946ae7:
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x4) | 0) >>> 0), 32)) | 0; // 946ae7: sub eax, dword ptr [edi + 4]
        pc = 0x946c01; continue; // 946aea: jmp 0x946c01
      case 0x946aef:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 946aef: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 946af1: mov ecx, dword ptr [edi + 8]
        R.ebx = ((R.eax >>> 0)) | 0; // 946af4: mov ebx, eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 946af6: sub ebx, ecx
        R.logic(((R.edx >>> 0) & 0xff) & 0x3, 8); // 946af8: test dl, 3
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ebx >>> 0)); // 946afb: mov dword ptr [ebp - 8], ebx
        if (R.zf) { pc = 0x946b29; continue; } // 946afe: je 0x946b29
        pc = 0x946b00; continue;
      case 0x946b00:
        R.edx = ((R.esi >>> 0)) | 0; // 946b00: mov edx, esi
        R.ebx = ((R.esi >>> 0)) | 0; // 946b02: mov ebx, esi
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 946b04: sar edx, 5
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1f, 32)) | 0; // 946b07: and ebx, 0x1f
        R.edx = (R.m.u32(((R.edx * 4 + 0xde42e0) | 0) >>> 0)) | 0; // 946b0a: mov edx, dword ptr [edx*4 + 0xde42e0]
        R.logic(R.m.u8(((R.edx + R.ebx * 8 + 0x4) | 0) >>> 0) & 0x80, 8); // 946b11: test byte ptr [edx + ebx*8 + 4], 0x80
        if (R.zf) { pc = 0x946b40; continue; } // 946b16: je 0x946b40
        pc = 0x946b18; continue;
      case 0x946b18:
        R.edx = ((R.ecx >>> 0)) | 0; // 946b18: mov edx, ecx
        pc = 0x946b1a; continue;
      case 0x946b1a:
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 946b1a: cmp edx, eax
        if (!R.cf) { pc = 0x946b40; continue; } // 946b1c: jae 0x946b40
        pc = 0x946b1e; continue;
      case 0x946b1e:
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0xa, 8); // 946b1e: cmp byte ptr [edx], 0xa
        if (!R.zf) { pc = 0x946b26; continue; } // 946b21: jne 0x946b26
        pc = 0x946b23; continue;
      case 0x946b23:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 1, 32)); // 946b23: inc dword ptr [ebp - 8]
        pc = 0x946b26; continue;
      case 0x946b26:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 946b26: inc edx
        pc = 0x946b1a; continue; // 946b27: jmp 0x946b1a
      case 0x946b29:
        R.logic(((R.edx >>> 0) & 0xff) & 0x80, 8); // 946b29: test dl, 0x80
        if (!R.zf) { pc = 0x946b40; continue; } // 946b2c: jne 0x946b40
        pc = 0x946b2e; continue;
      case 0x946b2e:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x16); // 946b2e: mov dword ptr [0xde2f8c], 0x16
        pc = 0x946b38; continue;
      case 0x946b38:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 946b38: or eax, 0xffffffff
        pc = 0x946c01; continue; // 946b3b: jmp 0x946c01
      case 0x946b40:
        R.sub(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 0x0, 32); // 946b40: cmp dword ptr [ebp - 4], 0
        if (!R.zf) { pc = 0x946b4e; continue; } // 946b44: jne 0x946b4e
        pc = 0x946b46; continue;
      case 0x946b46:
        R.eax = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 946b46: mov eax, dword ptr [ebp - 8]
        pc = 0x946c01; continue; // 946b49: jmp 0x946c01
      case 0x946b4e:
        R.logic(R.m.u8(((R.edi + 0xc) | 0) >>> 0) & 0x1, 8); // 946b4e: test byte ptr [edi + 0xc], 1
        if (R.zf) { pc = 0x946bf9; continue; } // 946b52: je 0x946bf9
        pc = 0x946b58; continue;
      case 0x946b58:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 946b58: mov edx, dword ptr [edi + 4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 946b5b: test edx, edx
        if (!R.zf) { pc = 0x946b67; continue; } // 946b5d: jne 0x946b67
        pc = 0x946b5f; continue;
      case 0x946b5f:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x8) | 0) >>> 0) & (R.edx >>> 0), 32)); // 946b5f: and dword ptr [ebp - 8], edx
        pc = 0x946bf9; continue; // 946b62: jmp 0x946bf9
      case 0x946b67:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 946b67: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 946b69: add eax, edx
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 946b6b: mov dword ptr [ebp + 8], eax
        R.eax = ((R.esi >>> 0)) | 0; // 946b6e: mov eax, esi
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 946b70: sar eax, 5
        R.esi = (R.logic((R.esi >>> 0) & 0x1f, 32)) | 0; // 946b73: and esi, 0x1f
        R.ebx = (((R.eax * 4 + 0xde42e0) | 0)) | 0; // 946b76: lea ebx, [eax*4 + 0xde42e0]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 946b7d: shl esi, 3
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 946b80: mov eax, dword ptr [ebx]
        R.logic(R.m.u8(((R.esi + R.eax + 0x4) | 0) >>> 0) & 0x80, 8); // 946b82: test byte ptr [esi + eax + 4], 0x80
        if (R.zf) { pc = 0x946bf3; continue; } // 946b87: je 0x946bf3
        pc = 0x946b89; continue;
      case 0x946b89:
        R.push(0x2); // 946b89: push 2
        R.push(0x0); // 946b8b: push 0
        R.push(R.m.u32(((R.ebp + -0xc) | 0) >>> 0)); // 946b8d: push dword ptr [ebp - 0xc]
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 946b90: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 946b95: add esp, 0xc
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 32); // 946b98: cmp eax, dword ptr [ebp - 4]
        if (!R.zf) { pc = 0x946bba; continue; } // 946b9b: jne 0x946bba
        pc = 0x946b9d; continue;
      case 0x946b9d:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 946b9d: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 946ba0: mov ecx, dword ptr [ebp + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 946ba3: add ecx, eax
        pc = 0x946ba5; continue;
      case 0x946ba5:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 946ba5: cmp eax, ecx
        if (!R.cf) { pc = 0x946bb4; continue; } // 946ba7: jae 0x946bb4
        pc = 0x946ba9; continue;
      case 0x946ba9:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0xa, 8); // 946ba9: cmp byte ptr [eax], 0xa
        if (!R.zf) { pc = 0x946bb1; continue; } // 946bac: jne 0x946bb1
        pc = 0x946bae; continue;
      case 0x946bae:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 1, 32)); // 946bae: inc dword ptr [ebp + 8]
        pc = 0x946bb1; continue;
      case 0x946bb1:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 946bb1: inc eax
        pc = 0x946ba5; continue; // 946bb2: jmp 0x946ba5
      case 0x946bb4:
        R.logic(R.m.u8(((R.edi + 0xd) | 0) >>> 0) & 0x20, 8); // 946bb4: test byte ptr [edi + 0xd], 0x20
        pc = 0x946bee; continue; // 946bb8: jmp 0x946bee
      case 0x946bba:
        R.push(0x0); // 946bba: push 0
        R.push(R.m.u32(((R.ebp + -0x4) | 0) >>> 0)); // 946bbc: push dword ptr [ebp - 4]
        R.push(R.m.u32(((R.ebp + -0xc) | 0) >>> 0)); // 946bbf: push dword ptr [ebp - 0xc]
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 946bc2: call 0x94c552
        R.eax = (0x200) | 0; // 946bc7: mov eax, 0x200
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 946bcc: add esp, 0xc
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.eax >>> 0), 32); // 946bcf: cmp dword ptr [ebp + 8], eax
        if (!R.cBE) { pc = 0x946be1; continue; } // 946bd2: ja 0x946be1
        pc = 0x946bd4; continue;
      case 0x946bd4:
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 946bd4: mov ecx, dword ptr [edi + 0xc]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 946bd7: test cl, 8
        if (R.zf) { pc = 0x946be1; continue; } // 946bda: je 0x946be1
        pc = 0x946bdc; continue;
      case 0x946bdc:
        R.logic(((R.ecx >>> 8) & 0xff) & 0x4, 8); // 946bdc: test ch, 4
        if (R.zf) { pc = 0x946be4; continue; } // 946bdf: je 0x946be4
        pc = 0x946be1; continue;
      case 0x946be1:
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 946be1: mov eax, dword ptr [edi + 0x18]
        pc = 0x946be4; continue;
      case 0x946be4:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 946be4: mov dword ptr [ebp + 8], eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 946be7: mov eax, dword ptr [ebx]
        R.logic(R.m.u8(((R.esi + R.eax + 0x4) | 0) >>> 0) & 0x4, 8); // 946be9: test byte ptr [esi + eax + 4], 4
        pc = 0x946bee; continue;
      case 0x946bee:
        if (R.zf) { pc = 0x946bf3; continue; } // 946bee: je 0x946bf3
        pc = 0x946bf0; continue;
      case 0x946bf0:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 1, 32)); // 946bf0: inc dword ptr [ebp + 8]
        pc = 0x946bf3; continue;
      case 0x946bf3:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 946bf3: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.sub(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), (R.eax >>> 0), 32)); // 946bf6: sub dword ptr [ebp - 4], eax
        pc = 0x946bf9; continue;
      case 0x946bf9:
        R.eax = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 946bf9: mov eax, dword ptr [ebp - 8]
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 946bfc: mov ecx, dword ptr [ebp - 4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 946bff: add eax, ecx
        pc = 0x946c01; continue;
      case 0x946c01:
        R.edi = (R.pop()) | 0; // 946c01: pop edi
        R.esi = (R.pop()) | 0; // 946c02: pop esi
        R.ebx = (R.pop()) | 0; // 946c03: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 946c04: leave 
        return R.ret(0); // 946c05: ret 
      default: throw new Error(`f_946aae: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
