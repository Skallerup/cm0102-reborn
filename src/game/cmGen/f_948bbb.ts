// 0x948bbb – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94f0f0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_948bbb(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x948bbb;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x948bbb:
        R.push((R.ebp >>> 0)); // 948bbb: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 948bbc: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 948bbe: sub esp, 0x10
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948bc1: mov ecx, dword ptr [ebp + 8]
        R.push((R.ebx >>> 0)); // 948bc4: push ebx
        R.push((R.esi >>> 0)); // 948bc5: push esi
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 948bc6: mov esi, dword ptr [ebp + 0xc]
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 948bc9: mov eax, dword ptr [ecx + 0x10]
        R.push((R.edi >>> 0)); // 948bcc: push edi
        R.edi = ((R.esi >>> 0)) | 0; // 948bcd: mov edi, esi
        R.esi = (R.add((R.esi >>> 0), 0xfffffffc, 32)) | 0; // 948bcf: add esi, -4
        R.edi = (R.sub((R.edi >>> 0), R.m.u32(((R.ecx + 0xc) | 0) >>> 0), 32)) | 0; // 948bd2: sub edi, dword ptr [ecx + 0xc]
        R.edi = (R.shr((R.edi >>> 0), 0xf, 32)) | 0; // 948bd5: shr edi, 0xf
        R.ecx = ((R.edi >>> 0)) | 0; // 948bd8: mov ecx, edi
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(516); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 948bda: imul ecx, ecx, 0x204
        R.ecx = (((R.ecx + R.eax + 0x144) | 0)) | 0; // 948be0: lea ecx, [ecx + eax + 0x144]
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.ecx >>> 0)); // 948be7: mov dword ptr [ebp - 0x10], ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 948bea: mov ecx, dword ptr [esi]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 948bec: dec ecx
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 948bed: test cl, 1
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 948bf0: mov dword ptr [ebp - 4], ecx
        if (!R.zf) { pc = 0x948edf; continue; } // 948bf3: jne 0x948edf
        pc = 0x948bf9; continue;
      case 0x948bf9:
        R.edx = (R.m.u32(((R.ecx + R.esi) | 0) >>> 0)) | 0; // 948bf9: mov edx, dword ptr [ecx + esi]
        R.ebx = (((R.ecx + R.esi) | 0)) | 0; // 948bfc: lea ebx, [ecx + esi]
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.edx >>> 0)); // 948bff: mov dword ptr [ebp - 0xc], edx
        R.edx = (R.m.u32(((R.esi + -0x4) | 0) >>> 0)) | 0; // 948c02: mov edx, dword ptr [esi - 4]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.edx >>> 0)); // 948c05: mov dword ptr [ebp - 8], edx
        R.edx = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 948c08: mov edx, dword ptr [ebp - 0xc]
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 948c0b: test dl, 1
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 948c0e: mov dword ptr [ebp + 0xc], ebx
        if (!R.zf) { pc = 0x948c91; continue; } // 948c11: jne 0x948c91
        pc = 0x948c13; continue;
      case 0x948c13:
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 948c13: sar edx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 948c16: dec edx
        R.sub((R.edx >>> 0), 0x3f, 32); // 948c17: cmp edx, 0x3f
        if (R.cBE) { pc = 0x948c1f; continue; } // 948c1a: jbe 0x948c1f
        pc = 0x948c1c; continue;
      case 0x948c1c:
        R.push(0x3f); // 948c1c: push 0x3f
        R.edx = (R.pop()) | 0; // 948c1e: pop edx
        pc = 0x948c1f; continue;
      case 0x948c1f:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 948c1f: mov ecx, dword ptr [ebx + 4]
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebx + 0x8) | 0) >>> 0), 32); // 948c22: cmp ecx, dword ptr [ebx + 8]
        if (!R.zf) { pc = 0x948c73; continue; } // 948c25: jne 0x948c73
        pc = 0x948c27; continue;
      case 0x948c27:
        R.sub((R.edx >>> 0), 0x20, 32); // 948c27: cmp edx, 0x20
        if (!R.cf) { pc = 0x948c4a; continue; } // 948c2a: jae 0x948c4a
        pc = 0x948c2c; continue;
      case 0x948c2c:
        R.ebx = (0x80000000) | 0; // 948c2c: mov ebx, 0x80000000
        R.ecx = ((R.edx >>> 0)) | 0; // 948c31: mov ecx, edx
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948c33: shr ebx, cl
        R.ecx = (((R.edx + R.eax + 0x4) | 0)) | 0; // 948c35: lea ecx, [edx + eax + 4]
        R.ebx = (~(R.ebx >>> 0)) | 0; // 948c39: not ebx
        R.m.w32(((R.eax + R.edi * 4 + 0x44) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.edi * 4 + 0x44) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 948c3b: and dword ptr [eax + edi*4 + 0x44], ebx
        R.m.w8(((R.ecx) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx) | 0) >>> 0), -1, 8)); // 948c3f: dec byte ptr [ecx]
        if (!R.zf) { pc = 0x948c6b; continue; } // 948c41: jne 0x948c6b
        pc = 0x948c43; continue;
      case 0x948c43:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948c43: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 948c46: and dword ptr [ecx], ebx
        pc = 0x948c6b; continue; // 948c48: jmp 0x948c6b
      case 0x948c4a:
        R.ecx = (((R.edx + -0x20) | 0)) | 0; // 948c4a: lea ecx, [edx - 0x20]
        R.ebx = (0x80000000) | 0; // 948c4d: mov ebx, 0x80000000
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948c52: shr ebx, cl
        R.ecx = (((R.edx + R.eax + 0x4) | 0)) | 0; // 948c54: lea ecx, [edx + eax + 4]
        R.ebx = (~(R.ebx >>> 0)) | 0; // 948c58: not ebx
        R.m.w32(((R.eax + R.edi * 4 + 0xc4) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.edi * 4 + 0xc4) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 948c5a: and dword ptr [eax + edi*4 + 0xc4], ebx
        R.m.w8(((R.ecx) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx) | 0) >>> 0), -1, 8)); // 948c61: dec byte ptr [ecx]
        if (!R.zf) { pc = 0x948c6b; continue; } // 948c63: jne 0x948c6b
        pc = 0x948c65; continue;
      case 0x948c65:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948c65: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 948c68: and dword ptr [ecx + 4], ebx
        pc = 0x948c6b; continue;
      case 0x948c6b:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 948c6b: mov ecx, dword ptr [ebp - 4]
        R.ebx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 948c6e: mov ebx, dword ptr [ebp + 0xc]
        pc = 0x948c76; continue; // 948c71: jmp 0x948c76
      case 0x948c73:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 948c73: mov ecx, dword ptr [ebp - 4]
        pc = 0x948c76; continue;
      case 0x948c76:
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 948c76: mov edx, dword ptr [ebx + 8]
        R.ebx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 948c79: mov ebx, dword ptr [ebx + 4]
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.ebp + -0xc) | 0) >>> 0), 32)) | 0; // 948c7c: add ecx, dword ptr [ebp - 0xc]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 948c7f: mov dword ptr [edx + 4], ebx
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 948c82: mov edx, dword ptr [ebp + 0xc]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 948c85: mov dword ptr [ebp - 4], ecx
        R.ebx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 948c88: mov ebx, dword ptr [edx + 4]
        R.edx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 948c8b: mov edx, dword ptr [edx + 8]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 948c8e: mov dword ptr [ebx + 8], edx
        pc = 0x948c91; continue;
      case 0x948c91:
        R.edx = ((R.ecx >>> 0)) | 0; // 948c91: mov edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 948c93: sar edx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 948c96: dec edx
        R.sub((R.edx >>> 0), 0x3f, 32); // 948c97: cmp edx, 0x3f
        if (R.cBE) { pc = 0x948c9f; continue; } // 948c9a: jbe 0x948c9f
        pc = 0x948c9c; continue;
      case 0x948c9c:
        R.push(0x3f); // 948c9c: push 0x3f
        R.edx = (R.pop()) | 0; // 948c9e: pop edx
        pc = 0x948c9f; continue;
      case 0x948c9f:
        R.ebx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 948c9f: mov ebx, dword ptr [ebp - 8]
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1, 32)) | 0; // 948ca2: and ebx, 1
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.ebx >>> 0)); // 948ca5: mov dword ptr [ebp - 0xc], ebx
        if (!R.zf) { pc = 0x948d42; continue; } // 948ca8: jne 0x948d42
        pc = 0x948cae; continue;
      case 0x948cae:
        R.esi = (R.sub((R.esi >>> 0), R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32)) | 0; // 948cae: sub esi, dword ptr [ebp - 8]
        R.ebx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 948cb1: mov ebx, dword ptr [ebp - 8]
        R.ebx = (R.sar((R.ebx >>> 0), 0x4, 32)) | 0; // 948cb4: sar ebx, 4
        R.push(0x3f); // 948cb7: push 0x3f
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 948cb9: mov dword ptr [ebp + 0xc], esi
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 948cbc: dec ebx
        R.esi = (R.pop()) | 0; // 948cbd: pop esi
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 948cbe: cmp ebx, esi
        if (R.cBE) { pc = 0x948cc4; continue; } // 948cc0: jbe 0x948cc4
        pc = 0x948cc2; continue;
      case 0x948cc2:
        R.ebx = ((R.esi >>> 0)) | 0; // 948cc2: mov ebx, esi
        pc = 0x948cc4; continue;
      case 0x948cc4:
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32)) | 0; // 948cc4: add ecx, dword ptr [ebp - 8]
        R.edx = ((R.ecx >>> 0)) | 0; // 948cc7: mov edx, ecx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 948cc9: mov dword ptr [ebp - 4], ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 948ccc: sar edx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 948ccf: dec edx
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 948cd0: cmp edx, esi
        if (R.cBE) { pc = 0x948cd6; continue; } // 948cd2: jbe 0x948cd6
        pc = 0x948cd4; continue;
      case 0x948cd4:
        R.edx = ((R.esi >>> 0)) | 0; // 948cd4: mov edx, esi
        pc = 0x948cd6; continue;
      case 0x948cd6:
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 948cd6: cmp ebx, edx
        if (R.zf) { pc = 0x948d3d; continue; } // 948cd8: je 0x948d3d
        pc = 0x948cda; continue;
      case 0x948cda:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 948cda: mov ecx, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 948cdd: mov esi, dword ptr [ecx + 4]
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0x8) | 0) >>> 0), 32); // 948ce0: cmp esi, dword ptr [ecx + 8]
        if (!R.zf) { pc = 0x948d25; continue; } // 948ce3: jne 0x948d25
        pc = 0x948ce5; continue;
      case 0x948ce5:
        R.sub((R.ebx >>> 0), 0x20, 32); // 948ce5: cmp ebx, 0x20
        if (!R.cf) { pc = 0x948d06; continue; } // 948ce8: jae 0x948d06
        pc = 0x948cea; continue;
      case 0x948cea:
        R.esi = (0x80000000) | 0; // 948cea: mov esi, 0x80000000
        R.ecx = ((R.ebx >>> 0)) | 0; // 948cef: mov ecx, ebx
        R.esi = (R.shr((R.esi >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948cf1: shr esi, cl
        R.esi = (~(R.esi >>> 0)) | 0; // 948cf3: not esi
        R.m.w32(((R.eax + R.edi * 4 + 0x44) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.edi * 4 + 0x44) | 0) >>> 0) & (R.esi >>> 0), 32)); // 948cf5: and dword ptr [eax + edi*4 + 0x44], esi
        R.m.w8(((R.ebx + R.eax + 0x4) | 0) >>> 0, R.incdec(R.m.u8(((R.ebx + R.eax + 0x4) | 0) >>> 0), -1, 8)); // 948cf9: dec byte ptr [ebx + eax + 4]
        if (!R.zf) { pc = 0x948d25; continue; } // 948cfd: jne 0x948d25
        pc = 0x948cff; continue;
      case 0x948cff:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948cff: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) & (R.esi >>> 0), 32)); // 948d02: and dword ptr [ecx], esi
        pc = 0x948d25; continue; // 948d04: jmp 0x948d25
      case 0x948d06:
        R.ecx = (((R.ebx + -0x20) | 0)) | 0; // 948d06: lea ecx, [ebx - 0x20]
        R.esi = (0x80000000) | 0; // 948d09: mov esi, 0x80000000
        R.esi = (R.shr((R.esi >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948d0e: shr esi, cl
        R.esi = (~(R.esi >>> 0)) | 0; // 948d10: not esi
        R.m.w32(((R.eax + R.edi * 4 + 0xc4) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.edi * 4 + 0xc4) | 0) >>> 0) & (R.esi >>> 0), 32)); // 948d12: and dword ptr [eax + edi*4 + 0xc4], esi
        R.m.w8(((R.ebx + R.eax + 0x4) | 0) >>> 0, R.incdec(R.m.u8(((R.ebx + R.eax + 0x4) | 0) >>> 0), -1, 8)); // 948d19: dec byte ptr [ebx + eax + 4]
        if (!R.zf) { pc = 0x948d25; continue; } // 948d1d: jne 0x948d25
        pc = 0x948d1f; continue;
      case 0x948d1f:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948d1f: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & (R.esi >>> 0), 32)); // 948d22: and dword ptr [ecx + 4], esi
        pc = 0x948d25; continue;
      case 0x948d25:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 948d25: mov ecx, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 948d28: mov esi, dword ptr [ecx + 8]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 948d2b: mov ecx, dword ptr [ecx + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 948d2e: mov dword ptr [esi + 4], ecx
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 948d31: mov ecx, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 948d34: mov esi, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 948d37: mov ecx, dword ptr [ecx + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 948d3a: mov dword ptr [esi + 8], ecx
        pc = 0x948d3d; continue;
      case 0x948d3d:
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 948d3d: mov esi, dword ptr [ebp + 0xc]
        pc = 0x948d45; continue; // 948d40: jmp 0x948d45
      case 0x948d42:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948d42: mov ebx, dword ptr [ebp + 8]
        pc = 0x948d45; continue;
      case 0x948d45:
        R.sub(R.m.u32(((R.ebp + -0xc) | 0) >>> 0), 0x0, 32); // 948d45: cmp dword ptr [ebp - 0xc], 0
        if (!R.zf) { pc = 0x948d53; continue; } // 948d49: jne 0x948d53
        pc = 0x948d4b; continue;
      case 0x948d4b:
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 948d4b: cmp ebx, edx
        if (R.zf) { pc = 0x948dd4; continue; } // 948d4d: je 0x948dd4
        pc = 0x948d53; continue;
      case 0x948d53:
        R.ecx = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 948d53: mov ecx, dword ptr [ebp - 0x10]
        R.ebx = (R.m.u32(((R.ecx + R.edx * 8 + 0x4) | 0) >>> 0)) | 0; // 948d56: mov ebx, dword ptr [ecx + edx*8 + 4]
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 948d5a: lea ecx, [ecx + edx*8]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 948d5d: mov dword ptr [esi + 4], ebx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 948d60: mov dword ptr [esi + 8], ecx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 948d63: mov dword ptr [ecx + 4], esi
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 948d66: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 948d69: mov dword ptr [ecx + 8], esi
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 948d6c: mov ecx, dword ptr [esi + 4]
        R.sub((R.ecx >>> 0), R.m.u32(((R.esi + 0x8) | 0) >>> 0), 32); // 948d6f: cmp ecx, dword ptr [esi + 8]
        if (!R.zf) { pc = 0x948dd4; continue; } // 948d72: jne 0x948dd4
        pc = 0x948d74; continue;
      case 0x948d74:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 948d74: mov cl, byte ptr [edx + eax + 4]
        R.sub((R.edx >>> 0), 0x20, 32); // 948d78: cmp edx, 0x20
        R.m.w8(((R.ebp + 0xf) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 948d7b: mov byte ptr [ebp + 0xf], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 948d7e: inc cl
        R.m.w8(((R.edx + R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 948d80: mov byte ptr [edx + eax + 4], cl
        if (!R.cf) { pc = 0x948dab; continue; } // 948d84: jae 0x948dab
        pc = 0x948d86; continue;
      case 0x948d86:
        R.sub(R.m.u8(((R.ebp + 0xf) | 0) >>> 0), 0x0, 8); // 948d86: cmp byte ptr [ebp + 0xf], 0
        if (!R.zf) { pc = 0x948d9a; continue; } // 948d8a: jne 0x948d9a
        pc = 0x948d8c; continue;
      case 0x948d8c:
        R.ebx = (0x80000000) | 0; // 948d8c: mov ebx, 0x80000000
        R.ecx = ((R.edx >>> 0)) | 0; // 948d91: mov ecx, edx
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948d93: shr ebx, cl
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948d95: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) | (R.ebx >>> 0), 32)); // 948d98: or dword ptr [ecx], ebx
        pc = 0x948d9a; continue;
      case 0x948d9a:
        R.ebx = (0x80000000) | 0; // 948d9a: mov ebx, 0x80000000
        R.ecx = ((R.edx >>> 0)) | 0; // 948d9f: mov ecx, edx
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948da1: shr ebx, cl
        R.eax = (((R.eax + R.edi * 4 + 0x44) | 0)) | 0; // 948da3: lea eax, [eax + edi*4 + 0x44]
        R.m.w32(((R.eax) | 0) >>> 0, R.logic(R.m.u32(((R.eax) | 0) >>> 0) | (R.ebx >>> 0), 32)); // 948da7: or dword ptr [eax], ebx
        pc = 0x948dd4; continue; // 948da9: jmp 0x948dd4
      case 0x948dab:
        R.sub(R.m.u8(((R.ebp + 0xf) | 0) >>> 0), 0x0, 8); // 948dab: cmp byte ptr [ebp + 0xf], 0
        if (!R.zf) { pc = 0x948dc1; continue; } // 948daf: jne 0x948dc1
        pc = 0x948db1; continue;
      case 0x948db1:
        R.ecx = (((R.edx + -0x20) | 0)) | 0; // 948db1: lea ecx, [edx - 0x20]
        R.ebx = (0x80000000) | 0; // 948db4: mov ebx, 0x80000000
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948db9: shr ebx, cl
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948dbb: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) | (R.ebx >>> 0), 32)); // 948dbe: or dword ptr [ecx + 4], ebx
        pc = 0x948dc1; continue;
      case 0x948dc1:
        R.ecx = (((R.edx + -0x20) | 0)) | 0; // 948dc1: lea ecx, [edx - 0x20]
        R.edx = (0x80000000) | 0; // 948dc4: mov edx, 0x80000000
        R.edx = (R.shr((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948dc9: shr edx, cl
        R.eax = (((R.eax + R.edi * 4 + 0xc4) | 0)) | 0; // 948dcb: lea eax, [eax + edi*4 + 0xc4]
        R.m.w32(((R.eax) | 0) >>> 0, R.logic(R.m.u32(((R.eax) | 0) >>> 0) | (R.edx >>> 0), 32)); // 948dd2: or dword ptr [eax], edx
        pc = 0x948dd4; continue;
      case 0x948dd4:
        R.eax = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 948dd4: mov eax, dword ptr [ebp - 4]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 948dd7: mov dword ptr [esi], eax
        R.m.w32(((R.eax + R.esi + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 948dd9: mov dword ptr [eax + esi - 4], eax
        R.eax = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 948ddd: mov eax, dword ptr [ebp - 0x10]
        R.m.w32(((R.eax) | 0) >>> 0, R.incdec(R.m.u32(((R.eax) | 0) >>> 0), -1, 32)); // 948de0: dec dword ptr [eax]
        if (!R.zf) { pc = 0x948edf; continue; } // 948de2: jne 0x948edf
        pc = 0x948de8; continue;
      case 0x948de8:
        R.eax = (R.m.u32(((0xde43f0) | 0) >>> 0)) | 0; // 948de8: mov eax, dword ptr [0xde43f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 948ded: test eax, eax
        if (R.zf) { pc = 0x948ed1; continue; } // 948def: je 0x948ed1
        pc = 0x948df5; continue;
      case 0x948df5:
        R.ecx = (R.m.u32(((0xde43e8) | 0) >>> 0)) | 0; // 948df5: mov ecx, dword ptr [0xde43e8]
        R.esi = (0x585f3a) | 0; // 948dfb: mov esi, dword ptr [0x96710c]
        R.ecx = (R.shl((R.ecx >>> 0), 0xf, 32)) | 0; // 948e01: shl ecx, 0xf
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32)) | 0; // 948e04: add ecx, dword ptr [eax + 0xc]
        R.ebx = (0x8000) | 0; // 948e07: mov ebx, 0x8000
        R.push(0x4000); // 948e0c: push 0x4000
        R.push((R.ebx >>> 0)); // 948e11: push ebx
        R.push((R.ecx >>> 0)); // 948e12: push ecx
        R.callInd((R.esi >>> 0)); // 948e13: call esi
        R.ecx = (R.m.u32(((0xde43e8) | 0) >>> 0)) | 0; // 948e15: mov ecx, dword ptr [0xde43e8]
        R.eax = (R.m.u32(((0xde43f0) | 0) >>> 0)) | 0; // 948e1b: mov eax, dword ptr [0xde43f0]
        R.edx = (0x80000000) | 0; // 948e20: mov edx, 0x80000000
        R.edx = (R.shr((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948e25: shr edx, cl
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, R.logic(R.m.u32(((R.eax + 0x8) | 0) >>> 0) | (R.edx >>> 0), 32)); // 948e27: or dword ptr [eax + 8], edx
        R.eax = (R.m.u32(((0xde43f0) | 0) >>> 0)) | 0; // 948e2a: mov eax, dword ptr [0xde43f0]
        R.ecx = (R.m.u32(((0xde43e8) | 0) >>> 0)) | 0; // 948e2f: mov ecx, dword ptr [0xde43e8]
        R.eax = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 948e35: mov eax, dword ptr [eax + 0x10]
        R.m.w32(((R.eax + R.ecx * 4 + 0xc4) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.ecx * 4 + 0xc4) | 0) >>> 0) & 0x0, 32)); // 948e38: and dword ptr [eax + ecx*4 + 0xc4], 0
        R.eax = (R.m.u32(((0xde43f0) | 0) >>> 0)) | 0; // 948e40: mov eax, dword ptr [0xde43f0]
        R.eax = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 948e45: mov eax, dword ptr [eax + 0x10]
        R.m.w8(((R.eax + 0x43) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x43) | 0) >>> 0), -1, 8)); // 948e48: dec byte ptr [eax + 0x43]
        R.eax = (R.m.u32(((0xde43f0) | 0) >>> 0)) | 0; // 948e4b: mov eax, dword ptr [0xde43f0]
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 948e50: mov ecx, dword ptr [eax + 0x10]
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x0, 8); // 948e53: cmp byte ptr [ecx + 0x43], 0
        if (!R.zf) { pc = 0x948e62; continue; } // 948e57: jne 0x948e62
        pc = 0x948e59; continue;
      case 0x948e59:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.eax + 0x4) | 0) >>> 0) & 0xfffffffe, 32)); // 948e59: and dword ptr [eax + 4], 0xfffffffe
        R.eax = (R.m.u32(((0xde43f0) | 0) >>> 0)) | 0; // 948e5d: mov eax, dword ptr [0xde43f0]
        pc = 0x948e62; continue;
      case 0x948e62:
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), 0xffffffff, 32); // 948e62: cmp dword ptr [eax + 8], -1
        if (!R.zf) { pc = 0x948ed1; continue; } // 948e66: jne 0x948ed1
        pc = 0x948e68; continue;
      case 0x948e68:
        R.push((R.ebx >>> 0)); // 948e68: push ebx
        R.push(0x0); // 948e69: push 0
        R.push(R.m.u32(((R.eax + 0xc) | 0) >>> 0)); // 948e6b: push dword ptr [eax + 0xc]
        R.callInd((R.esi >>> 0)); // 948e6e: call esi
        R.eax = (R.m.u32(((0xde43f0) | 0) >>> 0)) | 0; // 948e70: mov eax, dword ptr [0xde43f0]
        R.push(R.m.u32(((R.eax + 0x10) | 0) >>> 0)); // 948e75: push dword ptr [eax + 0x10]
        R.push(0x0); // 948e78: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 948e7a: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapFree'); // 948e80: call dword ptr [0x96715c]
        R.eax = (R.m.u32(((0xde43f4) | 0) >>> 0)) | 0; // 948e86: mov eax, dword ptr [0xde43f4]
        R.edx = (R.m.u32(((0xde43f8) | 0) >>> 0)) | 0; // 948e8b: mov edx, dword ptr [0xde43f8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 948e91: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 948e94: shl eax, 2
        R.ecx = ((R.eax >>> 0)) | 0; // 948e97: mov ecx, eax
        R.eax = (R.m.u32(((0xde43f0) | 0) >>> 0)) | 0; // 948e99: mov eax, dword ptr [0xde43f0]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 948e9e: sub ecx, eax
        R.ecx = (((R.ecx + R.edx + -0x14) | 0)) | 0; // 948ea0: lea ecx, [ecx + edx - 0x14]
        R.push((R.ecx >>> 0)); // 948ea4: push ecx
        R.ecx = (((R.eax + 0x14) | 0)) | 0; // 948ea5: lea ecx, [eax + 0x14]
        R.push((R.ecx >>> 0)); // 948ea8: push ecx
        R.push((R.eax >>> 0)); // 948ea9: push eax
        R.call(0x94f0f0, { n: 3, thisEcx: false, calleeClean: false }); // 948eaa: call 0x94f0f0
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948eaf: mov eax, dword ptr [ebp + 8]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 948eb2: add esp, 0xc
        R.m.w32(((0xde43f4) | 0) >>> 0, R.incdec(R.m.u32(((0xde43f4) | 0) >>> 0), -1, 32)); // 948eb5: dec dword ptr [0xde43f4]
        R.sub((R.eax >>> 0), R.m.u32(((0xde43f0) | 0) >>> 0), 32); // 948ebb: cmp eax, dword ptr [0xde43f0]
        if (R.cBE) { pc = 0x948ec7; continue; } // 948ec1: jbe 0x948ec7
        pc = 0x948ec3; continue;
      case 0x948ec3:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 0x14, 32)); // 948ec3: sub dword ptr [ebp + 8], 0x14
        pc = 0x948ec7; continue;
      case 0x948ec7:
        R.eax = (R.m.u32(((0xde43f8) | 0) >>> 0)) | 0; // 948ec7: mov eax, dword ptr [0xde43f8]
        R.m.w32(((0xde43ec) | 0) >>> 0, (R.eax >>> 0)); // 948ecc: mov dword ptr [0xde43ec], eax
        pc = 0x948ed1; continue;
      case 0x948ed1:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948ed1: mov eax, dword ptr [ebp + 8]
        R.m.w32(((0xde43e8) | 0) >>> 0, (R.edi >>> 0)); // 948ed4: mov dword ptr [0xde43e8], edi
        R.m.w32(((0xde43f0) | 0) >>> 0, (R.eax >>> 0)); // 948eda: mov dword ptr [0xde43f0], eax
        pc = 0x948edf; continue;
      case 0x948edf:
        R.edi = (R.pop()) | 0; // 948edf: pop edi
        R.esi = (R.pop()) | 0; // 948ee0: pop esi
        R.ebx = (R.pop()) | 0; // 948ee1: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 948ee2: leave 
        return R.ret(0); // 948ee3: ret 
      default: throw new Error(`f_948bbb: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
