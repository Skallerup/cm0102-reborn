// 0x90bc50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945a60=2, 947480=1, 951c50=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90bc50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90bc50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90bc50:
        R.push((R.esi >>> 0)); // 90bc50: push esi
        R.push((R.edi >>> 0)); // 90bc51: push edi
        R.push(0xad4190); // 90bc52: push 0xad4190
        R.push(0xae2c98); // 90bc57: push 0xae2c98
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 90bc5c: xor esi, esi
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 90bc5e: call 0x945a60
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90bc63: mov edi, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bc67: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bc6a: test eax, eax
        if (!R.zf) { pc = 0x90bc81; continue; } // 90bc6c: jne 0x90bc81
        pc = 0x90bc6e; continue;
      case 0x90bc6e:
        R.push((R.edi >>> 0)); // 90bc6e: push edi
        R.call(0x947480, { n: 1, thisEcx: false, calleeClean: false }); // 90bc6f: call 0x947480
        R.esi = ((R.eax >>> 0)) | 0; // 90bc74: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90bc76: add esp, 4
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 90bc79: test esi, esi
        if (!R.zf) { pc = 0x90bdcc; continue; } // 90bc7b: jne 0x90bdcc
        pc = 0x90bc81; continue;
      case 0x90bc81:
        R.push(0x9c3718); // 90bc81: push 0x9c3718
        R.push((R.edi >>> 0)); // 90bc86: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bc87: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bc8c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bc8f: test eax, eax
        if (!R.zf) { pc = 0x90bc9d; continue; } // 90bc91: jne 0x90bc9d
        pc = 0x90bc93; continue;
      case 0x90bc93:
        R.esi = (0x9c3824) | 0; // 90bc93: mov esi, 0x9c3824
        R.edi = (R.pop()) | 0; // 90bc98: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bc99: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bc9b: pop esi
        return R.ret(0); // 90bc9c: ret 
      case 0x90bc9d:
        R.push(0x9b5348); // 90bc9d: push 0x9b5348
        R.push((R.edi >>> 0)); // 90bca2: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bca3: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bca8: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bcab: test eax, eax
        if (!R.zf) { pc = 0x90bcb9; continue; } // 90bcad: jne 0x90bcb9
        pc = 0x90bcaf; continue;
      case 0x90bcaf:
        R.esi = (0x9c3824) | 0; // 90bcaf: mov esi, 0x9c3824
        R.edi = (R.pop()) | 0; // 90bcb4: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bcb5: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bcb7: pop esi
        return R.ret(0); // 90bcb8: ret 
      case 0x90bcb9:
        R.push(0x987da0); // 90bcb9: push 0x987da0
        R.push((R.edi >>> 0)); // 90bcbe: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bcbf: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bcc4: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bcc7: test eax, eax
        if (!R.zf) { pc = 0x90bcd5; continue; } // 90bcc9: jne 0x90bcd5
        pc = 0x90bccb; continue;
      case 0x90bccb:
        R.esi = (0xad9c64) | 0; // 90bccb: mov esi, 0xad9c64
        R.edi = (R.pop()) | 0; // 90bcd0: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bcd1: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bcd3: pop esi
        return R.ret(0); // 90bcd4: ret 
      case 0x90bcd5:
        R.push(0x9b8df0); // 90bcd5: push 0x9b8df0
        R.push((R.edi >>> 0)); // 90bcda: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bcdb: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bce0: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bce3: test eax, eax
        if (!R.zf) { pc = 0x90bcf1; continue; } // 90bce5: jne 0x90bcf1
        pc = 0x90bce7; continue;
      case 0x90bce7:
        R.esi = (0xad9c64) | 0; // 90bce7: mov esi, 0xad9c64
        R.edi = (R.pop()) | 0; // 90bcec: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bced: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bcef: pop esi
        return R.ret(0); // 90bcf0: ret 
      case 0x90bcf1:
        R.push(0x9cd36c); // 90bcf1: push 0x9cd36c
        R.push((R.edi >>> 0)); // 90bcf6: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bcf7: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bcfc: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bcff: test eax, eax
        if (!R.zf) { pc = 0x90bd0d; continue; } // 90bd01: jne 0x90bd0d
        pc = 0x90bd03; continue;
      case 0x90bd03:
        R.esi = (0xad9c64) | 0; // 90bd03: mov esi, 0xad9c64
        R.edi = (R.pop()) | 0; // 90bd08: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bd09: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bd0b: pop esi
        return R.ret(0); // 90bd0c: ret 
      case 0x90bd0d:
        R.push(0x9ccae4); // 90bd0d: push 0x9ccae4
        R.push((R.edi >>> 0)); // 90bd12: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bd13: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bd18: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bd1b: test eax, eax
        if (!R.zf) { pc = 0x90bd29; continue; } // 90bd1d: jne 0x90bd29
        pc = 0x90bd1f; continue;
      case 0x90bd1f:
        R.esi = (0x9c3824) | 0; // 90bd1f: mov esi, 0x9c3824
        R.edi = (R.pop()) | 0; // 90bd24: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bd25: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bd27: pop esi
        return R.ret(0); // 90bd28: ret 
      case 0x90bd29:
        R.push(0xad4180); // 90bd29: push 0xad4180
        R.push((R.edi >>> 0)); // 90bd2e: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bd2f: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bd34: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bd37: test eax, eax
        if (!R.zf) { pc = 0x90bd45; continue; } // 90bd39: jne 0x90bd45
        pc = 0x90bd3b; continue;
      case 0x90bd3b:
        R.esi = (0x9898f4) | 0; // 90bd3b: mov esi, 0x9898f4
        R.edi = (R.pop()) | 0; // 90bd40: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bd41: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bd43: pop esi
        return R.ret(0); // 90bd44: ret 
      case 0x90bd45:
        R.push(0x9cedb8); // 90bd45: push 0x9cedb8
        R.push((R.edi >>> 0)); // 90bd4a: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bd4b: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bd50: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bd53: test eax, eax
        if (!R.zf) { pc = 0x90bd61; continue; } // 90bd55: jne 0x90bd61
        pc = 0x90bd57; continue;
      case 0x90bd57:
        R.esi = (0xad4178) | 0; // 90bd57: mov esi, 0xad4178
        R.edi = (R.pop()) | 0; // 90bd5c: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bd5d: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bd5f: pop esi
        return R.ret(0); // 90bd60: ret 
      case 0x90bd61:
        R.push(0x9899e0); // 90bd61: push 0x9899e0
        R.push((R.edi >>> 0)); // 90bd66: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bd67: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bd6c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bd6f: test eax, eax
        if (!R.zf) { pc = 0x90bd7d; continue; } // 90bd71: jne 0x90bd7d
        pc = 0x90bd73; continue;
      case 0x90bd73:
        R.esi = (0x9c3840) | 0; // 90bd73: mov esi, 0x9c3840
        R.edi = (R.pop()) | 0; // 90bd78: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bd79: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bd7b: pop esi
        return R.ret(0); // 90bd7c: ret 
      case 0x90bd7d:
        R.push(0x9c382c); // 90bd7d: push 0x9c382c
        R.push((R.edi >>> 0)); // 90bd82: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bd83: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bd88: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bd8b: test eax, eax
        if (!R.zf) { pc = 0x90bd99; continue; } // 90bd8d: jne 0x90bd99
        pc = 0x90bd8f; continue;
      case 0x90bd8f:
        R.esi = (0x9c3838) | 0; // 90bd8f: mov esi, 0x9c3838
        R.edi = (R.pop()) | 0; // 90bd94: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bd95: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bd97: pop esi
        return R.ret(0); // 90bd98: ret 
      case 0x90bd99:
        R.push(0xad416c); // 90bd99: push 0xad416c
        R.push((R.edi >>> 0)); // 90bd9e: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bd9f: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bda4: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bda7: test eax, eax
        if (!R.zf) { pc = 0x90bdb5; continue; } // 90bda9: jne 0x90bdb5
        pc = 0x90bdab; continue;
      case 0x90bdab:
        R.esi = (0xad4164) | 0; // 90bdab: mov esi, 0xad4164
        R.edi = (R.pop()) | 0; // 90bdb0: pop edi
        R.eax = ((R.esi >>> 0)) | 0; // 90bdb1: mov eax, esi
        R.esi = (R.pop()) | 0; // 90bdb3: pop esi
        return R.ret(0); // 90bdb4: ret 
      case 0x90bdb5:
        R.push(0xa80204); // 90bdb5: push 0xa80204
        R.push((R.edi >>> 0)); // 90bdba: push edi
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 90bdbb: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90bdc0: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90bdc3: test eax, eax
        if (!R.zf) { pc = 0x90bdcc; continue; } // 90bdc5: jne 0x90bdcc
        pc = 0x90bdc7; continue;
      case 0x90bdc7:
        R.esi = (0xad415c) | 0; // 90bdc7: mov esi, 0xad415c
        pc = 0x90bdcc; continue;
      case 0x90bdcc:
        R.eax = ((R.esi >>> 0)) | 0; // 90bdcc: mov eax, esi
        R.edi = (R.pop()) | 0; // 90bdce: pop edi
        R.esi = (R.pop()) | 0; // 90bdcf: pop esi
        return R.ret(0); // 90bdd0: ret 
      default: throw new Error(`f_90bc50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
