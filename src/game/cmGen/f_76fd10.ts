// 0x76fd10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 53b3d0=1, 53b4f0=1, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76fd10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76fd10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76fd10:
        R.eax = (0) | 0; // 76fd10: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 76fd16: push -1
        R.push(0x95de5b); // 76fd18: push 0x95de5b
        R.push((R.eax >>> 0)); // 76fd1d: push eax
        /* fs */ // 76fd1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 76fd25: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 76fd2b: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 76fd2c: mov esi, dword ptr [esp + 0xf4]
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76fd33: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76fd36: test eax, eax
        if (R.zf) { pc = 0x76fd4a; continue; } // 76fd38: je 0x76fd4a
        pc = 0x76fd3a; continue;
      case 0x76fd3a:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76fd3a: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 76fd40: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 76fd41: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76fd46: test eax, eax
        if (!R.zf) { pc = 0x76fdc4; continue; } // 76fd48: jne 0x76fdc4
        pc = 0x76fd4a; continue;
      case 0x76fd4a:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76fd4a: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76fd50: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76fd51: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76fd56: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 76fd58: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x76ff1d; continue; } // 76fd5d: je 0x76ff1d
        pc = 0x76fd63; continue;
      case 0x76fd63:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76fd63: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 76fd66: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76fd6c: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 76fd6e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 76fd71: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76fd74: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 76fd76: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76fd79: test eax, eax
        if (R.zf) { pc = 0x76ff1d; continue; } // 76fd7b: je 0x76ff1d
        pc = 0x76fd81; continue;
      case 0x76fd81:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76fd81: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76fd87: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76fd88: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76fd8d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 76fd8f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x76fdae; continue; } // 76fd94: je 0x76fdae
        pc = 0x76fd96; continue;
      case 0x76fd96:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76fd96: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 76fd99: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 76fd9f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 76fda2: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76fda5: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76fda7: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 76fda9: lea eax, [edx + ecx*4]
        pc = 0x76fdb0; continue; // 76fdac: jmp 0x76fdb0
      case 0x76fdae:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76fdae: xor eax, eax
        pc = 0x76fdb0; continue;
      case 0x76fdb0:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76fdb0: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 76fdb6: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 76fdb7: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76fdbc: test eax, eax
        if (R.zf) { pc = 0x76ff1d; continue; } // 76fdbe: je 0x76ff1d
        pc = 0x76fdc4; continue;
      case 0x76fdc4:
        R.push(0x0); // 76fdc4: push 0
        R.push(0x21); // 76fdc6: push 0x21
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76fdc8: lea ecx, [esp + 0xc]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 76fdcc: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76fdd1: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 76fdd3: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 76fdd7: push eax
        R.push(0x0); // 76fdd8: push 0
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 76fdda: mov dword ptr [esp + 0xf4], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76fde5: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76fdea: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 76fded: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 76fdf0: lea ecx, [esp + 4]
        R.push((R.edx >>> 0)); // 76fdf4: push edx
        R.push(0x1); // 76fdf5: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76fdf7: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 76fdfc: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 76fdff: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 76fe02: push ecx
        R.push(0x2); // 76fe03: push 2
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76fe05: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76fe09: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 76fe0e: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 76fe11: lea ecx, [esp + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 76fe15: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 76fe18: push eax
        R.push(0x3); // 76fe19: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76fe1b: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xfc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76fe20: mov al, byte ptr [esp + 0xfc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 76fe27: test al, al
        if (!R.zf) { pc = 0x76fe40; continue; } // 76fe29: jne 0x76fe40
        pc = 0x76fe2b; continue;
      case 0x76fe2b:
        R.ecx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 76fe2b: mov ecx, dword ptr [esp + 0xf8]
        R.push((R.ecx >>> 0)); // 76fe32: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76fe33: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76fe38: mov edx, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76fe3a: add esp, 4
        R.push((R.edx >>> 0)); // 76fe3d: push edx
        pc = 0x76fe79; continue; // 76fe3e: jmp 0x76fe79
      case 0x76fe40:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 76fe40: cmp al, 1
        if (!R.zf) { pc = 0x76fe66; continue; } // 76fe42: jne 0x76fe66
        pc = 0x76fe44; continue;
      case 0x76fe44:
        R.eax = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 76fe44: mov eax, dword ptr [esp + 0xf8]
        R.push((R.eax >>> 0)); // 76fe4b: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76fe4c: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76fe51: mov ecx, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76fe53: add esp, 4
        R.push((R.ecx >>> 0)); // 76fe56: push ecx
        R.push(0x4); // 76fe57: push 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76fe59: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76fe5d: call 0x785790
        R.push(0x1); // 76fe62: push 1
        pc = 0x76fe86; continue; // 76fe64: jmp 0x76fe86
      case 0x76fe66:
        R.edx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 76fe66: mov edx, dword ptr [esp + 0xf8]
        R.push((R.edx >>> 0)); // 76fe6d: push edx
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76fe6e: call 0x53b4f0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76fe73: mov eax, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76fe75: add esp, 4
        R.push((R.eax >>> 0)); // 76fe78: push eax
        pc = 0x76fe79; continue;
      case 0x76fe79:
        R.push(0x4); // 76fe79: push 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76fe7b: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76fe7f: call 0x785790
        R.push(0x0); // 76fe84: push 0
        pc = 0x76fe86; continue;
      case 0x76fe86:
        R.push(0x5); // 76fe86: push 5
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 76fe88: lea ecx, [esp + 0xc]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76fe8c: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 76fe91: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76fe94: test eax, eax
        if (R.zf) { pc = 0x76fea9; continue; } // 76fe96: je 0x76fea9
        pc = 0x76fe98; continue;
      case 0x76fe98:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 76fe98: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 76fe9c: push eax
        R.push((R.ecx >>> 0)); // 76fe9d: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76fe9e: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 76fea4: call 0x7861e0
        pc = 0x76fea9; continue;
      case 0x76fea9:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76fea9: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76feaf: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76feb0: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76feb5: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 76feb7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x76fed6; continue; } // 76febc: je 0x76fed6
        pc = 0x76febe; continue;
      case 0x76febe:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76febe: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 76fec1: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 76fec7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 76feca: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76fecd: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76fecf: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 76fed1: lea eax, [ecx + edx*4]
        pc = 0x76fed8; continue; // 76fed4: jmp 0x76fed8
      case 0x76fed6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76fed6: xor eax, eax
        pc = 0x76fed8; continue;
      case 0x76fed8:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x39) | 0) >>> 0), 32); // 76fed8: cmp eax, dword ptr [esi + 0x39]
        if (R.zf) { pc = 0x76ff1d; continue; } // 76fedb: je 0x76ff1d
        pc = 0x76fedd; continue;
      case 0x76fedd:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 76fedd: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 76fee3: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 76fee4: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76fee9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 76feeb: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x76ff0a; continue; } // 76fef0: je 0x76ff0a
        pc = 0x76fef2; continue;
      case 0x76fef2:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76fef2: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 76fef5: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 76fefb: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 76fefe: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76ff01: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 76ff03: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 76ff05: lea eax, [ecx + edx*4]
        pc = 0x76ff0c; continue; // 76ff08: jmp 0x76ff0c
      case 0x76ff0a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76ff0a: xor eax, eax
        pc = 0x76ff0c; continue;
      case 0x76ff0c:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76ff0c: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 76ff12: lea edx, [esp + 4]
        R.push((R.eax >>> 0)); // 76ff16: push eax
        R.push((R.edx >>> 0)); // 76ff17: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 76ff18: call 0x7861e0
        pc = 0x76ff1d; continue;
      case 0x76ff1d:
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 76ff1d: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.pop()) | 0; // 76ff24: pop esi
        /* fs */ // 76ff25: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 76ff2c: add esp, 0xec
        return R.ret(3); // 76ff32: ret 0xc
      default: throw new Error(`f_76fd10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
