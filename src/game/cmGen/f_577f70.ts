// 0x577f70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 682f70=1tc, 683010=2tc, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_577f70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x577f70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x577f70:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 577f70: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 577f76: push ebx
        R.push((R.ebp >>> 0)); // 577f77: push ebp
        R.push((R.esi >>> 0)); // 577f78: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 577f79: mov esi, ecx
        R.push(0x588); // 577f7b: push 0x588
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 577f80: xor bl, bl
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x18); // 577f82: mov word ptr [esi + 0x3e], 0x18
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 577f88: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 577f8d: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 577f8f: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 577f92: cmp eax, ebp
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 577f94: mov dword ptr [esi + 0xb1], eax
        if (!R.zf) { pc = 0x578004; continue; } // 577f9a: jne 0x578004
        pc = 0x577f9c; continue;
      case 0x577f9c:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 577f9c: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 577fa0: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 577fa7: push eax
        R.push((R.ecx >>> 0)); // 577fa8: push ecx
        R.push((R.ebp >>> 0)); // 577fa9: push ebp
        R.push((R.ebp >>> 0)); // 577faa: push ebp
        R.push(0x9c4424); // 577fab: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 577fb0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 577fb5: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 577fb8: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 577fbc: lea eax, [esp + 0x10c]
        R.push(0x1fa); // 577fc3: push 0x1fa
        R.push((R.edx >>> 0)); // 577fc8: push edx
        R.push((R.eax >>> 0)); // 577fc9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 577fca: call 0x90d130
        R.push((R.eax >>> 0)); // 577fcf: push eax
        R.push(0x9870e8); // 577fd0: push 0x9870e8
        R.push(0xae24d0); // 577fd5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 577fda: call 0x944c9f
        R.push((R.ebp >>> 0)); // 577fdf: push ebp
        R.push(0xae24d0); // 577fe0: push 0xae24d0
        R.push(0x9870e0); // 577fe5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 577fea: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 577fef: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 577ff2: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 577ff8: xor eax, eax
        R.esi = (R.pop()) | 0; // 577ffa: pop esi
        R.ebp = (R.pop()) | 0; // 577ffb: pop ebp
        R.ebx = (R.pop()) | 0; // 577ffc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 577ffd: add esp, 0x200
        return R.ret(0); // 578003: ret 
      case 0x578004:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 578004: mov eax, dword ptr [0xae235c]
        R.push((R.edi >>> 0)); // 578009: push edi
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 57800a: mov edi, dword ptr [0xae23b4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578010: test eax, eax
        if (R.cLE) { pc = 0x578055; continue; } // 578012: jle 0x578055
        pc = 0x578014; continue;
      case 0x578014:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 578014: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578017: test eax, eax
        if (R.zf) { pc = 0x578041; continue; } // 578019: je 0x578041
        pc = 0x57801b; continue;
      case 0x57801b:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57801b: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 57801d: mov eax, dword ptr [0x9cf5c8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 578022: cmp ecx, eax
        if (!R.zf) { pc = 0x578041; continue; } // 578024: jne 0x578041
        pc = 0x578026; continue;
      case 0x578026:
        R.push(0x0); // 578026: push 0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 578028: mov al, bl
        R.push(0x0); // 57802a: push 0
        R.push((R.edi >>> 0)); // 57802c: push edi
        R.push((R.eax >>> 0)); // 57802d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 57802e: mov ecx, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 578030: inc bl
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 578032: call 0x687430
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 578037: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 57803b: cmp dx, word ptr [esi + 0x3e]
        if (R.zf) { pc = 0x578055; continue; } // 57803f: je 0x578055
        pc = 0x578041; continue;
      case 0x578041:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 578041: mov ecx, dword ptr [0xae235c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 578047: inc ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 578048: movsx eax, bp
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 57804b: add edi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 578051: cmp eax, ecx
        if (R.cL) { pc = 0x578014; continue; } // 578053: jl 0x578014
        pc = 0x578055; continue;
      case 0x578055:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 578055: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 578059: cmp cx, word ptr [esi + 0x3e]
        R.edi = (R.pop()) | 0; // 57805d: pop edi
        if (R.zf) { pc = 0x57806c; continue; } // 57805e: je 0x57806c
        pc = 0x578060; continue;
      case 0x578060:
        R.esi = (R.pop()) | 0; // 578060: pop esi
        R.ebp = (R.pop()) | 0; // 578061: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 578062: xor eax, eax
        R.ebx = (R.pop()) | 0; // 578064: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 578065: add esp, 0x200
        return R.ret(0); // 57806b: ret 
      case 0x57806c:
        R.push(0x2710); // 57806c: push 0x2710
        R.ecx = ((R.esi >>> 0)) | 0; // 578071: mov ecx, esi
        R.call(0x682f70, { n: 1, thisEcx: true, calleeClean: true }); // 578073: call 0x682f70
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 578078: mov dword ptr [esi + 0x28], eax
        R.m.w8(((R.esi + 0xe1) | 0) >>> 0, 0x1); // 57807b: mov byte ptr [esi + 0xe1], 1
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7cf, 16); // 578082: cmp word ptr [0xae2c92], 0x7cf
        R.push(0x0); // 57808b: push 0
        if (R.cBE) { pc = 0x578096; continue; } // 57808d: jbe 0x578096
        pc = 0x57808f; continue;
      case 0x57808f:
        R.push(0xf4240); // 57808f: push 0xf4240
        pc = 0x57809b; continue; // 578094: jmp 0x57809b
      case 0x578096:
        R.push(0x30d40); // 578096: push 0x30d40
        pc = 0x57809b; continue;
      case 0x57809b:
        R.ecx = ((R.esi >>> 0)) | 0; // 57809b: mov ecx, esi
        R.call(0x683010, { n: 2, thisEcx: true, calleeClean: true }); // 57809d: call 0x683010
        R.esi = (R.pop()) | 0; // 5780a2: pop esi
        R.ebp = (R.pop()) | 0; // 5780a3: pop ebp
        R.eax = (0x1) | 0; // 5780a4: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5780a9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5780aa: add esp, 0x200
        return R.ret(0); // 5780b0: ret 
      default: throw new Error(`f_577f70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
