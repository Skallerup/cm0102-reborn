// 0x7acfc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 68d020=0t, 68d0d0=2tc, 944cf1=1, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7acfc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7acfc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7acfc0:
        R.push(0xffffffff); // 7acfc0: push -1
        R.push(0x95f26b); // 7acfc2: push 0x95f26b
        R.eax = (0) | 0; // 7acfc7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7acfcd: push eax
        /* fs */ // 7acfce: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 7acfd5: push ecx
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7acfd6: mov eax, dword ptr [0xae2350]
        R.push((R.ebp >>> 0)); // 7acfdb: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7acfdc: mov ebp, ecx
        R.push((R.esi >>> 0)); // 7acfde: push esi
        R.ecx = (((R.eax * 8) | 0)) | 0; // 7acfdf: lea ecx, [eax*8]
        R.push((R.edi >>> 0)); // 7acfe6: push edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7acfe7: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 7acfe9: shl ecx, 1
        R.push((R.ecx >>> 0)); // 7acfeb: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7acfec: call 0x944e46
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 7acff1: mov dword ptr [ebp], eax
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7acff4: mov eax, dword ptr [0xae2350]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7acff9: add esp, 4
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7acffc: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7acffe: test eax, eax
        if (R.cLE) { pc = 0x7ad03f; continue; } // 7ad000: jle 0x7ad03f
        pc = 0x7ad002; continue;
      case 0x7ad002:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 7ad002: or edi, 0xffffffff
        pc = 0x7ad005; continue;
      case 0x7ad005:
        R.push(0xe); // 7ad005: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7ad007: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ad00c: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7ad00f: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad013: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 7ad015: mov dword ptr [esp + 0x18], 0
        if (R.zf) { pc = 0x7ad028; continue; } // 7ad01d: je 0x7ad028
        pc = 0x7ad01f; continue;
      case 0x7ad01f:
        R.ecx = ((R.eax >>> 0)) | 0; // 7ad01f: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7ad021: call 0x68d020
        pc = 0x7ad02a; continue; // 7ad026: jmp 0x7ad02a
      case 0x7ad028:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ad028: xor eax, eax
        pc = 0x7ad02a; continue;
      case 0x7ad02a:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7ad02a: mov edx, dword ptr [ebp]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7ad02d: inc esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 7ad02e: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.edx + R.esi * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 7ad032: mov dword ptr [edx + esi*4 - 4], eax
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7ad036: mov eax, dword ptr [0xae2350]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7ad03b: cmp esi, eax
        if (R.cL) { pc = 0x7ad005; continue; } // 7ad03d: jl 0x7ad005
        pc = 0x7ad03f; continue;
      case 0x7ad03f:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7ad03f: mov eax, dword ptr [0xae235c]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7ad044: mov esi, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7ad04a: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad04c: test eax, eax
        if (R.cLE) { pc = 0x7ad0c5; continue; } // 7ad04e: jle 0x7ad0c5
        pc = 0x7ad050; continue;
      case 0x7ad050:
        R.push((R.esi >>> 0)); // 7ad050: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7ad051: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ad056: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad059: test eax, eax
        if (!R.zf) { pc = 0x7ad0b5; continue; } // 7ad05b: jne 0x7ad0b5
        pc = 0x7ad05d; continue;
      case 0x7ad05d:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 7ad05d: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad060: test eax, eax
        if (R.zf) { pc = 0x7ad0b5; continue; } // 7ad062: je 0x7ad0b5
        pc = 0x7ad064; continue;
      case 0x7ad064:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 7ad064: mov ecx, dword ptr [eax + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7ad067: test ecx, ecx
        if (R.zf) { pc = 0x7ad0b5; continue; } // 7ad069: je 0x7ad0b5
        pc = 0x7ad06b; continue;
      case 0x7ad06b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ad06b: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7ad071: test cl, cl
        if (R.zf) { pc = 0x7ad08a; continue; } // 7ad073: je 0x7ad08a
        pc = 0x7ad075; continue;
      case 0x7ad075:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x2, 16); // 7ad075: cmp word ptr [esi + 0x80], 2
        if (!R.cLE) { pc = 0x7ad086; continue; } // 7ad07d: jg 0x7ad086
        pc = 0x7ad07f; continue;
      case 0x7ad07f:
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 7ad07f: mov edx, dword ptr [esi + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7ad082: test edx, edx
        if (!R.zf) { pc = 0x7ad091; continue; } // 7ad084: jne 0x7ad091
        pc = 0x7ad086; continue;
      case 0x7ad086:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7ad086: test cl, cl
        if (!R.zf) { pc = 0x7ad0b5; continue; } // 7ad088: jne 0x7ad0b5
        pc = 0x7ad08a; continue;
      case 0x7ad08a:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 7ad08a: mov ecx, dword ptr [esi + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7ad08d: test ecx, ecx
        if (R.zf) { pc = 0x7ad0b5; continue; } // 7ad08f: je 0x7ad0b5
        pc = 0x7ad091; continue;
      case 0x7ad091:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7ad091: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9d00a4) | 0) >>> 0)) | 0; // 7ad093: mov edx, dword ptr [0x9d00a4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7ad099: cmp ecx, edx
        if (R.zf) { pc = 0x7ad0b5; continue; } // 7ad09b: je 0x7ad0b5
        pc = 0x7ad09d; continue;
      case 0x7ad09d:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9d00a8) | 0) >>> 0), 32); // 7ad09d: cmp ecx, dword ptr [0x9d00a8]
        if (R.zf) { pc = 0x7ad0b5; continue; } // 7ad0a3: je 0x7ad0b5
        pc = 0x7ad0a5; continue;
      case 0x7ad0a5:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7ad0a5: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7ad0a7: mov ecx, dword ptr [ebp]
        R.push(0x4); // 7ad0aa: push 4
        R.push((R.esi >>> 0)); // 7ad0ac: push esi
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 7ad0ad: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 7ad0b0: call 0x68d0d0
        pc = 0x7ad0b5; continue;
      case 0x7ad0b5:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7ad0b5: mov eax, dword ptr [0xae235c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7ad0ba: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 7ad0bb: add esi, 0x245
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7ad0c1: cmp edi, eax
        if (R.cL) { pc = 0x7ad050; continue; } // 7ad0c3: jl 0x7ad050
        pc = 0x7ad0c5; continue;
      case 0x7ad0c5:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ad0c5: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 7ad0c9: pop edi
        R.esi = (R.pop()) | 0; // 7ad0ca: pop esi
        R.ebp = (R.pop()) | 0; // 7ad0cb: pop ebp
        /* fs */ // 7ad0cc: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7ad0d3: add esp, 0x10
        return R.ret(0); // 7ad0d6: ret 
      default: throw new Error(`f_7acfc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
