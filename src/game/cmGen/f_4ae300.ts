// 0x4ae300 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 54a110=0t, 5a53c0=0, 944c94=1, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ae300(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ae300;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4ae300:
        R.eax = (0) | 0; // 4ae300: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4ae306: push -1
        R.push(0x9568c8); // 4ae308: push 0x9568c8
        R.push((R.eax >>> 0)); // 4ae30d: push eax
        /* fs */ // 4ae30e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 4ae315: sub esp, 8
        R.push((R.ebx >>> 0)); // 4ae318: push ebx
        R.push((R.ebp >>> 0)); // 4ae319: push ebp
        R.push((R.esi >>> 0)); // 4ae31a: push esi
        R.push((R.edi >>> 0)); // 4ae31b: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4ae31c: mov edi, ecx
        R.eax = (R.m.u32(((R.edi + 0x502) | 0) >>> 0)) | 0; // 4ae31e: mov eax, dword ptr [edi + 0x502]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae324: mov bl, byte ptr [eax + 0x30]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 4ae327: cmp bl, 0xff
        if (R.cL) { pc = 0x4ae4ac; continue; } // 4ae32a: jl 0x4ae4ac
        pc = 0x4ae330; continue;
      case 0x4ae330:
        if (!R.zf) { pc = 0x4ae33a; continue; } // 4ae330: jne 0x4ae33a
        pc = 0x4ae332; continue;
      case 0x4ae332:
        R.ebp = (R.m.u32(((R.edi + 0x502) | 0) >>> 0)) | 0; // 4ae332: mov ebp, dword ptr [edi + 0x502]
        pc = 0x4ae349; continue; // 4ae338: jmp 0x4ae349
      case 0x4ae33a:
        R.edx = (R.m.u32(((R.edi + 0x502) | 0) >>> 0)) | 0; // 4ae33a: mov edx, dword ptr [edi + 0x502]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4ae340: movsx ecx, bl
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 4ae343: mov eax, dword ptr [edx + 0xc]
        R.ebp = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 4ae346: mov ebp, dword ptr [eax + ecx*4]
        pc = 0x4ae349; continue;
      case 0x4ae349:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4ae349: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4ae34d: mov edx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 4ae350: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 4ae351: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x80) | 0) >>> 0)); // 4ae353: call dword ptr [edx + 0x80]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ae359: test eax, eax
        if (!R.zf) { pc = 0x4ae369; continue; } // 4ae35b: jne 0x4ae369
        pc = 0x4ae35d; continue;
      case 0x4ae35d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 4ae35d: dec bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 4ae35f: cmp bl, 0xff
        if (!R.cL) { pc = 0x4ae330; continue; } // 4ae362: jge 0x4ae330
        pc = 0x4ae364; continue;
      case 0x4ae364:
        pc = 0x4ae4ac; continue; // 4ae364: jmp 0x4ae4ac
      case 0x4ae369:
        R.push(0x76); // 4ae369: push 0x76
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4ae36b: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 4ae370: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ae372: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 4ae375: mov dword ptr [esp + 0x10], esi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ae379: test esi, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 4ae37b: mov dword ptr [esp + 0x20], 0
        if (R.zf) { pc = 0x4ae40a; continue; } // 4ae383: je 0x4ae40a
        pc = 0x4ae389; continue;
      case 0x4ae389:
        R.ebx = (((R.esi + 0x19) | 0)) | 0; // 4ae389: lea ebx, [esi + 0x19]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 4ae38c: mov dword ptr [esp + 0x14], ebx
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 4ae390: lea ecx, [ebx + 4]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4ae393: call 0x54a110
        R.ecx = (((R.ebx + 0xc) | 0)) | 0; // 4ae398: lea ecx, [ebx + 0xc]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x1); // 4ae39b: mov byte ptr [esp + 0x20], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4ae3a0: call 0x54a110
        R.ebx = (((R.esi + 0x2d) | 0)) | 0; // 4ae3a5: lea ebx, [esi + 0x2d]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x2); // 4ae3a8: mov byte ptr [esp + 0x20], 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 4ae3ad: mov dword ptr [esp + 0x14], ebx
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 4ae3b1: lea ecx, [ebx + 4]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4ae3b4: call 0x54a110
        R.ecx = (((R.ebx + 0xc) | 0)) | 0; // 4ae3b9: lea ecx, [ebx + 0xc]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x3); // 4ae3bc: mov byte ptr [esp + 0x20], 3
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4ae3c1: call 0x54a110
        R.ebx = (((R.esi + 0x41) | 0)) | 0; // 4ae3c6: lea ebx, [esi + 0x41]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x4); // 4ae3c9: mov byte ptr [esp + 0x20], 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 4ae3ce: mov dword ptr [esp + 0x14], ebx
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 4ae3d2: lea ecx, [ebx + 4]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4ae3d5: call 0x54a110
        R.ecx = (((R.ebx + 0xc) | 0)) | 0; // 4ae3da: lea ecx, [ebx + 0xc]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x5); // 4ae3dd: mov byte ptr [esp + 0x20], 5
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4ae3e2: call 0x54a110
        R.ebx = (((R.esi + 0x55) | 0)) | 0; // 4ae3e7: lea ebx, [esi + 0x55]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x6); // 4ae3ea: mov byte ptr [esp + 0x20], 6
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 4ae3ef: mov dword ptr [esp + 0x14], ebx
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 4ae3f3: lea ecx, [ebx + 4]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4ae3f6: call 0x54a110
        R.ecx = (((R.ebx + 0xc) | 0)) | 0; // 4ae3fb: lea ecx, [ebx + 0xc]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x7); // 4ae3fe: mov byte ptr [esp + 0x20], 7
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4ae403: call 0x54a110
        pc = 0x4ae40c; continue; // 4ae408: jmp 0x4ae40c
      case 0x4ae40a:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4ae40a: xor esi, esi
        pc = 0x4ae40c; continue;
      case 0x4ae40c:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4ae40c: mov eax, dword ptr [esp + 0x28]
        R.m.w32(((R.edi + 0x566) | 0) >>> 0, (R.esi >>> 0)); // 4ae410: mov dword ptr [edi + 0x566], esi
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4ae416: mov edx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 4ae419: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 4ae41a: mov ecx, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 4ae41c: mov dword ptr [esp + 0x24], 0xffffffff
        R.callInd(R.m.u32(((R.edx + 0x84) | 0) >>> 0)); // 4ae424: call dword ptr [edx + 0x84]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ae42a: test eax, eax
        if (R.zf) { pc = 0x4ae487; continue; } // 4ae42c: je 0x4ae487
        pc = 0x4ae42e; continue;
      case 0x4ae42e:
        R.ecx = (R.m.u32(((R.edi + 0x566) | 0) >>> 0)) | 0; // 4ae42e: mov ecx, dword ptr [edi + 0x566]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 4ae434: mov eax, dword ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae438: mov dl, byte ptr [ecx + 0x74]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ae43b: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.edi + 0x566) | 0) >>> 0)) | 0; // 4ae43d: mov ecx, dword ptr [edi + 0x566]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 4ae443: mov eax, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae447: mov dl, byte ptr [ecx + 0x73]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ae44a: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.edi + 0x566) | 0) >>> 0)) | 0; // 4ae44c: mov ecx, dword ptr [edi + 0x566]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 4ae452: mov eax, dword ptr [esp + 0x34]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae456: mov dl, byte ptr [ecx + 0x75]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ae459: mov byte ptr [eax], dl
        R.esi = (R.m.u32(((R.edi + 0x566) | 0) >>> 0)) | 0; // 4ae45b: mov esi, dword ptr [edi + 0x566]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ae461: test esi, esi
        if (R.zf) { pc = 0x4ae476; continue; } // 4ae463: je 0x4ae476
        pc = 0x4ae465; continue;
      case 0x4ae465:
        R.ecx = (((R.esi + 0x19) | 0)) | 0; // 4ae465: lea ecx, [esi + 0x19]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4ae468: call 0x5a53c0
        R.push((R.esi >>> 0)); // 4ae46d: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4ae46e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ae473: add esp, 4
        pc = 0x4ae476; continue;
      case 0x4ae476:
        R.m.w32(((R.edi + 0x566) | 0) >>> 0, 0x0); // 4ae476: mov dword ptr [edi + 0x566], 0
        R.eax = (0x1) | 0; // 4ae480: mov eax, 1
        pc = 0x4ae4d9; continue; // 4ae485: jmp 0x4ae4d9
      case 0x4ae487:
        R.esi = (R.m.u32(((R.edi + 0x566) | 0) >>> 0)) | 0; // 4ae487: mov esi, dword ptr [edi + 0x566]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ae48d: test esi, esi
        if (R.zf) { pc = 0x4ae4a2; continue; } // 4ae48f: je 0x4ae4a2
        pc = 0x4ae491; continue;
      case 0x4ae491:
        R.ecx = (((R.esi + 0x19) | 0)) | 0; // 4ae491: lea ecx, [esi + 0x19]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4ae494: call 0x5a53c0
        R.push((R.esi >>> 0)); // 4ae499: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4ae49a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ae49f: add esp, 4
        pc = 0x4ae4a2; continue;
      case 0x4ae4a2:
        R.m.w32(((R.edi + 0x566) | 0) >>> 0, 0x0); // 4ae4a2: mov dword ptr [edi + 0x566], 0
        pc = 0x4ae4ac; continue;
      case 0x4ae4ac:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4ae4ac: mov ecx, dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 4ae4b0: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 4ae4b1: mov ecx, edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4ae4b3: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ae4b8: test eax, eax
        if (R.zf) { pc = 0x4ae4d7; continue; } // 4ae4ba: je 0x4ae4d7
        pc = 0x4ae4bc; continue;
      case 0x4ae4bc:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 4ae4bc: mov ecx, dword ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae4c0: mov dl, byte ptr [eax + 0x74]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ae4c3: mov byte ptr [ecx], dl
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 4ae4c5: mov ecx, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae4c9: mov dl, byte ptr [eax + 0x73]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ae4cc: mov byte ptr [ecx], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ae4ce: mov dl, byte ptr [eax + 0x75]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 4ae4d1: mov eax, dword ptr [esp + 0x34]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ae4d5: mov byte ptr [eax], dl
        pc = 0x4ae4d7; continue;
      case 0x4ae4d7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae4d7: xor eax, eax
        pc = 0x4ae4d9; continue;
      case 0x4ae4d9:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4ae4d9: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 4ae4dd: pop edi
        R.esi = (R.pop()) | 0; // 4ae4de: pop esi
        R.ebp = (R.pop()) | 0; // 4ae4df: pop ebp
        R.ebx = (R.pop()) | 0; // 4ae4e0: pop ebx
        /* fs */ // 4ae4e1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ae4e8: add esp, 0x14
        return R.ret(4); // 4ae4eb: ret 0x10
      default: throw new Error(`f_4ae300: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
