// 0x6d0f80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d0f80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d0f80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d0f80:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 6d0f80: sub esp, 0x20
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6d0f83: mov eax, dword ptr [ecx + 0x4792]
        R.push((R.ebx >>> 0)); // 6d0f89: push ebx
        R.push((R.ebp >>> 0)); // 6d0f8a: push ebp
        R.push((R.esi >>> 0)); // 6d0f8b: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0f8c: mov al, byte ptr [eax + 0x4d]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6d0f8f: xor ebp, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6d0f91: and al, 0xf
        R.esi = (((R.ecx + 0x4796) | 0)) | 0; // 6d0f93: lea esi, [ecx + 0x4796]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 6d0f99: add al, 0xb
        R.push((R.edi >>> 0)); // 6d0f9b: push edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 6d0f9c: mov dword ptr [esp + 0x2c], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6d0fa0: mov dword ptr [esp + 0x14], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 6d0fa8: mov dword ptr [esp + 0x18], ebp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0fac: mov byte ptr [esp + 0x13], al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6d0fb0: mov dword ptr [esp + 0x20], esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x2); // 6d0fb4: mov dword ptr [esp + 0x24], 2
        pc = 0x6d0fbc; continue;
      case 0x6d0fbc:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0fbc: test al, al
        if (R.cLE) { pc = 0x6d1064; continue; } // 6d0fbe: jle 0x6d1064
        pc = 0x6d0fc4; continue;
      case 0x6d0fc4:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0fc4: movsx ecx, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6d0fc7: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6d0fcb; continue;
      case 0x6d0fcb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0fcb: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0fce: test al, al
        if (!R.cL) { pc = 0x6d0fd8; continue; } // 6d0fd0: jge 0x6d0fd8
        pc = 0x6d0fd2; continue;
      case 0x6d0fd2:
        R.sub(R.m.u8(((R.esi + 0x20) | 0) >>> 0), 0xff, 8); // 6d0fd2: cmp byte ptr [esi + 0x20], 0xff
        if (R.zf) { pc = 0x6d1047; continue; } // 6d0fd6: je 0x6d1047
        pc = 0x6d0fd8; continue;
      case 0x6d0fd8:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d0fd8: mov di, word ptr [esi + 0x35]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6d0fdc: movsx edx, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6d0fdf: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6d0fe3: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.001; // 6d0fe7: fmul qword ptr [0x96a350]
        R.ftol(); // 6d0fed: call 0x945640
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d0ff2: movzx cx, byte ptr [esi + 0xc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d0ff7: movzx dx, byte ptr [esi + 0x10]
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 6d0ffc: lea ecx, [edx + ecx*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d0fff: movzx dx, byte ptr [esi + 3]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6d1004: lea ecx, [ecx + ecx*4]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 6d1007: lea edx, [edx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6d100a: lea ecx, [ecx + ecx*4]
        R.ebx = (((R.edx + R.edx * 4) | 0)) | 0; // 6d100d: lea ebx, [edx + edx*4]
        R.edi = (((R.edi + R.ecx * 4) | 0)) | 0; // 6d1010: lea edi, [edi + ecx*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 6d1013: add ecx, edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d1015: movzx di, byte ptr [esi + 6]
        R.ecx = (((R.ecx + R.ebx * 2) | 0)) | 0; // 6d101a: lea ecx, [ecx + ebx*2]
        R.edx = (((R.edi * 8) | 0)) | 0; // 6d101d: lea edx, [edi*8]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6d1024: sub edx, edi
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 6d1026: lea edx, [edx + edx*4]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d1029: add edx, ecx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6d102b: test ebp, ebp
        if (R.zf) { pc = 0x6d103d; continue; } // 6d102d: je 0x6d103d
        pc = 0x6d102f; continue;
      case 0x6d102f:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 6d102f: cmp dx, word ptr [esp + 0x14]
        if (R.cLE) { pc = 0x6d1047; continue; } // 6d1034: jle 0x6d1047
        pc = 0x6d1036; continue;
      case 0x6d1036:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16); // 6d1036: cmp ax, word ptr [esp + 0x18]
        if (R.cL) { pc = 0x6d1047; continue; } // 6d103b: jl 0x6d1047
        pc = 0x6d103d; continue;
      case 0x6d103d:
        R.ebp = ((R.esi >>> 0)) | 0; // 6d103d: mov ebp, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6d103f: mov dword ptr [esp + 0x14], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d1043: mov dword ptr [esp + 0x18], eax
        pc = 0x6d1047; continue;
      case 0x6d1047:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d1047: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6d104b: add esi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d1051: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6d1052: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x6d0fcb; continue; } // 6d1056: jne 0x6d0fcb
        pc = 0x6d105c; continue;
      case 0x6d105c:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6d105c: mov ecx, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1060: mov al, byte ptr [esp + 0x13]
        pc = 0x6d1064; continue;
      case 0x6d1064:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6d1064: mov esi, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6d1068: mov edx, dword ptr [esp + 0x24]
        R.esi = (R.add((R.esi >>> 0), 0x22d8, 32)) | 0; // 6d106c: add esi, 0x22d8
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6d1072: dec edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6d1073: mov dword ptr [esp + 0x20], esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6d1077: mov dword ptr [esp + 0x24], edx
        if (!R.zf) { pc = 0x6d0fbc; continue; } // 6d107b: jne 0x6d0fbc
        pc = 0x6d1081; continue;
      case 0x6d1081:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6d1081: test ebp, ebp
        if (R.zf) { pc = 0x6d1090; continue; } // 6d1083: je 0x6d1090
        pc = 0x6d1085; continue;
      case 0x6d1085:
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6d1085: mov edx, dword ptr [ebp + 0x69]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6d1088: mov eax, dword ptr [edx]
        R.m.w32(((R.ecx + 0x477a) | 0) >>> 0, (R.eax >>> 0)); // 6d108a: mov dword ptr [ecx + 0x477a], eax
        pc = 0x6d1090; continue;
      case 0x6d1090:
        R.edi = (R.pop()) | 0; // 6d1090: pop edi
        R.esi = (R.pop()) | 0; // 6d1091: pop esi
        R.ebp = (R.pop()) | 0; // 6d1092: pop ebp
        R.ebx = (R.pop()) | 0; // 6d1093: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6d1094: add esp, 0x20
        return R.ret(0); // 6d1097: ret 
      default: throw new Error(`f_6d0f80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
