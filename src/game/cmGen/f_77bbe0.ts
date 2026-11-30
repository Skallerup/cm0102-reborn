// 0x77bbe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x77bbe0]);
const CH = new Uint8Array([0]);
function f_77bbe0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 77bbe0
        R.push(0xffffffff); // 77bbe0: push -1
        R.push(0x95e0fe); // 77bbe2: push 0x95e0fe
        R.eax = (0) | 0; // 77bbe7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 77bbed: push eax
        /* fs */ // 77bbee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 77bbf5: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 77bbf8: push ebx
        R.push((R.esi >>> 0)); // 77bbf9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 77bbfa: mov esi, ecx
        R.push((R.edi >>> 0)); // 77bbfc: push edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 77bbfd: mov dword ptr [esp + 0xc], esi
        R.ebx = (((R.esi + 0xcd) | 0)) | 0; // 77bc01: lea ebx, [esi + 0xcd]
        R.ecx = ((R.ebx >>> 0)) | 0; // 77bc07: mov ecx, ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 77bc09: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 77bc0e: mov eax, dword ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77bc12: mov cl, byte ptr [esp + 0x2c]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 77bc16: mov dword ptr [esi], eax
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 77bc18: mov byte ptr [esi + 4], cl
        R.ecx = (0x32) | 0; // 77bc1b: mov ecx, 0x32
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 77bc20: xor eax, eax
        R.edi = (((R.esi + 0x5) | 0)) | 0; // 77bc22: lea edi, [esi + 5]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 77bc25: lea edx, [esp + 0x10]
        R.str('rep stosd'); // 77bc29: rep stosd dword ptr es:[edi], eax
        R.push(0xae2c90); // 77bc2b: push 0xae2c90
        R.push((R.edx >>> 0)); // 77bc30: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 77bc31: mov ecx, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 77bc33: mov dword ptr [esp + 0x28], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 77bc3b: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77bc40: mov al, byte ptr [0xae2c88]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 77bc45: mov ecx, dword ptr [esp + 0x18]
        R.m.w8(((R.esi + 0xd5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 77bc49: mov byte ptr [esi + 0xd5], al
        R.m.w32(((R.esi + 0xd6) | 0) >>> 0, 0x0); // 77bc4f: mov dword ptr [esi + 0xd6], 0
        R.m.w32(((R.esi + 0xda) | 0) >>> 0, 0x0); // 77bc59: mov dword ptr [esi + 0xda], 0
        R.eax = ((R.esi >>> 0)) | 0; // 77bc63: mov eax, esi
        R.edi = (R.pop()) | 0; // 77bc65: pop edi
        R.esi = (R.pop()) | 0; // 77bc66: pop esi
        R.ebx = (R.pop()) | 0; // 77bc67: pop ebx
        /* fs */ // 77bc68: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 77bc6f: add esp, 0x18
        R.rv = R.ret(2); return -1; // 77bc72: ret 8
      default: return pc;
    }
  }
}
export function f_77bbe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 1) throw new Error(`f_77bbe0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_77bbe0_0(R, pc); break;
      default: throw new Error(`f_77bbe0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_77bbe0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_77bbe0.shared = true;
