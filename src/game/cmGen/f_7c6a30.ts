// 0x7c6a30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c6a30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c6a30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c6a30:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7c6a30: sub esp, 0x200
        R.push((R.esi >>> 0)); // 7c6a36: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7c6a37: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6a39: mov eax, dword ptr [esi + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c6a3c: test eax, eax
        if (!R.zf) { pc = 0x7c6ad3; continue; } // 7c6a3e: jne 0x7c6ad3
        pc = 0x7c6a44; continue;
      case 0x7c6a44:
        R.push(0x258); // 7c6a44: push 0x258
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7c6a49: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c6a4e: add esp, 4
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7c6a51: mov dword ptr [esi + 0x3c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c6a54: test eax, eax
        if (!R.zf) { pc = 0x7c6acc; continue; } // 7c6a56: jne 0x7c6acc
        pc = 0x7c6a58; continue;
      case 0x7c6a58:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7c6a58: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7c6a5c: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 7c6a63: push eax
        R.push((R.ecx >>> 0)); // 7c6a64: push ecx
        R.push(0x0); // 7c6a65: push 0
        R.push(0x0); // 7c6a67: push 0
        R.push(0xa78310); // 7c6a69: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c6a6e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c6a73: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7c6a76: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7c6a7a: lea eax, [esp + 0x104]
        R.push(0x11fd); // 7c6a81: push 0x11fd
        R.push((R.edx >>> 0)); // 7c6a86: push edx
        R.push((R.eax >>> 0)); // 7c6a87: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c6a88: call 0x90d130
        R.push((R.eax >>> 0)); // 7c6a8d: push eax
        R.push(0x9870e8); // 7c6a8e: push 0x9870e8
        R.push(0xae24d0); // 7c6a93: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c6a98: call 0x944c9f
        R.push(0x0); // 7c6a9d: push 0
        R.push(0xae24d0); // 7c6a9f: push 0xae24d0
        R.push(0x9870e0); // 7c6aa4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c6aa9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c6aae: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c6ab1: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7c6abb: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7c6ac0: call 0x5a8f60
        R.push(0xffffffff); // 7c6ac5: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7c6ac7: call 0x945934
        pc = 0x7c6acc; continue;
      case 0x7c6acc:
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, 0x64); // 7c6acc: mov dword ptr [esi + 0x40], 0x64
        pc = 0x7c6ad3; continue;
      case 0x7c6ad3:
        R.eax = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 7c6ad3: mov eax, dword ptr [esi + 0x40]
        R.ecx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6ad6: mov ecx, dword ptr [esi + 0x44]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c6ad9: cmp eax, ecx
        if (!R.zf) { pc = 0x7c6b76; continue; } // 7c6adb: jne 0x7c6b76
        pc = 0x7c6ae1; continue;
      case 0x7c6ae1:
        R.edx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6ae1: mov edx, dword ptr [esi + 0x3c]
        R.ecx = (((R.eax + R.eax * 2 + 0x12c) | 0)) | 0; // 7c6ae4: lea ecx, [eax + eax*2 + 0x12c]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 7c6aeb: shl ecx, 1
        R.push((R.ecx >>> 0)); // 7c6aed: push ecx
        R.push((R.edx >>> 0)); // 7c6aee: push edx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7c6aef: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c6af4: add esp, 8
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7c6af7: mov dword ptr [esi + 0x3c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c6afa: test eax, eax
        if (!R.zf) { pc = 0x7c6b72; continue; } // 7c6afc: jne 0x7c6b72
        pc = 0x7c6afe; continue;
      case 0x7c6afe:
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7c6afe: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7c6b05: lea ecx, [esp + 4]
        R.push((R.eax >>> 0)); // 7c6b09: push eax
        R.push((R.ecx >>> 0)); // 7c6b0a: push ecx
        R.push(0x0); // 7c6b0b: push 0
        R.push(0x0); // 7c6b0d: push 0
        R.push(0xa78310); // 7c6b0f: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c6b14: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c6b19: add esp, 0x14
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 7c6b1c: lea edx, [esp + 0x104]
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7c6b23: lea eax, [esp + 4]
        R.push(0x1208); // 7c6b27: push 0x1208
        R.push((R.edx >>> 0)); // 7c6b2c: push edx
        R.push((R.eax >>> 0)); // 7c6b2d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c6b2e: call 0x90d130
        R.push((R.eax >>> 0)); // 7c6b33: push eax
        R.push(0x9870e8); // 7c6b34: push 0x9870e8
        R.push(0xae24d0); // 7c6b39: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c6b3e: call 0x944c9f
        R.push(0x0); // 7c6b43: push 0
        R.push(0xae24d0); // 7c6b45: push 0xae24d0
        R.push(0x9870e0); // 7c6b4a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c6b4f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c6b54: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c6b57: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7c6b61: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7c6b66: call 0x5a8f60
        R.push(0xffffffff); // 7c6b6b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7c6b6d: call 0x945934
        pc = 0x7c6b72; continue;
      case 0x7c6b72:
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0x40) | 0) >>> 0), 0x64, 32)); // 7c6b72: add dword ptr [esi + 0x40], 0x64
        pc = 0x7c6b76; continue;
      case 0x7c6b76:
        R.eax = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6b76: mov eax, dword ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6b79: mov edx, dword ptr [esi + 0x3c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7c6b7c: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7c6b7f: mov eax, dword ptr [esp + 0x208]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c6b86: mov eax, dword ptr [eax]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 7c6b88: mov dword ptr [edx + ecx*2], eax
        R.eax = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6b8b: mov eax, dword ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6b8e: mov edx, dword ptr [esi + 0x3c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7c6b91: lea ecx, [eax + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6b94: mov al, byte ptr [esp + 0x20c]
        R.m.w8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c6b9b: mov byte ptr [edx + ecx*2 + 4], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6b9f: mov cl, byte ptr [esp + 0x210]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 7c6ba6: cmp cl, 0xa
        if (R.cLE) { pc = 0x7c6bad; continue; } // 7c6ba9: jle 0x7c6bad
        pc = 0x7c6bab; continue;
      case 0x7c6bab:
        R.ecx = ((R.ecx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 7c6bab: mov cl, 0xa
        pc = 0x7c6bad; continue;
      case 0x7c6bad:
        R.eax = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6bad: mov eax, dword ptr [esi + 0x44]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7c6bb0: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6bb3: mov eax, dword ptr [esi + 0x3c]
        R.m.w8(((R.eax + R.edx * 2 + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c6bb6: mov byte ptr [eax + edx*2 + 5], cl
        R.edx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6bba: mov edx, dword ptr [esi + 0x44]
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7c6bbd: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c6bc4: inc edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7c6bc5: test ecx, ecx
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 7c6bc7: mov dword ptr [esi + 0x44], edx
        R.eax = ((R.edx >>> 0)) | 0; // 7c6bca: mov eax, edx
        if (R.zf) { pc = 0x7c6be2; continue; } // 7c6bcc: je 0x7c6be2
        pc = 0x7c6bce; continue;
      case 0x7c6bce:
        R.ecx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6bce: mov ecx, dword ptr [esi + 0x3c]
        R.push(0x7c6d40); // 7c6bd1: push 0x7c6d40
        R.push(0x6); // 7c6bd6: push 6
        R.push((R.eax >>> 0)); // 7c6bd8: push eax
        R.push((R.ecx >>> 0)); // 7c6bd9: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7c6bda: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c6bdf: add esp, 0x10
        pc = 0x7c6be2; continue;
      case 0x7c6be2:
        R.esi = (R.pop()) | 0; // 7c6be2: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c6be3: add esp, 0x200
        return R.ret(4); // 7c6be9: ret 0x10
      default: throw new Error(`f_7c6a30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
