// 0x57a100 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5223a0=133t, 57a500=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57a100(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57a100;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57a100:
        R.push(0xffffffff); // 57a100: push -1
        R.push(0x958739); // 57a102: push 0x958739
        R.eax = (0) | 0; // 57a107: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57a10d: push eax
        /* fs */ // 57a10e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 57a115: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 57a11b: push ebx
        R.push((R.esi >>> 0)); // 57a11c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57a11d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 57a11f: mov dword ptr [esp + 0xc], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 57a123: call 0x518640
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57a128: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 57a130: mov ecx, dword ptr [esp + 0x224]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57a137: mov word ptr [esi + 0x40], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57a13b: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 57a13d: mov dword ptr [esi + 4], ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 57a140: mov al, 3
        R.push(0x1); // 57a142: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 57a144: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 57a146: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969f80); // 57a14d: mov dword ptr [esi], 0x969f80
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a153: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 57a159: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 57a15d: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 57a160: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x2); // 57a167: mov byte ptr [esi + 0x42], 2
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57a16b: mov byte ptr [esi + 0x52], al
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 57a16e: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57a172: mov byte ptr [esi + 0x4a], al
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x1); // 57a175: mov byte ptr [esi + 0x50], 1
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a179: mov byte ptr [esi + 0xb1], bl
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 57a17f: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a184: test eax, eax
        if (!R.zf) { pc = 0x57a2b0; continue; } // 57a186: jne 0x57a2b0
        pc = 0x57a18c; continue;
      case 0x57a18c:
        R.ecx = ((R.esi >>> 0)) | 0; // 57a18c: mov ecx, esi
        R.call(0x57a500, { n: 0, thisEcx: true, calleeClean: false }); // 57a18e: call 0x57a500
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a193: test eax, eax
        if (!R.cL) { pc = 0x57a1c7; continue; } // 57a195: jge 0x57a1c7
        pc = 0x57a197; continue;
      case 0x57a197:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 57a197: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57a19b: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 57a1a2: push edx
        R.push((R.eax >>> 0)); // 57a1a3: push eax
        R.push((R.ebx >>> 0)); // 57a1a4: push ebx
        R.push((R.ebx >>> 0)); // 57a1a5: push ebx
        R.push(0x9c45f8); // 57a1a6: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a1ab: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a1b0: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 57a1b3: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 57a1b7: lea edx, [esp + 0x110]
        R.push(0x3f); // 57a1be: push 0x3f
        R.push((R.ecx >>> 0)); // 57a1c0: push ecx
        R.push((R.edx >>> 0)); // 57a1c1: push edx
        pc = 0x57a279; continue; // 57a1c2: jmp 0x57a279
      case 0x57a1c7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57a1c7: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 57a1c9: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 57a1cc: push ebx
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 57a1cd: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 57a1d0: push ecx
        R.push((R.edx >>> 0)); // 57a1d1: push edx
        R.push(0xffffffff); // 57a1d2: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 57a1d4: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 57a1d6: call dword ptr [eax + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 57a1d9: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 57a1db: mov dword ptr [esi + 0xa3], eax
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 57a1e1: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57a1e6: test eax, eax
        if (!R.cL) { pc = 0x57a217; continue; } // 57a1e8: jge 0x57a217
        pc = 0x57a1ea; continue;
      case 0x57a1ea:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57a1ea: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 57a1f1: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 57a1f5: push eax
        R.push((R.ecx >>> 0)); // 57a1f6: push ecx
        R.push((R.ebx >>> 0)); // 57a1f7: push ebx
        R.push((R.ebx >>> 0)); // 57a1f8: push ebx
        R.push(0x9c45f8); // 57a1f9: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a1fe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a203: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 57a206: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 57a20d: lea eax, [esp + 0x10]
        R.push(0x4d); // 57a211: push 0x4d
        R.push((R.edx >>> 0)); // 57a213: push edx
        R.push((R.eax >>> 0)); // 57a214: push eax
        pc = 0x57a279; continue; // 57a215: jmp 0x57a279
      case 0x57a217:
        R.push(0x5ce); // 57a217: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57a21c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57a221: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 57a224: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57a228: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 57a22a: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x57a23e; continue; } // 57a232: je 0x57a23e
        pc = 0x57a234; continue;
      case 0x57a234:
        R.push((R.esi >>> 0)); // 57a234: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 57a235: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 57a237: call 0x49ee70
        pc = 0x57a240; continue; // 57a23c: jmp 0x57a240
      case 0x57a23e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57a23e: xor eax, eax
        pc = 0x57a240; continue;
      case 0x57a240:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57a240: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a242: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 57a249: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x57a2a9; continue; } // 57a24c: jne 0x57a2a9
        pc = 0x57a24e; continue;
      case 0x57a24e:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 57a24e: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 57a255: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 57a259: push ecx
        R.push((R.edx >>> 0)); // 57a25a: push edx
        R.push((R.ebx >>> 0)); // 57a25b: push ebx
        R.push((R.ebx >>> 0)); // 57a25c: push ebx
        R.push(0x9c45f8); // 57a25d: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a262: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a267: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57a26a: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 57a271: lea ecx, [esp + 0x10]
        R.push(0x54); // 57a275: push 0x54
        R.push((R.eax >>> 0)); // 57a277: push eax
        R.push((R.ecx >>> 0)); // 57a278: push ecx
        pc = 0x57a279; continue;
      case 0x57a279:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57a279: call 0x90d130
        R.push((R.eax >>> 0)); // 57a27e: push eax
        R.push(0x9870e8); // 57a27f: push 0x9870e8
        R.push(0xae24d0); // 57a284: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57a289: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57a28e: push ebx
        R.push(0xae24d0); // 57a28f: push 0xae24d0
        R.push(0x9870e0); // 57a294: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57a299: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57a29e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57a2a1: mov dword ptr [0xb67a34], ebx
        pc = 0x57a2b0; continue; // 57a2a7: jmp 0x57a2b0
      case 0x57a2a9:
        R.ecx = ((R.esi >>> 0)) | 0; // 57a2a9: mov ecx, esi
        R.call(0x5223a0, { n: 133, thisEcx: true, calleeClean: false }); // 57a2ab: call 0x5223a0
        pc = 0x57a2b0; continue;
      case 0x57a2b0:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 57a2b0: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 57a2b7: mov eax, esi
        R.esi = (R.pop()) | 0; // 57a2b9: pop esi
        R.ebx = (R.pop()) | 0; // 57a2ba: pop ebx
        /* fs */ // 57a2bb: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 57a2c2: add esp, 0x214
        return R.ret(2); // 57a2c8: ret 8
      default: throw new Error(`f_57a100: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
