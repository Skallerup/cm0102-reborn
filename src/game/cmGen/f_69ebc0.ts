// 0x69ebc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 4d0b50=1tc, 53b900=1, 549f70=4tc, 5e8290=9, 690730=2c, 690890=2c, 694c80=1tc, 69ba50=2tc, 6a2e00=4c, 7874b0=2tc, 7f7270=1tc, 8674e0=1tc, 8b2470=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69ebc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69ebc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x69ebc0:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 69ebc0: sub esp, 0x214
        R.push((R.ebx >>> 0)); // 69ebc6: push ebx
        R.push((R.ebp >>> 0)); // 69ebc7: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 69ebc8: mov ebp, dword ptr [esp + 0x220]
        R.push((R.esi >>> 0)); // 69ebcf: push esi
        R.push((R.edi >>> 0)); // 69ebd0: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 69ebd1: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 69ebd3: push ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 69ebd4: mov dword ptr [esp + 0x14], ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69ebd8: call 0x53b900
        R.esi = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 69ebdd: mov esi, dword ptr [esp + 0x230]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69ebe4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ebe7: test eax, eax
        if (R.zf) { pc = 0x69ebfd; continue; } // 69ebe9: je 0x69ebfd
        pc = 0x69ebeb; continue;
      case 0x69ebeb:
        R.edi = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 69ebeb: mov edi, dword ptr [esi + 0x24]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69ebee: test edi, edi
        if (R.zf) { pc = 0x69ebfd; continue; } // 69ebf0: je 0x69ebfd
        pc = 0x69ebf2; continue;
      case 0x69ebf2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ebf2: mov al, byte ptr [esi + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 69ebf5: cmp al, 5
        if (R.zf) { pc = 0x69ec18; continue; } // 69ebf7: je 0x69ec18
        pc = 0x69ebf9; continue;
      case 0x69ebf9:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 69ebf9: cmp al, 0xc
        if (R.zf) { pc = 0x69ec18; continue; } // 69ebfb: je 0x69ec18
        pc = 0x69ebfd; continue;
      case 0x69ebfd:
        R.push((R.ebp >>> 0)); // 69ebfd: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69ebfe: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69ec03: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ec06: test eax, eax
        if (!R.zf) { pc = 0x69ec11; continue; } // 69ec08: jne 0x69ec11
        pc = 0x69ec0a; continue;
      case 0x69ec0a:
        R.edi = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 69ec0a: mov edi, dword ptr [esi + 0x39]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69ec0d: test edi, edi
        if (!R.zf) { pc = 0x69ec20; continue; } // 69ec0f: jne 0x69ec20
        pc = 0x69ec11; continue;
      case 0x69ec11:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 69ec11: xor edi, edi
        pc = 0x69eccc; continue; // 69ec13: jmp 0x69eccc
      case 0x69ec18:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69ec18: test edi, edi
        if (R.zf) { pc = 0x69eccc; continue; } // 69ec1a: je 0x69eccc
        pc = 0x69ec20; continue;
      case 0x69ec20:
        R.push((R.ebp >>> 0)); // 69ec20: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69ec21: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69ec26: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ec29: test eax, eax
        if (!R.zf) { pc = 0x69ec65; continue; } // 69ec2b: jne 0x69ec65
        pc = 0x69ec2d; continue;
      case 0x69ec2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ec2d: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 69ec30: cmp al, 5
        if (R.zf) { pc = 0x69ec38; continue; } // 69ec32: je 0x69ec38
        pc = 0x69ec34; continue;
      case 0x69ec34:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 69ec34: cmp al, 0xc
        if (!R.zf) { pc = 0x69ec65; continue; } // 69ec36: jne 0x69ec65
        pc = 0x69ec38; continue;
      case 0x69ec38:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0x39) | 0) >>> 0), 32); // 69ec38: cmp edi, dword ptr [esi + 0x39]
        if (!R.zf) { pc = 0x69ec65; continue; } // 69ec3b: jne 0x69ec65
        pc = 0x69ec3d; continue;
      case 0x69ec3d:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 69ec3d: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ec40: test eax, eax
        if (R.zf) { pc = 0x69eca0; continue; } // 69ec42: je 0x69eca0
        pc = 0x69ec44; continue;
      case 0x69ec44:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ec44: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 69ec4a: test cl, cl
        if (R.zf) { pc = 0x69eca0; continue; } // 69ec4c: je 0x69eca0
        pc = 0x69ec4e; continue;
      case 0x69ec4e:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 69ec4e: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ec51: test eax, eax
        if (R.zf) { pc = 0x69eca0; continue; } // 69ec53: je 0x69eca0
        pc = 0x69ec55; continue;
      case 0x69ec55:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69ec55: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69ec57: mov ecx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 69ec5d: cmp dword ptr [ecx + eax*4], 0
        if (R.zf) { pc = 0x69eca0; continue; } // 69ec61: je 0x69eca0
        pc = 0x69ec63; continue;
      case 0x69ec63:
        pc = 0x69ec97; continue; // 69ec63: jmp 0x69ec97
      case 0x69ec65:
        R.push((R.ebp >>> 0)); // 69ec65: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69ec66: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69ec6b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ec6e: test eax, eax
        if (R.zf) { pc = 0x69eca0; continue; } // 69ec70: je 0x69eca0
        pc = 0x69ec72; continue;
      case 0x69ec72:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ec72: mov al, byte ptr [esi + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 69ec75: cmp al, 5
        if (R.zf) { pc = 0x69ec7d; continue; } // 69ec77: je 0x69ec7d
        pc = 0x69ec79; continue;
      case 0x69ec79:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 69ec79: cmp al, 0xc
        if (!R.zf) { pc = 0x69eca0; continue; } // 69ec7b: jne 0x69eca0
        pc = 0x69ec7d; continue;
      case 0x69ec7d:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0x24) | 0) >>> 0), 32); // 69ec7d: cmp edi, dword ptr [esi + 0x24]
        if (!R.zf) { pc = 0x69eca0; continue; } // 69ec80: jne 0x69eca0
        pc = 0x69ec82; continue;
      case 0x69ec82:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0xdac, 16); // 69ec82: cmp word ptr [edi + 0x80], 0xdac
        if (R.cLE) { pc = 0x69eca0; continue; } // 69ec8b: jle 0x69eca0
        pc = 0x69ec8d; continue;
      case 0x69ec8d:
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 69ec8d: mov edx, dword ptr [edi + 0x53]
        R.eax = (R.m.u32(((R.edx + 0x71) | 0) >>> 0)) | 0; // 69ec90: mov eax, dword ptr [edx + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ec93: test eax, eax
        if (!R.zf) { pc = 0x69eca0; continue; } // 69ec95: jne 0x69eca0
        pc = 0x69ec97; continue;
      case 0x69ec97:
        R.push((R.esi >>> 0)); // 69ec97: push esi
        R.push((R.edi >>> 0)); // 69ec98: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69ec99: mov ecx, ebx
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 69ec9b: call 0x69ba50
        pc = 0x69eca0; continue;
      case 0x69eca0:
        R.push((R.ebp >>> 0)); // 69eca0: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69eca1: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69eca6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69eca9: test eax, eax
        if (!R.zf) { pc = 0x69eccc; continue; } // 69ecab: jne 0x69eccc
        pc = 0x69ecad; continue;
      case 0x69ecad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69ecad: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 69ecb0: cmp al, 0xf
        if (R.zf) { pc = 0x69ecb8; continue; } // 69ecb2: je 0x69ecb8
        pc = 0x69ecb4; continue;
      case 0x69ecb4:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 69ecb4: cmp al, 0xc
        if (!R.zf) { pc = 0x69eccc; continue; } // 69ecb6: jne 0x69eccc
        pc = 0x69ecb8; continue;
      case 0x69ecb8:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 69ecb8: cmp al, 0xc
        if (R.zf) { pc = 0x69ecc0; continue; } // 69ecba: je 0x69ecc0
        pc = 0x69ecbc; continue;
      case 0x69ecbc:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 69ecbc: cmp al, 0xf
        if (!R.zf) { pc = 0x69eccc; continue; } // 69ecbe: jne 0x69eccc
        pc = 0x69ecc0; continue;
      case 0x69ecc0:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69ecc0: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 69ecc6: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 69ecc7: call 0x4d0b50
        pc = 0x69eccc; continue;
      case 0x69eccc:
        R.push(0xffffffff); // 69eccc: push -1
        R.push(0x7b3); // 69ecce: push 0x7b3
        R.push(0x7); // 69ecd3: push 7
        R.push(0x17); // 69ecd5: push 0x17
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 69ecd7: lea ecx, [esp + 0x2c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 69ecdb: call 0x549f70
        R.push((R.eax >>> 0)); // 69ece0: push eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 69ece1: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 69ece5: push eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69ece6: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69ece9: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69ecec: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 69ecef: mov eax, dword ptr [ebx]
        R.ecx = (((R.edx + R.eax + 0x20) | 0)) | 0; // 69ecf1: lea ecx, [edx + eax + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 69ecf5: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69ecfa: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ecfd: test eax, eax
        if (!R.zf) { pc = 0x69ed64; continue; } // 69ecff: jne 0x69ed64
        pc = 0x69ed01; continue;
      case 0x69ed01:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69ed01: lea ecx, [esp + 0x24]
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69ed05: lea edx, [esp + 0x124]
        R.push((R.ecx >>> 0)); // 69ed0c: push ecx
        R.push((R.edx >>> 0)); // 69ed0d: push edx
        R.push(0x0); // 69ed0e: push 0
        R.push(0x0); // 69ed10: push 0
        R.push(0x9f18a4); // 69ed12: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69ed17: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69ed1c: add esp, 0x14
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69ed1f: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69ed23: lea ecx, [esp + 0x124]
        R.push(0x3480); // 69ed2a: push 0x3480
        R.push((R.eax >>> 0)); // 69ed2f: push eax
        R.push((R.ecx >>> 0)); // 69ed30: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69ed31: call 0x90d130
        R.push((R.eax >>> 0)); // 69ed36: push eax
        R.push(0x9870e8); // 69ed37: push 0x9870e8
        R.push(0xae24d0); // 69ed3c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69ed41: call 0x944c9f
        R.push(0x0); // 69ed46: push 0
        R.push(0xae24d0); // 69ed48: push 0xae24d0
        R.push(0x9870e0); // 69ed4d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69ed52: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69ed57: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69ed5a: mov dword ptr [0xb67a34], 0
        pc = 0x69ed64; continue;
      case 0x69ed64:
        R.push((R.ebp >>> 0)); // 69ed64: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69ed65: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69ed6a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ed6d: test eax, eax
        if (!R.zf) { pc = 0x69f174; continue; } // 69ed6f: jne 0x69f174
        pc = 0x69ed75; continue;
      case 0x69ed75:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69ed75: test edi, edi
        if (R.zf) { pc = 0x69f162; continue; } // 69ed77: je 0x69f162
        pc = 0x69ed7d; continue;
      case 0x69ed7d:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0x39) | 0) >>> 0), 32); // 69ed7d: cmp edi, dword ptr [esi + 0x39]
        if (!R.zf) { pc = 0x69f162; continue; } // 69ed80: jne 0x69f162
        pc = 0x69ed86; continue;
      case 0x69ed86:
        R.eax = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 69ed86: movsx eax, byte ptr [esi + 0x3d]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 69ed8a: add eax, -5
        R.sub((R.eax >>> 0), 0xa, 32); // 69ed8d: cmp eax, 0xa
        if (!R.cBE) { pc = 0x69f131; continue; } // 69ed90: ja 0x69f131
        pc = 0x69ed96; continue;
      case 0x69ed96:
        pc = [0x69f09c, 0x69f007, 0x69f131, 0x69f007, 0x69f131, 0x69f131, 0x69eea7, 0x69ef3c, 0x69f131, 0x69f131, 0x69ed9d][R.eax >>> 0]; continue; // 69ed96: jmp dword ptr [eax*4 + 0x69f75c]
      case 0x69ed9d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69ed9d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69eda0: test eax, eax
        if (R.zf) { pc = 0x69edaf; continue; } // 69eda2: je 0x69edaf
        pc = 0x69eda4; continue;
      case 0x69eda4:
        R.push((R.edi >>> 0)); // 69eda4: push edi
        R.push((R.esi >>> 0)); // 69eda5: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69eda6: mov ecx, ebx
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69eda8: call 0x690730
        pc = 0x69ee12; continue; // 69edad: jmp 0x69ee12
      case 0x69edaf:
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69edaf: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69edb6: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 69edba: push edx
        R.push((R.eax >>> 0)); // 69edbb: push eax
        R.push(0x0); // 69edbc: push 0
        R.push(0x0); // 69edbe: push 0
        R.push(0x9f18a4); // 69edc0: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69edc5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69edca: add esp, 0x14
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69edcd: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 69edd4: lea edx, [esp + 0x24]
        R.push(0x3491); // 69edd8: push 0x3491
        R.push((R.ecx >>> 0)); // 69eddd: push ecx
        R.push((R.edx >>> 0)); // 69edde: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69eddf: call 0x90d130
        R.push((R.eax >>> 0)); // 69ede4: push eax
        R.push(0x9870e8); // 69ede5: push 0x9870e8
        R.push(0xae24d0); // 69edea: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69edef: call 0x944c9f
        R.push(0x0); // 69edf4: push 0
        R.push(0xae24d0); // 69edf6: push 0xae24d0
        R.push(0x9870e0); // 69edfb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69ee00: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69ee05: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69ee08: mov dword ptr [0xb67a34], 0
        pc = 0x69ee12; continue;
      case 0x69ee12:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69ee12: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ee15: test eax, eax
        if (R.zf) { pc = 0x69ee33; continue; } // 69ee17: je 0x69ee33
        pc = 0x69ee19; continue;
      case 0x69ee19:
        R.push((R.edi >>> 0)); // 69ee19: push edi
        R.push((R.esi >>> 0)); // 69ee1a: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69ee1b: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69ee1d: call 0x690890
        R.push(0x2); // 69ee22: push 2
        R.push((R.ebp >>> 0)); // 69ee24: push ebp
        R.push((R.edi >>> 0)); // 69ee25: push edi
        R.push((R.esi >>> 0)); // 69ee26: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69ee27: mov ecx, ebx
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69ee29: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69ee2e: jmp 0x69f4e8
      case 0x69ee33:
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 69ee33: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69ee3a: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 69ee3e: push eax
        R.push((R.ecx >>> 0)); // 69ee3f: push ecx
        R.push(0x0); // 69ee40: push 0
        R.push(0x0); // 69ee42: push 0
        R.push(0x9f18a4); // 69ee44: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69ee49: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69ee4e: add esp, 0x14
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69ee51: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69ee58: lea eax, [esp + 0x24]
        R.push(0x3497); // 69ee5c: push 0x3497
        R.push((R.edx >>> 0)); // 69ee61: push edx
        R.push((R.eax >>> 0)); // 69ee62: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69ee63: call 0x90d130
        R.push((R.eax >>> 0)); // 69ee68: push eax
        R.push(0x9870e8); // 69ee69: push 0x9870e8
        R.push(0xae24d0); // 69ee6e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69ee73: call 0x944c9f
        R.push(0x0); // 69ee78: push 0
        R.push(0xae24d0); // 69ee7a: push 0xae24d0
        R.push(0x9870e0); // 69ee7f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69ee84: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69ee89: add esp, 0x24
        R.ecx = ((R.ebx >>> 0)) | 0; // 69ee8c: mov ecx, ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69ee8e: mov dword ptr [0xb67a34], 0
        R.push(0x2); // 69ee98: push 2
        R.push((R.ebp >>> 0)); // 69ee9a: push ebp
        R.push((R.edi >>> 0)); // 69ee9b: push edi
        R.push((R.esi >>> 0)); // 69ee9c: push esi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69ee9d: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69eea2: jmp 0x69f4e8
      case 0x69eea7:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69eea7: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69eeaa: test eax, eax
        if (R.zf) { pc = 0x69eec8; continue; } // 69eeac: je 0x69eec8
        pc = 0x69eeae; continue;
      case 0x69eeae:
        R.push((R.edi >>> 0)); // 69eeae: push edi
        R.push((R.esi >>> 0)); // 69eeaf: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69eeb0: mov ecx, ebx
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69eeb2: call 0x690730
        R.push(0x1); // 69eeb7: push 1
        R.push((R.ebp >>> 0)); // 69eeb9: push ebp
        R.push((R.edi >>> 0)); // 69eeba: push edi
        R.push((R.esi >>> 0)); // 69eebb: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69eebc: mov ecx, ebx
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69eebe: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69eec3: jmp 0x69f4e8
      case 0x69eec8:
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69eec8: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 69eecf: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 69eed3: push ecx
        R.push((R.edx >>> 0)); // 69eed4: push edx
        R.push(0x0); // 69eed5: push 0
        R.push(0x0); // 69eed7: push 0
        R.push(0x9f18a4); // 69eed9: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69eede: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69eee3: add esp, 0x14
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 69eee6: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69eeed: lea ecx, [esp + 0x24]
        R.push(0x34a0); // 69eef1: push 0x34a0
        R.push((R.eax >>> 0)); // 69eef6: push eax
        R.push((R.ecx >>> 0)); // 69eef7: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69eef8: call 0x90d130
        R.push((R.eax >>> 0)); // 69eefd: push eax
        R.push(0x9870e8); // 69eefe: push 0x9870e8
        R.push(0xae24d0); // 69ef03: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69ef08: call 0x944c9f
        R.push(0x0); // 69ef0d: push 0
        R.push(0xae24d0); // 69ef0f: push 0xae24d0
        R.push(0x9870e0); // 69ef14: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69ef19: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69ef1e: add esp, 0x24
        R.ecx = ((R.ebx >>> 0)) | 0; // 69ef21: mov ecx, ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69ef23: mov dword ptr [0xb67a34], 0
        R.push(0x1); // 69ef2d: push 1
        R.push((R.ebp >>> 0)); // 69ef2f: push ebp
        R.push((R.edi >>> 0)); // 69ef30: push edi
        R.push((R.esi >>> 0)); // 69ef31: push esi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69ef32: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69ef37: jmp 0x69f4e8
      case 0x69ef3c:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69ef3c: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69ef3f: test eax, eax
        if (R.zf) { pc = 0x69ef4e; continue; } // 69ef41: je 0x69ef4e
        pc = 0x69ef43; continue;
      case 0x69ef43:
        R.push((R.edi >>> 0)); // 69ef43: push edi
        R.push((R.esi >>> 0)); // 69ef44: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69ef45: mov ecx, ebx
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69ef47: call 0x690730
        pc = 0x69efb1; continue; // 69ef4c: jmp 0x69efb1
      case 0x69ef4e:
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69ef4e: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69ef55: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 69ef59: push edx
        R.push((R.eax >>> 0)); // 69ef5a: push eax
        R.push(0x0); // 69ef5b: push 0
        R.push(0x0); // 69ef5d: push 0
        R.push(0x9f18a4); // 69ef5f: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69ef64: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69ef69: add esp, 0x14
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69ef6c: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 69ef73: lea edx, [esp + 0x24]
        R.push(0x34a9); // 69ef77: push 0x34a9
        R.push((R.ecx >>> 0)); // 69ef7c: push ecx
        R.push((R.edx >>> 0)); // 69ef7d: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69ef7e: call 0x90d130
        R.push((R.eax >>> 0)); // 69ef83: push eax
        R.push(0x9870e8); // 69ef84: push 0x9870e8
        R.push(0xae24d0); // 69ef89: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69ef8e: call 0x944c9f
        R.push(0x0); // 69ef93: push 0
        R.push(0xae24d0); // 69ef95: push 0xae24d0
        R.push(0x9870e0); // 69ef9a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69ef9f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69efa4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69efa7: mov dword ptr [0xb67a34], 0
        pc = 0x69efb1; continue;
      case 0x69efb1:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69efb1: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69efb4: test eax, eax
        if (R.zf) { pc = 0x69efd2; continue; } // 69efb6: je 0x69efd2
        pc = 0x69efb8; continue;
      case 0x69efb8:
        R.push((R.edi >>> 0)); // 69efb8: push edi
        R.push((R.esi >>> 0)); // 69efb9: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69efba: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69efbc: call 0x690890
        R.push(0x3); // 69efc1: push 3
        R.push((R.ebp >>> 0)); // 69efc3: push ebp
        R.push((R.edi >>> 0)); // 69efc4: push edi
        R.push((R.esi >>> 0)); // 69efc5: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69efc6: mov ecx, ebx
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69efc8: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69efcd: jmp 0x69f4e8
      case 0x69efd2:
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 69efd2: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69efd9: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 69efdd: push eax
        R.push((R.ecx >>> 0)); // 69efde: push ecx
        R.push(0x0); // 69efdf: push 0
        R.push(0x0); // 69efe1: push 0
        R.push(0x9f18a4); // 69efe3: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69efe8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69efed: add esp, 0x14
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69eff0: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69eff7: lea eax, [esp + 0x24]
        R.push(0x34af); // 69effb: push 0x34af
        R.push((R.edx >>> 0)); // 69f000: push edx
        R.push((R.eax >>> 0)); // 69f001: push eax
        pc = 0x69f0ed; continue; // 69f002: jmp 0x69f0ed
      case 0x69f007:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69f007: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f00a: test eax, eax
        if (R.zf) { pc = 0x69f028; continue; } // 69f00c: je 0x69f028
        pc = 0x69f00e; continue;
      case 0x69f00e:
        R.push((R.edi >>> 0)); // 69f00e: push edi
        R.push((R.esi >>> 0)); // 69f00f: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f010: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69f012: call 0x690890
        R.push(0x2); // 69f017: push 2
        R.push((R.ebp >>> 0)); // 69f019: push ebp
        R.push((R.edi >>> 0)); // 69f01a: push edi
        R.push((R.esi >>> 0)); // 69f01b: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f01c: mov ecx, ebx
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69f01e: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69f023: jmp 0x69f4e8
      case 0x69f028:
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69f028: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 69f02f: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 69f033: push ecx
        R.push((R.edx >>> 0)); // 69f034: push edx
        R.push(0x0); // 69f035: push 0
        R.push(0x0); // 69f037: push 0
        R.push(0x9f18a4); // 69f039: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69f03e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69f043: add esp, 0x14
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 69f046: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69f04d: lea ecx, [esp + 0x24]
        R.push(0x34b9); // 69f051: push 0x34b9
        R.push((R.eax >>> 0)); // 69f056: push eax
        R.push((R.ecx >>> 0)); // 69f057: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69f058: call 0x90d130
        R.push((R.eax >>> 0)); // 69f05d: push eax
        R.push(0x9870e8); // 69f05e: push 0x9870e8
        R.push(0xae24d0); // 69f063: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69f068: call 0x944c9f
        R.push(0x0); // 69f06d: push 0
        R.push(0xae24d0); // 69f06f: push 0xae24d0
        R.push(0x9870e0); // 69f074: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69f079: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69f07e: add esp, 0x24
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f081: mov ecx, ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69f083: mov dword ptr [0xb67a34], 0
        R.push(0x2); // 69f08d: push 2
        R.push((R.ebp >>> 0)); // 69f08f: push ebp
        R.push((R.edi >>> 0)); // 69f090: push edi
        R.push((R.esi >>> 0)); // 69f091: push esi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69f092: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69f097: jmp 0x69f4e8
      case 0x69f09c:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69f09c: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f09f: test eax, eax
        if (R.zf) { pc = 0x69f0bd; continue; } // 69f0a1: je 0x69f0bd
        pc = 0x69f0a3; continue;
      case 0x69f0a3:
        R.push((R.edi >>> 0)); // 69f0a3: push edi
        R.push((R.esi >>> 0)); // 69f0a4: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f0a5: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69f0a7: call 0x690890
        R.push(0x3); // 69f0ac: push 3
        R.push((R.ebp >>> 0)); // 69f0ae: push ebp
        R.push((R.edi >>> 0)); // 69f0af: push edi
        R.push((R.esi >>> 0)); // 69f0b0: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f0b1: mov ecx, ebx
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69f0b3: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69f0b8: jmp 0x69f4e8
      case 0x69f0bd:
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69f0bd: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69f0c4: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 69f0c8: push edx
        R.push((R.eax >>> 0)); // 69f0c9: push eax
        R.push(0x0); // 69f0ca: push 0
        R.push(0x0); // 69f0cc: push 0
        R.push(0x9f18a4); // 69f0ce: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69f0d3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69f0d8: add esp, 0x14
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69f0db: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 69f0e2: lea edx, [esp + 0x24]
        R.push(0x34c2); // 69f0e6: push 0x34c2
        R.push((R.ecx >>> 0)); // 69f0eb: push ecx
        R.push((R.edx >>> 0)); // 69f0ec: push edx
        pc = 0x69f0ed; continue;
      case 0x69f0ed:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69f0ed: call 0x90d130
        R.push((R.eax >>> 0)); // 69f0f2: push eax
        R.push(0x9870e8); // 69f0f3: push 0x9870e8
        R.push(0xae24d0); // 69f0f8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69f0fd: call 0x944c9f
        R.push(0x0); // 69f102: push 0
        R.push(0xae24d0); // 69f104: push 0xae24d0
        R.push(0x9870e0); // 69f109: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69f10e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69f113: add esp, 0x24
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f116: mov ecx, ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69f118: mov dword ptr [0xb67a34], 0
        R.push(0x3); // 69f122: push 3
        R.push((R.ebp >>> 0)); // 69f124: push ebp
        R.push((R.edi >>> 0)); // 69f125: push edi
        R.push((R.esi >>> 0)); // 69f126: push esi
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69f127: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69f12c: jmp 0x69f4e8
      case 0x69f131:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69f131: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f134: test eax, eax
        if (R.zf) { pc = 0x69f141; continue; } // 69f136: je 0x69f141
        pc = 0x69f138; continue;
      case 0x69f138:
        R.push((R.edi >>> 0)); // 69f138: push edi
        R.push((R.esi >>> 0)); // 69f139: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f13a: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69f13c: call 0x690890
        pc = 0x69f141; continue;
      case 0x69f141:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69f141: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f144: test eax, eax
        if (R.zf) { pc = 0x69f151; continue; } // 69f146: je 0x69f151
        pc = 0x69f148; continue;
      case 0x69f148:
        R.push((R.edi >>> 0)); // 69f148: push edi
        R.push((R.esi >>> 0)); // 69f149: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f14a: mov ecx, ebx
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69f14c: call 0x690730
        pc = 0x69f151; continue;
      case 0x69f151:
        R.push(0x2); // 69f151: push 2
        R.push((R.ebp >>> 0)); // 69f153: push ebp
        R.push((R.edi >>> 0)); // 69f154: push edi
        R.push((R.esi >>> 0)); // 69f155: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f156: mov ecx, ebx
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69f158: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69f15d: jmp 0x69f4e8
      case 0x69f162:
        R.push(0x2); // 69f162: push 2
        R.push((R.ebp >>> 0)); // 69f164: push ebp
        R.push(0x0); // 69f165: push 0
        R.push((R.esi >>> 0)); // 69f167: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f168: mov ecx, ebx
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69f16a: call 0x6a2e00
        pc = 0x69f4e8; continue; // 69f16f: jmp 0x69f4e8
      case 0x69f174:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69f174: test edi, edi
        if (R.zf) { pc = 0x69f4d1; continue; } // 69f176: je 0x69f4d1
        pc = 0x69f17c; continue;
      case 0x69f17c:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0x24) | 0) >>> 0), 32); // 69f17c: cmp edi, dword ptr [esi + 0x24]
        if (!R.zf) { pc = 0x69f4d1; continue; } // 69f17f: jne 0x69f4d1
        pc = 0x69f185; continue;
      case 0x69f185:
        R.eax = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 69f185: movsx eax, byte ptr [esi + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 69f189: add eax, -5
        R.sub((R.eax >>> 0), 0xa, 32); // 69f18c: cmp eax, 0xa
        if (!R.cBE) { pc = 0x69f4ab; continue; } // 69f18f: ja 0x69f4ab
        pc = 0x69f195; continue;
      case 0x69f195:
        pc = [0x69f429, 0x69f3a4, 0x69f4ab, 0x69f3a4, 0x69f4ab, 0x69f4ab, 0x69f25f, 0x69f2e4, 0x69f4ab, 0x69f4ab, 0x69f19c][R.eax >>> 0]; continue; // 69f195: jmp dword ptr [eax*4 + 0x69f788]
      case 0x69f19c:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69f19c: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f19f: test eax, eax
        if (R.zf) { pc = 0x69f1ae; continue; } // 69f1a1: je 0x69f1ae
        pc = 0x69f1a3; continue;
      case 0x69f1a3:
        R.push((R.edi >>> 0)); // 69f1a3: push edi
        R.push((R.esi >>> 0)); // 69f1a4: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f1a5: mov ecx, ebx
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69f1a7: call 0x690730
        pc = 0x69f211; continue; // 69f1ac: jmp 0x69f211
      case 0x69f1ae:
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 69f1ae: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69f1b5: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 69f1b9: push eax
        R.push((R.ecx >>> 0)); // 69f1ba: push ecx
        R.push(0x0); // 69f1bb: push 0
        R.push(0x0); // 69f1bd: push 0
        R.push(0x9f18a4); // 69f1bf: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69f1c4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69f1c9: add esp, 0x14
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69f1cc: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69f1d3: lea eax, [esp + 0x24]
        R.push(0x34f5); // 69f1d7: push 0x34f5
        R.push((R.edx >>> 0)); // 69f1dc: push edx
        R.push((R.eax >>> 0)); // 69f1dd: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69f1de: call 0x90d130
        R.push((R.eax >>> 0)); // 69f1e3: push eax
        R.push(0x9870e8); // 69f1e4: push 0x9870e8
        R.push(0xae24d0); // 69f1e9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69f1ee: call 0x944c9f
        R.push(0x0); // 69f1f3: push 0
        R.push(0xae24d0); // 69f1f5: push 0xae24d0
        R.push(0x9870e0); // 69f1fa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69f1ff: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69f204: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69f207: mov dword ptr [0xb67a34], 0
        pc = 0x69f211; continue;
      case 0x69f211:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69f211: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f214: test eax, eax
        if (R.zf) { pc = 0x69f22a; continue; } // 69f216: je 0x69f22a
        pc = 0x69f218; continue;
      case 0x69f218:
        R.push((R.edi >>> 0)); // 69f218: push edi
        R.push((R.esi >>> 0)); // 69f219: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f21a: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69f21c: call 0x690890
        R.push(0x2); // 69f221: push 2
        R.push((R.ebp >>> 0)); // 69f223: push ebp
        R.push((R.edi >>> 0)); // 69f224: push edi
        pc = 0x69f4d6; continue; // 69f225: jmp 0x69f4d6
      case 0x69f22a:
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69f22a: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 69f231: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 69f235: push ecx
        R.push((R.edx >>> 0)); // 69f236: push edx
        R.push(0x0); // 69f237: push 0
        R.push(0x0); // 69f239: push 0
        R.push(0x9f18a4); // 69f23b: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69f240: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69f245: add esp, 0x14
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 69f248: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69f24f: lea ecx, [esp + 0x24]
        R.push(0x34fb); // 69f253: push 0x34fb
        R.push((R.eax >>> 0)); // 69f258: push eax
        R.push((R.ecx >>> 0)); // 69f259: push ecx
        pc = 0x69f3ed; continue; // 69f25a: jmp 0x69f3ed
      case 0x69f25f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69f25f: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f262: test eax, eax
        if (R.zf) { pc = 0x69f278; continue; } // 69f264: je 0x69f278
        pc = 0x69f266; continue;
      case 0x69f266:
        R.push((R.edi >>> 0)); // 69f266: push edi
        R.push((R.esi >>> 0)); // 69f267: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f268: mov ecx, ebx
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69f26a: call 0x690730
        R.push(0x1); // 69f26f: push 1
        R.push((R.ebp >>> 0)); // 69f271: push ebp
        R.push((R.edi >>> 0)); // 69f272: push edi
        pc = 0x69f4d6; continue; // 69f273: jmp 0x69f4d6
      case 0x69f278:
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69f278: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69f27f: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 69f283: push edx
        R.push((R.eax >>> 0)); // 69f284: push eax
        R.push(0x0); // 69f285: push 0
        R.push(0x0); // 69f287: push 0
        R.push(0x9f18a4); // 69f289: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69f28e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69f293: add esp, 0x14
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69f296: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 69f29d: lea edx, [esp + 0x24]
        R.push(0x3504); // 69f2a1: push 0x3504
        R.push((R.ecx >>> 0)); // 69f2a6: push ecx
        R.push((R.edx >>> 0)); // 69f2a7: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69f2a8: call 0x90d130
        R.push((R.eax >>> 0)); // 69f2ad: push eax
        R.push(0x9870e8); // 69f2ae: push 0x9870e8
        R.push(0xae24d0); // 69f2b3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69f2b8: call 0x944c9f
        R.push(0x0); // 69f2bd: push 0
        R.push(0xae24d0); // 69f2bf: push 0xae24d0
        R.push(0x9870e0); // 69f2c4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69f2c9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69f2ce: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69f2d1: mov dword ptr [0xb67a34], 0
        R.push(0x1); // 69f2db: push 1
        R.push((R.ebp >>> 0)); // 69f2dd: push ebp
        R.push((R.edi >>> 0)); // 69f2de: push edi
        pc = 0x69f4d6; continue; // 69f2df: jmp 0x69f4d6
      case 0x69f2e4:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69f2e4: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f2e7: test eax, eax
        if (R.zf) { pc = 0x69f2f6; continue; } // 69f2e9: je 0x69f2f6
        pc = 0x69f2eb; continue;
      case 0x69f2eb:
        R.push((R.edi >>> 0)); // 69f2eb: push edi
        R.push((R.esi >>> 0)); // 69f2ec: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f2ed: mov ecx, ebx
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69f2ef: call 0x690730
        pc = 0x69f359; continue; // 69f2f4: jmp 0x69f359
      case 0x69f2f6:
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 69f2f6: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69f2fd: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 69f301: push eax
        R.push((R.ecx >>> 0)); // 69f302: push ecx
        R.push(0x0); // 69f303: push 0
        R.push(0x0); // 69f305: push 0
        R.push(0x9f18a4); // 69f307: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69f30c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69f311: add esp, 0x14
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69f314: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69f31b: lea eax, [esp + 0x24]
        R.push(0x350d); // 69f31f: push 0x350d
        R.push((R.edx >>> 0)); // 69f324: push edx
        R.push((R.eax >>> 0)); // 69f325: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69f326: call 0x90d130
        R.push((R.eax >>> 0)); // 69f32b: push eax
        R.push(0x9870e8); // 69f32c: push 0x9870e8
        R.push(0xae24d0); // 69f331: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69f336: call 0x944c9f
        R.push(0x0); // 69f33b: push 0
        R.push(0xae24d0); // 69f33d: push 0xae24d0
        R.push(0x9870e0); // 69f342: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69f347: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69f34c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69f34f: mov dword ptr [0xb67a34], 0
        pc = 0x69f359; continue;
      case 0x69f359:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69f359: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f35c: test eax, eax
        if (R.zf) { pc = 0x69f372; continue; } // 69f35e: je 0x69f372
        pc = 0x69f360; continue;
      case 0x69f360:
        R.push((R.edi >>> 0)); // 69f360: push edi
        R.push((R.esi >>> 0)); // 69f361: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f362: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69f364: call 0x690890
        R.push(0x2); // 69f369: push 2
        R.push((R.ebp >>> 0)); // 69f36b: push ebp
        R.push((R.edi >>> 0)); // 69f36c: push edi
        pc = 0x69f4d6; continue; // 69f36d: jmp 0x69f4d6
      case 0x69f372:
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69f372: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 69f379: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 69f37d: push ecx
        R.push((R.edx >>> 0)); // 69f37e: push edx
        R.push(0x0); // 69f37f: push 0
        R.push(0x0); // 69f381: push 0
        R.push(0x9f18a4); // 69f383: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69f388: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69f38d: add esp, 0x14
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 69f390: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69f397: lea ecx, [esp + 0x24]
        R.push(0x3513); // 69f39b: push 0x3513
        R.push((R.eax >>> 0)); // 69f3a0: push eax
        R.push((R.ecx >>> 0)); // 69f3a1: push ecx
        pc = 0x69f3ed; continue; // 69f3a2: jmp 0x69f3ed
      case 0x69f3a4:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69f3a4: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f3a7: test eax, eax
        if (R.zf) { pc = 0x69f3bd; continue; } // 69f3a9: je 0x69f3bd
        pc = 0x69f3ab; continue;
      case 0x69f3ab:
        R.push((R.edi >>> 0)); // 69f3ab: push edi
        R.push((R.esi >>> 0)); // 69f3ac: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f3ad: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69f3af: call 0x690890
        R.push(0x2); // 69f3b4: push 2
        R.push((R.ebp >>> 0)); // 69f3b6: push ebp
        R.push((R.edi >>> 0)); // 69f3b7: push edi
        pc = 0x69f4d6; continue; // 69f3b8: jmp 0x69f4d6
      case 0x69f3bd:
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69f3bd: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69f3c4: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 69f3c8: push edx
        R.push((R.eax >>> 0)); // 69f3c9: push eax
        R.push(0x0); // 69f3ca: push 0
        R.push(0x0); // 69f3cc: push 0
        R.push(0x9f18a4); // 69f3ce: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69f3d3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69f3d8: add esp, 0x14
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 69f3db: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 69f3e2: lea edx, [esp + 0x24]
        R.push(0x351d); // 69f3e6: push 0x351d
        R.push((R.ecx >>> 0)); // 69f3eb: push ecx
        R.push((R.edx >>> 0)); // 69f3ec: push edx
        pc = 0x69f3ed; continue;
      case 0x69f3ed:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69f3ed: call 0x90d130
        R.push((R.eax >>> 0)); // 69f3f2: push eax
        R.push(0x9870e8); // 69f3f3: push 0x9870e8
        R.push(0xae24d0); // 69f3f8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69f3fd: call 0x944c9f
        R.push(0x0); // 69f402: push 0
        R.push(0xae24d0); // 69f404: push 0xae24d0
        R.push(0x9870e0); // 69f409: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69f40e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69f413: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69f416: mov dword ptr [0xb67a34], 0
        R.push(0x2); // 69f420: push 2
        R.push((R.ebp >>> 0)); // 69f422: push ebp
        R.push((R.edi >>> 0)); // 69f423: push edi
        pc = 0x69f4d6; continue; // 69f424: jmp 0x69f4d6
      case 0x69f429:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69f429: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f42c: test eax, eax
        if (R.zf) { pc = 0x69f442; continue; } // 69f42e: je 0x69f442
        pc = 0x69f430; continue;
      case 0x69f430:
        R.push((R.edi >>> 0)); // 69f430: push edi
        R.push((R.esi >>> 0)); // 69f431: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f432: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69f434: call 0x690890
        R.push(0x3); // 69f439: push 3
        R.push((R.ebp >>> 0)); // 69f43b: push ebp
        R.push((R.edi >>> 0)); // 69f43c: push edi
        pc = 0x69f4d6; continue; // 69f43d: jmp 0x69f4d6
      case 0x69f442:
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 69f442: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 69f449: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 69f44d: push eax
        R.push((R.ecx >>> 0)); // 69f44e: push ecx
        R.push(0x0); // 69f44f: push 0
        R.push(0x0); // 69f451: push 0
        R.push(0x9f18a4); // 69f453: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69f458: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69f45d: add esp, 0x14
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 69f460: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 69f467: lea eax, [esp + 0x24]
        R.push(0x3526); // 69f46b: push 0x3526
        R.push((R.edx >>> 0)); // 69f470: push edx
        R.push((R.eax >>> 0)); // 69f471: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69f472: call 0x90d130
        R.push((R.eax >>> 0)); // 69f477: push eax
        R.push(0x9870e8); // 69f478: push 0x9870e8
        R.push(0xae24d0); // 69f47d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69f482: call 0x944c9f
        R.push(0x0); // 69f487: push 0
        R.push(0xae24d0); // 69f489: push 0xae24d0
        R.push(0x9870e0); // 69f48e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69f493: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69f498: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69f49b: mov dword ptr [0xb67a34], 0
        R.push(0x3); // 69f4a5: push 3
        R.push((R.ebp >>> 0)); // 69f4a7: push ebp
        R.push((R.edi >>> 0)); // 69f4a8: push edi
        pc = 0x69f4d6; continue; // 69f4a9: jmp 0x69f4d6
      case 0x69f4ab:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69f4ab: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f4ae: test eax, eax
        if (R.zf) { pc = 0x69f4bb; continue; } // 69f4b0: je 0x69f4bb
        pc = 0x69f4b2; continue;
      case 0x69f4b2:
        R.push((R.edi >>> 0)); // 69f4b2: push edi
        R.push((R.esi >>> 0)); // 69f4b3: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f4b4: mov ecx, ebx
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 69f4b6: call 0x690890
        pc = 0x69f4bb; continue;
      case 0x69f4bb:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69f4bb: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f4be: test eax, eax
        if (R.zf) { pc = 0x69f4cb; continue; } // 69f4c0: je 0x69f4cb
        pc = 0x69f4c2; continue;
      case 0x69f4c2:
        R.push((R.edi >>> 0)); // 69f4c2: push edi
        R.push((R.esi >>> 0)); // 69f4c3: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f4c4: mov ecx, ebx
        R.call(0x690730, { n: 2, thisEcx: false, calleeClean: true }); // 69f4c6: call 0x690730
        pc = 0x69f4cb; continue;
      case 0x69f4cb:
        R.push(0x2); // 69f4cb: push 2
        R.push((R.ebp >>> 0)); // 69f4cd: push ebp
        R.push((R.edi >>> 0)); // 69f4ce: push edi
        pc = 0x69f4d6; continue; // 69f4cf: jmp 0x69f4d6
      case 0x69f4d1:
        R.push(0x2); // 69f4d1: push 2
        R.push((R.ebp >>> 0)); // 69f4d3: push ebp
        R.push(0x0); // 69f4d4: push 0
        pc = 0x69f4d6; continue;
      case 0x69f4d6:
        R.push((R.esi >>> 0)); // 69f4d6: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f4d7: mov ecx, ebx
        R.call(0x6a2e00, { n: 4, thisEcx: false, calleeClean: true }); // 69f4d9: call 0x6a2e00
        R.sub(R.m.u8(((R.esi + 0x28) | 0) >>> 0), 0x5, 8); // 69f4de: cmp byte ptr [esi + 0x28], 5
        if (R.zf) { pc = 0x69f4e8; continue; } // 69f4e2: je 0x69f4e8
        pc = 0x69f4e4; continue;
      case 0x69f4e4:
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x5); // 69f4e4: mov byte ptr [esi + 0x28], 5
        pc = 0x69f4e8; continue;
      case 0x69f4e8:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69f4e8: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69f4ee: mov eax, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 69f4f0: add ecx, -0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69f4f3: cmp eax, ecx
        if (R.cL) { pc = 0x69f5b3; continue; } // 69f4f5: jl 0x69f5b3
        pc = 0x69f4fb; continue;
      case 0x69f4fb:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 69f4fb: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 69f501: push edi
        R.push((R.esi >>> 0)); // 69f502: push esi
        R.call(0x7874b0, { n: 2, thisEcx: true, calleeClean: true }); // 69f503: call 0x7874b0
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69f508: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f50b: test eax, eax
        if (R.zf) { pc = 0x69f5b3; continue; } // 69f50d: je 0x69f5b3
        pc = 0x69f513; continue;
      case 0x69f513:
        R.logic(R.m.u8(((R.eax + 0x11c) | 0) >>> 0) & 0x1, 8); // 69f513: test byte ptr [eax + 0x11c], 1
        if (R.zf) { pc = 0x69f5b3; continue; } // 69f51a: je 0x69f5b3
        pc = 0x69f520; continue;
      case 0x69f520:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69f520: test edi, edi
        if (R.zf) { pc = 0x69f597; continue; } // 69f522: je 0x69f597
        pc = 0x69f524; continue;
      case 0x69f524:
        R.ebp = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 69f524: mov ebp, dword ptr [edi + 0x53]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 69f527: test ebp, ebp
        if (R.zf) { pc = 0x69f590; continue; } // 69f529: je 0x69f590
        pc = 0x69f52b; continue;
      case 0x69f52b:
        R.ebx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69f52b: mov ebx, dword ptr [0xae2364]
        R.ecx = (((R.ebx + -0x10) | 0)) | 0; // 69f531: lea ecx, [ebx - 0x10]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 69f534: cmp ecx, ebx
        if (!R.cL) { pc = 0x69f573; continue; } // 69f536: jge 0x69f573
        pc = 0x69f538; continue;
      case 0x69f538:
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 69f538: lea edx, [ecx + ecx*4]
        R.eax = (((R.ecx + R.edx * 2) | 0)) | 0; // 69f53b: lea eax, [ecx + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 69f53e: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69f544: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 2 + 0x39) | 0)) | 0; // 69f547: lea eax, [edx + eax*2 + 0x39]
        pc = 0x69f54b; continue;
      case 0x69f54b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69f54b: mov dl, byte ptr [eax + 0x26]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 69f54e: test dl, dl
        if (R.zf) { pc = 0x69f56b; continue; } // 69f550: je 0x69f56b
        pc = 0x69f552; continue;
      case 0x69f552:
        R.edx = (((R.eax + -0x39) | 0)) | 0; // 69f552: lea edx, [eax - 0x39]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 69f555: cmp edx, esi
        if (R.zf) { pc = 0x69f56b; continue; } // 69f557: je 0x69f56b
        pc = 0x69f559; continue;
      case 0x69f559:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 69f559: mov edx, dword ptr [eax]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 69f55b: test edx, edx
        if (R.zf) { pc = 0x69f56b; continue; } // 69f55d: je 0x69f56b
        pc = 0x69f55f; continue;
      case 0x69f55f:
        R.edx = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 69f55f: mov edx, dword ptr [edx + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 69f562: test edx, edx
        if (R.zf) { pc = 0x69f56b; continue; } // 69f564: je 0x69f56b
        pc = 0x69f566; continue;
      case 0x69f566:
        R.sub(R.m.u32(((R.edx + 0x5d) | 0) >>> 0), (R.ebp >>> 0), 32); // 69f566: cmp dword ptr [edx + 0x5d], ebp
        if (R.zf) { pc = 0x69f58c; continue; } // 69f569: je 0x69f58c
        pc = 0x69f56b; continue;
      case 0x69f56b:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 69f56b: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 69f56c: add eax, 0x6e
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 69f56f: cmp ecx, ebx
        if (R.cL) { pc = 0x69f54b; continue; } // 69f571: jl 0x69f54b
        pc = 0x69f573; continue;
      case 0x69f573:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69f573: mov dl, byte ptr [ebp + 0x11c]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 69f579: and dl, 0xfd
        R.m.w8(((R.ebp + 0x11c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 69f57c: mov byte ptr [ebp + 0x11c], dl
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 69f582: mov eax, dword ptr [edi + 0x53]
        R.m.w8(((R.eax + 0x11c) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0x11c) | 0) >>> 0) | 0x1, 8)); // 69f585: or byte ptr [eax + 0x11c], 1
        pc = 0x69f58c; continue;
      case 0x69f58c:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69f58c: mov ebx, dword ptr [esp + 0x10]
        pc = 0x69f590; continue;
      case 0x69f590:
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 69f590: mov ebp, dword ptr [esp + 0x228]
        pc = 0x69f597; continue;
      case 0x69f597:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69f597: mov eax, dword ptr [ebp + 0x53]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69f59a: mov dl, byte ptr [eax + 0x11c]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 69f5a0: and dl, 0xfe
        R.m.w8(((R.eax + 0x11c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 69f5a3: mov byte ptr [eax + 0x11c], dl
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 69f5a9: mov eax, dword ptr [ebp + 0x53]
        R.m.w8(((R.eax + 0x11c) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0x11c) | 0) >>> 0) | 0x2, 8)); // 69f5ac: or byte ptr [eax + 0x11c], 2
        pc = 0x69f5b3; continue;
      case 0x69f5b3:
        R.push((R.ebp >>> 0)); // 69f5b3: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69f5b4: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69f5b9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f5bc: test eax, eax
        R.push(0xae2c90); // 69f5be: push 0xae2c90
        if (R.zf) { pc = 0x69f5cf; continue; } // 69f5c3: je 0x69f5cf
        pc = 0x69f5c5; continue;
      case 0x69f5c5:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 69f5c5: lea eax, [esp + 0x18]
        R.ecx = (((R.esi + 0x29) | 0)) | 0; // 69f5c9: lea ecx, [esi + 0x29]
        R.push((R.eax >>> 0)); // 69f5cc: push eax
        pc = 0x69f5d7; continue; // 69f5cd: jmp 0x69f5d7
      case 0x69f5cf:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 69f5cf: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 69f5d3: push ecx
        R.ecx = (((R.esi + 0x3e) | 0)) | 0; // 69f5d4: lea ecx, [esi + 0x3e]
        pc = 0x69f5d7; continue;
      case 0x69f5d7:
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 69f5d7: call 0x417c10
        R.push((R.ebp >>> 0)); // 69f5dc: push ebp
        R.m.w32(((R.ebp + 0xcf) | 0) >>> 0, (R.esi >>> 0)); // 69f5dd: mov dword ptr [ebp + 0xcf], esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69f5e3: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69f5e8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f5eb: test eax, eax
        if (!R.zf) { pc = 0x69f63c; continue; } // 69f5ed: jne 0x69f63c
        pc = 0x69f5ef; continue;
      case 0x69f5ef:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69f5ef: mov eax, dword ptr [esi + 0x61]
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebp >>> 0)); // 69f5f2: mov dword ptr [esi + 0x39], ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f5f5: test eax, eax
        if (R.zf) { pc = 0x69f624; continue; } // 69f5f7: je 0x69f624
        pc = 0x69f5f9; continue;
      case 0x69f5f9:
        R.edx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 69f5f9: movsx edx, word ptr [eax + 0xb]
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69f5fd: movsx eax, word ptr [ebp + 0x80]
        R.edx = (R.add((R.edx >>> 0), 0x2ee, 32)) | 0; // 69f604: add edx, 0x2ee
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 69f60a: cmp edx, eax
        if (R.cLE) { pc = 0x69f624; continue; } // 69f60c: jle 0x69f624
        pc = 0x69f60e; continue;
      case 0x69f60e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 69f60e: xor eax, eax
        R.ecx = (((R.ebp + 0xd7) | 0)) | 0; // 69f610: lea ecx, [ebp + 0xd7]
        pc = 0x69f616; continue;
      case 0x69f616:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 69f616: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x69f62a; continue; } // 69f619: je 0x69f62a
        pc = 0x69f61b; continue;
      case 0x69f61b:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 69f61b: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 69f61c: add ecx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 69f61f: cmp eax, 0x32
        if (R.cL) { pc = 0x69f616; continue; } // 69f622: jl 0x69f616
        pc = 0x69f624; continue;
      case 0x69f624:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x5); // 69f624: mov byte ptr [esi + 0x3d], 5
        pc = 0x69f643; continue; // 69f628: jmp 0x69f643
      case 0x69f62a:
        R.sub((R.eax >>> 0), 0x32, 32); // 69f62a: cmp eax, 0x32
        if (!R.cL) { pc = 0x69f624; continue; } // 69f62d: jge 0x69f624
        pc = 0x69f62f; continue;
      case 0x69f62f:
        R.m.w32(((R.ebp + R.eax * 4 + 0xd7) | 0) >>> 0, (R.esi >>> 0)); // 69f62f: mov dword ptr [ebp + eax*4 + 0xd7], esi
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xc); // 69f636: mov byte ptr [esi + 0x3d], 0xc
        pc = 0x69f643; continue; // 69f63a: jmp 0x69f643
      case 0x69f63c:
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 69f63c: mov dword ptr [esi + 0x24], ebp
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x5); // 69f63f: mov byte ptr [esi + 0x28], 5
        pc = 0x69f643; continue;
      case 0x69f643:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 69f643: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69f649: mov eax, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 69f64b: add ecx, -0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69f64e: cmp eax, ecx
        if (R.cL) { pc = 0x69f66c; continue; } // 69f650: jl 0x69f66c
        pc = 0x69f652; continue;
      case 0x69f652:
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 69f652: mov ecx, dword ptr [0xb74448]
        R.push((R.esi >>> 0)); // 69f658: push esi
        R.call(0x7f7270, { n: 1, thisEcx: true, calleeClean: true }); // 69f659: call 0x7f7270
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 69f65e: mov ecx, dword ptr [0xde1f44]
        R.push((R.ebp >>> 0)); // 69f664: push ebp
        R.push((R.edi >>> 0)); // 69f665: push edi
        R.push((R.esi >>> 0)); // 69f666: push esi
        R.call(0x8b2470, { n: 3, thisEcx: true, calleeClean: true }); // 69f667: call 0x8b2470
        pc = 0x69f66c; continue;
      case 0x69f66c:
        R.push((R.ebp >>> 0)); // 69f66c: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 69f66d: mov ecx, ebx
        R.call(0x694c80, { n: 1, thisEcx: true, calleeClean: true }); // 69f66f: call 0x694c80
        R.push((R.ebp >>> 0)); // 69f674: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 69f675: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69f67a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f67d: test eax, eax
        if (!R.zf) { pc = 0x69f74c; continue; } // 69f67f: jne 0x69f74c
        pc = 0x69f685; continue;
      case 0x69f685:
        R.edi = (((R.ebp + 0xd7) | 0)) | 0; // 69f685: lea edi, [ebp + 0xd7]
        R.ebp = (0x32) | 0; // 69f68b: mov ebp, 0x32
        R.ebx = (0x800000) | 0; // 69f690: mov ebx, 0x800000
        pc = 0x69f695; continue;
      case 0x69f695:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69f695: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69f697: test eax, eax
        if (R.zf) { pc = 0x69f742; continue; } // 69f699: je 0x69f742
        pc = 0x69f69f; continue;
      case 0x69f69f:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 69f69f: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69f6a2: test ecx, ecx
        if (R.zf) { pc = 0x69f742; continue; } // 69f6a4: je 0x69f742
        pc = 0x69f6aa; continue;
      case 0x69f6aa:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69f6aa: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 69f6b0: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 69f6b1: call 0x4cf5a0
        R.esi = ((R.eax >>> 0)) | 0; // 69f6b6: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 69f6b8: test esi, esi
        if (R.zf) { pc = 0x69f742; continue; } // 69f6ba: je 0x69f742
        pc = 0x69f6c0; continue;
      case 0x69f6c0:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x8, 8); // 69f6c0: test byte ptr [esi + 0x45], 8
        if (R.zf) { pc = 0x69f6cf; continue; } // 69f6c4: je 0x69f6cf
        pc = 0x69f6c6; continue;
      case 0x69f6c6:
        R.push(0x8); // 69f6c6: push 8
        R.ecx = ((R.esi >>> 0)) | 0; // 69f6c8: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69f6ca: call 0x8674e0
        pc = 0x69f6cf; continue;
      case 0x69f6cf:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 69f6cf: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 69f6d2: test ah, 2
        if (R.zf) { pc = 0x69f6e3; continue; } // 69f6d5: je 0x69f6e3
        pc = 0x69f6d7; continue;
      case 0x69f6d7:
        R.push(0x200); // 69f6d7: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 69f6dc: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69f6de: call 0x8674e0
        pc = 0x69f6e3; continue;
      case 0x69f6e3:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 69f6e3: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 69f6e6: test ah, 4
        if (R.zf) { pc = 0x69f6f7; continue; } // 69f6e9: je 0x69f6f7
        pc = 0x69f6eb; continue;
      case 0x69f6eb:
        R.push(0x400); // 69f6eb: push 0x400
        R.ecx = ((R.esi >>> 0)) | 0; // 69f6f0: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69f6f2: call 0x8674e0
        pc = 0x69f6f7; continue;
      case 0x69f6f7:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 69f6f7: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 69f6fa: test ah, 0x20
        if (R.zf) { pc = 0x69f70b; continue; } // 69f6fd: je 0x69f70b
        pc = 0x69f6ff; continue;
      case 0x69f6ff:
        R.push(0x2000); // 69f6ff: push 0x2000
        R.ecx = ((R.esi >>> 0)) | 0; // 69f704: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69f706: call 0x8674e0
        pc = 0x69f70b; continue;
      case 0x69f70b:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x10000, 32); // 69f70b: test dword ptr [esi + 0x45], 0x10000
        if (R.zf) { pc = 0x69f720; continue; } // 69f712: je 0x69f720
        pc = 0x69f714; continue;
      case 0x69f714:
        R.push(0x10000); // 69f714: push 0x10000
        R.ecx = ((R.esi >>> 0)) | 0; // 69f719: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69f71b: call 0x8674e0
        pc = 0x69f720; continue;
      case 0x69f720:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x80000, 32); // 69f720: test dword ptr [esi + 0x45], 0x80000
        if (R.zf) { pc = 0x69f735; continue; } // 69f727: je 0x69f735
        pc = 0x69f729; continue;
      case 0x69f729:
        R.push(0x80000); // 69f729: push 0x80000
        R.ecx = ((R.esi >>> 0)) | 0; // 69f72e: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69f730: call 0x8674e0
        pc = 0x69f735; continue;
      case 0x69f735:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & (R.ebx >>> 0), 32); // 69f735: test dword ptr [esi + 0x45], ebx
        if (R.zf) { pc = 0x69f742; continue; } // 69f738: je 0x69f742
        pc = 0x69f73a; continue;
      case 0x69f73a:
        R.push((R.ebx >>> 0)); // 69f73a: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 69f73b: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 69f73d: call 0x8674e0
        pc = 0x69f742; continue;
      case 0x69f742:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 69f742: add edi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 69f745: dec ebp
        if (!R.zf) { pc = 0x69f695; continue; } // 69f746: jne 0x69f695
        pc = 0x69f74c; continue;
      case 0x69f74c:
        R.edi = (R.pop()) | 0; // 69f74c: pop edi
        R.esi = (R.pop()) | 0; // 69f74d: pop esi
        R.ebp = (R.pop()) | 0; // 69f74e: pop ebp
        R.ebx = (R.pop()) | 0; // 69f74f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 69f750: add esp, 0x214
        return R.ret(2); // 69f756: ret 8
      default: throw new Error(`f_69ebc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
