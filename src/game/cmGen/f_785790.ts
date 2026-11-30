// 0x785790 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x785790, 0x78579e, 0x7857a2, 0x7857be]);
const CH = new Uint8Array([0, 0, 0, 0]);
function f_785790_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 785790: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 785794: sub esp, 0x200
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 78579a: test al, al
        if (R.cL) { pc = 3; continue; } // 78579c: jl 0x7857be
        pc = 1; continue;
      case 1: // 78579e
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 78579e: cmp al, 0x32
        if (!R.cL) { pc = 3; continue; } // 7857a0: jge 0x7857be
        pc = 2; continue;
      case 2: // 7857a2
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7857a2: mov edx, dword ptr [esp + 0x208]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7857a9: movsx eax, al
        R.m.w32(((R.ecx + R.eax * 4 + 0x5) | 0) >>> 0, (R.edx >>> 0)); // 7857ac: mov dword ptr [ecx + eax*4 + 5], edx
        R.eax = (0x1) | 0; // 7857b0: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7857b5: add esp, 0x200
        R.rv = R.ret(2); return -1; // 7857bb: ret 8
      case 3: // 7857be
        R.eax = (((R.esp) | 0)) | 0; // 7857be: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7857c2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 7857c9: push eax
        R.push((R.ecx >>> 0)); // 7857ca: push ecx
        R.push(0x0); // 7857cb: push 0
        R.push(0x0); // 7857cd: push 0
        R.push(0xa693ec); // 7857cf: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7857d4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7857d9: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 7857dc: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7857e0: lea eax, [esp + 0x100]
        R.push(0x1e5d); // 7857e7: push 0x1e5d
        R.push((R.edx >>> 0)); // 7857ec: push edx
        R.push((R.eax >>> 0)); // 7857ed: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7857ee: call 0x90d130
        R.push((R.eax >>> 0)); // 7857f3: push eax
        R.push(0x9870e8); // 7857f4: push 0x9870e8
        R.push(0xae24d0); // 7857f9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7857fe: call 0x944c9f
        R.push(0x0); // 785803: push 0
        R.push(0xae24d0); // 785805: push 0xae24d0
        R.push(0x9870e0); // 78580a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 78580f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 785814: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 785817: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 785821: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785823: add esp, 0x200
        R.rv = R.ret(2); return -1; // 785829: ret 8
      default: return pc;
    }
  }
}
export function f_785790(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 4) throw new Error(`f_785790: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_785790_0(R, pc); break;
      default: throw new Error(`f_785790: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_785790: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_785790.shared = true;
