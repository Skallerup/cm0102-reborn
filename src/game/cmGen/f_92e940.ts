// 0x92e940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=16, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92e940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92e940;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92e940:
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 92e940: sub esp, 0x21c
        R.push((R.esi >>> 0)); // 92e946: push esi
        R.push((R.edi >>> 0)); // 92e947: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 92e948: mov edi, ecx
        R.push(0x5); // 92e94a: push 5
        R.push(0x20); // 92e94c: push 0x20
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 92e94e: mov dword ptr [esp + 0x28], edi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 92e952: mov byte ptr [esp + 0x14], 0
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 92e957: mov byte ptr [esp + 0x15], 0
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x0); // 92e95c: mov byte ptr [esp + 0x16], 0
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 92e961: mov byte ptr [esp + 0x17], 0
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 92e966: mov byte ptr [esp + 0x18], 0
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x0); // 92e96b: mov byte ptr [esp + 0x19], 0
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x0); // 92e970: mov byte ptr [esp + 0x1a], 0
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 92e975: mov byte ptr [esp + 0x1b], 0
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 92e97a: call 0x945501
        R.esi = ((R.eax >>> 0)) | 0; // 92e97f: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92e981: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 92e984: test esi, esi
        if (!R.zf) { pc = 0x92e9ef; continue; } // 92e986: jne 0x92e9ef
        pc = 0x92e988; continue;
      case 0x92e988:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 92e988: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 92e98c: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 92e993: push eax
        R.push((R.ecx >>> 0)); // 92e994: push ecx
        R.push((R.esi >>> 0)); // 92e995: push esi
        R.push((R.esi >>> 0)); // 92e996: push esi
        R.push(0xad5888); // 92e997: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92e99c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92e9a1: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 92e9a4: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 92e9a8: lea eax, [esp + 0x124]
        R.push(0x4b5); // 92e9af: push 0x4b5
        R.push((R.edx >>> 0)); // 92e9b4: push edx
        R.push((R.eax >>> 0)); // 92e9b5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92e9b6: call 0x90d130
        R.push((R.eax >>> 0)); // 92e9bb: push eax
        R.push(0x9870e8); // 92e9bc: push 0x9870e8
        R.push(0xae24d0); // 92e9c1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92e9c6: call 0x944c9f
        R.push((R.esi >>> 0)); // 92e9cb: push esi
        R.push(0xae24d0); // 92e9cc: push 0xae24d0
        R.push(0x9870e0); // 92e9d1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92e9d6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92e9db: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 92e9de: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92e9e4: xor eax, eax
        R.edi = (R.pop()) | 0; // 92e9e6: pop edi
        R.esi = (R.pop()) | 0; // 92e9e7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 92e9e8: add esp, 0x21c
        return R.ret(0); // 92e9ee: ret 
      case 0x92e9ef:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92e9ef: xor eax, eax
        R.push((R.ebx >>> 0)); // 92e9f1: push ebx
        R.push((R.ebp >>> 0)); // 92e9f2: push ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92e9f3: mov dword ptr [esp + 0x10], eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 92e9f7: or bl, 0xff
        pc = 0x92e9fa; continue;
      case 0x92e9fa:
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92e9fa: movsx ebp, ax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.ebp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92e9fd: mov dl, byte ptr [esp + ebp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92ea01: inc dl
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 92ea03: test ax, ax
        R.m.w8(((R.esp + R.ebp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 92ea06: mov byte ptr [esp + ebp + 0x14], dl
        if (!R.zf) { pc = 0x92ea20; continue; } // 92ea0a: jne 0x92ea20
        pc = 0x92ea0c; continue;
      case 0x92ea0c:
        R.ecx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 92ea0c: mov ecx, dword ptr [edi + 0xee]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 92ea12: mov dword ptr [esi], ecx
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x1); // 92ea14: mov byte ptr [esi + 4], 1
        R.m.w8(((R.edi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92ea18: mov byte ptr [edi + 0xf2], bl
        pc = 0x92ea9c; continue; // 92ea1e: jmp 0x92ea9c
      case 0x92ea20:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2, 16); // 92ea20: cmp ax, 2
        if (!R.zf) { pc = 0x92ea3b; continue; } // 92ea24: jne 0x92ea3b
        pc = 0x92ea26; continue;
      case 0x92ea26:
        R.edx = (R.m.u32(((R.edi + 0xf3) | 0) >>> 0)) | 0; // 92ea26: mov edx, dword ptr [edi + 0xf3]
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 92ea2c: mov dword ptr [esi + 0xa], edx
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, 0x3); // 92ea2f: mov byte ptr [esi + 0xe], 3
        R.m.w8(((R.edi + 0xf7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92ea33: mov byte ptr [edi + 0xf7], bl
        pc = 0x92ea9c; continue; // 92ea39: jmp 0x92ea9c
      case 0x92ea3b:
        R.push(0x6); // 92ea3b: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92ea3d: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 92ea42: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92ea45: add esp, 4
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92ea48: movsx ecx, ax
        R.edx = (((R.edi + R.ecx * 4) | 0)) | 0; // 92ea4b: lea edx, [edi + ecx*4]
        R.sub(R.m.u8(((R.ecx + R.edx + 0xf2) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 92ea4e: cmp byte ptr [ecx + edx + 0xf2], bl
        if (!R.zf) { pc = 0x92ea73; continue; } // 92ea55: jne 0x92ea73
        pc = 0x92ea57; continue;
      case 0x92ea57:
        R.push(0x6); // 92ea57: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92ea59: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 92ea5e: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92ea61: add esp, 4
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92ea64: movsx ecx, ax
        R.edx = (((R.edi + R.ecx * 4) | 0)) | 0; // 92ea67: lea edx, [edi + ecx*4]
        R.sub(R.m.u8(((R.ecx + R.edx + 0xf2) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 92ea6a: cmp byte ptr [ecx + edx + 0xf2], bl
        if (R.zf) { pc = 0x92ea57; continue; } // 92ea71: je 0x92ea57
        pc = 0x92ea73; continue;
      case 0x92ea73:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92ea73: movsx eax, ax
        R.edx = (((R.esi + R.ebp * 4) | 0)) | 0; // 92ea76: lea edx, [esi + ebp*4]
        R.ecx = (((R.edi + R.eax * 4) | 0)) | 0; // 92ea79: lea ecx, [edi + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 92ea7c: add eax, ecx
        R.ecx = (((R.edx + R.ebp) | 0)) | 0; // 92ea7e: lea ecx, [edx + ebp]
        R.edx = (R.m.u32(((R.eax + 0xee) | 0) >>> 0)) | 0; // 92ea81: mov edx, dword ptr [eax + 0xee]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 92ea87: mov dword ptr [ecx], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92ea89: mov dl, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92ea8d: inc dl
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 92ea8f: mov byte ptr [ecx + 4], dl
        R.m.w8(((R.eax + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92ea92: mov byte ptr [eax + 0xf2], bl
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92ea98: mov eax, dword ptr [esp + 0x10]
        pc = 0x92ea9c; continue;
      case 0x92ea9c:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92ea9c: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0x8, 16); // 92ea9d: cmp ax, 8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92eaa1: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x92e9fa; continue; } // 92eaa5: jl 0x92e9fa
        pc = 0x92eaab; continue;
      case 0x92eaab:
        R.ebp = (((R.esi + 0x28) | 0)) | 0; // 92eaab: lea ebp, [esi + 0x28]
        R.eax = (((R.edi + 0x116) | 0)) | 0; // 92eaae: lea eax, [edi + 0x116]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x8); // 92eab4: mov dword ptr [esp + 0x10], 8
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 92eabc: mov dword ptr [esp + 0x20], ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 92eac0: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x18); // 92eac4: mov dword ptr [esp + 0x1c], 0x18
        pc = 0x92eacc; continue;
      case 0x92eacc:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92eacc: mov eax, dword ptr [esp + 0x10]
        R.push(0x8); // 92ead0: push 8
        R.edx = R.eax < 0 ? -1 : 0; // 92ead2: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 92ead3: and edx, 7
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 92ead6: add eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 92ead8: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x3, 32)) | 0; // 92eada: sar ebx, 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92eadd: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92eadf: call 0x90cfc0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92eae4: movsx ecx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92eae7: add esp, 4
        R.sub(R.m.u8(((R.esp + R.ecx + 0x14) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 92eaea: cmp byte ptr [esp + ecx + 0x14], bl
        if (R.cL) { pc = 0x92eb03; continue; } // 92eaee: jl 0x92eb03
        pc = 0x92eaf0; continue;
      case 0x92eaf0:
        R.push(0x8); // 92eaf0: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92eaf2: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92eaf7: movsx edx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92eafa: add esp, 4
        R.sub(R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 92eafd: cmp byte ptr [esp + edx + 0x14], bl
        if (!R.cL) { pc = 0x92eaf0; continue; } // 92eb01: jge 0x92eaf0
        pc = 0x92eb03; continue;
      case 0x92eb03:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 92eb03: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 92eb07: mov ecx, dword ptr [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 92eb0b: add ecx, 5
        R.ebx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 92eb0e: mov ebx, dword ptr [edx]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 92eb10: add edx, 5
        R.m.w32(((R.ecx + -0x5) | 0) >>> 0, (R.ebx >>> 0)); // 92eb13: mov dword ptr [ecx - 5], ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 92eb16: mov bl, al
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92eb18: movsx eax, ax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92eb1b: inc bl
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 92eb1d: mov dword ptr [esp + 0x24], edx
        R.eax = (((R.esp + R.eax + 0x14) | 0)) | 0; // 92eb21: lea eax, [esp + eax + 0x14]
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92eb25: mov byte ptr [ecx - 1], bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 92eb28: mov dword ptr [esp + 0x20], ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92eb2c: mov bl, byte ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92eb2e: inc bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92eb30: mov byte ptr [eax], bl
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92eb32: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92eb36: inc eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92eb37: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 92eb3b: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 92eb3f: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 92eb40: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x92eacc; continue; } // 92eb44: jne 0x92eacc
        pc = 0x92eb46; continue;
      case 0x92eb46:
        R.sub(R.m.u16(((R.edi + 0x40) | 0) >>> 0), 0x7d2, 16); // 92eb46: cmp word ptr [edi + 0x40], 0x7d2
        if (!R.zf) { pc = 0x92efef; continue; } // 92eb4c: jne 0x92efef
        pc = 0x92eb52; continue;
      case 0x92eb52:
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 92eb52: mov eax, dword ptr [0x9cf300]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92eb57: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92eb5d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92eb60: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92eb63: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92eb65: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92eb68: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92eb69: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92eb6e: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 92eb70: mov dword ptr [esi], ecx
        R.eax = (R.m.u32(((0x9cf460) | 0) >>> 0)) | 0; // 92eb72: mov eax, dword ptr [0x9cf460]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92eb77: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92eb7a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92eb7d: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92eb7f: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92eb84: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92eb87: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92eb88: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92eb8d: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x5) | 0) >>> 0, (R.edx >>> 0)); // 92eb8f: mov dword ptr [esi + 5], edx
        R.eax = (R.m.u32(((0x9cf4f4) | 0) >>> 0)) | 0; // 92eb92: mov eax, dword ptr [0x9cf4f4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92eb97: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92eb9d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92eba0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92eba3: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92eba5: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92eba8: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92eba9: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ebae: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 92ebb0: mov dword ptr [esi + 0xa], ecx
        R.eax = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 92ebb3: mov eax, dword ptr [0x9cf2c0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ebb8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ebbb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ebbe: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ebc0: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ebc5: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ebc8: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ebc9: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ebce: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0xf) | 0) >>> 0, (R.edx >>> 0)); // 92ebd0: mov dword ptr [esi + 0xf], edx
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 92ebd3: mov eax, dword ptr [0x9cf488]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ebd8: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ebde: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ebe1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ebe4: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ebe6: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92ebe9: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ebea: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ebef: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 92ebf1: mov dword ptr [esi + 0x14], ecx
        R.eax = (R.m.u32(((0x9cf474) | 0) >>> 0)) | 0; // 92ebf4: mov eax, dword ptr [0x9cf474]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ebf9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ebfc: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ebff: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ec01: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ec06: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ec09: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ec0a: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ec0f: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x19) | 0) >>> 0, (R.edx >>> 0)); // 92ec11: mov dword ptr [esi + 0x19], edx
        R.eax = (R.m.u32(((0x9cf420) | 0) >>> 0)) | 0; // 92ec14: mov eax, dword ptr [0x9cf420]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ec19: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ec1f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ec22: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ec25: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ec27: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92ec2a: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ec2b: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ec30: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x1e) | 0) >>> 0, (R.ecx >>> 0)); // 92ec32: mov dword ptr [esi + 0x1e], ecx
        R.eax = (R.m.u32(((0x9cf480) | 0) >>> 0)) | 0; // 92ec35: mov eax, dword ptr [0x9cf480]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ec3a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ec3d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ec40: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ec42: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ec47: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ec4a: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ec4b: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ec50: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x23) | 0) >>> 0, (R.edx >>> 0)); // 92ec52: mov dword ptr [esi + 0x23], edx
        R.eax = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 92ec55: mov eax, dword ptr [0x9cf260]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ec5a: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ec60: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ec63: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ec66: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ec68: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92ec6b: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ec6c: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ec71: mov ecx, dword ptr [eax]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 92ec73: mov dword ptr [ebp], ecx
        R.eax = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 92ec76: mov eax, dword ptr [0x9cf4dc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ec7b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ec7e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ec81: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ec83: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ec88: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ec8b: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ec8c: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ec91: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x2d) | 0) >>> 0, (R.edx >>> 0)); // 92ec93: mov dword ptr [esi + 0x2d], edx
        R.eax = (R.m.u32(((0x9cf298) | 0) >>> 0)) | 0; // 92ec96: mov eax, dword ptr [0x9cf298]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ec9b: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92eca1: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92eca4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92eca7: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92eca9: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92ecac: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ecad: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ecb2: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x32) | 0) >>> 0, (R.ecx >>> 0)); // 92ecb4: mov dword ptr [esi + 0x32], ecx
        R.eax = (R.m.u32(((0x9cf2a8) | 0) >>> 0)) | 0; // 92ecb7: mov eax, dword ptr [0x9cf2a8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ecbc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ecbf: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ecc2: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ecc4: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ecc9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92eccc: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92eccd: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ecd2: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x37) | 0) >>> 0, (R.edx >>> 0)); // 92ecd4: mov dword ptr [esi + 0x37], edx
        R.eax = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 92ecd7: mov eax, dword ptr [0x9cf484]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ecdc: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ece2: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ece5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ece8: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ecea: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92eced: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ecee: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ecf3: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 92ecf5: mov dword ptr [esi + 0x3c], ecx
        R.eax = (R.m.u32(((0x9cf430) | 0) >>> 0)) | 0; // 92ecf8: mov eax, dword ptr [0x9cf430]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ecfd: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ed00: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ed03: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ed05: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ed0a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ed0d: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ed0e: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ed13: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x41) | 0) >>> 0, (R.edx >>> 0)); // 92ed15: mov dword ptr [esi + 0x41], edx
        R.eax = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 92ed18: mov eax, dword ptr [0x9cf4f8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ed1d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ed23: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ed26: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ed29: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ed2b: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92ed2e: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ed2f: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ed34: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x46) | 0) >>> 0, (R.ecx >>> 0)); // 92ed36: mov dword ptr [esi + 0x46], ecx
        R.eax = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 92ed39: mov eax, dword ptr [0x9cf434]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ed3e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ed41: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ed44: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ed46: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ed4b: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ed4e: push ecx
        R.call(0x53b3d0, { n: 16, thisEcx: false, calleeClean: false }); // 92ed4f: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ed54: mov edx, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92ed56: add esp, 0x40
        R.m.w32(((R.esi + 0x4b) | 0) >>> 0, (R.edx >>> 0)); // 92ed59: mov dword ptr [esi + 0x4b], edx
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 92ed5c: mov eax, dword ptr [0x9cf314]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ed61: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ed67: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ed6a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ed6d: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ed6f: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92ed72: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ed73: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ed78: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 92ed7a: mov dword ptr [esi + 0x50], ecx
        R.eax = (R.m.u32(((0x9cf458) | 0) >>> 0)) | 0; // 92ed7d: mov eax, dword ptr [0x9cf458]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ed82: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ed85: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ed88: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ed8a: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ed8f: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ed92: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ed93: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ed98: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x55) | 0) >>> 0, (R.edx >>> 0)); // 92ed9a: mov dword ptr [esi + 0x55], edx
        R.eax = (R.m.u32(((0x9cf2dc) | 0) >>> 0)) | 0; // 92ed9d: mov eax, dword ptr [0x9cf2dc]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92eda2: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92eda8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92edab: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92edae: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92edb0: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92edb3: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92edb4: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92edb9: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x5a) | 0) >>> 0, (R.ecx >>> 0)); // 92edbb: mov dword ptr [esi + 0x5a], ecx
        R.eax = (R.m.u32(((0x9cf27c) | 0) >>> 0)) | 0; // 92edbe: mov eax, dword ptr [0x9cf27c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92edc3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92edc6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92edc9: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92edcb: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92edd0: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92edd3: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92edd4: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92edd9: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x5f) | 0) >>> 0, (R.edx >>> 0)); // 92eddb: mov dword ptr [esi + 0x5f], edx
        R.eax = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 92edde: mov eax, dword ptr [0x9cf218]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ede3: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ede9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92edec: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92edef: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92edf1: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92edf4: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92edf5: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92edfa: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 92edfc: mov dword ptr [esi + 0x64], ecx
        R.eax = (R.m.u32(((0x9cf400) | 0) >>> 0)) | 0; // 92edff: mov eax, dword ptr [0x9cf400]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ee04: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ee07: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ee0a: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ee0c: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ee11: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ee14: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ee15: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ee1a: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.edx >>> 0)); // 92ee1c: mov dword ptr [esi + 0x69], edx
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 92ee1f: mov eax, dword ptr [0x9cf2e4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ee24: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ee2a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ee2d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ee30: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ee32: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92ee35: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ee36: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ee3b: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x6e) | 0) >>> 0, (R.ecx >>> 0)); // 92ee3d: mov dword ptr [esi + 0x6e], ecx
        R.eax = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 92ee40: mov eax, dword ptr [0x9cf4a8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ee45: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ee48: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ee4b: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ee4d: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ee52: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ee55: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ee56: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ee5b: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.edx >>> 0)); // 92ee5d: mov dword ptr [esi + 0x73], edx
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 92ee60: mov eax, dword ptr [0x9cf360]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ee65: lea ecx, [eax + eax*8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ee68: mov edx, dword ptr [0xae23a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ee6e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ee71: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ee73: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92ee76: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ee77: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ee7c: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x78) | 0) >>> 0, (R.ecx >>> 0)); // 92ee7e: mov dword ptr [esi + 0x78], ecx
        R.eax = (R.m.u32(((0x9cf2d4) | 0) >>> 0)) | 0; // 92ee81: mov eax, dword ptr [0x9cf2d4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ee86: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ee89: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ee8c: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ee8e: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ee93: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ee96: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ee97: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ee9c: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x7d) | 0) >>> 0, (R.edx >>> 0)); // 92ee9e: mov dword ptr [esi + 0x7d], edx
        R.eax = (R.m.u32(((0x9cf2ac) | 0) >>> 0)) | 0; // 92eea1: mov eax, dword ptr [0x9cf2ac]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92eea6: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92eeac: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92eeaf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92eeb2: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92eeb4: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92eeb7: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92eeb8: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92eebd: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x82) | 0) >>> 0, (R.ecx >>> 0)); // 92eebf: mov dword ptr [esi + 0x82], ecx
        R.eax = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 92eec5: mov eax, dword ptr [0x9cf3d0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92eeca: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92eecd: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92eed0: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92eed2: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92eed7: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92eeda: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92eedb: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92eee0: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x87) | 0) >>> 0, (R.edx >>> 0)); // 92eee2: mov dword ptr [esi + 0x87], edx
        R.eax = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 92eee8: mov eax, dword ptr [0x9cf36c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92eeed: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92eef3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92eef6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92eef9: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92eefb: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92eefe: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92eeff: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ef04: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.ecx >>> 0)); // 92ef06: mov dword ptr [esi + 0x8c], ecx
        R.eax = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 92ef0c: mov eax, dword ptr [0x9cf244]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ef11: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ef14: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ef17: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ef19: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ef1e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ef21: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ef22: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ef27: mov edx, dword ptr [eax]
        R.m.w32(((R.esi + 0x91) | 0) >>> 0, (R.edx >>> 0)); // 92ef29: mov dword ptr [esi + 0x91], edx
        R.eax = (R.m.u32(((0x9cf448) | 0) >>> 0)) | 0; // 92ef2f: mov eax, dword ptr [0x9cf448]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ef34: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ef3a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 92ef3d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ef40: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 92ef42: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 92ef45: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 92ef46: call 0x53b3d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ef4b: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x96) | 0) >>> 0, (R.ecx >>> 0)); // 92ef4d: mov dword ptr [esi + 0x96], ecx
        R.eax = (R.m.u32(((0x9cf4d8) | 0) >>> 0)) | 0; // 92ef53: mov eax, dword ptr [0x9cf4d8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ef58: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ef5b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ef5e: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 92ef60: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 92ef65: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 92ef68: push ecx
        R.call(0x53b3d0, { n: 16, thisEcx: false, calleeClean: false }); // 92ef69: call 0x53b3d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92ef6e: mov edx, dword ptr [eax]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92ef70: add esp, 0x40
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 92ef73: xor ebp, ebp
        R.m.w32(((R.esi + 0x9b) | 0) >>> 0, (R.edx >>> 0)); // 92ef75: mov dword ptr [esi + 0x9b], edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 92ef7b: xor ecx, ecx
        R.edi = ((R.esi >>> 0)) | 0; // 92ef7d: mov edi, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x20); // 92ef7f: mov dword ptr [esp + 0x1c], 0x20
        pc = 0x92ef87; continue;
      case 0x92ef87:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 92ef87: mov eax, dword ptr [edi]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 92ef89: mov ebx, dword ptr [0xae23b4]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ef8f: add ebx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 92ef91: add ecx, 6
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92ef94: lea edx, [eax + eax*8]
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 92ef97: add edi, 5
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92ef9a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92ef9d: add edx, eax
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 92ef9f: lea eax, [ebx + edx*4]
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 92efa2: mov ebx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 92efa6: mov edx, dword ptr [ebx + 0x14]
        R.m.w32(((R.edx + R.ecx + -0x6) | 0) >>> 0, (R.eax >>> 0)); // 92efa9: mov dword ptr [edx + ecx - 6], eax
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 92efad: mov eax, dword ptr [ebx + 0x14]
        R.m.w8(((R.eax + R.ecx + -0x2) | 0) >>> 0, 0x6); // 92efb0: mov byte ptr [eax + ecx - 2], 6
        R.eax = ((R.ebp >>> 0)) | 0; // 92efb5: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 92efb7: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 92efb8: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 92efbb: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 92efbd: sar eax, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 92efc0: inc al
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 92efc2: inc ebp
        R.m.w8(((R.edi + -0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 92efc3: mov byte ptr [edi - 1], al
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 92efc6: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 92efca: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 92efcb: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x92ef87; continue; } // 92efcf: jne 0x92ef87
        pc = 0x92efd1; continue;
      case 0x92efd1:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 92efd1: mov ecx, dword ptr [ebx + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 92efd4: mov al, 1
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, 0x2); // 92efd6: mov byte ptr [ecx + 4], 2
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 92efda: mov edx, dword ptr [ebx + 0x14]
        R.m.w8(((R.edx + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 92efdd: mov byte ptr [edx + 0x4c], al
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 92efe0: mov ecx, dword ptr [ebx + 0x14]
        R.m.w8(((R.ecx + 0xac) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 92efe3: mov byte ptr [ecx + 0xac], al
        R.m.w16(((R.ebx + 0x36) | 0) >>> 0, 0x20); // 92efe9: mov word ptr [ebx + 0x36], 0x20
        pc = 0x92efef; continue;
      case 0x92efef:
        R.ebp = (R.pop()) | 0; // 92efef: pop ebp
        R.ebx = (R.pop()) | 0; // 92eff0: pop ebx
        R.eax = ((R.esi >>> 0)) | 0; // 92eff1: mov eax, esi
        R.edi = (R.pop()) | 0; // 92eff3: pop edi
        R.esi = (R.pop()) | 0; // 92eff4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 92eff5: add esp, 0x21c
        return R.ret(0); // 92effb: ret 
      default: throw new Error(`f_92e940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
