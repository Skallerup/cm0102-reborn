// 0x90dae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 53b900=2, 5409b0=1, 542740=1, 5fd6b0=2c, 600a50=5, 7754c0=2tc, 775520=2tc, 90d8f0=7tc, 90e0a0=7c, 9452ca=0t, 9469fa=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90dae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90dae0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90dae0:
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 90dae0: sub esp, 0x2c
        R.push((R.ebx >>> 0)); // 90dae3: push ebx
        R.push((R.ebp >>> 0)); // 90dae4: push ebp
        R.push((R.esi >>> 0)); // 90dae5: push esi
        R.push((R.edi >>> 0)); // 90dae6: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 90dae7: mov edi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 90dae9: xor ebp, ebp
        R.push(0x7530); // 90daeb: push 0x7530
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 90daf0: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 90daf4: mov dword ptr [esp + 0x1c], ebp
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 90daf8: mov byte ptr [esp + 0x15], 0
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x0); // 90dafd: mov byte ptr [esp + 0x19], 0
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 90db02: mov byte ptr [esp + 0x14], 0
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 90db07: mov byte ptr [esp + 0x18], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x33) & 0xff) << 0)) | 0; // 90db0c: mov bl, 0x33
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0xff); // 90db0e: mov byte ptr [esp + 0x16], 0xff
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0xff); // 90db13: mov byte ptr [esp + 0x17], 0xff
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x0); // 90db18: mov byte ptr [esp + 0x1a], 0
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0xff); // 90db1d: mov byte ptr [esp + 0x1b], 0xff
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 90db22: call 0x90cfc0
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 90db27: mov esi, dword ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90db2b: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90db2e: inc eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 90db2f: mov dword ptr [esp + 0x30], eax
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90db33: mov eax, dword ptr [esi + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 90db36: cmp eax, ebp
        if (R.zf) { pc = 0x90e007; continue; } // 90db38: je 0x90e007
        pc = 0x90db3e; continue;
      case 0x90db3e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90db3e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9d00a8) | 0) >>> 0)) | 0; // 90db40: mov ecx, dword ptr [0x9d00a8]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 90db46: cmp eax, ecx
        if (R.zf) { pc = 0x90e007; continue; } // 90db48: je 0x90e007
        pc = 0x90db4e; continue;
      case 0x90db4e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00a4) | 0) >>> 0), 32); // 90db4e: cmp eax, dword ptr [0x9d00a4]
        if (R.zf) { pc = 0x90e007; continue; } // 90db54: je 0x90e007
        pc = 0x90db5a; continue;
      case 0x90db5a:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 90db5a: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x15) | 0)) | 0; // 90db5e: lea ecx, [esp + 0x15]
        R.push((R.eax >>> 0)); // 90db62: push eax
        R.edx = (((R.esp + 0x15) | 0)) | 0; // 90db63: lea edx, [esp + 0x15]
        R.push((R.ecx >>> 0)); // 90db67: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 90db68: mov ecx, dword ptr [esp + 0x54]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 90db6c: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 90db70: push edx
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 90db71: mov edx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 90db75: push eax
        R.push((R.ecx >>> 0)); // 90db76: push ecx
        R.push((R.edx >>> 0)); // 90db77: push edx
        R.push((R.esi >>> 0)); // 90db78: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 90db79: mov ecx, edi
        R.call(0x90d8f0, { n: 7, thisEcx: true, calleeClean: true }); // 90db7b: call 0x90d8f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90db80: test eax, eax
        if (!R.zf) { pc = 0x90dba3; continue; } // 90db82: jne 0x90dba3
        pc = 0x90db84; continue;
      case 0x90db84:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90db84: mov eax, dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 90db88: cmp eax, ebp
        if (R.zf) { pc = 0x90e007; continue; } // 90db8a: je 0x90e007
        pc = 0x90db90; continue;
      case 0x90db90:
        R.push((R.eax >>> 0)); // 90db90: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 90db91: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90db96: add esp, 4
        R.edi = (R.pop()) | 0; // 90db99: pop edi
        R.esi = (R.pop()) | 0; // 90db9a: pop esi
        R.ebp = (R.pop()) | 0; // 90db9b: pop ebp
        R.ebx = (R.pop()) | 0; // 90db9c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 90db9d: add esp, 0x2c
        return R.ret(5); // 90dba0: ret 0x14
      case 0x90dba3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90dba3: xor eax, eax
        R.push((R.esi >>> 0)); // 90dba5: push esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 90dba6: mov dword ptr [esp + 0x38], eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 90dbaa: mov dword ptr [esp + 0x3c], eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 90dbae: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90dbb3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dbb6: test eax, eax
        if (R.zf) { pc = 0x90dbdf; continue; } // 90dbb8: je 0x90dbdf
        pc = 0x90dbba; continue;
      case 0x90dbba:
        R.push((R.esi >>> 0)); // 90dbba: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 90dbbb: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90dbc0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dbc3: test eax, eax
        if (R.zf) { pc = 0x90dbd4; continue; } // 90dbc5: je 0x90dbd4
        pc = 0x90dbc7; continue;
      case 0x90dbc7:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x1); // 90dbc7: mov dword ptr [esp + 0x4c], 1
        pc = 0x90dc55; continue; // 90dbcf: jmp 0x90dc55
      case 0x90dbd4:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebp >>> 0)); // 90dbd4: mov dword ptr [esp + 0x4c], ebp
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x1); // 90dbd8: mov byte ptr [esp + 0x16], 1
        pc = 0x90dc55; continue; // 90dbdd: jmp 0x90dc55
      case 0x90dbdf:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90dbdf: mov eax, dword ptr [esi + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 90dbe2: cmp eax, ebp
        if (R.zf) { pc = 0x90dc51; continue; } // 90dbe4: je 0x90dc51
        pc = 0x90dbe6; continue;
      case 0x90dbe6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dbe6: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 90dbec: test cl, cl
        if (R.zf) { pc = 0x90dc04; continue; } // 90dbee: je 0x90dc04
        pc = 0x90dbf0; continue;
      case 0x90dbf0:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 90dbf0: mov ecx, dword ptr [esi + 0x57]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 90dbf3: cmp ecx, ebp
        if (R.zf) { pc = 0x90dc04; continue; } // 90dbf5: je 0x90dc04
        pc = 0x90dbf7; continue;
      case 0x90dbf7:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 90dbf7: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 90dbf9: mov edx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), (R.ebp >>> 0), 32); // 90dbff: cmp dword ptr [edx + ecx*4], ebp
        if (!R.zf) { pc = 0x90dc47; continue; } // 90dc02: jne 0x90dc47
        pc = 0x90dc04; continue;
      case 0x90dc04:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 90dc04: cmp eax, ebp
        if (R.zf) { pc = 0x90dc51; continue; } // 90dc06: je 0x90dc51
        pc = 0x90dc08; continue;
      case 0x90dc08:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90dc08: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 90dc0a: mov ecx, dword ptr [0x9cf36c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 90dc10: cmp eax, ecx
        if (!R.zf) { pc = 0x90dc51; continue; } // 90dc12: jne 0x90dc51
        pc = 0x90dc14; continue;
      case 0x90dc14:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 90dc14: mov eax, dword ptr [esi + 0x57]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 90dc17: cmp eax, ebp
        if (R.zf) { pc = 0x90dc51; continue; } // 90dc19: je 0x90dc51
        pc = 0x90dc1b; continue;
      case 0x90dc1b:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90dc1b: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf678) | 0) >>> 0)) | 0; // 90dc1d: mov ecx, dword ptr [0x9cf678]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 90dc23: cmp eax, ecx
        if (R.zf) { pc = 0x90dc51; continue; } // 90dc25: je 0x90dc51
        pc = 0x90dc27; continue;
      case 0x90dc27:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf674) | 0) >>> 0), 32); // 90dc27: cmp eax, dword ptr [0x9cf674]
        if (R.zf) { pc = 0x90dc51; continue; } // 90dc2d: je 0x90dc51
        pc = 0x90dc2f; continue;
      case 0x90dc2f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf670) | 0) >>> 0), 32); // 90dc2f: cmp eax, dword ptr [0x9cf670]
        if (R.zf) { pc = 0x90dc51; continue; } // 90dc35: je 0x90dc51
        pc = 0x90dc37; continue;
      case 0x90dc37:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf768) | 0) >>> 0), 32); // 90dc37: cmp eax, dword ptr [0x9cf768]
        if (R.zf) { pc = 0x90dc51; continue; } // 90dc3d: je 0x90dc51
        pc = 0x90dc3f; continue;
      case 0x90dc3f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf65c) | 0) >>> 0), 32); // 90dc3f: cmp eax, dword ptr [0x9cf65c]
        if (R.zf) { pc = 0x90dc51; continue; } // 90dc45: je 0x90dc51
        pc = 0x90dc47; continue;
      case 0x90dc47:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x1); // 90dc47: mov dword ptr [esp + 0x4c], 1
        pc = 0x90dc55; continue; // 90dc4f: jmp 0x90dc55
      case 0x90dc51:
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebp >>> 0)); // 90dc51: mov dword ptr [esp + 0x4c], ebp
        pc = 0x90dc55; continue;
      case 0x90dc55:
        R.push((R.esi >>> 0)); // 90dc55: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 90dc56: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90dc5b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dc5e: test eax, eax
        if (R.zf) { pc = 0x90dd7a; continue; } // 90dc60: je 0x90dd7a
        pc = 0x90dc66; continue;
      case 0x90dc66:
        R.push((R.ebp >>> 0)); // 90dc66: push ebp
        R.push((R.ebp >>> 0)); // 90dc67: push ebp
        R.push(0x1); // 90dc68: push 1
        R.push(0x1); // 90dc6a: push 1
        R.push((R.esi >>> 0)); // 90dc6c: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 90dc6d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90dc72: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dc75: test eax, eax
        if (!R.zf) { pc = 0x90e007; continue; } // 90dc77: jne 0x90e007
        pc = 0x90dc7d; continue;
      case 0x90dc7d:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 90dc7d: mov ecx, dword ptr [0xb74318]
        R.push((R.ebp >>> 0)); // 90dc83: push ebp
        R.push((R.esi >>> 0)); // 90dc84: push esi
        R.call(0x7754c0, { n: 2, thisEcx: true, calleeClean: true }); // 90dc85: call 0x7754c0
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 90dc8a: mov ecx, dword ptr [0xb74318]
        R.push(0x1); // 90dc90: push 1
        R.push((R.esi >>> 0)); // 90dc92: push esi
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90dc93: mov byte ptr [esp + 0x1a], al
        R.call(0x7754c0, { n: 2, thisEcx: true, calleeClean: true }); // 90dc97: call 0x7754c0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dc9c: mov cl, byte ptr [esp + 0x12]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90dca0: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90dca4: add al, cl
        R.push((R.esi >>> 0)); // 90dca6: push esi
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90dca7: mov byte ptr [esp + 0x44], al
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 90dcab: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90dcb0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dcb3: test eax, eax
        if (!R.zf) { pc = 0x90dcde; continue; } // 90dcb5: jne 0x90dcde
        pc = 0x90dcb7; continue;
      case 0x90dcb7:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 90dcb7: mov ecx, dword ptr [0xb74318]
        R.push(0x1); // 90dcbd: push 1
        R.push((R.esi >>> 0)); // 90dcbf: push esi
        R.call(0x775520, { n: 2, thisEcx: true, calleeClean: true }); // 90dcc0: call 0x775520
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90dcc5: test al, al
        if (!R.zf) { pc = 0x90dd97; continue; } // 90dcc7: jne 0x90dd97
        pc = 0x90dccd; continue;
      case 0x90dccd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dccd: mov cl, byte ptr [esp + 0x12]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90dcd1: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90dcd5: mov byte ptr [esp + 0x40], cl
        pc = 0x90dd97; continue; // 90dcd9: jmp 0x90dd97
      case 0x90dcde:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90dcde: mov edx, dword ptr [esi + 0x53]
        R.push((R.ebp >>> 0)); // 90dce1: push ebp
        R.push((R.ebp >>> 0)); // 90dce2: push ebp
        R.push(0x1); // 90dce3: push 1
        R.push((R.ebp >>> 0)); // 90dce5: push ebp
        R.push((R.edx >>> 0)); // 90dce6: push edx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 90dce7: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90dcec: add esp, 4
        R.push((R.eax >>> 0)); // 90dcef: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 90dcf0: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90dcf5: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dcf8: test eax, eax
        if (R.zf) { pc = 0x90dd36; continue; } // 90dcfa: je 0x90dd36
        pc = 0x90dcfc; continue;
      case 0x90dcfc:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 90dcfc: mov ecx, dword ptr [0xb63c98]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 90dd02: lea eax, [esp + 0x28]
        R.push((R.eax >>> 0)); // 90dd06: push eax
        R.push((R.ebp >>> 0)); // 90dd07: push ebp
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 90dd08: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dd0d: test eax, eax
        if (!R.zf) { pc = 0x90e007; continue; } // 90dd0f: jne 0x90e007
        pc = 0x90dd15; continue;
      case 0x90dd15:
        R.sub(R.m.u32(((R.esp + 0x28) | 0) >>> 0), (R.ebp >>> 0), 32); // 90dd15: cmp dword ptr [esp + 0x28], ebp
        if (R.zf) { pc = 0x90e007; continue; } // 90dd19: je 0x90e007
        pc = 0x90dd1f; continue;
      case 0x90dd1f:
        R.sub(R.m.u32(((R.esp + 0x50) | 0) >>> 0), (R.ebp >>> 0), 32); // 90dd1f: cmp dword ptr [esp + 0x50], ebp
        if (!R.zf) { pc = 0x90dd36; continue; } // 90dd23: jne 0x90dd36
        pc = 0x90dd25; continue;
      case 0x90dd25:
        R.push((R.esi >>> 0)); // 90dd25: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 90dd26: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90dd2b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dd2e: test eax, eax
        if (R.zf) { pc = 0x90e007; continue; } // 90dd30: je 0x90e007
        pc = 0x90dd36; continue;
      case 0x90dd36:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 90dd36: mov ecx, dword ptr [0xb74318]
        R.push((R.ebp >>> 0)); // 90dd3c: push ebp
        R.push((R.esi >>> 0)); // 90dd3d: push esi
        R.call(0x775520, { n: 2, thisEcx: true, calleeClean: true }); // 90dd3e: call 0x775520
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90dd43: test al, al
        if (R.zf) { pc = 0x90dd5a; continue; } // 90dd45: je 0x90dd5a
        pc = 0x90dd47; continue;
      case 0x90dd47:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 90dd47: mov ecx, dword ptr [0xb74318]
        R.push((R.ebp >>> 0)); // 90dd4d: push ebp
        R.push((R.esi >>> 0)); // 90dd4e: push esi
        R.call(0x775520, { n: 2, thisEcx: true, calleeClean: true }); // 90dd4f: call 0x775520
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 90dd54: cmp byte ptr [esp + 0x11], al
        if (R.cLE) { pc = 0x90dd97; continue; } // 90dd58: jle 0x90dd97
        pc = 0x90dd5a; continue;
      case 0x90dd5a:
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90dd5a: mov ecx, dword ptr [esi + 0x53]
        R.sub(R.m.u32(((R.ecx + 0x88) | 0) >>> 0), 0x1f4, 32); // 90dd5d: cmp dword ptr [ecx + 0x88], 0x1f4
        if (R.cLE) { pc = 0x90dd97; continue; } // 90dd67: jle 0x90dd97
        pc = 0x90dd69; continue;
      case 0x90dd69:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 90dd69: mov byte ptr [esp + 0x12], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 90dd6e: mov byte ptr [esp + 0x13], 0
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x0); // 90dd73: mov byte ptr [esp + 0x40], 0
        pc = 0x90dd97; continue; // 90dd78: jmp 0x90dd97
      case 0x90dd7a:
        R.push((R.ebp >>> 0)); // 90dd7a: push ebp
        R.push((R.ebp >>> 0)); // 90dd7b: push ebp
        R.push(0x1); // 90dd7c: push 1
        R.push(0x1); // 90dd7e: push 1
        R.push((R.esi >>> 0)); // 90dd80: push esi
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x32); // 90dd81: mov byte ptr [esp + 0x54], 0x32
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 90dd86: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90dd8b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dd8e: test eax, eax
        if (!R.zf) { pc = 0x90dd97; continue; } // 90dd90: jne 0x90dd97
        pc = 0x90dd92; continue;
      case 0x90dd92:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x14); // 90dd92: mov byte ptr [esp + 0x17], 0x14
        pc = 0x90dd97; continue;
      case 0x90dd97:
        R.push((R.esi >>> 0)); // 90dd97: push esi
        R.call(0x542740, { n: 1, thisEcx: false, calleeClean: false }); // 90dd98: call 0x542740
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dd9d: mov dl, byte ptr [esp + 0x19]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 90dda1: mov dword ptr [esp + 0x24], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dda5: mov al, byte ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90dda9: add esp, 4
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 90ddac: cmp dl, al
        if (!R.cL) { pc = 0x90dff0; continue; } // 90ddae: jge 0x90dff0
        pc = 0x90ddb4; continue;
      case 0x90ddb4:
        R.ebp = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 90ddb4: mov ebp, dword ptr [esp + 0x48]
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 90ddb8: mov edi, dword ptr [esp + 0x44]
        pc = 0x90ddbc; continue;
      case 0x90ddbc:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x19, 8); // 90ddbc: cmp byte ptr [esp + 0x14], 0x19
        if (!R.cL) { pc = 0x90dff0; continue; } // 90ddc1: jge 0x90dff0
        pc = 0x90ddc7; continue;
      case 0x90ddc7:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90ddc7: xor al, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 90ddc9: mov dword ptr [esp + 0x24], 0
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90ddd1: mov byte ptr [esp + 0x48], al
        pc = 0x90ddd5; continue;
      case 0x90ddd5:
        R.sub(R.m.u8(((R.esp + 0x15) | 0) >>> 0), 0x32, 8); // 90ddd5: cmp byte ptr [esp + 0x15], 0x32
        if (!R.cL) { pc = 0x90dfd8; continue; } // 90ddda: jge 0x90dfd8
        pc = 0x90dde0; continue;
      case 0x90dde0:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x19, 8); // 90dde0: cmp byte ptr [esp + 0x14], 0x19
        if (!R.cL) { pc = 0x90dfd8; continue; } // 90dde5: jge 0x90dfd8
        pc = 0x90ddeb; continue;
      case 0x90ddeb:
        R.ecx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 90ddeb: movsx ecx, byte ptr [esp + 0x16]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 90ddf0: movsx eax, al
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 90ddf3: mov dword ptr [esp + 0x44], eax
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 90ddf7: lea edx, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90ddfa: mov ecx, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90ddfe: mov al, byte ptr [eax + ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90de01: mov ecx, dword ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + R.ecx) | 0) >>> 0), 8); // 90de05: cmp al, byte ptr [edx + ecx]
        if (!R.cL) { pc = 0x90dfc6; continue; } // 90de08: jge 0x90dfc6
        pc = 0x90de0e; continue;
      case 0x90de0e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90de0e: mov al, byte ptr [esp + 0x48]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90de12: test al, al
        if (R.zf) { pc = 0x90de2d; continue; } // 90de14: je 0x90de2d
        pc = 0x90de16; continue;
      case 0x90de16:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 0x14, 8); // 90de16: cmp byte ptr [esp + 0x11], 0x14
        if (R.cLE) { pc = 0x90de2d; continue; } // 90de1b: jle 0x90de2d
        pc = 0x90de1d; continue;
      case 0x90de1d:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 90de1d: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90de21: test eax, eax
        if (!R.zf) { pc = 0x90de2d; continue; } // 90de23: jne 0x90de2d
        pc = 0x90de25; continue;
      case 0x90de25:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 90de25: mov dword ptr [esp + 0x20], 1
        pc = 0x90de2d; continue;
      case 0x90de2d:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 90de2d: mov ecx, dword ptr [esp + 0x44]
        R.eax = (((R.esp + R.ecx + 0x34) | 0)) | 0; // 90de31: lea eax, [esp + ecx + 0x34]
        R.ecx = (R.add((R.ecx >>> 0), 0x3e8, 32)) | 0; // 90de35: add ecx, 0x3e8
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 90de3b: mov dword ptr [esp + 0x2c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90de3f: mov al, byte ptr [eax]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 90de41: movsx edx, al
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90de44: mov byte ptr [esp + 0x50], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90de48: mov eax, dword ptr [esi]
        R.edx = (R.add((R.edx >>> 0), 0x2710, 32)) | 0; // 90de4a: add edx, 0x2710
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90de50: inc eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 90de51: imul edx, eax
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 90de54: imul edx, ecx
        R.push((R.edx >>> 0)); // 90de57: push edx
        R.call(0x9469fa, { n: 0, thisEcx: false, calleeClean: false }); // 90de58: call 0x9469fa
        R.push((R.esi >>> 0)); // 90de5d: push esi
        R.call(0x53b900, { n: 2, thisEcx: false, calleeClean: false }); // 90de5e: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90de63: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90de66: test eax, eax
        if (R.zf) { pc = 0x90df02; continue; } // 90de68: je 0x90df02
        pc = 0x90de6e; continue;
      case 0x90de6e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90de6e: mov cl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90de72: mov al, byte ptr [esp + 0x10]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 90de76: cmp cl, al
        if (R.cLE) { pc = 0x90de97; continue; } // 90de78: jle 0x90de97
        pc = 0x90de7a; continue;
      case 0x90de7a:
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 90de7a: mov edx, dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 90de7e: mov al, bl
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90de80: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 90de84: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 90de85: mov eax, dword ptr [esp + 0x4c]
        R.push(0x0); // 90de89: push 0
        R.push((R.edx >>> 0)); // 90de8b: push edx
        R.push((R.ebp >>> 0)); // 90de8c: push ebp
        R.push((R.edi >>> 0)); // 90de8d: push edi
        R.push((R.eax >>> 0)); // 90de8e: push eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90de8f: inc bl
        R.push((R.esi >>> 0)); // 90de91: push esi
        pc = 0x90df83; continue; // 90de92: jmp 0x90df83
      case 0x90de97:
        R.push((R.esi >>> 0)); // 90de97: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 90de98: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90de9d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dea0: test eax, eax
        if (!R.zf) { pc = 0x90df8c; continue; } // 90dea2: jne 0x90df8c
        pc = 0x90dea8; continue;
      case 0x90dea8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dea8: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90deac: test al, al
        if (R.zf) { pc = 0x90df8c; continue; } // 90deae: je 0x90df8c
        pc = 0x90deb4; continue;
      case 0x90deb4:
        R.ecx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 90deb4: movsx ecx, byte ptr [esp + 0x10]
        R.edx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 90deb9: movsx edx, byte ptr [esp + 0x11]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 90debe: movsx eax, al
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 90dec1: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 90dec3: cmp eax, edx
        if (R.cLE) { pc = 0x90df8c; continue; } // 90dec5: jle 0x90df8c
        pc = 0x90decb; continue;
      case 0x90decb:
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 90decb: mov ecx, dword ptr [esp + 0x4c]
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 90decf: mov edx, dword ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 90ded3: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90ded5: inc bl
        R.push((R.eax >>> 0)); // 90ded7: push eax
        R.push(0x1); // 90ded8: push 1
        R.push((R.ecx >>> 0)); // 90deda: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 90dedb: mov ecx, dword ptr [esp + 0x28]
        R.push((R.ebp >>> 0)); // 90dedf: push ebp
        R.push((R.edi >>> 0)); // 90dee0: push edi
        R.push((R.edx >>> 0)); // 90dee1: push edx
        R.push((R.esi >>> 0)); // 90dee2: push esi
        R.call(0x90e0a0, { n: 7, thisEcx: false, calleeClean: true }); // 90dee3: call 0x90e0a0
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 90dee8: movsx eax, byte ptr [esp + 0x10]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 90deed: movsx ecx, byte ptr [esp + 0x11]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 90def2: sub ecx, eax
        R.sub((R.ecx >>> 0), 0x14, 32); // 90def4: cmp ecx, 0x14
        if (!R.cLE) { pc = 0x90dff0; continue; } // 90def7: jg 0x90dff0
        pc = 0x90defd; continue;
      case 0x90defd:
        pc = 0x90df8c; continue; // 90defd: jmp 0x90df8c
      case 0x90df02:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 90df02: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90df05: test eax, eax
        if (R.zf) { pc = 0x90df16; continue; } // 90df07: je 0x90df16
        pc = 0x90df09; continue;
      case 0x90df09:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90df09: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 90df0b: mov eax, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0), 0x0, 32); // 90df10: cmp dword ptr [eax + edx*4], 0
        if (!R.zf) { pc = 0x90df34; continue; } // 90df14: jne 0x90df34
        pc = 0x90df16; continue;
      case 0x90df16:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90df16: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 90df1a: mov eax, dword ptr [esp + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90df1e: mov dl, byte ptr [eax + ecx]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90df21: mov ecx, dword ptr [esp + 0x1c]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + R.ecx + 0x10) | 0) >>> 0), 8); // 90df25: cmp dl, byte ptr [eax + ecx + 0x10]
        if (R.cL) { pc = 0x90df6f; continue; } // 90df29: jl 0x90df6f
        pc = 0x90df2b; continue;
      case 0x90df2b:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x14, 8); // 90df2b: cmp byte ptr [esp + 0x10], 0x14
        if (R.cL) { pc = 0x90df6f; continue; } // 90df30: jl 0x90df6f
        pc = 0x90df32; continue;
      case 0x90df32:
        pc = 0x90df38; continue; // 90df32: jmp 0x90df38
      case 0x90df34:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90df34: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x90df38; continue;
      case 0x90df38:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90df38: mov al, byte ptr [esp + 0x17]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 90df3c: cmp al, 0xff
        if (R.zf) { pc = 0x90df46; continue; } // 90df3e: je 0x90df46
        pc = 0x90df40; continue;
      case 0x90df40:
        R.sub(R.m.u8(((R.esp + 0x11) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 90df40: cmp byte ptr [esp + 0x11], al
        if (R.cL) { pc = 0x90df6f; continue; } // 90df44: jl 0x90df6f
        pc = 0x90df46; continue;
      case 0x90df46:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 90df46: mov edx, dword ptr [esp + 0x20]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 90df4a: test edx, edx
        if (R.zf) { pc = 0x90df68; continue; } // 90df4c: je 0x90df68
        pc = 0x90df4e; continue;
      case 0x90df4e:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 90df4e: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90df50: inc bl
        R.push((R.eax >>> 0)); // 90df52: push eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 90df53: mov eax, dword ptr [esp + 0x50]
        R.push((R.edx >>> 0)); // 90df57: push edx
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 90df58: mov edx, dword ptr [esp + 0x50]
        R.push((R.eax >>> 0)); // 90df5c: push eax
        R.push((R.ebp >>> 0)); // 90df5d: push ebp
        R.push((R.edi >>> 0)); // 90df5e: push edi
        R.push((R.edx >>> 0)); // 90df5f: push edx
        R.push((R.esi >>> 0)); // 90df60: push esi
        R.call(0x90e0a0, { n: 7, thisEcx: false, calleeClean: true }); // 90df61: call 0x90e0a0
        pc = 0x90df8c; continue; // 90df66: jmp 0x90df8c
      case 0x90df68:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x14, 8); // 90df68: cmp byte ptr [esp + 0x10], 0x14
        if (!R.cL) { pc = 0x90df8c; continue; } // 90df6d: jge 0x90df8c
        pc = 0x90df6f; continue;
      case 0x90df6f:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 90df6f: mov edx, dword ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 90df73: mov al, bl
        R.push((R.eax >>> 0)); // 90df75: push eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 90df76: mov eax, dword ptr [esp + 0x50]
        R.push(0x0); // 90df7a: push 0
        R.push((R.eax >>> 0)); // 90df7c: push eax
        R.push((R.ebp >>> 0)); // 90df7d: push ebp
        R.push((R.edi >>> 0)); // 90df7e: push edi
        R.push((R.edx >>> 0)); // 90df7f: push edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90df80: inc bl
        R.push((R.esi >>> 0)); // 90df82: push esi
        pc = 0x90df83; continue;
      case 0x90df83:
        R.call(0x90e0a0, { n: 7, thisEcx: false, calleeClean: true }); // 90df83: call 0x90e0a0
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 1, 8)); // 90df88: inc byte ptr [esp + 0x10]
        pc = 0x90df8c; continue;
      case 0x90df8c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90df8c: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 90df90: mov ecx, dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x1); // 90df94: mov dword ptr [esp + 0x24], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90df9c: mov dl, byte ptr [ecx + eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90df9f: inc dl
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 90dfa1: inc edi
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 90dfa2: mov byte ptr [ecx + eax], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dfa5: mov al, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dfa9: mov dl, byte ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 90dfad: mov ecx, dword ptr [esp + 0x2c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 90dfb1: inc ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90dfb2: inc al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90dfb4: mov byte ptr [esp + 0x11], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dfb8: mov al, byte ptr [esp + 0x50]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90dfbc: inc dl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90dfbe: inc al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 90dfc0: mov byte ptr [esp + 0x14], dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90dfc4: mov byte ptr [ecx], al
        pc = 0x90dfc6; continue;
      case 0x90dfc6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dfc6: mov al, byte ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90dfca: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 90dfcc: cmp al, 8
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90dfce: mov byte ptr [esp + 0x48], al
        if (R.cL) { pc = 0x90ddd5; continue; } // 90dfd2: jl 0x90ddd5
        pc = 0x90dfd8; continue;
      case 0x90dfd8:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 90dfd8: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90dfdc: test eax, eax
        if (R.zf) { pc = 0x90dff0; continue; } // 90dfde: je 0x90dff0
        pc = 0x90dfe0; continue;
      case 0x90dfe0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dfe0: mov dl, byte ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90dfe4: mov al, byte ptr [esp + 0x15]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 90dfe8: cmp al, dl
        if (R.cL) { pc = 0x90ddbc; continue; } // 90dfea: jl 0x90ddbc
        pc = 0x90dff0; continue;
      case 0x90dff0:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90dff0: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 90dff4: push eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 90dff5: call 0x9452ca
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 90dffa: mov ecx, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 90dffe: push ecx
        R.call(0x9469fa, { n: 2, thisEcx: false, calleeClean: false }); // 90dfff: call 0x9469fa
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90e004: add esp, 8
        pc = 0x90e007; continue;
      case 0x90e007:
        R.edi = (R.pop()) | 0; // 90e007: pop edi
        R.esi = (R.pop()) | 0; // 90e008: pop esi
        R.ebp = (R.pop()) | 0; // 90e009: pop ebp
        R.ebx = (R.pop()) | 0; // 90e00a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 90e00b: add esp, 0x2c
        return R.ret(5); // 90e00e: ret 0x14
      default: throw new Error(`f_90dae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
