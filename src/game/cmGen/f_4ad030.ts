// 0x4ad030 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ad030(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ad030;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4ad030:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4ad030: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 4ad036: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 4ad037: mov ebx, dword ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 4ad03e: push esi
        R.push((R.edi >>> 0)); // 4ad03f: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4ad040: xor edi, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 4ad042: mov esi, ecx
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 4ad044: cmp ebx, edi
        if (!R.zf) { pc = 0x4ad0b2; continue; } // 4ad046: jne 0x4ad0b2
        pc = 0x4ad048; continue;
      case 0x4ad048:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4ad048: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4ad04c: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 4ad053: push eax
        R.push((R.ecx >>> 0)); // 4ad054: push ecx
        R.push((R.edi >>> 0)); // 4ad055: push edi
        R.push((R.edi >>> 0)); // 4ad056: push edi
        R.push(0x99ca94); // 4ad057: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ad05c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad061: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4ad064: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 4ad068: lea eax, [esp + 0x10c]
        R.push(0x1902); // 4ad06f: push 0x1902
        R.push((R.edx >>> 0)); // 4ad074: push edx
        R.push((R.eax >>> 0)); // 4ad075: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ad076: call 0x90d130
        R.push((R.eax >>> 0)); // 4ad07b: push eax
        R.push(0x9870e8); // 4ad07c: push 0x9870e8
        R.push(0xae24d0); // 4ad081: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ad086: call 0x944c9f
        R.push((R.edi >>> 0)); // 4ad08b: push edi
        R.push(0xae24d0); // 4ad08c: push 0xae24d0
        R.push(0x9870e0); // 4ad091: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ad096: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ad09b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4ad09e: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ad0a4: xor eax, eax
        R.edi = (R.pop()) | 0; // 4ad0a6: pop edi
        R.esi = (R.pop()) | 0; // 4ad0a7: pop esi
        R.ebx = (R.pop()) | 0; // 4ad0a8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4ad0a9: add esp, 0x200
        return R.ret(2); // 4ad0af: ret 8
      case 0x4ad0b2:
        R.eax = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 4ad0b2: mov eax, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4ad0b5: mov ecx, dword ptr [esi + 0x21]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4ad0b8: cmp ecx, eax
        if (!R.zf) { pc = 0x4ad14d; continue; } // 4ad0ba: jne 0x4ad14d
        pc = 0x4ad0c0; continue;
      case 0x4ad0c0:
        R.edx = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 4ad0c0: mov edx, dword ptr [esi + 0x19]
        R.eax = (R.add((R.eax >>> 0), 0x16, 32)) | 0; // 4ad0c3: add eax, 0x16
        R.m.w32(((R.esi + 0x1d) | 0) >>> 0, (R.eax >>> 0)); // 4ad0c6: mov dword ptr [esi + 0x1d], eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4ad0c9: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ad0cc: lea ecx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 4ad0cf: push ecx
        R.push((R.edx >>> 0)); // 4ad0d0: push edx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 4ad0d1: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4ad0d6: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4ad0d9: cmp eax, edi
        R.m.w32(((R.esi + 0x19) | 0) >>> 0, (R.eax >>> 0)); // 4ad0db: mov dword ptr [esi + 0x19], eax
        if (!R.zf) { pc = 0x4ad14d; continue; } // 4ad0de: jne 0x4ad14d
        pc = 0x4ad0e0; continue;
      case 0x4ad0e0:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 4ad0e0: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4ad0e7: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 4ad0eb: push eax
        R.push((R.ecx >>> 0)); // 4ad0ec: push ecx
        R.push((R.edi >>> 0)); // 4ad0ed: push edi
        R.push((R.edi >>> 0)); // 4ad0ee: push edi
        R.push(0x99ca94); // 4ad0ef: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ad0f4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad0f9: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 4ad0fc: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4ad103: lea eax, [esp + 0xc]
        R.push(0x1910); // 4ad107: push 0x1910
        R.push((R.edx >>> 0)); // 4ad10c: push edx
        R.push((R.eax >>> 0)); // 4ad10d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ad10e: call 0x90d130
        R.push((R.eax >>> 0)); // 4ad113: push eax
        R.push(0x9870e8); // 4ad114: push 0x9870e8
        R.push(0xae24d0); // 4ad119: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ad11e: call 0x944c9f
        R.push((R.edi >>> 0)); // 4ad123: push edi
        R.push(0xae24d0); // 4ad124: push 0xae24d0
        R.push(0x9870e0); // 4ad129: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ad12e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ad133: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4ad136: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 4ad13c: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 4ad141: call 0x5a8f60
        R.push(0xffffffff); // 4ad146: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 4ad148: call 0x945934
        pc = 0x4ad14d; continue;
      case 0x4ad14d:
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4ad14d: mov eax, dword ptr [esi + 0x21]
        R.ecx = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 4ad150: mov ecx, dword ptr [esi + 0x19]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4ad153: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4ad156: lea edx, [eax + eax*8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ad159: xor eax, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4ad15b: add edx, ecx
        R.ecx = (0xb) | 0; // 4ad15d: mov ecx, 0xb
        R.edi = ((R.edx >>> 0)) | 0; // 4ad162: mov edi, edx
        R.str('rep stosd'); // 4ad164: rep stosd dword ptr es:[edi], eax
        R.str('stosb'); // 4ad166: stosb byte ptr es:[edi], al
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4ad167: mov ecx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4ad169: mov eax, dword ptr [esp + 0x214]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 4ad170: mov dword ptr [edx], ecx
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4ad172: mov dword ptr [edx + 4], eax
        R.m.w8(((R.edx + 0x1c) | 0) >>> 0, 0xff); // 4ad175: mov byte ptr [edx + 0x1c], 0xff
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4ad179: mov eax, dword ptr [esi + 0x21]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4ad17c: inc eax
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, 0xfe); // 4ad17d: mov byte ptr [esi + 0x25], 0xfe
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 4ad181: mov dword ptr [esi + 0x21], eax
        R.edi = (R.pop()) | 0; // 4ad184: pop edi
        R.esi = (R.pop()) | 0; // 4ad185: pop esi
        R.eax = ((R.edx >>> 0)) | 0; // 4ad186: mov eax, edx
        R.ebx = (R.pop()) | 0; // 4ad188: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4ad189: add esp, 0x200
        return R.ret(2); // 4ad18f: ret 8
      default: throw new Error(`f_4ad030: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
