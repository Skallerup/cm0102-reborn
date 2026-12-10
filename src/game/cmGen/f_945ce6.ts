// 0x945ce6 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 947b52=0, 94ab50=3, 94af9e=0, 94b5d6=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_945ce6(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x945ce6;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x945ce6:
        R.push((R.ebp >>> 0)); // 945ce6: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 945ce7: mov ebp, esp
        R.push((R.ecx >>> 0)); // 945ce9: push ecx
        R.push((R.ebx >>> 0)); // 945cea: push ebx
        R.push((R.esi >>> 0)); // 945ceb: push esi
        R.push((R.edi >>> 0)); // 945cec: push edi
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 945ced: mov edi, dword ptr [ebp + 0xc]
        { const p = BigInt(((R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 945cf0: imul edi, dword ptr [ebp + 0x10]
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 945cf4: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.edi >>> 0)); // 945cf7: mov dword ptr [ebp - 4], edi
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 945cfa: test edi, edi
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 945cfc: mov dword ptr [ebp + 8], eax
        R.ebx = ((R.edi >>> 0)) | 0; // 945cff: mov ebx, edi
        if (!R.zf) { pc = 0x945d0a; continue; } // 945d01: jne 0x945d0a
        pc = 0x945d03; continue;
      case 0x945d03:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 945d03: xor eax, eax
        pc = 0x945dd7; continue; // 945d05: jmp 0x945dd7
      case 0x945d0a:
        R.esi = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 945d0a: mov esi, dword ptr [ebp + 0x14]
        R.logic(R.m.u16(((R.esi + 0xc) | 0) >>> 0) & 0x10c, 16); // 945d0d: test word ptr [esi + 0xc], 0x10c
        if (R.zf) { pc = 0x945d1d; continue; } // 945d13: je 0x945d1d
        pc = 0x945d15; continue;
      case 0x945d15:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 945d15: mov eax, dword ptr [esi + 0x18]
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 945d18: mov dword ptr [ebp + 0x14], eax
        pc = 0x945d24; continue; // 945d1b: jmp 0x945d24
      case 0x945d1d:
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, 0x1000); // 945d1d: mov dword ptr [ebp + 0x14], 0x1000
        pc = 0x945d24; continue;
      case 0x945d24:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 945d24: mov ecx, dword ptr [esi + 0xc]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x108, 32)) | 0; // 945d27: and ecx, 0x108
        if (R.zf) { pc = 0x945d58; continue; } // 945d2d: je 0x945d58
        pc = 0x945d2f; continue;
      case 0x945d2f:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 945d2f: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945d32: test eax, eax
        if (R.zf) { pc = 0x945d58; continue; } // 945d34: je 0x945d58
        pc = 0x945d36; continue;
      case 0x945d36:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 945d36: cmp ebx, eax
        R.edi = ((R.ebx >>> 0)) | 0; // 945d38: mov edi, ebx
        if (R.cf) { pc = 0x945d3e; continue; } // 945d3a: jb 0x945d3e
        pc = 0x945d3c; continue;
      case 0x945d3c:
        R.edi = ((R.eax >>> 0)) | 0; // 945d3c: mov edi, eax
        pc = 0x945d3e; continue;
      case 0x945d3e:
        R.push((R.edi >>> 0)); // 945d3e: push edi
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 945d3f: push dword ptr [ebp + 8]
        R.push(R.m.u32(((R.esi) | 0) >>> 0)); // 945d42: push dword ptr [esi]
        R.call(0x94ab50, { n: 3, thisEcx: false, calleeClean: false }); // 945d44: call 0x94ab50
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.edi >>> 0), 32)); // 945d49: sub dword ptr [esi + 4], edi
        R.m.w32(((R.esi) | 0) >>> 0, R.add(R.m.u32(((R.esi) | 0) >>> 0), (R.edi >>> 0), 32)); // 945d4c: add dword ptr [esi], edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 945d4e: add esp, 0xc
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 945d51: sub ebx, edi
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.edi >>> 0), 32)); // 945d53: add dword ptr [ebp + 8], edi
        pc = 0x945d9e; continue; // 945d56: jmp 0x945d9e
      case 0x945d58:
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 32); // 945d58: cmp ebx, dword ptr [ebp + 0x14]
        if (R.cf) { pc = 0x945da3; continue; } // 945d5b: jb 0x945da3
        pc = 0x945d5d; continue;
      case 0x945d5d:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 945d5d: test ecx, ecx
        if (R.zf) { pc = 0x945d6c; continue; } // 945d5f: je 0x945d6c
        pc = 0x945d61; continue;
      case 0x945d61:
        R.push((R.esi >>> 0)); // 945d61: push esi
        R.call(0x94af9e, { n: 0, thisEcx: false, calleeClean: false }); // 945d62: call 0x94af9e
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945d67: test eax, eax
        R.ecx = (R.pop()) | 0; // 945d69: pop ecx
        if (!R.zf) { pc = 0x945de5; continue; } // 945d6a: jne 0x945de5
        pc = 0x945d6c; continue;
      case 0x945d6c:
        R.sub(R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 0x0, 32); // 945d6c: cmp dword ptr [ebp + 0x14], 0
        if (R.zf) { pc = 0x945d7f; continue; } // 945d70: je 0x945d7f
        pc = 0x945d72; continue;
      case 0x945d72:
        R.eax = ((R.ebx >>> 0)) | 0; // 945d72: mov eax, ebx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 945d74: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(R.m.u32(((R.ebp + 0x14) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 945d76: div dword ptr [ebp + 0x14]
        R.edi = ((R.ebx >>> 0)) | 0; // 945d79: mov edi, ebx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 945d7b: sub edi, edx
        pc = 0x945d81; continue; // 945d7d: jmp 0x945d81
      case 0x945d7f:
        R.edi = ((R.ebx >>> 0)) | 0; // 945d7f: mov edi, ebx
        pc = 0x945d81; continue;
      case 0x945d81:
        R.push((R.edi >>> 0)); // 945d81: push edi
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 945d82: push dword ptr [ebp + 8]
        R.push(R.m.u32(((R.esi + 0x10) | 0) >>> 0)); // 945d85: push dword ptr [esi + 0x10]
        R.call(0x94b5d6, { n: 3, thisEcx: false, calleeClean: false }); // 945d88: call 0x94b5d6
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 945d8d: add esp, 0xc
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 945d90: cmp eax, -1
        if (R.zf) { pc = 0x945ddc; continue; } // 945d93: je 0x945ddc
        pc = 0x945d95; continue;
      case 0x945d95:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.eax >>> 0), 32)); // 945d95: add dword ptr [ebp + 8], eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 945d98: sub ebx, eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 945d9a: cmp eax, edi
        if (R.cf) { pc = 0x945ddc; continue; } // 945d9c: jb 0x945ddc
        pc = 0x945d9e; continue;
      case 0x945d9e:
        R.edi = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 945d9e: mov edi, dword ptr [ebp - 4]
        pc = 0x945dcc; continue; // 945da1: jmp 0x945dcc
      case 0x945da3:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 945da3: mov eax, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 945da6: push esi
        R.eax = (((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) | 0; // 945da7: movsx eax, byte ptr [eax]
        R.push((R.eax >>> 0)); // 945daa: push eax
        R.call(0x947b52, { n: 0, thisEcx: false, calleeClean: false }); // 945dab: call 0x947b52
        R.ecx = (R.pop()) | 0; // 945db0: pop ecx
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 945db1: cmp eax, -1
        R.ecx = (R.pop()) | 0; // 945db4: pop ecx
        if (R.zf) { pc = 0x945de5; continue; } // 945db5: je 0x945de5
        pc = 0x945db7; continue;
      case 0x945db7:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 1, 32)); // 945db7: inc dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 945dba: mov eax, dword ptr [esi + 0x18]
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 945dbd: dec ebx
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 945dbe: mov dword ptr [ebp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945dc1: test eax, eax
        if (!R.cLE) { pc = 0x945dcc; continue; } // 945dc3: jg 0x945dcc
        pc = 0x945dc5; continue;
      case 0x945dc5:
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, 0x1); // 945dc5: mov dword ptr [ebp + 0x14], 1
        pc = 0x945dcc; continue;
      case 0x945dcc:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 945dcc: test ebx, ebx
        if (!R.zf) { pc = 0x945d24; continue; } // 945dce: jne 0x945d24
        pc = 0x945dd4; continue;
      case 0x945dd4:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 945dd4: mov eax, dword ptr [ebp + 0x10]
        pc = 0x945dd7; continue;
      case 0x945dd7:
        R.edi = (R.pop()) | 0; // 945dd7: pop edi
        R.esi = (R.pop()) | 0; // 945dd8: pop esi
        R.ebx = (R.pop()) | 0; // 945dd9: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 945dda: leave 
        return R.ret(0); // 945ddb: ret 
      case 0x945ddc:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0xc) | 0) >>> 0) | 0x20, 32)); // 945ddc: or dword ptr [esi + 0xc], 0x20
        R.eax = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 945de0: mov eax, dword ptr [ebp - 4]
        pc = 0x945de7; continue; // 945de3: jmp 0x945de7
      case 0x945de5:
        R.eax = ((R.edi >>> 0)) | 0; // 945de5: mov eax, edi
        pc = 0x945de7; continue;
      case 0x945de7:
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 945de7: sub eax, ebx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 945de9: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 945deb: div dword ptr [ebp + 0xc]
        pc = 0x945dd7; continue; // 945dee: jmp 0x945dd7
      default: throw new Error(`f_945ce6: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
