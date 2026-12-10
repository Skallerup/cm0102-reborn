// 0x4ccb30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc, 7a81a0=3tc, 8c5430=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ccb30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ccb30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4ccb30:
        R.push((R.ebx >>> 0)); // 4ccb30: push ebx
        R.push((R.ebp >>> 0)); // 4ccb31: push ebp
        R.push((R.esi >>> 0)); // 4ccb32: push esi
        R.push((R.edi >>> 0)); // 4ccb33: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4ccb34: mov edi, ecx
        R.eax = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4ccb36: mov eax, dword ptr [edi + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ccb39: test eax, eax
        if (R.zf) { pc = 0x4ccbda; continue; } // 4ccb3b: je 0x4ccbda
        pc = 0x4ccb41; continue;
      case 0x4ccb41:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4ccb41: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 4ccb44: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4ccb47: mov ecx, dword ptr [edi + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4ccb4a: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4ccb4f: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ccb51: test esi, esi
        if (R.zf) { pc = 0x4ccbda; continue; } // 4ccb53: je 0x4ccbda
        pc = 0x4ccb59; continue;
      case 0x4ccb59:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4ccb59: mov ebp, dword ptr [esp + 0x18]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4ccb5d: mov ebx, dword ptr [esp + 0x14]
        pc = 0x4ccb61; continue;
      case 0x4ccb61:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4ccb61: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4ccb63: mov eax, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4ccb65: cmp edx, eax
        if (!R.zf) { pc = 0x4ccb6e; continue; } // 4ccb67: jne 0x4ccb6e
        pc = 0x4ccb69; continue;
      case 0x4ccb69:
        R.sub(R.m.u32(((R.esi + 0x59) | 0) >>> 0), (R.ebp >>> 0), 32); // 4ccb69: cmp dword ptr [esi + 0x59], ebp
        if (R.zf) { pc = 0x4ccb83; continue; } // 4ccb6c: je 0x4ccb83
        pc = 0x4ccb6e; continue;
      case 0x4ccb6e:
        R.ecx = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4ccb6e: mov ecx, dword ptr [edi + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4ccb71: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4ccb76: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ccb78: test esi, esi
        if (!R.zf) { pc = 0x4ccb61; continue; } // 4ccb7a: jne 0x4ccb61
        pc = 0x4ccb7c; continue;
      case 0x4ccb7c:
        R.edi = (R.pop()) | 0; // 4ccb7c: pop edi
        R.esi = (R.pop()) | 0; // 4ccb7d: pop esi
        R.ebp = (R.pop()) | 0; // 4ccb7e: pop ebp
        R.ebx = (R.pop()) | 0; // 4ccb7f: pop ebx
        return R.ret(2); // 4ccb80: ret 8
      case 0x4ccb83:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ccb83: test esi, esi
        if (R.zf) { pc = 0x4ccbda; continue; } // 4ccb85: je 0x4ccbda
        pc = 0x4ccb87; continue;
      case 0x4ccb87:
        R.eax = (R.m.u32(((R.esi + 0x63) | 0) >>> 0)) | 0; // 4ccb87: mov eax, dword ptr [esi + 0x63]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4ccb8a: cmp eax, -1
        if (R.zf) { pc = 0x4ccba3; continue; } // 4ccb8d: je 0x4ccba3
        pc = 0x4ccb8f; continue;
      case 0x4ccb8f:
        R.ecx = (R.m.u32(((R.esi + 0x6b) | 0) >>> 0)) | 0; // 4ccb8f: mov ecx, dword ptr [esi + 0x6b]
        R.edx = (R.m.u32(((R.esi + 0x67) | 0) >>> 0)) | 0; // 4ccb92: mov edx, dword ptr [esi + 0x67]
        R.push((R.ecx >>> 0)); // 4ccb95: push ecx
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4ccb96: mov ecx, dword ptr [0xb7434c]
        R.push((R.edx >>> 0)); // 4ccb9c: push edx
        R.push((R.eax >>> 0)); // 4ccb9d: push eax
        R.call(0x7a81a0, { n: 3, thisEcx: true, calleeClean: true }); // 4ccb9e: call 0x7a81a0
        pc = 0x4ccba3; continue;
      case 0x4ccba3:
        R.sub(R.m.u8(((R.esi + 0x50) | 0) >>> 0), 0x2, 8); // 4ccba3: cmp byte ptr [esi + 0x50], 2
        if (!R.zf) { pc = 0x4ccbb5; continue; } // 4ccba7: jne 0x4ccbb5
        pc = 0x4ccba9; continue;
      case 0x4ccba9:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4ccba9: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4ccbaf: push ebx
        R.call(0x8c5430, { n: 1, thisEcx: true, calleeClean: true }); // 4ccbb0: call 0x8c5430
        pc = 0x4ccbb5; continue;
      case 0x4ccbb5:
        R.ecx = (R.m.u32(((R.edi + 0x34) | 0) >>> 0)) | 0; // 4ccbb5: mov ecx, dword ptr [edi + 0x34]
        R.push((R.esi >>> 0)); // 4ccbb8: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 4ccbb9: call 0x68d1f0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4ccbbe: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4ccbc0: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4ccbc6: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4ccbc9: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4ccbcc: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0x8) | 0)) | 0; // 4ccbce: lea eax, [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ccbd2: mov cl, byte ptr [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 4ccbd6: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ccbd8: mov byte ptr [eax], cl
        pc = 0x4ccbda; continue;
      case 0x4ccbda:
        R.edi = (R.pop()) | 0; // 4ccbda: pop edi
        R.esi = (R.pop()) | 0; // 4ccbdb: pop esi
        R.ebp = (R.pop()) | 0; // 4ccbdc: pop ebp
        R.ebx = (R.pop()) | 0; // 4ccbdd: pop ebx
        return R.ret(2); // 4ccbde: ret 8
      default: throw new Error(`f_4ccb30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
