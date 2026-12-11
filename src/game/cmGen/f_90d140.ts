// 0x90d140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5e8290=5, 66f4e0=0, 68d020=0t, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90d140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90d140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90d140:
        R.push(0xffffffff); // 90d140: push -1
        R.push(0x96555e); // 90d142: push 0x96555e
        R.eax = (0) | 0; // 90d147: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 90d14d: push eax
        /* fs */ // 90d14e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x474, 32)) | 0; // 90d155: sub esp, 0x474
        R.push((R.ebx >>> 0)); // 90d15b: push ebx
        R.push((R.ebp >>> 0)); // 90d15c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 90d15d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 90d15f: push esi
        R.push((R.edi >>> 0)); // 90d160: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 90d161: mov dword ptr [esp + 0x10], ebp
        R.ecx = (((R.ebp + 0x5c) | 0)) | 0; // 90d165: lea ecx, [ebp + 0x5c]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 90d168: call 0x68d020
        R.edi = (0x5858e8) | 0; // 90d16d: mov edi, dword ptr [0x967100]
        R.m.w32(((R.esp + 0x48c) | 0) >>> 0, 0x0); // 90d173: mov dword ptr [esp + 0x48c], 0
        pc = 0x90d17e; continue;
      case 0x90d17e:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 90d17e: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 90d182: push eax
        R.push(0xc8); // 90d183: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 90d188: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d18e: test eax, eax
        if (R.zf) { pc = 0x90d20f; continue; } // 90d190: je 0x90d20f
        pc = 0x90d192; continue;
      case 0x90d192:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90d192: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90d196: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90d198: test al, al
        if (R.zf) { pc = 0x90d20f; continue; } // 90d19a: je 0x90d20f
        pc = 0x90d19c; continue;
      case 0x90d19c:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 90d19c: lea esi, [esp + 0x14]
        pc = 0x90d1a0; continue;
      case 0x90d1a0:
        R.push((R.esi >>> 0)); // 90d1a0: push esi
        R.callInd((R.edi >>> 0)); // 90d1a1: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 90d1a3: cmp eax, 5
        if (!R.zf) { pc = 0x90d1fd; continue; } // 90d1a6: jne 0x90d1fd
        pc = 0x90d1a8; continue;
      case 0x90d1a8:
        R.push(0x65); // 90d1a8: push 0x65
        R.push(0x78); // 90d1aa: push 0x78
        R.push(0x65); // 90d1ac: push 0x65
        R.push(0x2e); // 90d1ae: push 0x2e
        R.push(0x32); // 90d1b0: push 0x32
        R.push(0x30); // 90d1b2: push 0x30
        R.push(0x31); // 90d1b4: push 0x31
        R.push(0x30); // 90d1b6: push 0x30
        R.push(0x6d); // 90d1b8: push 0x6d
        R.push(0x63); // 90d1ba: push 0x63
        R.push((R.esi >>> 0)); // 90d1bc: push esi
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 90d1bd: lea ecx, [esp + 0x298]
        R.push(0x987e00); // 90d1c4: push 0x987e00
        R.push((R.ecx >>> 0)); // 90d1c9: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90d1ca: call 0x944c9f
        R.edx = (((R.esp + 0x3a4) | 0)) | 0; // 90d1cf: lea edx, [esp + 0x3a4]
        R.push(0x0); // 90d1d6: push 0
        R.eax = (((R.esp + 0x2a4) | 0)) | 0; // 90d1d8: lea eax, [esp + 0x2a4]
        R.push((R.edx >>> 0)); // 90d1df: push edx
        R.push((R.eax >>> 0)); // 90d1e0: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 90d1e1: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90d1e6: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d1e9: test eax, eax
        if (R.zf) { pc = 0x90d255; continue; } // 90d1eb: je 0x90d255
        pc = 0x90d1ed; continue;
      case 0x90d1ed:
        R.ecx = (((R.esp + 0x370) | 0)) | 0; // 90d1ed: lea ecx, [esp + 0x370]
        R.push((R.ecx >>> 0)); // 90d1f4: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 90d1f5: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90d1fa: add esp, 4
        pc = 0x90d1fd; continue;
      case 0x90d1fd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 90d1fd: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 90d200: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90d203: mov al, byte ptr [esp + edx + 0x14]
        R.esi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 90d207: lea esi, [esp + edx + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90d20b: test al, al
        if (!R.zf) { pc = 0x90d1a0; continue; } // 90d20d: jne 0x90d1a0
        pc = 0x90d20f; continue;
      case 0x90d20f:
        R.eax = (((R.esp + 0x1a4) | 0)) | 0; // 90d20f: lea eax, [esp + 0x1a4]
        R.push(0x987df4); // 90d216: push 0x987df4
        R.push((R.eax >>> 0)); // 90d21b: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 90d21c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90d221: add esp, 8
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 90d224: lea ecx, [esp + 0xdc]
        R.push(0x987dc4); // 90d22b: push 0x987dc4
        R.push((R.ecx >>> 0)); // 90d230: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 90d231: call 0x66f4e0
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 90d236: lea edx, [esp + 0xe4]
        R.push(0x1); // 90d23d: push 1
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 90d23f: lea eax, [esp + 0x1b0]
        R.push((R.edx >>> 0)); // 90d246: push edx
        R.push((R.eax >>> 0)); // 90d247: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 90d248: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90d24d: add esp, 0x14
        pc = 0x90d17e; continue; // 90d250: jmp 0x90d17e
      case 0x90d255:
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 90d255: mov al, 8
        R.ecx = (0x11) | 0; // 90d257: mov ecx, 0x11
        R.m.w8(((R.ebp + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d25c: mov byte ptr [ebp + 3], al
        R.m.w8(((R.ebp + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d25f: mov byte ptr [ebp + 5], al
        R.m.w8(((R.ebp + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d262: mov byte ptr [ebp + 7], al
        R.m.w8(((R.ebp + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d265: mov byte ptr [ebp + 0xd], al
        R.m.w8(((R.ebp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d268: mov byte ptr [ebp + 0xf], al
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 90d26b: mov al, 2
        R.m.w8(((R.ebp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d26d: mov byte ptr [ebp + 0x10], al
        R.m.w8(((R.ebp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d270: mov byte ptr [ebp + 0x11], al
        R.m.w8(((R.ebp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d273: mov byte ptr [ebp + 0x12], al
        R.m.w8(((R.ebp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d276: mov byte ptr [ebp + 0x14], al
        R.m.w8(((R.ebp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90d279: mov byte ptr [ebp + 0x16], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90d27c: xor eax, eax
        R.edi = (((R.ebp + 0x18) | 0)) | 0; // 90d27e: lea edi, [ebp + 0x18]
        R.m.w8(((R.ebp) | 0) >>> 0, 0x4); // 90d281: mov byte ptr [ebp], 4
        R.m.w8(((R.ebp + 0x1) | 0) >>> 0, 0x4); // 90d285: mov byte ptr [ebp + 1], 4
        R.m.w8(((R.ebp + 0x2) | 0) >>> 0, 0x4); // 90d289: mov byte ptr [ebp + 2], 4
        R.m.w8(((R.ebp + 0x4) | 0) >>> 0, 0x4); // 90d28d: mov byte ptr [ebp + 4], 4
        R.m.w8(((R.ebp + 0x6) | 0) >>> 0, 0x4); // 90d291: mov byte ptr [ebp + 6], 4
        R.m.w8(((R.ebp + 0x8) | 0) >>> 0, 0x6); // 90d295: mov byte ptr [ebp + 8], 6
        R.m.w8(((R.ebp + 0x9) | 0) >>> 0, 0x4); // 90d299: mov byte ptr [ebp + 9], 4
        R.m.w8(((R.ebp + 0xa) | 0) >>> 0, 0x4); // 90d29d: mov byte ptr [ebp + 0xa], 4
        R.m.w8(((R.ebp + 0xb) | 0) >>> 0, 0xc); // 90d2a1: mov byte ptr [ebp + 0xb], 0xc
        R.m.w8(((R.ebp + 0xc) | 0) >>> 0, 0x4); // 90d2a5: mov byte ptr [ebp + 0xc], 4
        R.m.w8(((R.ebp + 0xe) | 0) >>> 0, 0x4); // 90d2a9: mov byte ptr [ebp + 0xe], 4
        R.m.w8(((R.ebp + 0x13) | 0) >>> 0, 0x4); // 90d2ad: mov byte ptr [ebp + 0x13], 4
        R.m.w8(((R.ebp + 0x15) | 0) >>> 0, 0x4); // 90d2b1: mov byte ptr [ebp + 0x15], 4
        R.m.w8(((R.ebp + 0x17) | 0) >>> 0, 0x4); // 90d2b5: mov byte ptr [ebp + 0x17], 4
        R.str('rep stosd'); // 90d2b9: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 90d2bb: mov ecx, dword ptr [esp + 0x484]
        R.edi = (R.pop()) | 0; // 90d2c2: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 90d2c3: mov eax, ebp
        R.esi = (R.pop()) | 0; // 90d2c5: pop esi
        R.ebp = (R.pop()) | 0; // 90d2c6: pop ebp
        R.ebx = (R.pop()) | 0; // 90d2c7: pop ebx
        /* fs */ // 90d2c8: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x480, 32)) | 0; // 90d2cf: add esp, 0x480
        return R.ret(0); // 90d2d5: ret 
      default: throw new Error(`f_90d140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
