// 0x5c5040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c5040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c5040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c5040:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 5c5040: sub esp, 0x20
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c5043: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c5047: mov edx, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5c504d: mov dword ptr [esp + 4], ecx
        R.push((R.ebx >>> 0)); // 5c5051: push ebx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c5052: mov eax, dword ptr [eax]
        R.push((R.ebp >>> 0)); // 5c5054: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5c5055: mov ebp, dword ptr [esp + 0x34]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c5059: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c505b: lea ecx, [eax + eax*8]
        R.push((R.esi >>> 0)); // 5c505e: push esi
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c505f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c5062: add ecx, eax
        R.push((R.edi >>> 0)); // 5c5064: push edi
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c5065: mov edi, dword ptr [esp + 0x38]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c5069: xor eax, eax
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 5c506b: lea ebx, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5c506e: mov ecx, dword ptr [esp + 0x44]
        R.push(0x5c5290); // 5c5072: push 0x5c5290
        R.push(0x4); // 5c5077: push 4
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c5079: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c507b: mov dword ptr [esp + 0x20], eax
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c507f: mov byte ptr [esp + 0x24], al
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.eax >>> 0)); // 5c5083: mov dword ptr [esp + 0x2a], eax
        R.m.w16(((R.esp + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c5087: mov word ptr [esp + 0x2e], ax
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c508c: mov word ptr [esp + 0x30], ax
        R.m.w32(((R.esp + 0x32) | 0) >>> 0, (R.eax >>> 0)); // 5c5091: mov dword ptr [esp + 0x32], eax
        R.push((R.ebp >>> 0)); // 5c5095: push ebp
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5c5096: lea ecx, [esp + 0x1c]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 5c509a: lea eax, [esp + 0x24]
        R.push((R.edi >>> 0)); // 5c509e: push edi
        R.push((R.ecx >>> 0)); // 5c509f: push ecx
        R.m.w8(((R.esp + 0x31) | 0) >>> 0, 0xff); // 5c50a0: mov byte ptr [esp + 0x31], 0xff
        R.m.w32(((R.esp + 0x32) | 0) >>> 0, (R.edx >>> 0)); // 5c50a5: mov dword ptr [esp + 0x32], edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5c50a9: mov dword ptr [esp + 0x24], eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5c50ad: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 5c50b2: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c50b4: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c50b7: test esi, esi
        if (R.zf) { pc = 0x5c5252; continue; } // 5c50b9: je 0x5c5252
        pc = 0x5c50bf; continue;
      case 0x5c50bf:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5c50bf: cmp esi, edi
        if (R.cBE) { pc = 0x5c50dd; continue; } // 5c50c1: jbe 0x5c50dd
        pc = 0x5c50c3; continue;
      case 0x5c50c3:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5c50c3: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c50c7: mov eax, dword ptr [edx]
        pc = 0x5c50c9; continue;
      case 0x5c50c9:
        R.ecx = (R.m.u32(((R.esi + -0x4) | 0) >>> 0)) | 0; // 5c50c9: mov ecx, dword ptr [esi - 4]
        R.esi = (R.sub((R.esi >>> 0), 0x4, 32)) | 0; // 5c50cc: sub esi, 4
        R.sub(R.m.u32(((R.ecx + 0x6) | 0) >>> 0), (R.eax >>> 0), 32); // 5c50cf: cmp dword ptr [ecx + 6], eax
        if (!R.zf) { pc = 0x5c50da; continue; } // 5c50d2: jne 0x5c50da
        pc = 0x5c50d4; continue;
      case 0x5c50d4:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5c50d4: cmp esi, edi
        if (!R.cBE) { pc = 0x5c50c9; continue; } // 5c50d6: ja 0x5c50c9
        pc = 0x5c50d8; continue;
      case 0x5c50d8:
        pc = 0x5c50dd; continue; // 5c50d8: jmp 0x5c50dd
      case 0x5c50da:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5c50da: add esi, 4
        pc = 0x5c50dd; continue;
      case 0x5c50dd:
        R.edi = (((R.edi + R.ebp * 4 + -0x4) | 0)) | 0; // 5c50dd: lea edi, [edi + ebp*4 - 4]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5c50e1: cmp esi, edi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 5c50e3: mov dword ptr [esp + 0x3c], edi
        if (!R.cf) { pc = 0x5c5252; continue; } // 5c50e7: jae 0x5c5252
        pc = 0x5c50ed; continue;
      case 0x5c50ed:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c50ed: mov edi, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c50ef: mov ecx, dword ptr [0xae23b4]
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5c50f5: mov ebp, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c50f9: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c50fb: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c50fe: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c5101: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c5103: add eax, ecx
        R.sub(R.m.u32(((R.eax + R.edx * 4 + 0x53) | 0) >>> 0), (R.ebp >>> 0), 32); // 5c5105: cmp dword ptr [eax + edx*4 + 0x53], ebp
        if (!R.zf) { pc = 0x5c5252; continue; } // 5c5109: jne 0x5c5252
        pc = 0x5c510f; continue;
      case 0x5c510f:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c510f: mov eax, dword ptr [edi]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c5111: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c5113: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c5116: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c5119: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c511b: mov al, byte ptr [esp + 0x40]
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 5c511f: lea ebp, [ecx + edx*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5122: mov cl, byte ptr [edi + 5]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5c5125: cmp cl, al
        if (!R.cLE) { pc = 0x5c5243; continue; } // 5c5127: jg 0x5c5243
        pc = 0x5c512d; continue;
      case 0x5c512d:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c512d: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c5131: xor ecx, ecx
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c5133: movsx eax, word ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x34e8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c513a: mov cx, word ptr [edx + 0x34e8]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c5141: cmp eax, ecx
        if (!R.zf) { pc = 0x5c5158; continue; } // 5c5143: jne 0x5c5158
        pc = 0x5c5145; continue;
      case 0x5c5145:
        R.ecx = (R.m.u32(((R.ebp + 0x1db) | 0) >>> 0)) | 0; // 5c5145: mov ecx, dword ptr [ebp + 0x1db]
        R.eax = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 5c514b: mov eax, dword ptr [0x9cf6f8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5c5150: cmp ecx, eax
        if (R.zf) { pc = 0x5c5243; continue; } // 5c5152: je 0x5c5243
        pc = 0x5c5158; continue;
      case 0x5c5158:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 5c5158: cmp ebx, ebp
        if (R.zf) { pc = 0x5c5243; continue; } // 5c515a: je 0x5c5243
        pc = 0x5c5160; continue;
      case 0x5c5160:
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c5160: mov eax, dword ptr [edi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5163: test eax, eax
        if (R.zf) { pc = 0x5c5193; continue; } // 5c5165: je 0x5c5193
        pc = 0x5c5167; continue;
      case 0x5c5167:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c5167: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c516a: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c516d: mov ecx, dword ptr [edi + 0xa]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c5170: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5175: test eax, eax
        if (R.zf) { pc = 0x5c5193; continue; } // 5c5177: je 0x5c5193
        pc = 0x5c5179; continue;
      case 0x5c5179:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5c5179: mov ecx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c517d: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 5c517f: cmp eax, dword ptr [ecx]
        if (R.zf) { pc = 0x5c5243; continue; } // 5c5181: je 0x5c5243
        pc = 0x5c5187; continue;
      case 0x5c5187:
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c5187: mov ecx, dword ptr [edi + 0xa]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c518a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c518f: test eax, eax
        if (!R.zf) { pc = 0x5c5179; continue; } // 5c5191: jne 0x5c5179
        pc = 0x5c5193; continue;
      case 0x5c5193:
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + 0xb3) | 0) >>> 0), 32); // 5c5193: cmp ebx, dword ptr [ebp + 0xb3]
        if (R.zf) { pc = 0x5c5243; continue; } // 5c5199: je 0x5c5243
        pc = 0x5c519f; continue;
      case 0x5c519f:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0xb3) | 0) >>> 0), 32); // 5c519f: cmp ebp, dword ptr [ebx + 0xb3]
        if (R.zf) { pc = 0x5c5243; continue; } // 5c51a5: je 0x5c5243
        pc = 0x5c51ab; continue;
      case 0x5c51ab:
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + 0xb7) | 0) >>> 0), 32); // 5c51ab: cmp ebx, dword ptr [ebp + 0xb7]
        if (R.zf) { pc = 0x5c5243; continue; } // 5c51b1: je 0x5c5243
        pc = 0x5c51b7; continue;
      case 0x5c51b7:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0xb7) | 0) >>> 0), 32); // 5c51b7: cmp ebp, dword ptr [ebx + 0xb7]
        if (R.zf) { pc = 0x5c5243; continue; } // 5c51bd: je 0x5c5243
        pc = 0x5c51c3; continue;
      case 0x5c51c3:
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + 0xbb) | 0) >>> 0), 32); // 5c51c3: cmp ebx, dword ptr [ebp + 0xbb]
        if (R.zf) { pc = 0x5c5243; continue; } // 5c51c9: je 0x5c5243
        pc = 0x5c51cb; continue;
      case 0x5c51cb:
        R.sub((R.ebp >>> 0), R.m.u32(((R.ebx + 0xbb) | 0) >>> 0), 32); // 5c51cb: cmp ebp, dword ptr [ebx + 0xbb]
        if (R.zf) { pc = 0x5c5243; continue; } // 5c51d1: je 0x5c5243
        pc = 0x5c51d3; continue;
      case 0x5c51d3:
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 5c51d3: mov ecx, dword ptr [ebp + 0x53]
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 5c51d6: mov eax, dword ptr [ebx + 0x53]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x110) | 0) >>> 0), 32); // 5c51d9: cmp eax, dword ptr [ecx + 0x110]
        if (R.zf) { pc = 0x5c5209; continue; } // 5c51df: je 0x5c5209
        pc = 0x5c51e1; continue;
      case 0x5c51e1:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x110) | 0) >>> 0), 32); // 5c51e1: cmp ecx, dword ptr [eax + 0x110]
        if (R.zf) { pc = 0x5c5209; continue; } // 5c51e7: je 0x5c5209
        pc = 0x5c51e9; continue;
      case 0x5c51e9:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x114) | 0) >>> 0), 32); // 5c51e9: cmp eax, dword ptr [ecx + 0x114]
        if (R.zf) { pc = 0x5c5209; continue; } // 5c51ef: je 0x5c5209
        pc = 0x5c51f1; continue;
      case 0x5c51f1:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x114) | 0) >>> 0), 32); // 5c51f1: cmp ecx, dword ptr [eax + 0x114]
        if (R.zf) { pc = 0x5c5209; continue; } // 5c51f7: je 0x5c5209
        pc = 0x5c51f9; continue;
      case 0x5c51f9:
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x118) | 0) >>> 0), 32); // 5c51f9: cmp eax, dword ptr [ecx + 0x118]
        if (R.zf) { pc = 0x5c5209; continue; } // 5c51ff: je 0x5c5209
        pc = 0x5c5201; continue;
      case 0x5c5201:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x118) | 0) >>> 0), 32); // 5c5201: cmp ecx, dword ptr [eax + 0x118]
        if (!R.zf) { pc = 0x5c5217; continue; } // 5c5207: jne 0x5c5217
        pc = 0x5c5209; continue;
      case 0x5c5209:
        R.push(0x2); // 5c5209: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c520b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c5210: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5213: test eax, eax
        if (R.zf) { pc = 0x5c5243; continue; } // 5c5215: je 0x5c5243
        pc = 0x5c5217; continue;
      case 0x5c5217:
        R.edx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 5c5217: mov edx, dword ptr [ebx + 0x57]
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 5c521a: mov eax, dword ptr [ebp + 0x57]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c521d: cmp edx, eax
        if (R.zf) { pc = 0x5c5243; continue; } // 5c521f: je 0x5c5243
        pc = 0x5c5221; continue;
      case 0x5c5221:
        R.push(0x3); // 5c5221: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c5223: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5228: mov cl, byte ptr [edi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5c522b: add al, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c522d: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5c5230: cmp cl, al
        if (!R.cLE) { pc = 0x5c5243; continue; } // 5c5232: jg 0x5c5243
        pc = 0x5c5234; continue;
      case 0x5c5234:
        R.push(0x2); // 5c5234: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c5236: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c523b: add esp, 4
        R.sub((R.eax >>> 0), 0x1, 32); // 5c523e: cmp eax, 1
        if (R.zf) { pc = 0x5c525e; continue; } // 5c5241: je 0x5c525e
        pc = 0x5c5243; continue;
      case 0x5c5243:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5c5243: mov eax, dword ptr [esp + 0x3c]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5c5247: add esi, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5c524a: cmp esi, eax
        if (R.cf) { pc = 0x5c50ed; continue; } // 5c524c: jb 0x5c50ed
        pc = 0x5c5252; continue;
      case 0x5c5252:
        R.edi = (R.pop()) | 0; // 5c5252: pop edi
        R.esi = (R.pop()) | 0; // 5c5253: pop esi
        R.ebp = (R.pop()) | 0; // 5c5254: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c5255: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5c5257: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5c5258: add esp, 0x20
        return R.ret(5); // 5c525b: ret 0x14
      case 0x5c525e:
        R.eax = ((R.edi >>> 0)) | 0; // 5c525e: mov eax, edi
        R.edi = (R.pop()) | 0; // 5c5260: pop edi
        R.esi = (R.pop()) | 0; // 5c5261: pop esi
        R.ebp = (R.pop()) | 0; // 5c5262: pop ebp
        R.ebx = (R.pop()) | 0; // 5c5263: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5c5264: add esp, 0x20
        return R.ret(5); // 5c5267: ret 0x14
      default: throw new Error(`f_5c5040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
