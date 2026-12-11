// 0x775070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 6a3770=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_775070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x775070;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x775070:
        R.push((R.ecx >>> 0)); // 775070: push ecx
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 775071: mov eax, dword ptr [0xae2350]
        R.push((R.esi >>> 0)); // 775076: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 775077: xor esi, esi
        R.push((R.edi >>> 0)); // 775079: push edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77507a: test eax, eax
        R.edi = ((R.ecx >>> 0)) | 0; // 77507c: mov edi, ecx
        if (R.cLE) { pc = 0x7751da; continue; } // 77507e: jle 0x7751da
        pc = 0x775084; continue;
      case 0x775084:
        R.push((R.ebx >>> 0)); // 775084: push ebx
        R.push((R.ebp >>> 0)); // 775085: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 775086: xor ebp, ebp
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 775088: xor edx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 77508a: mov dword ptr [esp + 0x10], edx
        pc = 0x77508e; continue;
      case 0x77508e:
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 77508e: mov eax, dword ptr [0xae23a8]
        R.ecx = (R.m.u32(((R.eax + R.ebp + 0x71) | 0) >>> 0)) | 0; // 775093: mov ecx, dword ptr [eax + ebp + 0x71]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 775097: mov eax, dword ptr [esp + 0x18]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 77509b: cmp ecx, eax
        if (!R.zf) { pc = 0x7751b9; continue; } // 77509d: jne 0x7751b9
        pc = 0x7750a3; continue;
      case 0x7750a3:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7750a3: mov eax, dword ptr [edi + 4]
        R.edx = (((R.edx + R.eax + 0x4) | 0)) | 0; // 7750a6: lea edx, [edx + eax + 4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7750aa: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7750ac: cmp eax, -1
        if (R.zf) { pc = 0x775106; continue; } // 7750af: je 0x775106
        pc = 0x7750b1; continue;
      case 0x7750b1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7750b1: mov cl, byte ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7750b5: test cl, cl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7750b7: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7750ba: lea ecx, [ecx + ecx*8]
        if (!R.zf) { pc = 0x7750d3; continue; } // 7750bd: jne 0x7750d3
        pc = 0x7750bf; continue;
      case 0x7750bf:
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 7750bf: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7750c2: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7750c4: mov eax, dword ptr [0xae23d0]
        R.ebx = (R.m.u32(((R.ecx + R.eax + 0x59) | 0) >>> 0)) | 0; // 7750c9: mov ebx, dword ptr [ecx + eax + 0x59]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7750cd: test ebx, ebx
        if (!R.zf) { pc = 0x775106; continue; } // 7750cf: jne 0x775106
        pc = 0x7750d1; continue;
      case 0x7750d1:
        pc = 0x775100; continue; // 7750d1: jmp 0x775100
      case 0x7750d3:
        R.ebx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 7750d3: mov ebx, dword ptr [0x9cfa10]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 7750d9: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7750dc: sub ecx, eax
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 7750de: mov eax, dword ptr [0x9cfa10]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 7750e3: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7750e6: add eax, ebx
        R.ebx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 7750e8: mov ebx, dword ptr [0xae23a4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7750ee: lea eax, [eax + eax*2]
        R.eax = (((R.ebx + R.eax * 2) | 0)) | 0; // 7750f1: lea eax, [ebx + eax*2]
        R.ebx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7750f4: mov ebx, dword ptr [0xae23d0]
        R.sub(R.m.u32(((R.ecx + R.ebx + 0x59) | 0) >>> 0), (R.eax >>> 0), 32); // 7750fa: cmp dword ptr [ecx + ebx + 0x59], eax
        if (!R.zf) { pc = 0x775106; continue; } // 7750fe: jne 0x775106
        pc = 0x775100; continue;
      case 0x775100:
        R.m.w32(((R.edx) | 0) >>> 0, 0xffffffff); // 775100: mov dword ptr [edx], 0xffffffff
        pc = 0x775106; continue;
      case 0x775106:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 775106: mov ecx, dword ptr [edi + 8]
        R.eax = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 775109: mov eax, dword ptr [ecx + esi*4]
        R.edx = (((R.ecx + R.esi * 4) | 0)) | 0; // 77510c: lea edx, [ecx + esi*4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 77510f: cmp eax, -1
        if (R.zf) { pc = 0x775169; continue; } // 775112: je 0x775169
        pc = 0x775114; continue;
      case 0x775114:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775114: mov cl, byte ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 775118: test cl, cl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 77511a: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 77511d: lea ecx, [ecx + ecx*8]
        if (!R.zf) { pc = 0x775136; continue; } // 775120: jne 0x775136
        pc = 0x775122; continue;
      case 0x775122:
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 775122: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 775125: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 775127: mov eax, dword ptr [0xae23d0]
        R.ebx = (R.m.u32(((R.ecx + R.eax + 0x59) | 0) >>> 0)) | 0; // 77512c: mov ebx, dword ptr [ecx + eax + 0x59]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 775130: test ebx, ebx
        if (!R.zf) { pc = 0x775169; continue; } // 775132: jne 0x775169
        pc = 0x775134; continue;
      case 0x775134:
        pc = 0x775163; continue; // 775134: jmp 0x775163
      case 0x775136:
        R.ebx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 775136: mov ebx, dword ptr [0x9cfa10]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 77513c: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 77513f: sub ecx, eax
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 775141: mov eax, dword ptr [0x9cfa10]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 775146: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 775149: add eax, ebx
        R.ebx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 77514b: mov ebx, dword ptr [0xae23a4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 775151: lea eax, [eax + eax*2]
        R.eax = (((R.ebx + R.eax * 2) | 0)) | 0; // 775154: lea eax, [ebx + eax*2]
        R.ebx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 775157: mov ebx, dword ptr [0xae23d0]
        R.sub(R.m.u32(((R.ecx + R.ebx + 0x59) | 0) >>> 0), (R.eax >>> 0), 32); // 77515d: cmp dword ptr [ecx + ebx + 0x59], eax
        if (!R.zf) { pc = 0x775169; continue; } // 775161: jne 0x775169
        pc = 0x775163; continue;
      case 0x775163:
        R.m.w32(((R.edx) | 0) >>> 0, 0xffffffff); // 775163: mov dword ptr [edx], 0xffffffff
        pc = 0x775169; continue;
      case 0x775169:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 775169: mov ecx, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 77516c: mov ecx, dword ptr [ecx + esi*4]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 77516f: cmp ecx, -1
        if (R.zf) { pc = 0x7751b9; continue; } // 775172: je 0x7751b9
        pc = 0x775174; continue;
      case 0x775174:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 775174: mov edx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 775177: mov eax, dword ptr [esp + 0x10]
        R.eax = (((R.eax + R.edx + 0x4) | 0)) | 0; // 77517b: lea eax, [eax + edx + 4]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xffffffff, 32); // 77517f: cmp dword ptr [eax], -1
        if (!R.zf) { pc = 0x7751b9; continue; } // 775182: jne 0x7751b9
        pc = 0x775184; continue;
      case 0x775184:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 775184: mov dword ptr [eax], ecx
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 775186: mov ecx, dword ptr [edi + 8]
        R.m.w32(((R.ecx + R.esi * 4) | 0) >>> 0, 0xffffffff); // 775189: mov dword ptr [ecx + esi*4], 0xffffffff
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 775190: mov eax, dword ptr [0xb67a44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775195: test eax, eax
        if (R.zf) { pc = 0x7751b9; continue; } // 775197: je 0x7751b9
        pc = 0x775199; continue;
      case 0x775199:
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 775199: mov edx, dword ptr [0xae23a8]
        R.push(0x1); // 77519f: push 1
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 7751a1: lea eax, [edx + ebp]
        R.push((R.eax >>> 0)); // 7751a4: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 7751a5: call 0x53b3d0
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7751aa: mov ecx, dword ptr [0xb67a44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7751b0: add esp, 4
        R.push((R.eax >>> 0)); // 7751b3: push eax
        R.call(0x6a3770, { n: 2, thisEcx: true, calleeClean: true }); // 7751b4: call 0x6a3770
        pc = 0x7751b9; continue;
      case 0x7751b9:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7751b9: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7751bd: mov eax, dword ptr [0xae2350]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7751c2: inc esi
        R.edx = (R.add((R.edx >>> 0), 0x6e, 32)) | 0; // 7751c3: add edx, 0x6e
        R.ebp = (R.add((R.ebp >>> 0), 0x122, 32)) | 0; // 7751c6: add ebp, 0x122
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7751cc: cmp esi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7751ce: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x77508e; continue; } // 7751d2: jl 0x77508e
        pc = 0x7751d8; continue;
      case 0x7751d8:
        R.ebp = (R.pop()) | 0; // 7751d8: pop ebp
        R.ebx = (R.pop()) | 0; // 7751d9: pop ebx
        pc = 0x7751da; continue;
      case 0x7751da:
        R.edi = (R.pop()) | 0; // 7751da: pop edi
        R.esi = (R.pop()) | 0; // 7751db: pop esi
        R.ecx = (R.pop()) | 0; // 7751dc: pop ecx
        return R.ret(2); // 7751dd: ret 8
      default: throw new Error(`f_775070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
