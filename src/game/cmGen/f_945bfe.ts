// 0x945bfe – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94ab50=3, 94b307=0, 94b3e0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_945bfe(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x945bfe;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x945bfe:
        R.push((R.ebp >>> 0)); // 945bfe: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 945bff: mov ebp, esp
        R.push((R.ecx >>> 0)); // 945c01: push ecx
        R.push((R.ebx >>> 0)); // 945c02: push ebx
        R.push((R.esi >>> 0)); // 945c03: push esi
        R.push((R.edi >>> 0)); // 945c04: push edi
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 945c05: mov edi, dword ptr [ebp + 0xc]
        { const p = BigInt(((R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 945c08: imul edi, dword ptr [ebp + 0x10]
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 945c0c: mov ebx, dword ptr [ebp + 8]
        R.ecx = ((R.edi >>> 0)) | 0; // 945c0f: mov ecx, edi
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 945c11: test edi, edi
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.edi >>> 0)); // 945c13: mov dword ptr [ebp - 4], edi
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 945c16: mov dword ptr [ebp + 8], ecx
        if (!R.zf) { pc = 0x945c22; continue; } // 945c19: jne 0x945c22
        pc = 0x945c1b; continue;
      case 0x945c1b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 945c1b: xor eax, eax
        pc = 0x945ccb; continue; // 945c1d: jmp 0x945ccb
      case 0x945c22:
        R.esi = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 945c22: mov esi, dword ptr [ebp + 0x14]
        R.logic(R.m.u16(((R.esi + 0xc) | 0) >>> 0) & 0x10c, 16); // 945c25: test word ptr [esi + 0xc], 0x10c
        if (R.zf) { pc = 0x945c35; continue; } // 945c2b: je 0x945c35
        pc = 0x945c2d; continue;
      case 0x945c2d:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 945c2d: mov eax, dword ptr [esi + 0x18]
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 945c30: mov dword ptr [ebp + 0x14], eax
        pc = 0x945c41; continue; // 945c33: jmp 0x945c41
      case 0x945c35:
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, 0x1000); // 945c35: mov dword ptr [ebp + 0x14], 0x1000
        pc = 0x945c41; continue; // 945c3c: jmp 0x945c41
      case 0x945c3e:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 945c3e: mov ecx, dword ptr [ebp + 8]
        pc = 0x945c41; continue;
      case 0x945c41:
        R.logic(R.m.u16(((R.esi + 0xc) | 0) >>> 0) & 0x10c, 16); // 945c41: test word ptr [esi + 0xc], 0x10c
        if (R.zf) { pc = 0x945c73; continue; } // 945c47: je 0x945c73
        pc = 0x945c49; continue;
      case 0x945c49:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 945c49: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945c4c: test eax, eax
        if (R.zf) { pc = 0x945c73; continue; } // 945c4e: je 0x945c73
        pc = 0x945c50; continue;
      case 0x945c50:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 945c50: cmp ecx, eax
        R.edi = ((R.ecx >>> 0)) | 0; // 945c52: mov edi, ecx
        if (R.cf) { pc = 0x945c58; continue; } // 945c54: jb 0x945c58
        pc = 0x945c56; continue;
      case 0x945c56:
        R.edi = ((R.eax >>> 0)) | 0; // 945c56: mov edi, eax
        pc = 0x945c58; continue;
      case 0x945c58:
        R.push((R.edi >>> 0)); // 945c58: push edi
        R.push(R.m.u32(((R.esi) | 0) >>> 0)); // 945c59: push dword ptr [esi]
        R.push((R.ebx >>> 0)); // 945c5b: push ebx
        R.call(0x94ab50, { n: 3, thisEcx: false, calleeClean: false }); // 945c5c: call 0x94ab50
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.edi >>> 0), 32)); // 945c61: sub dword ptr [ebp + 8], edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.edi >>> 0), 32)); // 945c64: sub dword ptr [esi + 4], edi
        R.m.w32(((R.esi) | 0) >>> 0, R.add(R.m.u32(((R.esi) | 0) >>> 0), (R.edi >>> 0), 32)); // 945c67: add dword ptr [esi], edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 945c69: add esp, 0xc
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 945c6c: add ebx, edi
        R.edi = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 945c6e: mov edi, dword ptr [ebp - 4]
        pc = 0x945cbe; continue; // 945c71: jmp 0x945cbe
      case 0x945c73:
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 32); // 945c73: cmp ecx, dword ptr [ebp + 0x14]
        if (R.cf) { pc = 0x945ca6; continue; } // 945c76: jb 0x945ca6
        pc = 0x945c78; continue;
      case 0x945c78:
        R.sub(R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 0x0, 32); // 945c78: cmp dword ptr [ebp + 0x14], 0
        R.eax = ((R.ecx >>> 0)) | 0; // 945c7c: mov eax, ecx
        if (R.zf) { pc = 0x945c89; continue; } // 945c7e: je 0x945c89
        pc = 0x945c80; continue;
      case 0x945c80:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 945c80: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(R.m.u32(((R.ebp + 0x14) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 945c82: div dword ptr [ebp + 0x14]
        R.eax = ((R.ecx >>> 0)) | 0; // 945c85: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 945c87: sub eax, edx
        pc = 0x945c89; continue;
      case 0x945c89:
        R.push((R.eax >>> 0)); // 945c89: push eax
        R.push((R.ebx >>> 0)); // 945c8a: push ebx
        R.push(R.m.u32(((R.esi + 0x10) | 0) >>> 0)); // 945c8b: push dword ptr [esi + 0x10]
        R.call(0x94b3e0, { n: 3, thisEcx: false, calleeClean: false }); // 945c8e: call 0x94b3e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 945c93: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945c96: test eax, eax
        if (R.zf) { pc = 0x945cd0; continue; } // 945c98: je 0x945cd0
        pc = 0x945c9a; continue;
      case 0x945c9a:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 945c9a: cmp eax, -1
        if (R.zf) { pc = 0x945cd6; continue; } // 945c9d: je 0x945cd6
        pc = 0x945c9f; continue;
      case 0x945c9f:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.eax >>> 0), 32)); // 945c9f: sub dword ptr [ebp + 8], eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 945ca2: add ebx, eax
        pc = 0x945cbe; continue; // 945ca4: jmp 0x945cbe
      case 0x945ca6:
        R.push((R.esi >>> 0)); // 945ca6: push esi
        R.call(0x94b307, { n: 0, thisEcx: false, calleeClean: false }); // 945ca7: call 0x94b307
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 945cac: cmp eax, -1
        R.ecx = (R.pop()) | 0; // 945caf: pop ecx
        if (R.zf) { pc = 0x945cda; continue; } // 945cb0: je 0x945cda
        pc = 0x945cb2; continue;
      case 0x945cb2:
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 945cb2: mov byte ptr [ebx], al
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 945cb4: mov eax, dword ptr [esi + 0x18]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 945cb7: inc ebx
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), -1, 32)); // 945cb8: dec dword ptr [ebp + 8]
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 945cbb: mov dword ptr [ebp + 0x14], eax
        pc = 0x945cbe; continue;
      case 0x945cbe:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 0x0, 32); // 945cbe: cmp dword ptr [ebp + 8], 0
        if (!R.zf) { pc = 0x945c3e; continue; } // 945cc2: jne 0x945c3e
        pc = 0x945cc8; continue;
      case 0x945cc8:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 945cc8: mov eax, dword ptr [ebp + 0x10]
        pc = 0x945ccb; continue;
      case 0x945ccb:
        R.edi = (R.pop()) | 0; // 945ccb: pop edi
        R.esi = (R.pop()) | 0; // 945ccc: pop esi
        R.ebx = (R.pop()) | 0; // 945ccd: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 945cce: leave 
        return R.ret(0); // 945ccf: ret 
      case 0x945cd0:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0xc) | 0) >>> 0) | 0x10, 32)); // 945cd0: or dword ptr [esi + 0xc], 0x10
        pc = 0x945cda; continue; // 945cd4: jmp 0x945cda
      case 0x945cd6:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0xc) | 0) >>> 0) | 0x20, 32)); // 945cd6: or dword ptr [esi + 0xc], 0x20
        pc = 0x945cda; continue;
      case 0x945cda:
        R.eax = ((R.edi >>> 0)) | 0; // 945cda: mov eax, edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 945cdc: xor edx, edx
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 32)) | 0; // 945cde: sub eax, dword ptr [ebp + 8]
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 945ce1: div dword ptr [ebp + 0xc]
        pc = 0x945ccb; continue; // 945ce4: jmp 0x945ccb
      default: throw new Error(`f_945bfe: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
