// 0x5b50d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_5b5260_1u = [0x0, 0x0, 0x2, 0x0, 0x2, 0x2, 0x2, 0x0, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x1, 0xf, 0xbe, 0x54, 0x24, 0x4, 0x8b, 0x84, 0xd1, 0x8b, 0x18, 0x0, 0x0, 0x8b, 0x94, 0xd1, 0x8f, 0x18, 0x0, 0x0, 0xc2, 0x4, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0x0, 0x2, 0x0, 0x0, 0x53, 0x56, 0x8b, 0xf1, 0x33, 0xdb, 0x8a, 0x8c, 0x24, 0xc, 0x2, 0x0, 0x0, 0x57, 0x3a, 0xcb, 0xf, 0x8c, 0xa7, 0x4, 0x0, 0x0, 0x80, 0xf9, 0xa, 0xf, 0x8f, 0x9e, 0x4, 0x0, 0x0, 0x8b, 0x84, 0x24, 0x18, 0x2, 0x0, 0x0, 0x8b, 0x94, 0x24, 0x14, 0x2, 0x0, 0x0, 0x3b, 0xc3, 0xf, 0x8f, 0x19, 0x2, 0x0, 0x0, 0x7c, 0xc, 0x81, 0xfa, 0x0, 0x0, 0x4, 0x0, 0xf, 0x87, 0xb, 0x2, 0x0, 0x0, 0x81, 0xfa, 0x0, 0x0, 0x4, 0x0, 0x75, 0x8, 0x3b, 0xc3, 0xf, 0x84, 0xc8, 0x3, 0x0, 0x0, 0x3b, 0xc3, 0xf, 0x8f, 0xa2, 0x1, 0x0, 0x0, 0x7c, 0xc, 0x81, 0xfa, 0x0, 0x2, 0x0, 0x0, 0xf, 0x87, 0x7, 0x1, 0x0, 0x0, 0x81, 0xfa, 0x0, 0x2, 0x0, 0x0, 0x75, 0x8, 0x3b, 0xc3, 0xf, 0x84, 0x53, 0x1, 0x0, 0x0, 0x3b, 0xc3, 0xf, 0x8f, 0xad, 0x0, 0x0, 0x0, 0x7c, 0x9, 0x83, 0xfa, 0x20, 0xf, 0x87, 0xa2, 0x0, 0x0, 0x0, 0x83, 0xfa, 0x20, 0x75, 0x8, 0x3b, 0xc3, 0xf, 0x84, 0xbe, 0x0, 0x0, 0x0, 0x3b, 0xc3, 0x7f, 0x3f, 0x7c, 0x5, 0x83, 0xfa, 0x8, 0x77, 0x38, 0x83, 0xfa, 0x8, 0x75, 0x4, 0x3b, 0xc3, 0x74, 0x40, 0x3b, 0xc3, 0xf, 0x8c, 0x9d, 0x3, 0x0, 0x0, 0x7f, 0x8, 0x3b, 0xd3, 0xf, 0x86, 0x93, 0x3, 0x0, 0x0, 0x3b, 0xc3, 0x7c, 0x2a, 0x7f, 0x5, 0x83, 0xfa, 0x2, 0x76, 0x23];

export function f_5b50d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b50d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b50d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5b50d0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5b50d4: sub esp, 0x200
        R.sub((R.eax >>> 0), 0x200, 32); // 5b50da: cmp eax, 0x200
        R.push((R.esi >>> 0)); // 5b50df: push esi
        if (!R.cLE) { pc = 0x5b514f; continue; } // 5b50e0: jg 0x5b514f
        pc = 0x5b50e2; continue;
      case 0x5b50e2:
        if (R.zf) { pc = 0x5b5171; continue; } // 5b50e2: je 0x5b5171
        pc = 0x5b50e8; continue;
      case 0x5b50e8:
        R.sub((R.eax >>> 0), 0x20, 32); // 5b50e8: cmp eax, 0x20
        if (!R.cLE) { pc = 0x5b5118; continue; } // 5b50eb: jg 0x5b5118
        pc = 0x5b50ed; continue;
      case 0x5b50ed:
        if (R.zf) { pc = 0x5b5141; continue; } // 5b50ed: je 0x5b5141
        pc = 0x5b50ef; continue;
      case 0x5b50ef:
        R.esi = (((R.eax + -0x1) | 0)) | 0; // 5b50ef: lea esi, [eax - 1]
        R.sub((R.esi >>> 0), 0xf, 32); // 5b50f2: cmp esi, 0xf
        if (!R.cBE) { pc = 0x5b51b7; continue; } // 5b50f5: ja 0x5b51b7
        pc = 0x5b50fb; continue;
      case 0x5b50fb:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5b50fb: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_5b5260_1u, 0x5b5260, 1, ((R.esi + 0x5b5260) | 0))) & 0xff) << 0)) | 0; // 5b50fd: mov dl, byte ptr [esi + 0x5b5260]
        pc = [0x5b510a, 0x5b5141, 0x5b51b7][R.edx >>> 0]; continue; // 5b5103: jmp dword ptr [edx*4 + 0x5b5254]
      case 0x5b510a:
        R.edx = (R.m.u32(((R.ecx + 0x584) | 0) >>> 0)) | 0; // 5b510a: mov edx, dword ptr [ecx + 0x584]
        R.edx = (R.logic((R.edx >>> 0) & 0xfffffff0, 32)) | 0; // 5b5110: and edx, 0xfffffff0
        pc = 0x5b5232; continue; // 5b5113: jmp 0x5b5232
      case 0x5b5118:
        R.edx = ((R.eax >>> 0)) | 0; // 5b5118: mov edx, eax
        R.edx = (R.sub((R.edx >>> 0), 0x40, 32)) | 0; // 5b511a: sub edx, 0x40
        if (R.zf) { pc = 0x5b5141; continue; } // 5b511d: je 0x5b5141
        pc = 0x5b511f; continue;
      case 0x5b511f:
        R.edx = (R.sub((R.edx >>> 0), 0x40, 32)) | 0; // 5b511f: sub edx, 0x40
        if (R.zf) { pc = 0x5b5130; continue; } // 5b5122: je 0x5b5130
        pc = 0x5b5124; continue;
      case 0x5b5124:
        R.edx = (R.sub((R.edx >>> 0), 0x80, 32)) | 0; // 5b5124: sub edx, 0x80
        if (!R.zf) { pc = 0x5b51b7; continue; } // 5b512a: jne 0x5b51b7
        pc = 0x5b5130; continue;
      case 0x5b5130:
        R.edx = (R.m.u32(((R.ecx + 0x584) | 0) >>> 0)) | 0; // 5b5130: mov edx, dword ptr [ecx + 0x584]
        R.edx = (R.logic((R.edx >>> 0) & 0xfffffe7f, 32)) | 0; // 5b5136: and edx, 0xfffffe7f
        pc = 0x5b5232; continue; // 5b513c: jmp 0x5b5232
      case 0x5b5141:
        R.edx = (R.m.u32(((R.ecx + 0x584) | 0) >>> 0)) | 0; // 5b5141: mov edx, dword ptr [ecx + 0x584]
        R.edx = (R.logic((R.edx >>> 0) & 0xffffff8f, 32)) | 0; // 5b5147: and edx, 0xffffff8f
        pc = 0x5b5232; continue; // 5b514a: jmp 0x5b5232
      case 0x5b514f:
        R.sub((R.eax >>> 0), 0x4000, 32); // 5b514f: cmp eax, 0x4000
        if (!R.cLE) { pc = 0x5b51a2; continue; } // 5b5154: jg 0x5b51a2
        pc = 0x5b5156; continue;
      case 0x5b5156:
        if (R.zf) { pc = 0x5b5194; continue; } // 5b5156: je 0x5b5194
        pc = 0x5b5158; continue;
      case 0x5b5158:
        R.sub((R.eax >>> 0), 0x1000, 32); // 5b5158: cmp eax, 0x1000
        if (!R.cLE) { pc = 0x5b518d; continue; } // 5b515d: jg 0x5b518d
        pc = 0x5b515f; continue;
      case 0x5b515f:
        if (R.zf) { pc = 0x5b517f; continue; } // 5b515f: je 0x5b517f
        pc = 0x5b5161; continue;
      case 0x5b5161:
        R.sub((R.eax >>> 0), 0x400, 32); // 5b5161: cmp eax, 0x400
        if (R.zf) { pc = 0x5b5171; continue; } // 5b5166: je 0x5b5171
        pc = 0x5b5168; continue;
      case 0x5b5168:
        R.sub((R.eax >>> 0), 0x800, 32); // 5b5168: cmp eax, 0x800
        if (R.zf) { pc = 0x5b517f; continue; } // 5b516d: je 0x5b517f
        pc = 0x5b516f; continue;
      case 0x5b516f:
        pc = 0x5b51b7; continue; // 5b516f: jmp 0x5b51b7
      case 0x5b5171:
        R.edx = (R.m.u32(((R.ecx + 0x584) | 0) >>> 0)) | 0; // 5b5171: mov edx, dword ptr [ecx + 0x584]
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) & 0xf9, 8)) & 0xff) << 8)) | 0; // 5b5177: and dh, 0xf9
        pc = 0x5b5232; continue; // 5b517a: jmp 0x5b5232
      case 0x5b517f:
        R.edx = (R.m.u32(((R.ecx + 0x584) | 0) >>> 0)) | 0; // 5b517f: mov edx, dword ptr [ecx + 0x584]
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) & 0xe7, 8)) & 0xff) << 8)) | 0; // 5b5185: and dh, 0xe7
        pc = 0x5b5232; continue; // 5b5188: jmp 0x5b5232
      case 0x5b518d:
        R.sub((R.eax >>> 0), 0x2000, 32); // 5b518d: cmp eax, 0x2000
        if (!R.zf) { pc = 0x5b51b7; continue; } // 5b5192: jne 0x5b51b7
        pc = 0x5b5194; continue;
      case 0x5b5194:
        R.edx = (R.m.u32(((R.ecx + 0x584) | 0) >>> 0)) | 0; // 5b5194: mov edx, dword ptr [ecx + 0x584]
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) & 0x9f, 8)) & 0xff) << 8)) | 0; // 5b519a: and dh, 0x9f
        pc = 0x5b5232; continue; // 5b519d: jmp 0x5b5232
      case 0x5b51a2:
        R.sub((R.eax >>> 0), 0x8000, 32); // 5b51a2: cmp eax, 0x8000
        if (R.zf) { pc = 0x5b5226; continue; } // 5b51a7: je 0x5b5226
        pc = 0x5b51a9; continue;
      case 0x5b51a9:
        R.sub((R.eax >>> 0), 0x10000, 32); // 5b51a9: cmp eax, 0x10000
        if (R.zf) { pc = 0x5b5226; continue; } // 5b51ae: je 0x5b5226
        pc = 0x5b51b0; continue;
      case 0x5b51b0:
        R.sub((R.eax >>> 0), 0x20000, 32); // 5b51b0: cmp eax, 0x20000
        if (R.zf) { pc = 0x5b5226; continue; } // 5b51b5: je 0x5b5226
        pc = 0x5b51b7; continue;
      case 0x5b51b7:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5b51b7: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 5b51bb: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 5b51c2: push eax
        R.push((R.ecx >>> 0)); // 5b51c3: push ecx
        R.push(0x0); // 5b51c4: push 0
        R.push(0x0); // 5b51c6: push 0
        R.push(0x9cc3dc); // 5b51c8: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b51cd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b51d2: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5b51d5: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5b51d9: lea eax, [esp + 0x104]
        R.push(0x67d); // 5b51e0: push 0x67d
        R.push((R.edx >>> 0)); // 5b51e5: push edx
        R.push((R.eax >>> 0)); // 5b51e6: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b51e7: call 0x90d130
        R.push((R.eax >>> 0)); // 5b51ec: push eax
        R.push(0x9870e8); // 5b51ed: push 0x9870e8
        R.push(0xae24d0); // 5b51f2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b51f7: call 0x944c9f
        R.push(0x0); // 5b51fc: push 0
        R.push(0xae24d0); // 5b51fe: push 0xae24d0
        R.push(0x9870e0); // 5b5203: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b5208: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b520d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b5210: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b521a: xor eax, eax
        R.esi = (R.pop()) | 0; // 5b521c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b521d: add esp, 0x200
        return R.ret(1); // 5b5223: ret 4
      case 0x5b5226:
        R.edx = (R.m.u32(((R.ecx + 0x584) | 0) >>> 0)) | 0; // 5b5226: mov edx, dword ptr [ecx + 0x584]
        R.edx = (R.logic((R.edx >>> 0) & 0xfffc7fff, 32)) | 0; // 5b522c: and edx, 0xfffc7fff
        pc = 0x5b5232; continue;
      case 0x5b5232:
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b5232: or edx, eax
        R.m.w32(((R.ecx + 0x187f) | 0) >>> 0, 0x0); // 5b5234: mov dword ptr [ecx + 0x187f], 0
        R.m.w32(((R.ecx + 0x584) | 0) >>> 0, (R.edx >>> 0)); // 5b523e: mov dword ptr [ecx + 0x584], edx
        R.eax = (0x1) | 0; // 5b5244: mov eax, 1
        R.esi = (R.pop()) | 0; // 5b5249: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b524a: add esp, 0x200
        return R.ret(1); // 5b5250: ret 4
      default: throw new Error(`f_5b50d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
