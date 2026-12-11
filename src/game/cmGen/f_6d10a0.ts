// 0x6d10a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5290=3tc, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d10a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d10a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d10a0:
        R.push((R.ecx >>> 0)); // 6d10a0: push ecx
        R.push((R.ebx >>> 0)); // 6d10a1: push ebx
        R.push((R.ebp >>> 0)); // 6d10a2: push ebp
        R.push((R.esi >>> 0)); // 6d10a3: push esi
        R.push((R.edi >>> 0)); // 6d10a4: push edi
        R.edi = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d10a5: movsx edi, byte ptr [esp + 0x18]
        R.ebp = ((R.ecx >>> 0)) | 0; // 6d10aa: mov ebp, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x14); // 6d10ac: mov dword ptr [esp + 0x18], 0x14
        R.eax = (((R.edi * 8) | 0)) | 0; // 6d10b4: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d10bb: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d10bd: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6d10c0: sub eax, edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d10c2: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 8 + 0x4796) | 0)) | 0; // 6d10c5: lea esi, [ebp + eax*8 + 0x4796]
        pc = 0x6d10cc; continue;
      case 0x6d10cc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d10cc: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d10cf: test al, al
        if (R.cL) { pc = 0x6d11f1; continue; } // 6d10d1: jl 0x6d11f1
        pc = 0x6d10d7; continue;
      case 0x6d10d7:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6d10d7: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d10da: movsx ecx, byte ptr [eax + 0x43]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6d10de: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6d10e1: shl ecx, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6d10e3: mov dword ptr [esp + 0x10], ecx
        R.ecx = (((R.m.u8(((R.eax + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d10e7: movsx ecx, byte ptr [eax + 0x33]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6d10eb: fild dword ptr [esp + 0x10]
        R.eax = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d10ef: movsx eax, byte ptr [eax + 0x27]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6d10f3: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6d10f6: shl edx, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6d10f8: mov dword ptr [esp + 0x10], edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d10fc: lea eax, [eax + eax*4]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 6d10ff: fiadd dword ptr [esp + 0x10]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6d1103: shl eax, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6d1105: mov dword ptr [esp + 0x10], eax
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 6d1109: fiadd dword ptr [esp + 0x10]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 6d110d: fadd dword ptr [esi + 0x4d]
        R.ftol(); // 6d1110: call 0x945640
        R.ecx = ((R.esi >>> 0)) | 0; // 6d1115: mov ecx, esi
        R.ebx = ((R.eax >>> 0)) | 0; // 6d1117: mov ebx, eax
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d1119: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6d111e: test al, 1
        if (!R.zf) { pc = 0x6d11f1; continue; } // 6d1120: jne 0x6d11f1
        pc = 0x6d1126; continue;
      case 0x6d1126:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d1126: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d1128: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6d112d: test al, 2
        if (R.zf) { pc = 0x6d113c; continue; } // 6d112f: je 0x6d113c
        pc = 0x6d1131; continue;
      case 0x6d1131:
        R.ebx = (R.add((R.ebx >>> 0), 0x1f4, 32)) | 0; // 6d1131: add ebx, 0x1f4
        pc = 0x6d11c2; continue; // 6d1137: jmp 0x6d11c2
      case 0x6d113c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d113c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d113e: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6d1143: test al, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6d1145: mov ecx, esi
        if (R.zf) { pc = 0x6d1173; continue; } // 6d1147: je 0x6d1173
        pc = 0x6d1149; continue;
      case 0x6d1149:
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d1149: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6d114e: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d1153: test ax, ax
        if (!R.zf) { pc = 0x6d116b; continue; } // 6d1156: jne 0x6d116b
        pc = 0x6d1158; continue;
      case 0x6d1158:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d1158: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d115a: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6d115f: test al, 0x80
        if (!R.zf) { pc = 0x6d116b; continue; } // 6d1161: jne 0x6d116b
        pc = 0x6d1163; continue;
      case 0x6d1163:
        R.ebx = (R.sub((R.ebx >>> 0), 0x3e8, 32)) | 0; // 6d1163: sub ebx, 0x3e8
        pc = 0x6d11c2; continue; // 6d1169: jmp 0x6d11c2
      case 0x6d116b:
        R.ebx = (R.sub((R.ebx >>> 0), 0x1f4, 32)) | 0; // 6d116b: sub ebx, 0x1f4
        pc = 0x6d11c2; continue; // 6d1171: jmp 0x6d11c2
      case 0x6d1173:
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d1173: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6d1178: test al, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 6d117a: mov ecx, esi
        if (R.zf) { pc = 0x6d11a0; continue; } // 6d117c: je 0x6d11a0
        pc = 0x6d117e; continue;
      case 0x6d117e:
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d117e: call 0x717410
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6d1183: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d1188: test ax, ax
        if (!R.zf) { pc = 0x6d11c2; continue; } // 6d118b: jne 0x6d11c2
        pc = 0x6d118d; continue;
      case 0x6d118d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d118d: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d118f: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6d1194: test al, 0x80
        if (!R.zf) { pc = 0x6d11c2; continue; } // 6d1196: jne 0x6d11c2
        pc = 0x6d1198; continue;
      case 0x6d1198:
        R.ebx = (R.sub((R.ebx >>> 0), 0x12c, 32)) | 0; // 6d1198: sub ebx, 0x12c
        pc = 0x6d11c2; continue; // 6d119e: jmp 0x6d11c2
      case 0x6d11a0:
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d11a0: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6d11a5: test al, 0x10
        if (R.zf) { pc = 0x6d11b1; continue; } // 6d11a7: je 0x6d11b1
        pc = 0x6d11a9; continue;
      case 0x6d11a9:
        R.ebx = (R.add((R.ebx >>> 0), 0x3e8, 32)) | 0; // 6d11a9: add ebx, 0x3e8
        pc = 0x6d11c2; continue; // 6d11af: jmp 0x6d11c2
      case 0x6d11b1:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d11b1: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d11b3: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6d11b8: test al, 0x20
        if (R.zf) { pc = 0x6d11c2; continue; } // 6d11ba: je 0x6d11c2
        pc = 0x6d11bc; continue;
      case 0x6d11bc:
        R.ebx = (R.add((R.ebx >>> 0), 0x7d0, 32)) | 0; // 6d11bc: add ebx, 0x7d0
        pc = 0x6d11c2; continue;
      case 0x6d11c2:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2134, 16); // 6d11c2: cmp bx, 0x2134
        if (R.cLE) { pc = 0x6d11f1; continue; } // 6d11c7: jle 0x6d11f1
        pc = 0x6d11c9; continue;
      case 0x6d11c9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d11c9: mov cl, byte ptr [esi + 0x19]
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 6d11cc: lea edx, [edi + edi*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6d11cf: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6d11d2: sub edx, edi
        R.push(0x0); // 6d11d4: push 0
        R.push(0x800000); // 6d11d6: push 0x800000
        R.push((R.ecx >>> 0)); // 6d11db: push ecx
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 6d11dc: lea eax, [edi + edx*4]
        R.ecx = (((R.edi + R.ebp) | 0)) | 0; // 6d11df: lea ecx, [edi + ebp]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d11e2: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2 + 0x91e2) | 0)) | 0; // 6d11e5: lea ecx, [ecx + eax*2 + 0x91e2]
        R.call(0x5b5290, { n: 3, thisEcx: true, calleeClean: true }); // 6d11ec: call 0x5b5290
        pc = 0x6d11f1; continue;
      case 0x6d11f1:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d11f1: mov eax, dword ptr [esp + 0x18]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6d11f5: add esi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d11fb: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d11fc: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x6d10cc; continue; } // 6d1200: jne 0x6d10cc
        pc = 0x6d1206; continue;
      case 0x6d1206:
        R.edi = (R.pop()) | 0; // 6d1206: pop edi
        R.esi = (R.pop()) | 0; // 6d1207: pop esi
        R.ebp = (R.pop()) | 0; // 6d1208: pop ebp
        R.ebx = (R.pop()) | 0; // 6d1209: pop ebx
        R.ecx = (R.pop()) | 0; // 6d120a: pop ecx
        return R.ret(1); // 6d120b: ret 4
      default: throw new Error(`f_6d10a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
