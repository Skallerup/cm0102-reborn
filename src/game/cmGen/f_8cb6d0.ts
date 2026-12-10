// 0x8cb6d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53bd10=6, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_8cb7f8_1u = [0x0, 0x3, 0x0, 0x0, 0x0, 0x3, 0x3, 0x1, 0x3, 0x2, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0x0, 0x2, 0x0, 0x0, 0x56, 0x8b, 0xf1, 0x8b, 0x86, 0x66, 0x8, 0x0, 0x0, 0x8b, 0x8e, 0x6a, 0x8, 0x0, 0x0, 0x3b, 0xc1, 0xf, 0x85, 0xd3, 0x0, 0x0, 0x0, 0x8b, 0x8e, 0x62, 0x8, 0x0, 0x0, 0x83, 0xc0, 0x64, 0x85, 0xc9, 0x89, 0x86, 0x66, 0x8, 0x0, 0x0, 0x75, 0x11, 0x8d, 0xc, 0xc0, 0x8d, 0x14, 0x88, 0x52, 0xe8, 0xfa, 0x95, 0x7, 0x0, 0x83, 0xc4, 0x4, 0xeb, 0x10, 0x8d, 0x14, 0xc0, 0x8d, 0x4, 0x90, 0x50, 0x51, 0xe8, 0x9, 0x9e, 0x7, 0x0, 0x83, 0xc4, 0x8, 0x85, 0xc0, 0x89, 0x86, 0x62, 0x8, 0x0, 0x0, 0xf, 0x85, 0x91, 0x0, 0x0, 0x0, 0x8d, 0x4c, 0x24, 0x4, 0x8d, 0x94, 0x24, 0x4, 0x1, 0x0, 0x0, 0x51, 0x52, 0x6a, 0x0, 0x6a, 0x0, 0x68, 0x14, 0xd5, 0xa8, 0x0, 0xe8, 0x75, 0x94, 0x7, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x44, 0x24, 0x4, 0x8d, 0x8c, 0x24, 0x4, 0x1, 0x0, 0x0, 0x68, 0x34, 0xec, 0xa8, 0x0, 0x68, 0x94, 0x27, 0x0, 0x0, 0x50, 0x51, 0xe8, 0x87, 0x18, 0x4, 0x0, 0x50, 0x68, 0x20, 0x81, 0x9a, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0xe6, 0x93, 0x7, 0x0, 0x83, 0xc4, 0x1c, 0x68, 0x8, 0x81, 0x9a, 0x0, 0x68, 0xbc, 0x28, 0xae, 0x0, 0xe8, 0x15, 0x3c, 0xda, 0xff, 0x83, 0xc4, 0x8, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xf8, 0x7f, 0x9a, 0x0, 0x68, 0xc4, 0x26, 0xae, 0x0, 0xe8, 0xfe, 0x3b, 0xda, 0xff, 0x6a, 0x0, 0x68, 0xc4, 0x26, 0xae, 0x0, 0x68, 0xbc, 0x28, 0xae, 0x0, 0xe8, 0x9d, 0xc9, 0xd1, 0xff, 0x83, 0xc4, 0x18, 0x5e, 0x81];

export function f_8cb6d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cb6d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cb6d0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8cb6d0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 8cb6d6: push ebx
        R.push((R.ebp >>> 0)); // 8cb6d7: push ebp
        R.push((R.esi >>> 0)); // 8cb6d8: push esi
        R.push((R.edi >>> 0)); // 8cb6d9: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 8cb6da: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8cb6e1: test edi, edi
        if (!R.zf) { pc = 0x8cb74e; continue; } // 8cb6e3: jne 0x8cb74e
        pc = 0x8cb6e5; continue;
      case 0x8cb6e5:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8cb6e5: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 8cb6e9: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 8cb6f0: push eax
        R.push((R.ecx >>> 0)); // 8cb6f1: push ecx
        R.push((R.edi >>> 0)); // 8cb6f2: push edi
        R.push((R.edi >>> 0)); // 8cb6f3: push edi
        R.push(0xa8d514); // 8cb6f4: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cb6f9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cb6fe: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8cb701: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 8cb705: lea eax, [esp + 0x110]
        R.push(0x274e); // 8cb70c: push 0x274e
        R.push((R.edx >>> 0)); // 8cb711: push edx
        R.push((R.eax >>> 0)); // 8cb712: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cb713: call 0x90d130
        R.push((R.eax >>> 0)); // 8cb718: push eax
        R.push(0x9870e8); // 8cb719: push 0x9870e8
        R.push(0xae24d0); // 8cb71e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8cb723: call 0x944c9f
        R.push((R.edi >>> 0)); // 8cb728: push edi
        R.push(0xae24d0); // 8cb729: push 0xae24d0
        R.push(0x9870e0); // 8cb72e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8cb733: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8cb738: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 8cb73b: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 8cb741: pop edi
        R.esi = (R.pop()) | 0; // 8cb742: pop esi
        R.ebp = (R.pop()) | 0; // 8cb743: pop ebp
        R.ebx = (R.pop()) | 0; // 8cb744: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cb745: add esp, 0x200
        return R.ret(2); // 8cb74b: ret 8
      case 0x8cb74e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb74e: mov dl, byte ptr [esp + 0x218]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cb755: movsx eax, dl
        R.eax = (R.add((R.eax >>> 0), 0xfffffffa, 32)) | 0; // 8cb758: add eax, -6
        R.sub((R.eax >>> 0), 0x9, 32); // 8cb75b: cmp eax, 9
        if (!R.cBE) { pc = 0x8cb7da; continue; } // 8cb75e: ja 0x8cb7da
        pc = 0x8cb760; continue;
      case 0x8cb760:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8cb760: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_8cb7f8_1u, 0x8cb7f8, 1, ((R.eax + 0x8cb7f8) | 0))) & 0xff) << 0)) | 0; // 8cb762: mov cl, byte ptr [eax + 0x8cb7f8]
        pc = [0x8cb77c, 0x8cb773, 0x8cb76f, 0x8cb7da][R.ecx >>> 0]; continue; // 8cb768: jmp dword ptr [ecx*4 + 0x8cb7e8]
      case 0x8cb76f:
        R.edx = ((R.edx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 8cb76f: mov dl, 8
        pc = 0x8cb775; continue; // 8cb771: jmp 0x8cb775
      case 0x8cb773:
        R.edx = ((R.edx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 8cb773: mov dl, 6
        pc = 0x8cb775; continue;
      case 0x8cb775:
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cb775: mov byte ptr [esp + 0x218], dl
        pc = 0x8cb77c; continue;
      case 0x8cb77c:
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8cb77c: mov esi, dword ptr [0xae2364]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cb782: mov eax, dword ptr [0xae23bc]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8cb787: xor ecx, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cb789: test esi, esi
        if (R.cLE) { pc = 0x8cb7da; continue; } // 8cb78b: jle 0x8cb7da
        pc = 0x8cb78d; continue;
      case 0x8cb78d:
        R.ebx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 8cb78d: mov ebx, dword ptr [eax + 0x39]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8cb790: test ebx, ebx
        if (!R.zf) { pc = 0x8cb7aa; continue; } // 8cb792: jne 0x8cb7aa
        pc = 0x8cb794; continue;
      case 0x8cb794:
        R.sub(R.m.u8(((R.eax + 0x3d) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 8cb794: cmp byte ptr [eax + 0x3d], dl
        if (!R.zf) { pc = 0x8cb7aa; continue; } // 8cb797: jne 0x8cb7aa
        pc = 0x8cb799; continue;
      case 0x8cb799:
        R.ebx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 8cb799: mov ebx, dword ptr [eax + 0x69]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8cb79c: test ebx, ebx
        if (R.zf) { pc = 0x8cb7aa; continue; } // 8cb79e: je 0x8cb7aa
        pc = 0x8cb7a0; continue;
      case 0x8cb7a0:
        R.ebx = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 8cb7a0: mov ebx, dword ptr [eax + 0x1a]
        R.ebp = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 8cb7a3: mov ebp, dword ptr [edi + 0x53]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 8cb7a6: cmp ebx, ebp
        if (R.zf) { pc = 0x8cb7bf; continue; } // 8cb7a8: je 0x8cb7bf
        pc = 0x8cb7aa; continue;
      case 0x8cb7aa:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8cb7aa: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 8cb7ab: add eax, 0x6e
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 8cb7ae: cmp ecx, esi
        if (R.cL) { pc = 0x8cb78d; continue; } // 8cb7b0: jl 0x8cb78d
        pc = 0x8cb7b2; continue;
      case 0x8cb7b2:
        R.edi = (R.pop()) | 0; // 8cb7b2: pop edi
        R.esi = (R.pop()) | 0; // 8cb7b3: pop esi
        R.ebp = (R.pop()) | 0; // 8cb7b4: pop ebp
        R.ebx = (R.pop()) | 0; // 8cb7b5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cb7b6: add esp, 0x200
        return R.ret(2); // 8cb7bc: ret 8
      case 0x8cb7bf:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 8cb7bf: mov edx, dword ptr [esp + 0x218]
        R.push(0x0); // 8cb7c6: push 0
        R.push(0x1); // 8cb7c8: push 1
        R.push(0xae2c90); // 8cb7ca: push 0xae2c90
        R.push((R.edx >>> 0)); // 8cb7cf: push edx
        R.push((R.eax >>> 0)); // 8cb7d0: push eax
        R.push((R.edi >>> 0)); // 8cb7d1: push edi
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 8cb7d2: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8cb7d7: add esp, 0x18
        pc = 0x8cb7da; continue;
      case 0x8cb7da:
        R.edi = (R.pop()) | 0; // 8cb7da: pop edi
        R.esi = (R.pop()) | 0; // 8cb7db: pop esi
        R.ebp = (R.pop()) | 0; // 8cb7dc: pop ebp
        R.ebx = (R.pop()) | 0; // 8cb7dd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8cb7de: add esp, 0x200
        return R.ret(2); // 8cb7e4: ret 8
      default: throw new Error(`f_8cb6d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
