// 0x7a7150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a7150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a7150;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a7150:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7a7150: sub esp, 8
        R.push((R.esi >>> 0)); // 7a7153: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a7154: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a7158: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a715b: test eax, eax
        if (R.zf) { pc = 0x7a716b; continue; } // 7a715d: je 0x7a716b
        pc = 0x7a715f; continue;
      case 0x7a715f:
        R.eax = (0xffffd8f0) | 0; // 7a715f: mov eax, 0xffffd8f0
        R.esi = (R.pop()) | 0; // 7a7164: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a7165: add esp, 8
        return R.ret(1); // 7a7168: ret 4
      case 0x7a716b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a716b: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7a716d: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7a7173: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a7176: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a7179: sub ecx, eax
        R.logic(R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0) & 0x30, 8); // 7a717b: test byte ptr [ecx + edx + 0xb], 0x30
        if (R.zf) { pc = 0x7a718e; continue; } // 7a7180: je 0x7a718e
        pc = 0x7a7182; continue;
      case 0x7a7182:
        R.eax = (0xffffd8f0) | 0; // 7a7182: mov eax, 0xffffd8f0
        R.esi = (R.pop()) | 0; // 7a7187: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a7188: add esp, 8
        return R.ret(1); // 7a718b: ret 4
      case 0x7a718e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a718e: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x1f, 8); // 7a7191: cmp al, 0x1f
        if (!R.cL) { pc = 0x7a71a1; continue; } // 7a7193: jge 0x7a71a1
        pc = 0x7a7195; continue;
      case 0x7a7195:
        R.eax = (0xffffd8f0) | 0; // 7a7195: mov eax, 0xffffd8f0
        R.esi = (R.pop()) | 0; // 7a719a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a719b: add esp, 8
        return R.ret(1); // 7a719e: ret 4
      case 0x7a71a1:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7a71a1: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x1f, 32)) | 0; // 7a71a4: sub eax, 0x1f
        R.push((R.edi >>> 0)); // 7a71a7: push edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7a71a8: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7a71ab: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7a71ae: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7a71b1: shl eax, 1
        R.push((R.eax >>> 0)); // 7a71b3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a71b4: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 7a71b9: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a71bb: mov eax, dword ptr [esi + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a71be: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a71c1: test eax, eax
        if (R.zf) { pc = 0x7a71ef; continue; } // 7a71c3: je 0x7a71ef
        pc = 0x7a71c5; continue;
      case 0x7a71c5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a71c5: mov cx, word ptr [eax + 0x80]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 7a71cc: test cx, cx
        if (R.zf) { pc = 0x7a71ef; continue; } // 7a71cf: je 0x7a71ef
        pc = 0x7a71d1; continue;
      case 0x7a71d1:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a71d1: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a71d4: test eax, eax
        if (R.zf) { pc = 0x7a71ef; continue; } // 7a71d6: je 0x7a71ef
        pc = 0x7a71d8; continue;
      case 0x7a71d8:
        R.eax = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a71d8: movsx eax, word ptr [eax + 0xb]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a71dc: movsx ecx, cx
        R.edx = R.eax < 0 ? -1 : 0; // 7a71df: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 7a71e0: idiv ecx
        R.edx = ((R.eax >>> 0)) | 0; // 7a71e2: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7a71e4: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a71e7: sub edx, eax
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 7a71e9: lea eax, [eax + edx*4]
        R.edi = (((R.edi + R.eax * 2) | 0)) | 0; // 7a71ec: lea edi, [edi + eax*2]
        pc = 0x7a71ef; continue;
      case 0x7a71ef:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a71ef: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a71f2: test eax, eax
        if (R.zf) { pc = 0x7a7240; continue; } // 7a71f4: je 0x7a7240
        pc = 0x7a71f6; continue;
      case 0x7a71f6:
        R.eax = (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a71f6: movsx eax, byte ptr [eax + 0x2f]
        R.edx = R.eax < 0 ? -1 : 0; // 7a71fa: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7a71fb: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7a71fd: sar eax, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7a71ff: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7a7203: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x8) | 0) >>> 0, R.st[0]); // 7a7207: fst qword ptr [esp + 8]
        R.fpush(3.0); // 7a720b: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a7211: call 0x945ff0
        R.ftol(); // 7a7216: call 0x945640
        R.push((R.eax >>> 0)); // 7a721b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a721c: call 0x90cfc0
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7a7221: add edi, eax
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a7223: mov eax, dword ptr [esi + 0x61]
        R.ecx = (0x1d4c) | 0; // 7a7226: mov ecx, 0x1d4c
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a722b: add esp, 4
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 7a722e: cmp word ptr [eax + 0xd], cx
        if (R.cLE) { pc = 0x7a7237; continue; } // 7a7232: jle 0x7a7237
        pc = 0x7a7234; continue;
      case 0x7a7234:
        R.edi = (R.add((R.edi >>> 0), 0x64, 32)) | 0; // 7a7234: add edi, 0x64
        pc = 0x7a7237; continue;
      case 0x7a7237:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 7a7237: cmp word ptr [eax + 0xb], cx
        if (R.cLE) { pc = 0x7a7240; continue; } // 7a723b: jle 0x7a7240
        pc = 0x7a723d; continue;
      case 0x7a723d:
        R.edi = (R.add((R.edi >>> 0), 0x32, 32)) | 0; // 7a723d: add edi, 0x32
        pc = 0x7a7240; continue;
      case 0x7a7240:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a7240: movsx ecx, byte ptr [esi + 0x5b]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7a7244: mov dword ptr [esp + 0x14], ecx
        R.push((R.ebx >>> 0)); // 7a7248: push ebx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7a7249: fild dword ptr [esp + 0x18]
        R.fpush(2.0); // 7a724d: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a7253: call 0x945ff0
        R.ftol(); // 7a7258: call 0x945640
        R.edx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a725d: movsx edx, byte ptr [esi + 0x57]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7a7261: mov dword ptr [esp + 0x18], edx
        R.ebx = ((R.eax >>> 0)) | 0; // 7a7265: mov ebx, eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7a7267: fild dword ptr [esp + 0x18]
        R.fpush(2.0); // 7a726b: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a7271: call 0x945ff0
        R.ftol(); // 7a7276: call 0x945640
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a727b: movsx ecx, byte ptr [esi + 0x5a]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a727f: add ebx, eax
        R.eax = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a7281: movsx eax, byte ptr [esi + 0x5d]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7a7285: add eax, ecx
        R.ecx = (((R.m.u8(((R.esi + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a7287: movsx ecx, byte ptr [esi + 0x58]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a728b: lea edx, [eax + eax*2]
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a728e: movsx eax, byte ptr [esi + 0x59]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7a7292: add eax, ecx
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 7a7294: lea eax, [edx + eax*2]
        R.edx = (((R.m.u8(((R.esi + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a7297: movsx edx, byte ptr [esi + 0x56]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7a729b: add eax, edx
        R.ecx = (((R.edi + R.eax * 4) | 0)) | 0; // 7a729d: lea ecx, [edi + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7a72a0: add eax, ecx
        R.edi = (((R.eax + R.ebx) | 0)) | 0; // 7a72a2: lea edi, [eax + ebx]
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a72a5: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a72a8: test eax, eax
        R.ebx = (R.pop()) | 0; // 7a72aa: pop ebx
        if (R.zf) { pc = 0x7a72cb; continue; } // 7a72ab: je 0x7a72cb
        pc = 0x7a72ad; continue;
      case 0x7a72ad:
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 7a72ad: mov ecx, dword ptr [eax + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a72b3: test ecx, ecx
        if (!R.zf) { pc = 0x7a72f1; continue; } // 7a72b5: jne 0x7a72f1
        pc = 0x7a72b7; continue;
      case 0x7a72b7:
        R.edi = (R.add((R.edi >>> 0), 0x4b, 32)) | 0; // 7a72b7: add edi, 0x4b
        R.push((R.edi >>> 0)); // 7a72ba: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a72bb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a72c0: add esp, 4
        R.edi = (R.pop()) | 0; // 7a72c3: pop edi
        R.esi = (R.pop()) | 0; // 7a72c4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a72c5: add esp, 8
        return R.ret(1); // 7a72c8: ret 4
      case 0x7a72cb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a72cb: xor eax, eax
        R.push(0x2710); // 7a72cd: push 0x2710
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a72d2: mov al, byte ptr [esi + 0x22]
        R.edx = ((R.eax >>> 0)) | 0; // 7a72d5: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 7a72d7: imul edx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7a72da: add edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a72dc: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a72e1: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a72e4: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a72e7: movsx edx, word ptr [ecx + 0xd]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7a72eb: cmp edx, eax
        if (R.cLE) { pc = 0x7a72f1; continue; } // 7a72ed: jle 0x7a72f1
        pc = 0x7a72ef; continue;
      case 0x7a72ef:
        R.edi = (R.add((R.edi >>> 0), (R.edi >>> 0), 32)) | 0; // 7a72ef: add edi, edi
        pc = 0x7a72f1; continue;
      case 0x7a72f1:
        R.push((R.edi >>> 0)); // 7a72f1: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a72f2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a72f7: add esp, 4
        R.edi = (R.pop()) | 0; // 7a72fa: pop edi
        R.esi = (R.pop()) | 0; // 7a72fb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a72fc: add esp, 8
        return R.ret(1); // 7a72ff: ret 4
      default: throw new Error(`f_7a7150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
