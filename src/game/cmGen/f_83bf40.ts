// 0x83bf40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 600a50=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_83bf40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x83bf40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x83bf40:
        R.push((R.esi >>> 0)); // 83bf40: push esi
        R.edx = (R.m.u32(((R.ecx + 0xdc) | 0) >>> 0)) | 0; // 83bf41: mov edx, dword ptr [ecx + 0xdc]
        R.push((R.edi >>> 0)); // 83bf47: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 83bf48: mov edi, dword ptr [esp + 0xc]
        R.push(0x0); // 83bf4c: push 0
        R.push(0x0); // 83bf4e: push 0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83bf50: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x73) | 0) >>> 0)) | 0; // 83bf52: mov ecx, dword ptr [edi + 0x73]
        R.push(0x1); // 83bf55: push 1
        R.push(0x1); // 83bf57: push 1
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83bf59: lea esi, [eax + eax*8]
        R.eax = (0x66666667) | 0; // 83bf5c: mov eax, 0x66666667
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 83bf61: add esi, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83bf63: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 83bf65: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 83bf68: mov eax, edx
        R.push((R.edi >>> 0)); // 83bf6a: push edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83bf6b: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x1194) | 0)) | 0; // 83bf6e: lea ecx, [edx + eax + 0x1194]
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83bf75: mov word ptr [esi + 5], cx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83bf79: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83bf7e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83bf81: test eax, eax
        if (!R.zf) { pc = 0x83bfc7; continue; } // 83bf83: jne 0x83bfc7
        pc = 0x83bf85; continue;
      case 0x83bf85:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 83bf85: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83bf8b: test eax, eax
        if (R.zf) { pc = 0x83bfc7; continue; } // 83bf8d: je 0x83bfc7
        pc = 0x83bf8f; continue;
      case 0x83bf8f:
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 83bf8f: mov edx, dword ptr [eax + 0x69]
        R.ecx = (((R.m.u8(((R.edx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 83bf92: movsx ecx, byte ptr [edx + 0x1d]
        R.edx = (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 83bf96: movsx edx, byte ptr [eax + 0x57]
        R.eax = (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 83bf9a: movsx eax, word ptr [esi + 5]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 83bf9e: sub edx, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 83bfa0: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 83bfa4: fild dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83bfa8: mov dword ptr [esp + 0xc], eax
        R.st[0] = R.st[0] * 0.0125; // 83bfac: fmul qword ptr [0x96a740]
        R.st[0] = R.st[0] + 1.0; // 83bfb2: fadd qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 83bfb8: fild dword ptr [esp + 0xc]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 83bfbc: fmulp st(1)
        R.ftol(); // 83bfbe: call 0x945640
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83bfc3: mov word ptr [esi + 5], ax
        pc = 0x83bfc7; continue;
      case 0x83bfc7:
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 83bfc7: mov eax, dword ptr [edi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83bfcd: test eax, eax
        if (R.zf) { pc = 0x83c047; continue; } // 83bfcf: je 0x83c047
        pc = 0x83bfd1; continue;
      case 0x83bfd1:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 83bfd1: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83bfd4: test ecx, ecx
        if (R.zf) { pc = 0x83c047; continue; } // 83bfd6: je 0x83c047
        pc = 0x83bfd8; continue;
      case 0x83bfd8:
        R.ecx = (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 83bfd8: movsx ecx, byte ptr [ecx + 0x1d]
        R.edx = (((R.m.u8(((R.eax + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 83bfdc: movsx edx, byte ptr [eax + 0x57]
        R.eax = (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 83bfe0: movsx eax, word ptr [esi + 5]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 83bfe4: sub edx, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 83bfe6: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 83bfea: fild dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 83bfee: mov dword ptr [esp + 0xc], eax
        R.st[0] = R.st[0] * 0.016666666666666666; // 83bff2: fmul qword ptr [0x968958]
        R.st[0] = R.st[0] + 1.0; // 83bff8: fadd qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 83bffe: fild dword ptr [esp + 0xc]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 83c002: fmulp st(1)
        R.ftol(); // 83c004: call 0x945640
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83c009: mov word ptr [esi + 5], ax
        R.ecx = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 83c00d: mov ecx, dword ptr [edi + 0xbf]
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 83c013: mov edx, dword ptr [ecx + 0x69]
        R.ecx = (((R.m.u8(((R.edx + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 83c016: movsx ecx, byte ptr [edx + 0x20]
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 83c01a: sub ecx, 0xa
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 83c01d: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 83c021: fild dword ptr [esp + 0xc]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 83c025: movsx edx, ax
        R.st[0] = R.st[0] * 0.025; // 83c028: fmul qword ptr [0x967878]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 83c02e: mov dword ptr [esp + 0xc], edx
        R.st[0] = R.st[0] + 1.0; // 83c032: fadd qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 83c038: fild dword ptr [esp + 0xc]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 83c03c: fmulp st(1)
        R.ftol(); // 83c03e: call 0x945640
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83c043: mov word ptr [esi + 5], ax
        pc = 0x83c047; continue;
      case 0x83c047:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83c047: mov di, word ptr [edi + 0x80]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83c04e: mov ax, word ptr [esi + 5]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 83c052: cmp di, ax
        if (R.cLE) { pc = 0x83c063; continue; } // 83c055: jle 0x83c063
        pc = 0x83c057; continue;
      case 0x83c057:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 83c057: movsx eax, di
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83c05a: mov word ptr [esi + 5], ax
        R.edi = (R.pop()) | 0; // 83c05e: pop edi
        R.esi = (R.pop()) | 0; // 83c05f: pop esi
        return R.ret(1); // 83c060: ret 4
      case 0x83c063:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 83c063: cmp ax, 0x2710
        if (R.cLE) { pc = 0x83c077; continue; } // 83c067: jle 0x83c077
        pc = 0x83c069; continue;
      case 0x83c069:
        R.eax = (0x2710) | 0; // 83c069: mov eax, 0x2710
        R.edi = (R.pop()) | 0; // 83c06e: pop edi
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83c06f: mov word ptr [esi + 5], ax
        R.esi = (R.pop()) | 0; // 83c073: pop esi
        return R.ret(1); // 83c074: ret 4
      case 0x83c077:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 83c077: movsx eax, ax
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83c07a: mov word ptr [esi + 5], ax
        R.edi = (R.pop()) | 0; // 83c07e: pop edi
        R.esi = (R.pop()) | 0; // 83c07f: pop esi
        return R.ret(1); // 83c080: ret 4
      default: throw new Error(`f_83bf40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
