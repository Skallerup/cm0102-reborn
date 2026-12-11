// 0x53fd40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53fd40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53fd40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53fd40:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 53fd40: sub esp, 0x208
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 53fd46: mov eax, dword ptr [esp + 0x20c]
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 53fd4d: mov ecx, dword ptr [esp + 0x210]
        R.fpush(0.0); // 53fd54: fld qword ptr [0x9689a0]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 53fd5a: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 53fd5c: mov ecx, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53fd5e: test eax, eax
        R.m.w32(((R.esp) | 0) >>> 0, 0x0); // 53fd60: mov dword ptr [esp], 0
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, 0x0); // 53fd68: mov dword ptr [esp + 4], 0
        if (R.zf) { pc = 0x53fddb; continue; } // 53fd70: je 0x53fddb
        pc = 0x53fd72; continue;
      case 0x53fd72:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 53fd72: test ecx, ecx
        if (R.zf) { pc = 0x53fddb; continue; } // 53fd74: je 0x53fddb
        pc = 0x53fd76; continue;
      case 0x53fd76:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 53fd76: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53fd79: test eax, eax
        if (R.zf) { pc = 0x53fd82; continue; } // 53fd7b: je 0x53fd82
        pc = 0x53fd7d; continue;
      case 0x53fd7d:
        R.edx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 53fd7d: mov edx, dword ptr [eax + 0x38]
        pc = 0x53fd84; continue; // 53fd80: jmp 0x53fd84
      case 0x53fd82:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 53fd82: xor edx, edx
        pc = 0x53fd84; continue;
      case 0x53fd84:
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 53fd84: mov eax, dword ptr [ecx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53fd87: test eax, eax
        if (R.zf) { pc = 0x53fd90; continue; } // 53fd89: je 0x53fd90
        pc = 0x53fd8b; continue;
      case 0x53fd8b:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 53fd8b: mov eax, dword ptr [eax + 0x38]
        pc = 0x53fd92; continue; // 53fd8e: jmp 0x53fd92
      case 0x53fd90:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fd90: xor eax, eax
        pc = 0x53fd92; continue;
      case 0x53fd92:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53fd92: test edx, edx
        if (R.zf) { pc = 0x53fd9b; continue; } // 53fd94: je 0x53fd9b
        pc = 0x53fd96; continue;
      case 0x53fd96:
        R.fpop(); // 53fd96: fstp st(0)
        R.fpush(R.f64(((R.edx + 0x23) | 0))); // 53fd98: fld qword ptr [edx + 0x23]
        pc = 0x53fd9b; continue;
      case 0x53fd9b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53fd9b: test eax, eax
        if (R.zf) { pc = 0x53fdad; continue; } // 53fd9d: je 0x53fdad
        pc = 0x53fd9f; continue;
      case 0x53fd9f:
        R.edx = (R.m.u32(((R.eax + 0x23) | 0) >>> 0)) | 0; // 53fd9f: mov edx, dword ptr [eax + 0x23]
        R.eax = (R.m.u32(((R.eax + 0x27) | 0) >>> 0)) | 0; // 53fda2: mov eax, dword ptr [eax + 0x27]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 53fda5: mov dword ptr [esp], edx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 53fda9: mov dword ptr [esp + 4], eax
        pc = 0x53fdad; continue;
      case 0x53fdad:
        R.fcom(R.st[0], R.f64(((R.esp) | 0))); // 53fdad: fcom qword ptr [esp]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 53fdb1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 53fdb3: test ah, 1
        if (R.zf) { pc = 0x53fdc4; continue; } // 53fdb6: je 0x53fdc4
        pc = 0x53fdb8; continue;
      case 0x53fdb8:
        R.fpop(); // 53fdb8: fstp st(0)
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 53fdba: or eax, 0xffffffff
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53fdbd: add esp, 0x208
        return R.ret(0); // 53fdc3: ret 
      case 0x53fdc4:
        R.fcom(R.st[0], R.f64(((R.esp) | 0))); R.fpop(); // 53fdc4: fcomp qword ptr [esp]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 53fdc8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 53fdca: test ah, 0x41
        if (!R.zf) { pc = 0x53fe40; continue; } // 53fdcd: jne 0x53fe40
        pc = 0x53fdcf; continue;
      case 0x53fdcf:
        R.eax = (0x1) | 0; // 53fdcf: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53fdd4: add esp, 0x208
        return R.ret(0); // 53fdda: ret 
      case 0x53fddb:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 53fddb: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 53fddf: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 53fde6: push ecx
        R.push((R.edx >>> 0)); // 53fde7: push edx
        R.push(0x0); // 53fde8: push 0
        R.push(0x0); // 53fdea: push 0
        R.push(0x9b5ac8); // 53fdec: push 0x9b5ac8
        R.fpop(); // 53fdf1: fstp st(0)
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53fdf3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53fdf8: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 53fdfb: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 53fdff: lea ecx, [esp + 0x108]
        R.push(0x3fe7); // 53fe06: push 0x3fe7
        R.push((R.eax >>> 0)); // 53fe0b: push eax
        R.push((R.ecx >>> 0)); // 53fe0c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53fe0d: call 0x90d130
        R.push((R.eax >>> 0)); // 53fe12: push eax
        R.push(0x9870e8); // 53fe13: push 0x9870e8
        R.push(0xae24d0); // 53fe18: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53fe1d: call 0x944c9f
        R.push(0x0); // 53fe22: push 0
        R.push(0xae24d0); // 53fe24: push 0xae24d0
        R.push(0x9870e0); // 53fe29: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53fe2e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 53fe33: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 53fe36: mov dword ptr [0xb67a34], 0
        pc = 0x53fe40; continue;
      case 0x53fe40:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fe40: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53fe42: add esp, 0x208
        return R.ret(0); // 53fe48: ret 
      default: throw new Error(`f_53fd40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
