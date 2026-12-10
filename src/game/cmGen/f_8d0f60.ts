// 0x8d0f60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca70=2tc, 4ccb30=2tc, 4cf5a0=1tc, 68d1b0=0t, 68d1f0=1tc, 8e5710=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d0f60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d0f60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d0f60:
        R.push((R.ebx >>> 0)); // 8d0f60: push ebx
        R.push((R.esi >>> 0)); // 8d0f61: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8d0f62: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 8d0f66: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8d0f67: mov edi, ecx
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 8d0f69: mov eax, dword ptr [esi + 0x28]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8d0f6c: cmp eax, -1
        if (R.zf) { pc = 0x8d0f9f; continue; } // 8d0f6f: je 0x8d0f9f
        pc = 0x8d0f71; continue;
      case 0x8d0f71:
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d0f71: mov ecx, dword ptr [edi + 0xc]
        R.ebx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8d0f74: mov ebx, dword ptr [ecx + eax*4]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d0f77: test ebx, ebx
        if (R.zf) { pc = 0x8d0f8b; continue; } // 8d0f79: je 0x8d0f8b
        pc = 0x8d0f7b; continue;
      case 0x8d0f7b:
        R.ecx = ((R.ebx >>> 0)) | 0; // 8d0f7b: mov ecx, ebx
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 8d0f7d: call 0x8e5710
        R.push((R.ebx >>> 0)); // 8d0f82: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8d0f83: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d0f88: add esp, 4
        pc = 0x8d0f8b; continue;
      case 0x8d0f8b:
        R.edx = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 8d0f8b: mov edx, dword ptr [esi + 0x28]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d0f8e: mov eax, dword ptr [edi + 0xc]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, 0x0); // 8d0f91: mov dword ptr [eax + edx*4], 0
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 8d0f98: mov eax, dword ptr [edi + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8d0f9b: dec eax
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8d0f9c: mov dword ptr [edi + 0x14], eax
        pc = 0x8d0f9f; continue;
      case 0x8d0f9f:
        R.sub(R.m.u8(((R.esi + 0x1f) | 0) >>> 0), 0x1, 8); // 8d0f9f: cmp byte ptr [esi + 0x1f], 1
        if (!R.zf) { pc = 0x8d0ff4; continue; } // 8d0fa3: jne 0x8d0ff4
        pc = 0x8d0fa5; continue;
      case 0x8d0fa5:
        R.eax = (R.m.u32(((R.edi + 0x946) | 0) >>> 0)) | 0; // 8d0fa5: mov eax, dword ptr [edi + 0x946]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d0fab: test eax, eax
        if (R.zf) { pc = 0x8d0ff4; continue; } // 8d0fad: je 0x8d0ff4
        pc = 0x8d0faf; continue;
      case 0x8d0faf:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8d0faf: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8d0fb2: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x946) | 0) >>> 0)) | 0; // 8d0fb5: mov ecx, dword ptr [edi + 0x946]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d0fbb: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d0fc0: test eax, eax
        if (R.zf) { pc = 0x8d0ff4; continue; } // 8d0fc2: je 0x8d0ff4
        pc = 0x8d0fc4; continue;
      case 0x8d0fc4:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d0fc4: mov edx, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d0fc7: mov ecx, dword ptr [esi + 8]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8d0fca: cmp edx, ecx
        if (!R.zf) { pc = 0x8d0fd7; continue; } // 8d0fcc: jne 0x8d0fd7
        pc = 0x8d0fce; continue;
      case 0x8d0fce:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d0fce: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d0fd0: mov edx, dword ptr [esi + 0xc]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8d0fd3: cmp ecx, edx
        if (R.zf) { pc = 0x8d0fe8; continue; } // 8d0fd5: je 0x8d0fe8
        pc = 0x8d0fd7; continue;
      case 0x8d0fd7:
        R.ecx = (R.m.u32(((R.edi + 0x946) | 0) >>> 0)) | 0; // 8d0fd7: mov ecx, dword ptr [edi + 0x946]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d0fdd: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d0fe2: test eax, eax
        if (!R.zf) { pc = 0x8d0fc4; continue; } // 8d0fe4: jne 0x8d0fc4
        pc = 0x8d0fe6; continue;
      case 0x8d0fe6:
        pc = 0x8d0ff4; continue; // 8d0fe6: jmp 0x8d0ff4
      case 0x8d0fe8:
        R.ecx = (R.m.u32(((R.edi + 0x946) | 0) >>> 0)) | 0; // 8d0fe8: mov ecx, dword ptr [edi + 0x946]
        R.push((R.eax >>> 0)); // 8d0fee: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 8d0fef: call 0x68d1f0
        pc = 0x8d0ff4; continue;
      case 0x8d0ff4:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d0ff4: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d0ff7: test eax, eax
        if (R.zf) { pc = 0x8d10a3; continue; } // 8d0ff9: je 0x8d10a3
        pc = 0x8d0fff; continue;
      case 0x8d0fff:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8d0fff: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8d1002: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d1005: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d1008: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8d100d: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d100f: test ebx, ebx
        if (R.zf) { pc = 0x8d10a3; continue; } // 8d1011: je 0x8d10a3
        pc = 0x8d1017; continue;
      case 0x8d1017:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d1017: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d101a: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d101d: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d1020: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d1023: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8d1028: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8d102b: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d102c: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d1032: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1037: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d1039: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d107d; continue; } // 8d103e: je 0x8d107d
        pc = 0x8d1040; continue;
      case 0x8d1040:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d1040: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d1043: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1049: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d104b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d104e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1051: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d1053: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1056: test eax, eax
        if (R.zf) { pc = 0x8d107d; continue; } // 8d1058: je 0x8d107d
        pc = 0x8d105a; continue;
      case 0x8d105a:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8d105a: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8d105c: mov edx, dword ptr [esi + 0x20]
        R.push((R.edx >>> 0)); // 8d105f: push edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d1060: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d1063: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d1066: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d1069: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8d106e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8d1071: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d1072: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8d1078: call 0x4ccb30
        pc = 0x8d107d; continue;
      case 0x8d107d:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8d107d: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8d107f: mov eax, dword ptr [edi + 0x86e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8 + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1085: mov cl, byte ptr [eax + edx*8 + 2]
        R.eax = (((R.eax + R.edx * 8 + 0x2) | 0)) | 0; // 8d1089: lea eax, [eax + edx*8 + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8d108d: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8d108f: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d1091: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d1094: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8d1099: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d109b: test ebx, ebx
        if (!R.zf) { pc = 0x8d1017; continue; } // 8d109d: jne 0x8d1017
        pc = 0x8d10a3; continue;
      case 0x8d10a3:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d10a3: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d10a6: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d10ac: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d10ae: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d10b1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d10b4: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d10b6: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8d10b9: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d10ba: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d10bd: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d10c0: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d10c3: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d10c6: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8d10cb: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8d10ce: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d10cf: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8d10d5: call 0x4cca70
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d10da: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8d10dd: mov eax, dword ptr [edi + 0x86e]
        R.eax = (((R.eax + R.edx * 8 + 0x1) | 0)) | 0; // 8d10e3: lea eax, [eax + edx*8 + 1]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d10e7: mov dl, byte ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8d10e9: dec dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8d10eb: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8d10ed: mov eax, dword ptr [esi + 0x20]
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x85e) | 0) >>> 0), 32); // 8d10f0: cmp eax, dword ptr [edi + 0x85e]
        if (!R.cL) { pc = 0x8d10fe; continue; } // 8d10f6: jge 0x8d10fe
        pc = 0x8d10f8; continue;
      case 0x8d10f8:
        R.m.w32(((R.edi + 0x85e) | 0) >>> 0, (R.eax >>> 0)); // 8d10f8: mov dword ptr [edi + 0x85e], eax
        pc = 0x8d10fe; continue;
      case 0x8d10fe:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8d10fe: mov ecx, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d1101: mov edx, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1103: test esi, esi
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, 0x0); // 8d1105: mov dword ptr [edx + ecx*4], 0
        if (R.zf) { pc = 0x8d111e; continue; } // 8d110c: je 0x8d111e
        pc = 0x8d110e; continue;
      case 0x8d110e:
        R.ecx = ((R.esi >>> 0)) | 0; // 8d110e: mov ecx, esi
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 8d1110: call 0x8e5710
        R.push((R.esi >>> 0)); // 8d1115: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8d1116: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d111b: add esp, 4
        pc = 0x8d111e; continue;
      case 0x8d111e:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8d111e: mov eax, dword ptr [edi + 8]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8d1121: dec eax
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 8d1122: mov dword ptr [edi + 8], eax
        R.edi = (R.pop()) | 0; // 8d1125: pop edi
        R.esi = (R.pop()) | 0; // 8d1126: pop esi
        R.ebx = (R.pop()) | 0; // 8d1127: pop ebx
        return R.ret(1); // 8d1128: ret 4
      default: throw new Error(`f_8d0f60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
