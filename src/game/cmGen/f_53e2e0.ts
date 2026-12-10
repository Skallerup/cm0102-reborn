// 0x53e2e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53e2e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53e2e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53e2e0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 53e2e0: sub esp, 0x200
        R.push((R.ebp >>> 0)); // 53e2e6: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 53e2e7: mov ebp, dword ptr [esp + 0x214]
        R.push((R.esi >>> 0)); // 53e2ee: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 53e2ef: xor esi, esi
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 53e2f1: cmp ebp, esi
        R.push((R.edi >>> 0)); // 53e2f3: push edi
        if (R.zf) { pc = 0x53e907; continue; } // 53e2f4: je 0x53e907
        pc = 0x53e2fa; continue;
      case 0x53e2fa:
        R.sub(R.m.u16(((R.esp + 0x220) | 0) >>> 0), 0x69, 16); // 53e2fa: cmp word ptr [esp + 0x220], 0x69
        if (R.cL) { pc = 0x53e907; continue; } // 53e303: jl 0x53e907
        pc = 0x53e309; continue;
      case 0x53e309:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 53e309: mov eax, dword ptr [esp + 0x224]
        R.m.w8(((R.ebp) | 0) >>> 0, 0x0); // 53e310: mov byte ptr [ebp], 0
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 53e314: and eax, 0xff
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 53e319: dec eax
        R.sub((R.eax >>> 0), 0x6, 32); // 53e31a: cmp eax, 6
        if (!R.cBE) { pc = 0x53e8d7; continue; } // 53e31d: ja 0x53e8d7
        pc = 0x53e323; continue;
      case 0x53e323:
        pc = [0x53e32a, 0x53e3fa, 0x53e48f, 0x53e57c, 0x53e66e, 0x53e815, 0x53e713][R.eax >>> 0]; continue; // 53e323: jmp dword ptr [eax*4 + 0x53e970]
      case 0x53e32a:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53e32a: mov edx, dword ptr [esp + 0x218]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 53e331: cmp edx, esi
        if (R.zf) { pc = 0x53e34a; continue; } // 53e333: je 0x53e34a
        pc = 0x53e335; continue;
      case 0x53e335:
        R.edi = ((R.edx >>> 0)) | 0; // 53e335: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e337: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e33a: xor eax, eax
        R.str('repne scasb'); // 53e33c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e33e: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e340: dec ecx
        if (R.zf) { pc = 0x53e34a; continue; } // 53e341: je 0x53e34a
        pc = 0x53e343; continue;
      case 0x53e343:
        R.edi = ((R.edx >>> 0)) | 0; // 53e343: mov edi, edx
        pc = 0x53e3ce; continue; // 53e345: jmp 0x53e3ce
      case 0x53e34a:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 53e34a: mov esi, dword ptr [esp + 0x210]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 53e351: mov edx, dword ptr [esp + 0x214]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e358: test esi, esi
        if (R.zf) { pc = 0x53e399; continue; } // 53e35a: je 0x53e399
        pc = 0x53e35c; continue;
      case 0x53e35c:
        R.edi = ((R.esi >>> 0)) | 0; // 53e35c: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e35e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e361: xor eax, eax
        R.str('repne scasb'); // 53e363: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e365: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e367: dec ecx
        if (R.zf) { pc = 0x53e399; continue; } // 53e368: je 0x53e399
        pc = 0x53e36a; continue;
      case 0x53e36a:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e36a: test edx, edx
        if (R.zf) { pc = 0x53e3b2; continue; } // 53e36c: je 0x53e3b2
        pc = 0x53e36e; continue;
      case 0x53e36e:
        R.edi = ((R.edx >>> 0)) | 0; // 53e36e: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e370: or ecx, 0xffffffff
        R.str('repne scasb'); // 53e373: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e375: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e377: dec ecx
        if (R.zf) { pc = 0x53e399; continue; } // 53e378: je 0x53e399
        pc = 0x53e37a; continue;
      case 0x53e37a:
        R.push((R.edx >>> 0)); // 53e37a: push edx
        R.push((R.esi >>> 0)); // 53e37b: push esi
        R.push(0x98f0b8); // 53e37c: push 0x98f0b8
        R.push((R.ebp >>> 0)); // 53e381: push ebp
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 53e382: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53e387: add esp, 0x10
        R.eax = (0x1) | 0; // 53e38a: mov eax, 1
        R.edi = (R.pop()) | 0; // 53e38f: pop edi
        R.esi = (R.pop()) | 0; // 53e390: pop esi
        R.ebp = (R.pop()) | 0; // 53e391: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e392: add esp, 0x200
        return R.ret(0); // 53e398: ret 
      case 0x53e399:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e399: test edx, edx
        if (R.zf) { pc = 0x53e3b2; continue; } // 53e39b: je 0x53e3b2
        pc = 0x53e39d; continue;
      case 0x53e39d:
        R.edi = ((R.edx >>> 0)) | 0; // 53e39d: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e39f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e3a2: xor eax, eax
        R.str('repne scasb'); // 53e3a4: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e3a6: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e3a8: dec ecx
        if (R.zf) { pc = 0x53e3b2; continue; } // 53e3a9: je 0x53e3b2
        pc = 0x53e3ab; continue;
      case 0x53e3ab:
        R.edi = ((R.edx >>> 0)) | 0; // 53e3ab: mov edi, edx
        pc = 0x53e642; continue; // 53e3ad: jmp 0x53e642
      case 0x53e3b2:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e3b2: test esi, esi
        if (R.zf) { pc = 0x53e65f; continue; } // 53e3b4: je 0x53e65f
        pc = 0x53e3ba; continue;
      case 0x53e3ba:
        R.edi = ((R.esi >>> 0)) | 0; // 53e3ba: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e3bc: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e3bf: xor eax, eax
        R.str('repne scasb'); // 53e3c1: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e3c3: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e3c5: dec ecx
        if (R.zf) { pc = 0x53e65f; continue; } // 53e3c6: je 0x53e65f
        pc = 0x53e3cc; continue;
      case 0x53e3cc:
        R.edi = ((R.esi >>> 0)) | 0; // 53e3cc: mov edi, esi
        pc = 0x53e3ce; continue;
      case 0x53e3ce:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e3ce: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e3d1: xor eax, eax
        R.str('repne scasb'); // 53e3d3: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e3d5: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53e3d7: sub edi, ecx
        R.eax = (0x1) | 0; // 53e3d9: mov eax, 1
        R.edx = ((R.ecx >>> 0)) | 0; // 53e3de: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53e3e0: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53e3e2: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53e3e4: shr ecx, 2
        R.str('rep movsd'); // 53e3e7: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53e3e9: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53e3eb: and ecx, 3
        R.str('rep movsb'); // 53e3ee: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 53e3f0: pop edi
        R.esi = (R.pop()) | 0; // 53e3f1: pop esi
        R.ebp = (R.pop()) | 0; // 53e3f2: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e3f3: add esp, 0x200
        return R.ret(0); // 53e3f9: ret 
      case 0x53e3fa:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53e3fa: mov edx, dword ptr [esp + 0x218]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 53e401: cmp edx, esi
        if (R.zf) { pc = 0x53e41a; continue; } // 53e403: je 0x53e41a
        pc = 0x53e405; continue;
      case 0x53e405:
        R.edi = ((R.edx >>> 0)) | 0; // 53e405: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e407: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e40a: xor eax, eax
        R.str('repne scasb'); // 53e40c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e40e: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e410: dec ecx
        if (R.zf) { pc = 0x53e41a; continue; } // 53e411: je 0x53e41a
        pc = 0x53e413; continue;
      case 0x53e413:
        R.edi = ((R.edx >>> 0)) | 0; // 53e413: mov edi, edx
        pc = 0x53e642; continue; // 53e415: jmp 0x53e642
      case 0x53e41a:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 53e41a: mov esi, dword ptr [esp + 0x210]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 53e421: mov edx, dword ptr [esp + 0x214]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e428: test esi, esi
        if (R.zf) { pc = 0x53e470; continue; } // 53e42a: je 0x53e470
        pc = 0x53e42c; continue;
      case 0x53e42c:
        R.edi = ((R.esi >>> 0)) | 0; // 53e42c: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e42e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e431: xor eax, eax
        R.str('repne scasb'); // 53e433: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e435: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e437: dec ecx
        if (R.zf) { pc = 0x53e470; continue; } // 53e438: je 0x53e470
        pc = 0x53e43a; continue;
      case 0x53e43a:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e43a: test edx, edx
        if (R.zf) { pc = 0x53e62e; continue; } // 53e43c: je 0x53e62e
        pc = 0x53e442; continue;
      case 0x53e442:
        R.edi = ((R.edx >>> 0)) | 0; // 53e442: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e444: or ecx, 0xffffffff
        R.str('repne scasb'); // 53e447: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e449: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e44b: dec ecx
        if (R.zf) { pc = 0x53e470; continue; } // 53e44c: je 0x53e470
        pc = 0x53e44e; continue;
      case 0x53e44e:
        R.ecx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 53e44e: movsx ecx, byte ptr [esi]
        R.push((R.edx >>> 0)); // 53e451: push edx
        R.push((R.ecx >>> 0)); // 53e452: push ecx
        R.push(0x9b7410); // 53e453: push 0x9b7410
        R.push((R.ebp >>> 0)); // 53e458: push ebp
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 53e459: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53e45e: add esp, 0x10
        R.eax = (0x1) | 0; // 53e461: mov eax, 1
        R.edi = (R.pop()) | 0; // 53e466: pop edi
        R.esi = (R.pop()) | 0; // 53e467: pop esi
        R.ebp = (R.pop()) | 0; // 53e468: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e469: add esp, 0x200
        return R.ret(0); // 53e46f: ret 
      case 0x53e470:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e470: test edx, edx
        if (R.zf) { pc = 0x53e62e; continue; } // 53e472: je 0x53e62e
        pc = 0x53e478; continue;
      case 0x53e478:
        R.edi = ((R.edx >>> 0)) | 0; // 53e478: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e47a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e47d: xor eax, eax
        R.str('repne scasb'); // 53e47f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e481: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e483: dec ecx
        if (R.zf) { pc = 0x53e62e; continue; } // 53e484: je 0x53e62e
        pc = 0x53e48a; continue;
      case 0x53e48a:
        pc = 0x53e600; continue; // 53e48a: jmp 0x53e600
      case 0x53e48f:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53e48f: mov edx, dword ptr [esp + 0x218]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 53e496: cmp edx, esi
        if (R.zf) { pc = 0x53e4af; continue; } // 53e498: je 0x53e4af
        pc = 0x53e49a; continue;
      case 0x53e49a:
        R.edi = ((R.edx >>> 0)) | 0; // 53e49a: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e49c: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e49f: xor eax, eax
        R.str('repne scasb'); // 53e4a1: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e4a3: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e4a5: dec ecx
        if (R.zf) { pc = 0x53e4af; continue; } // 53e4a6: je 0x53e4af
        pc = 0x53e4a8; continue;
      case 0x53e4a8:
        R.edi = ((R.edx >>> 0)) | 0; // 53e4a8: mov edi, edx
        pc = 0x53e550; continue; // 53e4aa: jmp 0x53e550
      case 0x53e4af:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 53e4af: mov esi, dword ptr [esp + 0x210]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 53e4b6: mov edx, dword ptr [esp + 0x214]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e4bd: test esi, esi
        if (R.zf) { pc = 0x53e4fe; continue; } // 53e4bf: je 0x53e4fe
        pc = 0x53e4c1; continue;
      case 0x53e4c1:
        R.edi = ((R.esi >>> 0)) | 0; // 53e4c1: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e4c3: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e4c6: xor eax, eax
        R.str('repne scasb'); // 53e4c8: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e4ca: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e4cc: dec ecx
        if (R.zf) { pc = 0x53e4fe; continue; } // 53e4cd: je 0x53e4fe
        pc = 0x53e4cf; continue;
      case 0x53e4cf:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e4cf: test edx, edx
        if (R.zf) { pc = 0x53e53c; continue; } // 53e4d1: je 0x53e53c
        pc = 0x53e4d3; continue;
      case 0x53e4d3:
        R.edi = ((R.edx >>> 0)) | 0; // 53e4d3: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e4d5: or ecx, 0xffffffff
        R.str('repne scasb'); // 53e4d8: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e4da: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e4dc: dec ecx
        if (R.zf) { pc = 0x53e4fe; continue; } // 53e4dd: je 0x53e4fe
        pc = 0x53e4df; continue;
      case 0x53e4df:
        R.push((R.esi >>> 0)); // 53e4df: push esi
        R.push((R.edx >>> 0)); // 53e4e0: push edx
        R.push(0x98f6ac); // 53e4e1: push 0x98f6ac
        R.push((R.ebp >>> 0)); // 53e4e6: push ebp
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 53e4e7: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53e4ec: add esp, 0x10
        R.eax = (0x1) | 0; // 53e4ef: mov eax, 1
        R.edi = (R.pop()) | 0; // 53e4f4: pop edi
        R.esi = (R.pop()) | 0; // 53e4f5: pop esi
        R.ebp = (R.pop()) | 0; // 53e4f6: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e4f7: add esp, 0x200
        return R.ret(0); // 53e4fd: ret 
      case 0x53e4fe:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e4fe: test edx, edx
        if (R.zf) { pc = 0x53e53c; continue; } // 53e500: je 0x53e53c
        pc = 0x53e502; continue;
      case 0x53e502:
        R.edi = ((R.edx >>> 0)) | 0; // 53e502: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e504: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e507: xor eax, eax
        R.str('repne scasb'); // 53e509: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e50b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e50d: dec ecx
        if (R.zf) { pc = 0x53e53c; continue; } // 53e50e: je 0x53e53c
        pc = 0x53e510; continue;
      case 0x53e510:
        R.edi = ((R.edx >>> 0)) | 0; // 53e510: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e512: or ecx, 0xffffffff
        R.str('repne scasb'); // 53e515: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e517: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53e519: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 53e51b: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53e51d: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53e51f: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53e521: shr ecx, 2
        R.str('rep movsd'); // 53e524: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 53e526: mov ecx, eax
        R.eax = (0x1) | 0; // 53e528: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53e52d: and ecx, 3
        R.str('rep movsb'); // 53e530: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 53e532: pop edi
        R.esi = (R.pop()) | 0; // 53e533: pop esi
        R.ebp = (R.pop()) | 0; // 53e534: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e535: add esp, 0x200
        return R.ret(0); // 53e53b: ret 
      case 0x53e53c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e53c: test esi, esi
        if (R.zf) { pc = 0x53e56d; continue; } // 53e53e: je 0x53e56d
        pc = 0x53e540; continue;
      case 0x53e540:
        R.edi = ((R.esi >>> 0)) | 0; // 53e540: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e542: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e545: xor eax, eax
        R.str('repne scasb'); // 53e547: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e549: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e54b: dec ecx
        if (R.zf) { pc = 0x53e56d; continue; } // 53e54c: je 0x53e56d
        pc = 0x53e54e; continue;
      case 0x53e54e:
        R.edi = ((R.esi >>> 0)) | 0; // 53e54e: mov edi, esi
        pc = 0x53e550; continue;
      case 0x53e550:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e550: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e553: xor eax, eax
        R.str('repne scasb'); // 53e555: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e557: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53e559: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 53e55b: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53e55d: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53e55f: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53e561: shr ecx, 2
        R.str('rep movsd'); // 53e564: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53e566: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53e568: and ecx, 3
        R.str('rep movsb'); // 53e56b: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53e56d; continue;
      case 0x53e56d:
        R.edi = (R.pop()) | 0; // 53e56d: pop edi
        R.esi = (R.pop()) | 0; // 53e56e: pop esi
        R.eax = (0x1) | 0; // 53e56f: mov eax, 1
        R.ebp = (R.pop()) | 0; // 53e574: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e575: add esp, 0x200
        return R.ret(0); // 53e57b: ret 
      case 0x53e57c:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53e57c: mov edx, dword ptr [esp + 0x218]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 53e583: cmp edx, esi
        if (R.zf) { pc = 0x53e59c; continue; } // 53e585: je 0x53e59c
        pc = 0x53e587; continue;
      case 0x53e587:
        R.edi = ((R.edx >>> 0)) | 0; // 53e587: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e589: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e58c: xor eax, eax
        R.str('repne scasb'); // 53e58e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e590: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e592: dec ecx
        if (R.zf) { pc = 0x53e59c; continue; } // 53e593: je 0x53e59c
        pc = 0x53e595; continue;
      case 0x53e595:
        R.edi = ((R.edx >>> 0)) | 0; // 53e595: mov edi, edx
        pc = 0x53e642; continue; // 53e597: jmp 0x53e642
      case 0x53e59c:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 53e59c: mov esi, dword ptr [esp + 0x210]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 53e5a3: mov edx, dword ptr [esp + 0x214]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e5aa: test esi, esi
        if (R.zf) { pc = 0x53e5ee; continue; } // 53e5ac: je 0x53e5ee
        pc = 0x53e5ae; continue;
      case 0x53e5ae:
        R.edi = ((R.esi >>> 0)) | 0; // 53e5ae: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e5b0: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e5b3: xor eax, eax
        R.str('repne scasb'); // 53e5b5: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e5b7: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e5b9: dec ecx
        if (R.zf) { pc = 0x53e5ee; continue; } // 53e5ba: je 0x53e5ee
        pc = 0x53e5bc; continue;
      case 0x53e5bc:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e5bc: test edx, edx
        if (R.zf) { pc = 0x53e62e; continue; } // 53e5be: je 0x53e62e
        pc = 0x53e5c0; continue;
      case 0x53e5c0:
        R.edi = ((R.edx >>> 0)) | 0; // 53e5c0: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e5c2: or ecx, 0xffffffff
        R.str('repne scasb'); // 53e5c5: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e5c7: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e5c9: dec ecx
        if (R.zf) { pc = 0x53e5ee; continue; } // 53e5ca: je 0x53e5ee
        pc = 0x53e5cc; continue;
      case 0x53e5cc:
        R.ecx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 53e5cc: movsx ecx, byte ptr [esi]
        R.push((R.ecx >>> 0)); // 53e5cf: push ecx
        R.push((R.edx >>> 0)); // 53e5d0: push edx
        R.push(0x9b7408); // 53e5d1: push 0x9b7408
        R.push((R.ebp >>> 0)); // 53e5d6: push ebp
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 53e5d7: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53e5dc: add esp, 0x10
        R.eax = (0x1) | 0; // 53e5df: mov eax, 1
        R.edi = (R.pop()) | 0; // 53e5e4: pop edi
        R.esi = (R.pop()) | 0; // 53e5e5: pop esi
        R.ebp = (R.pop()) | 0; // 53e5e6: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e5e7: add esp, 0x200
        return R.ret(0); // 53e5ed: ret 
      case 0x53e5ee:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e5ee: test edx, edx
        if (R.zf) { pc = 0x53e62e; continue; } // 53e5f0: je 0x53e62e
        pc = 0x53e5f2; continue;
      case 0x53e5f2:
        R.edi = ((R.edx >>> 0)) | 0; // 53e5f2: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e5f4: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e5f7: xor eax, eax
        R.str('repne scasb'); // 53e5f9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e5fb: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e5fd: dec ecx
        if (R.zf) { pc = 0x53e62e; continue; } // 53e5fe: je 0x53e62e
        pc = 0x53e600; continue;
      case 0x53e600:
        R.edi = ((R.edx >>> 0)) | 0; // 53e600: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e602: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e605: xor eax, eax
        R.str('repne scasb'); // 53e607: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e609: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53e60b: sub edi, ecx
        R.eax = (0x1) | 0; // 53e60d: mov eax, 1
        R.edx = ((R.ecx >>> 0)) | 0; // 53e612: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53e614: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53e616: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53e618: shr ecx, 2
        R.str('rep movsd'); // 53e61b: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53e61d: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53e61f: and ecx, 3
        R.str('rep movsb'); // 53e622: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 53e624: pop edi
        R.esi = (R.pop()) | 0; // 53e625: pop esi
        R.ebp = (R.pop()) | 0; // 53e626: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e627: add esp, 0x200
        return R.ret(0); // 53e62d: ret 
      case 0x53e62e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e62e: test esi, esi
        if (R.zf) { pc = 0x53e65f; continue; } // 53e630: je 0x53e65f
        pc = 0x53e632; continue;
      case 0x53e632:
        R.edi = ((R.esi >>> 0)) | 0; // 53e632: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e634: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e637: xor eax, eax
        R.str('repne scasb'); // 53e639: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e63b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e63d: dec ecx
        if (R.zf) { pc = 0x53e65f; continue; } // 53e63e: je 0x53e65f
        pc = 0x53e640; continue;
      case 0x53e640:
        R.edi = ((R.esi >>> 0)) | 0; // 53e640: mov edi, esi
        pc = 0x53e642; continue;
      case 0x53e642:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e642: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e645: xor eax, eax
        R.str('repne scasb'); // 53e647: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e649: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53e64b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 53e64d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53e64f: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53e651: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53e653: shr ecx, 2
        R.str('rep movsd'); // 53e656: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 53e658: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53e65a: and ecx, 3
        R.str('rep movsb'); // 53e65d: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53e65f; continue;
      case 0x53e65f:
        R.edi = (R.pop()) | 0; // 53e65f: pop edi
        R.esi = (R.pop()) | 0; // 53e660: pop esi
        R.eax = (0x1) | 0; // 53e661: mov eax, 1
        R.ebp = (R.pop()) | 0; // 53e666: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e667: add esp, 0x200
        return R.ret(0); // 53e66d: ret 
      case 0x53e66e:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53e66e: mov edx, dword ptr [esp + 0x218]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 53e675: cmp edx, esi
        if (R.zf) { pc = 0x53e687; continue; } // 53e677: je 0x53e687
        pc = 0x53e679; continue;
      case 0x53e679:
        R.edi = ((R.edx >>> 0)) | 0; // 53e679: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e67b: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e67e: xor eax, eax
        R.str('repne scasb'); // 53e680: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e682: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e684: dec ecx
        if (!R.zf) { pc = 0x53e6e5; continue; } // 53e685: jne 0x53e6e5
        pc = 0x53e687; continue;
      case 0x53e687:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 53e687: mov edx, dword ptr [esp + 0x214]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e68e: test edx, edx
        if (R.zf) { pc = 0x53e6cc; continue; } // 53e690: je 0x53e6cc
        pc = 0x53e692; continue;
      case 0x53e692:
        R.edi = ((R.edx >>> 0)) | 0; // 53e692: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e694: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e697: xor eax, eax
        R.str('repne scasb'); // 53e699: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e69b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e69d: dec ecx
        if (R.zf) { pc = 0x53e6cc; continue; } // 53e69e: je 0x53e6cc
        pc = 0x53e6a0; continue;
      case 0x53e6a0:
        R.edi = ((R.edx >>> 0)) | 0; // 53e6a0: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e6a2: or ecx, 0xffffffff
        R.str('repne scasb'); // 53e6a5: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e6a7: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53e6a9: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 53e6ab: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53e6ad: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53e6af: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53e6b1: shr ecx, 2
        R.str('rep movsd'); // 53e6b4: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 53e6b6: mov ecx, eax
        R.eax = (0x1) | 0; // 53e6b8: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53e6bd: and ecx, 3
        R.str('rep movsb'); // 53e6c0: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 53e6c2: pop edi
        R.esi = (R.pop()) | 0; // 53e6c3: pop esi
        R.ebp = (R.pop()) | 0; // 53e6c4: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e6c5: add esp, 0x200
        return R.ret(0); // 53e6cb: ret 
      case 0x53e6cc:
        R.edx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 53e6cc: mov edx, dword ptr [esp + 0x210]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e6d3: test edx, edx
        if (R.zf) { pc = 0x53e704; continue; } // 53e6d5: je 0x53e704
        pc = 0x53e6d7; continue;
      case 0x53e6d7:
        R.edi = ((R.edx >>> 0)) | 0; // 53e6d7: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e6d9: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e6dc: xor eax, eax
        R.str('repne scasb'); // 53e6de: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e6e0: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e6e2: dec ecx
        if (R.zf) { pc = 0x53e704; continue; } // 53e6e3: je 0x53e704
        pc = 0x53e6e5; continue;
      case 0x53e6e5:
        R.edi = ((R.edx >>> 0)) | 0; // 53e6e5: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e6e7: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e6ea: xor eax, eax
        R.str('repne scasb'); // 53e6ec: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e6ee: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53e6f0: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 53e6f2: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53e6f4: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53e6f6: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53e6f8: shr ecx, 2
        R.str('rep movsd'); // 53e6fb: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53e6fd: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53e6ff: and ecx, 3
        R.str('rep movsb'); // 53e702: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53e704; continue;
      case 0x53e704:
        R.edi = (R.pop()) | 0; // 53e704: pop edi
        R.esi = (R.pop()) | 0; // 53e705: pop esi
        R.eax = (0x1) | 0; // 53e706: mov eax, 1
        R.ebp = (R.pop()) | 0; // 53e70b: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e70c: add esp, 0x200
        return R.ret(0); // 53e712: ret 
      case 0x53e713:
        R.push((R.ebx >>> 0)); // 53e713: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 53e714: mov ebx, dword ptr [esp + 0x214]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 53e71b: cmp ebx, esi
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53e71d: mov esi, dword ptr [esp + 0x218]
        if (R.zf) { pc = 0x53e764; continue; } // 53e724: je 0x53e764
        pc = 0x53e726; continue;
      case 0x53e726:
        R.edi = ((R.ebx >>> 0)) | 0; // 53e726: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e728: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e72b: xor eax, eax
        R.str('repne scasb'); // 53e72d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e72f: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e731: dec ecx
        if (R.zf) { pc = 0x53e764; continue; } // 53e732: je 0x53e764
        pc = 0x53e734; continue;
      case 0x53e734:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e734: test esi, esi
        if (R.zf) { pc = 0x53e764; continue; } // 53e736: je 0x53e764
        pc = 0x53e738; continue;
      case 0x53e738:
        R.edi = ((R.esi >>> 0)) | 0; // 53e738: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e73a: or ecx, 0xffffffff
        R.str('repne scasb'); // 53e73d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e73f: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e741: dec ecx
        if (R.zf) { pc = 0x53e764; continue; } // 53e742: je 0x53e764
        pc = 0x53e744; continue;
      case 0x53e744:
        R.push((R.esi >>> 0)); // 53e744: push esi
        R.push((R.ebx >>> 0)); // 53e745: push ebx
        R.push(0x98f0b8); // 53e746: push 0x98f0b8
        R.push((R.ebp >>> 0)); // 53e74b: push ebp
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 53e74c: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53e751: add esp, 0x10
        R.eax = (0x1) | 0; // 53e754: mov eax, 1
        R.ebx = (R.pop()) | 0; // 53e759: pop ebx
        R.edi = (R.pop()) | 0; // 53e75a: pop edi
        R.esi = (R.pop()) | 0; // 53e75b: pop esi
        R.ebp = (R.pop()) | 0; // 53e75c: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e75d: add esp, 0x200
        return R.ret(0); // 53e763: ret 
      case 0x53e764:
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 53e764: mov edx, dword ptr [esp + 0x21c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e76b: test edx, edx
        if (R.zf) { pc = 0x53e77d; continue; } // 53e76d: je 0x53e77d
        pc = 0x53e76f; continue;
      case 0x53e76f:
        R.edi = ((R.edx >>> 0)) | 0; // 53e76f: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e771: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e774: xor eax, eax
        R.str('repne scasb'); // 53e776: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e778: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e77a: dec ecx
        if (!R.zf) { pc = 0x53e7a5; continue; } // 53e77b: jne 0x53e7a5
        pc = 0x53e77d; continue;
      case 0x53e77d:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e77d: test esi, esi
        if (R.zf) { pc = 0x53e793; continue; } // 53e77f: je 0x53e793
        pc = 0x53e781; continue;
      case 0x53e781:
        R.edi = ((R.esi >>> 0)) | 0; // 53e781: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e783: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e786: xor eax, eax
        R.str('repne scasb'); // 53e788: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e78a: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e78c: dec ecx
        if (R.zf) { pc = 0x53e793; continue; } // 53e78d: je 0x53e793
        pc = 0x53e78f; continue;
      case 0x53e78f:
        R.edi = ((R.esi >>> 0)) | 0; // 53e78f: mov edi, esi
        pc = 0x53e7e8; continue; // 53e791: jmp 0x53e7e8
      case 0x53e793:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e793: test edx, edx
        if (R.zf) { pc = 0x53e7d4; continue; } // 53e795: je 0x53e7d4
        pc = 0x53e797; continue;
      case 0x53e797:
        R.edi = ((R.edx >>> 0)) | 0; // 53e797: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e799: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e79c: xor eax, eax
        R.str('repne scasb'); // 53e79e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e7a0: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e7a2: dec ecx
        if (R.zf) { pc = 0x53e7d4; continue; } // 53e7a3: je 0x53e7d4
        pc = 0x53e7a5; continue;
      case 0x53e7a5:
        R.edi = ((R.edx >>> 0)) | 0; // 53e7a5: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e7a7: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e7aa: xor eax, eax
        R.ebx = (R.pop()) | 0; // 53e7ac: pop ebx
        R.str('repne scasb'); // 53e7ad: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e7af: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53e7b1: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 53e7b3: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53e7b5: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53e7b7: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53e7b9: shr ecx, 2
        R.str('rep movsd'); // 53e7bc: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 53e7be: mov ecx, eax
        R.eax = (0x1) | 0; // 53e7c0: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53e7c5: and ecx, 3
        R.str('rep movsb'); // 53e7c8: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 53e7ca: pop edi
        R.esi = (R.pop()) | 0; // 53e7cb: pop esi
        R.ebp = (R.pop()) | 0; // 53e7cc: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e7cd: add esp, 0x200
        return R.ret(0); // 53e7d3: ret 
      case 0x53e7d4:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 53e7d4: test ebx, ebx
        if (R.zf) { pc = 0x53e805; continue; } // 53e7d6: je 0x53e805
        pc = 0x53e7d8; continue;
      case 0x53e7d8:
        R.edi = ((R.ebx >>> 0)) | 0; // 53e7d8: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e7da: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e7dd: xor eax, eax
        R.str('repne scasb'); // 53e7df: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e7e1: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e7e3: dec ecx
        if (R.zf) { pc = 0x53e805; continue; } // 53e7e4: je 0x53e805
        pc = 0x53e7e6; continue;
      case 0x53e7e6:
        R.edi = ((R.ebx >>> 0)) | 0; // 53e7e6: mov edi, ebx
        pc = 0x53e7e8; continue;
      case 0x53e7e8:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e7e8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e7eb: xor eax, eax
        R.str('repne scasb'); // 53e7ed: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e7ef: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53e7f1: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 53e7f3: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53e7f5: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53e7f7: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53e7f9: shr ecx, 2
        R.str('rep movsd'); // 53e7fc: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53e7fe: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53e800: and ecx, 3
        R.str('rep movsb'); // 53e803: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53e805; continue;
      case 0x53e805:
        R.ebx = (R.pop()) | 0; // 53e805: pop ebx
        R.edi = (R.pop()) | 0; // 53e806: pop edi
        R.esi = (R.pop()) | 0; // 53e807: pop esi
        R.eax = (0x1) | 0; // 53e808: mov eax, 1
        R.ebp = (R.pop()) | 0; // 53e80d: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e80e: add esp, 0x200
        return R.ret(0); // 53e814: ret 
      case 0x53e815:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53e815: mov edx, dword ptr [esp + 0x218]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 53e81c: cmp edx, esi
        if (R.zf) { pc = 0x53e837; continue; } // 53e81e: je 0x53e837
        pc = 0x53e820; continue;
      case 0x53e820:
        R.edi = ((R.edx >>> 0)) | 0; // 53e820: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e822: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e825: xor eax, eax
        R.str('repne scasb'); // 53e827: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e829: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e82b: dec ecx
        if (R.zf) { pc = 0x53e837; continue; } // 53e82c: je 0x53e837
        pc = 0x53e82e; continue;
      case 0x53e82e:
        R.eax = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 53e82e: movsx eax, byte ptr [edx]
        R.push((R.eax >>> 0)); // 53e831: push eax
        pc = 0x53e8ba; continue; // 53e832: jmp 0x53e8ba
      case 0x53e837:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 53e837: mov esi, dword ptr [esp + 0x210]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 53e83e: mov edx, dword ptr [esp + 0x214]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e845: test esi, esi
        if (R.zf) { pc = 0x53e88c; continue; } // 53e847: je 0x53e88c
        pc = 0x53e849; continue;
      case 0x53e849:
        R.edi = ((R.esi >>> 0)) | 0; // 53e849: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e84b: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e84e: xor eax, eax
        R.str('repne scasb'); // 53e850: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e852: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e854: dec ecx
        if (R.zf) { pc = 0x53e88c; continue; } // 53e855: je 0x53e88c
        pc = 0x53e857; continue;
      case 0x53e857:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e857: test edx, edx
        if (R.zf) { pc = 0x53e8a4; continue; } // 53e859: je 0x53e8a4
        pc = 0x53e85b; continue;
      case 0x53e85b:
        R.edi = ((R.edx >>> 0)) | 0; // 53e85b: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e85d: or ecx, 0xffffffff
        R.str('repne scasb'); // 53e860: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e862: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e864: dec ecx
        if (R.zf) { pc = 0x53e88c; continue; } // 53e865: je 0x53e88c
        pc = 0x53e867; continue;
      case 0x53e867:
        R.ecx = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 53e867: movsx ecx, byte ptr [edx]
        R.edx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 53e86a: movsx edx, byte ptr [esi]
        R.push((R.ecx >>> 0)); // 53e86d: push ecx
        R.push((R.edx >>> 0)); // 53e86e: push edx
        R.push(0x9b7418); // 53e86f: push 0x9b7418
        R.push((R.ebp >>> 0)); // 53e874: push ebp
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 53e875: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53e87a: add esp, 0x10
        R.eax = (0x1) | 0; // 53e87d: mov eax, 1
        R.edi = (R.pop()) | 0; // 53e882: pop edi
        R.esi = (R.pop()) | 0; // 53e883: pop esi
        R.ebp = (R.pop()) | 0; // 53e884: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e885: add esp, 0x200
        return R.ret(0); // 53e88b: ret 
      case 0x53e88c:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53e88c: test edx, edx
        if (R.zf) { pc = 0x53e8a4; continue; } // 53e88e: je 0x53e8a4
        pc = 0x53e890; continue;
      case 0x53e890:
        R.edi = ((R.edx >>> 0)) | 0; // 53e890: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e892: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e895: xor eax, eax
        R.str('repne scasb'); // 53e897: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e899: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e89b: dec ecx
        if (R.zf) { pc = 0x53e8a4; continue; } // 53e89c: je 0x53e8a4
        pc = 0x53e89e; continue;
      case 0x53e89e:
        R.eax = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 53e89e: movsx eax, byte ptr [edx]
        R.push((R.eax >>> 0)); // 53e8a1: push eax
        pc = 0x53e8ba; continue; // 53e8a2: jmp 0x53e8ba
      case 0x53e8a4:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53e8a4: test esi, esi
        if (R.zf) { pc = 0x53e8c8; continue; } // 53e8a6: je 0x53e8c8
        pc = 0x53e8a8; continue;
      case 0x53e8a8:
        R.edi = ((R.esi >>> 0)) | 0; // 53e8a8: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53e8aa: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e8ad: xor eax, eax
        R.str('repne scasb'); // 53e8af: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53e8b1: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53e8b3: dec ecx
        if (R.zf) { pc = 0x53e8c8; continue; } // 53e8b4: je 0x53e8c8
        pc = 0x53e8b6; continue;
      case 0x53e8b6:
        R.ecx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 53e8b6: movsx ecx, byte ptr [esi]
        R.push((R.ecx >>> 0)); // 53e8b9: push ecx
        pc = 0x53e8ba; continue;
      case 0x53e8ba:
        R.push(0x99ec1c); // 53e8ba: push 0x99ec1c
        R.push((R.ebp >>> 0)); // 53e8bf: push ebp
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 53e8c0: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53e8c5: add esp, 0xc
        pc = 0x53e8c8; continue;
      case 0x53e8c8:
        R.edi = (R.pop()) | 0; // 53e8c8: pop edi
        R.esi = (R.pop()) | 0; // 53e8c9: pop esi
        R.eax = (0x1) | 0; // 53e8ca: mov eax, 1
        R.ebp = (R.pop()) | 0; // 53e8cf: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e8d0: add esp, 0x200
        return R.ret(0); // 53e8d6: ret 
      case 0x53e8d7:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 53e8d7: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 53e8db: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 53e8e2: push edx
        R.push((R.eax >>> 0)); // 53e8e3: push eax
        R.push((R.esi >>> 0)); // 53e8e4: push esi
        R.push((R.esi >>> 0)); // 53e8e5: push esi
        R.push(0x9b5ac8); // 53e8e6: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53e8eb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53e8f0: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 53e8f3: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 53e8f7: lea edx, [esp + 0x10c]
        R.push(0x3d78); // 53e8fe: push 0x3d78
        R.push((R.ecx >>> 0)); // 53e903: push ecx
        R.push((R.edx >>> 0)); // 53e904: push edx
        pc = 0x53e935; continue; // 53e905: jmp 0x53e935
      case 0x53e907:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 53e907: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 53e90e: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 53e912: push eax
        R.push((R.ecx >>> 0)); // 53e913: push ecx
        R.push((R.esi >>> 0)); // 53e914: push esi
        R.push((R.esi >>> 0)); // 53e915: push esi
        R.push(0x9b5ac8); // 53e916: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53e91b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53e920: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 53e923: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 53e92a: lea eax, [esp + 0xc]
        R.push(0x3d0a); // 53e92e: push 0x3d0a
        R.push((R.edx >>> 0)); // 53e933: push edx
        R.push((R.eax >>> 0)); // 53e934: push eax
        pc = 0x53e935; continue;
      case 0x53e935:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53e935: call 0x90d130
        R.push((R.eax >>> 0)); // 53e93a: push eax
        R.push(0x9870e8); // 53e93b: push 0x9870e8
        R.push(0xae24d0); // 53e940: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53e945: call 0x944c9f
        R.push((R.esi >>> 0)); // 53e94a: push esi
        R.push(0xae24d0); // 53e94b: push 0xae24d0
        R.push(0x9870e0); // 53e950: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53e955: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 53e95a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 53e95d: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e963: xor eax, eax
        R.edi = (R.pop()) | 0; // 53e965: pop edi
        R.esi = (R.pop()) | 0; // 53e966: pop esi
        R.ebp = (R.pop()) | 0; // 53e967: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53e968: add esp, 0x200
        return R.ret(0); // 53e96e: ret 
      default: throw new Error(`f_53e2e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
