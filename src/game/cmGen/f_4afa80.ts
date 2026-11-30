// 0x4afa80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x4afa80, 0x4afa8d, 0x4afa97, 0x4afaa4, 0x4afab5, 0x4afabf, 0x4afac9, 0x4aface, 0x4afad5, 0x4afad8, 0x4afadc, 0x4afae6, 0x4afaeb, 0x4afaf0, 0x4afaf7, 0x4afafc, 0x4afafe, 0x4afb08, 0x4afb11, 0x4afb1a, 0x4afb1e, 0x4afb23]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2]);
function f_4afa80_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 4afa80
        R.push((R.esi >>> 0)); // 4afa80: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4afa81: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 4afa85: push edi
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 4afa86: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4afa89: test eax, eax
        if (!R.zf) { pc = 3; continue; } // 4afa8b: jne 0x4afaa4
        pc = 1; continue;
      case 1: // 4afa8d
        R.esi = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 4afa8d: mov esi, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 4afa90: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4afa93: test eax, eax
        if (R.zf) { pc = 12; continue; } // 4afa95: je 0x4afaeb
        pc = 2; continue;
      case 2: // 4afa97
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4afa97: mov edx, dword ptr [esp + 0xc]
        R.edi = (R.pop()) | 0; // 4afa9b: pop edi
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 4afa9c: cmp edx, esi
        R.esi = (R.pop()) | 0; // 4afa9e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4afa9f: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4afaa2: inc eax
        R.rv = R.ret(0); return -1; // 4afaa3: ret 
      case 3: // 4afaa4
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4afaa4: mov edi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 4afaa8: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 4afaa9: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4afaae: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4afab1: test eax, eax
        if (R.zf) { pc = 13; continue; } // 4afab3: je 0x4afaf0
        pc = 4; continue;
      case 4: // 4afab5
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 4afab5: mov eax, dword ptr [esi + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 4afab8: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4afabb: test eax, eax
        if (R.zf) { pc = 7; continue; } // 4afabd: je 0x4aface
        pc = 5; continue;
      case 5: // 4afabf
        R.ecx = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 4afabf: mov ecx, dword ptr [eax + 0x1f]
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 4afac2: mov edx, dword ptr [edi + 0x53]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4afac5: cmp ecx, edx
        if (!R.zf) { pc = 7; continue; } // 4afac7: jne 0x4aface
        pc = 6; continue;
      case 6: // 4afac9
        R.edi = (R.pop()) | 0; // 4afac9: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4afaca: mov al, 1
        R.esi = (R.pop()) | 0; // 4afacc: pop esi
        R.rv = R.ret(0); return -1; // 4afacd: ret 
      case 7: // 4aface
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 4aface: mov ecx, dword ptr [esi + 0x1c]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 4afad1: cmp ecx, edi
        if (!R.zf) { pc = 9; continue; } // 4afad3: jne 0x4afad8
        pc = 8; continue;
      case 8: // 4afad5
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 4afad5: mov ecx, dword ptr [esi + 0x20]
        pc = 9; continue;
      case 9: // 4afad8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4afad8: test eax, eax
        if (R.zf) { pc = 12; continue; } // 4afada: je 0x4afaeb
        pc = 10; continue;
      default: return pc;
    }
  }
}
function f_4afa80_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 10: // 4afadc
        R.edx = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 4afadc: mov edx, dword ptr [eax + 0x1f]
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 4afadf: mov eax, dword ptr [ecx + 0x53]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4afae2: cmp edx, eax
        if (!R.zf) { pc = 12; continue; } // 4afae4: jne 0x4afaeb
        pc = 11; continue;
      case 11: // 4afae6
        R.edi = (R.pop()) | 0; // 4afae6: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4afae7: mov al, 2
        R.esi = (R.pop()) | 0; // 4afae9: pop esi
        R.rv = R.ret(0); return -1; // 4afaea: ret 
      case 12: // 4afaeb
        R.edi = (R.pop()) | 0; // 4afaeb: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4afaec: mov al, 3
        R.esi = (R.pop()) | 0; // 4afaee: pop esi
        R.rv = R.ret(0); return -1; // 4afaef: ret 
      case 13: // 4afaf0
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 4afaf0: mov ecx, dword ptr [esi + 0x1c]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 4afaf3: cmp ecx, edi
        if (!R.zf) { pc = 15; continue; } // 4afaf5: jne 0x4afafc
        pc = 14; continue;
      case 14: // 4afaf7
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 4afaf7: mov edx, dword ptr [esi + 0x20]
        pc = 16; continue; // 4afafa: jmp 0x4afafe
      case 15: // 4afafc
        R.edx = ((R.ecx >>> 0)) | 0; // 4afafc: mov edx, ecx
        pc = 16; continue;
      case 16: // 4afafe
        R.esi = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 4afafe: mov esi, dword ptr [esi + 0x18]
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 4afb01: mov eax, dword ptr [edi + 0x69]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 4afb04: cmp esi, eax
        if (!R.zf) { pc = 21; continue; } // 4afb06: jne 0x4afb23
        pc = 17; continue;
      case 17: // 4afb08
        R.push((R.ebx >>> 0)); // 4afb08: push ebx
        R.ebx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 4afb09: mov ebx, dword ptr [edx + 0x69]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 4afb0c: cmp esi, ebx
        R.ebx = (R.pop()) | 0; // 4afb0e: pop ebx
        if (!R.zf) { pc = 19; continue; } // 4afb0f: jne 0x4afb1a
        pc = 18; continue;
      case 18: // 4afb11
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 4afb11: cmp edi, ecx
        R.edi = (R.pop()) | 0; // 4afb13: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4afb14: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4afb17: inc eax
        R.esi = (R.pop()) | 0; // 4afb18: pop esi
        R.rv = R.ret(0); return -1; // 4afb19: ret 
      case 19: // 4afb1a
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 4afb1a: cmp esi, eax
        if (!R.zf) { pc = 21; continue; } // 4afb1c: jne 0x4afb23
        pc = 20; continue;
      case 20: // 4afb1e
        R.edi = (R.pop()) | 0; // 4afb1e: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4afb1f: mov al, 1
        R.esi = (R.pop()) | 0; // 4afb21: pop esi
        R.rv = R.ret(0); return -1; // 4afb22: ret 
      default: return pc;
    }
  }
}
function f_4afa80_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 21: // 4afb23
        R.edi = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 4afb23: mov edi, dword ptr [edx + 0x69]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4afb26: cmp esi, edi
        R.edi = (R.pop()) | 0; // 4afb28: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4afb29: setne al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 4afb2c: add eax, 2
        R.esi = (R.pop()) | 0; // 4afb2f: pop esi
        R.rv = R.ret(0); return -1; // 4afb30: ret 
      default: return pc;
    }
  }
}
export function f_4afa80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 22) throw new Error(`f_4afa80: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_4afa80_0(R, pc); break;
      case 1: np = f_4afa80_1(R, pc); break;
      case 2: np = f_4afa80_2(R, pc); break;
      default: throw new Error(`f_4afa80: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_4afa80: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_4afa80.shared = true;
