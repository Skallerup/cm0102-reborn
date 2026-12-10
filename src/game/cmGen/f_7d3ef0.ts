// 0x7d3ef0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d740=2, 53d980=3, 8e8560=5tc, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7d3ef0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7d3ef0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7d3ef0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7d3ef0: sub esp, 8
        R.push((R.ebx >>> 0)); // 7d3ef3: push ebx
        R.push((R.ebp >>> 0)); // 7d3ef4: push ebp
        R.push((R.esi >>> 0)); // 7d3ef5: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7d3ef6: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7d3ef8: mov ecx, dword ptr [esp + 0x24]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7d3efc: lea eax, [esp + 0xc]
        R.push((R.edi >>> 0)); // 7d3f00: push edi
        R.push((R.eax >>> 0)); // 7d3f01: push eax
        R.push((R.ecx >>> 0)); // 7d3f02: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7d3f03: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 7d3f05: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 7d3f09: mov dword ptr [esp + 0x18], 0
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 7d3f11: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d3f16: test eax, eax
        if (R.zf) { pc = 0x7d401f; continue; } // 7d3f18: je 0x7d401f
        pc = 0x7d3f1e; continue;
      case 0x7d3f1e:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7d3f1e: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 7d3f22: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d3f25: test eax, eax
        if (R.zf) { pc = 0x7d3f51; continue; } // 7d3f27: je 0x7d3f51
        pc = 0x7d3f29; continue;
      case 0x7d3f29:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7d3f29: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf60c) | 0) >>> 0)) | 0; // 7d3f2b: mov ecx, dword ptr [0x9cf60c]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7d3f31: cmp edx, ecx
        if (!R.zf) { pc = 0x7d3f3c; continue; } // 7d3f33: jne 0x7d3f3c
        pc = 0x7d3f35; continue;
      case 0x7d3f35:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x6); // 7d3f35: mov byte ptr [esp + 0x1c], 6
        pc = 0x7d3f56; continue; // 7d3f3a: jmp 0x7d3f56
      case 0x7d3f3c:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d3f3c: test eax, eax
        if (R.zf) { pc = 0x7d3f51; continue; } // 7d3f3e: je 0x7d3f51
        pc = 0x7d3f40; continue;
      case 0x7d3f40:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7d3f40: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf610) | 0) >>> 0)) | 0; // 7d3f42: mov ecx, dword ptr [0x9cf610]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7d3f48: cmp eax, ecx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x5); // 7d3f4a: mov byte ptr [esp + 0x1c], 5
        if (R.zf) { pc = 0x7d3f56; continue; } // 7d3f4f: je 0x7d3f56
        pc = 0x7d3f51; continue;
      case 0x7d3f51:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x4); // 7d3f51: mov byte ptr [esp + 0x1c], 4
        pc = 0x7d3f56; continue;
      case 0x7d3f56:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7d3f56: mov ebp, dword ptr [esp + 0x20]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7d3f5a: test ebp, ebp
        if (R.zf) { pc = 0x7d3fe4; continue; } // 7d3f5c: je 0x7d3fe4
        pc = 0x7d3f62; continue;
      case 0x7d3f62:
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 7d3f62: mov ecx, dword ptr [edi + 0x53]
        R.push(0x1); // 7d3f65: push 1
        R.push((R.ecx >>> 0)); // 7d3f67: push ecx
        R.push((R.ebp >>> 0)); // 7d3f68: push ebp
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 7d3f69: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7d3f6e: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d3f71: test eax, eax
        if (R.zf) { pc = 0x7d3fe4; continue; } // 7d3f73: je 0x7d3fe4
        pc = 0x7d3f75; continue;
      case 0x7d3f75:
        R.push(0x0); // 7d3f75: push 0
        R.push((R.ebp >>> 0)); // 7d3f77: push ebp
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 7d3f78: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d3f7d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d3f80: test eax, eax
        if (!R.zf) { pc = 0x7d3fe4; continue; } // 7d3f82: jne 0x7d3fe4
        pc = 0x7d3f84; continue;
      case 0x7d3f84:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x1); // 7d3f84: mov byte ptr [esp + 0x20], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7d3f89: xor bl, bl
        pc = 0x7d3f8b; continue;
      case 0x7d3f8b:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7d3f8b: movsx edx, bl
        R.esi = (R.m.u32(((R.edi + R.edx * 4 + 0xd7) | 0) >>> 0)) | 0; // 7d3f8e: mov esi, dword ptr [edi + edx*4 + 0xd7]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7d3f95: test esi, esi
        if (R.zf) { pc = 0x7d3fd9; continue; } // 7d3f97: je 0x7d3fd9
        pc = 0x7d3f99; continue;
      case 0x7d3f99:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7d3f99: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7d3f9b: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7d3fa1: cmp eax, ecx
        if (!R.cL) { pc = 0x7d3fd9; continue; } // 7d3fa3: jge 0x7d3fd9
        pc = 0x7d3fa5; continue;
      case 0x7d3fa5:
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 7d3fa5: mov ecx, dword ptr [edi + 0x53]
        R.push(0x1); // 7d3fa8: push 1
        R.push((R.ecx >>> 0)); // 7d3faa: push ecx
        R.push((R.esi >>> 0)); // 7d3fab: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 7d3fac: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7d3fb1: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d3fb4: test eax, eax
        if (R.zf) { pc = 0x7d3fd9; continue; } // 7d3fb6: je 0x7d3fd9
        pc = 0x7d3fb8; continue;
      case 0x7d3fb8:
        R.push(0x0); // 7d3fb8: push 0
        R.push((R.esi >>> 0)); // 7d3fba: push esi
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 7d3fbb: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d3fc0: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d3fc3: test eax, eax
        if (!R.zf) { pc = 0x7d3fd9; continue; } // 7d3fc5: jne 0x7d3fd9
        pc = 0x7d3fc7; continue;
      case 0x7d3fc7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7d3fc7: mov al, byte ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7d3fcb: mov cl, byte ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7d3fcf: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7d3fd1: cmp al, cl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7d3fd3: mov byte ptr [esp + 0x20], al
        if (!R.cLE) { pc = 0x7d4006; continue; } // 7d3fd7: jg 0x7d4006
        pc = 0x7d3fd9; continue;
      case 0x7d3fd9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7d3fd9: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 7d3fdb: cmp bl, 0x32
        if (R.cL) { pc = 0x7d3f8b; continue; } // 7d3fde: jl 0x7d3f8b
        pc = 0x7d3fe0; continue;
      case 0x7d3fe0:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7d3fe0: mov esi, dword ptr [esp + 0x14]
        pc = 0x7d3fe4; continue;
      case 0x7d3fe4:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7d3fe4: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7d3fe8: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7d3fec: mov ecx, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 7d3ff0: push edx
        R.push((R.eax >>> 0)); // 7d3ff1: push eax
        R.push((R.ecx >>> 0)); // 7d3ff2: push ecx
        R.push((R.ebp >>> 0)); // 7d3ff3: push ebp
        R.push((R.edi >>> 0)); // 7d3ff4: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7d3ff5: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 7d3ff7: call 0x8e8560
        R.edi = (R.pop()) | 0; // 7d3ffc: pop edi
        R.esi = (R.pop()) | 0; // 7d3ffd: pop esi
        R.ebp = (R.pop()) | 0; // 7d3ffe: pop ebp
        R.ebx = (R.pop()) | 0; // 7d3fff: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d4000: add esp, 8
        return R.ret(5); // 7d4003: ret 0x14
      case 0x7d4006:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7d4006: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d400a: test eax, eax
        if (R.zf) { pc = 0x7d402c; continue; } // 7d400c: je 0x7d402c
        pc = 0x7d400e; continue;
      case 0x7d400e:
        R.edi = (R.pop()) | 0; // 7d400e: pop edi
        R.esi = (R.pop()) | 0; // 7d400f: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, 0x15); // 7d4010: mov word ptr [eax], 0x15
        R.ebp = (R.pop()) | 0; // 7d4015: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d4016: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7d4018: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d4019: add esp, 8
        return R.ret(5); // 7d401c: ret 0x14
      case 0x7d401f:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7d401f: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7d4023: test eax, eax
        if (R.zf) { pc = 0x7d402c; continue; } // 7d4025: je 0x7d402c
        pc = 0x7d4027; continue;
      case 0x7d4027:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 7d4027: mov word ptr [eax], 9
        pc = 0x7d402c; continue;
      case 0x7d402c:
        R.edi = (R.pop()) | 0; // 7d402c: pop edi
        R.esi = (R.pop()) | 0; // 7d402d: pop esi
        R.ebp = (R.pop()) | 0; // 7d402e: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7d402f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7d4031: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7d4032: add esp, 8
        return R.ret(5); // 7d4035: ret 0x14
      default: throw new Error(`f_7d3ef0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
