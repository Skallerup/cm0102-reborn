// 0x5d7190 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 547840=2, 587c60=3, 867700=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d7190(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d7190;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5d7190:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5d7190: sub esp, 8
        R.push((R.ebx >>> 0)); // 5d7193: push ebx
        R.push((R.ebp >>> 0)); // 5d7194: push ebp
        R.push((R.esi >>> 0)); // 5d7195: push esi
        R.push((R.edi >>> 0)); // 5d7196: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d7197: mov edi, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x32); // 5d719b: mov dword ptr [esp + 0x14], 0x32
        R.eax = (((R.edi + 0xd7) | 0)) | 0; // 5d71a3: lea eax, [edi + 0xd7]
        R.esi = ((R.eax >>> 0)) | 0; // 5d71a9: mov esi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5d71ab: mov dword ptr [esp + 0x10], esi
        pc = 0x5d71b5; continue; // 5d71af: jmp 0x5d71b5
      case 0x5d71b1:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d71b1: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5d71b5; continue;
      case 0x5d71b5:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5d71b5: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d71b7: test eax, eax
        if (R.zf) { pc = 0x5d7291; continue; } // 5d71b9: je 0x5d7291
        pc = 0x5d71bf; continue;
      case 0x5d71bf:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d71bf: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 5d71c5: push edi
        R.push((R.eax >>> 0)); // 5d71c6: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5d71c7: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 5d71cc: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5d71ce: test ebp, ebp
        if (R.zf) { pc = 0x5d7291; continue; } // 5d71d0: je 0x5d7291
        pc = 0x5d71d6; continue;
      case 0x5d71d6:
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5d71d6: mov ebx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 5d71d8: mov eax, dword ptr [ebx + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d71db: test eax, eax
        if (R.zf) { pc = 0x5d7291; continue; } // 5d71dd: je 0x5d7291
        pc = 0x5d71e3; continue;
      case 0x5d71e3:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5d71e3: xor esi, esi
        R.edi = (R.add((R.edi >>> 0), 0xd7, 32)) | 0; // 5d71e5: add edi, 0xd7
        pc = 0x5d71eb; continue;
      case 0x5d71eb:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5d71eb: mov eax, dword ptr [edi]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d71ed: cmp ebx, eax
        if (R.zf) { pc = 0x5d7203; continue; } // 5d71ef: je 0x5d7203
        pc = 0x5d71f1; continue;
      case 0x5d71f1:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d71f1: test eax, eax
        if (R.zf) { pc = 0x5d7203; continue; } // 5d71f3: je 0x5d7203
        pc = 0x5d71f5; continue;
      case 0x5d71f5:
        R.push((R.ebx >>> 0)); // 5d71f5: push ebx
        R.push((R.eax >>> 0)); // 5d71f6: push eax
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 5d71f7: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d71fc: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d71ff: test eax, eax
        if (!R.zf) { pc = 0x5d7211; continue; } // 5d7201: jne 0x5d7211
        pc = 0x5d7203; continue;
      case 0x5d7203:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5d7203: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 5d7204: add edi, 4
        R.sub((R.esi >>> 0), 0x32, 32); // 5d7207: cmp esi, 0x32
        if (R.cL) { pc = 0x5d71eb; continue; } // 5d720a: jl 0x5d71eb
        pc = 0x5d720c; continue;
      case 0x5d720c:
        pc = 0x5d7291; continue; // 5d720c: jmp 0x5d7291
      case 0x5d7211:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d7211: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.eax + R.esi * 4 + 0xd7) | 0) >>> 0)) | 0; // 5d7215: mov ecx, dword ptr [eax + esi*4 + 0xd7]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d721c: test ecx, ecx
        if (R.zf) { pc = 0x5d7291; continue; } // 5d721e: je 0x5d7291
        pc = 0x5d7220; continue;
      case 0x5d7220:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5d7220: mov edx, dword ptr [esp + 0x10]
        R.edi = (0xe) | 0; // 5d7224: mov edi, 0xe
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d7229: movsx eax, word ptr [0xae2c90]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5d7230: mov esi, dword ptr [edx]
        R.edx = R.eax < 0 ? -1 : 0; // 5d7232: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d7233: idiv edi
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.esi) | 0) >>> 0), 32)) | 0; // 5d7235: add edx, dword ptr [esi]
        if (!R.zf) { pc = 0x5d7291; continue; } // 5d7237: jne 0x5d7291
        pc = 0x5d7239; continue;
      case 0x5d7239:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d7239: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xcf) | 0) >>> 0), 32); // 5d723d: cmp ecx, dword ptr [eax + 0xcf]
        if (!R.zf) { pc = 0x5d725a; continue; } // 5d7243: jne 0x5d725a
        pc = 0x5d7245; continue;
      case 0x5d7245:
        R.push(0x0); // 5d7245: push 0
        R.push((R.ecx >>> 0)); // 5d7247: push ecx
        R.push((R.esi >>> 0)); // 5d7248: push esi
        R.call(0x587c60, { n: 3, thisEcx: false, calleeClean: false }); // 5d7249: call 0x587c60
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d724e: add esp, 0xc
        R.push(0x0); // 5d7251: push 0
        R.push(0x2000); // 5d7253: push 0x2000
        pc = 0x5d728a; continue; // 5d7258: jmp 0x5d728a
      case 0x5d725a:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xd3) | 0) >>> 0), 32); // 5d725a: cmp ecx, dword ptr [eax + 0xd3]
        if (!R.zf) { pc = 0x5d7277; continue; } // 5d7260: jne 0x5d7277
        pc = 0x5d7262; continue;
      case 0x5d7262:
        R.push(0x1); // 5d7262: push 1
        R.push((R.ecx >>> 0)); // 5d7264: push ecx
        R.push((R.esi >>> 0)); // 5d7265: push esi
        R.call(0x587c60, { n: 3, thisEcx: false, calleeClean: false }); // 5d7266: call 0x587c60
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d726b: add esp, 0xc
        R.push(0x0); // 5d726e: push 0
        R.push(0x1000); // 5d7270: push 0x1000
        pc = 0x5d728a; continue; // 5d7275: jmp 0x5d728a
      case 0x5d7277:
        R.push(0x2); // 5d7277: push 2
        R.push((R.ecx >>> 0)); // 5d7279: push ecx
        R.push((R.esi >>> 0)); // 5d727a: push esi
        R.call(0x587c60, { n: 3, thisEcx: false, calleeClean: false }); // 5d727b: call 0x587c60
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d7280: add esp, 0xc
        R.push(0x0); // 5d7283: push 0
        R.push(0x800); // 5d7285: push 0x800
        pc = 0x5d728a; continue;
      case 0x5d728a:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5d728a: mov ecx, ebp
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d728c: call 0x867700
        pc = 0x5d7291; continue;
      case 0x5d7291:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5d7291: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5d7295: mov eax, dword ptr [esp + 0x14]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5d7299: add esi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5d729c: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5d729d: mov dword ptr [esp + 0x10], esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d72a1: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x5d71b1; continue; } // 5d72a5: jne 0x5d71b1
        pc = 0x5d72ab; continue;
      case 0x5d72ab:
        R.edi = (R.pop()) | 0; // 5d72ab: pop edi
        R.esi = (R.pop()) | 0; // 5d72ac: pop esi
        R.ebp = (R.pop()) | 0; // 5d72ad: pop ebp
        R.ebx = (R.pop()) | 0; // 5d72ae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d72af: add esp, 8
        return R.ret(0); // 5d72b2: ret 
      default: throw new Error(`f_5d7190: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
