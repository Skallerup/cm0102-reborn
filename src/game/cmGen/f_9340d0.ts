// 0x9340d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9340d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9340d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9340d0:
        R.sub(R.m.u16(((R.esp + 0xc) | 0) >>> 0), 0x0, 16); // 9340d0: cmp word ptr [esp + 0xc], 0
        R.push((R.ebx >>> 0)); // 9340d6: push ebx
        R.push((R.esi >>> 0)); // 9340d7: push esi
        R.push((R.edi >>> 0)); // 9340d8: push edi
        if (R.zf) { pc = 0x9340ee; continue; } // 9340d9: je 0x9340ee
        pc = 0x9340db; continue;
      case 0x9340db:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9340db: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9340df: mov ecx, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 9340e3: mov ebx, dword ptr [eax + 0x18]
        R.eax = (R.m.u32(((R.ecx + 0x3c8) | 0) >>> 0)) | 0; // 9340e6: mov eax, dword ptr [ecx + 0x3c8]
        pc = 0x9340ff; continue; // 9340ec: jmp 0x9340ff
      case 0x9340ee:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9340ee: mov ecx, dword ptr [esp + 0x14]
        R.ebx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 9340f2: mov ebx, dword ptr [ecx + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9340f5: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx + 0x3cc) | 0) >>> 0)) | 0; // 9340f9: mov eax, dword ptr [ecx + 0x3cc]
        pc = 0x9340ff; continue;
      case 0x9340ff:
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 9340ff: movsx edx, word ptr [esp + 0x20]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934104: mov si, word ptr [esp + 0x1c]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 934109: shl edx, 2
        R.sub(((R.esi >>> 0) & 0xffff), 0x270f, 16); // 93410c: cmp si, 0x270f
        R.edi = (R.m.u32(((R.edx + R.ebx) | 0) >>> 0)) | 0; // 934111: mov edi, dword ptr [edx + ebx]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 934114: mov eax, dword ptr [edx + eax]
        if (R.zf) { pc = 0x934136; continue; } // 934117: je 0x934136
        pc = 0x934119; continue;
      case 0x934119:
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934119: movsx esi, si
        R.esi = (R.m.u32(((R.ecx + R.esi * 4 + 0x5c) | 0) >>> 0)) | 0; // 93411c: mov esi, dword ptr [ecx + esi*4 + 0x5c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 934120: cmp eax, esi
        if (R.cLE) { pc = 0x93412d; continue; } // 934122: jle 0x93412d
        pc = 0x934124; continue;
      case 0x934124:
        R.eax = (R.add((R.eax >>> 0), 0xffffffa0, 32)) | 0; // 934124: add eax, -0x60
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 934127: cmp esi, eax
        if (R.cLE) { pc = 0x934136; continue; } // 934129: jle 0x934136
        pc = 0x93412b; continue;
      case 0x93412b:
        pc = 0x934134; continue; // 93412b: jmp 0x934134
      case 0x93412d:
        R.eax = (R.add((R.eax >>> 0), 0x60, 32)) | 0; // 93412d: add eax, 0x60
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 934130: cmp esi, eax
        if (!R.cL) { pc = 0x934136; continue; } // 934132: jge 0x934136
        pc = 0x934134; continue;
      case 0x934134:
        R.eax = ((R.esi >>> 0)) | 0; // 934134: mov eax, esi
        pc = 0x934136; continue;
      case 0x934136:
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 934136: add eax, 0x20
        R.esi = ((R.edi >>> 0)) | 0; // 934139: mov esi, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc0, 8)) & 0xff) << 0)) | 0; // 93413b: and al, 0xc0
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 93413d: sub esi, eax
        R.m.w32(((R.ecx + 0x42e) | 0) >>> 0, (R.esi >>> 0)); // 93413f: mov dword ptr [ecx + 0x42e], esi
        if (R.zf) { pc = 0x93419c; continue; } // 934145: je 0x93419c
        pc = 0x934147; continue;
      case 0x934147:
        R.edi = (R.m.u32(((R.ecx + 0x42a) | 0) >>> 0)) | 0; // 934147: mov edi, dword ptr [ecx + 0x42a]
        R.sub((R.edi >>> 0), 0xe, 32); // 93414d: cmp edi, 0xe
        if (!R.cL) { pc = 0x93419c; continue; } // 934150: jge 0x93419c
        pc = 0x934152; continue;
      case 0x934152:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 934152: test edi, edi
        if (R.zf) { pc = 0x934187; continue; } // 934154: je 0x934187
        pc = 0x934156; continue;
      case 0x934156:
        R.edx = (R.m.u32(((R.ecx + 0x426) | 0) >>> 0)) | 0; // 934156: mov edx, dword ptr [ecx + 0x426]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93415c: test esi, esi
        if (R.cLE) { pc = 0x93416e; continue; } // 93415e: jle 0x93416e
        pc = 0x934160; continue;
      case 0x934160:
        R.eax = (R.m.u32(((R.ecx + 0x422) | 0) >>> 0)) | 0; // 934160: mov eax, dword ptr [ecx + 0x422]
        R.m.w32(((R.ecx + 0x41e) | 0) >>> 0, (R.edx >>> 0)); // 934166: mov dword ptr [ecx + 0x41e], edx
        pc = 0x93417a; continue; // 93416c: jmp 0x93417a
      case 0x93416e:
        R.eax = (R.m.u32(((R.ecx + 0x41e) | 0) >>> 0)) | 0; // 93416e: mov eax, dword ptr [ecx + 0x41e]
        R.m.w32(((R.ecx + 0x422) | 0) >>> 0, (R.edx >>> 0)); // 934174: mov dword ptr [ecx + 0x422], edx
        pc = 0x93417a; continue;
      case 0x93417a:
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93417a: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 93417c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93417d: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 93417f: sar eax, 1
        R.m.w32(((R.ecx + 0x426) | 0) >>> 0, (R.eax >>> 0)); // 934181: mov dword ptr [ecx + 0x426], eax
        pc = 0x934187; continue;
      case 0x934187:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 934187: inc edi
        R.m.w32(((R.ecx + 0x432) | 0) >>> 0, 0x1); // 934188: mov dword ptr [ecx + 0x432], 1
        R.m.w32(((R.ecx + 0x42a) | 0) >>> 0, (R.edi >>> 0)); // 934192: mov dword ptr [ecx + 0x42a], edi
        R.edi = (R.pop()) | 0; // 934198: pop edi
        R.esi = (R.pop()) | 0; // 934199: pop esi
        R.ebx = (R.pop()) | 0; // 93419a: pop ebx
        return R.ret(0); // 93419b: ret 
      case 0x93419c:
        R.edi = (R.pop()) | 0; // 93419c: pop edi
        R.m.w32(((R.edx + R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 93419d: mov dword ptr [edx + ebx], eax
        R.esi = (R.pop()) | 0; // 9341a0: pop esi
        R.m.w32(((R.ecx + 0x426) | 0) >>> 0, 0x1000); // 9341a1: mov dword ptr [ecx + 0x426], 0x1000
        R.m.w32(((R.ecx + 0x422) | 0) >>> 0, 0x800); // 9341ab: mov dword ptr [ecx + 0x422], 0x800
        R.m.w32(((R.ecx + 0x41e) | 0) >>> 0, 0x2000); // 9341b5: mov dword ptr [ecx + 0x41e], 0x2000
        R.m.w32(((R.ecx + 0x42a) | 0) >>> 0, 0x0); // 9341bf: mov dword ptr [ecx + 0x42a], 0
        R.m.w32(((R.ecx + 0x432) | 0) >>> 0, 0x0); // 9341c9: mov dword ptr [ecx + 0x432], 0
        R.ebx = (R.pop()) | 0; // 9341d3: pop ebx
        return R.ret(0); // 9341d4: ret 
      default: throw new Error(`f_9340d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
