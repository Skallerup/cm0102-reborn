// 0x8e81a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4d0c60=5c, 5e8290=9, 68d040=0t, 68d1b0=0t, 68d1f0=1tc, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e81a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e81a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e81a0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8e81a0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 8e81a6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8e81a7: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e81a9: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e81ac: test eax, eax
        if (!R.zf) { pc = 0x8e821d; continue; } // 8e81ae: jne 0x8e821d
        pc = 0x8e81b0; continue;
      case 0x8e81b0:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 8e81b0: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 8e81b4: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 8e81bb: push eax
        R.push((R.ecx >>> 0)); // 8e81bc: push ecx
        R.push(0x0); // 8e81bd: push 0
        R.push(0x0); // 8e81bf: push 0
        R.push(0xa9e318); // 8e81c1: push 0xa9e318
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8e81c6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8e81cb: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 8e81ce: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 8e81d2: lea eax, [esp + 0x104]
        R.push(0x677); // 8e81d9: push 0x677
        R.push((R.edx >>> 0)); // 8e81de: push edx
        R.push((R.eax >>> 0)); // 8e81df: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8e81e0: call 0x90d130
        R.push((R.eax >>> 0)); // 8e81e5: push eax
        R.push(0x9870e8); // 8e81e6: push 0x9870e8
        R.push(0xae24d0); // 8e81eb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8e81f0: call 0x944c9f
        R.push(0x0); // 8e81f5: push 0
        R.push(0xae24d0); // 8e81f7: push 0xae24d0
        R.push(0x9870e0); // 8e81fc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8e8201: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8e8206: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8e8209: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 8e8213: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8e8214: add esp, 0x200
        return R.ret(1); // 8e821a: ret 4
      case 0x8e821d:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8e821d: mov ecx, dword ptr [eax + 2]
        R.push((R.ebx >>> 0)); // 8e8220: push ebx
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8e8221: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e8224: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e8227: call 0x68d1b0
        R.ebx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 8e822c: mov ebx, dword ptr [esp + 0x20c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8233: test eax, eax
        if (R.zf) { pc = 0x8e8254; continue; } // 8e8235: je 0x8e8254
        pc = 0x8e8237; continue;
      case 0x8e8237:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e8237: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8e8239: mov ecx, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8e823b: cmp edx, ecx
        if (!R.zf) { pc = 0x8e8248; continue; } // 8e823d: jne 0x8e8248
        pc = 0x8e823f; continue;
      case 0x8e823f:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e823f: mov ecx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 8e8242: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 8e8243: call 0x68d1f0
        pc = 0x8e8248; continue;
      case 0x8e8248:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e8248: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e824b: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8250: test eax, eax
        if (!R.zf) { pc = 0x8e8237; continue; } // 8e8252: jne 0x8e8237
        pc = 0x8e8254; continue;
      case 0x8e8254:
        R.push((R.edi >>> 0)); // 8e8254: push edi
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e8255: mov edi, dword ptr [esi + 4]
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0x0, 16); // 8e8258: cmp word ptr [edi], 0
        if (!R.zf) { pc = 0x8e8279; continue; } // 8e825c: jne 0x8e8279
        pc = 0x8e825e; continue;
      case 0x8e825e:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8e825e: test edi, edi
        if (R.zf) { pc = 0x8e8272; continue; } // 8e8260: je 0x8e8272
        pc = 0x8e8262; continue;
      case 0x8e8262:
        R.ecx = ((R.edi >>> 0)) | 0; // 8e8262: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8e8264: call 0x68d040
        R.push((R.edi >>> 0)); // 8e8269: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8e826a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8e826f: add esp, 4
        pc = 0x8e8272; continue;
      case 0x8e8272:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 8e8272: mov dword ptr [esi + 4], 0
        pc = 0x8e8279; continue;
      case 0x8e8279:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e8279: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 8e827f: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e8280: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8285: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e8287: mov dword ptr [0xae1080], eax
        R.edi = (R.pop()) | 0; // 8e828c: pop edi
        if (R.zf) { pc = 0x8e82a7; continue; } // 8e828d: je 0x8e82a7
        pc = 0x8e828f; continue;
      case 0x8e828f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e828f: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e8292: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e8298: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e829b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e829e: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e82a0: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e82a2: lea eax, [edx + ecx*4]
        pc = 0x8e82a9; continue; // 8e82a5: jmp 0x8e82a9
      case 0x8e82a7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e82a7: xor eax, eax
        pc = 0x8e82a9; continue;
      case 0x8e82a9:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e82a9: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 8e82af: push 0
        R.push(0xffffffff); // 8e82b1: push -1
        R.push(0x0); // 8e82b3: push 0
        R.push((R.eax >>> 0)); // 8e82b5: push eax
        R.push((R.ebx >>> 0)); // 8e82b6: push ebx
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8e82b7: call 0x4d0c60
        R.edx = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8e82bc: mov edx, dword ptr [esi + 0x1b]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e82bf: add edx, eax
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 8e82c1: mov dword ptr [esi + 0x1b], edx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8e82c4: mov ecx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8e82ca: mov eax, dword ptr [ebx]
        R.ebx = (R.pop()) | 0; // 8e82cc: pop ebx
        R.edx = (R.m.u32(((R.ecx + 0x86e) | 0) >>> 0)) | 0; // 8e82cd: mov edx, dword ptr [ecx + 0x86e]
        R.esi = (R.pop()) | 0; // 8e82d3: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax * 8 + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e82d4: mov cl, byte ptr [edx + eax*8 + 2]
        R.eax = (((R.edx + R.eax * 8 + 0x2) | 0)) | 0; // 8e82d8: lea eax, [edx + eax*8 + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8e82dc: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8e82de: mov byte ptr [eax], cl
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8e82e0: add esp, 0x200
        return R.ret(1); // 8e82e6: ret 4
      default: throw new Error(`f_8e81a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
