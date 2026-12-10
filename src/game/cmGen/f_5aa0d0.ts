// 0x5aa0d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5aa0d0=0t, 5ac060=1tc, 5e8290=9, 68d040=0t, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5aa0d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5aa0d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5aa0d0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 5aa0d0: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 5aa0d6: push ebx
        R.push((R.ebp >>> 0)); // 5aa0d7: push ebp
        R.push((R.esi >>> 0)); // 5aa0d8: push esi
        R.push((R.edi >>> 0)); // 5aa0d9: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5aa0da: mov edi, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 5aa0dc: mov dword ptr [esp + 0x1c], edi
        R.esi = (R.m.u32(((R.edi + 0x1128) | 0) >>> 0)) | 0; // 5aa0e0: mov esi, dword ptr [edi + 0x1128]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa0e6: test esi, esi
        if (R.zf) { pc = 0x5aa0fa; continue; } // 5aa0e8: je 0x5aa0fa
        pc = 0x5aa0ea; continue;
      case 0x5aa0ea:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aa0ea: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa0ec: call 0x68d040
        R.push((R.esi >>> 0)); // 5aa0f1: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa0f2: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa0f7: add esp, 4
        pc = 0x5aa0fa; continue;
      case 0x5aa0fa:
        R.push(0x0); // 5aa0fa: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa0fc: mov ecx, edi
        R.call(0x5ac060, { n: 1, thisEcx: true, calleeClean: true }); // 5aa0fe: call 0x5ac060
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa103: test eax, eax
        if (!R.zf) { pc = 0x5aa16a; continue; } // 5aa105: jne 0x5aa16a
        pc = 0x5aa107; continue;
      case 0x5aa107:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5aa107: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 5aa10b: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 5aa112: push eax
        R.push((R.ecx >>> 0)); // 5aa113: push ecx
        R.push(0x0); // 5aa114: push 0
        R.push(0x0); // 5aa116: push 0
        R.push(0x9cc208); // 5aa118: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5aa11d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5aa122: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5aa125: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 5aa129: lea eax, [esp + 0x120]
        R.push(0xe3); // 5aa130: push 0xe3
        R.push((R.edx >>> 0)); // 5aa135: push edx
        R.push((R.eax >>> 0)); // 5aa136: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5aa137: call 0x90d130
        R.push((R.eax >>> 0)); // 5aa13c: push eax
        R.push(0x9870e8); // 5aa13d: push 0x9870e8
        R.push(0xae24d0); // 5aa142: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5aa147: call 0x944c9f
        R.push(0x0); // 5aa14c: push 0
        R.push(0xae24d0); // 5aa14e: push 0xae24d0
        R.push(0x9870e0); // 5aa153: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5aa158: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5aa15d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5aa160: mov dword ptr [0xb67a34], 0
        pc = 0x5aa16a; continue;
      case 0x5aa16a:
        R.ebp = (((R.edi + 0x8) | 0)) | 0; // 5aa16a: lea ebp, [edi + 8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x16e); // 5aa16d: mov dword ptr [esp + 0x14], 0x16e
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5aa175: mov dword ptr [esp + 0x10], ebp
        pc = 0x5aa179; continue;
      case 0x5aa179:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aa179: mov al, byte ptr [0xb64738]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5aa17e: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5aa180: test al, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5aa182: mov dword ptr [esp + 0x18], ecx
        if (R.cLE) { pc = 0x5aa24e; continue; } // 5aa186: jle 0x5aa24e
        pc = 0x5aa18c; continue;
      case 0x5aa18c:
        R.edi = (((R.ebp + -0x8) | 0)) | 0; // 5aa18c: lea edi, [ebp - 8]
        R.ebx = (((R.ebp + -0x4) | 0)) | 0; // 5aa18f: lea ebx, [ebp - 4]
        R.eax = ((R.edi >>> 0)) | 0; // 5aa192: mov eax, edi
        pc = 0x5aa194; continue;
      case 0x5aa194:
        R.esi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5aa194: movsx esi, cx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5aa197: mov ecx, dword ptr [eax]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 5aa199: shl esi, 2
        R.sub(R.m.u32(((R.ecx + R.esi) | 0) >>> 0), 0x0, 32); // 5aa19c: cmp dword ptr [ecx + esi], 0
        if (R.zf) { pc = 0x5aa1ca; continue; } // 5aa1a0: je 0x5aa1ca
        pc = 0x5aa1a2; continue;
      case 0x5aa1a2:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5aa1a2: mov edx, dword ptr [edi]
        R.ebp = (R.m.u32(((R.edx + R.esi) | 0) >>> 0)) | 0; // 5aa1a4: mov ebp, dword ptr [edx + esi]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5aa1a7: test ebp, ebp
        if (R.zf) { pc = 0x5aa1bb; continue; } // 5aa1a9: je 0x5aa1bb
        pc = 0x5aa1ab; continue;
      case 0x5aa1ab:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aa1ab: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa1ad: call 0x68d040
        R.push((R.ebp >>> 0)); // 5aa1b2: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa1b3: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa1b8: add esp, 4
        pc = 0x5aa1bb; continue;
      case 0x5aa1bb:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5aa1bb: mov ecx, dword ptr [edi]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5aa1bd: mov ebp, dword ptr [esp + 0x10]
        R.eax = ((R.edi >>> 0)) | 0; // 5aa1c1: mov eax, edi
        R.m.w32(((R.ecx + R.esi) | 0) >>> 0, 0x0); // 5aa1c3: mov dword ptr [ecx + esi], 0
        pc = 0x5aa1ca; continue;
      case 0x5aa1ca:
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aa1ca: mov ecx, ebx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5aa1cc: mov edx, dword ptr [ecx]
        R.sub(R.m.u32(((R.esi + R.edx) | 0) >>> 0), 0x0, 32); // 5aa1ce: cmp dword ptr [esi + edx], 0
        if (R.zf) { pc = 0x5aa1fc; continue; } // 5aa1d2: je 0x5aa1fc
        pc = 0x5aa1d4; continue;
      case 0x5aa1d4:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5aa1d4: mov eax, dword ptr [ebx]
        R.ebp = (R.m.u32(((R.eax + R.esi) | 0) >>> 0)) | 0; // 5aa1d6: mov ebp, dword ptr [eax + esi]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5aa1d9: test ebp, ebp
        if (R.zf) { pc = 0x5aa1ed; continue; } // 5aa1db: je 0x5aa1ed
        pc = 0x5aa1dd; continue;
      case 0x5aa1dd:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aa1dd: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa1df: call 0x68d040
        R.push((R.ebp >>> 0)); // 5aa1e4: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa1e5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa1ea: add esp, 4
        pc = 0x5aa1ed; continue;
      case 0x5aa1ed:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5aa1ed: mov ecx, dword ptr [ebx]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5aa1ef: mov ebp, dword ptr [esp + 0x10]
        R.eax = ((R.edi >>> 0)) | 0; // 5aa1f3: mov eax, edi
        R.m.w32(((R.ecx + R.esi) | 0) >>> 0, 0x0); // 5aa1f5: mov dword ptr [ecx + esi], 0
        pc = 0x5aa1fc; continue;
      case 0x5aa1fc:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5aa1fc: mov edx, dword ptr [ebp]
        R.ecx = (((R.esi + R.edx) | 0)) | 0; // 5aa1ff: lea ecx, [esi + edx]
        R.edx = (R.m.u32(((R.esi + R.edx) | 0) >>> 0)) | 0; // 5aa202: mov edx, dword ptr [esi + edx]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5aa205: test edx, edx
        if (R.zf) { pc = 0x5aa230; continue; } // 5aa207: je 0x5aa230
        pc = 0x5aa209; continue;
      case 0x5aa209:
        R.ebp = ((R.edx >>> 0)) | 0; // 5aa209: mov ebp, edx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5aa20b: test ebp, ebp
        if (R.zf) { pc = 0x5aa21f; continue; } // 5aa20d: je 0x5aa21f
        pc = 0x5aa20f; continue;
      case 0x5aa20f:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aa20f: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa211: call 0x68d040
        R.push((R.ebp >>> 0)); // 5aa216: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa217: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa21c: add esp, 4
        pc = 0x5aa21f; continue;
      case 0x5aa21f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5aa21f: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.edi >>> 0)) | 0; // 5aa223: mov eax, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 5aa225: mov ebp, ecx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5aa227: mov edx, dword ptr [ecx]
        R.m.w32(((R.esi + R.edx) | 0) >>> 0, 0x0); // 5aa229: mov dword ptr [esi + edx], 0
        pc = 0x5aa230; continue;
      case 0x5aa230:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5aa230: mov ecx, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((0xb64738) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5aa234: movsx dx, byte ptr [0xb64738]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5aa23c: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5aa23d: cmp cx, dx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5aa240: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x5aa194; continue; } // 5aa244: jl 0x5aa194
        pc = 0x5aa24a; continue;
      case 0x5aa24a:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5aa24a: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5aa24e; continue;
      case 0x5aa24e:
        R.eax = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 5aa24e: mov eax, dword ptr [ebp - 8]
        R.push((R.eax >>> 0)); // 5aa251: push eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 5aa252: call 0x9452ca
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 5aa257: mov ecx, dword ptr [ebp - 4]
        R.push((R.ecx >>> 0)); // 5aa25a: push ecx
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 5aa25b: call 0x9452ca
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5aa260: mov edx, dword ptr [ebp]
        R.push((R.edx >>> 0)); // 5aa263: push edx
        R.call(0x9452ca, { n: 3, thisEcx: true, calleeClean: false }); // 5aa264: call 0x9452ca
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5aa269: mov eax, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5aa26d: add esp, 0xc
        R.ebp = (R.add((R.ebp >>> 0), 0xc, 32)) | 0; // 5aa270: add ebp, 0xc
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5aa273: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5aa274: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5aa278: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x5aa179; continue; } // 5aa27c: jne 0x5aa179
        pc = 0x5aa282; continue;
      case 0x5aa282:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x1183) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aa282: mov al, byte ptr [edi + 0x1183]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5aa288: test al, al
        if (R.zf) { pc = 0x5aa2c2; continue; } // 5aa28a: je 0x5aa2c2
        pc = 0x5aa28c; continue;
      case 0x5aa28c:
        R.esi = (R.m.u32(((R.edi + 0x112c) | 0) >>> 0)) | 0; // 5aa28c: mov esi, dword ptr [edi + 0x112c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5aa292: xor ebx, ebx
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5aa294: cmp esi, ebx
        if (R.zf) { pc = 0x5aa2ae; continue; } // 5aa296: je 0x5aa2ae
        pc = 0x5aa298; continue;
      case 0x5aa298:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aa298: mov ecx, esi
        R.call(0x5aa0d0, { n: 0, thisEcx: true, calleeClean: false }); // 5aa29a: call 0x5aa0d0
        R.push((R.esi >>> 0)); // 5aa29f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa2a0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa2a5: add esp, 4
        R.m.w32(((R.edi + 0x112c) | 0) >>> 0, (R.ebx >>> 0)); // 5aa2a8: mov dword ptr [edi + 0x112c], ebx
        pc = 0x5aa2ae; continue;
      case 0x5aa2ae:
        R.eax = (R.m.u32(((0xae2a5c) | 0) >>> 0)) | 0; // 5aa2ae: mov eax, dword ptr [0xae2a5c]
        R.push((R.eax >>> 0)); // 5aa2b3: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5aa2b4: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa2b9: add esp, 4
        R.m.w32(((0xae2a5c) | 0) >>> 0, (R.ebx >>> 0)); // 5aa2bc: mov dword ptr [0xae2a5c], ebx
        pc = 0x5aa2c2; continue;
      case 0x5aa2c2:
        R.edi = (R.pop()) | 0; // 5aa2c2: pop edi
        R.esi = (R.pop()) | 0; // 5aa2c3: pop esi
        R.ebp = (R.pop()) | 0; // 5aa2c4: pop ebp
        R.ebx = (R.pop()) | 0; // 5aa2c5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5aa2c6: add esp, 0x210
        return R.ret(0); // 5aa2cc: ret 
      default: throw new Error(`f_5aa0d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
