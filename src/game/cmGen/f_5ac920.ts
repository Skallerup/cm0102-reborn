// 0x5ac920 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 5abf10=4tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ac920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ac920;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ac920:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 5ac920: sub esp, 0x14
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ac923: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ac927: mov edx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5ac92b: mov dword ptr [esp + 0x10], ecx
        R.push((R.ebx >>> 0)); // 5ac92f: push ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ac930: mov cx, word ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ac933: mov ax, word ptr [edx]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5ac936: mov word ptr [esp + 0xc], cx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ac93b: mov ecx, dword ptr [esp + 0x24]
        R.m.w16(((R.esp + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ac93f: mov word ptr [esp + 4], ax
        R.push((R.ebp >>> 0)); // 5ac944: push ebp
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ac945: movzx dx, byte ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ac949: mov ecx, dword ptr [esp + 0x30]
        R.push((R.esi >>> 0)); // 5ac94d: push esi
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5ac94e: mov esi, dword ptr [0xae23d0]
        R.push((R.edi >>> 0)); // 5ac954: push edi
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5ac955: lea eax, [ecx + ecx*2]
        R.push(0x0); // 5ac958: push 0
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ac95a: mov word ptr [esp + 0x18], dx
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5ac95f: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5ac962: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ac965: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5ac967: add eax, esi
        R.push((R.eax >>> 0)); // 5ac969: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5ac96a: call 0x48dd70
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5ac96f: mov edi, dword ptr [esp + 0x4c]
        R.ebp = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5ac973: mov ebp, dword ptr [esp + 0x48]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ac977: mov byte ptr [esp + 0x24], al
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5ac97b: mov eax, dword ptr [esp + 0x3c]
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ac97f: mov ebx, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ac983: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ac986: test eax, eax
        if (R.zf) { pc = 0x5acab5; continue; } // 5ac988: je 0x5acab5
        pc = 0x5ac98e; continue;
      case 0x5ac98e:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0x16e, 16); // 5ac98e: cmp word ptr [esp + 0x10], 0x16e
        if (!R.cL) { pc = 0x5aca5c; continue; } // 5ac995: jge 0x5aca5c
        pc = 0x5ac99b; continue;
      case 0x5ac99b:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x3, 16); // 5ac99b: cmp word ptr [esp + 0x14], 3
        if (!R.cL) { pc = 0x5aca41; continue; } // 5ac9a1: jge 0x5aca41
        pc = 0x5ac9a7; continue;
      case 0x5ac9a7:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ac9a7: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ac9ab: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ac9af: mov eax, dword ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 5ac9b3: push ebx
        R.push((R.ecx >>> 0)); // 5ac9b4: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ac9b5: mov ecx, dword ptr [esp + 0x28]
        R.push((R.edx >>> 0)); // 5ac9b9: push edx
        R.push((R.eax >>> 0)); // 5ac9ba: push eax
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5ac9bb: call 0x5abf10
        R.esi = ((R.eax >>> 0)) | 0; // 5ac9c0: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ac9c2: test esi, esi
        if (R.zf) { pc = 0x5aca2e; continue; } // 5ac9c4: je 0x5aca2e
        pc = 0x5ac9c6; continue;
      case 0x5ac9c6:
        R.ecx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5ac9c6: mov ecx, dword ptr [esi + 2]
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5ac9c9: mov dword ptr [esi + 0xa], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5ac9cc: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ac9ce: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ac9d3: test eax, eax
        if (R.zf) { pc = 0x5aca2e; continue; } // 5ac9d5: je 0x5aca2e
        pc = 0x5ac9d7; continue;
      case 0x5ac9d7:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5ac9d7: mov edx, dword ptr [esp + 0x38]
        R.ecx = (0x1) | 0; // 5ac9db: mov ecx, 1
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 5ac9e0: cmp edx, -1
        if (R.zf) { pc = 0x5ac9eb; continue; } // 5ac9e3: je 0x5ac9eb
        pc = 0x5ac9e5; continue;
      case 0x5ac9e5:
        R.sub((R.edx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5ac9e5: cmp edx, dword ptr [eax]
        if (R.zf) { pc = 0x5ac9eb; continue; } // 5ac9e7: je 0x5ac9eb
        pc = 0x5ac9e9; continue;
      case 0x5ac9e9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5ac9e9: xor ecx, ecx
        pc = 0x5ac9eb; continue;
      case 0x5ac9eb:
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 0xffffffff, 32); // 5ac9eb: cmp dword ptr [esp + 0x3c], -1
        if (R.zf) { pc = 0x5ac9fe; continue; } // 5ac9f0: je 0x5ac9fe
        pc = 0x5ac9f2; continue;
      case 0x5ac9f2:
        R.edx = (((R.m.u16(((R.eax + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ac9f2: movsx edx, word ptr [eax + 0x34]
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), (R.edx >>> 0), 32); // 5ac9f6: cmp dword ptr [esp + 0x3c], edx
        if (R.zf) { pc = 0x5ac9fe; continue; } // 5ac9fa: je 0x5ac9fe
        pc = 0x5ac9fc; continue;
      case 0x5ac9fc:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5ac9fc: xor ecx, ecx
        pc = 0x5ac9fe; continue;
      case 0x5ac9fe:
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 5ac9fe: cmp ebp, -1
        if (R.zf) { pc = 0x5aca0f; continue; } // 5aca01: je 0x5aca0f
        pc = 0x5aca03; continue;
      case 0x5aca03:
        R.sub((R.ebp >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32); // 5aca03: cmp ebp, dword ptr [eax + 0xc]
        if (R.zf) { pc = 0x5aca0f; continue; } // 5aca06: je 0x5aca0f
        pc = 0x5aca08; continue;
      case 0x5aca08:
        R.sub((R.ebp >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32); // 5aca08: cmp ebp, dword ptr [eax + 0x10]
        if (R.zf) { pc = 0x5aca0f; continue; } // 5aca0b: je 0x5aca0f
        pc = 0x5aca0d; continue;
      case 0x5aca0d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5aca0d: xor ecx, ecx
        pc = 0x5aca0f; continue;
      case 0x5aca0f:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5aca0f: cmp edi, -1
        if (R.zf) { pc = 0x5aca1e; continue; } // 5aca12: je 0x5aca1e
        pc = 0x5aca14; continue;
      case 0x5aca14:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32); // 5aca14: cmp edi, dword ptr [eax + 0xc]
        if (R.zf) { pc = 0x5aca1e; continue; } // 5aca17: je 0x5aca1e
        pc = 0x5aca19; continue;
      case 0x5aca19:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32); // 5aca19: cmp edi, dword ptr [eax + 0x10]
        if (!R.zf) { pc = 0x5aca23; continue; } // 5aca1c: jne 0x5aca23
        pc = 0x5aca1e; continue;
      case 0x5aca1e:
        R.sub((R.ecx >>> 0), 0x1, 32); // 5aca1e: cmp ecx, 1
        if (R.zf) { pc = 0x5aca89; continue; } // 5aca21: je 0x5aca89
        pc = 0x5aca23; continue;
      case 0x5aca23:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aca23: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aca25: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aca2a: test eax, eax
        if (!R.zf) { pc = 0x5ac9d7; continue; } // 5aca2c: jne 0x5ac9d7
        pc = 0x5aca2e; continue;
      case 0x5aca2e:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5aca2e: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5aca32: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 5aca33: cmp ax, 3
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5aca37: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x5ac9a7; continue; } // 5aca3b: jl 0x5ac9a7
        pc = 0x5aca41; continue;
      case 0x5aca41:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5aca41: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5aca45: mov dword ptr [esp + 0x14], 0
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5aca4d: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0x16e, 16); // 5aca4e: cmp ax, 0x16e
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5aca52: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x5ac99b; continue; } // 5aca56: jl 0x5ac99b
        pc = 0x5aca5c; continue;
      case 0x5aca5c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5aca5c: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5aca60: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5aca64: inc eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5aca65: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aca67: mov cx, word ptr [edx]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5aca6a: mov dword ptr [esp + 0x18], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5aca6e: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5aca71: sub eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5aca73: mov dword ptr [esp + 0x10], 0
        R.sub((R.eax >>> 0), 0x5, 32); // 5aca7b: cmp eax, 5
        if (!R.cL) { pc = 0x5acbd3; continue; } // 5aca7e: jge 0x5acbd3
        pc = 0x5aca84; continue;
      case 0x5aca84:
        pc = 0x5ac98e; continue; // 5aca84: jmp 0x5ac98e
      case 0x5aca89:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5aca89: mov edx, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aca8d: mov cx, word ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 5aca92: pop edi
        R.esi = (R.pop()) | 0; // 5aca93: pop esi
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5aca94: mov word ptr [edx], cx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5aca97: mov edx, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aca9b: mov cx, word ptr [esp + 0x10]
        R.ebp = (R.pop()) | 0; // 5acaa0: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5acaa1: mov word ptr [edx], cx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5acaa4: mov ecx, dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5acaa8: mov dl, byte ptr [esp + 8]
        R.ebx = (R.pop()) | 0; // 5acaac: pop ebx
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5acaad: mov byte ptr [ecx], dl
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5acaaf: add esp, 0x14
        return R.ret(11); // 5acab2: ret 0x2c
      case 0x5acab5:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0x0, 16); // 5acab5: cmp word ptr [esp + 0x10], 0
        if (R.cL) { pc = 0x5acb80; continue; } // 5acabb: jl 0x5acb80
        pc = 0x5acac1; continue;
      case 0x5acac1:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x0, 16); // 5acac1: cmp word ptr [esp + 0x14], 0
        if (R.cL) { pc = 0x5acb66; continue; } // 5acac7: jl 0x5acb66
        pc = 0x5acacd; continue;
      case 0x5acacd:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5acacd: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5acad1: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5acad5: mov edx, dword ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 5acad9: push ebx
        R.push((R.eax >>> 0)); // 5acada: push eax
        R.push((R.ecx >>> 0)); // 5acadb: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5acadc: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 5acae0: push edx
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5acae1: call 0x5abf10
        R.esi = ((R.eax >>> 0)) | 0; // 5acae6: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5acae8: test esi, esi
        if (R.zf) { pc = 0x5acb54; continue; } // 5acaea: je 0x5acb54
        pc = 0x5acaec; continue;
      case 0x5acaec:
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5acaec: mov eax, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 5acaef: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5acaf1: mov dword ptr [esi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5acaf4: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5acaf9: test eax, eax
        if (R.zf) { pc = 0x5acb54; continue; } // 5acafb: je 0x5acb54
        pc = 0x5acafd; continue;
      case 0x5acafd:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5acafd: mov edx, dword ptr [esp + 0x38]
        R.ecx = (0x1) | 0; // 5acb01: mov ecx, 1
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 5acb06: cmp edx, -1
        if (R.zf) { pc = 0x5acb11; continue; } // 5acb09: je 0x5acb11
        pc = 0x5acb0b; continue;
      case 0x5acb0b:
        R.sub((R.edx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5acb0b: cmp edx, dword ptr [eax]
        if (R.zf) { pc = 0x5acb11; continue; } // 5acb0d: je 0x5acb11
        pc = 0x5acb0f; continue;
      case 0x5acb0f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5acb0f: xor ecx, ecx
        pc = 0x5acb11; continue;
      case 0x5acb11:
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 0xffffffff, 32); // 5acb11: cmp dword ptr [esp + 0x3c], -1
        if (R.zf) { pc = 0x5acb24; continue; } // 5acb16: je 0x5acb24
        pc = 0x5acb18; continue;
      case 0x5acb18:
        R.edx = (((R.m.u16(((R.eax + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 5acb18: movsx edx, word ptr [eax + 0x34]
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), (R.edx >>> 0), 32); // 5acb1c: cmp dword ptr [esp + 0x3c], edx
        if (R.zf) { pc = 0x5acb24; continue; } // 5acb20: je 0x5acb24
        pc = 0x5acb22; continue;
      case 0x5acb22:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5acb22: xor ecx, ecx
        pc = 0x5acb24; continue;
      case 0x5acb24:
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 5acb24: cmp ebp, -1
        if (R.zf) { pc = 0x5acb35; continue; } // 5acb27: je 0x5acb35
        pc = 0x5acb29; continue;
      case 0x5acb29:
        R.sub((R.ebp >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32); // 5acb29: cmp ebp, dword ptr [eax + 0xc]
        if (R.zf) { pc = 0x5acb35; continue; } // 5acb2c: je 0x5acb35
        pc = 0x5acb2e; continue;
      case 0x5acb2e:
        R.sub((R.ebp >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32); // 5acb2e: cmp ebp, dword ptr [eax + 0x10]
        if (R.zf) { pc = 0x5acb35; continue; } // 5acb31: je 0x5acb35
        pc = 0x5acb33; continue;
      case 0x5acb33:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5acb33: xor ecx, ecx
        pc = 0x5acb35; continue;
      case 0x5acb35:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5acb35: cmp edi, -1
        if (R.zf) { pc = 0x5acb44; continue; } // 5acb38: je 0x5acb44
        pc = 0x5acb3a; continue;
      case 0x5acb3a:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32); // 5acb3a: cmp edi, dword ptr [eax + 0xc]
        if (R.zf) { pc = 0x5acb44; continue; } // 5acb3d: je 0x5acb44
        pc = 0x5acb3f; continue;
      case 0x5acb3f:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32); // 5acb3f: cmp edi, dword ptr [eax + 0x10]
        if (!R.zf) { pc = 0x5acb49; continue; } // 5acb42: jne 0x5acb49
        pc = 0x5acb44; continue;
      case 0x5acb44:
        R.sub((R.ecx >>> 0), 0x1, 32); // 5acb44: cmp ecx, 1
        if (R.zf) { pc = 0x5acba7; continue; } // 5acb47: je 0x5acba7
        pc = 0x5acb49; continue;
      case 0x5acb49:
        R.ecx = ((R.esi >>> 0)) | 0; // 5acb49: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5acb4b: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5acb50: test eax, eax
        if (!R.zf) { pc = 0x5acafd; continue; } // 5acb52: jne 0x5acafd
        pc = 0x5acb54; continue;
      case 0x5acb54:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5acb54: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5acb58: dec eax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5acb59: test ax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5acb5c: mov dword ptr [esp + 0x14], eax
        if (!R.cL) { pc = 0x5acacd; continue; } // 5acb60: jge 0x5acacd
        pc = 0x5acb66; continue;
      case 0x5acb66:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5acb66: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2); // 5acb6a: mov dword ptr [esp + 0x14], 2
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5acb72: dec eax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5acb73: test ax, ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5acb76: mov dword ptr [esp + 0x10], eax
        if (!R.cL) { pc = 0x5acac1; continue; } // 5acb7a: jge 0x5acac1
        pc = 0x5acb80; continue;
      case 0x5acb80:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5acb80: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5acb84: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5acb88: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x16d); // 5acb89: mov dword ptr [esp + 0x10], 0x16d
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 5acb91: movsx edx, word ptr [ecx]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5acb94: mov dword ptr [esp + 0x18], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5acb98: movsx eax, ax
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5acb9b: sub edx, eax
        R.sub((R.edx >>> 0), 0x5, 32); // 5acb9d: cmp edx, 5
        if (!R.cL) { pc = 0x5acbd3; continue; } // 5acba0: jge 0x5acbd3
        pc = 0x5acba2; continue;
      case 0x5acba2:
        pc = 0x5acab5; continue; // 5acba2: jmp 0x5acab5
      case 0x5acba7:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5acba7: mov edx, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5acbab: mov cx, word ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 5acbb0: pop edi
        R.esi = (R.pop()) | 0; // 5acbb1: pop esi
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5acbb2: mov word ptr [edx], cx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5acbb5: mov edx, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5acbb9: mov cx, word ptr [esp + 0x10]
        R.ebp = (R.pop()) | 0; // 5acbbe: pop ebp
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5acbbf: mov word ptr [edx], cx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5acbc2: mov edx, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5acbc6: mov cl, byte ptr [esp + 8]
        R.ebx = (R.pop()) | 0; // 5acbca: pop ebx
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5acbcb: mov byte ptr [edx], cl
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5acbcd: add esp, 0x14
        return R.ret(11); // 5acbd0: ret 0x2c
      case 0x5acbd3:
        R.edi = (R.pop()) | 0; // 5acbd3: pop edi
        R.esi = (R.pop()) | 0; // 5acbd4: pop esi
        R.ebp = (R.pop()) | 0; // 5acbd5: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5acbd6: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5acbd8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5acbd9: add esp, 0x14
        return R.ret(11); // 5acbdc: ret 0x2c
      default: throw new Error(`f_5ac920: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
