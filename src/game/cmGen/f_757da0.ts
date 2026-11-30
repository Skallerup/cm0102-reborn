// 0x757da0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x757da0, 0x757dbc, 0x757dc5, 0x757dd3, 0x757ddc, 0x757de2, 0x757dec, 0x757df4, 0x757dff, 0x757e07, 0x757e0f, 0x757e17, 0x757e4e, 0x757e56, 0x757e71, 0x757e73, 0x757e85]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1]);
function f_757da0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 757da0
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 757da0: sub esp, 0x20
        R.push((R.ebp >>> 0)); // 757da3: push ebp
        R.push((R.esi >>> 0)); // 757da4: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 757da5: mov esi, ecx
        R.push((R.edi >>> 0)); // 757da7: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 757da8: lea ecx, [esp + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 757dac: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 757db1: mov eax, dword ptr [esp + 0x38]
        R.sub((R.eax >>> 0), 0xbdf, 32); // 757db5: cmp eax, 0xbdf
        if (!R.zf) { pc = 8; continue; } // 757dba: jne 0x757dff
        pc = 1; continue;
      case 1: // 757dbc
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757dbc: mov edx, dword ptr [esi + 8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 757dbf: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 757dc1: test edx, edx
        if (R.cLE) { pc = 7; continue; } // 757dc3: jle 0x757df4
        pc = 2; continue;
      case 2: // 757dc5
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757dc5: mov eax, dword ptr [esi]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 757dc7: mov si, word ptr [esp + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 757dcc: mov edi, dword ptr [esp + 0x34]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 757dd0: add eax, 0xc
        pc = 3; continue;
      case 3: // 757dd3
        R.sub(R.m.u32(((R.eax + 0x7) | 0) >>> 0), 0xbdf, 32); // 757dd3: cmp dword ptr [eax + 7], 0xbdf
        if (!R.zf) { pc = 6; continue; } // 757dda: jne 0x757dec
        pc = 4; continue;
      case 4: // 757ddc
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 757ddc: mov ebp, dword ptr [eax]
        R.sub((R.ebp >>> 0), R.m.u32(((R.edi) | 0) >>> 0), 32); // 757dde: cmp ebp, dword ptr [edi]
        if (!R.zf) { pc = 6; continue; } // 757de0: jne 0x757dec
        pc = 5; continue;
      case 5: // 757de2
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 757de2: cmp word ptr [eax + 5], si
        if (R.zf) { pc = 16; continue; } // 757de6: je 0x757e85
        pc = 6; continue;
      case 6: // 757dec
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 757dec: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x17, 32)) | 0; // 757ded: add eax, 0x17
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 757df0: cmp ecx, edx
        if (R.cL) { pc = 3; continue; } // 757df2: jl 0x757dd3
        pc = 7; continue;
      case 7: // 757df4
        R.edi = (R.pop()) | 0; // 757df4: pop edi
        R.esi = (R.pop()) | 0; // 757df5: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 757df6: xor eax, eax
        R.ebp = (R.pop()) | 0; // 757df8: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 757df9: add esp, 0x20
        R.rv = R.ret(5); return -1; // 757dfc: ret 0x14
      case 8: // 757dff
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 757dff: mov ecx, dword ptr [esp + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 757e03: test ecx, ecx
        if (R.zf) { pc = 10; continue; } // 757e05: je 0x757e0f
        pc = 9; continue;
      case 9: // 757e07
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 757e07: mov ecx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 757e09: mov dword ptr [esp + 0x1c], ecx
        pc = 11; continue; // 757e0d: jmp 0x757e17
      default: return pc;
    }
  }
}
function f_757da0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 10: // 757e0f
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffffffff); // 757e0f: mov dword ptr [esp + 0x1c], 0xffffffff
        pc = 11; continue;
      case 11: // 757e17
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 757e17: mov edx, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x27) | 0) >>> 0, (R.eax >>> 0)); // 757e1b: mov dword ptr [esp + 0x27], eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757e1f: mov eax, dword ptr [esi + 8]
        R.push(0x757ee0); // 757e22: push 0x757ee0
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 757e27: mov ecx, dword ptr [edx]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 757e29: mov dx, word ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 757e2e: mov dword ptr [esp + 0x24], ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757e32: mov ecx, dword ptr [esi]
        R.m.w16(((R.esp + 0x29) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 757e34: mov word ptr [esp + 0x29], dx
        R.push(0x17); // 757e39: push 0x17
        R.push((R.eax >>> 0)); // 757e3b: push eax
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 757e3c: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 757e40: push ecx
        R.push((R.edx >>> 0)); // 757e41: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 757e42: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 757e47: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 757e4a: test eax, eax
        if (R.zf) { pc = 7; continue; } // 757e4c: je 0x757df4
        pc = 12; continue;
      case 12: // 757e4e
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 757e4e: mov ecx, dword ptr [esp + 0x40]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 757e52: test ecx, ecx
        if (R.zf) { pc = 16; continue; } // 757e54: je 0x757e85
        pc = 13; continue;
      case 13: // 757e56
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 757e56: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 757e58: mov ecx, dword ptr [ecx + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 757e5b: mov dword ptr [esp + 0xc], edx
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 757e5f: mov si, word ptr [esp + 0xe]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 757e64: mov dword ptr [esp + 0x10], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 757e68: mov cx, word ptr [eax + 2]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 757e6c: cmp si, cx
        if (!R.cBE) { pc = 7; continue; } // 757e6f: ja 0x757df4
        pc = 14; continue;
      case 14: // 757e71
        if (R.cf) { pc = 16; continue; } // 757e71: jb 0x757e85
        pc = 15; continue;
      case 15: // 757e73
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 757e73: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 757e75: cmp dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 757e78: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 757e7b: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 757e7d: test eax, eax
        if (!R.zf) { pc = 7; continue; } // 757e7f: jne 0x757df4
        pc = 16; continue;
      case 16: // 757e85
        R.edi = (R.pop()) | 0; // 757e85: pop edi
        R.esi = (R.pop()) | 0; // 757e86: pop esi
        R.eax = (0x1) | 0; // 757e87: mov eax, 1
        R.ebp = (R.pop()) | 0; // 757e8c: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 757e8d: add esp, 0x20
        R.rv = R.ret(5); return -1; // 757e90: ret 0x14
      default: return pc;
    }
  }
}
export function f_757da0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 17) throw new Error(`f_757da0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_757da0_0(R, pc); break;
      case 1: np = f_757da0_1(R, pc); break;
      default: throw new Error(`f_757da0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_757da0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_757da0.shared = true;
