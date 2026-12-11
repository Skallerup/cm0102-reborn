// 0x69b350 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 4ae300=4tc, 4cf5f0=2tc, 53b900=1, 547770=2, 54cdb0=2tc, 690c30=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69b350(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69b350;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x69b350:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 69b350: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 69b353: push ebx
        R.push((R.ebp >>> 0)); // 69b354: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69b355: mov ebp, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 69b359: push esi
        R.push((R.edi >>> 0)); // 69b35a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 69b35b: mov edi, ecx
        R.eax = (((R.ebp + R.ebp * 8) | 0)) | 0; // 69b35d: lea eax, [ebp + ebp*8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 69b361: mov ecx, dword ptr [0xae23b4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 69b367: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 69b36a: add eax, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 69b36c: mov dword ptr [esp + 0x14], edi
        R.esi = (((R.ebp + R.eax * 4) | 0)) | 0; // 69b370: lea esi, [ebp + eax*4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 69b374: mov dword ptr [esp + 0x20], esi
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 69b378: add esi, ecx
        R.push((R.esi >>> 0)); // 69b37a: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69b37b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b380: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b383: test eax, eax
        if (!R.zf) { pc = 0x69b639; continue; } // 69b385: jne 0x69b639
        pc = 0x69b38b; continue;
      case 0x69b38b:
        R.push(0xae2c90); // 69b38b: push 0xae2c90
        R.push((R.esi >>> 0)); // 69b390: push esi
        R.call(0x547770, { n: 2, thisEcx: false, calleeClean: false }); // 69b391: call 0x547770
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69b396: add esp, 8
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 69b399: mov dword ptr [esp + 0x18], eax
        R.edx = (((R.esp + 0x11) | 0)) | 0; // 69b39d: lea edx, [esp + 0x11]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 69b3a1: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 69b3a5: push edx
        R.push((R.eax >>> 0)); // 69b3a6: push eax
        R.push((R.esi >>> 0)); // 69b3a7: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 69b3a8: mov ecx, edi
        R.call(0x690c30, { n: 3, thisEcx: false, calleeClean: true }); // 69b3aa: call 0x690c30
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x0); // 69b3af: mov byte ptr [esp + 0x28], 0
        R.edi = (((R.esi + 0xd7) | 0)) | 0; // 69b3b4: lea edi, [esi + 0xd7]
        R.ebx = (0x32) | 0; // 69b3ba: mov ebx, 0x32
        pc = 0x69b3bf; continue;
      case 0x69b3bf:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69b3bf: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b3c1: test eax, eax
        if (R.zf) { pc = 0x69b3ea; continue; } // 69b3c3: je 0x69b3ea
        pc = 0x69b3c5; continue;
      case 0x69b3c5:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 69b3c5: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69b3c8: test ecx, ecx
        if (R.zf) { pc = 0x69b3ea; continue; } // 69b3ca: je 0x69b3ea
        pc = 0x69b3cc; continue;
      case 0x69b3cc:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69b3cc: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 69b3d2: push esi
        R.push((R.eax >>> 0)); // 69b3d3: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 69b3d4: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b3d9: test eax, eax
        if (R.zf) { pc = 0x69b3ea; continue; } // 69b3db: je 0x69b3ea
        pc = 0x69b3dd; continue;
      case 0x69b3dd:
        R.logic(R.m.u32(((R.eax + 0x45) | 0) >>> 0) & 0x10000000, 32); // 69b3dd: test dword ptr [eax + 0x45], 0x10000000
        if (R.zf) { pc = 0x69b3ea; continue; } // 69b3e4: je 0x69b3ea
        pc = 0x69b3e6; continue;
      case 0x69b3e6:
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x28) | 0) >>> 0), 1, 8)); // 69b3e6: inc byte ptr [esp + 0x28]
        pc = 0x69b3ea; continue;
      case 0x69b3ea:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 69b3ea: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 69b3ed: dec ebx
        if (!R.zf) { pc = 0x69b3bf; continue; } // 69b3ee: jne 0x69b3bf
        pc = 0x69b3f0; continue;
      case 0x69b3f0:
        R.sub(R.m.u8(((R.esp + 0x28) | 0) >>> 0), 0x2, 8); // 69b3f0: cmp byte ptr [esp + 0x28], 2
        if (R.cLE) { pc = 0x69b403; continue; } // 69b3f5: jle 0x69b403
        pc = 0x69b3f7; continue;
      case 0x69b3f7:
        R.edi = (R.pop()) | 0; // 69b3f7: pop edi
        R.esi = (R.pop()) | 0; // 69b3f8: pop esi
        R.ebp = (R.pop()) | 0; // 69b3f9: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 69b3fa: mov al, 9
        R.ebx = (R.pop()) | 0; // 69b3fc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b3fd: add esp, 0x14
        return R.ret(1); // 69b400: ret 4
      case 0x69b403:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69b403: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b407: test eax, eax
        if (R.zf) { pc = 0x69b50b; continue; } // 69b409: je 0x69b50b
        pc = 0x69b40f; continue;
      case 0x69b40f:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 69b40f: mov ecx, dword ptr [esi + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69b412: test ecx, ecx
        if (R.zf) { pc = 0x69b4da; continue; } // 69b414: je 0x69b4da
        pc = 0x69b41a; continue;
      case 0x69b41a:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 69b41a: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b41d: test eax, eax
        if (R.zf) { pc = 0x69b4da; continue; } // 69b41f: je 0x69b4da
        pc = 0x69b425; continue;
      case 0x69b425:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69b425: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 69b42b: test dl, dl
        if (R.zf) { pc = 0x69b4da; continue; } // 69b42d: je 0x69b4da
        pc = 0x69b433; continue;
      case 0x69b433:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69b433: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69b435: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 69b43b: mov eax, dword ptr [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b43e: test eax, eax
        if (R.zf) { pc = 0x69b4da; continue; } // 69b440: je 0x69b4da
        pc = 0x69b446; continue;
      case 0x69b446:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 69b446: mov ecx, dword ptr [eax + 8]
        R.push((R.esi >>> 0)); // 69b449: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 69b44a: call 0x4a4850
        R.edi = ((R.eax >>> 0)) | 0; // 69b44f: mov edi, eax
        R.eax = (((R.esp + 0x12) | 0)) | 0; // 69b451: lea eax, [esp + 0x12]
        R.push((R.eax >>> 0)); // 69b455: push eax
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 69b456: mov eax, dword ptr [esi + 0x57]
        R.ecx = (((R.esp + 0x17) | 0)) | 0; // 69b459: lea ecx, [esp + 0x17]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 69b45d: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 69b461: push ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69b462: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 69b464: push edx
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69b465: mov edx, dword ptr [0xadadfc]
        R.push((R.esi >>> 0)); // 69b46b: push esi
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 69b46c: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 69b46f: mov ecx, dword ptr [eax + 8]
        R.call(0x4ae300, { n: 4, thisEcx: true, calleeClean: true }); // 69b472: call 0x4ae300
        R.sub(R.m.u8(((R.edi + 0x4) | 0) >>> 0), 0x19, 8); // 69b477: cmp byte ptr [edi + 4], 0x19
        if (R.cBE) { pc = 0x69b4da; continue; } // 69b47b: jbe 0x69b4da
        pc = 0x69b47d; continue;
      case 0x69b47d:
        R.sub(R.m.u32(((R.edi + 0x55) | 0) >>> 0), 0x1, 32); // 69b47d: cmp dword ptr [edi + 0x55], 1
        if (R.cLE) { pc = 0x69b4da; continue; } // 69b481: jle 0x69b4da
        pc = 0x69b483; continue;
      case 0x69b483:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 69b483: mov ecx, dword ptr [esi + 0x57]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69b486: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69b48b: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 69b48d: mov ecx, dword ptr [eax + edx*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 69b490: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x9c) | 0) >>> 0)); // 69b492: call dword ptr [edx + 0x9c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b498: test eax, eax
        if (R.zf) { pc = 0x69b4da; continue; } // 69b49a: je 0x69b4da
        pc = 0x69b49c; continue;
      case 0x69b49c:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 69b49c: mov eax, dword ptr [esi + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69b49f: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69b4a5: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 69b4a7: mov eax, dword ptr [edx + ecx*4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 69b4aa: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69b4ac: mov dl, byte ptr [edi + 0x73]
        R.ecx = (((R.m.u8(((R.eax + 0xc1) | 0) >>> 0)) << 24 >> 24)) | 0; // 69b4af: movsx ecx, byte ptr [eax + 0xc1]
        R.eax = (((R.m.u16(((R.eax + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 69b4b6: movsx eax, word ptr [eax + 0x3e]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 69b4ba: sub eax, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 69b4bc: cmp edx, eax
        if (R.cL) { pc = 0x69b4da; continue; } // 69b4be: jl 0x69b4da
        pc = 0x69b4c0; continue;
      case 0x69b4c0:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 69b4c0: mov ecx, dword ptr [esp + 0x1c]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 69b4c4: and ecx, 0xff
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 69b4ca: cmp ecx, eax
        if (!R.cL) { pc = 0x69b4da; continue; } // 69b4cc: jge 0x69b4da
        pc = 0x69b4ce; continue;
      case 0x69b4ce:
        R.edi = (R.pop()) | 0; // 69b4ce: pop edi
        R.esi = (R.pop()) | 0; // 69b4cf: pop esi
        R.ebp = (R.pop()) | 0; // 69b4d0: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 69b4d1: mov al, 0xb
        R.ebx = (R.pop()) | 0; // 69b4d3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b4d4: add esp, 0x14
        return R.ret(1); // 69b4d7: ret 4
      case 0x69b4da:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 69b4da: mov ebx, dword ptr [esp + 0x14]
        R.edx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 69b4de: lea edx, [ebp + ebp*8]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69b4e2: mov ecx, dword ptr [ebx]
        R.eax = (((R.ebp + R.edx * 8) | 0)) | 0; // 69b4e4: lea eax, [ebp + edx*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69b4e8: add ecx, eax
        R.fpush(R.f64(((R.ecx + 0x30) | 0))); // 69b4ea: fld qword ptr [ecx + 0x30]
        R.fcom(R.st[0], R.f64(((R.ecx + 0x38) | 0))); R.fpop(); // 69b4ed: fcomp qword ptr [ecx + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69b4f0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 69b4f2: test ah, 1
        if (R.zf) { pc = 0x69b50f; continue; } // 69b4f5: je 0x69b50f
        pc = 0x69b4f7; continue;
      case 0x69b4f7:
        R.sub(R.m.u16(((R.ecx + 0x12) | 0) >>> 0), 0xfed4, 16); // 69b4f7: cmp word ptr [ecx + 0x12], 0xfed4
        if (!R.cL) { pc = 0x69b50f; continue; } // 69b4fd: jge 0x69b50f
        pc = 0x69b4ff; continue;
      case 0x69b4ff:
        R.edi = (R.pop()) | 0; // 69b4ff: pop edi
        R.esi = (R.pop()) | 0; // 69b500: pop esi
        R.ebp = (R.pop()) | 0; // 69b501: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 69b502: mov al, 0xa
        R.ebx = (R.pop()) | 0; // 69b504: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b505: add esp, 0x14
        return R.ret(1); // 69b508: ret 4
      case 0x69b50b:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 69b50b: mov ebx, dword ptr [esp + 0x14]
        pc = 0x69b50f; continue;
      case 0x69b50f:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69b50f: mov eax, dword ptr [ebx]
        R.edx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 69b511: lea edx, [ebp + ebp*8]
        R.esi = (((R.ebp + R.edx * 8) | 0)) | 0; // 69b515: lea esi, [ebp + edx*8]
        R.ebp = (0xfffffd12) | 0; // 69b519: mov ebp, 0xfffffd12
        R.sub(R.m.u16(((R.esi + R.eax + 0x12) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 69b51e: cmp word ptr [esi + eax + 0x12], bp
        if (!R.cL) { pc = 0x69b546; continue; } // 69b523: jge 0x69b546
        pc = 0x69b525; continue;
      case 0x69b525:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x1, 8); // 69b525: cmp byte ptr [esp + 0x10], 1
        if (R.zf) { pc = 0x69b546; continue; } // 69b52a: je 0x69b546
        pc = 0x69b52c; continue;
      case 0x69b52c:
        R.push(0x3); // 69b52c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69b52e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b533: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b536: test eax, eax
        if (!R.zf) { pc = 0x69b546; continue; } // 69b538: jne 0x69b546
        pc = 0x69b53a; continue;
      case 0x69b53a:
        R.edi = (R.pop()) | 0; // 69b53a: pop edi
        R.esi = (R.pop()) | 0; // 69b53b: pop esi
        R.ebp = (R.pop()) | 0; // 69b53c: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 69b53d: mov al, 2
        R.ebx = (R.pop()) | 0; // 69b53f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b540: add esp, 0x14
        return R.ret(1); // 69b543: ret 4
      case 0x69b546:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69b546: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b54a: test eax, eax
        if (R.zf) { pc = 0x69b563; continue; } // 69b54c: je 0x69b563
        pc = 0x69b54e; continue;
      case 0x69b54e:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69b54e: mov ecx, dword ptr [ebx]
        R.logic(R.m.u8(((R.esi + R.ecx + 0x2) | 0) >>> 0) & 0x8, 8); // 69b550: test byte ptr [esi + ecx + 2], 8
        if (R.zf) { pc = 0x69b563; continue; } // 69b555: je 0x69b563
        pc = 0x69b557; continue;
      case 0x69b557:
        R.edi = (R.pop()) | 0; // 69b557: pop edi
        R.esi = (R.pop()) | 0; // 69b558: pop esi
        R.ebp = (R.pop()) | 0; // 69b559: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 69b55a: mov al, 7
        R.ebx = (R.pop()) | 0; // 69b55c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b55d: add esp, 0x14
        return R.ret(1); // 69b560: ret 4
      case 0x69b563:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69b563: mov edx, dword ptr [ebx]
        R.sub(R.m.u16(((R.esi + R.edx + 0x10) | 0) >>> 0), 0xfea2, 16); // 69b565: cmp word ptr [esi + edx + 0x10], 0xfea2
        R.eax = (((R.esi + R.edx) | 0)) | 0; // 69b56c: lea eax, [esi + edx]
        if (!R.cL) { pc = 0x69b57d; continue; } // 69b56f: jge 0x69b57d
        pc = 0x69b571; continue;
      case 0x69b571:
        R.edi = (R.pop()) | 0; // 69b571: pop edi
        R.esi = (R.pop()) | 0; // 69b572: pop esi
        R.ebp = (R.pop()) | 0; // 69b573: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 69b574: mov al, 3
        R.ebx = (R.pop()) | 0; // 69b576: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b577: add esp, 0x14
        return R.ret(1); // 69b57a: ret 4
      case 0x69b57d:
        R.sub(R.m.u16(((R.eax + 0x14) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 69b57d: cmp word ptr [eax + 0x14], bp
        if (!R.cL) { pc = 0x69b58f; continue; } // 69b581: jge 0x69b58f
        pc = 0x69b583; continue;
      case 0x69b583:
        R.edi = (R.pop()) | 0; // 69b583: pop edi
        R.esi = (R.pop()) | 0; // 69b584: pop esi
        R.ebp = (R.pop()) | 0; // 69b585: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 69b586: mov al, 5
        R.ebx = (R.pop()) | 0; // 69b588: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b589: add esp, 0x14
        return R.ret(1); // 69b58c: ret 4
      case 0x69b58f:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69b58f: mov di, word ptr [eax + 0xa]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax + 0x6) | 0) >>> 0), 16); // 69b593: cmp di, word ptr [eax + 6]
        if (!R.cL) { pc = 0x69b5cc; continue; } // 69b597: jge 0x69b5cc
        pc = 0x69b599; continue;
      case 0x69b599:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69b599: mov eax, dword ptr [ebx]
        R.ecx = (((R.m.u16(((R.esi + R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 69b59b: movsx ecx, word ptr [esi + eax + 6]
        R.push((R.ecx >>> 0)); // 69b5a0: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69b5a1: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 69b5a6: mov edx, eax
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69b5a8: movsx eax, di
        R.push((R.eax >>> 0)); // 69b5ab: push eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 69b5ac: mov dword ptr [esp + 0x30], edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69b5b0: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 69b5b5: mov ecx, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 69b5b9: add esp, 8
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69b5bc: cmp eax, ecx
        if (!R.cL) { pc = 0x69b5cc; continue; } // 69b5be: jge 0x69b5cc
        pc = 0x69b5c0; continue;
      case 0x69b5c0:
        R.edi = (R.pop()) | 0; // 69b5c0: pop edi
        R.esi = (R.pop()) | 0; // 69b5c1: pop esi
        R.ebp = (R.pop()) | 0; // 69b5c2: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 69b5c3: mov al, 8
        R.ebx = (R.pop()) | 0; // 69b5c5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b5c6: add esp, 0x14
        return R.ret(1); // 69b5c9: ret 4
      case 0x69b5cc:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69b5cc: mov edx, dword ptr [ebx]
        R.sub(R.m.u16(((R.esi + R.edx + 0x16) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 69b5ce: cmp word ptr [esi + edx + 0x16], bp
        if (!R.cL) { pc = 0x69b5ef; continue; } // 69b5d3: jge 0x69b5ef
        pc = 0x69b5d5; continue;
      case 0x69b5d5:
        R.push(0x3); // 69b5d5: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69b5d7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b5dc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b5df: test eax, eax
        if (R.zf) { pc = 0x69b5ef; continue; } // 69b5e1: je 0x69b5ef
        pc = 0x69b5e3; continue;
      case 0x69b5e3:
        R.edi = (R.pop()) | 0; // 69b5e3: pop edi
        R.esi = (R.pop()) | 0; // 69b5e4: pop esi
        R.ebp = (R.pop()) | 0; // 69b5e5: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 69b5e6: mov al, 4
        R.ebx = (R.pop()) | 0; // 69b5e8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b5e9: add esp, 0x14
        return R.ret(1); // 69b5ec: ret 4
      case 0x69b5ef:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 69b5ef: mov eax, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 69b5f4: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.ecx + R.eax + 0xcf) | 0) >>> 0)) | 0; // 69b5f8: mov eax, dword ptr [ecx + eax + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b5ff: test eax, eax
        if (R.zf) { pc = 0x69b639; continue; } // 69b601: je 0x69b639
        pc = 0x69b603; continue;
      case 0x69b603:
        R.edx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 69b603: mov edx, dword ptr [eax + 0x42]
        R.eax = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 69b606: mov eax, dword ptr [eax + 0x3e]
        R.push((R.edx >>> 0)); // 69b609: push edx
        R.push((R.eax >>> 0)); // 69b60a: push eax
        R.ecx = (0xae2c90) | 0; // 69b60b: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 69b610: call 0x54cdb0
        R.push(0x7d0); // 69b615: push 0x7d0
        R.esi = ((R.eax >>> 0)) | 0; // 69b61a: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 69b61c: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x3e8, 32)) | 0; // 69b621: add eax, 0x3e8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b626: add esp, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 69b629: cmp esi, eax
        if (R.cLE) { pc = 0x69b639; continue; } // 69b62b: jle 0x69b639
        pc = 0x69b62d; continue;
      case 0x69b62d:
        R.edi = (R.pop()) | 0; // 69b62d: pop edi
        R.esi = (R.pop()) | 0; // 69b62e: pop esi
        R.ebp = (R.pop()) | 0; // 69b62f: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 69b630: mov al, 6
        R.ebx = (R.pop()) | 0; // 69b632: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b633: add esp, 0x14
        return R.ret(1); // 69b636: ret 4
      case 0x69b639:
        R.edi = (R.pop()) | 0; // 69b639: pop edi
        R.esi = (R.pop()) | 0; // 69b63a: pop esi
        R.ebp = (R.pop()) | 0; // 69b63b: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 69b63c: xor al, al
        R.ebx = (R.pop()) | 0; // 69b63e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b63f: add esp, 0x14
        return R.ret(1); // 69b642: ret 4
      default: throw new Error(`f_69b350: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
