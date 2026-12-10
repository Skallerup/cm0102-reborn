// 0x90c310 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4d0=0, 66f4e0=3, 90d130=0, 944c9f=3, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90c310(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90c310;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90c310:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 90c310: sub esp, 0x200
        R.push((R.esi >>> 0)); // 90c316: push esi
        R.esi = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 90c317: mov esi, dword ptr [esp + 0x208]
        R.sub((R.esi >>> 0), 0x1, 32); // 90c31e: cmp esi, 1
        R.push((R.edi >>> 0)); // 90c321: push edi
        if (!R.cf) { pc = 0x90c3be; continue; } // 90c322: jae 0x90c3be
        pc = 0x90c328; continue;
      case 0x90c328:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 90c328: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 90c32c: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 90c333: push eax
        R.push((R.ecx >>> 0)); // 90c334: push ecx
        R.push(0x0); // 90c335: push 0
        R.push(0x0); // 90c337: push 0
        R.push(0xad4134); // 90c339: push 0xad4134
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90c33e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90c343: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 90c346: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 90c34a: lea eax, [esp + 0x108]
        R.push(0x3c6); // 90c351: push 0x3c6
        R.push((R.edx >>> 0)); // 90c356: push edx
        R.push((R.eax >>> 0)); // 90c357: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90c358: call 0x90d130
        R.push((R.eax >>> 0)); // 90c35d: push eax
        R.push(0x9870e8); // 90c35e: push 0x9870e8
        R.push(0xae24d0); // 90c363: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90c368: call 0x944c9f
        R.push(0x0); // 90c36d: push 0
        R.push(0xae24d0); // 90c36f: push 0xae24d0
        R.push(0x9870e0); // 90c374: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90c379: call 0x5e8290
        R.edi = (0xad9c64) | 0; // 90c37e: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90c383: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90c386: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90c388: add esp, 0x24
        R.str('repne scasb'); // 90c38b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90c38d: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90c38f: sub edi, ecx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 90c391: mov dword ptr [0xb67a34], 0
        R.edx = ((R.ecx >>> 0)) | 0; // 90c39b: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90c39d: mov esi, edi
        R.edi = (0xde2734) | 0; // 90c39f: mov edi, 0xde2734
        R.eax = (0xde2734) | 0; // 90c3a4: mov eax, 0xde2734
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90c3a9: shr ecx, 2
        R.str('rep movsd'); // 90c3ac: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90c3ae: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90c3b0: and ecx, 3
        R.str('rep movsb'); // 90c3b3: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 90c3b5: pop edi
        R.esi = (R.pop()) | 0; // 90c3b6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90c3b7: add esp, 0x200
        return R.ret(0); // 90c3bd: ret 
      case 0x90c3be:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 90c3be: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x2, 32); // 90c3c3: cmp eax, 2
        if (!R.zf) { pc = 0x90c451; continue; } // 90c3c6: jne 0x90c451
        pc = 0x90c3cc; continue;
      case 0x90c3cc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c3cc: mov al, byte ptr [esp + 0x210]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 90c3d3: cmp al, 1
        if (!R.zf) { pc = 0x90c3e2; continue; } // 90c3d5: jne 0x90c3e2
        pc = 0x90c3d7; continue;
      case 0x90c3d7:
        R.sub((R.esi >>> 0), 0x1, 32); // 90c3d7: cmp esi, 1
        if (!R.zf) { pc = 0x90c485; continue; } // 90c3da: jne 0x90c485
        pc = 0x90c3e0; continue;
      case 0x90c3e0:
        pc = 0x90c431; continue; // 90c3e0: jmp 0x90c431
      case 0x90c3e2:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 90c3e2: cmp al, 2
        if (!R.zf) { pc = 0x90c42c; continue; } // 90c3e4: jne 0x90c42c
        pc = 0x90c3e6; continue;
      case 0x90c3e6:
        R.sub((R.esi >>> 0), 0x1, 32); // 90c3e6: cmp esi, 1
        if (!R.zf) { pc = 0x90c40b; continue; } // 90c3e9: jne 0x90c40b
        pc = 0x90c3eb; continue;
      case 0x90c3eb:
        R.push(0xad421c); // 90c3eb: push 0xad421c
        R.push(0xde2734); // 90c3f0: push 0xde2734
        R.call(0x944c9f, { n: 2, thisEcx: false, calleeClean: false }); // 90c3f5: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90c3fa: add esp, 8
        R.eax = (0xde2734) | 0; // 90c3fd: mov eax, 0xde2734
        R.edi = (R.pop()) | 0; // 90c402: pop edi
        R.esi = (R.pop()) | 0; // 90c403: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90c404: add esp, 0x200
        return R.ret(0); // 90c40a: ret 
      case 0x90c40b:
        R.push((R.esi >>> 0)); // 90c40b: push esi
        R.push(0xad4214); // 90c40c: push 0xad4214
        R.push(0xde2734); // 90c411: push 0xde2734
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 90c416: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 90c41b: add esp, 0xc
        R.eax = (0xde2734) | 0; // 90c41e: mov eax, 0xde2734
        R.edi = (R.pop()) | 0; // 90c423: pop edi
        R.esi = (R.pop()) | 0; // 90c424: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90c425: add esp, 0x200
        return R.ret(0); // 90c42b: ret 
      case 0x90c42c:
        R.sub((R.esi >>> 0), 0x1, 32); // 90c42c: cmp esi, 1
        if (!R.zf) { pc = 0x90c40b; continue; } // 90c42f: jne 0x90c40b
        pc = 0x90c431; continue;
      case 0x90c431:
        R.push(0xad4210); // 90c431: push 0xad4210
        R.push(0xde2734); // 90c436: push 0xde2734
        R.call(0x944c9f, { n: 2, thisEcx: false, calleeClean: false }); // 90c43b: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90c440: add esp, 8
        R.eax = (0xde2734) | 0; // 90c443: mov eax, 0xde2734
        R.edi = (R.pop()) | 0; // 90c448: pop edi
        R.esi = (R.pop()) | 0; // 90c449: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90c44a: add esp, 0x200
        return R.ret(0); // 90c450: ret 
      case 0x90c451:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 90c451: call 0x66f4d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c456: mov cl, byte ptr [esp + 0x210]
        R.sub((R.eax >>> 0), 0x4, 32); // 90c45d: cmp eax, 4
        if (R.zf) { pc = 0x90c471; continue; } // 90c460: je 0x90c471
        pc = 0x90c462; continue;
      case 0x90c462:
        R.sub((R.eax >>> 0), 0x9, 32); // 90c462: cmp eax, 9
        if (R.zf) { pc = 0x90c471; continue; } // 90c465: je 0x90c471
        pc = 0x90c467; continue;
      case 0x90c467:
        R.sub((R.eax >>> 0), 0x7, 32); // 90c467: cmp eax, 7
        if (R.zf) { pc = 0x90c471; continue; } // 90c46a: je 0x90c471
        pc = 0x90c46c; continue;
      case 0x90c46c:
        R.sub((R.eax >>> 0), 0xb, 32); // 90c46c: cmp eax, 0xb
        if (!R.zf) { pc = 0x90c476; continue; } // 90c46f: jne 0x90c476
        pc = 0x90c471; continue;
      case 0x90c471:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 90c471: cmp cl, 1
        if (R.zf) { pc = 0x90c485; continue; } // 90c474: je 0x90c485
        pc = 0x90c476; continue;
      case 0x90c476:
        R.sub((R.eax >>> 0), 0xa, 32); // 90c476: cmp eax, 0xa
        if (R.zf) { pc = 0x90c480; continue; } // 90c479: je 0x90c480
        pc = 0x90c47b; continue;
      case 0x90c47b:
        R.sub((R.eax >>> 0), 0xb, 32); // 90c47b: cmp eax, 0xb
        if (!R.zf) { pc = 0x90c4a6; continue; } // 90c47e: jne 0x90c4a6
        pc = 0x90c480; continue;
      case 0x90c480:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 90c480: cmp cl, 3
        if (!R.zf) { pc = 0x90c4a6; continue; } // 90c483: jne 0x90c4a6
        pc = 0x90c485; continue;
      case 0x90c485:
        R.push((R.esi >>> 0)); // 90c485: push esi
        R.push(0x98806c); // 90c486: push 0x98806c
        R.push(0xde2734); // 90c48b: push 0xde2734
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 90c490: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 90c495: add esp, 0xc
        R.eax = (0xde2734) | 0; // 90c498: mov eax, 0xde2734
        R.edi = (R.pop()) | 0; // 90c49d: pop edi
        R.esi = (R.pop()) | 0; // 90c49e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90c49f: add esp, 0x200
        return R.ret(0); // 90c4a5: ret 
      case 0x90c4a6:
        R.eax = ((R.esi >>> 0)) | 0; // 90c4a6: mov eax, esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 90c4a8: xor edx, edx
        R.ecx = (0x64) | 0; // 90c4aa: mov ecx, 0x64
        R.edi = (0xa) | 0; // 90c4af: mov edi, 0xa
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 90c4b4: div ecx
        R.eax = ((R.esi >>> 0)) | 0; // 90c4b6: mov eax, esi
        R.ecx = ((R.edx >>> 0)) | 0; // 90c4b8: mov ecx, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 90c4ba: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 90c4bc: div edi
        R.sub((R.ecx >>> 0), 0x9, 32); // 90c4be: cmp ecx, 9
        if (R.cBE) { pc = 0x90c4c8; continue; } // 90c4c1: jbe 0x90c4c8
        pc = 0x90c4c3; continue;
      case 0x90c4c3:
        R.sub((R.ecx >>> 0), 0x15, 32); // 90c4c3: cmp ecx, 0x15
        if (R.cf) { pc = 0x90c4ef; continue; } // 90c4c6: jb 0x90c4ef
        pc = 0x90c4c8; continue;
      case 0x90c4c8:
        R.sub((R.edx >>> 0), 0x1, 32); // 90c4c8: cmp edx, 1
        if (!R.zf) { pc = 0x90c4d5; continue; } // 90c4cb: jne 0x90c4d5
        pc = 0x90c4cd; continue;
      case 0x90c4cd:
        R.push((R.esi >>> 0)); // 90c4cd: push esi
        R.push(0xad4200); // 90c4ce: push 0xad4200
        pc = 0x90c4f5; continue; // 90c4d3: jmp 0x90c4f5
      case 0x90c4d5:
        R.sub((R.edx >>> 0), 0x2, 32); // 90c4d5: cmp edx, 2
        if (!R.zf) { pc = 0x90c4e2; continue; } // 90c4d8: jne 0x90c4e2
        pc = 0x90c4da; continue;
      case 0x90c4da:
        R.push((R.esi >>> 0)); // 90c4da: push esi
        R.push(0xad41f0); // 90c4db: push 0xad41f0
        pc = 0x90c4f5; continue; // 90c4e0: jmp 0x90c4f5
      case 0x90c4e2:
        R.sub((R.edx >>> 0), 0x3, 32); // 90c4e2: cmp edx, 3
        if (!R.zf) { pc = 0x90c4ef; continue; } // 90c4e5: jne 0x90c4ef
        pc = 0x90c4e7; continue;
      case 0x90c4e7:
        R.push((R.esi >>> 0)); // 90c4e7: push esi
        R.push(0xad41e0); // 90c4e8: push 0xad41e0
        pc = 0x90c4f5; continue; // 90c4ed: jmp 0x90c4f5
      case 0x90c4ef:
        R.push((R.esi >>> 0)); // 90c4ef: push esi
        R.push(0xad41d0); // 90c4f0: push 0xad41d0
        pc = 0x90c4f5; continue;
      case 0x90c4f5:
        R.push(0xde2734); // 90c4f5: push 0xde2734
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 90c4fa: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 90c4ff: add esp, 0xc
        R.eax = (0xde2734) | 0; // 90c502: mov eax, 0xde2734
        R.edi = (R.pop()) | 0; // 90c507: pop edi
        R.esi = (R.pop()) | 0; // 90c508: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90c509: add esp, 0x200
        return R.ret(0); // 90c50f: ret 
      default: throw new Error(`f_90c310: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
