// 0x6ce310 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0850=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ce310(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ce310;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ce310:
        R.push((R.ecx >>> 0)); // 6ce310: push ecx
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6ce311: mov eax, dword ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 6ce315: push ebx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6ce316: mov edx, dword ptr [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 6ce31a: push ebp
        R.push((R.esi >>> 0)); // 6ce31b: push esi
        R.push((R.edi >>> 0)); // 6ce31c: push edi
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6ce31d: mov edi, dword ptr [esp + 0x20]
        R.ebp = ((R.ecx >>> 0)) | 0; // 6ce321: mov ebp, ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ce323: mov ecx, dword ptr [esp + 0x24]
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 6ce327: mov byte ptr [eax], 0
        R.m.w8(((R.edi) | 0) >>> 0, 0x0); // 6ce32a: mov byte ptr [edi], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce32d: xor bl, bl
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 6ce32f: mov byte ptr [ecx], 0
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ce332: mov ecx, dword ptr [esp + 0x2c]
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 6ce336: mov byte ptr [edx], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6ce339: mov byte ptr [esp + 0x13], 0
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 6ce33e: mov byte ptr [ecx], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce341: mov cl, byte ptr [esp + 0x18]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ce345: test cl, cl
        if (!R.zf) { pc = 0x6ce35a; continue; } // 6ce347: jne 0x6ce35a
        pc = 0x6ce349; continue;
      case 0x6ce349:
        R.esi = ((R.eax >>> 0)) | 0; // 6ce349: mov esi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce34b: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ce34f: test al, al
        if (R.zf) { pc = 0x6ce368; continue; } // 6ce351: je 0x6ce368
        pc = 0x6ce353; continue;
      case 0x6ce353:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6ce353: mov byte ptr [esp + 0x13], 1
        pc = 0x6ce368; continue; // 6ce358: jmp 0x6ce368
      case 0x6ce35a:
        R.esi = ((R.edi >>> 0)) | 0; // 6ce35a: mov esi, edi
        R.edi = ((R.eax >>> 0)) | 0; // 6ce35c: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce35e: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ce362: test al, al
        if (R.zf) { pc = 0x6ce368; continue; } // 6ce364: je 0x6ce368
        pc = 0x6ce366; continue;
      case 0x6ce366:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ce366: mov bl, 1
        pc = 0x6ce368; continue;
      case 0x6ce368:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce368: mov dl, byte ptr [ebp + 0xf5bd]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce36e: mov byte ptr [esi], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce370: mov al, byte ptr [ebp + 0xf5f3]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ce376: mov byte ptr [edi], al
        R.ecx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6ce378: mov ecx, dword ptr [ebp + 0x4792]
        R.edx = (((R.m.u16(((R.ecx + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ce37e: movsx edx, word ptr [ecx + 0x30]
        R.push((R.edx >>> 0)); // 6ce382: push edx
        R.call(0x4b0850, { n: 1, thisEcx: false, calleeClean: false }); // 6ce383: call 0x4b0850
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ce388: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6ce38b: cmp al, 3
        if (!R.zf) { pc = 0x6ce396; continue; } // 6ce38d: jne 0x6ce396
        pc = 0x6ce38f; continue;
      case 0x6ce38f:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ce38f: mov eax, dword ptr [esp + 0x2c]
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 6ce393: mov byte ptr [eax], 1
        pc = 0x6ce396; continue;
      case 0x6ce396:
        R.ecx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6ce396: mov ecx, dword ptr [ebp + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce39c: mov al, byte ptr [ecx + 0x4b]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6ce39f: cmp al, 0xff
        if (R.zf) { pc = 0x6ce43a; continue; } // 6ce3a1: je 0x6ce43a
        pc = 0x6ce3a7; continue;
      case 0x6ce3a7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce3a7: mov dl, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce3a9: add dl, al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce3ab: mov byte ptr [esi], dl
        R.edx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6ce3ad: mov edx, dword ptr [ebp + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce3b3: mov cl, byte ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce3b5: mov al, byte ptr [edx + 0x4c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce3b8: add cl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ce3ba: mov byte ptr [edi], cl
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6ce3bc: mov ecx, dword ptr [esp + 0x28]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce3c0: movsx eax, bl
        R.m.w8(((R.ecx) | 0) >>> 0, 0x1); // 6ce3c3: mov byte ptr [ecx], 1
        R.edx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce3c6: movsx edx, byte ptr [esi]
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce3c9: movsx ecx, byte ptr [esp + 0x13]
        R.esi = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce3ce: movsx esi, byte ptr [edi]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ce3d1: add edx, ecx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6ce3d3: add esi, eax
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 6ce3d5: cmp edx, esi
        if (!R.zf) { pc = 0x6ce43a; continue; } // 6ce3d7: jne 0x6ce43a
        pc = 0x6ce3d9; continue;
      case 0x6ce3d9:
        R.esi = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6ce3d9: mov esi, dword ptr [ebp + 0x4792]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ce3df: mov dx, word ptr [esi + 0x38]
        R.logic(((R.edx >>> 0) & 0xff) & 0x4, 8); // 6ce3e3: test dl, 4
        if (!R.zf) { pc = 0x6ce43a; continue; } // 6ce3e6: jne 0x6ce43a
        pc = 0x6ce3e8; continue;
      case 0x6ce3e8:
        R.edx = (R.logic((R.edx >>> 0) & 0x4000, 32)) | 0; // 6ce3e8: and edx, 0x4000
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6ce3ee: test dx, dx
        if (R.zf) { pc = 0x6ce3fe; continue; } // 6ce3f1: je 0x6ce3fe
        pc = 0x6ce3f3; continue;
      case 0x6ce3f3:
        R.sub(R.m.u16(((R.ebp + 0x8ed4) | 0) >>> 0), 0x3de, 16); // 6ce3f3: cmp word ptr [ebp + 0x8ed4], 0x3de
        if (R.cLE) { pc = 0x6ce43a; continue; } // 6ce3fc: jle 0x6ce43a
        pc = 0x6ce3fe; continue;
      case 0x6ce3fe:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce3fe: mov dl, byte ptr [esp + 0x18]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ce402: test dl, dl
        if (!R.zf) { pc = 0x6ce421; continue; } // 6ce404: jne 0x6ce421
        pc = 0x6ce406; continue;
      case 0x6ce406:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ce406: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce408: mov al, byte ptr [ebp + 0xf5f3]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ce40e: add eax, ecx
        R.ecx = (((R.m.u8(((R.esi + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce410: movsx ecx, byte ptr [esi + 0x4b]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6ce414: cmp eax, ecx
        if (!R.cL) { pc = 0x6ce43a; continue; } // 6ce416: jge 0x6ce43a
        pc = 0x6ce418; continue;
      case 0x6ce418:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ce418: mov edx, dword ptr [esp + 0x24]
        R.m.w8(((R.edx) | 0) >>> 0, 0x1); // 6ce41c: mov byte ptr [edx], 1
        pc = 0x6ce43a; continue; // 6ce41f: jmp 0x6ce43a
      case 0x6ce421:
        R.edx = (((R.m.u8(((R.esi + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce421: movsx edx, byte ptr [esi + 0x4b]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ce425: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce427: mov cl, byte ptr [ebp + 0xf5f3]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ce42d: add ecx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6ce42f: cmp ecx, edx
        if (R.cLE) { pc = 0x6ce43a; continue; } // 6ce431: jle 0x6ce43a
        pc = 0x6ce433; continue;
      case 0x6ce433:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ce433: mov eax, dword ptr [esp + 0x24]
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 6ce437: mov byte ptr [eax], 1
        pc = 0x6ce43a; continue;
      case 0x6ce43a:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ce43a: mov ecx, dword ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 6ce43e: pop edi
        R.esi = (R.pop()) | 0; // 6ce43f: pop esi
        R.ebp = (R.pop()) | 0; // 6ce440: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce441: mov al, byte ptr [ecx]
        R.ebx = (R.pop()) | 0; // 6ce443: pop ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ce444: test al, al
        if (R.zf) { pc = 0x6ce44e; continue; } // 6ce446: je 0x6ce44e
        pc = 0x6ce448; continue;
      case 0x6ce448:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ce448: mov al, 1
        R.ecx = (R.pop()) | 0; // 6ce44a: pop ecx
        return R.ret(7); // 6ce44b: ret 0x1c
      case 0x6ce44e:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6ce44e: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6ce452: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce456: mov al, byte ptr [edx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce458: mov dl, byte ptr [ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ce45a: sub eax, edx
        R.ecx = (R.pop()) | 0; // 6ce45c: pop ecx
        return R.ret(7); // 6ce45d: ret 0x1c
      default: throw new Error(`f_6ce310: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
