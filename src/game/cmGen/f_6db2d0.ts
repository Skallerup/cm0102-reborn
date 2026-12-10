// 0x6db2d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53e140=7, 541f90=3, 90c1d0=11t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6db2d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6db2d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6db2d0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6db2d0: mov al, byte ptr [esp + 0x18]
        R.esp = (R.sub((R.esp >>> 0), 0x258, 32)) | 0; // 6db2d4: sub esp, 0x258
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6db2da: test al, al
        R.push((R.ebx >>> 0)); // 6db2dc: push ebx
        R.push((R.ebp >>> 0)); // 6db2dd: push ebp
        R.push((R.esi >>> 0)); // 6db2de: push esi
        R.push((R.edi >>> 0)); // 6db2df: push edi
        if (R.zf) { pc = 0x6db367; continue; } // 6db2e0: je 0x6db367
        pc = 0x6db2e6; continue;
      case 0x6db2e6:
        R.push(0x5); // 6db2e6: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6db2e8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6db2ed: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db2f0: test eax, eax
        if (!R.zf) { pc = 0x6db367; continue; } // 6db2f2: jne 0x6db367
        pc = 0x6db2f4; continue;
      case 0x6db2f4:
        R.eax = (((R.m.u8(((R.esp + 0x274) | 0) >>> 0)) << 24 >> 24)) | 0; // 6db2f4: movsx eax, byte ptr [esp + 0x274]
        R.ecx = ((R.eax >>> 0)) | 0; // 6db2fc: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 6db2fe: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6db301: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6db303: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6db306: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6db309: mov ecx, dword ptr [esp + 0x26c]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 6db310: lea edx, [ecx + edx*4]
        R.ecx = (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) << 24 >> 24)) | 0; // 6db313: movsx ecx, byte ptr [esp + 0x270]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6db31b: add edx, eax
        R.esi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6db31d: lea esi, [ecx + ecx*8]
        R.ecx = (((R.ecx + R.esi * 8) | 0)) | 0; // 6db320: lea ecx, [ecx + esi*8]
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 6db323: lea eax, [ecx + edx]
        R.ecx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 6db326: mov ecx, dword ptr [esp + 0x27c]
        R.edx = (R.m.u32(((R.eax + 0x190) | 0) >>> 0)) | 0; // 6db32d: mov edx, dword ptr [eax + 0x190]
        R.push((R.edx >>> 0)); // 6db333: push edx
        R.edx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 6db334: mov edx, dword ptr [esp + 0x27c]
        R.push(0x1); // 6db33b: push 1
        R.push((R.ecx >>> 0)); // 6db33d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x1a0) | 0) >>> 0)) | 0; // 6db33e: mov ecx, dword ptr [eax + 0x1a0]
        R.push((R.edx >>> 0)); // 6db344: push edx
        R.edx = (R.m.u32(((R.eax + 0x19c) | 0) >>> 0)) | 0; // 6db345: mov edx, dword ptr [eax + 0x19c]
        R.eax = (R.m.u32(((R.eax + 0x198) | 0) >>> 0)) | 0; // 6db34b: mov eax, dword ptr [eax + 0x198]
        R.push((R.ecx >>> 0)); // 6db351: push ecx
        R.push((R.edx >>> 0)); // 6db352: push edx
        R.push((R.eax >>> 0)); // 6db353: push eax
        R.call(0x53e140, { n: 7, thisEcx: false, calleeClean: false }); // 6db354: call 0x53e140
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6db359: add esp, 0x1c
        R.edi = (R.pop()) | 0; // 6db35c: pop edi
        R.esi = (R.pop()) | 0; // 6db35d: pop esi
        R.ebp = (R.pop()) | 0; // 6db35e: pop ebp
        R.ebx = (R.pop()) | 0; // 6db35f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x258, 32)) | 0; // 6db360: add esp, 0x258
        return R.ret(0); // 6db366: ret 
      case 0x6db367:
        R.eax = (((R.m.u8(((R.esp + 0x274) | 0) >>> 0)) << 24 >> 24)) | 0; // 6db367: movsx eax, byte ptr [esp + 0x274]
        R.ecx = ((R.eax >>> 0)) | 0; // 6db36f: mov ecx, eax
        R.edi = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6db371: mov edi, dword ptr [esp + 0x26c]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 6db378: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6db37b: add ecx, eax
        R.ebx = (R.m.u32(((R.esp + 0x278) | 0) >>> 0)) | 0; // 6db37d: mov ebx, dword ptr [esp + 0x278]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6db384: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6db387: lea edx, [ecx + ecx*2]
        R.ecx = (((R.m.u8(((R.esp + 0x270) | 0) >>> 0)) << 24 >> 24)) | 0; // 6db38a: movsx ecx, byte ptr [esp + 0x270]
        R.edx = (((R.edi + R.edx * 4) | 0)) | 0; // 6db392: lea edx, [edi + edx*4]
        R.esi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6db395: lea esi, [ecx + ecx*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6db398: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 6db39a: mov eax, dword ptr [esp + 0x27c]
        R.ecx = (((R.ecx + R.esi * 8) | 0)) | 0; // 6db3a1: lea ecx, [ecx + esi*8]
        R.esi = (((R.ecx + R.edx) | 0)) | 0; // 6db3a4: lea esi, [ecx + edx]
        R.edx = (R.m.u32(((R.ecx + R.edx + 0x190) | 0) >>> 0)) | 0; // 6db3a7: mov edx, dword ptr [ecx + edx + 0x190]
        R.ecx = (R.m.u32(((R.esi + 0x1a0) | 0) >>> 0)) | 0; // 6db3ae: mov ecx, dword ptr [esi + 0x1a0]
        R.push((R.edx >>> 0)); // 6db3b4: push edx
        R.edx = (R.m.u32(((R.esi + 0x19c) | 0) >>> 0)) | 0; // 6db3b5: mov edx, dword ptr [esi + 0x19c]
        R.push(0x5); // 6db3bb: push 5
        R.push((R.eax >>> 0)); // 6db3bd: push eax
        R.eax = (R.m.u32(((R.esi + 0x198) | 0) >>> 0)) | 0; // 6db3be: mov eax, dword ptr [esi + 0x198]
        R.push((R.ebx >>> 0)); // 6db3c4: push ebx
        R.push((R.ecx >>> 0)); // 6db3c5: push ecx
        R.push((R.edx >>> 0)); // 6db3c6: push edx
        R.push((R.eax >>> 0)); // 6db3c7: push eax
        R.call(0x53e140, { n: 7, thisEcx: false, calleeClean: false }); // 6db3c8: call 0x53e140
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6db3cd: add esp, 0x1c
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6db3d0: xor ebp, ebp
        pc = 0x6db3db; continue; // 6db3d2: jmp 0x6db3db
      case 0x6db3d4:
        R.edi = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6db3d4: mov edi, dword ptr [esp + 0x26c]
        pc = 0x6db3db; continue;
      case 0x6db3db:
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 6db3db: test bp, bp
        if (!R.zf) { pc = 0x6db3e4; continue; } // 6db3de: jne 0x6db3e4
        pc = 0x6db3e0; continue;
      case 0x6db3e0:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6db3e0: mov eax, dword ptr [edi]
        pc = 0x6db3e7; continue; // 6db3e2: jmp 0x6db3e7
      case 0x6db3e4:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6db3e4: mov eax, dword ptr [edi + 4]
        pc = 0x6db3e7; continue;
      case 0x6db3e7:
        R.ecx = (((R.esp + 0xd8) | 0)) | 0; // 6db3e7: lea ecx, [esp + 0xd8]
        R.push(0x1); // 6db3ee: push 1
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6db3f0: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 6db3f3: push ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6db3f4: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6db3fa: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6db3fd: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6db3ff: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 6db401: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 6db404: push edx
        R.call(0x541f90, { n: 3, thisEcx: false, calleeClean: false }); // 6db405: call 0x541f90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6db40a: add esp, 0xc
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6db40d: xor edi, edi
        pc = 0x6db40f; continue;
      case 0x6db40f:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6db40f: movsx eax, di
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0xd8) | 0) >>> 0)) | 0; // 6db412: mov eax, dword ptr [esp + eax*4 + 0xd8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db419: test eax, eax
        if (R.zf) { pc = 0x6db490; continue; } // 6db41b: je 0x6db490
        pc = 0x6db41d; continue;
      case 0x6db41d:
        R.ecx = (R.m.u32(((R.esi + 0x190) | 0) >>> 0)) | 0; // 6db41d: mov ecx, dword ptr [esi + 0x190]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6db423: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6db425: cmp edx, ecx
        if (!R.zf) { pc = 0x6db453; continue; } // 6db427: jne 0x6db453
        pc = 0x6db429; continue;
      case 0x6db429:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6db429: mov edx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6db42c: mov edx, dword ptr [edx + 0x33]
        R.sub((R.edx >>> 0), R.m.u32(((R.esi + 0x198) | 0) >>> 0), 32); // 6db42f: cmp edx, dword ptr [esi + 0x198]
        if (!R.zf) { pc = 0x6db453; continue; } // 6db435: jne 0x6db453
        pc = 0x6db437; continue;
      case 0x6db437:
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6db437: mov edx, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6db43a: mov edx, dword ptr [edx + 0x33]
        R.sub((R.edx >>> 0), R.m.u32(((R.esi + 0x19c) | 0) >>> 0), 32); // 6db43d: cmp edx, dword ptr [esi + 0x19c]
        if (!R.zf) { pc = 0x6db453; continue; } // 6db443: jne 0x6db453
        pc = 0x6db445; continue;
      case 0x6db445:
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 6db445: mov edx, dword ptr [eax + 0xc]
        R.edx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6db448: mov edx, dword ptr [edx + 0x33]
        R.sub((R.edx >>> 0), R.m.u32(((R.esi + 0x1a0) | 0) >>> 0), 32); // 6db44b: cmp edx, dword ptr [esi + 0x1a0]
        if (R.zf) { pc = 0x6db490; continue; } // 6db451: je 0x6db490
        pc = 0x6db453; continue;
      case 0x6db453:
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 6db453: mov edx, dword ptr [eax + 0xc]
        R.push((R.ecx >>> 0)); // 6db456: push ecx
        R.push(0x5); // 6db457: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6db459: lea ecx, [esp + 0x18]
        R.push(0xc8); // 6db45d: push 0xc8
        R.push((R.ecx >>> 0)); // 6db462: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6db463: mov ecx, dword ptr [edx + 0x33]
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6db466: mov edx, dword ptr [eax + 8]
        R.push((R.ecx >>> 0)); // 6db469: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6db46a: mov ecx, dword ptr [edx + 0x33]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6db46d: mov edx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 6db470: push ecx
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6db471: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 6db474: push eax
        R.call(0x53e140, { n: 0, thisEcx: false, calleeClean: false }); // 6db475: call 0x53e140
        R.push(0x0); // 6db47a: push 0
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 6db47c: lea ecx, [esp + 0x30]
        R.push(0x1); // 6db480: push 1
        R.push((R.ecx >>> 0)); // 6db482: push ecx
        R.push((R.ebx >>> 0)); // 6db483: push ebx
        R.call(0x90c1d0, { n: 11, thisEcx: true, calleeClean: false }); // 6db484: call 0x90c1d0
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 6db489: add esp, 0x2c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6db48c: test eax, eax
        if (R.zf) { pc = 0x6db4b1; continue; } // 6db48e: je 0x6db4b1
        pc = 0x6db490; continue;
      case 0x6db490:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6db490: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), 0x64, 16); // 6db491: cmp di, 0x64
        if (R.cL) { pc = 0x6db40f; continue; } // 6db495: jl 0x6db40f
        pc = 0x6db49b; continue;
      case 0x6db49b:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6db49b: inc ebp
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1, 16); // 6db49c: cmp bp, 1
        if (R.cLE) { pc = 0x6db3d4; continue; } // 6db4a0: jle 0x6db3d4
        pc = 0x6db4a6; continue;
      case 0x6db4a6:
        R.edi = (R.pop()) | 0; // 6db4a6: pop edi
        R.esi = (R.pop()) | 0; // 6db4a7: pop esi
        R.ebp = (R.pop()) | 0; // 6db4a8: pop ebp
        R.ebx = (R.pop()) | 0; // 6db4a9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x258, 32)) | 0; // 6db4aa: add esp, 0x258
        return R.ret(0); // 6db4b0: ret 
      case 0x6db4b1:
        R.edx = (R.m.u32(((R.esi + 0x190) | 0) >>> 0)) | 0; // 6db4b1: mov edx, dword ptr [esi + 0x190]
        R.eax = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 6db4b7: mov eax, dword ptr [esp + 0x288]
        R.ecx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 6db4be: mov ecx, dword ptr [esp + 0x27c]
        R.push((R.edx >>> 0)); // 6db4c5: push edx
        R.edx = (R.m.u32(((R.esi + 0x1a0) | 0) >>> 0)) | 0; // 6db4c6: mov edx, dword ptr [esi + 0x1a0]
        R.push((R.eax >>> 0)); // 6db4cc: push eax
        R.eax = (R.m.u32(((R.esi + 0x19c) | 0) >>> 0)) | 0; // 6db4cd: mov eax, dword ptr [esi + 0x19c]
        R.push((R.ecx >>> 0)); // 6db4d3: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x198) | 0) >>> 0)) | 0; // 6db4d4: mov ecx, dword ptr [esi + 0x198]
        R.push((R.ebx >>> 0)); // 6db4da: push ebx
        R.push((R.edx >>> 0)); // 6db4db: push edx
        R.push((R.eax >>> 0)); // 6db4dc: push eax
        R.push((R.ecx >>> 0)); // 6db4dd: push ecx
        R.call(0x53e140, { n: 7, thisEcx: false, calleeClean: false }); // 6db4de: call 0x53e140
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6db4e3: add esp, 0x1c
        R.edi = (R.pop()) | 0; // 6db4e6: pop edi
        R.esi = (R.pop()) | 0; // 6db4e7: pop esi
        R.ebp = (R.pop()) | 0; // 6db4e8: pop ebp
        R.ebx = (R.pop()) | 0; // 6db4e9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x258, 32)) | 0; // 6db4ea: add esp, 0x258
        return R.ret(0); // 6db4f0: ret 
      default: throw new Error(`f_6db2d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
