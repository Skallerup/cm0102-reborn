// 0x54d210 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 66f4e0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54d210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54d210;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x54d210:
        R.eax = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 54d210: movsx eax, byte ptr [esp + 4]
        R.sub((R.eax >>> 0), 0xb, 32); // 54d215: cmp eax, 0xb
        if (!R.cBE) { pc = 0x54d34f; continue; } // 54d218: ja 0x54d34f
        pc = 0x54d21e; continue;
      case 0x54d21e:
        pc = [0x54d225, 0x54d23d, 0x54d255, 0x54d272, 0x54d28a, 0x54d2a2, 0x54d2ba, 0x54d2d2, 0x54d2ea, 0x54d302, 0x54d31a, 0x54d332][R.eax >>> 0]; continue; // 54d21e: jmp dword ptr [eax*4 + 0x54d380]
      case 0x54d225:
        R.push(0x9b8d2c); // 54d225: push 0x9b8d2c
        R.push(0xae24a0); // 54d22a: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d22f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d234: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d237: mov eax, 0xae24a0
        return R.ret(0); // 54d23c: ret 
      case 0x54d23d:
        R.push(0x9b8d28); // 54d23d: push 0x9b8d28
        R.push(0xae24a0); // 54d242: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d247: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d24c: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d24f: mov eax, 0xae24a0
        return R.ret(0); // 54d254: ret 
      case 0x54d255:
        R.push(0xad9c64); // 54d255: push 0xad9c64
        R.push(0x9b8d00); // 54d25a: push 0x9b8d00
        R.push(0xae24a0); // 54d25f: push 0xae24a0
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 54d264: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 54d269: add esp, 0xc
        R.eax = (0xae24a0) | 0; // 54d26c: mov eax, 0xae24a0
        return R.ret(0); // 54d271: ret 
      case 0x54d272:
        R.push(0x9b8cfc); // 54d272: push 0x9b8cfc
        R.push(0xae24a0); // 54d277: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d27c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d281: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d284: mov eax, 0xae24a0
        return R.ret(0); // 54d289: ret 
      case 0x54d28a:
        R.push(0x9b8cf8); // 54d28a: push 0x9b8cf8
        R.push(0xae24a0); // 54d28f: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d294: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d299: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d29c: mov eax, 0xae24a0
        return R.ret(0); // 54d2a1: ret 
      case 0x54d2a2:
        R.push(0x9b8cf4); // 54d2a2: push 0x9b8cf4
        R.push(0xae24a0); // 54d2a7: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d2ac: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d2b1: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d2b4: mov eax, 0xae24a0
        return R.ret(0); // 54d2b9: ret 
      case 0x54d2ba:
        R.push(0x9b8cf0); // 54d2ba: push 0x9b8cf0
        R.push(0xae24a0); // 54d2bf: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d2c4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d2c9: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d2cc: mov eax, 0xae24a0
        return R.ret(0); // 54d2d1: ret 
      case 0x54d2d2:
        R.push(0x9b8cec); // 54d2d2: push 0x9b8cec
        R.push(0xae24a0); // 54d2d7: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d2dc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d2e1: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d2e4: mov eax, 0xae24a0
        return R.ret(0); // 54d2e9: ret 
      case 0x54d2ea:
        R.push(0x9b8ce8); // 54d2ea: push 0x9b8ce8
        R.push(0xae24a0); // 54d2ef: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d2f4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d2f9: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d2fc: mov eax, 0xae24a0
        return R.ret(0); // 54d301: ret 
      case 0x54d302:
        R.push(0x9b8ce4); // 54d302: push 0x9b8ce4
        R.push(0xae24a0); // 54d307: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d30c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d311: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d314: mov eax, 0xae24a0
        return R.ret(0); // 54d319: ret 
      case 0x54d31a:
        R.push(0x9b8ce0); // 54d31a: push 0x9b8ce0
        R.push(0xae24a0); // 54d31f: push 0xae24a0
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d324: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d329: add esp, 8
        R.eax = (0xae24a0) | 0; // 54d32c: mov eax, 0xae24a0
        return R.ret(0); // 54d331: ret 
      case 0x54d332:
        R.push(0xad9c64); // 54d332: push 0xad9c64
        R.push(0x9b8cb8); // 54d337: push 0x9b8cb8
        R.push(0xae24a0); // 54d33c: push 0xae24a0
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 54d341: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 54d346: add esp, 0xc
        R.eax = (0xae24a0) | 0; // 54d349: mov eax, 0xae24a0
        return R.ret(0); // 54d34e: ret 
      case 0x54d34f:
        R.push((R.esi >>> 0)); // 54d34f: push esi
        R.push((R.edi >>> 0)); // 54d350: push edi
        R.edi = (0xad9c64) | 0; // 54d351: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54d356: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54d359: xor eax, eax
        R.str('repne scasb'); // 54d35b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54d35d: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54d35f: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 54d361: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54d363: mov esi, edi
        R.edi = (0xae24a0) | 0; // 54d365: mov edi, 0xae24a0
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54d36a: shr ecx, 2
        R.str('rep movsd'); // 54d36d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 54d36f: mov ecx, eax
        R.eax = (0xae24a0) | 0; // 54d371: mov eax, 0xae24a0
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54d376: and ecx, 3
        R.str('rep movsb'); // 54d379: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 54d37b: pop edi
        R.esi = (R.pop()) | 0; // 54d37c: pop esi
        return R.ret(0); // 54d37d: ret 
      default: throw new Error(`f_54d210: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
