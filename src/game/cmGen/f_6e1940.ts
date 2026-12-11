// 0x6e1940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544410=2, 6e1cf0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e1940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e1940;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e1940:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6e1940: sub esp, 0xc
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1943: mov al, byte ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 6e1947: push ebx
        R.push((R.ebp >>> 0)); // 6e1948: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6e1949: xor ebp, ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e194b: test al, al
        R.ebx = ((R.ecx >>> 0)) | 0; // 6e194d: mov ebx, ecx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 6e194f: mov dword ptr [esp + 8], ebp
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 6e1953: mov dword ptr [esp + 0xc], ebp
        if (R.cLE) { pc = 0x6e1a28; continue; } // 6e1957: jle 0x6e1a28
        pc = 0x6e195d; continue;
      case 0x6e195d:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e195d: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 6e1961: push esi
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1962: movsx edx, al
        R.push((R.edi >>> 0)); // 6e1965: push edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6e1966: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6e196a: mov dword ptr [esp + 0x20], edx
        pc = 0x6e196e; continue;
      case 0x6e196e:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e196e: mov eax, dword ptr [esp + 0x24]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e1972: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e1974: test esi, esi
        if (R.zf) { pc = 0x6e1a02; continue; } // 6e1976: je 0x6e1a02
        pc = 0x6e197c; continue;
      case 0x6e197c:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6e197c: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e197f: test eax, eax
        if (R.zf) { pc = 0x6e1a02; continue; } // 6e1981: je 0x6e1a02
        pc = 0x6e1983; continue;
      case 0x6e1983:
        R.ecx = (R.m.u32(((R.ebx + 0x2f) | 0) >>> 0)) | 0; // 6e1983: mov ecx, dword ptr [ebx + 0x2f]
        R.push((R.ecx >>> 0)); // 6e1986: push ecx
        R.push(0x0); // 6e1987: push 0
        R.push((R.esi >>> 0)); // 6e1989: push esi
        R.call(0x6e1cf0, { n: 3, thisEcx: false, calleeClean: false }); // 6e198a: call 0x6e1cf0
        R.edi = ((R.eax >>> 0)) | 0; // 6e198f: mov edi, eax
        R.eax = (R.m.u32(((R.ebx + 0x1f) | 0) >>> 0)) | 0; // 6e1991: mov eax, dword ptr [ebx + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e1994: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1997: test eax, eax
        if (R.zf) { pc = 0x6e19ed; continue; } // 6e1999: je 0x6e19ed
        pc = 0x6e199b; continue;
      case 0x6e199b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e199b: mov dl, byte ptr [eax + 0x17]
        R.push((R.edx >>> 0)); // 6e199e: push edx
        R.push((R.eax >>> 0)); // 6e199f: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 6e19a0: call 0x544410
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e19a5: movsx ecx, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6e19a8: mov eax, dword ptr [esi]
        R.ebp = (0x14) | 0; // 6e19aa: mov ebp, 0x14
        R.edx = R.eax < 0 ? -1 : 0; // 6e19af: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e19b0: idiv ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e19b2: add esp, 8
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6e19b5: cmp ecx, edx
        if (!R.cL) { pc = 0x6e19e9; continue; } // 6e19b7: jge 0x6e19e9
        pc = 0x6e19b9; continue;
      case 0x6e19b9:
        R.eax = (R.m.u32(R.m.u32(((R.ebx + 0x1f) | 0) >>> 0) >>> 0)) | 0; // 6e19b9: mov eax, dword ptr [ebx + 0x1f]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6e19bc: mov ecx, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 6e19be: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6e19bf: idiv ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6e19c1: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6e19c5: fild dword ptr [esp + 0x18]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e19c9: movsx edx, di
        R.st[0] = R.st[0] * 0.01; // 6e19cc: fmul qword ptr [0x967898]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6e19d2: mov dword ptr [esp + 0x18], edx
        R.st[0] = 1.1 - R.st[0]; // 6e19d6: fsubr qword ptr [0x9689c0]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6e19dc: fild dword ptr [esp + 0x18]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e19e0: fmulp st(1)
        R.ftol(); // 6e19e2: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 6e19e7: mov edi, eax
        pc = 0x6e19e9; continue;
      case 0x6e19e9:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6e19e9: mov ebp, dword ptr [esp + 0x10]
        pc = 0x6e19ed; continue;
      case 0x6e19ed:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6e19ed: test ebp, ebp
        if (R.zf) { pc = 0x6e19f8; continue; } // 6e19ef: je 0x6e19f8
        pc = 0x6e19f1; continue;
      case 0x6e19f1:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 6e19f1: cmp di, word ptr [esp + 0x14]
        if (R.cLE) { pc = 0x6e1a02; continue; } // 6e19f6: jle 0x6e1a02
        pc = 0x6e19f8; continue;
      case 0x6e19f8:
        R.ebp = ((R.esi >>> 0)) | 0; // 6e19f8: mov ebp, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6e19fa: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 6e19fe: mov dword ptr [esp + 0x10], ebp
        pc = 0x6e1a02; continue;
      case 0x6e1a02:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e1a02: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e1a06: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6e1a0a: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e1a0d: dec eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6e1a0e: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6e1a12: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x6e196e; continue; } // 6e1a16: jne 0x6e196e
        pc = 0x6e1a1c; continue;
      case 0x6e1a1c:
        R.edi = (R.pop()) | 0; // 6e1a1c: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 6e1a1d: mov eax, ebp
        R.esi = (R.pop()) | 0; // 6e1a1f: pop esi
        R.ebp = (R.pop()) | 0; // 6e1a20: pop ebp
        R.ebx = (R.pop()) | 0; // 6e1a21: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e1a22: add esp, 0xc
        return R.ret(2); // 6e1a25: ret 8
      case 0x6e1a28:
        R.eax = ((R.ebp >>> 0)) | 0; // 6e1a28: mov eax, ebp
        R.ebp = (R.pop()) | 0; // 6e1a2a: pop ebp
        R.ebx = (R.pop()) | 0; // 6e1a2b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e1a2c: add esp, 0xc
        return R.ret(2); // 6e1a2f: ret 8
      default: throw new Error(`f_6e1940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
