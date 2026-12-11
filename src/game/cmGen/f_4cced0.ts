// 0x4cced0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540a50=3, 54c5b0=2tc, 8e3db0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cced0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cced0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4cced0:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 4cced0: sub esp, 0x20
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cced3: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4cced7: mov dword ptr [esp + 8], ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ccedb: test eax, eax
        if (R.zf) { pc = 0x4cd021; continue; } // 4ccedd: je 0x4cd021
        pc = 0x4ccee3; continue;
      case 0x4ccee3:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 4ccee3: lea ecx, [esp + 4]
        R.push(0x1); // 4ccee7: push 1
        R.push((R.ecx >>> 0)); // 4ccee9: push ecx
        R.push((R.eax >>> 0)); // 4cceea: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4cceeb: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4ccef0: add esp, 0xc
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4ccef3: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ccef7: test eax, eax
        if (R.zf) { pc = 0x4ccf07; continue; } // 4ccef9: je 0x4ccf07
        pc = 0x4ccefb; continue;
      case 0x4ccefb:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4ccefb: mov ecx, dword ptr [esp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cceff: test ecx, ecx
        if (R.zf) { pc = 0x4cd021; continue; } // 4ccf01: je 0x4cd021
        pc = 0x4ccf07; continue;
      case 0x4ccf07:
        R.push((R.ebx >>> 0)); // 4ccf07: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 4ccf08: mov ebx, dword ptr [esp + 0x2c]
        R.push((R.ebp >>> 0)); // 4ccf0c: push ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ccf0d: xor cl, cl
        R.push((R.esi >>> 0)); // 4ccf0f: push esi
        R.push((R.edi >>> 0)); // 4ccf10: push edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ccf11: mov byte ptr [esp + 0x13], cl
        pc = 0x4ccf15; continue;
      case 0x4ccf15:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 4ccf15: cmp cl, 1
        if (!R.zf) { pc = 0x4ccf1e; continue; } // 4ccf18: jne 0x4ccf1e
        pc = 0x4ccf1a; continue;
      case 0x4ccf1a:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 4ccf1a: mov dword ptr [esp + 0x34], eax
        pc = 0x4ccf1e; continue;
      case 0x4ccf1e:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 4ccf1e: mov edx, dword ptr [esp + 0x34]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4ccf22: test edx, edx
        if (R.zf) { pc = 0x4cd00e; continue; } // 4ccf24: je 0x4cd00e
        pc = 0x4ccf2a; continue;
      case 0x4ccf2a:
        R.ebp = (((R.edx + 0xd7) | 0)) | 0; // 4ccf2a: lea ebp, [edx + 0xd7]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x32); // 4ccf30: mov dword ptr [esp + 0x38], 0x32
        pc = 0x4ccf3e; continue; // 4ccf38: jmp 0x4ccf3e
      case 0x4ccf3a:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 4ccf3a: mov edx, dword ptr [esp + 0x34]
        pc = 0x4ccf3e; continue;
      case 0x4ccf3e:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4ccf3e: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ccf41: test eax, eax
        if (R.zf) { pc = 0x4ccff4; continue; } // 4ccf43: je 0x4ccff4
        pc = 0x4ccf49; continue;
      case 0x4ccf49:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4ccf49: mov ecx, dword ptr [0xae2364]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4ccf4f: mov esi, dword ptr [eax]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 4ccf51: cmp esi, ecx
        if (!R.cL) { pc = 0x4ccff4; continue; } // 4ccf53: jge 0x4ccff4
        pc = 0x4ccf59; continue;
      case 0x4ccf59:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ccf59: test eax, eax
        if (R.zf) { pc = 0x4ccff4; continue; } // 4ccf5b: je 0x4ccff4
        pc = 0x4ccf61; continue;
      case 0x4ccf61:
        R.eax = ((R.esi >>> 0)) | 0; // 4ccf61: mov eax, esi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4ccf63: cmp eax, ecx
        if (!R.cL) { pc = 0x4ccff4; continue; } // 4ccf65: jge 0x4ccff4
        pc = 0x4ccf6b; continue;
      case 0x4ccf6b:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4ccf6b: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4ccf6e: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ccf71: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4ccf73: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 4ccf78: mov eax, dword ptr [ecx + eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ccf7b: test eax, eax
        if (R.cL) { pc = 0x4ccff4; continue; } // 4ccf7d: jl 0x4ccff4
        pc = 0x4ccf7f; continue;
      case 0x4ccf7f:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4ccf7f: mov ecx, dword ptr [esp + 0x18]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 4ccf83: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 4ccf86: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4ccf89: add esi, dword ptr [ecx]
        if (R.zf) { pc = 0x4ccff4; continue; } // 4ccf8b: je 0x4ccff4
        pc = 0x4ccf8d; continue;
      case 0x4ccf8d:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4ccf8d: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4ccf90: mov ecx, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4ccf92: cmp eax, ecx
        if (!R.zf) { pc = 0x4ccff4; continue; } // 4ccf94: jne 0x4ccff4
        pc = 0x4ccf96; continue;
      case 0x4ccf96:
        R.sub(R.m.u8(((R.esi + 0x1c) | 0) >>> 0), 0x1, 8); // 4ccf96: cmp byte ptr [esi + 0x1c], 1
        if (!R.zf) { pc = 0x4ccff4; continue; } // 4ccf9a: jne 0x4ccff4
        pc = 0x4ccf9c; continue;
      case 0x4ccf9c:
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 4ccf9c: mov ecx, dword ptr [0xae2c94]
        R.edi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4ccfa2: mov edi, dword ptr [0xae2c90]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4ccfa8: lea edx, [esp + 0x28]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 4ccfac: mov dword ptr [esp + 0x24], ecx
        R.push(0x2d); // 4ccfb0: push 0x2d
        R.push((R.edx >>> 0)); // 4ccfb2: push edx
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 4ccfb3: lea ecx, [esi + 0x25]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 4ccfb6: mov dword ptr [esp + 0x28], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4ccfba: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ccfbf: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ccfc3: mov dx, word ptr [esp + 0x22]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4ccfc8: cmp dx, cx
        if (R.cf) { pc = 0x4ccff4; continue; } // 4ccfcb: jb 0x4ccff4
        pc = 0x4ccfcd; continue;
      case 0x4ccfcd:
        if (!R.cBE) { pc = 0x4ccfdd; continue; } // 4ccfcd: ja 0x4ccfdd
        pc = 0x4ccfcf; continue;
      case 0x4ccfcf:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4ccfcf: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4ccfd1: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4ccfd4: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 4ccfd7: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ccfd9: test eax, eax
        if (!R.zf) { pc = 0x4ccff4; continue; } // 4ccfdb: jne 0x4ccff4
        pc = 0x4ccfdd; continue;
      case 0x4ccfdd:
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, 0x2); // 4ccfdd: mov byte ptr [esi + 0x1c], 2
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4ccfe1: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ccfe4: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 4ccfea: push esi
        R.push(0x0); // 4ccfeb: push 0
        R.push((R.ebx >>> 0)); // 4ccfed: push ebx
        R.push((R.edx >>> 0)); // 4ccfee: push edx
        R.call(0x8e3db0, { n: 4, thisEcx: true, calleeClean: true }); // 4ccfef: call 0x8e3db0
        pc = 0x4ccff4; continue;
      case 0x4ccff4:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4ccff4: mov eax, dword ptr [esp + 0x38]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 4ccff8: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4ccffb: dec eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 4ccffc: mov dword ptr [esp + 0x38], eax
        if (!R.zf) { pc = 0x4ccf3a; continue; } // 4cd000: jne 0x4ccf3a
        pc = 0x4cd006; continue;
      case 0x4cd006:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4cd006: mov eax, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd00a: mov cl, byte ptr [esp + 0x13]
        pc = 0x4cd00e; continue;
      case 0x4cd00e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cd00e: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 4cd010: cmp cl, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cd013: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x4ccf15; continue; } // 4cd017: jl 0x4ccf15
        pc = 0x4cd01d; continue;
      case 0x4cd01d:
        R.edi = (R.pop()) | 0; // 4cd01d: pop edi
        R.esi = (R.pop()) | 0; // 4cd01e: pop esi
        R.ebp = (R.pop()) | 0; // 4cd01f: pop ebp
        R.ebx = (R.pop()) | 0; // 4cd020: pop ebx
        pc = 0x4cd021; continue;
      case 0x4cd021:
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 4cd021: add esp, 0x20
        return R.ret(2); // 4cd024: ret 8
      default: throw new Error(`f_4cced0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
