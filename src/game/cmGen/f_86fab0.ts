// 0x86fab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cab0=2tc, 86f5b0=2tc, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86fab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86fab0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86fab0:
        R.push(0xffffffff); // 86fab0: push -1
        R.push(0x962e08); // 86fab2: push 0x962e08
        R.eax = (0) | 0; // 86fab7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86fabd: push eax
        /* fs */ // 86fabe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 86fac5: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 86fac8: push ebx
        R.push((R.ebp >>> 0)); // 86fac9: push ebp
        R.push((R.esi >>> 0)); // 86faca: push esi
        R.push((R.edi >>> 0)); // 86facb: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 86facc: mov dword ptr [esp + 0x10], ecx
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 86fad0: lea eax, [esp + 0x14]
        R.push(0x1c); // 86fad4: push 0x1c
        R.push((R.eax >>> 0)); // 86fad6: push eax
        R.ecx = (0xae2c90) | 0; // 86fad7: mov ecx, 0xae2c90
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 86fadc: xor bl, bl
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 86fade: call 0x54cab0
        R.edi = (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 86fae3: movsx edi, word ptr [esp + 0x30]
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 86fae8: mov esi, dword ptr [esp + 0x2c]
        R.push(0x870220); // 86faec: push 0x870220
        R.push(0x4); // 86faf1: push 4
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 86faf3: xor ebp, ebp
        R.push((R.edi >>> 0)); // 86faf5: push edi
        R.push((R.esi >>> 0)); // 86faf6: push esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebp >>> 0)); // 86faf7: mov dword ptr [esp + 0x34], ebp
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 86fafb: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 86fb00: add esp, 0x10
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 86fb03: cmp edi, ebp
        if (R.cLE) { pc = 0x86fb67; continue; } // 86fb05: jle 0x86fb67
        pc = 0x86fb07; continue;
      case 0x86fb07:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 86fb07: cmp bl, 3
        if (!R.cL) { pc = 0x86fb67; continue; } // 86fb0a: jge 0x86fb67
        pc = 0x86fb0c; continue;
      case 0x86fb0c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86fb0c: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 86fb0e: mov eax, dword ptr [ecx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86fb14: test eax, eax
        if (R.zf) { pc = 0x86fb5f; continue; } // 86fb16: je 0x86fb5f
        pc = 0x86fb18; continue;
      case 0x86fb18:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86fb18: mov cx, word ptr [eax + 0x40]
        R.sub(R.m.u16(((R.esp + 0x16) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 86fb1c: cmp word ptr [esp + 0x16], cx
        if (!R.cBE) { pc = 0x86fb37; continue; } // 86fb21: ja 0x86fb37
        pc = 0x86fb23; continue;
      case 0x86fb23:
        if (R.cf) { pc = 0x86fb5f; continue; } // 86fb23: jb 0x86fb5f
        pc = 0x86fb25; continue;
      case 0x86fb25:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86fb25: mov dx, word ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 86fb2a: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x3e) | 0) >>> 0), 16); // 86fb2c: cmp dx, word ptr [eax + 0x3e]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 86fb30: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86fb33: test ecx, ecx
        if (R.zf) { pc = 0x86fb5f; continue; } // 86fb35: je 0x86fb5f
        pc = 0x86fb37; continue;
      case 0x86fb37:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86fb37: mov ecx, dword ptr [esp + 0x10]
        R.push(0x1); // 86fb3b: push 1
        R.push((R.eax >>> 0)); // 86fb3d: push eax
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 86fb3e: call 0x86f5b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86fb43: test eax, eax
        if (R.zf) { pc = 0x86fb5f; continue; } // 86fb45: je 0x86fb5f
        pc = 0x86fb47; continue;
      case 0x86fb47:
        R.sub(R.m.u16(((R.eax + 0x8e) | 0) >>> 0), 0x0, 16); // 86fb47: cmp word ptr [eax + 0x8e], 0
        if (R.zf) { pc = 0x86fb5f; continue; } // 86fb4f: je 0x86fb5f
        pc = 0x86fb51; continue;
      case 0x86fb51:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 86fb51: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86fb55: mov ecx, dword ptr [esi]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86fb57: movsx eax, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 86fb5a: inc bl
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 86fb5c: mov dword ptr [edx + eax*4], ecx
        pc = 0x86fb5f; continue;
      case 0x86fb5f:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 86fb5f: inc ebp
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 86fb60: add esi, 4
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 86fb63: cmp ebp, edi
        if (R.cL) { pc = 0x86fb07; continue; } // 86fb65: jl 0x86fb07
        pc = 0x86fb67; continue;
      case 0x86fb67:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86fb67: mov ecx, dword ptr [esp + 0x1c]
        R.edi = (R.pop()) | 0; // 86fb6b: pop edi
        R.esi = (R.pop()) | 0; // 86fb6c: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 86fb6d: mov al, bl
        R.ebp = (R.pop()) | 0; // 86fb6f: pop ebp
        R.ebx = (R.pop()) | 0; // 86fb70: pop ebx
        /* fs */ // 86fb71: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 86fb78: add esp, 0x18
        return R.ret(2); // 86fb7b: ret 8
      default: throw new Error(`f_86fab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
