// 0x55f300 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 402e70=1tc, 403350=0t, 5e2eb0=4, 5e30e0=5, 5e3dd0=5, 5e3fd0=3, 5e40d0=2, 5e42b0=1, 5e42e0=4, 5ee590=1tc, 7fee80=0t, 90bde0=2, 951c50=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55f300(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55f300;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55f300:
        R.push((R.ecx >>> 0)); // 55f300: push ecx
        R.push((R.ebp >>> 0)); // 55f301: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 55f302: mov ebp, ecx
        R.push((R.edi >>> 0)); // 55f304: push edi
        R.ecx = (0xb74450) | 0; // 55f305: mov ecx, 0xb74450
        R.call(0x7fee80, { n: 0, thisEcx: true, calleeClean: false }); // 55f30a: call 0x7fee80
        R.edi = ((R.eax >>> 0)) | 0; // 55f30f: mov edi, eax
        R.eax = (R.m.u32(((R.ebp + 0x12f53d) | 0) >>> 0)) | 0; // 55f311: mov eax, dword ptr [ebp + 0x12f53d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f317: test eax, eax
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 55f319: mov dword ptr [esp + 8], edi
        if (R.zf) { pc = 0x55f32a; continue; } // 55f31d: je 0x55f32a
        pc = 0x55f31f; continue;
      case 0x55f31f:
        R.edi = (R.pop()) | 0; // 55f31f: pop edi
        R.eax = (0x1) | 0; // 55f320: mov eax, 1
        R.ebp = (R.pop()) | 0; // 55f325: pop ebp
        R.ecx = (R.pop()) | 0; // 55f326: pop ecx
        return R.ret(4); // 55f327: ret 0x10
      case 0x55f32a:
        R.eax = (R.m.u32(((0xdd6bda) | 0) >>> 0)) | 0; // 55f32a: mov eax, dword ptr [0xdd6bda]
        R.push((R.esi >>> 0)); // 55f32f: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f330: test eax, eax
        R.m.w8(((0xb67a24) | 0) >>> 0, 0x0); // 55f332: mov byte ptr [0xb67a24], 0
        if (R.zf) { pc = 0x55f368; continue; } // 55f339: je 0x55f368
        pc = 0x55f33b; continue;
      case 0x55f33b:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0x0, 8); // 55f33b: cmp byte ptr [edi], 0
        if (R.zf) { pc = 0x55f368; continue; } // 55f33e: je 0x55f368
        pc = 0x55f340; continue;
      case 0x55f340:
        R.edi = (0x9c3730) | 0; // 55f340: mov edi, 0x9c3730
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 55f345: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55f348: xor eax, eax
        R.str('repne scasb'); // 55f34a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 55f34c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f34e: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 55f350: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 55f352: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 55f354: mov edi, dword ptr [esp + 0xc]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 55f358: shr ecx, 2
        R.str('rep movsd'); // 55f35b: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 55f35d: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 55f35f: and ecx, 3
        R.str('rep movsb'); // 55f362: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 55f364: mov edi, dword ptr [esp + 0xc]
        pc = 0x55f368; continue;
      case 0x55f368:
        R.push((R.ebx >>> 0)); // 55f368: push ebx
        R.ebx = (((R.ebp + 0x12f55d) | 0)) | 0; // 55f369: lea ebx, [ebp + 0x12f55d]
        R.push((R.edi >>> 0)); // 55f36f: push edi
        R.push((R.ebx >>> 0)); // 55f370: push ebx
        R.call(0x951c50, { n: 2, thisEcx: true, calleeClean: false }); // 55f371: call 0x951c50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 55f376: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f379: test eax, eax
        if (R.zf) { pc = 0x55f426; continue; } // 55f37b: je 0x55f426
        pc = 0x55f381; continue;
      case 0x55f381:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0x0, 8); // 55f381: cmp byte ptr [edi], 0
        if (!R.zf) { pc = 0x55f3ae; continue; } // 55f384: jne 0x55f3ae
        pc = 0x55f386; continue;
      case 0x55f386:
        R.ecx = (R.m.u32(((R.ebp + 0x12f525) | 0) >>> 0)) | 0; // 55f386: mov ecx, dword ptr [ebp + 0x12f525]
        R.push((R.ecx >>> 0)); // 55f38c: push ecx
        R.push(0x257); // 55f38d: push 0x257
        R.push(0x31f); // 55f392: push 0x31f
        R.push(0x0); // 55f397: push 0
        R.push(0x0); // 55f399: push 0
        R.call(0x5e3dd0, { n: 5, thisEcx: false, calleeClean: false }); // 55f39b: call 0x5e3dd0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55f3a0: add esp, 0x14
        R.m.w32(((R.ebp + 0x12f525) | 0) >>> 0, (R.eax >>> 0)); // 55f3a3: mov dword ptr [ebp + 0x12f525], eax
        R.m.w8(((R.ebx) | 0) >>> 0, 0x0); // 55f3a9: mov byte ptr [ebx], 0
        pc = 0x55f426; continue; // 55f3ac: jmp 0x55f426
      case 0x55f3ae:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 55f3ae: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55f3b1: xor eax, eax
        R.str('repne scasb'); // 55f3b3: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 55f3b5: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f3b7: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 55f3b9: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 55f3bb: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 55f3bd: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 55f3bf: shr ecx, 2
        R.str('rep movsd'); // 55f3c2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 55f3c4: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 55f3c6: and ecx, 3
        R.str('rep movsb'); // 55f3c9: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0x12f525) | 0) >>> 0)) | 0; // 55f3cb: mov eax, dword ptr [ebp + 0x12f525]
        R.push((R.eax >>> 0)); // 55f3d1: push eax
        R.push((R.ebx >>> 0)); // 55f3d2: push ebx
        R.call(0x5e40d0, { n: 2, thisEcx: false, calleeClean: false }); // 55f3d3: call 0x5e40d0
        R.esi = ((R.eax >>> 0)) | 0; // 55f3d8: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 55f3da: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 55f3dd: test esi, esi
        if (!R.zf) { pc = 0x55f409; continue; } // 55f3df: jne 0x55f409
        pc = 0x55f3e1; continue;
      case 0x55f3e1:
        R.ecx = (R.m.u32(((R.ebp + 0x12f525) | 0) >>> 0)) | 0; // 55f3e1: mov ecx, dword ptr [ebp + 0x12f525]
        R.push((R.ecx >>> 0)); // 55f3e7: push ecx
        R.push(0x9c3720); // 55f3e8: push 0x9c3720
        R.push(0x9c3718); // 55f3ed: push 0x9c3718
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 55f3f2: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 55f3f7: add esp, 8
        R.push((R.eax >>> 0)); // 55f3fa: push eax
        R.call(0x5e40d0, { n: 2, thisEcx: false, calleeClean: false }); // 55f3fb: call 0x5e40d0
        R.esi = ((R.eax >>> 0)) | 0; // 55f400: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 55f402: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 55f405: test esi, esi
        if (R.zf) { pc = 0x55f426; continue; } // 55f407: je 0x55f426
        pc = 0x55f409; continue;
      case 0x55f409:
        R.eax = (R.m.u32(((R.ebp + 0x12f525) | 0) >>> 0)) | 0; // 55f409: mov eax, dword ptr [ebp + 0x12f525]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 55f40f: cmp esi, eax
        if (R.zf) { pc = 0x55f426; continue; } // 55f411: je 0x55f426
        pc = 0x55f413; continue;
      case 0x55f413:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f413: test eax, eax
        if (R.zf) { pc = 0x55f420; continue; } // 55f415: je 0x55f420
        pc = 0x55f417; continue;
      case 0x55f417:
        R.push((R.eax >>> 0)); // 55f417: push eax
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 55f418: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55f41d: add esp, 4
        pc = 0x55f420; continue;
      case 0x55f420:
        R.m.w32(((R.ebp + 0x12f525) | 0) >>> 0, (R.esi >>> 0)); // 55f420: mov dword ptr [ebp + 0x12f525], esi
        pc = 0x55f426; continue;
      case 0x55f426:
        R.eax = (R.m.u32(((R.ebp + 0x12f525) | 0) >>> 0)) | 0; // 55f426: mov eax, dword ptr [ebp + 0x12f525]
        R.ebx = (R.pop()) | 0; // 55f42c: pop ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f42d: test eax, eax
        if (R.zf) { pc = 0x55f43e; continue; } // 55f42f: je 0x55f43e
        pc = 0x55f431; continue;
      case 0x55f431:
        R.push((R.eax >>> 0)); // 55f431: push eax
        R.push(0x0); // 55f432: push 0
        R.push(0x0); // 55f434: push 0
        R.call(0x5e3fd0, { n: 3, thisEcx: false, calleeClean: false }); // 55f436: call 0x5e3fd0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 55f43b: add esp, 0xc
        pc = 0x55f43e; continue;
      case 0x55f43e:
        R.eax = (R.m.u32(((R.ebp + 0x12f545) | 0) >>> 0)) | 0; // 55f43e: mov eax, dword ptr [ebp + 0x12f545]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f444: test eax, eax
        if (!R.zf) { pc = 0x55f480; continue; } // 55f446: jne 0x55f480
        pc = 0x55f448; continue;
      case 0x55f448:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 55f448: xor esi, esi
        R.sub(R.m.u16(((R.ebp + 0x12f4f6) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 55f44a: cmp word ptr [ebp + 0x12f4f6], si
        if (R.cLE) { pc = 0x55f480; continue; } // 55f451: jle 0x55f480
        pc = 0x55f453; continue;
      case 0x55f453:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f453: movsx edx, si
        R.eax = (((R.m.u16(((R.ebp + R.edx * 2 + 0x12e9a2) | 0) >>> 0)) << 16 >> 16)) | 0; // 55f456: movsx eax, word ptr [ebp + edx*2 + 0x12e9a2]
        R.edx = ((R.ebp >>> 0)) | 0; // 55f45e: mov edx, ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 55f460: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 55f463: shl ecx, 6
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55f466: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55f468: shl ecx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f46b: add edx, ecx
        R.ecx = (((R.eax + R.edx + 0x4) | 0)) | 0; // 55f46d: lea ecx, [eax + edx + 4]
        R.call(0x403350, { n: 0, thisEcx: true, calleeClean: false }); // 55f471: call 0x403350
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 55f476: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x12f4f6) | 0) >>> 0), 16); // 55f477: cmp si, word ptr [ebp + 0x12f4f6]
        if (R.cL) { pc = 0x55f453; continue; } // 55f47e: jl 0x55f453
        pc = 0x55f480; continue;
      case 0x55f480:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 55f480: xor esi, esi
        R.sub(R.m.u16(((R.ebp + 0x12f4f6) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 55f482: cmp word ptr [ebp + 0x12f4f6], si
        if (R.cLE) { pc = 0x55f4d0; continue; } // 55f489: jle 0x55f4d0
        pc = 0x55f48b; continue;
      case 0x55f48b:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f48b: movsx eax, si
        R.edx = ((R.ebp >>> 0)) | 0; // 55f48e: mov edx, ebp
        R.eax = (((R.m.u16(((R.ebp + R.eax * 2 + 0x12e9a2) | 0) >>> 0)) << 16 >> 16)) | 0; // 55f490: movsx eax, word ptr [ebp + eax*2 + 0x12e9a2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 55f498: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 55f49b: shl ecx, 6
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55f49e: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55f4a0: shl ecx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f4a3: add edx, ecx
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xbed) | 0) >>> 0)) | 0; // 55f4a5: mov ecx, dword ptr [eax + edx + 0xbed]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 55f4ac: add eax, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 55f4ae: test ecx, ecx
        if (R.zf) { pc = 0x55f4c6; continue; } // 55f4b0: je 0x55f4c6
        pc = 0x55f4b2; continue;
      case 0x55f4b2:
        R.sub(R.m.u16(((R.eax + 0x212) | 0) >>> 0), 0xffff, 16); // 55f4b2: cmp word ptr [eax + 0x212], -1
        if (!R.zf) { pc = 0x55f4c6; continue; } // 55f4ba: jne 0x55f4c6
        pc = 0x55f4bc; continue;
      case 0x55f4bc:
        R.push(0x1); // 55f4bc: push 1
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 55f4be: lea ecx, [eax + 4]
        R.call(0x402e70, { n: 1, thisEcx: true, calleeClean: true }); // 55f4c1: call 0x402e70
        pc = 0x55f4c6; continue;
      case 0x55f4c6:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 55f4c6: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x12f4f6) | 0) >>> 0), 16); // 55f4c7: cmp si, word ptr [ebp + 0x12f4f6]
        if (R.cL) { pc = 0x55f48b; continue; } // 55f4ce: jl 0x55f48b
        pc = 0x55f4d0; continue;
      case 0x55f4d0:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 55f4d0: xor esi, esi
        R.sub(R.m.u16(((R.ebp + 0x12f4f8) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 55f4d2: cmp word ptr [ebp + 0x12f4f8], si
        if (R.cLE) { pc = 0x55f508; continue; } // 55f4d9: jle 0x55f508
        pc = 0x55f4db; continue;
      case 0x55f4db:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f4db: movsx eax, si
        R.push(0x1); // 55f4de: push 1
        R.ecx = (((R.m.u16(((R.ebp + R.eax * 2 + 0x12eb96) | 0) >>> 0)) << 16 >> 16)) | 0; // 55f4e0: movsx ecx, word ptr [ebp + eax*2 + 0x12eb96]
        R.eax = ((R.ecx >>> 0)) | 0; // 55f4e8: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 55f4ea: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f4ed: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 55f4ef: lea ecx, [eax + eax*2]
        R.ecx = (((R.ebp + R.ecx * 4 + 0xba95e) | 0)) | 0; // 55f4f2: lea ecx, [ebp + ecx*4 + 0xba95e]
        R.call(0x5ee590, { n: 1, thisEcx: true, calleeClean: true }); // 55f4f9: call 0x5ee590
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 55f4fe: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x12f4f8) | 0) >>> 0), 16); // 55f4ff: cmp si, word ptr [ebp + 0x12f4f8]
        if (R.cL) { pc = 0x55f4db; continue; } // 55f506: jl 0x55f4db
        pc = 0x55f508; continue;
      case 0x55f508:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 55f508: xor esi, esi
        R.sub(R.m.u16(((R.ebp + 0x12f4f6) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 55f50a: cmp word ptr [ebp + 0x12f4f6], si
        if (R.cLE) { pc = 0x55f558; continue; } // 55f511: jle 0x55f558
        pc = 0x55f513; continue;
      case 0x55f513:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f513: movsx edx, si
        R.eax = (((R.m.u16(((R.ebp + R.edx * 2 + 0x12e9a2) | 0) >>> 0)) << 16 >> 16)) | 0; // 55f516: movsx eax, word ptr [ebp + edx*2 + 0x12e9a2]
        R.edx = ((R.ebp >>> 0)) | 0; // 55f51e: mov edx, ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 55f520: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 55f523: shl ecx, 6
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55f526: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 55f528: shl ecx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f52b: add edx, ecx
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xbed) | 0) >>> 0)) | 0; // 55f52d: mov ecx, dword ptr [eax + edx + 0xbed]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 55f534: add eax, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 55f536: test ecx, ecx
        if (R.zf) { pc = 0x55f54e; continue; } // 55f538: je 0x55f54e
        pc = 0x55f53a; continue;
      case 0x55f53a:
        R.sub(R.m.u16(((R.eax + 0x212) | 0) >>> 0), 0xffff, 16); // 55f53a: cmp word ptr [eax + 0x212], -1
        if (R.zf) { pc = 0x55f54e; continue; } // 55f542: je 0x55f54e
        pc = 0x55f544; continue;
      case 0x55f544:
        R.push(0x1); // 55f544: push 1
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 55f546: lea ecx, [eax + 4]
        R.call(0x402e70, { n: 1, thisEcx: true, calleeClean: true }); // 55f549: call 0x402e70
        pc = 0x55f54e; continue;
      case 0x55f54e:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 55f54e: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x12f4f6) | 0) >>> 0), 16); // 55f54f: cmp si, word ptr [ebp + 0x12f4f6]
        if (R.cL) { pc = 0x55f513; continue; } // 55f556: jl 0x55f513
        pc = 0x55f558; continue;
      case 0x55f558:
        R.eax = (R.m.u32(((R.ebp + 0x12f4fa) | 0) >>> 0)) | 0; // 55f558: mov eax, dword ptr [ebp + 0x12f4fa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f55e: test eax, eax
        if (R.zf) { pc = 0x55f581; continue; } // 55f560: je 0x55f581
        pc = 0x55f562; continue;
      case 0x55f562:
        R.eax = (R.m.u32(((0xb77c8c) | 0) >>> 0)) | 0; // 55f562: mov eax, dword ptr [0xb77c8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f567: test eax, eax
        if (R.zf) { pc = 0x55f581; continue; } // 55f569: je 0x55f581
        pc = 0x55f56b; continue;
      case 0x55f56b:
        R.push(0x257); // 55f56b: push 0x257
        R.push(0x31f); // 55f570: push 0x31f
        R.push(0x0); // 55f575: push 0
        R.push(0x0); // 55f577: push 0
        R.call(0x5e42e0, { n: 4, thisEcx: false, calleeClean: false }); // 55f579: call 0x5e42e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 55f57e: add esp, 0x10
        pc = 0x55f581; continue;
      case 0x55f581:
        R.eax = (R.m.u32(((R.ebp + 0x12f535) | 0) >>> 0)) | 0; // 55f581: mov eax, dword ptr [ebp + 0x12f535]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55f587: test eax, eax
        if (R.zf) { pc = 0x55f5ad; continue; } // 55f589: je 0x55f5ad
        pc = 0x55f58b; continue;
      case 0x55f58b:
        R.push(0x14); // 55f58b: push 0x14
        R.push(0x257); // 55f58d: push 0x257
        R.push(0x31f); // 55f592: push 0x31f
        R.push(0x0); // 55f597: push 0
        R.push(0x0); // 55f599: push 0
        R.m.w32(((R.ebp + 0x12f535) | 0) >>> 0, 0x0); // 55f59b: mov dword ptr [ebp + 0x12f535], 0
        R.call(0x5e30e0, { n: 5, thisEcx: false, calleeClean: false }); // 55f5a5: call 0x5e30e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55f5aa: add esp, 0x14
        pc = 0x55f5ad; continue;
      case 0x55f5ad:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55f5ad: mov si, word ptr [esp + 0x14]
        R.sub(((R.esi >>> 0) & 0xffff), 0xffff, 16); // 55f5b2: cmp si, -1
        if (R.zf) { pc = 0x55f5eb; continue; } // 55f5b6: je 0x55f5eb
        pc = 0x55f5b8; continue;
      case 0x55f5b8:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55f5b8: mov dx, word ptr [esp + 0x1c]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 55f5bd: cmp dx, -1
        if (R.zf) { pc = 0x55f5eb; continue; } // 55f5c1: je 0x55f5eb
        pc = 0x55f5c3; continue;
      case 0x55f5c3:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55f5c3: mov cx, word ptr [esp + 0x18]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 55f5c8: cmp cx, -1
        if (R.zf) { pc = 0x55f5eb; continue; } // 55f5cc: je 0x55f5eb
        pc = 0x55f5ce; continue;
      case 0x55f5ce:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55f5ce: mov ax, word ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 55f5d3: cmp ax, 0xffff
        if (R.zf) { pc = 0x55f5eb; continue; } // 55f5d7: je 0x55f5eb
        pc = 0x55f5d9; continue;
      case 0x55f5d9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f5d9: movsx eax, ax
        R.push((R.eax >>> 0)); // 55f5dc: push eax
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f5dd: movsx edx, dx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f5e0: movsx eax, cx
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f5e3: movsx ecx, si
        R.push((R.edx >>> 0)); // 55f5e6: push edx
        R.push((R.eax >>> 0)); // 55f5e7: push eax
        R.push((R.ecx >>> 0)); // 55f5e8: push ecx
        pc = 0x55f5f9; continue; // 55f5e9: jmp 0x55f5f9
      case 0x55f5eb:
        R.push(0x257); // 55f5eb: push 0x257
        R.push(0x31f); // 55f5f0: push 0x31f
        R.push(0x0); // 55f5f5: push 0
        R.push(0x0); // 55f5f7: push 0
        pc = 0x55f5f9; continue;
      case 0x55f5f9:
        R.call(0x5e2eb0, { n: 4, thisEcx: false, calleeClean: false }); // 55f5f9: call 0x5e2eb0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 55f5fe: add esp, 0x10
        R.m.w32(((R.ebp + 0x12f545) | 0) >>> 0, 0x1); // 55f601: mov dword ptr [ebp + 0x12f545], 1
        R.eax = (0x1) | 0; // 55f60b: mov eax, 1
        R.esi = (R.pop()) | 0; // 55f610: pop esi
        R.edi = (R.pop()) | 0; // 55f611: pop edi
        R.ebp = (R.pop()) | 0; // 55f612: pop ebp
        R.ecx = (R.pop()) | 0; // 55f613: pop ecx
        return R.ret(4); // 55f614: ret 0x10
      default: throw new Error(`f_55f300: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
