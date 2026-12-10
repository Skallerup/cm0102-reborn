// 0x7ff270 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ff270(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ff270;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7ff270:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7ff270: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7ff276: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 7ff277: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 7ff279: push ebp
        R.push((R.esi >>> 0)); // 7ff27a: push esi
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ff27b: movsx eax, word ptr [ebx + 0x382a]
        R.push((R.edi >>> 0)); // 7ff282: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7ff283: xor edi, edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ff285: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7ff288: shl eax, 8
        R.eax = (R.m.u32(((R.eax + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7ff28b: mov eax, dword ptr [eax + ebx + 0x7e2]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7ff292: cmp eax, edi
        if (!R.zf) { pc = 0x7ff303; continue; } // 7ff294: jne 0x7ff303
        pc = 0x7ff296; continue;
      case 0x7ff296:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7ff296: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7ff29a: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 7ff2a1: push ecx
        R.push((R.edx >>> 0)); // 7ff2a2: push edx
        R.push((R.edi >>> 0)); // 7ff2a3: push edi
        R.push((R.edi >>> 0)); // 7ff2a4: push edi
        R.push(0xa7ddbc); // 7ff2a5: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ff2aa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ff2af: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7ff2b2: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7ff2b6: lea ecx, [esp + 0x110]
        R.push(0x6da); // 7ff2bd: push 0x6da
        R.push((R.eax >>> 0)); // 7ff2c2: push eax
        R.push((R.ecx >>> 0)); // 7ff2c3: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ff2c4: call 0x90d130
        R.push((R.eax >>> 0)); // 7ff2c9: push eax
        R.push(0x9870e8); // 7ff2ca: push 0x9870e8
        R.push(0xae24d0); // 7ff2cf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ff2d4: call 0x944c9f
        R.push((R.edi >>> 0)); // 7ff2d9: push edi
        R.push(0xae24d0); // 7ff2da: push 0xae24d0
        R.push(0x9870e0); // 7ff2df: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ff2e4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ff2e9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7ff2ec: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7ff2f2: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7ff2f7: call 0x5a8f60
        R.push(0xffffffff); // 7ff2fc: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7ff2fe: call 0x945934
        pc = 0x7ff303; continue;
      case 0x7ff303:
        R.ebp = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7ff303: mov ebp, dword ptr [esp + 0x214]
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 7ff30a: cmp ebp, edi
        if (R.cL) { pc = 0x7ff494; continue; } // 7ff30c: jl 0x7ff494
        pc = 0x7ff312; continue;
      case 0x7ff312:
        R.sub((R.ebp >>> 0), 0x3b, 32); // 7ff312: cmp ebp, 0x3b
        if (!R.cLE) { pc = 0x7ff494; continue; } // 7ff315: jg 0x7ff494
        pc = 0x7ff31b; continue;
      case 0x7ff31b:
        R.sub(R.m.u32(((R.eax + R.ebp * 8 + 0x18) | 0) >>> 0), (R.edi >>> 0), 32); // 7ff31b: cmp dword ptr [eax + ebp*8 + 0x18], edi
        if (R.zf) { pc = 0x7ff346; continue; } // 7ff31f: je 0x7ff346
        pc = 0x7ff321; continue;
      case 0x7ff321:
        R.edx = (R.m.u32(((R.eax + R.ebp * 8 + 0x14) | 0) >>> 0)) | 0; // 7ff321: mov edx, dword ptr [eax + ebp*8 + 0x14]
        R.push((R.edx >>> 0)); // 7ff325: push edx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7ff326: call 0x944c94
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ff32b: movsx eax, word ptr [ebx + 0x382a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ff332: add esp, 4
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ff335: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7ff338: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7ff33b: mov ecx, dword ptr [eax + ebx + 0x7e2]
        R.m.w32(((R.ecx + R.ebp * 8 + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 7ff342: mov dword ptr [ecx + ebp*8 + 0x18], edi
        pc = 0x7ff346; continue;
      case 0x7ff346:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7ff346: mov esi, dword ptr [esp + 0x218]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 7ff34d: cmp esi, edi
        if (R.zf) { pc = 0x7ff457; continue; } // 7ff34f: je 0x7ff457
        pc = 0x7ff355; continue;
      case 0x7ff355:
        R.sub(R.m.u32(((R.esp + 0x21c) | 0) >>> 0), (R.edi >>> 0), 32); // 7ff355: cmp dword ptr [esp + 0x21c], edi
        if (R.zf) { pc = 0x7ff457; continue; } // 7ff35c: je 0x7ff457
        pc = 0x7ff362; continue;
      case 0x7ff362:
        R.edi = ((R.esi >>> 0)) | 0; // 7ff362: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7ff364: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ff367: xor eax, eax
        R.str('repne scasb'); // 7ff369: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7ff36b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7ff36d: dec ecx
        R.edi = ((R.ecx >>> 0)) | 0; // 7ff36e: mov edi, ecx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7ff370: inc edi
        R.push((R.edi >>> 0)); // 7ff371: push edi
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7ff372: call 0x944cf1
        R.ecx = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ff377: movsx ecx, word ptr [ebx + 0x382a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ff37e: add esp, 4
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7ff381: lea edx, [ecx + ecx*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7ff384: shl edx, 8
        R.ecx = (R.m.u32(((R.edx + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7ff387: mov ecx, dword ptr [edx + ebx + 0x7e2]
        R.m.w32(((R.ecx + R.ebp * 8 + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7ff38e: mov dword ptr [ecx + ebp*8 + 0x14], eax
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ff392: movsx eax, word ptr [ebx + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7ff399: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7ff39c: shl edx, 8
        R.eax = (R.m.u32(((R.edx + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7ff39f: mov eax, dword ptr [edx + ebx + 0x7e2]
        R.eax = (R.m.u32(((R.eax + R.ebp * 8 + 0x14) | 0) >>> 0)) | 0; // 7ff3a6: mov eax, dword ptr [eax + ebp*8 + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ff3aa: test eax, eax
        if (!R.zf) { pc = 0x7ff41c; continue; } // 7ff3ac: jne 0x7ff41c
        pc = 0x7ff3ae; continue;
      case 0x7ff3ae:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7ff3ae: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7ff3b5: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 7ff3b9: push ecx
        R.push((R.edx >>> 0)); // 7ff3ba: push edx
        R.push((R.eax >>> 0)); // 7ff3bb: push eax
        R.push((R.eax >>> 0)); // 7ff3bc: push eax
        R.push(0xa7ddbc); // 7ff3bd: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ff3c2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ff3c7: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7ff3ca: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7ff3d1: lea ecx, [esp + 0x10]
        R.push(0x6f7); // 7ff3d5: push 0x6f7
        R.push((R.eax >>> 0)); // 7ff3da: push eax
        R.push((R.ecx >>> 0)); // 7ff3db: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ff3dc: call 0x90d130
        R.push((R.eax >>> 0)); // 7ff3e1: push eax
        R.push(0x9870e8); // 7ff3e2: push 0x9870e8
        R.push(0xae24d0); // 7ff3e7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ff3ec: call 0x944c9f
        R.push(0x0); // 7ff3f1: push 0
        R.push(0xae24d0); // 7ff3f3: push 0xae24d0
        R.push(0x9870e0); // 7ff3f8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ff3fd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ff402: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7ff405: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 7ff40f: pop edi
        R.esi = (R.pop()) | 0; // 7ff410: pop esi
        R.ebp = (R.pop()) | 0; // 7ff411: pop ebp
        R.ebx = (R.pop()) | 0; // 7ff412: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ff413: add esp, 0x200
        return R.ret(3); // 7ff419: ret 0xc
      case 0x7ff41c:
        R.ecx = ((R.edi >>> 0)) | 0; // 7ff41c: mov ecx, edi
        R.edi = ((R.eax >>> 0)) | 0; // 7ff41e: mov edi, eax
        R.edx = ((R.ecx >>> 0)) | 0; // 7ff420: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7ff422: shr ecx, 2
        R.str('rep movsd'); // 7ff425: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7ff427: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7ff429: and ecx, 3
        R.str('rep movsb'); // 7ff42c: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ff42e: movsx eax, word ptr [ebx + 0x382a]
        R.edi = (R.pop()) | 0; // 7ff435: pop edi
        R.esi = (R.pop()) | 0; // 7ff436: pop esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ff437: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7ff43a: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7ff43d: mov ecx, dword ptr [eax + ebx + 0x7e2]
        R.m.w32(((R.ecx + R.ebp * 8 + 0x18) | 0) >>> 0, 0x1); // 7ff444: mov dword ptr [ecx + ebp*8 + 0x18], 1
        R.ebp = (R.pop()) | 0; // 7ff44c: pop ebp
        R.ebx = (R.pop()) | 0; // 7ff44d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ff44e: add esp, 0x200
        return R.ret(3); // 7ff454: ret 0xc
      case 0x7ff457:
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ff457: movsx eax, word ptr [ebx + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7ff45e: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 7ff461: shl edx, 8
        R.eax = (R.m.u32(((R.edx + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7ff464: mov eax, dword ptr [edx + ebx + 0x7e2]
        R.m.w32(((R.eax + R.ebp * 8 + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7ff46b: mov dword ptr [eax + ebp*8 + 0x14], esi
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ff46f: movsx eax, word ptr [ebx + 0x382a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7ff476: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7ff479: shl ecx, 8
        R.edx = (R.m.u32(((R.ecx + R.ebx + 0x7e2) | 0) >>> 0)) | 0; // 7ff47c: mov edx, dword ptr [ecx + ebx + 0x7e2]
        R.m.w32(((R.edx + R.ebp * 8 + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 7ff483: mov dword ptr [edx + ebp*8 + 0x18], edi
        R.edi = (R.pop()) | 0; // 7ff487: pop edi
        R.esi = (R.pop()) | 0; // 7ff488: pop esi
        R.ebp = (R.pop()) | 0; // 7ff489: pop ebp
        R.ebx = (R.pop()) | 0; // 7ff48a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ff48b: add esp, 0x200
        return R.ret(3); // 7ff491: ret 0xc
      case 0x7ff494:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7ff494: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7ff49b: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7ff49f: push eax
        R.push((R.ecx >>> 0)); // 7ff4a0: push ecx
        R.push((R.edi >>> 0)); // 7ff4a1: push edi
        R.push((R.edi >>> 0)); // 7ff4a2: push edi
        R.push(0xa7ddbc); // 7ff4a3: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ff4a8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ff4ad: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7ff4b0: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7ff4b7: lea eax, [esp + 0x10]
        R.push(0x6e0); // 7ff4bb: push 0x6e0
        R.push((R.edx >>> 0)); // 7ff4c0: push edx
        R.push((R.eax >>> 0)); // 7ff4c1: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ff4c2: call 0x90d130
        R.push((R.eax >>> 0)); // 7ff4c7: push eax
        R.push(0x9870e8); // 7ff4c8: push 0x9870e8
        R.push(0xae24d0); // 7ff4cd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ff4d2: call 0x944c9f
        R.push((R.edi >>> 0)); // 7ff4d7: push edi
        R.push(0xae24d0); // 7ff4d8: push 0xae24d0
        R.push(0x9870e0); // 7ff4dd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ff4e2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ff4e7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7ff4ea: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 7ff4f0: pop edi
        R.esi = (R.pop()) | 0; // 7ff4f1: pop esi
        R.ebp = (R.pop()) | 0; // 7ff4f2: pop ebp
        R.ebx = (R.pop()) | 0; // 7ff4f3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ff4f4: add esp, 0x200
        return R.ret(3); // 7ff4fa: ret 0xc
      default: throw new Error(`f_7ff270: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
