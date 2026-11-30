// 0x4ad1a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2ec0=2cf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x4ad1a0, 0x4ad1b7, 0x4ad1ec, 0x4ad1f1, 0x4ad1f7, 0x4ad206, 0x4ad20e, 0x4ad213, 0x4ad21b, 0x4ad22a, 0x4ad230, 0x4ad238, 0x4ad240]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1]);
function f_4ad1a0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 4ad1a0
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad1a0: mov ecx, dword ptr [0xadae10]
        R.push((R.esi >>> 0)); // 4ad1a6: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ad1a7: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 4ad1ab: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ad1ac: mov al, byte ptr [ecx + 0x18]
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ad1af: mov edi, dword ptr [esp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4ad1b3: cmp al, 0xff
        if (R.zf) { pc = 10; continue; } // 4ad1b5: je 0x4ad230
        pc = 1; continue;
      case 1: // 4ad1b7
        R.push((R.eax >>> 0)); // 4ad1b7: push eax
        R.push((R.edi >>> 0)); // 4ad1b8: push edi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4ad1b9: call 0x4a2ec0
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad1be: mov ecx, dword ptr [0xadae10]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 4ad1c4: fstp dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ad1c8: mov al, byte ptr [ecx + 0x18]
        R.push((R.eax >>> 0)); // 4ad1cb: push eax
        R.push((R.esi >>> 0)); // 4ad1cc: push esi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4ad1cd: call 0x4a2ec0
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 4ad1d2: fstp dword ptr [esp + 0xc]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 4ad1d6: fld dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xadae10) | 0) >>> 0)) | 0; // 4ad1da: mov ecx, dword ptr [0xadae10]
        R.fcom(R.st[0], R.f32(((R.esp + 0xc) | 0))); R.fpop(); // 4ad1e0: fcomp dword ptr [esp + 0xc]
        R.sub(R.m.u8(((R.ecx + 0x18) | 0) >>> 0), 0xb, 8); // 4ad1e4: cmp byte ptr [ecx + 0x18], 0xb
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad1e8: fnstsw ax
        if (!R.zf) { pc = 6; continue; } // 4ad1ea: jne 0x4ad20e
        pc = 2; continue;
      case 2: // 4ad1ec
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ad1ec: test ah, 1
        if (R.zf) { pc = 4; continue; } // 4ad1ef: je 0x4ad1f7
        pc = 3; continue;
      case 3: // 4ad1f1
        R.edi = (R.pop()) | 0; // 4ad1f1: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4ad1f2: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 4ad1f5: pop esi
        R.rv = R.ret(0); return -1; // 4ad1f6: ret 
      case 4: // 4ad1f7
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 4ad1f7: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f32(((R.esp + 0xc) | 0))); R.fpop(); // 4ad1fb: fcomp dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad1ff: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ad201: test ah, 0x41
        if (!R.zf) { pc = 10; continue; } // 4ad204: jne 0x4ad230
        pc = 5; continue;
      case 5: // 4ad206
        R.edi = (R.pop()) | 0; // 4ad206: pop edi
        R.eax = (0x1) | 0; // 4ad207: mov eax, 1
        R.esi = (R.pop()) | 0; // 4ad20c: pop esi
        R.rv = R.ret(0); return -1; // 4ad20d: ret 
      case 6: // 4ad20e
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ad20e: test ah, 1
        if (R.zf) { pc = 8; continue; } // 4ad211: je 0x4ad21b
        pc = 7; continue;
      case 7: // 4ad213
        R.edi = (R.pop()) | 0; // 4ad213: pop edi
        R.eax = (0x1) | 0; // 4ad214: mov eax, 1
        R.esi = (R.pop()) | 0; // 4ad219: pop esi
        R.rv = R.ret(0); return -1; // 4ad21a: ret 
      default: return pc;
    }
  }
}
function f_4ad1a0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 8: // 4ad21b
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 4ad21b: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f32(((R.esp + 0xc) | 0))); R.fpop(); // 4ad21f: fcomp dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ad223: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ad225: test ah, 0x41
        if (!R.zf) { pc = 10; continue; } // 4ad228: jne 0x4ad230
        pc = 9; continue;
      case 9: // 4ad22a
        R.edi = (R.pop()) | 0; // 4ad22a: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4ad22b: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 4ad22e: pop esi
        R.rv = R.ret(0); return -1; // 4ad22f: ret 
      case 10: // 4ad230
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4ad230: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4ad232: mov ecx, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4ad234: cmp eax, ecx
        if (R.cLE) { pc = 12; continue; } // 4ad236: jle 0x4ad240
        pc = 11; continue;
      case 11: // 4ad238
        R.edi = (R.pop()) | 0; // 4ad238: pop edi
        R.eax = (0x1) | 0; // 4ad239: mov eax, 1
        R.esi = (R.pop()) | 0; // 4ad23e: pop esi
        R.rv = R.ret(0); return -1; // 4ad23f: ret 
      case 12: // 4ad240
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4ad240: xor edx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4ad242: cmp eax, ecx
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4ad244: setge dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4ad247: dec edx
        R.edi = (R.pop()) | 0; // 4ad248: pop edi
        R.eax = ((R.edx >>> 0)) | 0; // 4ad249: mov eax, edx
        R.esi = (R.pop()) | 0; // 4ad24b: pop esi
        R.rv = R.ret(0); return -1; // 4ad24c: ret 
      default: return pc;
    }
  }
}
export function f_4ad1a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 13) throw new Error(`f_4ad1a0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_4ad1a0_0(R, pc); break;
      case 1: np = f_4ad1a0_1(R, pc); break;
      default: throw new Error(`f_4ad1a0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_4ad1a0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_4ad1a0.shared = true;
