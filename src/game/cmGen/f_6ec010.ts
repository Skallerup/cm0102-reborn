// 0x6ec010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 53ce90=2, 544410=2, 547810=2, 547840=2, 547d30=2, 547d60=2, 54cdb0=2tc, 600a50=5, 6c38c0=1tc, 6c38f0=1tc, 6d5af0=1tc, 6d5b20=1tc, 6ebd70=0t, 897590=3tc, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ec010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ec010;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ec010:
        R.esp = (R.sub((R.esp >>> 0), 0x54, 32)) | 0; // 6ec010: sub esp, 0x54
        R.push((R.ebx >>> 0)); // 6ec013: push ebx
        R.push((R.ebp >>> 0)); // 6ec014: push ebp
        R.push((R.esi >>> 0)); // 6ec015: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6ec016: mov esi, ecx
        R.push((R.edi >>> 0)); // 6ec018: push edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 6ec019: mov dword ptr [esp + 0x28], 0
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec021: mov eax, dword ptr [esi + 0x69]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec024: mov bl, byte ptr [esi + 0x27]
        R.edi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec027: mov edi, dword ptr [esi + 0x19e]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6ec02d: mov dword ptr [esp + 0x18], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec035: mov cl, byte ptr [eax + 0x18]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 6ec038: mov dword ptr [esp + 0x24], 0
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ec040: mov byte ptr [esp + 0x12], cl
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6ec044: mov ecx, dword ptr [edi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ec04a: test bl, bl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 6ec04c: mov dword ptr [esp + 0x1c], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6ec054: mov dword ptr [esp + 0x14], 0
        if (R.zf) { pc = 0x6ec06d; continue; } // 6ec05c: je 0x6ec06d
        pc = 0x6ec05e; continue;
      case 0x6ec05e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec05e: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6ec061: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ec064: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ec066: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ec068: sete al
        pc = 0x6ec07a; continue; // 6ec06b: jmp 0x6ec07a
      case 0x6ec06d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec06d: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ec070: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ec073: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ec075: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ec077: sete al
        pc = 0x6ec07a; continue;
      case 0x6ec07a:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec07a: movsx edx, al
        R.push(0x0); // 6ec07d: push 0
        R.push((R.edx >>> 0)); // 6ec07f: push edx
        R.push((R.ecx >>> 0)); // 6ec080: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6ec081: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6ec087: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec08c: movsx ecx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec08f: movsx eax, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ec092: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6ec095: lea eax, [ecx + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6ec098: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ec09f: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6ec0a1: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ec0a4: sub ecx, eax
        R.edi = (((R.edi + R.ecx * 2 + 0x4796) | 0)) | 0; // 6ec0a6: lea edi, [edi + ecx*2 + 0x4796]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6ec0ad: test edi, edi
        if (R.zf) { pc = 0x6ec34a; continue; } // 6ec0af: je 0x6ec34a
        pc = 0x6ec0b5; continue;
      case 0x6ec0b5:
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6ec0b5: mov eax, dword ptr [edi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ec0b8: test eax, eax
        if (R.zf) { pc = 0x6ec34a; continue; } // 6ec0ba: je 0x6ec34a
        pc = 0x6ec0c0; continue;
      case 0x6ec0c0:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ec0c0: mov ecx, edi
        R.call(0x6ebd70, { n: 0, thisEcx: true, calleeClean: false }); // 6ec0c2: call 0x6ebd70
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec0c7: movsx edx, al
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6ec0ca: mov dword ptr [esp + 0x30], edx
        R.ebx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec0ce: mov ebx, dword ptr [esi + 0x19e]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec0d4: fild dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec0d8: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6ec0db: mov ecx, dword ptr [ebx + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ec0e1: test al, al
        R.st[0] = R.st[0] - 15.0; // 6ec0e3: fsub qword ptr [0x968e08]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ec0e9: mov byte ptr [esp + 0x13], al
        R.st[0] = R.st[0] * 0.6060606060606061; // 6ec0ed: fmul qword ptr [0x96d6f8]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec0f3: fstp dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x6ec108; continue; } // 6ec0f7: je 0x6ec108
        pc = 0x6ec0f9; continue;
      case 0x6ec0f9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec0f9: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6ec0fc: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ec0ff: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ec101: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ec103: sete al
        pc = 0x6ec115; continue; // 6ec106: jmp 0x6ec115
      case 0x6ec108:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec108: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ec10b: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ec10e: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ec110: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ec112: sete al
        pc = 0x6ec115; continue;
      case 0x6ec115:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec115: movsx eax, al
        R.push(0x0); // 6ec118: push 0
        R.push((R.eax >>> 0)); // 6ec11a: push eax
        R.push((R.ecx >>> 0)); // 6ec11b: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6ec11c: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6ec122: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec127: movsx ecx, al
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec12a: movsx eax, byte ptr [esp + 0x13]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ec12f: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6ec132: lea eax, [ecx + edx*4]
        R.edx = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6ec135: mov edx, dword ptr [edi + 0x6d]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6ec138: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ec13f: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6ec141: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ec144: sub ecx, eax
        R.eax = (((R.ebx + R.ecx * 2 + 0x4796) | 0)) | 0; // 6ec146: lea eax, [ebx + ecx*2 + 0x4796]
        R.ecx = (((R.m.u8(((R.edx + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec14d: movsx ecx, byte ptr [edx + 0x39]
        R.edx = (R.m.u32(((R.eax + 0x6d) | 0) >>> 0)) | 0; // 6ec151: mov edx, dword ptr [eax + 0x6d]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6ec154: mov dword ptr [esp + 0x30], ecx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec158: fild dword ptr [esp + 0x30]
        R.eax = (((R.m.u16(((R.edx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ec15c: movsx eax, word ptr [edx + 5]
        R.st[0] = R.st[0] + R.st[0]; // 6ec160: fadd st(0), st(0)
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6ec162: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec166: fild dword ptr [esp + 0x30]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ec16a: faddp st(1)
        R.st[0] = R.st[0] * 0.1; // 6ec16c: fmul qword ptr [0x967880]
        R.fpush(R.st[0]); // 6ec172: fld st(0)
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ec174: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ec17a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ec17c: test ah, 1
        if (R.zf) { pc = 0x6ec195; continue; } // 6ec17f: je 0x6ec195
        pc = 0x6ec181; continue;
      case 0x6ec181:
        R.fpop(); // 6ec181: fstp st(0)
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 6ec183: mov dword ptr [esp + 0x34], 0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 6ec18b: mov dword ptr [esp + 0x38], 0
        pc = 0x6ec1bc; continue; // 6ec193: jmp 0x6ec1bc
      case 0x6ec195:
        R.fpush(R.st[0]); // 6ec195: fld st(0)
        R.fcom(R.st[0], 20.0); R.fpop(); // 6ec197: fcomp qword ptr [0x968ea8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ec19d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ec19f: test ah, 0x41
        if (!R.zf) { pc = 0x6ec1b8; continue; } // 6ec1a2: jne 0x6ec1b8
        pc = 0x6ec1a4; continue;
      case 0x6ec1a4:
        R.fpop(); // 6ec1a4: fstp st(0)
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 6ec1a6: mov dword ptr [esp + 0x34], 0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x40340000); // 6ec1ae: mov dword ptr [esp + 0x38], 0x40340000
        pc = 0x6ec1bc; continue; // 6ec1b6: jmp 0x6ec1bc
      case 0x6ec1b8:
        R.m.wf64(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec1b8: fstp qword ptr [esp + 0x34]
        pc = 0x6ec1bc; continue;
      case 0x6ec1bc:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ec1bc: mov ecx, edi
        R.call(0x6ebd70, { n: 0, thisEcx: true, calleeClean: false }); // 6ec1be: call 0x6ebd70
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec1c3: movsx ecx, al
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6ec1c6: mov dword ptr [esp + 0x30], ecx
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6ec1ca: mov ecx, dword ptr [edi + 0x19e]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec1d0: fild dword ptr [esp + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ec1d4: test ecx, ecx
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x34) | 0)); // 6ec1d6: fmul qword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.005; // 6ec1da: fmul qword ptr [0x968ef0]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec1e0: fstp dword ptr [esp + 0x28]
        if (R.zf) { pc = 0x6ec20f; continue; } // 6ec1e4: je 0x6ec20f
        pc = 0x6ec1e6; continue;
      case 0x6ec1e6:
        R.push((R.edi >>> 0)); // 6ec1e6: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ec1e7: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ec1ec: cmp ax, 1
        if (!R.zf) { pc = 0x6ec20f; continue; } // 6ec1f0: jne 0x6ec20f
        pc = 0x6ec1f2; continue;
      case 0x6ec1f2:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ec1f2: mov ecx, edi
        R.call(0x6ebd70, { n: 0, thisEcx: true, calleeClean: false }); // 6ec1f4: call 0x6ebd70
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec1f9: movsx edx, al
        R.edx = (R.sub((R.edx >>> 0), 0x14, 32)) | 0; // 6ec1fc: sub edx, 0x14
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6ec1ff: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec203: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.5; // 6ec207: fmul qword ptr [0x968968]
        pc = 0x6ec23d; continue; // 6ec20d: jmp 0x6ec23d
      case 0x6ec20f:
        R.ecx = ((R.edi >>> 0)) | 0; // 6ec20f: mov ecx, edi
        R.call(0x6ebd70, { n: 0, thisEcx: true, calleeClean: false }); // 6ec211: call 0x6ebd70
        R.ecx = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6ec216: mov ecx, dword ptr [edi + 0x6d]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec219: movsx eax, al
        R.edx = (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec21c: movsx edx, byte ptr [ecx + 0x44]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6ec220: imul eax, edx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6ec223: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec227: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.05; // 6ec22b: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] - 15.0; // 6ec231: fsub qword ptr [0x968e08]
        R.st[0] = R.st[0] * 0.5; // 6ec237: fmul qword ptr [0x968968]
        pc = 0x6ec23d; continue;
      case 0x6ec23d:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6ec23d: mov eax, dword ptr [edi + 0x69]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec240: fstp dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec244: mov al, byte ptr [eax + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 6ec247: cmp al, 0x12
        if (!R.cL) { pc = 0x6ec277; continue; } // 6ec249: jge 0x6ec277
        pc = 0x6ec24b; continue;
      case 0x6ec24b:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ec24b: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 6ec24f: fmul dword ptr [0x968f18]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec255: fstp dword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6ec259: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.75; // 6ec25d: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec263: fstp dword ptr [esp + 0x24]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6ec267: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.75; // 6ec26b: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec271: fstp dword ptr [esp + 0x28]
        pc = 0x6ec2ed; continue; // 6ec275: jmp 0x6ec2ed
      case 0x6ec277:
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 6ec277: cmp al, 0x15
        if (!R.cL) { pc = 0x6ec2a7; continue; } // 6ec279: jge 0x6ec2a7
        pc = 0x6ec27b; continue;
      case 0x6ec27b:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ec27b: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.75; // 6ec27f: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec285: fstp dword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6ec289: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.8500000238418579; // 6ec28d: fmul dword ptr [0x96d364]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec293: fstp dword ptr [esp + 0x24]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6ec297: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.8500000238418579; // 6ec29b: fmul dword ptr [0x96d364]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec2a1: fstp dword ptr [esp + 0x28]
        pc = 0x6ec2ed; continue; // 6ec2a5: jmp 0x6ec2ed
      case 0x6ec2a7:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 6ec2a7: cmp al, 0x18
        if (!R.cL) { pc = 0x6ec2d7; continue; } // 6ec2a9: jge 0x6ec2d7
        pc = 0x6ec2ab; continue;
      case 0x6ec2ab:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ec2ab: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ec2af: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec2b5: fstp dword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6ec2b9: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ec2bd: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec2c3: fstp dword ptr [esp + 0x24]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6ec2c7: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ec2cb: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec2d1: fstp dword ptr [esp + 0x28]
        pc = 0x6ec2ed; continue; // 6ec2d5: jmp 0x6ec2ed
      case 0x6ec2d7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 6ec2d7: cmp al, 0x1e
        if (R.cLE) { pc = 0x6ec2ed; continue; } // 6ec2d9: jle 0x6ec2ed
        pc = 0x6ec2db; continue;
      case 0x6ec2db:
        R.sub(((R.eax >>> 0) & 0xff), 0x24, 8); // 6ec2db: cmp al, 0x24
        if (!R.cL) { pc = 0x6ec2ed; continue; } // 6ec2dd: jge 0x6ec2ed
        pc = 0x6ec2df; continue;
      case 0x6ec2df:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ec2df: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6ec2e3: fmul dword ptr [0x96d3b8]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec2e9: fstp dword ptr [esp + 0x18]
        pc = 0x6ec2ed; continue;
      case 0x6ec2ed:
        R.edi = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6ec2ed: mov edi, dword ptr [edi + 0x69]
        R.eax = (R.m.u32(((R.edi + 0x42) | 0) >>> 0)) | 0; // 6ec2f0: mov eax, dword ptr [edi + 0x42]
        R.ecx = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 6ec2f3: mov ecx, dword ptr [edi + 0x3e]
        R.push((R.eax >>> 0)); // 6ec2f6: push eax
        R.push((R.ecx >>> 0)); // 6ec2f7: push ecx
        R.ecx = (0xae2c90) | 0; // 6ec2f8: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6ec2fd: call 0x54cdb0
        R.edx = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec302: movsx edx, byte ptr [edi + 0x59]
        R.ecx = (0x32) | 0; // 6ec306: mov ecx, 0x32
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6ec30b: sub ecx, edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6ec30d: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6ec310: shl ecx, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6ec312: cmp eax, ecx
        if (!R.cL) { pc = 0x6ec324; continue; } // 6ec314: jge 0x6ec324
        pc = 0x6ec316; continue;
      case 0x6ec316:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ec316: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ec31a: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec320: fstp dword ptr [esp + 0x18]
        pc = 0x6ec324; continue;
      case 0x6ec324:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec324: mov al, byte ptr [edi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6ec327: cmp al, 0xa
        if (!R.cL) { pc = 0x6ec34a; continue; } // 6ec329: jge 0x6ec34a
        pc = 0x6ec32b; continue;
      case 0x6ec32b:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec32b: movsx edx, al
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6ec32e: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec332: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.009999999776482582; // 6ec336: fmul dword ptr [0x96bac8]
        R.st[0] = R.st[0] + 0.8999999761581421; // 6ec33c: fadd dword ptr [0x96a32c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6ec342: fmul dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec346: fstp dword ptr [esp + 0x18]
        pc = 0x6ec34a; continue;
      case 0x6ec34a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec34a: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec34d: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ec353: test cl, cl
        if (R.zf) { pc = 0x6ec362; continue; } // 6ec355: je 0x6ec362
        pc = 0x6ec357; continue;
      case 0x6ec357:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ec357: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ec35d: mov eax, dword ptr [eax + 0x20]
        pc = 0x6ec36b; continue; // 6ec360: jmp 0x6ec36b
      case 0x6ec362:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ec362: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ec368: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6ec36b; continue;
      case 0x6ec36b:
        R.push((R.eax >>> 0)); // 6ec36b: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6ec36c: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ec371: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ec374: test eax, eax
        if (!R.zf) { pc = 0x6ec3af; continue; } // 6ec376: jne 0x6ec3af
        pc = 0x6ec378; continue;
      case 0x6ec378:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec378: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec37b: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ec381: test cl, cl
        if (R.zf) { pc = 0x6ec390; continue; } // 6ec383: je 0x6ec390
        pc = 0x6ec385; continue;
      case 0x6ec385:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ec385: mov edx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6ec38b: mov eax, dword ptr [edx + 0x20]
        pc = 0x6ec399; continue; // 6ec38e: jmp 0x6ec399
      case 0x6ec390:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ec390: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6ec396: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6ec399; continue;
      case 0x6ec399:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec399: mov ecx, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6ec39c: push eax
        R.push((R.ecx >>> 0)); // 6ec39d: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6ec39e: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6ec3a4: call 0x4cf5f0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6ec3a9: mov dword ptr [esp + 0x2c], eax
        pc = 0x6ec3b7; continue; // 6ec3ad: jmp 0x6ec3b7
      case 0x6ec3af:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 6ec3af: mov dword ptr [esp + 0x2c], 0
        pc = 0x6ec3b7; continue;
      case 0x6ec3b7:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec3b7: movsx edx, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec3bb: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.m.u16(((R.ecx + R.edx * 2 + 0x1ce) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ec3c1: movsx eax, word ptr [ecx + edx*2 + 0x1ce]
        R.eax = (R.sub((R.eax >>> 0), 0x64, 32)) | 0; // 6ec3c9: sub eax, 0x64
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6ec3cc: mov dword ptr [esp + 0x30], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x33) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ec3d0: mov ax, word ptr [esi + 0x33]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec3d4: fild dword ptr [esp + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 6ec3d8: cmp ax, 0xa
        R.st[0] = R.st[0] * 0.008; // 6ec3dc: fmul qword ptr [0x96d260]
        R.st[0] = R.st[0] + 1.0; // 6ec3e2: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6ec3e8: fmul dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec3ec: fstp dword ptr [esp + 0x18]
        if (R.cLE) { pc = 0x6ec402; continue; } // 6ec3f0: jle 0x6ec402
        pc = 0x6ec3f2; continue;
      case 0x6ec3f2:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ec3f2: movsx eax, ax
        R.edx = R.eax < 0 ? -1 : 0; // 6ec3f5: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6ec3f6: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ec3f9: add eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 6ec3fb: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x2, 32)) | 0; // 6ec3fd: sar ebx, 2
        pc = 0x6ec437; continue; // 6ec400: jmp 0x6ec437
      case 0x6ec402:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec402: mov edx, dword ptr [esi + 0x69]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec405: mov bl, byte ptr [edx + 0x5a]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec408: mov dl, byte ptr [edx + 0x58]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6ec40b: cmp bl, dl
        if (!R.cLE) { pc = 0x6ec411; continue; } // 6ec40d: jg 0x6ec411
        pc = 0x6ec40f; continue;
      case 0x6ec40f:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6ec40f: mov bl, dl
        pc = 0x6ec411; continue;
      case 0x6ec411:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ec411: movsx eax, ax
        R.edx = (0xa) | 0; // 6ec414: mov edx, 0xa
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ec419: sub edx, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec41b: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6ec41e: sub eax, 0xa
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6ec421: imul edx, eax
        R.eax = (0x66666667) | 0; // 6ec424: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ec429: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6ec42b: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 6ec42e: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 6ec430: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ec432: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ec435: add ebx, eax
        pc = 0x6ec437; continue;
      case 0x6ec437:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x31) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ec437: mov di, word ptr [esi + 0x31]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 6ec43b: test di, di
        if (!R.cL) { pc = 0x6ec46e; continue; } // 6ec43e: jge 0x6ec46e
        pc = 0x6ec440; continue;
      case 0x6ec440:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec440: mov eax, dword ptr [esi + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec443: mov dl, byte ptr [eax + 0x5a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec446: mov al, byte ptr [eax + 0x58]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ec449: cmp dl, al
        if (R.cLE) { pc = 0x6ec44f; continue; } // 6ec44b: jle 0x6ec44f
        pc = 0x6ec44d; continue;
      case 0x6ec44d:
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6ec44d: mov al, dl
        pc = 0x6ec44f; continue;
      case 0x6ec44f:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec44f: movsx edx, al
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ec452: movsx eax, di
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6ec455: sub edx, 0xa
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6ec458: imul edx, eax
        R.eax = (0x99999999) | 0; // 6ec45b: mov eax, 0x99999999
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ec460: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6ec462: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 6ec465: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ec467: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ec46a: add edx, eax
        pc = 0x6ec499; continue; // 6ec46c: jmp 0x6ec499
      case 0x6ec46e:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec46e: mov edx, dword ptr [esi + 0x69]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ec471: movsx eax, di
        R.edx = (((R.m.u8(((R.edx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec474: movsx edx, byte ptr [edx + 0x5b]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6ec478: sub edx, 0xa
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6ec47b: imul edx, eax
        R.eax = (0x66666667) | 0; // 6ec47e: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ec483: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6ec485: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 6ec488: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ec48a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ec48d: add edx, eax
        R.sub((R.edx >>> 0), 0xa, 32); // 6ec48f: cmp edx, 0xa
        if (R.cLE) { pc = 0x6ec499; continue; } // 6ec492: jle 0x6ec499
        pc = 0x6ec494; continue;
      case 0x6ec494:
        R.edx = (0xa) | 0; // 6ec494: mov edx, 0xa
        pc = 0x6ec499; continue;
      case 0x6ec499:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ec499: add bl, dl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ec49b: test ecx, ecx
        if (R.zf) { pc = 0x6ec4ab; continue; } // 6ec49d: je 0x6ec4ab
        pc = 0x6ec49f; continue;
      case 0x6ec49f:
        R.push((R.esi >>> 0)); // 6ec49f: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ec4a0: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ec4a5: cmp ax, 1
        if (R.zf) { pc = 0x6ec4bd; continue; } // 6ec4a9: je 0x6ec4bd
        pc = 0x6ec4ab; continue;
      case 0x6ec4ab:
        R.sub(((R.ebx >>> 0) & 0xff), 0xf6, 8); // 6ec4ab: cmp bl, 0xf6
        if (!R.cL) { pc = 0x6ec4b4; continue; } // 6ec4ae: jge 0x6ec4b4
        pc = 0x6ec4b0; continue;
      case 0x6ec4b0:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf6) & 0xff) << 0)) | 0; // 6ec4b0: mov bl, 0xf6
        pc = 0x6ec4cd; continue; // 6ec4b2: jmp 0x6ec4cd
      case 0x6ec4b4:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 6ec4b4: cmp bl, 0xa
        if (R.cLE) { pc = 0x6ec4cd; continue; } // 6ec4b7: jle 0x6ec4cd
        pc = 0x6ec4b9; continue;
      case 0x6ec4b9:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 6ec4b9: mov bl, 0xa
        pc = 0x6ec4cd; continue; // 6ec4bb: jmp 0x6ec4cd
      case 0x6ec4bd:
        R.sub(((R.ebx >>> 0) & 0xff), 0xfb, 8); // 6ec4bd: cmp bl, 0xfb
        if (!R.cL) { pc = 0x6ec4c6; continue; } // 6ec4c0: jge 0x6ec4c6
        pc = 0x6ec4c2; continue;
      case 0x6ec4c2:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xfb) & 0xff) << 0)) | 0; // 6ec4c2: mov bl, 0xfb
        pc = 0x6ec4cd; continue; // 6ec4c4: jmp 0x6ec4cd
      case 0x6ec4c6:
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 6ec4c6: cmp bl, 0xf
        if (R.cLE) { pc = 0x6ec4cd; continue; } // 6ec4c9: jle 0x6ec4cd
        pc = 0x6ec4cb; continue;
      case 0x6ec4cb:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 6ec4cb: mov bl, 0xf
        pc = 0x6ec4cd; continue;
      case 0x6ec4cd:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec4cd: movsx edx, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec4d1: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x1ad) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec4d7: mov al, byte ptr [edx + ecx + 0x1ad]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ec4de: test al, al
        if (R.zf) { pc = 0x6ec647; continue; } // 6ec4e0: je 0x6ec647
        pc = 0x6ec4e6; continue;
      case 0x6ec4e6:
        R.edi = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6ec4e6: mov edi, dword ptr [ecx + 0x4792]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6ec4ec: test edi, edi
        if (R.zf) { pc = 0x6ec55f; continue; } // 6ec4ee: je 0x6ec55f
        pc = 0x6ec4f0; continue;
      case 0x6ec4f0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec4f0: mov dl, byte ptr [edi + 0x3a]
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6ec4f3: cmp dl, 8
        if (R.zf) { pc = 0x6ec4fd; continue; } // 6ec4f6: je 0x6ec4fd
        pc = 0x6ec4f8; continue;
      case 0x6ec4f8:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6ec4f8: cmp dl, 0xa
        if (!R.zf) { pc = 0x6ec55f; continue; } // 6ec4fb: jne 0x6ec55f
        pc = 0x6ec4fd; continue;
      case 0x6ec4fd:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec4fd: movsx eax, al
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec500: mov edx, dword ptr [esi + 0x69]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6ec503: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ec507: fild dword ptr [esp + 0x1c]
        R.edx = (((R.m.u8(((R.edx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec50b: movsx edx, byte ptr [edx + 0x5b]
        R.st[0] = R.st[0] + 10.0; // 6ec50f: fadd qword ptr [0x9688b0]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6ec515: sub edx, 0xa
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6ec518: mov dword ptr [esp + 0x30], edx
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ec51c: mov edx, dword ptr [esi + 0x6d]
        R.st[0] = R.st[0] * 1.2999999523162842; // 6ec51f: fmul dword ptr [0x96d490]
        R.edx = (((R.m.u8(((R.edx + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec525: movsx edx, byte ptr [edx + 0x2c]
        R.st[0] = R.st[0] + 3.5; // 6ec529: fadd qword ptr [0x968e38]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec52f: fild dword ptr [esp + 0x30]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6ec533: sub edx, 0xa
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6ec536: mov dword ptr [esp + 0x30], edx
        R.st[0] = R.st[0] * 0.16666666666666666; // 6ec53a: fmul qword ptr [0x96a7a8]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6ec540: fsubp st(1)
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec542: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.25; // 6ec546: fmul qword ptr [0x9689e0]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6ec54c: fsubp st(1)
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ec54e: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 6ec552: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6ec558: fsubp st(1)
        pc = 0x6ec5f3; continue; // 6ec55a: jmp 0x6ec5f3
      case 0x6ec55f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec55f: mov dl, byte ptr [ecx]
        R.fpush(1.350000023841858); // 6ec561: fld dword ptr [0x96d6f4]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ec567: test dl, dl
        if (!R.zf) { pc = 0x6ec594; continue; } // 6ec569: jne 0x6ec594
        pc = 0x6ec56b; continue;
      case 0x6ec56b:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 6ec56b: mov edx, dword ptr [edi + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ec56e: mov dx, word ptr [edx + 0x69]
        R.sub(((R.edx >>> 0) & 0xffff), 0xc, 16); // 6ec572: cmp dx, 0xc
        if (R.cLE) { pc = 0x6ec594; continue; } // 6ec576: jle 0x6ec594
        pc = 0x6ec578; continue;
      case 0x6ec578:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ec578: movsx edx, dx
        R.fpop(); // 6ec57b: fstp st(0)
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6ec57d: sub edx, 0xa
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6ec580: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec584: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.0416666679084301; // 6ec588: fmul dword ptr [0x96d6f0]
        R.st[0] = R.st[0] + 1.350000023841858; // 6ec58e: fadd dword ptr [0x96d6f4]
        pc = 0x6ec594; continue;
      case 0x6ec594:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec594: movsx eax, al
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec597: mov edx, dword ptr [esi + 0x69]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6ec59a: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ec59e: fild dword ptr [esp + 0x1c]
        R.edx = (((R.m.u8(((R.edx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec5a2: movsx edx, byte ptr [edx + 0x5b]
        R.st[0] = R.st[0] + 10.0; // 6ec5a6: fadd qword ptr [0x9688b0]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6ec5ac: sub edx, 0xa
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6ec5af: mov dword ptr [esp + 0x30], edx
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ec5b3: mov edx, dword ptr [esi + 0x6d]
        R.st[0] = R.st[0] * 1.2999999523162842; // 6ec5b6: fmul dword ptr [0x96d490]
        R.edx = (((R.m.u8(((R.edx + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec5bc: movsx edx, byte ptr [edx + 0x2c]
        R.st[0] = R.st[0] + 2.5; // 6ec5c0: fadd qword ptr [0x968e18]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec5c6: fild dword ptr [esp + 0x30]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6ec5ca: sub edx, 0xa
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6ec5cd: mov dword ptr [esp + 0x30], edx
        R.st[0] = R.st[0] * 0.16666666666666666; // 6ec5d1: fmul qword ptr [0x96a7a8]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6ec5d7: fsubp st(1)
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec5d9: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.25; // 6ec5dd: fmul qword ptr [0x9689e0]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6ec5e3: fsubp st(1)
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ec5e5: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.5; // 6ec5e9: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6ec5ef: fsubp st(1)
        R.st[1] = R.st[0] / R.st[1]; R.fpop(); // 6ec5f1: fdivrp st(1)
        pc = 0x6ec5f3; continue;
      case 0x6ec5f3:
        R.edx = R.eax < 0 ? -1 : 0; // 6ec5f3: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ec5f4: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ec5f6: sar eax, 1
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6ec5f8: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec5fc: fild dword ptr [esp + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ec600: test ecx, ecx
        R.st[0] = R.st[0] + 2.5; // 6ec602: fadd qword ptr [0x968e18]
        R.st[0] = R.st[0] + R.st[1]; // 6ec608: fadd st(1)
        R.st[0] = R.st[0] + R.st[0]; // 6ec60a: fadd st(0), st(0)
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec60c: fstp dword ptr [esp + 0x1c]
        R.fpop(); // 6ec610: fstp st(0)
        if (R.zf) { pc = 0x6ec62e; continue; } // 6ec612: je 0x6ec62e
        pc = 0x6ec614; continue;
      case 0x6ec614:
        R.push((R.esi >>> 0)); // 6ec614: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ec615: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ec61a: cmp ax, 1
        if (!R.zf) { pc = 0x6ec62e; continue; } // 6ec61e: jne 0x6ec62e
        pc = 0x6ec620; continue;
      case 0x6ec620:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ec620: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5263158082962036; // 6ec624: fmul dword ptr [0x96d6ec]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec62a: fstp dword ptr [esp + 0x1c]
        pc = 0x6ec62e; continue;
      case 0x6ec62e:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ec62e: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6ec632: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ec638: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ec63a: test ah, 1
        if (R.zf) { pc = 0x6ec647; continue; } // 6ec63d: je 0x6ec647
        pc = 0x6ec63f; continue;
      case 0x6ec63f:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3f800000); // 6ec63f: mov dword ptr [esp + 0x1c], 0x3f800000
        pc = 0x6ec647; continue;
      case 0x6ec647:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ec647: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec64a: movsx ecx, byte ptr [eax + 0x21]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6ec64e: mov dword ptr [esp + 0x30], ecx
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec652: mov ecx, dword ptr [esi + 0x69]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6ec655: fild dword ptr [esp + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ec659: test ecx, ecx
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec65b: fstp dword ptr [esp + 0x30]
        if (R.zf) { pc = 0x6ec733; continue; } // 6ec65f: je 0x6ec733
        pc = 0x6ec665; continue;
      case 0x6ec665:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6ec665: mov edx, dword ptr [ecx]
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6ec667: mov edi, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 6ec66d: cmp edx, edi
        if (R.cL) { pc = 0x6ec733; continue; } // 6ec66f: jl 0x6ec733
        pc = 0x6ec675; continue;
      case 0x6ec675:
        R.eax = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ec675: movsx eax, word ptr [eax + 5]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ec679: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec67d: fild dword ptr [esp + 0x34]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ec681: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.75; // 6ec685: fmul qword ptr [0x968f98]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ec68b: faddp st(1)
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x1c) | 0)); // 6ec68d: fsub dword ptr [esp + 0x1c]
        R.ftol(); // 6ec691: call 0x945640
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ec696: mov word ptr [esi + 0x3b], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec69a: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec69d: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ec6a3: test cl, cl
        if (R.zf) { pc = 0x6ec6b2; continue; } // 6ec6a5: je 0x6ec6b2
        pc = 0x6ec6a7; continue;
      case 0x6ec6a7:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ec6a7: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6ec6ad: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6ec6bb; continue; // 6ec6b0: jmp 0x6ec6bb
      case 0x6ec6b2:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ec6b2: mov edx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6ec6b8: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6ec6bb; continue;
      case 0x6ec6bb:
        R.push((R.eax >>> 0)); // 6ec6bb: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec6bc: mov eax, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6ec6bf: push eax
        R.call(0x53ce90, { n: 2, thisEcx: false, calleeClean: false }); // 6ec6c0: call 0x53ce90
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec6c5: movsx eax, al
        R.edx = R.eax < 0 ? -1 : 0; // 6ec6c8: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ec6c9: sub eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ec6cb: add esp, 8
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ec6ce: sar eax, 1
        R.ecx = (((R.m.u8(((R.esi + 0x118) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec6d0: movsx ecx, byte ptr [esi + 0x118]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ec6d7: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec6db: fild dword ptr [esp + 0x34]
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 6ec6df: fld dword ptr [esp + 0x30]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x1c) | 0)); // 6ec6e3: fsub dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ec6e7: mov dword ptr [esp + 0x34], ecx
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ec6eb: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec6ed: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6ec6f1: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ec6f3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ec6f5: test ah, 1
        if (R.zf) { pc = 0x6ec859; continue; } // 6ec6f8: je 0x6ec859
        pc = 0x6ec6fe; continue;
      case 0x6ec6fe:
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ec6fe: movsx edx, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ec702: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec706: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], 30.0); // 6ec70a: fcom qword ptr [0x968dd8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ec710: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ec712: test ah, 0x41
        if (R.zf) { pc = 0x6ec71f; continue; } // 6ec715: je 0x6ec71f
        pc = 0x6ec717; continue;
      case 0x6ec717:
        R.fpop(); // 6ec717: fstp st(0)
        R.fpush(30.0); // 6ec719: fld qword ptr [0x968dd8]
        pc = 0x6ec71f; continue;
      case 0x6ec71f:
        R.eax = (((R.m.u8(((R.esi + 0x119) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec71f: movsx eax, byte ptr [esi + 0x119]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ec726: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec72a: fild dword ptr [esp + 0x34]
        pc = 0x6ec84b; continue; // 6ec72e: jmp 0x6ec84b
      case 0x6ec733:
        R.edx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ec733: movsx edx, word ptr [eax + 5]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6ec737: mov eax, dword ptr [ecx]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ec739: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec73d: fild dword ptr [esp + 0x34]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ec741: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.75; // 6ec745: fmul qword ptr [0x968f98]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ec74b: lea ecx, [eax + eax*4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ec74e: xor edx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6ec750: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ec753: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 6ec755: mov eax, dword ptr [0xae2d0c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ec75a: faddp st(1)
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec75c: mov dl, byte ptr [ecx + eax + 0xa]
        R.eax = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec760: movsx eax, byte ptr [esi + 0x100]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x1c) | 0)); // 6ec767: fsub dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ec76b: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec76f: fild dword ptr [esp + 0x34]
        R.edx = R.eax < 0 ? -1 : 0; // 6ec773: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ec774: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ec776: sar eax, 1
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6ec778: fsubp st(1)
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ec77a: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec77e: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ec782: faddp st(1)
        R.ftol(); // 6ec784: call 0x945640
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ec789: mov word ptr [esi + 0x3b], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec78d: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec790: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ec796: test cl, cl
        if (R.zf) { pc = 0x6ec7a5; continue; } // 6ec798: je 0x6ec7a5
        pc = 0x6ec79a; continue;
      case 0x6ec79a:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ec79a: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6ec7a0: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6ec7ae; continue; // 6ec7a3: jmp 0x6ec7ae
      case 0x6ec7a5:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ec7a5: mov edx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6ec7ab: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6ec7ae; continue;
      case 0x6ec7ae:
        R.push((R.eax >>> 0)); // 6ec7ae: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec7af: mov eax, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6ec7b2: push eax
        R.call(0x53ce90, { n: 2, thisEcx: false, calleeClean: false }); // 6ec7b3: call 0x53ce90
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec7b8: movsx eax, al
        R.edx = R.eax < 0 ? -1 : 0; // 6ec7bb: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ec7bc: sub eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ec7be: add esp, 8
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ec7c1: sar eax, 1
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ec7c3: mov dword ptr [esp + 0x34], eax
        R.eax = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec7c7: movsx eax, byte ptr [esi + 0x17]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec7cb: fild dword ptr [esp + 0x34]
        R.edx = R.eax < 0 ? -1 : 0; // 6ec7cf: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ec7d0: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ec7d2: sar eax, 1
        R.eax = (R.sub((R.eax >>> 0), 0x5, 32)) | 0; // 6ec7d4: sub eax, 5
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ec7d7: mov dword ptr [esp + 0x34], eax
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 6ec7db: fiadd dword ptr [esp + 0x34]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ec7df: movsx ecx, bl
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 6ec7e2: fld dword ptr [esp + 0x30]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x1c) | 0)); // 6ec7e6: fsub dword ptr [esp + 0x1c]
        R.edx = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec7ea: movsx edx, byte ptr [esi + 0x100]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ec7f1: faddp st(1)
        R.eax = (((R.m.u8(((R.esi + 0x118) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec7f3: movsx eax, byte ptr [esi + 0x118]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ec7fa: mov dword ptr [esp + 0x34], ecx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 6ec7fe: fiadd dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ec802: mov dword ptr [esp + 0x34], edx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 6ec806: fiadd dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ec80a: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec80e: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6ec812: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ec814: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ec816: test ah, 0x41
        if (!R.zf) { pc = 0x6ec859; continue; } // 6ec819: jne 0x6ec859
        pc = 0x6ec81b; continue;
      case 0x6ec81b:
        R.ecx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ec81b: movsx ecx, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ec81f: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec823: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], 30.0); // 6ec827: fcom qword ptr [0x968dd8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ec82d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ec82f: test ah, 0x41
        if (R.zf) { pc = 0x6ec83c; continue; } // 6ec832: je 0x6ec83c
        pc = 0x6ec834; continue;
      case 0x6ec834:
        R.fpop(); // 6ec834: fstp st(0)
        R.fpush(30.0); // 6ec836: fld qword ptr [0x968dd8]
        pc = 0x6ec83c; continue;
      case 0x6ec83c:
        R.edx = (((R.m.u8(((R.esi + 0x119) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec83c: movsx edx, byte ptr [esi + 0x119]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ec843: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec847: fild dword ptr [esp + 0x34]
        pc = 0x6ec84b; continue;
      case 0x6ec84b:
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6ec84b: fxch st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6ec84d: fmulp st(1)
        R.st[0] = R.st[0] * 0.0033333334140479565; // 6ec84f: fmul dword ptr [0x96d6e8]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec855: fstp dword ptr [esp + 0x14]
        pc = 0x6ec859; continue;
      case 0x6ec859:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6ec859: mov eax, dword ptr [esi + 0xf9]
        R.push((R.eax >>> 0)); // 6ec85f: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6ec860: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ec865: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ec868: test eax, eax
        if (R.zf) { pc = 0x6ec890; continue; } // 6ec86a: je 0x6ec890
        pc = 0x6ec86c; continue;
      case 0x6ec86c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec86c: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ec872: test ecx, ecx
        if (R.zf) { pc = 0x6ec882; continue; } // 6ec874: je 0x6ec882
        pc = 0x6ec876; continue;
      case 0x6ec876:
        R.push((R.esi >>> 0)); // 6ec876: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ec877: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ec87c: cmp ax, 1
        if (R.zf) { pc = 0x6ec890; continue; } // 6ec880: je 0x6ec890
        pc = 0x6ec882; continue;
      case 0x6ec882:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6ec882: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] + 5.0; // 6ec886: fadd dword ptr [0x968990]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec88c: fstp dword ptr [esp + 0x14]
        pc = 0x6ec890; continue;
      case 0x6ec890:
        R.ecx = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec890: movsx ecx, byte ptr [esi + 0x17]
        R.edx = (((R.m.u8(((R.esi + 0x118) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ec894: movsx edx, byte ptr [esi + 0x118]
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 6ec89b: sub ecx, 0xa
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6ec89e: imul ecx, edx
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ec8a1: movsx eax, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ec8a5: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec8a9: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ec8ad: mov dword ptr [esp + 0x34], eax
        R.st[0] = R.st[0] * 0.03333333333333333; // 6ec8b1: fmul qword ptr [0x969020]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 6ec8b7: fiadd dword ptr [esp + 0x34]
        R.ftol(); // 6ec8bb: call 0x945640
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ec8c0: mov word ptr [esi + 0x3b], ax
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec8c4: mov ebp, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6ec8ca: mov eax, dword ptr [ebp + 0x4792]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ec8d0: test eax, eax
        if (R.zf) { pc = 0x6ec9c6; continue; } // 6ec8d2: je 0x6ec9c6
        pc = 0x6ec8d8; continue;
      case 0x6ec8d8:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6ec8d8: mov ecx, dword ptr [eax + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ec8db: test ecx, ecx
        if (R.zf) { pc = 0x6ec9c6; continue; } // 6ec8dd: je 0x6ec9c6
        pc = 0x6ec8e3; continue;
      case 0x6ec8e3:
        R.sub(R.m.u8(((R.eax + 0x3a) | 0) >>> 0), 0x6, 8); // 6ec8e3: cmp byte ptr [eax + 0x3a], 6
        if (R.zf) { pc = 0x6ec9c6; continue; } // 6ec8e7: je 0x6ec9c6
        pc = 0x6ec8ed; continue;
      case 0x6ec8ed:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ec8ed: mov ax, word ptr [ecx + 0x69]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ec8f1: test ax, ax
        if (R.zf) { pc = 0x6ec9c6; continue; } // 6ec8f4: je 0x6ec9c6
        pc = 0x6ec8fa; continue;
      case 0x6ec8fa:
        R.edi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ec8fa: mov edi, dword ptr [esi + 0x69]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6ec8fd: test edi, edi
        if (R.zf) { pc = 0x6ec911; continue; } // 6ec8ff: je 0x6ec911
        pc = 0x6ec901; continue;
      case 0x6ec901:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6ec901: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6ec903: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6ec909: cmp ecx, edx
        if (!R.cL) { pc = 0x6ec9c6; continue; } // 6ec90b: jge 0x6ec9c6
        pc = 0x6ec911; continue;
      case 0x6ec911:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec911: mov cl, byte ptr [edi + 0x18]
        R.sub(((R.ecx >>> 0) & 0xff), 0x18, 8); // 6ec914: cmp cl, 0x18
        if (!R.cL) { pc = 0x6ec9c6; continue; } // 6ec917: jge 0x6ec9c6
        pc = 0x6ec91d; continue;
      case 0x6ec91d:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ec91d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ec920: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ec923: lea edx, [eax + eax*4]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6ec926: movsx ax, byte ptr [edi + 0x5a]
        R.edi = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ec92b: mov edi, dword ptr [esi + 0x6d]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6ec92e: lea eax, [eax + eax*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ec931: mov bl, byte ptr [edi + 0xf]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ec934: lea eax, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6ec937: shl edx, 2
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6ec93a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6ec93d: shl eax, 1
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6ec93f: cmp bl, 0x14
        if (R.zf) { pc = 0x6ec95a; continue; } // 6ec942: je 0x6ec95a
        pc = 0x6ec944; continue;
      case 0x6ec944:
        R.sub(((R.ecx >>> 0) & 0xff), 0x15, 8); // 6ec944: cmp cl, 0x15
        if (R.cLE) { pc = 0x6ec950; continue; } // 6ec947: jle 0x6ec950
        pc = 0x6ec949; continue;
      case 0x6ec949:
        R.eax = (R.add((R.eax >>> 0), 0x2ee, 32)) | 0; // 6ec949: add eax, 0x2ee
        pc = 0x6ec95a; continue; // 6ec94e: jmp 0x6ec95a
      case 0x6ec950:
        R.sub(((R.ecx >>> 0) & 0xff), 0x12, 8); // 6ec950: cmp cl, 0x12
        if (R.cLE) { pc = 0x6ec95a; continue; } // 6ec953: jle 0x6ec95a
        pc = 0x6ec955; continue;
      case 0x6ec955:
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 6ec955: add eax, 0xfa
        pc = 0x6ec95a; continue;
      case 0x6ec95a:
        R.ebx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ec95a: movsx ebx, dx
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ec95d: movsx ecx, ax
        R.edx = ((R.ebx >>> 0)) | 0; // 6ec960: mov edx, ebx
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ec962: sub edx, ecx
        R.sub((R.edx >>> 0), 0x1194, 32); // 6ec964: cmp edx, 0x1194
        if (R.cLE) { pc = 0x6ec9c6; continue; } // 6ec96a: jle 0x6ec9c6
        pc = 0x6ec96c; continue;
      case 0x6ec96c:
        R.eax = (((R.m.u16(((R.edi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ec96c: movsx eax, word ptr [edi + 0xd]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6ec970: cmp eax, edx
        if (!R.cL) { pc = 0x6ec9c6; continue; } // 6ec972: jge 0x6ec9c6
        pc = 0x6ec974; continue;
      case 0x6ec974:
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6ec974: sub eax, ebx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ec976: add eax, ecx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6ec978: test ebp, ebp
        R.edi = ((R.eax >>> 0)) | 0; // 6ec97a: mov edi, eax
        if (R.zf) { pc = 0x6ec994; continue; } // 6ec97c: je 0x6ec994
        pc = 0x6ec97e; continue;
      case 0x6ec97e:
        R.push((R.esi >>> 0)); // 6ec97e: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 6ec97f: mov ecx, ebp
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ec981: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ec986: cmp ax, 1
        if (!R.zf) { pc = 0x6ec994; continue; } // 6ec98a: jne 0x6ec994
        pc = 0x6ec98c; continue;
      case 0x6ec98c:
        R.sub((R.edi >>> 0), 0x9c4, 32); // 6ec98c: cmp edi, 0x9c4
        pc = 0x6ec9ae; continue; // 6ec992: jmp 0x6ec9ae
      case 0x6ec994:
        R.sub((R.edi >>> 0), 0x9c4, 32); // 6ec994: cmp edi, 0x9c4
        if (R.cLE) { pc = 0x6ec9a8; continue; } // 6ec99a: jle 0x6ec9a8
        pc = 0x6ec99c; continue;
      case 0x6ec99c:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6ec99c: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] + 7.5; // 6ec9a0: fadd dword ptr [0x969078]
        pc = 0x6ec9c2; continue; // 6ec9a6: jmp 0x6ec9c2
      case 0x6ec9a8:
        R.sub((R.edi >>> 0), 0x4e2, 32); // 6ec9a8: cmp edi, 0x4e2
        pc = 0x6ec9ae; continue;
      case 0x6ec9ae:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6ec9ae: fld dword ptr [esp + 0x14]
        if (R.cLE) { pc = 0x6ec9bc; continue; } // 6ec9b2: jle 0x6ec9bc
        pc = 0x6ec9b4; continue;
      case 0x6ec9b4:
        R.st[0] = R.st[0] + 5.0; // 6ec9b4: fadd dword ptr [0x968990]
        pc = 0x6ec9c2; continue; // 6ec9ba: jmp 0x6ec9c2
      case 0x6ec9bc:
        R.st[0] = R.st[0] + 2.5; // 6ec9bc: fadd dword ptr [0x96b008]
        pc = 0x6ec9c2; continue;
      case 0x6ec9c2:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6ec9c2: fstp dword ptr [esp + 0x14]
        pc = 0x6ec9c6; continue;
      case 0x6ec9c6:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ec9c6: mov ecx, dword ptr [esi + 0x19e]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6ec9cc: xor ebp, ebp
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ec9ce: cmp ecx, ebp
        if (R.zf) { pc = 0x6eca23; continue; } // 6ec9d0: je 0x6eca23
        pc = 0x6ec9d2; continue;
      case 0x6ec9d2:
        R.push((R.esi >>> 0)); // 6ec9d2: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ec9d3: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ec9d8: cmp ax, 1
        if (!R.zf) { pc = 0x6eca23; continue; } // 6ec9dc: jne 0x6eca23
        pc = 0x6ec9de; continue;
      case 0x6ec9de:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ec9de: mov edx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u16(((R.edx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ec9e1: movsx eax, word ptr [edx + 5]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ec9e5: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ec9e9: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.75; // 6ec9ed: fmul qword ptr [0x969040]
        R.ftol(); // 6ec9f3: call 0x945640
        R.sub(R.m.u16(((R.esi + 0x3b) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6ec9f8: cmp word ptr [esi + 0x3b], ax
        if (!R.cL) { pc = 0x6eca02; continue; } // 6ec9fc: jge 0x6eca02
        pc = 0x6ec9fe; continue;
      case 0x6ec9fe:
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ec9fe: mov word ptr [esi + 0x3b], ax
        pc = 0x6eca02; continue;
      case 0x6eca02:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eca02: mov eax, dword ptr [esi + 0x69]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6eca05: cmp eax, ebp
        if (R.zf) { pc = 0x6eca14; continue; } // 6eca07: je 0x6eca14
        pc = 0x6eca09; continue;
      case 0x6eca09:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6eca09: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6eca0b: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6eca10: cmp ecx, eax
        if (!R.cL) { pc = 0x6eca23; continue; } // 6eca12: jge 0x6eca23
        pc = 0x6eca14; continue;
      case 0x6eca14:
        R.eax = (0x8) | 0; // 6eca14: mov eax, 8
        R.sub(R.m.u16(((R.esi + 0x3b) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6eca19: cmp word ptr [esi + 0x3b], ax
        if (!R.cL) { pc = 0x6eca23; continue; } // 6eca1d: jge 0x6eca23
        pc = 0x6eca1f; continue;
      case 0x6eca1f:
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eca1f: mov word ptr [esi + 0x3b], ax
        pc = 0x6eca23; continue;
      case 0x6eca23:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eca23: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6eca29: cmp ecx, ebp
        if (R.zf) { pc = 0x6eca4c; continue; } // 6eca2b: je 0x6eca4c
        pc = 0x6eca2d; continue;
      case 0x6eca2d:
        R.push((R.esi >>> 0)); // 6eca2d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eca2e: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6eca33: cmp ax, 1
        if (!R.zf) { pc = 0x6eca4c; continue; } // 6eca37: jne 0x6eca4c
        pc = 0x6eca39; continue;
      case 0x6eca39:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eca39: mov edx, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6eca3c: mov ax, word ptr [edx + 7]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), 0xa, 16)) & 0xffff) << 0)) | 0; // 6eca40: add ax, 0xa
        R.sub(R.m.u16(((R.esi + 0x3b) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6eca44: cmp word ptr [esi + 0x3b], ax
        if (R.cLE) { pc = 0x6eca5d; continue; } // 6eca48: jle 0x6eca5d
        pc = 0x6eca4a; continue;
      case 0x6eca4a:
        pc = 0x6eca59; continue; // 6eca4a: jmp 0x6eca59
      case 0x6eca4c:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eca4c: mov eax, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6eca4f: mov ax, word ptr [eax + 7]
        R.sub(R.m.u16(((R.esi + 0x3b) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6eca53: cmp word ptr [esi + 0x3b], ax
        if (R.cLE) { pc = 0x6eca5d; continue; } // 6eca57: jle 0x6eca5d
        pc = 0x6eca59; continue;
      case 0x6eca59:
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eca59: mov word ptr [esi + 0x3b], ax
        pc = 0x6eca5d; continue;
      case 0x6eca5d:
        R.ecx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6eca5d: movsx ecx, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6eca61: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eca65: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 6eca69: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 80.0; // 6eca6f: fadd qword ptr [0x96d6e0]
        R.ftol(); // 6eca75: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eca7a: mov cl, byte ptr [esp + 0x12]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6eca7e: xor ebx, ebx
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eca80: mov word ptr [esi + 0x3b], ax
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eca84: mov edx, dword ptr [esi + 0x6d]
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 6eca87: cmp ax, 0x96
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6eca8b: setg bl
        R.sub(((R.ecx >>> 0) & 0xff), 0x24, 8); // 6eca8e: cmp cl, 0x24
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 6eca91: mov dword ptr [esp + 0x30], ebx
        R.ecx = (((R.m.u8(((R.edx + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eca95: movsx ecx, byte ptr [edx + 0x1e]
        if (R.cLE) { pc = 0x6ecaab; continue; } // 6eca99: jle 0x6ecaab
        pc = 0x6eca9b; continue;
      case 0x6eca9b:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6eca9b: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eca9f: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.75; // 6ecaa3: fmul qword ptr [0x969040]
        pc = 0x6ecab3; continue; // 6ecaa9: jmp 0x6ecab3
      case 0x6ecaab:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ecaab: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecaaf: fild dword ptr [esp + 0x34]
        pc = 0x6ecab3; continue;
      case 0x6ecab3:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6ecab3: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.8; // 6ecab7: fmul qword ptr [0x9689b0]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ecabd: movsx edx, ax
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecac0: fstp qword ptr [esp + 0x4c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ecac4: mov dword ptr [esp + 0x34], edx
        R.st[0] = R.st[0] + R.st[0]; // 6ecac8: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecaca: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ecace: faddp st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x4c) | 0)); // 6ecad0: fsub qword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.1; // 6ecad4: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0x7d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecada: fstp dword ptr [esi + 0x7d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ecadd: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecae0: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ecae6: test cl, cl
        if (R.zf) { pc = 0x6ecaf5; continue; } // 6ecae8: je 0x6ecaf5
        pc = 0x6ecaea; continue;
      case 0x6ecaea:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ecaea: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ecaf0: mov eax, dword ptr [eax + 0x20]
        pc = 0x6ecafe; continue; // 6ecaf3: jmp 0x6ecafe
      case 0x6ecaf5:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ecaf5: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ecafb: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6ecafe; continue;
      case 0x6ecafe:
        R.push((R.ebp >>> 0)); // 6ecafe: push ebp
        R.push((R.ebp >>> 0)); // 6ecaff: push ebp
        R.push(0x1); // 6ecb00: push 1
        R.push((R.ebp >>> 0)); // 6ecb02: push ebp
        R.push((R.eax >>> 0)); // 6ecb03: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6ecb04: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ecb09: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ecb0c: test eax, eax
        if (!R.zf) { pc = 0x6ecb5d; continue; } // 6ecb0e: jne 0x6ecb5d
        pc = 0x6ecb10; continue;
      case 0x6ecb10:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ecb10: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecb14: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6ecb1a: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6ecb1d: lea eax, [eax + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6ecb20: shl eax, 4
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x904d) | 0) >>> 0)) | 0; // 6ecb23: mov eax, dword ptr [eax + ecx + 0x904d]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6ecb2a: cmp eax, ebp
        if (R.zf) { pc = 0x6ecb5d; continue; } // 6ecb2c: je 0x6ecb5d
        pc = 0x6ecb2e; continue;
      case 0x6ecb2e:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6ecb2e: mov ecx, dword ptr [eax + 0x69]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ecb31: cmp ecx, ebp
        if (R.zf) { pc = 0x6ecb5d; continue; } // 6ecb33: je 0x6ecb5d
        pc = 0x6ecb35; continue;
      case 0x6ecb35:
        R.edx = ((R.ecx >>> 0)) | 0; // 6ecb35: mov edx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ecb37: mov cl, byte ptr [edx + 0x21]
        R.push((R.ecx >>> 0)); // 6ecb3a: push ecx
        R.push((R.edx >>> 0)); // 6ecb3b: push edx
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 6ecb3c: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ecb41: movsx eax, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ecb44: add esp, 8
        R.eax = (R.sub((R.eax >>> 0), 0xd, 32)) | 0; // 6ecb47: sub eax, 0xd
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ecb4a: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecb4e: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 6ecb52: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x7d) | 0)); // 6ecb58: fadd dword ptr [esi + 0x7d]
        pc = 0x6ecb66; continue; // 6ecb5b: jmp 0x6ecb66
      case 0x6ecb5d:
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6ecb5d: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] + 0.225; // 6ecb60: fadd qword ptr [0x96d6d8]
        pc = 0x6ecb66; continue;
      case 0x6ecb66:
        R.m.wf32(((R.esi + 0x7d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecb66: fstp dword ptr [esi + 0x7d]
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6ecb69: fld dword ptr [esi + 0x7d]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ecb6c: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ecb72: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ecb74: test ah, 1
        if (R.zf) { pc = 0x6ecb7c; continue; } // 6ecb77: je 0x6ecb7c
        pc = 0x6ecb79; continue;
      case 0x6ecb79:
        R.m.w32(((R.esi + 0x7d) | 0) >>> 0, (R.ebp >>> 0)); // 6ecb79: mov dword ptr [esi + 0x7d], ebp
        pc = 0x6ecb7c; continue;
      case 0x6ecb7c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecb7c: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ecb82: cmp ecx, ebp
        if (R.zf) { pc = 0x6ecb8e; continue; } // 6ecb84: je 0x6ecb8e
        pc = 0x6ecb86; continue;
      case 0x6ecb86:
        R.push((R.esi >>> 0)); // 6ecb86: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ecb87: call 0x6c38c0
        pc = 0x6ecb90; continue; // 6ecb8c: jmp 0x6ecb90
      case 0x6ecb8e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ecb8e: xor eax, eax
        pc = 0x6ecb90; continue;
      case 0x6ecb90:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ecb90: test al, 0x20
        if (R.zf) { pc = 0x6ecbb8; continue; } // 6ecb92: je 0x6ecbb8
        pc = 0x6ecb94; continue;
      case 0x6ecb94:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecb94: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ecb9a: cmp ecx, ebp
        if (R.zf) { pc = 0x6ecba6; continue; } // 6ecb9c: je 0x6ecba6
        pc = 0x6ecb9e; continue;
      case 0x6ecb9e:
        R.push((R.esi >>> 0)); // 6ecb9e: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ecb9f: call 0x6c38c0
        pc = 0x6ecba8; continue; // 6ecba4: jmp 0x6ecba8
      case 0x6ecba6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ecba6: xor eax, eax
        pc = 0x6ecba8; continue;
      case 0x6ecba8:
        R.logic(((R.eax >>> 0) & 0xff) & 0xc, 8); // 6ecba8: test al, 0xc
        if (R.zf) { pc = 0x6ecbb8; continue; } // 6ecbaa: je 0x6ecbb8
        pc = 0x6ecbac; continue;
      case 0x6ecbac:
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6ecbac: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] * 0.95; // 6ecbaf: fmul qword ptr [0x9689d0]
        R.m.wf32(((R.esi + 0x7d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecbb5: fstp dword ptr [esi + 0x7d]
        pc = 0x6ecbb8; continue;
      case 0x6ecbb8:
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6ecbb8: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] * 0.5; // 6ecbbb: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 5.0; // 6ecbc1: fadd qword ptr [0x9688a0]
        R.m.wf32(((R.esi + 0x7d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecbc7: fstp dword ptr [esi + 0x7d]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6ecbca: fld dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ecbce: mov ecx, dword ptr [esi + 0x6d]
        R.st[0] = R.st[0] * 0.6; // 6ecbd1: fmul qword ptr [0x968e48]
        R.edx = (((R.m.u8(((R.ecx + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ecbd7: movsx edx, byte ptr [ecx + 0x23]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecbdb: fstp qword ptr [esp + 0x3c]
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ecbdf: movsx eax, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ecbe3: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecbe7: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ecbeb: mov dword ptr [esp + 0x34], eax
        R.st[0] = R.st[0] + R.st[0]; // 6ecbef: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecbf1: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ecbf5: faddp st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x3c) | 0)); // 6ecbf7: fsub qword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 6ecbfb: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0x8d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecc01: fstp dword ptr [esi + 0x8d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ecc07: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ecc0a: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ecc0c: sete cl
        R.push((R.ecx >>> 0)); // 6ecc0f: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecc10: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6ecc16: call 0x6d5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ecc1b: test al, al
        if (R.zf) { pc = 0x6ecc9d; continue; } // 6ecc1d: je 0x6ecc9d
        pc = 0x6ecc1f; continue;
      case 0x6ecc1f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecc1f: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ecc25: cmp ecx, ebp
        if (R.zf) { pc = 0x6ecc31; continue; } // 6ecc27: je 0x6ecc31
        pc = 0x6ecc29; continue;
      case 0x6ecc29:
        R.push((R.esi >>> 0)); // 6ecc29: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ecc2a: call 0x6c38c0
        pc = 0x6ecc33; continue; // 6ecc2f: jmp 0x6ecc33
      case 0x6ecc31:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ecc31: xor eax, eax
        pc = 0x6ecc33; continue;
      case 0x6ecc33:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ecc33: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ecc38: test ax, ax
        if (R.zf) { pc = 0x6ecc9d; continue; } // 6ecc3b: je 0x6ecc9d
        pc = 0x6ecc3d; continue;
      case 0x6ecc3d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecc3d: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ecc43: cmp ecx, ebp
        if (R.zf) { pc = 0x6ecc4f; continue; } // 6ecc45: je 0x6ecc4f
        pc = 0x6ecc47; continue;
      case 0x6ecc47:
        R.push((R.esi >>> 0)); // 6ecc47: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ecc48: call 0x6c38f0
        pc = 0x6ecc51; continue; // 6ecc4d: jmp 0x6ecc51
      case 0x6ecc4f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ecc4f: xor eax, eax
        pc = 0x6ecc51; continue;
      case 0x6ecc51:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ecc51: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ecc56: test ax, ax
        if (R.zf) { pc = 0x6ecc9d; continue; } // 6ecc59: je 0x6ecc9d
        pc = 0x6ecc5b; continue;
      case 0x6ecc5b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecc5b: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ecc61: cmp ecx, ebp
        if (R.zf) { pc = 0x6ecc6d; continue; } // 6ecc63: je 0x6ecc6d
        pc = 0x6ecc65; continue;
      case 0x6ecc65:
        R.push((R.esi >>> 0)); // 6ecc65: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ecc66: call 0x6c38c0
        pc = 0x6ecc6f; continue; // 6ecc6b: jmp 0x6ecc6f
      case 0x6ecc6d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ecc6d: xor eax, eax
        pc = 0x6ecc6f; continue;
      case 0x6ecc6f:
        R.logic(((R.eax >>> 0) & 0xff) & 0x60, 8); // 6ecc6f: test al, 0x60
        if (!R.zf) { pc = 0x6ecc8b; continue; } // 6ecc71: jne 0x6ecc8b
        pc = 0x6ecc73; continue;
      case 0x6ecc73:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecc73: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ecc79: cmp ecx, ebp
        if (R.zf) { pc = 0x6ecc85; continue; } // 6ecc7b: je 0x6ecc85
        pc = 0x6ecc7d; continue;
      case 0x6ecc7d:
        R.push((R.esi >>> 0)); // 6ecc7d: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ecc7e: call 0x6c38f0
        pc = 0x6ecc87; continue; // 6ecc83: jmp 0x6ecc87
      case 0x6ecc85:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ecc85: xor eax, eax
        pc = 0x6ecc87; continue;
      case 0x6ecc87:
        R.logic(((R.eax >>> 0) & 0xff) & 0x60, 8); // 6ecc87: test al, 0x60
        if (R.zf) { pc = 0x6ecc9d; continue; } // 6ecc89: je 0x6ecc9d
        pc = 0x6ecc8b; continue;
      case 0x6ecc8b:
        R.fpush(R.f32(((R.esi + 0x8d) | 0))); // 6ecc8b: fld dword ptr [esi + 0x8d]
        R.st[0] = R.st[0] * 1.025; // 6ecc91: fmul qword ptr [0x968fa0]
        R.m.wf32(((R.esi + 0x8d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecc97: fstp dword ptr [esi + 0x8d]
        pc = 0x6ecc9d; continue;
      case 0x6ecc9d:
        R.fpush(R.f32(((R.esi + 0x8d) | 0))); // 6ecc9d: fld dword ptr [esi + 0x8d]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ecca3: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ecca9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6eccab: test ah, 1
        if (R.zf) { pc = 0x6eccb6; continue; } // 6eccae: je 0x6eccb6
        pc = 0x6eccb0; continue;
      case 0x6eccb0:
        R.m.w32(((R.esi + 0x8d) | 0) >>> 0, (R.ebp >>> 0)); // 6eccb0: mov dword ptr [esi + 0x8d], ebp
        pc = 0x6eccb6; continue;
      case 0x6eccb6:
        R.fpush(R.f32(((R.esi + 0x8d) | 0))); // 6eccb6: fld dword ptr [esi + 0x8d]
        R.fcom(R.st[0], 16.0); R.fpop(); // 6eccbc: fcomp qword ptr [0x969508]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6eccc2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6eccc4: test ah, 0x41
        if (!R.zf) { pc = 0x6eccf0; continue; } // 6eccc7: jne 0x6eccf0
        pc = 0x6eccc9; continue;
      case 0x6eccc9:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 6eccc9: cmp ebx, ebp
        if (R.zf) { pc = 0x6eccf0; continue; } // 6ecccb: je 0x6eccf0
        pc = 0x6ecccd; continue;
      case 0x6ecccd:
        R.fpush(R.f32(((R.esi + 0x8d) | 0))); // 6ecccd: fld dword ptr [esi + 0x8d]
        R.st[0] = R.st[0] - 16.0; // 6eccd3: fsub qword ptr [0x969508]
        R.fpush(1.25); // 6eccd9: fld qword ptr [0x968928]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6eccdf: call 0x945ff0
        R.st[0] = R.st[0] + 16.0; // 6ecce4: fadd qword ptr [0x969508]
        R.m.wf32(((R.esi + 0x8d) | 0) >>> 0, R.st[0]); R.fpop(); // 6eccea: fstp dword ptr [esi + 0x8d]
        pc = 0x6eccf0; continue;
      case 0x6eccf0:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eccf0: mov edx, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6eccf3: movsx ecx, word ptr [esi + 0x3b]
        R.eax = (((R.m.u8(((R.edx + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eccf7: movsx eax, byte ptr [edx + 0x24]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6eccfb: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eccff: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ecd03: mov dword ptr [esp + 0x34], ecx
        R.st[0] = R.st[0] + R.st[0]; // 6ecd07: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecd09: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ecd0d: faddp st(1)
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x14) | 0)); // 6ecd0f: fsub dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 6ecd13: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0x91) | 0) >>> 0, R.st[0]); // 6ecd19: fst dword ptr [esi + 0x91]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ecd1f: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ecd25: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ecd27: test ah, 1
        if (R.zf) { pc = 0x6ecd32; continue; } // 6ecd2a: je 0x6ecd32
        pc = 0x6ecd2c; continue;
      case 0x6ecd2c:
        R.m.w32(((R.esi + 0x91) | 0) >>> 0, (R.ebp >>> 0)); // 6ecd2c: mov dword ptr [esi + 0x91], ebp
        pc = 0x6ecd32; continue;
      case 0x6ecd32:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6ecd32: fld dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ecd36: mov edx, dword ptr [esi + 0x6d]
        R.st[0] = R.st[0] * 0.35; // 6ecd39: fmul qword ptr [0x969510]
        R.eax = (((R.m.u8(((R.edx + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ecd3f: movsx eax, byte ptr [edx + 0x26]
        R.m.wf64(((R.esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecd43: fstp qword ptr [esp + 0x54]
        R.ecx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ecd47: movsx ecx, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ecd4b: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecd4f: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ecd53: mov dword ptr [esp + 0x34], ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecd57: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ecd5d: cmp ecx, ebp
        R.st[0] = R.st[0] + R.st[0]; // 6ecd5f: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecd61: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ecd65: faddp st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x54) | 0)); // 6ecd67: fsub qword ptr [esp + 0x54]
        R.st[0] = R.st[0] * 0.1; // 6ecd6b: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecd71: fstp dword ptr [esi + 0x95]
        if (R.zf) { pc = 0x6ecd81; continue; } // 6ecd77: je 0x6ecd81
        pc = 0x6ecd79; continue;
      case 0x6ecd79:
        R.push((R.esi >>> 0)); // 6ecd79: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ecd7a: call 0x6c38c0
        pc = 0x6ecd83; continue; // 6ecd7f: jmp 0x6ecd83
      case 0x6ecd81:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ecd81: xor eax, eax
        pc = 0x6ecd83; continue;
      case 0x6ecd83:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ecd83: test al, 0x20
        if (R.zf) { pc = 0x6ecdb1; continue; } // 6ecd85: je 0x6ecdb1
        pc = 0x6ecd87; continue;
      case 0x6ecd87:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ecd87: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ecd8d: cmp ecx, ebp
        if (R.zf) { pc = 0x6ecd99; continue; } // 6ecd8f: je 0x6ecd99
        pc = 0x6ecd91; continue;
      case 0x6ecd91:
        R.push((R.esi >>> 0)); // 6ecd91: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ecd92: call 0x6c38c0
        pc = 0x6ecd9b; continue; // 6ecd97: jmp 0x6ecd9b
      case 0x6ecd99:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ecd99: xor eax, eax
        pc = 0x6ecd9b; continue;
      case 0x6ecd9b:
        R.logic(((R.eax >>> 0) & 0xff) & 0xc, 8); // 6ecd9b: test al, 0xc
        if (R.zf) { pc = 0x6ecdb1; continue; } // 6ecd9d: je 0x6ecdb1
        pc = 0x6ecd9f; continue;
      case 0x6ecd9f:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ecd9f: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.95; // 6ecda5: fmul qword ptr [0x9689d0]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecdab: fstp dword ptr [esi + 0x95]
        pc = 0x6ecdb1; continue;
      case 0x6ecdb1:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ecdb1: fld dword ptr [esi + 0x95]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ecdb7: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ecdbd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ecdbf: test ah, 1
        if (R.zf) { pc = 0x6ecdca; continue; } // 6ecdc2: je 0x6ecdca
        pc = 0x6ecdc4; continue;
      case 0x6ecdc4:
        R.m.w32(((R.esi + 0x95) | 0) >>> 0, (R.ebp >>> 0)); // 6ecdc4: mov dword ptr [esi + 0x95], ebp
        pc = 0x6ecdca; continue;
      case 0x6ecdca:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6ecdca: fld dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ecdce: mov edx, dword ptr [esi + 0x6d]
        R.st[0] = R.st[0] * 0.67; // 6ecdd1: fmul qword ptr [0x968f80]
        R.eax = (((R.m.u8(((R.edx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ecdd7: movsx eax, byte ptr [edx + 0x27]
        R.m.wf64(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecddb: fstp qword ptr [esp + 0x44]
        R.ecx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ecddf: movsx ecx, word ptr [esi + 0x3b]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ecde3: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecde7: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ecdeb: mov dword ptr [esp + 0x34], ecx
        R.st[0] = R.st[0] + R.st[0]; // 6ecdef: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecdf1: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ecdf5: faddp st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x44) | 0)); // 6ecdf7: fsub qword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.1; // 6ecdfb: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0x99) | 0) >>> 0, R.st[0]); // 6ece01: fst dword ptr [esi + 0x99]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ece07: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ece0d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ece0f: test ah, 1
        if (R.zf) { pc = 0x6ece1a; continue; } // 6ece12: je 0x6ece1a
        pc = 0x6ece14; continue;
      case 0x6ece14:
        R.m.w32(((R.esi + 0x99) | 0) >>> 0, (R.ebp >>> 0)); // 6ece14: mov dword ptr [esi + 0x99], ebp
        pc = 0x6ece1a; continue;
      case 0x6ece1a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ece1a: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ece20: cmp ecx, ebp
        if (R.zf) { pc = 0x6ece2c; continue; } // 6ece22: je 0x6ece2c
        pc = 0x6ece24; continue;
      case 0x6ece24:
        R.push((R.esi >>> 0)); // 6ece24: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ece25: call 0x6c38c0
        pc = 0x6ece2e; continue; // 6ece2a: jmp 0x6ece2e
      case 0x6ece2c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ece2c: xor eax, eax
        pc = 0x6ece2e; continue;
      case 0x6ece2e:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ece2e: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ece33: test ax, ax
        if (R.zf) { pc = 0x6ece68; continue; } // 6ece36: je 0x6ece68
        pc = 0x6ece38; continue;
      case 0x6ece38:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ece38: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ece3e: cmp ecx, ebp
        if (R.zf) { pc = 0x6ece4a; continue; } // 6ece40: je 0x6ece4a
        pc = 0x6ece42; continue;
      case 0x6ece42:
        R.push((R.esi >>> 0)); // 6ece42: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ece43: call 0x6c38f0
        pc = 0x6ece4c; continue; // 6ece48: jmp 0x6ece4c
      case 0x6ece4a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ece4a: xor eax, eax
        pc = 0x6ece4c; continue;
      case 0x6ece4c:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ece4c: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ece51: test ax, ax
        if (R.zf) { pc = 0x6ece68; continue; } // 6ece54: je 0x6ece68
        pc = 0x6ece56; continue;
      case 0x6ece56:
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6ece56: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] * 0.92; // 6ece5c: fmul qword ptr [0x96a720]
        R.m.wf32(((R.esi + 0x99) | 0) >>> 0, R.st[0]); R.fpop(); // 6ece62: fstp dword ptr [esi + 0x99]
        pc = 0x6ece68; continue;
      case 0x6ece68:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ece68: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ece6e: cmp ecx, ebp
        if (R.zf) { pc = 0x6ece7a; continue; } // 6ece70: je 0x6ece7a
        pc = 0x6ece72; continue;
      case 0x6ece72:
        R.push((R.esi >>> 0)); // 6ece72: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ece73: call 0x6c38c0
        pc = 0x6ece7c; continue; // 6ece78: jmp 0x6ece7c
      case 0x6ece7a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ece7a: xor eax, eax
        pc = 0x6ece7c; continue;
      case 0x6ece7c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ece7c: test al, 0x20
        if (R.zf) { pc = 0x6eceaa; continue; } // 6ece7e: je 0x6eceaa
        pc = 0x6ece80; continue;
      case 0x6ece80:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ece80: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ece86: cmp ecx, ebp
        if (R.zf) { pc = 0x6ece92; continue; } // 6ece88: je 0x6ece92
        pc = 0x6ece8a; continue;
      case 0x6ece8a:
        R.push((R.esi >>> 0)); // 6ece8a: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ece8b: call 0x6c38c0
        pc = 0x6ece94; continue; // 6ece90: jmp 0x6ece94
      case 0x6ece92:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ece92: xor eax, eax
        pc = 0x6ece94; continue;
      case 0x6ece94:
        R.logic(((R.eax >>> 0) & 0xff) & 0xc, 8); // 6ece94: test al, 0xc
        if (R.zf) { pc = 0x6eceaa; continue; } // 6ece96: je 0x6eceaa
        pc = 0x6ece98; continue;
      case 0x6ece98:
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6ece98: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] * 0.95; // 6ece9e: fmul qword ptr [0x9689d0]
        R.m.wf32(((R.esi + 0x99) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecea4: fstp dword ptr [esi + 0x99]
        pc = 0x6eceaa; continue;
      case 0x6eceaa:
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6eceaa: fld dword ptr [esi + 0x99]
        R.fcom(R.st[0], 16.0); R.fpop(); // 6eceb0: fcomp qword ptr [0x969508]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6eceb6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6eceb8: test ah, 0x41
        if (!R.zf) { pc = 0x6ecef7; continue; } // 6ecebb: jne 0x6ecef7
        pc = 0x6ecebd; continue;
      case 0x6ecebd:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 6ecebd: cmp ebx, ebp
        if (R.zf) { pc = 0x6ecef7; continue; } // 6ecebf: je 0x6ecef7
        pc = 0x6ecec1; continue;
      case 0x6ecec1:
        R.edx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6ecec1: mov edx, dword ptr [esi + 0xf9]
        R.push((R.edx >>> 0)); // 6ecec7: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6ecec8: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ececd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eced0: test eax, eax
        if (!R.zf) { pc = 0x6ecef7; continue; } // 6eced2: jne 0x6ecef7
        pc = 0x6eced4; continue;
      case 0x6eced4:
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6eced4: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] - 16.0; // 6eceda: fsub qword ptr [0x969508]
        R.fpush(1.25); // 6ecee0: fld qword ptr [0x968928]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ecee6: call 0x945ff0
        R.st[0] = R.st[0] + 16.0; // 6eceeb: fadd qword ptr [0x969508]
        R.m.wf32(((R.esi + 0x99) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecef1: fstp dword ptr [esi + 0x99]
        pc = 0x6ecef7; continue;
      case 0x6ecef7:
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ecef7: movsx eax, word ptr [esi + 0x3b]
        R.edi = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ecefb: mov edi, dword ptr [esi + 0x6d]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ecefe: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecf02: fild dword ptr [esp + 0x34]
        R.ecx = (((R.m.u8(((R.edi + 0x2a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ecf06: movsx ecx, byte ptr [edi + 0x2a]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecf0a: fstp qword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ecf0e: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecf12: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.st[0]; // 6ecf16: fadd st(0), st(0)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x1c) | 0)); // 6ecf18: fadd qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x14) | 0)); // 6ecf1c: fsub dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 6ecf20: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xa5) | 0) >>> 0, R.st[0]); // 6ecf26: fst dword ptr [esi + 0xa5]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ecf2c: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ecf32: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ecf34: test ah, 1
        if (R.zf) { pc = 0x6ecf3f; continue; } // 6ecf37: je 0x6ecf3f
        pc = 0x6ecf39; continue;
      case 0x6ecf39:
        R.m.w32(((R.esi + 0xa5) | 0) >>> 0, (R.ebp >>> 0)); // 6ecf39: mov dword ptr [esi + 0xa5], ebp
        pc = 0x6ecf3f; continue;
      case 0x6ecf3f:
        R.edx = (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ecf3f: movsx edx, byte ptr [edi + 0x2b]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ecf43: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecf47: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.st[0]; // 6ecf4b: fadd st(0), st(0)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x1c) | 0)); // 6ecf4d: fadd qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x3c) | 0)); // 6ecf51: fsub qword ptr [esp + 0x3c]
        R.st[0] = R.st[0] * 0.1; // 6ecf55: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xa9) | 0) >>> 0, R.st[0]); // 6ecf5b: fst dword ptr [esi + 0xa9]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ecf61: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ecf67: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ecf69: test ah, 1
        if (R.zf) { pc = 0x6ecf74; continue; } // 6ecf6c: je 0x6ecf74
        pc = 0x6ecf6e; continue;
      case 0x6ecf6e:
        R.m.w32(((R.esi + 0xa9) | 0) >>> 0, (R.ebp >>> 0)); // 6ecf6e: mov dword ptr [esi + 0xa9], ebp
        pc = 0x6ecf74; continue;
      case 0x6ecf74:
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 6ecf74: fld dword ptr [esi + 0xa9]
        R.fcom(R.st[0], 18.0); R.fpop(); // 6ecf7a: fcomp qword ptr [0x969550]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ecf80: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ecf82: test ah, 0x41
        if (!R.zf) { pc = 0x6ecfae; continue; } // 6ecf85: jne 0x6ecfae
        pc = 0x6ecf87; continue;
      case 0x6ecf87:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 6ecf87: cmp ebx, ebp
        if (R.zf) { pc = 0x6ecfae; continue; } // 6ecf89: je 0x6ecfae
        pc = 0x6ecf8b; continue;
      case 0x6ecf8b:
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 6ecf8b: fld dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] - 18.0; // 6ecf91: fsub qword ptr [0x969550]
        R.fpush(1.2); // 6ecf97: fld qword ptr [0x968978]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ecf9d: call 0x945ff0
        R.st[0] = R.st[0] + 18.0; // 6ecfa2: fadd qword ptr [0x969550]
        R.m.wf32(((R.esi + 0xa9) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecfa8: fstp dword ptr [esi + 0xa9]
        pc = 0x6ecfae; continue;
      case 0x6ecfae:
        R.eax = (((R.m.u8(((R.edi + 0x31) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ecfae: movsx eax, byte ptr [edi + 0x31]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ecfb2: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecfb6: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.st[0]; // 6ecfba: fadd st(0), st(0)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x1c) | 0)); // 6ecfbc: fadd qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x14) | 0)); // 6ecfc0: fsub dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 6ecfc4: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xb1) | 0) >>> 0, R.st[0]); // 6ecfca: fst dword ptr [esi + 0xb1]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ecfd0: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ecfd6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ecfd8: test ah, 1
        if (R.zf) { pc = 0x6ecfe3; continue; } // 6ecfdb: je 0x6ecfe3
        pc = 0x6ecfdd; continue;
      case 0x6ecfdd:
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.ebp >>> 0)); // 6ecfdd: mov dword ptr [esi + 0xb1], ebp
        pc = 0x6ecfe3; continue;
      case 0x6ecfe3:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6ecfe3: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 6ecfe7: fmul qword ptr [0x968968]
        R.ecx = (((R.m.u8(((R.edi + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ecfed: movsx ecx, byte ptr [edi + 0x32]
        R.m.wf64(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ecff1: fstp qword ptr [esp + 0x5c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ecff5: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ecff9: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.st[0]; // 6ecffd: fadd st(0), st(0)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x1c) | 0)); // 6ecfff: fadd qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x5c) | 0)); // 6ed003: fsub qword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * 0.1; // 6ed007: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xb5) | 0) >>> 0, R.st[0]); // 6ed00d: fst dword ptr [esi + 0xb5]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ed013: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed019: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ed01b: test ah, 1
        if (R.zf) { pc = 0x6ed026; continue; } // 6ed01e: je 0x6ed026
        pc = 0x6ed020; continue;
      case 0x6ed020:
        R.m.w32(((R.esi + 0xb5) | 0) >>> 0, (R.ebp >>> 0)); // 6ed020: mov dword ptr [esi + 0xb5], ebp
        pc = 0x6ed026; continue;
      case 0x6ed026:
        R.fpush(R.f32(((R.esi + 0xb5) | 0))); // 6ed026: fld dword ptr [esi + 0xb5]
        R.fpush(2.200000047683716); // 6ed02c: fld qword ptr [0x96d6d0]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ed032: call 0x945ff0
        R.st[0] = R.st[0] * 0.05; // 6ed037: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 1.0; // 6ed03d: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed043: fstp dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ed047: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 16.0); R.fpop(); // 6ed04b: fcomp qword ptr [0x969508]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6ed051: mov edx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esi + 0xb5) | 0) >>> 0, (R.edx >>> 0)); // 6ed055: mov dword ptr [esi + 0xb5], edx
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed05b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ed05d: test ah, 0x41
        if (!R.zf) { pc = 0x6ed087; continue; } // 6ed060: jne 0x6ed087
        pc = 0x6ed062; continue;
      case 0x6ed062:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 6ed062: cmp ebx, ebp
        if (R.zf) { pc = 0x6ed087; continue; } // 6ed064: je 0x6ed087
        pc = 0x6ed066; continue;
      case 0x6ed066:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ed066: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] - 16.0; // 6ed06a: fsub qword ptr [0x969508]
        R.fpush(1.2); // 6ed070: fld qword ptr [0x968978]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ed076: call 0x945ff0
        R.st[0] = R.st[0] + 16.0; // 6ed07b: fadd qword ptr [0x969508]
        R.m.wf32(((R.esi + 0xb5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed081: fstp dword ptr [esi + 0xb5]
        pc = 0x6ed087; continue;
      case 0x6ed087:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x24, 8); // 6ed087: cmp byte ptr [esp + 0x12], 0x24
        if (R.cLE) { pc = 0x6ed0a5; continue; } // 6ed08c: jle 0x6ed0a5
        pc = 0x6ed08e; continue;
      case 0x6ed08e:
        R.eax = (((R.m.u8(((R.edi + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed08e: movsx eax, byte ptr [edi + 0x33]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ed092: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed096: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.75; // 6ed09a: fmul qword ptr [0x969040]
        pc = 0x6ed15e; continue; // 6ed0a0: jmp 0x6ed15e
      case 0x6ed0a5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed0a5: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed0ab: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed0b7; continue; } // 6ed0ad: je 0x6ed0b7
        pc = 0x6ed0af; continue;
      case 0x6ed0af:
        R.push((R.esi >>> 0)); // 6ed0af: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed0b0: call 0x6c38c0
        pc = 0x6ed0b9; continue; // 6ed0b5: jmp 0x6ed0b9
      case 0x6ed0b7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed0b7: xor eax, eax
        pc = 0x6ed0b9; continue;
      case 0x6ed0b9:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6ed0b9: test al, 0x40
        if (R.zf) { pc = 0x6ed0d1; continue; } // 6ed0bb: je 0x6ed0d1
        pc = 0x6ed0bd; continue;
      case 0x6ed0bd:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ed0bd: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u8(((R.ecx + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed0c0: movsx edx, byte ptr [ecx + 0x33]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed0c4: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed0c8: fild dword ptr [esp + 0x34]
        pc = 0x6ed15e; continue; // 6ed0cc: jmp 0x6ed15e
      case 0x6ed0d1:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed0d1: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed0d7: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed0e3; continue; } // 6ed0d9: je 0x6ed0e3
        pc = 0x6ed0db; continue;
      case 0x6ed0db:
        R.push((R.esi >>> 0)); // 6ed0db: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed0dc: call 0x6c38c0
        pc = 0x6ed0e5; continue; // 6ed0e1: jmp 0x6ed0e5
      case 0x6ed0e3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed0e3: xor eax, eax
        pc = 0x6ed0e5; continue;
      case 0x6ed0e5:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ed0e5: test al, 0x20
        if (R.zf) { pc = 0x6ed100; continue; } // 6ed0e7: je 0x6ed100
        pc = 0x6ed0e9; continue;
      case 0x6ed0e9:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ed0e9: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed0ec: movsx ecx, byte ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ed0f0: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed0f4: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.95; // 6ed0f8: fmul qword ptr [0x9689d0]
        pc = 0x6ed15e; continue; // 6ed0fe: jmp 0x6ed15e
      case 0x6ed100:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed100: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed106: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed112; continue; } // 6ed108: je 0x6ed112
        pc = 0x6ed10a; continue;
      case 0x6ed10a:
        R.push((R.esi >>> 0)); // 6ed10a: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed10b: call 0x6c38c0
        pc = 0x6ed114; continue; // 6ed110: jmp 0x6ed114
      case 0x6ed112:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed112: xor eax, eax
        pc = 0x6ed114; continue;
      case 0x6ed114:
        R.logic(((R.eax >>> 0) & 0xff) & 0x18, 8); // 6ed114: test al, 0x18
        if (R.zf) { pc = 0x6ed149; continue; } // 6ed116: je 0x6ed149
        pc = 0x6ed118; continue;
      case 0x6ed118:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ed118: mov eax, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0x14, 8); // 6ed11b: cmp byte ptr [eax + 0x12], 0x14
        if (!R.zf) { pc = 0x6ed135; continue; } // 6ed11f: jne 0x6ed135
        pc = 0x6ed121; continue;
      case 0x6ed121:
        R.edx = (((R.m.u8(((R.eax + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed121: movsx edx, byte ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed125: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed129: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.85; // 6ed12d: fmul qword ptr [0x969520]
        pc = 0x6ed15e; continue; // 6ed133: jmp 0x6ed15e
      case 0x6ed135:
        R.eax = (((R.m.u8(((R.eax + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed135: movsx eax, byte ptr [eax + 0x33]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ed139: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed13d: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.9; // 6ed141: fmul qword ptr [0x9689d8]
        pc = 0x6ed15e; continue; // 6ed147: jmp 0x6ed15e
      case 0x6ed149:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ed149: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u8(((R.ecx + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed14c: movsx edx, byte ptr [ecx + 0x33]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed150: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed154: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.8; // 6ed158: fmul qword ptr [0x9689b0]
        pc = 0x6ed15e; continue;
      case 0x6ed15e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed15e: mov ecx, dword ptr [esi + 0x19e]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed164: fstp dword ptr [esp + 0x18]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed168: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed174; continue; } // 6ed16a: je 0x6ed174
        pc = 0x6ed16c; continue;
      case 0x6ed16c:
        R.push((R.esi >>> 0)); // 6ed16c: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed16d: call 0x6c38c0
        pc = 0x6ed176; continue; // 6ed172: jmp 0x6ed176
      case 0x6ed174:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed174: xor eax, eax
        pc = 0x6ed176; continue;
      case 0x6ed176:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ed176: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ed17b: test ax, ax
        if (R.zf) { pc = 0x6ed204; continue; } // 6ed17e: je 0x6ed204
        pc = 0x6ed184; continue;
      case 0x6ed184:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed184: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed18a: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed196; continue; } // 6ed18c: je 0x6ed196
        pc = 0x6ed18e; continue;
      case 0x6ed18e:
        R.push((R.esi >>> 0)); // 6ed18e: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed18f: call 0x6c38f0
        pc = 0x6ed198; continue; // 6ed194: jmp 0x6ed198
      case 0x6ed196:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed196: xor eax, eax
        pc = 0x6ed198; continue;
      case 0x6ed198:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ed198: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ed19d: test ax, ax
        if (R.zf) { pc = 0x6ed204; continue; } // 6ed1a0: je 0x6ed204
        pc = 0x6ed1a2; continue;
      case 0x6ed1a2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed1a2: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed1a8: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed1b4; continue; } // 6ed1aa: je 0x6ed1b4
        pc = 0x6ed1ac; continue;
      case 0x6ed1ac:
        R.push((R.esi >>> 0)); // 6ed1ac: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed1ad: call 0x6c38c0
        pc = 0x6ed1b6; continue; // 6ed1b2: jmp 0x6ed1b6
      case 0x6ed1b4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed1b4: xor eax, eax
        pc = 0x6ed1b6; continue;
      case 0x6ed1b6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 6ed1b6: test al, 0x30
        if (R.zf) { pc = 0x6ed1c6; continue; } // 6ed1b8: je 0x6ed1c6
        pc = 0x6ed1ba; continue;
      case 0x6ed1ba:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ed1ba: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.04; // 6ed1be: fmul qword ptr [0x96d6c8]
        pc = 0x6ed200; continue; // 6ed1c4: jmp 0x6ed200
      case 0x6ed1c6:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed1c6: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed1cc: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed1d8; continue; } // 6ed1ce: je 0x6ed1d8
        pc = 0x6ed1d0; continue;
      case 0x6ed1d0:
        R.push((R.esi >>> 0)); // 6ed1d0: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed1d1: call 0x6c38c0
        pc = 0x6ed1da; continue; // 6ed1d6: jmp 0x6ed1da
      case 0x6ed1d8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed1d8: xor eax, eax
        pc = 0x6ed1da; continue;
      case 0x6ed1da:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6ed1da: test al, 8
        if (!R.zf) { pc = 0x6ed1f6; continue; } // 6ed1dc: jne 0x6ed1f6
        pc = 0x6ed1de; continue;
      case 0x6ed1de:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed1de: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed1e4: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed1f0; continue; } // 6ed1e6: je 0x6ed1f0
        pc = 0x6ed1e8; continue;
      case 0x6ed1e8:
        R.push((R.esi >>> 0)); // 6ed1e8: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed1e9: call 0x6c38f0
        pc = 0x6ed1f2; continue; // 6ed1ee: jmp 0x6ed1f2
      case 0x6ed1f0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed1f0: xor eax, eax
        pc = 0x6ed1f2; continue;
      case 0x6ed1f2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6ed1f2: test al, 8
        if (R.zf) { pc = 0x6ed204; continue; } // 6ed1f4: je 0x6ed204
        pc = 0x6ed1f6; continue;
      case 0x6ed1f6:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ed1f6: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.025; // 6ed1fa: fmul qword ptr [0x968fa0]
        pc = 0x6ed200; continue;
      case 0x6ed200:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed200: fstp dword ptr [esp + 0x18]
        pc = 0x6ed204; continue;
      case 0x6ed204:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ed204: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed207: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ed20d: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ed20f: sete al
        R.push((R.eax >>> 0)); // 6ed212: push eax
        R.call(0x6d5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6ed213: call 0x6d5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ed218: test al, al
        if (R.zf) { pc = 0x6ed296; continue; } // 6ed21a: je 0x6ed296
        pc = 0x6ed21c; continue;
      case 0x6ed21c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed21c: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed222: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed22e; continue; } // 6ed224: je 0x6ed22e
        pc = 0x6ed226; continue;
      case 0x6ed226:
        R.push((R.esi >>> 0)); // 6ed226: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed227: call 0x6c38c0
        pc = 0x6ed230; continue; // 6ed22c: jmp 0x6ed230
      case 0x6ed22e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed22e: xor eax, eax
        pc = 0x6ed230; continue;
      case 0x6ed230:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ed230: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ed235: test ax, ax
        if (R.zf) { pc = 0x6ed296; continue; } // 6ed238: je 0x6ed296
        pc = 0x6ed23a; continue;
      case 0x6ed23a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed23a: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed240: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed24c; continue; } // 6ed242: je 0x6ed24c
        pc = 0x6ed244; continue;
      case 0x6ed244:
        R.push((R.esi >>> 0)); // 6ed244: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed245: call 0x6c38f0
        pc = 0x6ed24e; continue; // 6ed24a: jmp 0x6ed24e
      case 0x6ed24c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed24c: xor eax, eax
        pc = 0x6ed24e; continue;
      case 0x6ed24e:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ed24e: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ed253: test ax, ax
        if (R.zf) { pc = 0x6ed296; continue; } // 6ed256: je 0x6ed296
        pc = 0x6ed258; continue;
      case 0x6ed258:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed258: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed25e: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed26a; continue; } // 6ed260: je 0x6ed26a
        pc = 0x6ed262; continue;
      case 0x6ed262:
        R.push((R.esi >>> 0)); // 6ed262: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed263: call 0x6c38c0
        pc = 0x6ed26c; continue; // 6ed268: jmp 0x6ed26c
      case 0x6ed26a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed26a: xor eax, eax
        pc = 0x6ed26c; continue;
      case 0x6ed26c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x60, 8); // 6ed26c: test al, 0x60
        if (!R.zf) { pc = 0x6ed288; continue; } // 6ed26e: jne 0x6ed288
        pc = 0x6ed270; continue;
      case 0x6ed270:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed270: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed276: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed282; continue; } // 6ed278: je 0x6ed282
        pc = 0x6ed27a; continue;
      case 0x6ed27a:
        R.push((R.esi >>> 0)); // 6ed27a: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed27b: call 0x6c38f0
        pc = 0x6ed284; continue; // 6ed280: jmp 0x6ed284
      case 0x6ed282:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed282: xor eax, eax
        pc = 0x6ed284; continue;
      case 0x6ed284:
        R.logic(((R.eax >>> 0) & 0xff) & 0x60, 8); // 6ed284: test al, 0x60
        if (R.zf) { pc = 0x6ed296; continue; } // 6ed286: je 0x6ed296
        pc = 0x6ed288; continue;
      case 0x6ed288:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ed288: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.025; // 6ed28c: fmul qword ptr [0x968fa0]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed292: fstp dword ptr [esp + 0x18]
        pc = 0x6ed296; continue;
      case 0x6ed296:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ed296: mov cl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6ed299: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed29a: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d5af0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed2a0: call 0x6d5af0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ed2a5: test al, al
        if (R.zf) { pc = 0x6ed2e7; continue; } // 6ed2a7: je 0x6ed2e7
        pc = 0x6ed2a9; continue;
      case 0x6ed2a9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed2a9: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed2af: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed2bb; continue; } // 6ed2b1: je 0x6ed2bb
        pc = 0x6ed2b3; continue;
      case 0x6ed2b3:
        R.push((R.esi >>> 0)); // 6ed2b3: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed2b4: call 0x6c38c0
        pc = 0x6ed2bd; continue; // 6ed2b9: jmp 0x6ed2bd
      case 0x6ed2bb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed2bb: xor eax, eax
        pc = 0x6ed2bd; continue;
      case 0x6ed2bd:
        R.logic(((R.eax >>> 0) & 0xff) & 0x78, 8); // 6ed2bd: test al, 0x78
        if (!R.zf) { pc = 0x6ed2d9; continue; } // 6ed2bf: jne 0x6ed2d9
        pc = 0x6ed2c1; continue;
      case 0x6ed2c1:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed2c1: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed2c7: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed2d3; continue; } // 6ed2c9: je 0x6ed2d3
        pc = 0x6ed2cb; continue;
      case 0x6ed2cb:
        R.push((R.esi >>> 0)); // 6ed2cb: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed2cc: call 0x6c38f0
        pc = 0x6ed2d5; continue; // 6ed2d1: jmp 0x6ed2d5
      case 0x6ed2d3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed2d3: xor eax, eax
        pc = 0x6ed2d5; continue;
      case 0x6ed2d5:
        R.logic(((R.eax >>> 0) & 0xff) & 0x78, 8); // 6ed2d5: test al, 0x78
        if (R.zf) { pc = 0x6ed2e7; continue; } // 6ed2d7: je 0x6ed2e7
        pc = 0x6ed2d9; continue;
      case 0x6ed2d9:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ed2d9: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.925; // 6ed2dd: fmul qword ptr [0x96af30]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed2e3: fstp dword ptr [esp + 0x18]
        pc = 0x6ed2e7; continue;
      case 0x6ed2e7:
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ed2e7: movsx edx, word ptr [esi + 0x3b]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ed2eb: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + R.st[0]; // 6ed2ef: fadd st(0), st(0)
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed2f1: mov dword ptr [esp + 0x34], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ed2f5: mov cl, byte ptr [esi + 0x27]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed2f8: fild dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed2fc: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ed302: test cl, cl
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ed304: faddp st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x4c) | 0)); // 6ed306: fsub qword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.1; // 6ed30a: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xb9) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed310: fstp dword ptr [esi + 0xb9]
        if (R.zf) { pc = 0x6ed323; continue; } // 6ed316: je 0x6ed323
        pc = 0x6ed318; continue;
      case 0x6ed318:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ed318: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ed31e: mov eax, dword ptr [eax + 0x20]
        pc = 0x6ed32c; continue; // 6ed321: jmp 0x6ed32c
      case 0x6ed323:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ed323: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ed329: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6ed32c; continue;
      case 0x6ed32c:
        R.push((R.ebp >>> 0)); // 6ed32c: push ebp
        R.push((R.ebp >>> 0)); // 6ed32d: push ebp
        R.push(0x1); // 6ed32e: push 1
        R.push((R.ebp >>> 0)); // 6ed330: push ebp
        R.push((R.eax >>> 0)); // 6ed331: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6ed332: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ed337: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ed33a: test eax, eax
        if (!R.zf) { pc = 0x6ed3a8; continue; } // 6ed33c: jne 0x6ed3a8
        pc = 0x6ed33e; continue;
      case 0x6ed33e:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed33e: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed342: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6ed348: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6ed34b: lea eax, [eax + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6ed34e: shl eax, 4
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x904d) | 0) >>> 0)) | 0; // 6ed351: mov eax, dword ptr [eax + ecx + 0x904d]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6ed358: cmp eax, ebp
        if (R.zf) { pc = 0x6ed3a8; continue; } // 6ed35a: je 0x6ed3a8
        pc = 0x6ed35c; continue;
      case 0x6ed35c:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6ed35c: mov ecx, dword ptr [eax + 0x69]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed35f: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed3a8; continue; } // 6ed361: je 0x6ed3a8
        pc = 0x6ed363; continue;
      case 0x6ed363:
        R.edx = (((R.m.u8(((R.ecx + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed363: movsx edx, byte ptr [ecx + 0xe]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed367: mov dword ptr [esp + 0x34], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ed36b: mov dl, byte ptr [ecx + 0x21]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed36e: fild dword ptr [esp + 0x34]
        R.eax = ((R.ecx >>> 0)) | 0; // 6ed372: mov eax, ecx
        R.push((R.edx >>> 0)); // 6ed374: push edx
        R.push((R.eax >>> 0)); // 6ed375: push eax
        R.st[0] = R.st[0] * 0.019999999552965164; // 6ed376: fmul dword ptr [0x96d6c4]
        R.st[0] = R.st[0] + 0.10000000149011612; // 6ed37c: fadd dword ptr [0x96a340]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed382: fstp dword ptr [esp + 0x24]
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 6ed386: call 0x544410
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ed38b: movsx ecx, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ed38e: add esp, 8
        R.ecx = (R.sub((R.ecx >>> 0), 0xd, 32)) | 0; // 6ed391: sub ecx, 0xd
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ed394: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed398: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6ed39c: fmul dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xb9) | 0)); // 6ed3a0: fadd dword ptr [esi + 0xb9]
        pc = 0x6ed3b4; continue; // 6ed3a6: jmp 0x6ed3b4
      case 0x6ed3a8:
        R.fpush(R.f32(((R.esi + 0xb9) | 0))); // 6ed3a8: fld dword ptr [esi + 0xb9]
        R.st[0] = R.st[0] + 0.125; // 6ed3ae: fadd qword ptr [0x968fd0]
        pc = 0x6ed3b4; continue;
      case 0x6ed3b4:
        R.m.wf32(((R.esi + 0xb9) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed3b4: fstp dword ptr [esi + 0xb9]
        R.fpush(R.f32(((R.esi + 0xb9) | 0))); // 6ed3ba: fld dword ptr [esi + 0xb9]
        R.st[0] = R.st[0] * 0.6499999761581421; // 6ed3c0: fmul dword ptr [0x96d320]
        R.st[0] = R.st[0] + 7.0; // 6ed3c6: fadd dword ptr [0x96d6c0]
        R.m.wf32(((R.esi + 0xb9) | 0) >>> 0, R.st[0]); // 6ed3cc: fst dword ptr [esi + 0xb9]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ed3d2: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed3d8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ed3da: test ah, 1
        if (R.zf) { pc = 0x6ed3e5; continue; } // 6ed3dd: je 0x6ed3e5
        pc = 0x6ed3df; continue;
      case 0x6ed3df:
        R.m.w32(((R.esi + 0xb9) | 0) >>> 0, (R.ebp >>> 0)); // 6ed3df: mov dword ptr [esi + 0xb9], ebp
        pc = 0x6ed3e5; continue;
      case 0x6ed3e5:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ed3e5: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ed3e8: movsx edx, word ptr [esi + 0x3b]
        R.eax = (((R.m.u8(((R.ecx + 0x35) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed3ec: movsx eax, byte ptr [ecx + 0x35]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed3f0: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed3f4: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ed3f8: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed3fc: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.st[0]; // 6ed400: fadd st(0), st(0)
        R.st[0] = R.st[0] + R.st[1]; // 6ed402: fadd st(1)
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x14) | 0)); // 6ed404: fsub dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 6ed408: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xbd) | 0) >>> 0, R.st[0]); // 6ed40e: fst dword ptr [esi + 0xbd]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ed414: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed41a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ed41c: test ah, 1
        if (R.zf) { pc = 0x6ed427; continue; } // 6ed41f: je 0x6ed427
        pc = 0x6ed421; continue;
      case 0x6ed421:
        R.m.w32(((R.esi + 0xbd) | 0) >>> 0, (R.ebp >>> 0)); // 6ed421: mov dword ptr [esi + 0xbd], ebp
        pc = 0x6ed427; continue;
      case 0x6ed427:
        R.ecx = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed427: movsx ecx, byte ptr [ecx + 0x37]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ed42b: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed42f: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.st[0]; // 6ed433: fadd st(0), st(0)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ed435: faddp st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x54) | 0)); // 6ed437: fsub qword ptr [esp + 0x54]
        R.st[0] = R.st[0] * 0.1; // 6ed43b: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xc5) | 0) >>> 0, R.st[0]); // 6ed441: fst dword ptr [esi + 0xc5]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ed447: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed44d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ed44f: test ah, 1
        if (R.zf) { pc = 0x6ed45a; continue; } // 6ed452: je 0x6ed45a
        pc = 0x6ed454; continue;
      case 0x6ed454:
        R.m.w32(((R.esi + 0xc5) | 0) >>> 0, (R.ebp >>> 0)); // 6ed454: mov dword ptr [esi + 0xc5], ebp
        pc = 0x6ed45a; continue;
      case 0x6ed45a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ed45a: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed45d: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ed463: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ed465: sete dl
        R.push((R.edx >>> 0)); // 6ed468: push edx
        R.call(0x6d5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6ed469: call 0x6d5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ed46e: test al, al
        if (R.zf) { pc = 0x6ed4f0; continue; } // 6ed470: je 0x6ed4f0
        pc = 0x6ed472; continue;
      case 0x6ed472:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed472: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed478: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed484; continue; } // 6ed47a: je 0x6ed484
        pc = 0x6ed47c; continue;
      case 0x6ed47c:
        R.push((R.esi >>> 0)); // 6ed47c: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed47d: call 0x6c38c0
        pc = 0x6ed486; continue; // 6ed482: jmp 0x6ed486
      case 0x6ed484:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed484: xor eax, eax
        pc = 0x6ed486; continue;
      case 0x6ed486:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ed486: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ed48b: test ax, ax
        if (R.zf) { pc = 0x6ed4f0; continue; } // 6ed48e: je 0x6ed4f0
        pc = 0x6ed490; continue;
      case 0x6ed490:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed490: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed496: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed4a2; continue; } // 6ed498: je 0x6ed4a2
        pc = 0x6ed49a; continue;
      case 0x6ed49a:
        R.push((R.esi >>> 0)); // 6ed49a: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed49b: call 0x6c38f0
        pc = 0x6ed4a4; continue; // 6ed4a0: jmp 0x6ed4a4
      case 0x6ed4a2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed4a2: xor eax, eax
        pc = 0x6ed4a4; continue;
      case 0x6ed4a4:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ed4a4: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ed4a9: test ax, ax
        if (R.zf) { pc = 0x6ed4f0; continue; } // 6ed4ac: je 0x6ed4f0
        pc = 0x6ed4ae; continue;
      case 0x6ed4ae:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed4ae: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed4b4: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed4c0; continue; } // 6ed4b6: je 0x6ed4c0
        pc = 0x6ed4b8; continue;
      case 0x6ed4b8:
        R.push((R.esi >>> 0)); // 6ed4b8: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed4b9: call 0x6c38c0
        pc = 0x6ed4c2; continue; // 6ed4be: jmp 0x6ed4c2
      case 0x6ed4c0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed4c0: xor eax, eax
        pc = 0x6ed4c2; continue;
      case 0x6ed4c2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x60, 8); // 6ed4c2: test al, 0x60
        if (!R.zf) { pc = 0x6ed4de; continue; } // 6ed4c4: jne 0x6ed4de
        pc = 0x6ed4c6; continue;
      case 0x6ed4c6:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed4c6: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed4cc: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed4d8; continue; } // 6ed4ce: je 0x6ed4d8
        pc = 0x6ed4d0; continue;
      case 0x6ed4d0:
        R.push((R.esi >>> 0)); // 6ed4d0: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed4d1: call 0x6c38f0
        pc = 0x6ed4da; continue; // 6ed4d6: jmp 0x6ed4da
      case 0x6ed4d8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed4d8: xor eax, eax
        pc = 0x6ed4da; continue;
      case 0x6ed4da:
        R.logic(((R.eax >>> 0) & 0xff) & 0x60, 8); // 6ed4da: test al, 0x60
        if (R.zf) { pc = 0x6ed4f0; continue; } // 6ed4dc: je 0x6ed4f0
        pc = 0x6ed4de; continue;
      case 0x6ed4de:
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6ed4de: fld dword ptr [esi + 0xc5]
        R.st[0] = R.st[0] * 1.0125; // 6ed4e4: fmul qword ptr [0x96d6b8]
        R.m.wf32(((R.esi + 0xc5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed4ea: fstp dword ptr [esi + 0xc5]
        pc = 0x6ed4f0; continue;
      case 0x6ed4f0:
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6ed4f0: fld dword ptr [esi + 0xc5]
        R.fcom(R.st[0], 18.0); R.fpop(); // 6ed4f6: fcomp qword ptr [0x969550]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed4fc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ed4fe: test ah, 0x41
        if (!R.zf) { pc = 0x6ed52a; continue; } // 6ed501: jne 0x6ed52a
        pc = 0x6ed503; continue;
      case 0x6ed503:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 6ed503: cmp ebx, ebp
        if (R.zf) { pc = 0x6ed52a; continue; } // 6ed505: je 0x6ed52a
        pc = 0x6ed507; continue;
      case 0x6ed507:
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6ed507: fld dword ptr [esi + 0xc5]
        R.st[0] = R.st[0] - 18.0; // 6ed50d: fsub qword ptr [0x969550]
        R.fpush(1.25); // 6ed513: fld qword ptr [0x968928]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ed519: call 0x945ff0
        R.st[0] = R.st[0] + 18.0; // 6ed51e: fadd qword ptr [0x969550]
        R.m.wf32(((R.esi + 0xc5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed524: fstp dword ptr [esi + 0xc5]
        pc = 0x6ed52a; continue;
      case 0x6ed52a:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ed52a: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ed52d: movsx edx, word ptr [esi + 0x3b]
        R.eax = (((R.m.u8(((R.ecx + 0x38) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed531: movsx eax, byte ptr [ecx + 0x38]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ed535: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed539: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed53d: mov dword ptr [esp + 0x34], edx
        R.st[0] = R.st[0] + R.st[0]; // 6ed541: fadd st(0), st(0)
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed543: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ed547: faddp st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x5c) | 0)); // 6ed549: fsub qword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * 0.1; // 6ed54d: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xc9) | 0) >>> 0, R.st[0]); // 6ed553: fst dword ptr [esi + 0xc9]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ed559: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed55f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ed561: test ah, 1
        if (R.zf) { pc = 0x6ed56c; continue; } // 6ed564: je 0x6ed56c
        pc = 0x6ed566; continue;
      case 0x6ed566:
        R.m.w32(((R.esi + 0xc9) | 0) >>> 0, (R.ebp >>> 0)); // 6ed566: mov dword ptr [esi + 0xc9], ebp
        pc = 0x6ed56c; continue;
      case 0x6ed56c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ed56c: mov bl, byte ptr [esp + 0x12]
        R.sub(((R.ebx >>> 0) & 0xff), 0x24, 8); // 6ed570: cmp bl, 0x24
        if (R.cLE) { pc = 0x6ed589; continue; } // 6ed573: jle 0x6ed589
        pc = 0x6ed575; continue;
      case 0x6ed575:
        R.eax = (((R.m.u8(((R.ecx + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed575: movsx eax, byte ptr [ecx + 0x39]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ed579: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed57d: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.75; // 6ed581: fmul qword ptr [0x969040]
        pc = 0x6ed595; continue; // 6ed587: jmp 0x6ed595
      case 0x6ed589:
        R.ecx = (((R.m.u8(((R.ecx + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed589: movsx ecx, byte ptr [ecx + 0x39]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ed58d: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed591: fild dword ptr [esp + 0x34]
        pc = 0x6ed595; continue;
      case 0x6ed595:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed595: mov ecx, dword ptr [esi + 0x19e]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed59b: fstp dword ptr [esp + 0x1c]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed59f: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed5ab; continue; } // 6ed5a1: je 0x6ed5ab
        pc = 0x6ed5a3; continue;
      case 0x6ed5a3:
        R.push((R.esi >>> 0)); // 6ed5a3: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed5a4: call 0x6c38c0
        pc = 0x6ed5ad; continue; // 6ed5a9: jmp 0x6ed5ad
      case 0x6ed5ab:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed5ab: xor eax, eax
        pc = 0x6ed5ad; continue;
      case 0x6ed5ad:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ed5ad: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ed5b2: test ax, ax
        if (R.zf) { pc = 0x6ed663; continue; } // 6ed5b5: je 0x6ed663
        pc = 0x6ed5bb; continue;
      case 0x6ed5bb:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed5bb: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed5c1: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed5cd; continue; } // 6ed5c3: je 0x6ed5cd
        pc = 0x6ed5c5; continue;
      case 0x6ed5c5:
        R.push((R.esi >>> 0)); // 6ed5c5: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed5c6: call 0x6c38f0
        pc = 0x6ed5cf; continue; // 6ed5cb: jmp 0x6ed5cf
      case 0x6ed5cd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed5cd: xor eax, eax
        pc = 0x6ed5cf; continue;
      case 0x6ed5cf:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6ed5cf: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ed5d4: test ax, ax
        if (R.zf) { pc = 0x6ed663; continue; } // 6ed5d7: je 0x6ed663
        pc = 0x6ed5dd; continue;
      case 0x6ed5dd:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed5dd: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed5e3: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed5ef; continue; } // 6ed5e5: je 0x6ed5ef
        pc = 0x6ed5e7; continue;
      case 0x6ed5e7:
        R.push((R.esi >>> 0)); // 6ed5e7: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed5e8: call 0x6c38c0
        pc = 0x6ed5f1; continue; // 6ed5ed: jmp 0x6ed5f1
      case 0x6ed5ef:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed5ef: xor eax, eax
        pc = 0x6ed5f1; continue;
      case 0x6ed5f1:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6ed5f1: test al, 4
        if (R.zf) { pc = 0x6ed601; continue; } // 6ed5f3: je 0x6ed601
        pc = 0x6ed5f5; continue;
      case 0x6ed5f5:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ed5f5: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.04; // 6ed5f9: fmul qword ptr [0x96d6c8]
        pc = 0x6ed65f; continue; // 6ed5ff: jmp 0x6ed65f
      case 0x6ed601:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed601: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed607: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed613; continue; } // 6ed609: je 0x6ed613
        pc = 0x6ed60b; continue;
      case 0x6ed60b:
        R.push((R.esi >>> 0)); // 6ed60b: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed60c: call 0x6c38c0
        pc = 0x6ed615; continue; // 6ed611: jmp 0x6ed615
      case 0x6ed613:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed613: xor eax, eax
        pc = 0x6ed615; continue;
      case 0x6ed615:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6ed615: test al, 8
        if (R.zf) { pc = 0x6ed625; continue; } // 6ed617: je 0x6ed625
        pc = 0x6ed619; continue;
      case 0x6ed619:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ed619: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.0325; // 6ed61d: fmul qword ptr [0x96d6b0]
        pc = 0x6ed65f; continue; // 6ed623: jmp 0x6ed65f
      case 0x6ed625:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed625: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed62b: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed637; continue; } // 6ed62d: je 0x6ed637
        pc = 0x6ed62f; continue;
      case 0x6ed62f:
        R.push((R.esi >>> 0)); // 6ed62f: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed630: call 0x6c38c0
        pc = 0x6ed639; continue; // 6ed635: jmp 0x6ed639
      case 0x6ed637:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed637: xor eax, eax
        pc = 0x6ed639; continue;
      case 0x6ed639:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6ed639: test al, 0x10
        if (!R.zf) { pc = 0x6ed655; continue; } // 6ed63b: jne 0x6ed655
        pc = 0x6ed63d; continue;
      case 0x6ed63d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed63d: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed643: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed64f; continue; } // 6ed645: je 0x6ed64f
        pc = 0x6ed647; continue;
      case 0x6ed647:
        R.push((R.esi >>> 0)); // 6ed647: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed648: call 0x6c38f0
        pc = 0x6ed651; continue; // 6ed64d: jmp 0x6ed651
      case 0x6ed64f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed64f: xor eax, eax
        pc = 0x6ed651; continue;
      case 0x6ed651:
        R.logic(((R.eax >>> 0) & 0xff) & 0xc, 8); // 6ed651: test al, 0xc
        if (R.zf) { pc = 0x6ed663; continue; } // 6ed653: je 0x6ed663
        pc = 0x6ed655; continue;
      case 0x6ed655:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ed655: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.025; // 6ed659: fmul qword ptr [0x968fa0]
        pc = 0x6ed65f; continue;
      case 0x6ed65f:
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed65f: fstp dword ptr [esp + 0x1c]
        pc = 0x6ed663; continue;
      case 0x6ed663:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed663: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed669: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed6a8; continue; } // 6ed66b: je 0x6ed6a8
        pc = 0x6ed66d; continue;
      case 0x6ed66d:
        R.push((R.esi >>> 0)); // 6ed66d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed66e: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ed673: cmp ax, 1
        if (!R.zf) { pc = 0x6ed6a8; continue; } // 6ed677: jne 0x6ed6a8
        pc = 0x6ed679; continue;
      case 0x6ed679:
        R.sub(((R.ebx >>> 0) & 0xff), 0x15, 8); // 6ed679: cmp bl, 0x15
        if (R.cL) { pc = 0x6ed69a; continue; } // 6ed67c: jl 0x6ed69a
        pc = 0x6ed67e; continue;
      case 0x6ed67e:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ed67e: mov edx, dword ptr [esi + 0x6d]
        R.sub(R.m.u16(((R.edx + 0xd) | 0) >>> 0), 0xea6, 16); // 6ed681: cmp word ptr [edx + 0xd], 0xea6
        if (R.cL) { pc = 0x6ed69a; continue; } // 6ed687: jl 0x6ed69a
        pc = 0x6ed689; continue;
      case 0x6ed689:
        R.sub(((R.ebx >>> 0) & 0xff), 0x17, 8); // 6ed689: cmp bl, 0x17
        if (!R.cL) { pc = 0x6ed6a8; continue; } // 6ed68c: jge 0x6ed6a8
        pc = 0x6ed68e; continue;
      case 0x6ed68e:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ed68e: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.975; // 6ed692: fmul qword ptr [0x96a6d8]
        pc = 0x6ed6a4; continue; // 6ed698: jmp 0x6ed6a4
      case 0x6ed69a:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ed69a: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.925; // 6ed69e: fmul qword ptr [0x96af30]
        pc = 0x6ed6a4; continue;
      case 0x6ed6a4:
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed6a4: fstp dword ptr [esp + 0x1c]
        pc = 0x6ed6a8; continue;
      case 0x6ed6a8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed6a8: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed6ae: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed6ba; continue; } // 6ed6b0: je 0x6ed6ba
        pc = 0x6ed6b2; continue;
      case 0x6ed6b2:
        R.push((R.esi >>> 0)); // 6ed6b2: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed6b3: call 0x6c38c0
        pc = 0x6ed6bc; continue; // 6ed6b8: jmp 0x6ed6bc
      case 0x6ed6ba:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed6ba: xor eax, eax
        pc = 0x6ed6bc; continue;
      case 0x6ed6bc:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6ed6bc: test al, 4
        if (!R.zf) { pc = 0x6ed6dc; continue; } // 6ed6be: jne 0x6ed6dc
        pc = 0x6ed6c0; continue;
      case 0x6ed6c0:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed6c0: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed6c6: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed6d2; continue; } // 6ed6c8: je 0x6ed6d2
        pc = 0x6ed6ca; continue;
      case 0x6ed6ca:
        R.push((R.esi >>> 0)); // 6ed6ca: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed6cb: call 0x6c38f0
        pc = 0x6ed6d4; continue; // 6ed6d0: jmp 0x6ed6d4
      case 0x6ed6d2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed6d2: xor eax, eax
        pc = 0x6ed6d4; continue;
      case 0x6ed6d4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6ed6d4: test al, 4
        if (R.zf) { pc = 0x6ed7c8; continue; } // 6ed6d6: je 0x6ed7c8
        pc = 0x6ed6dc; continue;
      case 0x6ed6dc:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed6dc: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed6e2: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed6f0; continue; } // 6ed6e4: je 0x6ed6f0
        pc = 0x6ed6e6; continue;
      case 0x6ed6e6:
        R.push((R.esi >>> 0)); // 6ed6e6: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed6e7: call 0x6c38f0
        R.edi = ((R.eax >>> 0)) | 0; // 6ed6ec: mov edi, eax
        pc = 0x6ed6f2; continue; // 6ed6ee: jmp 0x6ed6f2
      case 0x6ed6f0:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6ed6f0: xor edi, edi
        pc = 0x6ed6f2; continue;
      case 0x6ed6f2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed6f2: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed6f8: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed704; continue; } // 6ed6fa: je 0x6ed704
        pc = 0x6ed6fc; continue;
      case 0x6ed6fc:
        R.push((R.esi >>> 0)); // 6ed6fc: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed6fd: call 0x6c38c0
        pc = 0x6ed706; continue; // 6ed702: jmp 0x6ed706
      case 0x6ed704:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed704: xor eax, eax
        pc = 0x6ed706; continue;
      case 0x6ed706:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6ed706: cmp di, ax
        if (R.zf) { pc = 0x6ed7c8; continue; } // 6ed709: je 0x6ed7c8
        pc = 0x6ed70f; continue;
      case 0x6ed70f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed70f: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed715: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed721; continue; } // 6ed717: je 0x6ed721
        pc = 0x6ed719; continue;
      case 0x6ed719:
        R.push((R.esi >>> 0)); // 6ed719: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed71a: call 0x6c38c0
        pc = 0x6ed723; continue; // 6ed71f: jmp 0x6ed723
      case 0x6ed721:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed721: xor eax, eax
        pc = 0x6ed723; continue;
      case 0x6ed723:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6ed723: test al, 1
        if (R.zf) { pc = 0x6ed72b; continue; } // 6ed725: je 0x6ed72b
        pc = 0x6ed727; continue;
      case 0x6ed727:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ed727: xor bl, bl
        pc = 0x6ed757; continue; // 6ed729: jmp 0x6ed757
      case 0x6ed72b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6ed72b: test al, 4
        if (R.zf) { pc = 0x6ed733; continue; } // 6ed72d: je 0x6ed733
        pc = 0x6ed72f; continue;
      case 0x6ed72f:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ed72f: mov bl, 1
        pc = 0x6ed757; continue; // 6ed731: jmp 0x6ed757
      case 0x6ed733:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6ed733: test al, 8
        if (R.zf) { pc = 0x6ed73b; continue; } // 6ed735: je 0x6ed73b
        pc = 0x6ed737; continue;
      case 0x6ed737:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6ed737: mov bl, 2
        pc = 0x6ed757; continue; // 6ed739: jmp 0x6ed757
      case 0x6ed73b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6ed73b: test al, 0x10
        if (R.zf) { pc = 0x6ed743; continue; } // 6ed73d: je 0x6ed743
        pc = 0x6ed73f; continue;
      case 0x6ed73f:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 6ed73f: mov bl, 3
        pc = 0x6ed757; continue; // 6ed741: jmp 0x6ed757
      case 0x6ed743:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ed743: test al, 0x20
        if (R.zf) { pc = 0x6ed74b; continue; } // 6ed745: je 0x6ed74b
        pc = 0x6ed747; continue;
      case 0x6ed747:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6ed747: mov bl, 4
        pc = 0x6ed757; continue; // 6ed749: jmp 0x6ed757
      case 0x6ed74b:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 6ed74b: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ed74d: neg al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6ed74f: sbb al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8)) & 0xff) << 0)) | 0; // 6ed751: and al, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6ed753: add al, 3
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6ed755: mov bl, al
        pc = 0x6ed757; continue;
      case 0x6ed757:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed757: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed75d: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed769; continue; } // 6ed75f: je 0x6ed769
        pc = 0x6ed761; continue;
      case 0x6ed761:
        R.push((R.esi >>> 0)); // 6ed761: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed762: call 0x6c38f0
        pc = 0x6ed76b; continue; // 6ed767: jmp 0x6ed76b
      case 0x6ed769:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ed769: xor eax, eax
        pc = 0x6ed76b; continue;
      case 0x6ed76b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6ed76b: test al, 1
        if (R.zf) { pc = 0x6ed773; continue; } // 6ed76d: je 0x6ed773
        pc = 0x6ed76f; continue;
      case 0x6ed76f:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ed76f: xor al, al
        pc = 0x6ed79d; continue; // 6ed771: jmp 0x6ed79d
      case 0x6ed773:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6ed773: test al, 4
        if (R.zf) { pc = 0x6ed77b; continue; } // 6ed775: je 0x6ed77b
        pc = 0x6ed777; continue;
      case 0x6ed777:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6ed777: mov al, 1
        pc = 0x6ed79d; continue; // 6ed779: jmp 0x6ed79d
      case 0x6ed77b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6ed77b: test al, 8
        if (R.zf) { pc = 0x6ed783; continue; } // 6ed77d: je 0x6ed783
        pc = 0x6ed77f; continue;
      case 0x6ed77f:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6ed77f: mov al, 2
        pc = 0x6ed79d; continue; // 6ed781: jmp 0x6ed79d
      case 0x6ed783:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6ed783: test al, 0x10
        if (R.zf) { pc = 0x6ed78b; continue; } // 6ed785: je 0x6ed78b
        pc = 0x6ed787; continue;
      case 0x6ed787:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 6ed787: mov al, 3
        pc = 0x6ed79d; continue; // 6ed789: jmp 0x6ed79d
      case 0x6ed78b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ed78b: test al, 0x20
        if (R.zf) { pc = 0x6ed793; continue; } // 6ed78d: je 0x6ed793
        pc = 0x6ed78f; continue;
      case 0x6ed78f:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6ed78f: mov al, 4
        pc = 0x6ed79d; continue; // 6ed791: jmp 0x6ed79d
      case 0x6ed793:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 6ed793: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ed795: neg al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6ed797: sbb al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8)) & 0xff) << 0)) | 0; // 6ed799: and al, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6ed79b: add al, 3
        pc = 0x6ed79d; continue;
      case 0x6ed79d:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ed79d: movsx ecx, al
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ed7a0: fld dword ptr [esp + 0x1c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ed7a4: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ed7a7: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6ed7a9: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ed7aa: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ed7ac: sub eax, edx
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6ed7ae: cmp al, 1
        if (R.cLE) { pc = 0x6ed7ba; continue; } // 6ed7b0: jle 0x6ed7ba
        pc = 0x6ed7b2; continue;
      case 0x6ed7b2:
        R.st[0] = R.st[0] * 0.875; // 6ed7b2: fmul qword ptr [0x96a678]
        pc = 0x6ed7c0; continue; // 6ed7b8: jmp 0x6ed7c0
      case 0x6ed7ba:
        R.st[0] = R.st[0] * 0.95; // 6ed7ba: fmul qword ptr [0x9689d0]
        pc = 0x6ed7c0; continue;
      case 0x6ed7c0:
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed7c0: fstp dword ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ed7c4: mov bl, byte ptr [esp + 0x12]
        pc = 0x6ed7c8; continue;
      case 0x6ed7c8:
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ed7c8: movsx edx, word ptr [esi + 0x3b]
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ed7cc: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.st[0]; // 6ed7d0: fadd st(0), st(0)
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed7d2: mov dword ptr [esp + 0x34], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ed7d6: mov cl, byte ptr [esi + 0x27]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed7d9: fild dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed7dd: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ed7e3: test cl, cl
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ed7e5: faddp st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x3c) | 0)); // 6ed7e7: fsub qword ptr [esp + 0x3c]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x28) | 0)); // 6ed7eb: fadd dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.1; // 6ed7ef: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xcd) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed7f5: fstp dword ptr [esi + 0xcd]
        if (R.zf) { pc = 0x6ed808; continue; } // 6ed7fb: je 0x6ed808
        pc = 0x6ed7fd; continue;
      case 0x6ed7fd:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ed7fd: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ed803: mov eax, dword ptr [eax + 0x20]
        pc = 0x6ed811; continue; // 6ed806: jmp 0x6ed811
      case 0x6ed808:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ed808: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ed80e: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6ed811; continue;
      case 0x6ed811:
        R.push((R.ebp >>> 0)); // 6ed811: push ebp
        R.push((R.ebp >>> 0)); // 6ed812: push ebp
        R.push(0x1); // 6ed813: push 1
        R.push((R.ebp >>> 0)); // 6ed815: push ebp
        R.push((R.eax >>> 0)); // 6ed816: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6ed817: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ed81c: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ed81f: test eax, eax
        if (!R.zf) { pc = 0x6ed88d; continue; } // 6ed821: jne 0x6ed88d
        pc = 0x6ed823; continue;
      case 0x6ed823:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed823: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed827: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6ed82d: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6ed830: lea eax, [eax + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6ed833: shl eax, 4
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x904d) | 0) >>> 0)) | 0; // 6ed836: mov eax, dword ptr [eax + ecx + 0x904d]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6ed83d: cmp eax, ebp
        if (R.zf) { pc = 0x6ed88d; continue; } // 6ed83f: je 0x6ed88d
        pc = 0x6ed841; continue;
      case 0x6ed841:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6ed841: mov ecx, dword ptr [eax + 0x69]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed844: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed88d; continue; } // 6ed846: je 0x6ed88d
        pc = 0x6ed848; continue;
      case 0x6ed848:
        R.edx = (((R.m.u8(((R.ecx + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed848: movsx edx, byte ptr [ecx + 0xe]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed84c: mov dword ptr [esp + 0x34], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ed850: mov dl, byte ptr [ecx + 0x21]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed853: fild dword ptr [esp + 0x34]
        R.eax = ((R.ecx >>> 0)) | 0; // 6ed857: mov eax, ecx
        R.push((R.edx >>> 0)); // 6ed859: push edx
        R.push((R.eax >>> 0)); // 6ed85a: push eax
        R.st[0] = R.st[0] * 0.019999999552965164; // 6ed85b: fmul dword ptr [0x96d6c4]
        R.st[0] = 0.5 - R.st[0]; // 6ed861: fsubr dword ptr [0x968f18]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed867: fstp dword ptr [esp + 0x30]
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 6ed86b: call 0x544410
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ed870: movsx ecx, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ed873: add esp, 8
        R.ecx = (R.sub((R.ecx >>> 0), 0xd, 32)) | 0; // 6ed876: sub ecx, 0xd
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ed879: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed87d: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x28) | 0)); // 6ed881: fmul dword ptr [esp + 0x28]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xcd) | 0)); // 6ed885: fadd dword ptr [esi + 0xcd]
        pc = 0x6ed899; continue; // 6ed88b: jmp 0x6ed899
      case 0x6ed88d:
        R.fpush(R.f32(((R.esi + 0xcd) | 0))); // 6ed88d: fld dword ptr [esi + 0xcd]
        R.st[0] = R.st[0] + 0.125; // 6ed893: fadd qword ptr [0x968fd0]
        pc = 0x6ed899; continue;
      case 0x6ed899:
        R.m.wf32(((R.esi + 0xcd) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed899: fstp dword ptr [esi + 0xcd]
        R.fpush(R.f32(((R.esi + 0xcd) | 0))); // 6ed89f: fld dword ptr [esi + 0xcd]
        R.fpush(2.200000047683716); // 6ed8a5: fld qword ptr [0x96d6d0]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ed8ab: call 0x945ff0
        R.st[0] = R.st[0] * 0.05; // 6ed8b0: fmul qword ptr [0x967888]
        R.st[0] = R.st[0] + 1.0; // 6ed8b6: fadd qword ptr [0x967890]
        R.m.wf32(((R.esi + 0xcd) | 0) >>> 0, R.st[0]); // 6ed8bc: fst dword ptr [esi + 0xcd]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ed8c2: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed8c8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ed8ca: test ah, 1
        if (R.zf) { pc = 0x6ed8d5; continue; } // 6ed8cd: je 0x6ed8d5
        pc = 0x6ed8cf; continue;
      case 0x6ed8cf:
        R.m.w32(((R.esi + 0xcd) | 0) >>> 0, (R.ebp >>> 0)); // 6ed8cf: mov dword ptr [esi + 0xcd], ebp
        pc = 0x6ed8d5; continue;
      case 0x6ed8d5:
        R.fpush(R.f32(((R.esi + 0xcd) | 0))); // 6ed8d5: fld dword ptr [esi + 0xcd]
        R.fcom(R.st[0], 16.0); R.fpop(); // 6ed8db: fcomp qword ptr [0x969508]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed8e1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ed8e3: test ah, 0x41
        if (!R.zf) { pc = 0x6ed927; continue; } // 6ed8e6: jne 0x6ed927
        pc = 0x6ed8e8; continue;
      case 0x6ed8e8:
        R.sub(R.m.u32(((R.esp + 0x30) | 0) >>> 0), (R.ebp >>> 0), 32); // 6ed8e8: cmp dword ptr [esp + 0x30], ebp
        if (R.zf) { pc = 0x6ed927; continue; } // 6ed8ec: je 0x6ed927
        pc = 0x6ed8ee; continue;
      case 0x6ed8ee:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ed8ee: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6ed8f4: cmp ecx, ebp
        if (R.zf) { pc = 0x6ed904; continue; } // 6ed8f6: je 0x6ed904
        pc = 0x6ed8f8; continue;
      case 0x6ed8f8:
        R.push((R.esi >>> 0)); // 6ed8f8: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ed8f9: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ed8fe: cmp ax, 1
        if (R.zf) { pc = 0x6ed927; continue; } // 6ed902: je 0x6ed927
        pc = 0x6ed904; continue;
      case 0x6ed904:
        R.fpush(R.f32(((R.esi + 0xcd) | 0))); // 6ed904: fld dword ptr [esi + 0xcd]
        R.st[0] = R.st[0] - 16.0; // 6ed90a: fsub qword ptr [0x969508]
        R.fpush(1.2); // 6ed910: fld qword ptr [0x968978]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ed916: call 0x945ff0
        R.st[0] = R.st[0] + 16.0; // 6ed91b: fadd qword ptr [0x969508]
        R.m.wf32(((R.esi + 0xcd) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed921: fstp dword ptr [esi + 0xcd]
        pc = 0x6ed927; continue;
      case 0x6ed927:
        R.sub(((R.ebx >>> 0) & 0xff), 0x27, 8); // 6ed927: cmp bl, 0x27
        if (R.cLE) { pc = 0x6ed943; continue; } // 6ed92a: jle 0x6ed943
        pc = 0x6ed92c; continue;
      case 0x6ed92c:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ed92c: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed92f: movsx edx, byte ptr [ecx + 0x3a]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed933: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed937: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.8; // 6ed93b: fmul qword ptr [0x9689b0]
        pc = 0x6ed96b; continue; // 6ed941: jmp 0x6ed96b
      case 0x6ed943:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ed943: mov ecx, dword ptr [esi + 0x6d]
        R.sub(((R.ebx >>> 0) & 0xff), 0x25, 8); // 6ed946: cmp bl, 0x25
        if (R.cLE) { pc = 0x6ed95f; continue; } // 6ed949: jle 0x6ed95f
        pc = 0x6ed94b; continue;
      case 0x6ed94b:
        R.eax = (((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed94b: movsx eax, byte ptr [ecx + 0x3a]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ed94f: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed953: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.9; // 6ed957: fmul qword ptr [0x9689d8]
        pc = 0x6ed96b; continue; // 6ed95d: jmp 0x6ed96b
      case 0x6ed95f:
        R.edx = (((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed95f: movsx edx, byte ptr [ecx + 0x3a]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed963: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed967: fild dword ptr [esp + 0x34]
        pc = 0x6ed96b; continue;
      case 0x6ed96b:
        R.eax = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ed96b: movsx eax, word ptr [esi + 0x3b]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6ed96f: fstp dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ed973: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed977: fild dword ptr [esp + 0x34]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6ed97b: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] + R.st[0]; // 6ed97f: fadd st(0), st(0)
        R.st[0] = R.st[0] + R.st[1]; // 6ed981: fadd st(1)
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x14) | 0)); // 6ed983: fsub dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 6ed987: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xd1) | 0) >>> 0, R.st[0]); // 6ed98d: fst dword ptr [esi + 0xd1]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ed993: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed999: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ed99b: test ah, 1
        if (R.zf) { pc = 0x6ed9a6; continue; } // 6ed99e: je 0x6ed9a6
        pc = 0x6ed9a0; continue;
      case 0x6ed9a0:
        R.m.w32(((R.esi + 0xd1) | 0) >>> 0, (R.ebp >>> 0)); // 6ed9a0: mov dword ptr [esi + 0xd1], ebp
        pc = 0x6ed9a6; continue;
      case 0x6ed9a6:
        R.edx = (((R.m.u8(((R.ecx + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed9a6: movsx edx, byte ptr [ecx + 0x3e]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ed9aa: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed9ae: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.st[0]; // 6ed9b2: fadd st(0), st(0)
        R.st[0] = R.st[0] + R.st[1]; // 6ed9b4: fadd st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x44) | 0)); // 6ed9b6: fsub qword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.1; // 6ed9ba: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xdd) | 0) >>> 0, R.st[0]); // 6ed9c0: fst dword ptr [esi + 0xdd]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ed9c6: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed9cc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ed9ce: test ah, 1
        if (R.zf) { pc = 0x6ed9d9; continue; } // 6ed9d1: je 0x6ed9d9
        pc = 0x6ed9d3; continue;
      case 0x6ed9d3:
        R.m.w32(((R.esi + 0xdd) | 0) >>> 0, (R.ebp >>> 0)); // 6ed9d3: mov dword ptr [esi + 0xdd], ebp
        pc = 0x6ed9d9; continue;
      case 0x6ed9d9:
        R.eax = (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ed9d9: movsx eax, byte ptr [ecx + 0x41]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ed9dd: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ed9e1: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + R.st[0]; // 6ed9e5: fadd st(0), st(0)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ed9e7: faddp st(1)
        R.st[0] = R.st[0] * 0.1; // 6ed9e9: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xe9) | 0) >>> 0, R.st[0]); // 6ed9ef: fst dword ptr [esi + 0xe9]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6ed9f5: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ed9fb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ed9fd: test ah, 1
        if (R.zf) { pc = 0x6eda08; continue; } // 6eda00: je 0x6eda08
        pc = 0x6eda02; continue;
      case 0x6eda02:
        R.m.w32(((R.esi + 0xe9) | 0) >>> 0, (R.ebp >>> 0)); // 6eda02: mov dword ptr [esi + 0xe9], ebp
        pc = 0x6eda08; continue;
      case 0x6eda08:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eda08: mov al, byte ptr [ecx + 0x43]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6eda0b: cmp al, 0xa
        if (R.cLE) { pc = 0x6eda57; continue; } // 6eda0d: jle 0x6eda57
        pc = 0x6eda0f; continue;
      case 0x6eda0f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6eda0f: mov cx, word ptr [ecx + 5]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x50, 16); // 6eda13: cmp cx, 0x50
        if (!R.cL) { pc = 0x6eda35; continue; } // 6eda17: jge 0x6eda35
        pc = 0x6eda19; continue;
      case 0x6eda19:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eda19: movsx ecx, al
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 6eda1c: sub ecx, 0xa
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6eda1f: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eda23: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.75; // 6eda27: fmul qword ptr [0x969040]
        R.st[0] = R.st[0] + 10.0; // 6eda2d: fadd qword ptr [0x9688b0]
        pc = 0x6eda62; continue; // 6eda33: jmp 0x6eda62
      case 0x6eda35:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x7d, 16); // 6eda35: cmp cx, 0x7d
        if (!R.cL) { pc = 0x6eda66; continue; } // 6eda39: jge 0x6eda66
        pc = 0x6eda3b; continue;
      case 0x6eda3b:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eda3b: movsx edx, al
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6eda3e: sub edx, 0xa
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6eda41: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eda45: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.85; // 6eda49: fmul qword ptr [0x969520]
        R.st[0] = R.st[0] + 10.0; // 6eda4f: fadd qword ptr [0x9688b0]
        pc = 0x6eda62; continue; // 6eda55: jmp 0x6eda62
      case 0x6eda57:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eda57: movsx eax, al
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6eda5a: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eda5e: fild dword ptr [esp + 0x34]
        pc = 0x6eda62; continue;
      case 0x6eda62:
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6eda62: fstp dword ptr [esp + 0x28]
        pc = 0x6eda66; continue;
      case 0x6eda66:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eda66: mov cl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6eda69: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eda6a: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d5af0, { n: 1, thisEcx: true, calleeClean: true }); // 6eda70: call 0x6d5af0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eda75: test al, al
        if (R.zf) { pc = 0x6edab5; continue; } // 6eda77: je 0x6edab5
        pc = 0x6eda79; continue;
      case 0x6eda79:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eda79: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6eda7f: cmp ecx, ebp
        if (R.zf) { pc = 0x6eda8b; continue; } // 6eda81: je 0x6eda8b
        pc = 0x6eda83; continue;
      case 0x6eda83:
        R.push((R.esi >>> 0)); // 6eda83: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eda84: call 0x6c38c0
        pc = 0x6eda8d; continue; // 6eda89: jmp 0x6eda8d
      case 0x6eda8b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eda8b: xor eax, eax
        pc = 0x6eda8d; continue;
      case 0x6eda8d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x78, 8); // 6eda8d: test al, 0x78
        if (!R.zf) { pc = 0x6edaa9; continue; } // 6eda8f: jne 0x6edaa9
        pc = 0x6eda91; continue;
      case 0x6eda91:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eda91: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6eda97: cmp ecx, ebp
        if (R.zf) { pc = 0x6edaa3; continue; } // 6eda99: je 0x6edaa3
        pc = 0x6eda9b; continue;
      case 0x6eda9b:
        R.push((R.esi >>> 0)); // 6eda9b: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eda9c: call 0x6c38f0
        pc = 0x6edaa5; continue; // 6edaa1: jmp 0x6edaa5
      case 0x6edaa3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6edaa3: xor eax, eax
        pc = 0x6edaa5; continue;
      case 0x6edaa5:
        R.logic(((R.eax >>> 0) & 0xff) & 0x78, 8); // 6edaa5: test al, 0x78
        if (R.zf) { pc = 0x6edab5; continue; } // 6edaa7: je 0x6edab5
        pc = 0x6edaa9; continue;
      case 0x6edaa9:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6edaa9: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.925; // 6edaad: fmul qword ptr [0x96af30]
        pc = 0x6edab9; continue; // 6edab3: jmp 0x6edab9
      case 0x6edab5:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6edab5: fld dword ptr [esp + 0x28]
        pc = 0x6edab9; continue;
      case 0x6edab9:
        R.edx = (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) << 16 >> 16)) | 0; // 6edab9: movsx edx, word ptr [esi + 0x3b]
        R.st[0] = R.st[0] + R.st[0]; // 6edabd: fadd st(0), st(0)
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6edabf: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edac3: fild dword ptr [esp + 0x34]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6edac7: faddp st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x44) | 0)); // 6edac9: fsub qword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.1; // 6edacd: fmul qword ptr [0x967880]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); // 6edad3: fst dword ptr [esi + 0xf1]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6edad9: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6edadf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6edae1: test ah, 1
        if (R.zf) { pc = 0x6edaec; continue; } // 6edae4: je 0x6edaec
        pc = 0x6edae6; continue;
      case 0x6edae6:
        R.m.w32(((R.esi + 0xf1) | 0) >>> 0, (R.ebp >>> 0)); // 6edae6: mov dword ptr [esi + 0xf1], ebp
        pc = 0x6edaec; continue;
      case 0x6edaec:
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6edaec: fld dword ptr [esi + 0xf1]
        R.fcom(R.st[0], 17.0); R.fpop(); // 6edaf2: fcomp qword ptr [0x96d4e8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6edaf8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6edafa: test ah, 0x41
        if (!R.zf) { pc = 0x6edb28; continue; } // 6edafd: jne 0x6edb28
        pc = 0x6edaff; continue;
      case 0x6edaff:
        R.sub(R.m.u32(((R.esp + 0x30) | 0) >>> 0), (R.ebp >>> 0), 32); // 6edaff: cmp dword ptr [esp + 0x30], ebp
        if (R.zf) { pc = 0x6edb28; continue; } // 6edb03: je 0x6edb28
        pc = 0x6edb05; continue;
      case 0x6edb05:
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6edb05: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] - 17.0; // 6edb0b: fsub qword ptr [0x96d4e8]
        R.fpush(1.2); // 6edb11: fld qword ptr [0x968978]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6edb17: call 0x945ff0
        R.st[0] = R.st[0] + 17.0; // 6edb1c: fadd qword ptr [0x96d4e8]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6edb22: fstp dword ptr [esi + 0xf1]
        pc = 0x6edb28; continue;
      case 0x6edb28:
        R.ebx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6edb28: mov ebx, dword ptr [esi + 0x19e]
        R.edi = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6edb2e: mov edi, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.ebx + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edb31: movsx eax, byte ptr [ebx + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6edb35: mov cl, byte ptr [edi + 0x1b]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6edb38: dec eax
        if (R.zf) { pc = 0x6edb45; continue; } // 6edb39: je 0x6edb45
        pc = 0x6edb3b; continue;
      case 0x6edb3b:
        R.eax = (R.sub((R.eax >>> 0), 0x7, 32)) | 0; // 6edb3b: sub eax, 7
        if (R.zf) { pc = 0x6edb45; continue; } // 6edb3e: je 0x6edb45
        pc = 0x6edb40; continue;
      case 0x6edb40:
        R.eax = (R.sub((R.eax >>> 0), 0x18, 32)) | 0; // 6edb40: sub eax, 0x18
        if (!R.zf) { pc = 0x6edb88; continue; } // 6edb43: jne 0x6edb88
        pc = 0x6edb45; continue;
      case 0x6edb45:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6edb45: mov al, byte ptr [edi + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6edb48: mov dl, byte ptr [edi + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6edb4b: add al, dl
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 6edb4d: cmp al, 0x28
        if (!R.zf) { pc = 0x6edb5a; continue; } // 6edb4f: jne 0x6edb5a
        pc = 0x6edb51; continue;
      case 0x6edb51:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 6edb51: cmp cl, 0x14
        if (!R.zf) { pc = 0x6edb88; continue; } // 6edb54: jne 0x6edb88
        pc = 0x6edb56; continue;
      case 0x6edb56:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x13) & 0xff) << 0)) | 0; // 6edb56: mov cl, 0x13
        pc = 0x6edb88; continue; // 6edb58: jmp 0x6edb88
      case 0x6edb5a:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 6edb5a: cmp al, 0x1e
        if (R.cLE) { pc = 0x6edb67; continue; } // 6edb5c: jle 0x6edb67
        pc = 0x6edb5e; continue;
      case 0x6edb5e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x12, 8); // 6edb5e: cmp cl, 0x12
        if (R.cLE) { pc = 0x6edb88; continue; } // 6edb61: jle 0x6edb88
        pc = 0x6edb63; continue;
      case 0x6edb63:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x12) & 0xff) << 0)) | 0; // 6edb63: mov cl, 0x12
        pc = 0x6edb88; continue; // 6edb65: jmp 0x6edb88
      case 0x6edb67:
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 6edb67: cmp al, 0x19
        if (R.cLE) { pc = 0x6edb74; continue; } // 6edb69: jle 0x6edb74
        pc = 0x6edb6b; continue;
      case 0x6edb6b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x11, 8); // 6edb6b: cmp cl, 0x11
        if (R.cLE) { pc = 0x6edb88; continue; } // 6edb6e: jle 0x6edb88
        pc = 0x6edb70; continue;
      case 0x6edb70:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x11) & 0xff) << 0)) | 0; // 6edb70: mov cl, 0x11
        pc = 0x6edb88; continue; // 6edb72: jmp 0x6edb88
      case 0x6edb74:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6edb74: cmp al, 0xf
        if (!R.cL) { pc = 0x6edb81; continue; } // 6edb76: jge 0x6edb81
        pc = 0x6edb78; continue;
      case 0x6edb78:
        R.sub(((R.ecx >>> 0) & 0xff), 0x10, 8); // 6edb78: cmp cl, 0x10
        if (R.cLE) { pc = 0x6edb88; continue; } // 6edb7b: jle 0x6edb88
        pc = 0x6edb7d; continue;
      case 0x6edb7d:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x10) & 0xff) << 0)) | 0; // 6edb7d: mov cl, 0x10
        pc = 0x6edb88; continue; // 6edb7f: jmp 0x6edb88
      case 0x6edb81:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6edb81: cmp cl, 0xf
        if (R.cLE) { pc = 0x6edb88; continue; } // 6edb84: jle 0x6edb88
        pc = 0x6edb86; continue;
      case 0x6edb86:
        R.ecx = ((R.ecx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 6edb86: mov cl, 0xf
        pc = 0x6edb88; continue;
      case 0x6edb88:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6edb88: movsx eax, cl
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edb8b: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edb8f: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.6666666666666666; // 6edb93: fmul qword ptr [0x96a670]
        R.st[0] = R.st[0] + 0.20000000298023224; // 6edb99: fadd qword ptr [0x96d6a8]
        R.m.wf32(((R.esi + 0x71) | 0) >>> 0, R.st[0]); // 6edb9f: fst dword ptr [esi + 0x71]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); // 6edba2: fst dword ptr [esp + 0x28]
        R.fcom(R.st[0], 12.0); R.fpop(); // 6edba6: fcomp qword ptr [0x96d6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6edbac: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6edbae: test ah, 0x41
        if (!R.zf) { pc = 0x6edbd1; continue; } // 6edbb1: jne 0x6edbd1
        pc = 0x6edbb3; continue;
      case 0x6edbb3:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6edbb3: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] - 12.0; // 6edbb7: fsub qword ptr [0x96d6a0]
        R.fpush(1.25); // 6edbbd: fld qword ptr [0x968928]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6edbc3: call 0x945ff0
        R.st[0] = R.st[0] + 12.0; // 6edbc8: fadd qword ptr [0x96d6a0]
        R.m.wf32(((R.esi + 0x71) | 0) >>> 0, R.st[0]); R.fpop(); // 6edbce: fstp dword ptr [esi + 0x71]
        pc = 0x6edbd1; continue;
      case 0x6edbd1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6edbd1: mov dl, byte ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xff), 0x27, 8); // 6edbd5: cmp dl, 0x27
        if (R.cLE) { pc = 0x6edbee; continue; } // 6edbd8: jle 0x6edbee
        pc = 0x6edbda; continue;
      case 0x6edbda:
        R.ecx = (((R.m.u8(((R.edi + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edbda: movsx ecx, byte ptr [edi + 0x1d]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6edbde: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edbe2: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.8; // 6edbe6: fmul qword ptr [0x9689b0]
        pc = 0x6edc13; continue; // 6edbec: jmp 0x6edc13
      case 0x6edbee:
        R.sub(((R.edx >>> 0) & 0xff), 0x25, 8); // 6edbee: cmp dl, 0x25
        if (R.cLE) { pc = 0x6edc07; continue; } // 6edbf1: jle 0x6edc07
        pc = 0x6edbf3; continue;
      case 0x6edbf3:
        R.eax = (((R.m.u8(((R.edi + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edbf3: movsx eax, byte ptr [edi + 0x1d]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edbf7: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edbfb: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.9; // 6edbff: fmul qword ptr [0x9689d8]
        pc = 0x6edc13; continue; // 6edc05: jmp 0x6edc13
      case 0x6edc07:
        R.ecx = (((R.m.u8(((R.edi + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edc07: movsx ecx, byte ptr [edi + 0x1d]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6edc0b: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edc0f: fild dword ptr [esp + 0x34]
        pc = 0x6edc13; continue;
      case 0x6edc13:
        R.st[0] = R.st[0] * 0.5; // 6edc13: fmul qword ptr [0x968968]
        R.sub(((R.edx >>> 0) & 0xff), 0x24, 8); // 6edc19: cmp dl, 0x24
        R.st[0] = R.st[0] + 0.20000000298023224; // 6edc1c: fadd qword ptr [0x96d6a8]
        R.m.wf32(((R.esi + 0x79) | 0) >>> 0, R.st[0]); R.fpop(); // 6edc22: fstp dword ptr [esi + 0x79]
        R.eax = (((R.m.u8(((R.edi + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edc25: movsx eax, byte ptr [edi + 0x1c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edc29: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edc2d: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 6edc31: fmul qword ptr [0x968968]
        R.m.wf32(((R.esi + 0x75) | 0) >>> 0, R.st[0]); R.fpop(); // 6edc37: fstp dword ptr [esi + 0x75]
        R.ecx = (((R.m.u8(((R.edi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edc3a: movsx ecx, byte ptr [edi + 0x1f]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6edc3e: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edc42: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 6edc46: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 0.20000000298023224; // 6edc4c: fadd qword ptr [0x96d6a8]
        R.m.wf32(((R.esi + 0x81) | 0) >>> 0, R.st[0]); R.fpop(); // 6edc52: fstp dword ptr [esi + 0x81]
        R.eax = (((R.m.u8(((R.edi + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edc58: movsx eax, byte ptr [edi + 0x20]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edc5c: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edc60: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 6edc64: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 0.20000000298023224; // 6edc6a: fadd qword ptr [0x96d6a8]
        R.m.wf32(((R.esi + 0x85) | 0) >>> 0, R.st[0]); R.fpop(); // 6edc70: fstp dword ptr [esi + 0x85]
        R.ecx = (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edc76: movsx ecx, byte ptr [edi + 0x22]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6edc7a: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edc7e: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 6edc82: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 0.20000000298023224; // 6edc88: fadd qword ptr [0x96d6a8]
        R.m.wf32(((R.esi + 0x89) | 0) >>> 0, R.st[0]); R.fpop(); // 6edc8e: fstp dword ptr [esi + 0x89]
        if (R.cLE) { pc = 0x6edcaa; continue; } // 6edc94: jle 0x6edcaa
        pc = 0x6edc96; continue;
      case 0x6edc96:
        R.eax = (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edc96: movsx eax, byte ptr [edi + 0x28]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edc9a: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edc9e: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 6edca2: fmul qword ptr [0x968968]
        pc = 0x6edccf; continue; // 6edca8: jmp 0x6edccf
      case 0x6edcaa:
        R.sub(((R.edx >>> 0) & 0xff), 0x22, 8); // 6edcaa: cmp dl, 0x22
        if (R.cLE) { pc = 0x6edcc3; continue; } // 6edcad: jle 0x6edcc3
        pc = 0x6edcaf; continue;
      case 0x6edcaf:
        R.ecx = (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edcaf: movsx ecx, byte ptr [edi + 0x28]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6edcb3: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edcb7: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.75; // 6edcbb: fmul qword ptr [0x969040]
        pc = 0x6edccf; continue; // 6edcc1: jmp 0x6edccf
      case 0x6edcc3:
        R.eax = (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edcc3: movsx eax, byte ptr [edi + 0x28]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edcc7: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edccb: fild dword ptr [esp + 0x34]
        pc = 0x6edccf; continue;
      case 0x6edccf:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6edccf: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.10000000149011612; // 6edcd3: fmul dword ptr [0x96afc4]
        R.st[0] = R.st[1] - R.st[0]; // 6edcd9: fsubr st(1)
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6edcdb: fstp dword ptr [esi + 0x9d]
        R.ecx = (((R.m.u8(((R.edi + 0x29) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edce1: movsx ecx, byte ptr [edi + 0x29]
        R.fpop(); // 6edce5: fstp st(0)
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6edce7: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edceb: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5714285714285714; // 6edcef: fmul qword ptr [0x96d698]
        R.st[0] = R.st[0] + 0.20000000298023224; // 6edcf5: fadd qword ptr [0x96d6a8]
        R.m.wf32(((R.esi + 0xa1) | 0) >>> 0, R.st[0]); R.fpop(); // 6edcfb: fstp dword ptr [esi + 0xa1]
        R.eax = (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edd01: movsx eax, byte ptr [edi + 0x2e]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edd05: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edd09: fild dword ptr [esp + 0x34]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6edd0d: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.03333333507180214; // 6edd11: fmul dword ptr [0x96d694]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6edd17: fsubp st(1)
        R.m.wf32(((R.esi + 0xad) | 0) >>> 0, R.st[0]); R.fpop(); // 6edd19: fstp dword ptr [esi + 0xad]
        R.ecx = (((R.m.u8(((R.ebx + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edd1f: movsx ecx, byte ptr [ebx + 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6edd23: mov al, byte ptr [edi + 0x36]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6edd26: dec ecx
        if (R.zf) { pc = 0x6edd84; continue; } // 6edd27: je 0x6edd84
        pc = 0x6edd29; continue;
      case 0x6edd29:
        R.ecx = (R.sub((R.ecx >>> 0), 0x7, 32)) | 0; // 6edd29: sub ecx, 7
        if (R.zf) { pc = 0x6edd84; continue; } // 6edd2c: je 0x6edd84
        pc = 0x6edd2e; continue;
      case 0x6edd2e:
        R.ecx = (R.sub((R.ecx >>> 0), 0x18, 32)) | 0; // 6edd2e: sub ecx, 0x18
        if (!R.zf) { pc = 0x6eddc4; continue; } // 6edd31: jne 0x6eddc4
        pc = 0x6edd37; continue;
      case 0x6edd37:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6edd37: mov cl, byte ptr [edi + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6edd3a: add cl, byte ptr [edi + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x28, 8); // 6edd3d: cmp cl, 0x28
        if (!R.zf) { pc = 0x6edd4a; continue; } // 6edd40: jne 0x6edd4a
        pc = 0x6edd42; continue;
      case 0x6edd42:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6edd42: cmp al, 0x14
        if (!R.zf) { pc = 0x6eddc4; continue; } // 6edd44: jne 0x6eddc4
        pc = 0x6edd46; continue;
      case 0x6edd46:
        R.eax = ((R.eax & 0xffffff00) | (((0x13) & 0xff) << 0)) | 0; // 6edd46: mov al, 0x13
        pc = 0x6eddc4; continue; // 6edd48: jmp 0x6eddc4
      case 0x6edd4a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 6edd4a: cmp cl, 0x23
        if (R.cLE) { pc = 0x6edd57; continue; } // 6edd4d: jle 0x6edd57
        pc = 0x6edd4f; continue;
      case 0x6edd4f:
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 6edd4f: cmp al, 0x12
        if (R.cLE) { pc = 0x6eddc4; continue; } // 6edd51: jle 0x6eddc4
        pc = 0x6edd53; continue;
      case 0x6edd53:
        R.eax = ((R.eax & 0xffffff00) | (((0x12) & 0xff) << 0)) | 0; // 6edd53: mov al, 0x12
        pc = 0x6eddc4; continue; // 6edd55: jmp 0x6eddc4
      case 0x6edd57:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 6edd57: cmp cl, 0x1e
        if (R.cLE) { pc = 0x6edd64; continue; } // 6edd5a: jle 0x6edd64
        pc = 0x6edd5c; continue;
      case 0x6edd5c:
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 6edd5c: cmp al, 0x11
        if (R.cLE) { pc = 0x6eddc4; continue; } // 6edd5e: jle 0x6eddc4
        pc = 0x6edd60; continue;
      case 0x6edd60:
        R.eax = ((R.eax & 0xffffff00) | (((0x11) & 0xff) << 0)) | 0; // 6edd60: mov al, 0x11
        pc = 0x6eddc4; continue; // 6edd62: jmp 0x6eddc4
      case 0x6edd64:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 6edd64: cmp cl, 0x14
        if (!R.cL) { pc = 0x6edd71; continue; } // 6edd67: jge 0x6edd71
        pc = 0x6edd69; continue;
      case 0x6edd69:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 6edd69: cmp al, 0x10
        if (R.cLE) { pc = 0x6eddc4; continue; } // 6edd6b: jle 0x6eddc4
        pc = 0x6edd6d; continue;
      case 0x6edd6d:
        R.eax = ((R.eax & 0xffffff00) | (((0x10) & 0xff) << 0)) | 0; // 6edd6d: mov al, 0x10
        pc = 0x6eddc4; continue; // 6edd6f: jmp 0x6eddc4
      case 0x6edd71:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6edd71: cmp cl, 0xf
        if (!R.cL) { pc = 0x6edd7c; continue; } // 6edd74: jge 0x6edd7c
        pc = 0x6edd76; continue;
      case 0x6edd76:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6edd76: cmp al, 0xf
        if (R.cLE) { pc = 0x6eddc4; continue; } // 6edd78: jle 0x6eddc4
        pc = 0x6edd7a; continue;
      case 0x6edd7a:
        pc = 0x6eddc2; continue; // 6edd7a: jmp 0x6eddc2
      case 0x6edd7c:
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 6edd7c: cmp al, 0xe
        if (R.cLE) { pc = 0x6eddc4; continue; } // 6edd7e: jle 0x6eddc4
        pc = 0x6edd80; continue;
      case 0x6edd80:
        R.eax = ((R.eax & 0xffffff00) | (((0xe) & 0xff) << 0)) | 0; // 6edd80: mov al, 0xe
        pc = 0x6eddc4; continue; // 6edd82: jmp 0x6eddc4
      case 0x6edd84:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6edd84: mov cl, byte ptr [edi + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6edd87: add cl, byte ptr [edi + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x28, 8); // 6edd8a: cmp cl, 0x28
        if (!R.zf) { pc = 0x6edd97; continue; } // 6edd8d: jne 0x6edd97
        pc = 0x6edd8f; continue;
      case 0x6edd8f:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6edd8f: cmp al, 0x14
        if (!R.zf) { pc = 0x6eddc4; continue; } // 6edd91: jne 0x6eddc4
        pc = 0x6edd93; continue;
      case 0x6edd93:
        R.eax = ((R.eax & 0xffffff00) | (((0x13) & 0xff) << 0)) | 0; // 6edd93: mov al, 0x13
        pc = 0x6eddc4; continue; // 6edd95: jmp 0x6eddc4
      case 0x6edd97:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 6edd97: cmp cl, 0x1e
        if (R.cLE) { pc = 0x6edda4; continue; } // 6edd9a: jle 0x6edda4
        pc = 0x6edd9c; continue;
      case 0x6edd9c:
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 6edd9c: cmp al, 0x12
        if (R.cLE) { pc = 0x6eddc4; continue; } // 6edd9e: jle 0x6eddc4
        pc = 0x6edda0; continue;
      case 0x6edda0:
        R.eax = ((R.eax & 0xffffff00) | (((0x12) & 0xff) << 0)) | 0; // 6edda0: mov al, 0x12
        pc = 0x6eddc4; continue; // 6edda2: jmp 0x6eddc4
      case 0x6edda4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x19, 8); // 6edda4: cmp cl, 0x19
        if (R.cLE) { pc = 0x6eddb1; continue; } // 6edda7: jle 0x6eddb1
        pc = 0x6edda9; continue;
      case 0x6edda9:
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 6edda9: cmp al, 0x11
        if (R.cLE) { pc = 0x6eddc4; continue; } // 6eddab: jle 0x6eddc4
        pc = 0x6eddad; continue;
      case 0x6eddad:
        R.eax = ((R.eax & 0xffffff00) | (((0x11) & 0xff) << 0)) | 0; // 6eddad: mov al, 0x11
        pc = 0x6eddc4; continue; // 6eddaf: jmp 0x6eddc4
      case 0x6eddb1:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6eddb1: cmp cl, 0xf
        if (!R.cL) { pc = 0x6eddbe; continue; } // 6eddb4: jge 0x6eddbe
        pc = 0x6eddb6; continue;
      case 0x6eddb6:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 6eddb6: cmp al, 0x10
        if (R.cLE) { pc = 0x6eddc4; continue; } // 6eddb8: jle 0x6eddc4
        pc = 0x6eddba; continue;
      case 0x6eddba:
        R.eax = ((R.eax & 0xffffff00) | (((0x10) & 0xff) << 0)) | 0; // 6eddba: mov al, 0x10
        pc = 0x6eddc4; continue; // 6eddbc: jmp 0x6eddc4
      case 0x6eddbe:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6eddbe: cmp al, 0xf
        if (R.cLE) { pc = 0x6eddc4; continue; } // 6eddc0: jle 0x6eddc4
        pc = 0x6eddc2; continue;
      case 0x6eddc2:
        R.eax = ((R.eax & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 6eddc2: mov al, 0xf
        pc = 0x6eddc4; continue;
      case 0x6eddc4:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eddc4: movsx ecx, al
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6eddc7: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eddcb: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.6666666666666666; // 6eddcf: fmul qword ptr [0x96a670]
        R.st[0] = R.st[0] + 0.20000000298023224; // 6eddd5: fadd qword ptr [0x96d6a8]
        R.m.wf32(((R.esi + 0xc1) | 0) >>> 0, R.st[0]); // 6edddb: fst dword ptr [esi + 0xc1]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); // 6edde1: fst dword ptr [esp + 0x28]
        R.fcom(R.st[0], 12.0); R.fpop(); // 6edde5: fcomp qword ptr [0x96d6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6eddeb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6edded: test ah, 0x41
        if (!R.zf) { pc = 0x6ede17; continue; } // 6eddf0: jne 0x6ede17
        pc = 0x6eddf2; continue;
      case 0x6eddf2:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6eddf2: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] - 12.0; // 6eddf6: fsub dword ptr [0x96d690]
        R.fpush(1.25); // 6eddfc: fld qword ptr [0x968928]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ede02: call 0x945ff0
        R.st[0] = R.st[0] + 12.0; // 6ede07: fadd qword ptr [0x96d6a0]
        R.m.wf32(((R.esi + 0xc1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ede0d: fstp dword ptr [esi + 0xc1]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ede13: mov dl, byte ptr [esp + 0x12]
        pc = 0x6ede17; continue;
      case 0x6ede17:
        R.eax = (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ede17: movsx eax, byte ptr [edi + 0x3d]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ede1b: mov dword ptr [esp + 0x34], eax
        R.sub(((R.edx >>> 0) & 0xff), 0x26, 8); // 6ede1f: cmp dl, 0x26
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ede22: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.5; // 6ede26: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 0.20000000298023224; // 6ede2c: fadd qword ptr [0x96d6a8]
        R.m.wf32(((R.esi + 0xd9) | 0) >>> 0, R.st[0]); R.fpop(); // 6ede32: fstp dword ptr [esi + 0xd9]
        if (R.cLE) { pc = 0x6ede57; continue; } // 6ede38: jle 0x6ede57
        pc = 0x6ede3a; continue;
      case 0x6ede3a:
        R.ecx = (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ede3a: movsx ecx, byte ptr [edi + 0x3c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ede3e: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ede42: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.65; // 6ede46: fmul qword ptr [0x96a5d0]
        R.st[0] = R.st[0] + 2.25; // 6ede4c: fadd qword ptr [0x968ec8]
        pc = 0x6edf0d; continue; // 6ede52: jmp 0x6edf0d
      case 0x6ede57:
        R.sub(((R.edx >>> 0) & 0xff), 0x23, 8); // 6ede57: cmp dl, 0x23
        if (R.cLE) { pc = 0x6ede79; continue; } // 6ede5a: jle 0x6ede79
        pc = 0x6ede5c; continue;
      case 0x6ede5c:
        R.eax = (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ede5c: movsx eax, byte ptr [edi + 0x3c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ede60: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ede64: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.65; // 6ede68: fmul qword ptr [0x96a5d0]
        R.st[0] = R.st[0] + 4.75; // 6ede6e: fadd qword ptr [0x96d688]
        pc = 0x6edf0d; continue; // 6ede74: jmp 0x6edf0d
      case 0x6ede79:
        R.sub(((R.edx >>> 0) & 0xff), 0x21, 8); // 6ede79: cmp dl, 0x21
        if (R.cLE) { pc = 0x6ede98; continue; } // 6ede7c: jle 0x6ede98
        pc = 0x6ede7e; continue;
      case 0x6ede7e:
        R.ecx = (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ede7e: movsx ecx, byte ptr [edi + 0x3c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ede82: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ede86: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.65; // 6ede8a: fmul qword ptr [0x96a5d0]
        R.st[0] = R.st[0] + 5.75; // 6ede90: fadd qword ptr [0x96d680]
        pc = 0x6edf0d; continue; // 6ede96: jmp 0x6edf0d
      case 0x6ede98:
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 6ede98: cmp dl, 0x14
        if (!R.cL) { pc = 0x6edeb7; continue; } // 6ede9b: jge 0x6edeb7
        pc = 0x6ede9d; continue;
      case 0x6ede9d:
        R.eax = (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ede9d: movsx eax, byte ptr [edi + 0x3c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edea1: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edea5: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.65; // 6edea9: fmul qword ptr [0x96a5d0]
        R.st[0] = R.st[0] + 6.75; // 6edeaf: fadd qword ptr [0x96d678]
        pc = 0x6edf0d; continue; // 6edeb5: jmp 0x6edf0d
      case 0x6edeb7:
        R.sub(((R.edx >>> 0) & 0xff), 0x18, 8); // 6edeb7: cmp dl, 0x18
        if (!R.cL) { pc = 0x6eded6; continue; } // 6edeba: jge 0x6eded6
        pc = 0x6edebc; continue;
      case 0x6edebc:
        R.ecx = (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edebc: movsx ecx, byte ptr [edi + 0x3c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6edec0: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edec4: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.65; // 6edec8: fmul qword ptr [0x96a5d0]
        R.st[0] = R.st[0] + 7.25; // 6edece: fadd qword ptr [0x96d670]
        pc = 0x6edf0d; continue; // 6eded4: jmp 0x6edf0d
      case 0x6eded6:
        R.sub(((R.edx >>> 0) & 0xff), 0x1e, 8); // 6eded6: cmp dl, 0x1e
        if (!R.cL) { pc = 0x6edef5; continue; } // 6eded9: jge 0x6edef5
        pc = 0x6ededb; continue;
      case 0x6ededb:
        R.eax = (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ededb: movsx eax, byte ptr [edi + 0x3c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ededf: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edee3: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.65; // 6edee7: fmul qword ptr [0x96a5d0]
        R.st[0] = R.st[0] + 7.5; // 6edeed: fadd qword ptr [0x968eb0]
        pc = 0x6edf0d; continue; // 6edef3: jmp 0x6edf0d
      case 0x6edef5:
        R.ecx = (((R.m.u8(((R.edi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edef5: movsx ecx, byte ptr [edi + 0x3c]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6edef9: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edefd: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.65; // 6edf01: fmul qword ptr [0x96a5d0]
        R.st[0] = R.st[0] + 7.0; // 6edf07: fadd qword ptr [0x968988]
        pc = 0x6edf0d; continue;
      case 0x6edf0d:
        R.m.wf32(((R.esi + 0xd5) | 0) >>> 0, R.st[0]); R.fpop(); // 6edf0d: fstp dword ptr [esi + 0xd5]
        R.eax = (((R.m.u8(((R.ebx + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edf13: movsx eax, byte ptr [ebx + 1]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6edf17: dec eax
        if (R.zf) { pc = 0x6edf40; continue; } // 6edf18: je 0x6edf40
        pc = 0x6edf1a; continue;
      case 0x6edf1a:
        R.eax = (R.sub((R.eax >>> 0), 0x7, 32)) | 0; // 6edf1a: sub eax, 7
        if (R.zf) { pc = 0x6edf32; continue; } // 6edf1d: je 0x6edf32
        pc = 0x6edf1f; continue;
      case 0x6edf1f:
        R.eax = (R.sub((R.eax >>> 0), 0x18, 32)) | 0; // 6edf1f: sub eax, 0x18
        if (!R.zf) { pc = 0x6edf52; continue; } // 6edf22: jne 0x6edf52
        pc = 0x6edf24; continue;
      case 0x6edf24:
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6edf24: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] - 0.25; // 6edf2a: fsub qword ptr [0x9689e0]
        pc = 0x6edf4c; continue; // 6edf30: jmp 0x6edf4c
      case 0x6edf32:
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6edf32: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] - 0.75; // 6edf38: fsub qword ptr [0x969040]
        pc = 0x6edf4c; continue; // 6edf3e: jmp 0x6edf4c
      case 0x6edf40:
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6edf40: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] - 0.5; // 6edf46: fsub qword ptr [0x968968]
        pc = 0x6edf4c; continue;
      case 0x6edf4c:
        R.m.wf32(((R.esi + 0xd5) | 0) >>> 0, R.st[0]); R.fpop(); // 6edf4c: fstp dword ptr [esi + 0xd5]
        pc = 0x6edf52; continue;
      case 0x6edf52:
        R.ebp = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6edf52: mov ebp, dword ptr [ebx + 0x4792]
        R.sub(((R.edx >>> 0) & 0xff), 0x20, 8); // 6edf58: cmp dl, 0x20
        if (!R.cL) { pc = 0x6edfa4; continue; } // 6edf5b: jge 0x6edfa4
        pc = 0x6edf5d; continue;
      case 0x6edf5d:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6edf5d: test ebp, ebp
        if (R.zf) { pc = 0x6edfa4; continue; } // 6edf5f: je 0x6edfa4
        pc = 0x6edf61; continue;
      case 0x6edf61:
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 6edf61: mov eax, dword ptr [ebp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6edf64: test eax, eax
        if (R.zf) { pc = 0x6edfa4; continue; } // 6edf66: je 0x6edfa4
        pc = 0x6edf68; continue;
      case 0x6edf68:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 6edf68: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6edf6b: test eax, eax
        if (R.zf) { pc = 0x6edfa4; continue; } // 6edf6d: je 0x6edfa4
        pc = 0x6edf6f; continue;
      case 0x6edf6f:
        R.sub(R.m.u32(((R.ebp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32); // 6edf6f: cmp dword ptr [ebp + 0x14], eax
        if (!R.zf) { pc = 0x6edfa4; continue; } // 6edf72: jne 0x6edfa4
        pc = 0x6edf74; continue;
      case 0x6edf74:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6edf74: mov ax, word ptr [eax + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 6edf78: cmp ax, 5
        if (!R.cL) { pc = 0x6edf8c; continue; } // 6edf7c: jge 0x6edf8c
        pc = 0x6edf7e; continue;
      case 0x6edf7e:
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6edf7e: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] + 1.25; // 6edf84: fadd qword ptr [0x968928]
        pc = 0x6edf9e; continue; // 6edf8a: jmp 0x6edf9e
      case 0x6edf8c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9, 16); // 6edf8c: cmp ax, 9
        if (!R.cL) { pc = 0x6edfa4; continue; } // 6edf90: jge 0x6edfa4
        pc = 0x6edf92; continue;
      case 0x6edf92:
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6edf92: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] + 1.0; // 6edf98: fadd qword ptr [0x967890]
        pc = 0x6edf9e; continue;
      case 0x6edf9e:
        R.m.wf32(((R.esi + 0xd5) | 0) >>> 0, R.st[0]); R.fpop(); // 6edf9e: fstp dword ptr [esi + 0xd5]
        pc = 0x6edfa4; continue;
      case 0x6edfa4:
        R.eax = (((R.m.u8(((R.edi + 0x3f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edfa4: movsx eax, byte ptr [edi + 0x3f]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edfa8: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edfac: fild dword ptr [esp + 0x34]
        R.m.wf32(((R.esi + 0xe1) | 0) >>> 0, R.st[0]); R.fpop(); // 6edfb0: fstp dword ptr [esi + 0xe1]
        R.ecx = (((R.m.u8(((R.ebx + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edfb6: movsx ecx, byte ptr [ebx + 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6edfba: mov al, byte ptr [edi + 0x40]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6edfbd: dec ecx
        if (R.zf) { pc = 0x6edfda; continue; } // 6edfbe: je 0x6edfda
        pc = 0x6edfc0; continue;
      case 0x6edfc0:
        R.ecx = (R.sub((R.ecx >>> 0), 0x7, 32)) | 0; // 6edfc0: sub ecx, 7
        if (R.zf) { pc = 0x6edfd2; continue; } // 6edfc3: je 0x6edfd2
        pc = 0x6edfc5; continue;
      case 0x6edfc5:
        R.ecx = (R.sub((R.ecx >>> 0), 0x18, 32)) | 0; // 6edfc5: sub ecx, 0x18
        if (!R.zf) { pc = 0x6edfe8; continue; } // 6edfc8: jne 0x6edfe8
        pc = 0x6edfca; continue;
      case 0x6edfca:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6edfca: cmp al, 0xf
        if (R.cLE) { pc = 0x6edfe8; continue; } // 6edfcc: jle 0x6edfe8
        pc = 0x6edfce; continue;
      case 0x6edfce:
        R.eax = ((R.eax & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 6edfce: mov al, 0xf
        pc = 0x6edfe8; continue; // 6edfd0: jmp 0x6edfe8
      case 0x6edfd2:
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 6edfd2: cmp al, 0x11
        if (R.cLE) { pc = 0x6edfe8; continue; } // 6edfd4: jle 0x6edfe8
        pc = 0x6edfd6; continue;
      case 0x6edfd6:
        R.eax = ((R.eax & 0xffffff00) | (((0x11) & 0xff) << 0)) | 0; // 6edfd6: mov al, 0x11
        pc = 0x6edfe8; continue; // 6edfd8: jmp 0x6edfe8
      case 0x6edfda:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6edfda: cmp al, 0x14
        if (!R.zf) { pc = 0x6edfe2; continue; } // 6edfdc: jne 0x6edfe2
        pc = 0x6edfde; continue;
      case 0x6edfde:
        R.eax = ((R.eax & 0xffffff00) | (((0x13) & 0xff) << 0)) | 0; // 6edfde: mov al, 0x13
        pc = 0x6edfe8; continue; // 6edfe0: jmp 0x6edfe8
      case 0x6edfe2:
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 6edfe2: cmp al, 0x12
        if (R.cLE) { pc = 0x6edfe8; continue; } // 6edfe4: jle 0x6edfe8
        pc = 0x6edfe6; continue;
      case 0x6edfe6:
        R.eax = ((R.eax & 0xffffff00) | (((0x12) & 0xff) << 0)) | 0; // 6edfe6: mov al, 0x12
        pc = 0x6edfe8; continue;
      case 0x6edfe8:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6edfe8: movsx ecx, al
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6edfeb: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6edfef: fild dword ptr [esp + 0x34]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6edff3: test ebx, ebx
        R.m.wf32(((R.esi + 0xe5) | 0) >>> 0, R.st[0]); R.fpop(); // 6edff5: fstp dword ptr [esi + 0xe5]
        R.eax = (((R.m.u8(((R.edi + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 6edffb: movsx eax, byte ptr [edi + 0x42]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6edfff: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee003: fild dword ptr [esp + 0x34]
        R.m.wf32(((R.esi + 0xed) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee007: fstp dword ptr [esi + 0xed]
        if (R.zf) { pc = 0x6ee025; continue; } // 6ee00d: je 0x6ee025
        pc = 0x6ee00f; continue;
      case 0x6ee00f:
        R.push((R.esi >>> 0)); // 6ee00f: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6ee010: mov ecx, ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ee012: call 0x6c38c0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee017: mov dl, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ee01b: cmp ax, 1
        if (R.zf) { pc = 0x6ee0ad; continue; } // 6ee01f: je 0x6ee0ad
        pc = 0x6ee025; continue;
      case 0x6ee025:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6ee025: test ebp, ebp
        if (R.zf) { pc = 0x6ee0ad; continue; } // 6ee027: je 0x6ee0ad
        pc = 0x6ee02d; continue;
      case 0x6ee02d:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6ee02d: mov eax, dword ptr [ebp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee030: test eax, eax
        if (R.zf) { pc = 0x6ee0ad; continue; } // 6ee032: je 0x6ee0ad
        pc = 0x6ee034; continue;
      case 0x6ee034:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6ee034: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf590) | 0) >>> 0)) | 0; // 6ee036: mov eax, dword ptr [0x9cf590]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ee03b: cmp ecx, eax
        if (!R.zf) { pc = 0x6ee0ad; continue; } // 6ee03d: jne 0x6ee0ad
        pc = 0x6ee03f; continue;
      case 0x6ee03f:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee03f: mov eax, dword ptr [esi + 0x69]
        R.eax = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 6ee042: mov eax, dword ptr [eax + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee045: test eax, eax
        if (R.zf) { pc = 0x6ee077; continue; } // 6ee047: je 0x6ee077
        pc = 0x6ee049; continue;
      case 0x6ee049:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6ee049: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 6ee04b: mov ecx, dword ptr [0x9cf4f8]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6ee051: cmp eax, ecx
        if (!R.zf) { pc = 0x6ee065; continue; } // 6ee053: jne 0x6ee065
        pc = 0x6ee055; continue;
      case 0x6ee055:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf280) | 0) >>> 0), 32); // 6ee055: cmp eax, dword ptr [0x9cf280]
        if (!R.zf) { pc = 0x6ee065; continue; } // 6ee05b: jne 0x6ee065
        pc = 0x6ee05d; continue;
      case 0x6ee05d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3d0) | 0) >>> 0), 32); // 6ee05d: cmp eax, dword ptr [0x9cf3d0]
        if (R.zf) { pc = 0x6ee077; continue; } // 6ee063: je 0x6ee077
        pc = 0x6ee065; continue;
      case 0x6ee065:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee065: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee06b: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee071: fstp dword ptr [esi + 0xf5]
        pc = 0x6ee077; continue;
      case 0x6ee077:
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ee077: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.925000011920929; // 6ee07d: fmul dword ptr [0x96d66c]
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee083: fstp dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ee089: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.925000011920929; // 6ee08f: fmul dword ptr [0x96d66c]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee095: fstp dword ptr [esi + 0xf1]
        R.fpush(R.f32(((R.esi + 0xb9) | 0))); // 6ee09b: fld dword ptr [esi + 0xb9]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee0a1: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xb9) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee0a7: fstp dword ptr [esi + 0xb9]
        pc = 0x6ee0ad; continue;
      case 0x6ee0ad:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ee0ad: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ee0b3: test ecx, ecx
        if (R.zf) { pc = 0x6ee0cb; continue; } // 6ee0b5: je 0x6ee0cb
        pc = 0x6ee0b7; continue;
      case 0x6ee0b7:
        R.push((R.esi >>> 0)); // 6ee0b7: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ee0b8: call 0x6c38c0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee0bd: mov dl, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6ee0c1: cmp ax, 1
        if (R.zf) { pc = 0x6ee1ca; continue; } // 6ee0c5: je 0x6ee1ca
        pc = 0x6ee0cb; continue;
      case 0x6ee0cb:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ee0cb: mov eax, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 6ee0ce: cmp byte ptr [eax + 0xf], 0x14
        if (!R.zf) { pc = 0x6ee1ca; continue; } // 6ee0d2: jne 0x6ee1ca
        pc = 0x6ee0d8; continue;
      case 0x6ee0d8:
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0xa, 8); // 6ee0d8: cmp byte ptr [eax + 0x11], 0xa
        if (!R.cL) { pc = 0x6ee1ca; continue; } // 6ee0dc: jge 0x6ee1ca
        pc = 0x6ee0e2; continue;
      case 0x6ee0e2:
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0xa, 8); // 6ee0e2: cmp byte ptr [eax + 0x12], 0xa
        if (!R.cL) { pc = 0x6ee1ca; continue; } // 6ee0e6: jge 0x6ee1ca
        pc = 0x6ee0ec; continue;
      case 0x6ee0ec:
        R.sub(R.m.u8(((R.eax + 0x13) | 0) >>> 0), 0xf, 8); // 6ee0ec: cmp byte ptr [eax + 0x13], 0xf
        if (!R.cL) { pc = 0x6ee1ca; continue; } // 6ee0f0: jge 0x6ee1ca
        pc = 0x6ee0f6; continue;
      case 0x6ee0f6:
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0xa, 8); // 6ee0f6: cmp byte ptr [eax + 0x14], 0xa
        if (!R.cL) { pc = 0x6ee1ca; continue; } // 6ee0fa: jge 0x6ee1ca
        pc = 0x6ee100; continue;
      case 0x6ee100:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0xa, 8); // 6ee100: cmp byte ptr [eax + 0x15], 0xa
        if (!R.cL) { pc = 0x6ee1ca; continue; } // 6ee104: jge 0x6ee1ca
        pc = 0x6ee10a; continue;
      case 0x6ee10a:
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ee10a: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.05000000074505806; // 6ee110: fmul dword ptr [0x96d424]
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee116: fstp dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ee11c: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.25; // 6ee122: fmul dword ptr [0x96d22c]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee128: fstp dword ptr [esi + 0xf1]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ee12e: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.25; // 6ee134: fmul dword ptr [0x96d22c]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee13a: fstp dword ptr [esi + 0x95]
        R.fpush(R.f32(((R.esi + 0x91) | 0))); // 6ee140: fld dword ptr [esi + 0x91]
        R.st[0] = R.st[0] * 0.25; // 6ee146: fmul dword ptr [0x96d22c]
        R.m.wf32(((R.esi + 0x91) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee14c: fstp dword ptr [esi + 0x91]
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6ee152: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] * 0.25; // 6ee155: fmul dword ptr [0x96d22c]
        R.m.wf32(((R.esi + 0x7d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee15b: fstp dword ptr [esi + 0x7d]
        R.fpush(R.f32(((R.esi + 0xad) | 0))); // 6ee15e: fld dword ptr [esi + 0xad]
        R.st[0] = R.st[0] * 0.8500000238418579; // 6ee164: fmul dword ptr [0x96d364]
        R.m.wf32(((R.esi + 0xad) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee16a: fstp dword ptr [esi + 0xad]
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 6ee170: fld dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] * 0.75; // 6ee176: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esi + 0xa9) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee17c: fstp dword ptr [esi + 0xa9]
        R.fpush(R.f32(((R.esi + 0xcd) | 0))); // 6ee182: fld dword ptr [esi + 0xcd]
        R.st[0] = R.st[0] * 0.5; // 6ee188: fmul dword ptr [0x968f18]
        R.m.wf32(((R.esi + 0xcd) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee18e: fstp dword ptr [esi + 0xcd]
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6ee194: fld dword ptr [esi + 0xc5]
        R.st[0] = R.st[0] * 0.5; // 6ee19a: fmul dword ptr [0x968f18]
        R.m.wf32(((R.esi + 0xc5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee1a0: fstp dword ptr [esi + 0xc5]
        R.fpush(R.f32(((R.esi + 0xdd) | 0))); // 6ee1a6: fld dword ptr [esi + 0xdd]
        R.st[0] = R.st[0] * 0.75; // 6ee1ac: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esi + 0xdd) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee1b2: fstp dword ptr [esi + 0xdd]
        R.fpush(R.f32(((R.esi + 0xb9) | 0))); // 6ee1b8: fld dword ptr [esi + 0xb9]
        R.st[0] = R.st[0] * 0.75; // 6ee1be: fmul dword ptr [0x96d248]
        R.m.wf32(((R.esi + 0xb9) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee1c4: fstp dword ptr [esi + 0xb9]
        pc = 0x6ee1ca; continue;
      case 0x6ee1ca:
        R.sub(((R.edx >>> 0) & 0xff), 0x24, 8); // 6ee1ca: cmp dl, 0x24
        if (!R.cL) { pc = 0x6ee1e0; continue; } // 6ee1cd: jge 0x6ee1e0
        pc = 0x6ee1cf; continue;
      case 0x6ee1cf:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ee1cf: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee1d2: movsx edx, byte ptr [ecx + 0x44]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ee1d6: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee1da: fild dword ptr [esp + 0x34]
        pc = 0x6ee1f5; continue; // 6ee1de: jmp 0x6ee1f5
      case 0x6ee1e0:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ee1e0: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee1e3: movsx ecx, byte ptr [eax + 0x44]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ee1e7: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee1eb: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.75; // 6ee1ef: fmul qword ptr [0x969040]
        pc = 0x6ee1f5; continue;
      case 0x6ee1f5:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee1f5: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee1f8: movsx edx, byte ptr [esi + 0x100]
        R.eax = (((R.m.u8(((R.ecx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee1ff: movsx eax, byte ptr [ecx + 0x5b]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ee203: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee207: fild dword ptr [esp + 0x34]
        R.edx = R.eax < 0 ? -1 : 0; // 6ee20b: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ee20c: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ee20e: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 6ee210: add eax, 0xa
        R.st[0] = R.st[0] + R.st[1]; // 6ee213: fadd st(1)
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ee215: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee219: fild dword ptr [esp + 0x34]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ee21d: test ecx, ecx
        R.st[0] = R.f32(((R.esp + 0x14) | 0)) / R.st[0]; // 6ee21f: fdivr dword ptr [esp + 0x14]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6ee223: fsubp st(1)
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 6ee225: fld dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.5; // 6ee229: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ee22f: faddp st(1)
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee231: fstp dword ptr [esi + 0xf5]
        R.fpop(); // 6ee237: fstp st(0)
        if (R.zf) { pc = 0x6ee24b; continue; } // 6ee239: je 0x6ee24b
        pc = 0x6ee23b; continue;
      case 0x6ee23b:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6ee23b: mov eax, dword ptr [ecx]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6ee23d: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6ee243: cmp eax, edx
        if (!R.cL) { pc = 0x6eeca2; continue; } // 6ee245: jge 0x6eeca2
        pc = 0x6ee24b; continue;
      case 0x6ee24b:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6ee24b: mov eax, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6ee24d: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6ee250: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ee253: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 6ee255: mov eax, dword ptr [0xae2d0c]
        R.sub(R.m.u8(((R.edx + R.eax + 0xa) | 0) >>> 0), 0x8, 8); // 6ee25a: cmp byte ptr [edx + eax + 0xa], 8
        if (R.cBE) { pc = 0x6ee2cd; continue; } // 6ee25f: jbe 0x6ee2cd
        pc = 0x6ee261; continue;
      case 0x6ee261:
        R.sub(R.m.u8(((R.ecx + 0x5b) | 0) >>> 0), 0xf, 8); // 6ee261: cmp byte ptr [ecx + 0x5b], 0xf
        if (!R.cL) { pc = 0x6ee2cd; continue; } // 6ee265: jge 0x6ee2cd
        pc = 0x6ee267; continue;
      case 0x6ee267:
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6ee267: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee26a: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0x7d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee270: fstp dword ptr [esi + 0x7d]
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee273: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee279: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee27f: fstp dword ptr [esi + 0xf5]
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ee285: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee28b: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee291: fstp dword ptr [esi + 0xf1]
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ee297: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee29d: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee2a3: fstp dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ee2a9: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee2af: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee2b5: fstp dword ptr [esi + 0x95]
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6ee2bb: fld dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee2c1: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0xc1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee2c7: fstp dword ptr [esi + 0xc1]
        pc = 0x6ee2cd; continue;
      case 0x6ee2cd:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6ee2cd: mov ebp, dword ptr [esp + 0x2c]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6ee2d1: test ebp, ebp
        if (R.zf) { pc = 0x6ee72e; continue; } // 6ee2d3: je 0x6ee72e
        pc = 0x6ee2d9; continue;
      case 0x6ee2d9:
        R.logic(R.m.u32(((R.ebp + 0x45) | 0) >>> 0) & 0x40000, 32); // 6ee2d9: test dword ptr [ebp + 0x45], 0x40000
        if (R.zf) { pc = 0x6ee36e; continue; } // 6ee2e0: je 0x6ee36e
        pc = 0x6ee2e6; continue;
      case 0x6ee2e6:
        R.push(0x32); // 6ee2e6: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ee2e8: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee2ed: mov ecx, dword ptr [esi + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ee2f0: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee2f3: movsx edx, byte ptr [ecx + 0x5a]
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee2f7: movsx ecx, byte ptr [esp + 0x12]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ee2fc: add edx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6ee2fe: cmp edx, eax
        if (!R.cL) { pc = 0x6ee36e; continue; } // 6ee300: jge 0x6ee36e
        pc = 0x6ee302; continue;
      case 0x6ee302:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee302: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee308: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee30e: fstp dword ptr [esi + 0xf5]
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ee314: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee31a: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee320: fstp dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ee326: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee32c: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee332: fstp dword ptr [esi + 0xf1]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ee338: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee33e: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee344: fstp dword ptr [esi + 0x95]
        R.fpush(R.f32(((R.esi + 0x91) | 0))); // 6ee34a: fld dword ptr [esi + 0x91]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee350: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0x91) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee356: fstp dword ptr [esi + 0x91]
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6ee35c: fld dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee362: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0xc1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee368: fstp dword ptr [esi + 0xc1]
        pc = 0x6ee36e; continue;
      case 0x6ee36e:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee36e: mov ecx, dword ptr [esi + 0x69]
        R.eax = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 6ee371: mov eax, dword ptr [ecx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee374: test eax, eax
        if (R.zf) { pc = 0x6ee45b; continue; } // 6ee376: je 0x6ee45b
        pc = 0x6ee37c; continue;
      case 0x6ee37c:
        R.sub(R.m.u8(((R.ebp + 0x44) | 0) >>> 0), 0xe7, 8); // 6ee37c: cmp byte ptr [ebp + 0x44], 0xe7
        if (!R.cL) { pc = 0x6ee45b; continue; } // 6ee380: jge 0x6ee45b
        pc = 0x6ee386; continue;
      case 0x6ee386:
        R.sub(R.m.u8(((R.eax + 0x44) | 0) >>> 0), 0xf, 8); // 6ee386: cmp byte ptr [eax + 0x44], 0xf
        if (!R.cL) { pc = 0x6ee45b; continue; } // 6ee38a: jge 0x6ee45b
        pc = 0x6ee390; continue;
      case 0x6ee390:
        R.sub(R.m.u8(((R.ecx + 0x5b) | 0) >>> 0), 0xa, 8); // 6ee390: cmp byte ptr [ecx + 0x5b], 0xa
        if (!R.cL) { pc = 0x6ee45b; continue; } // 6ee394: jge 0x6ee45b
        pc = 0x6ee39a; continue;
      case 0x6ee39a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6ee39a: mov ax, word ptr [eax + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0xea6, 16); // 6ee39e: cmp ax, 0xea6
        if (R.cLE) { pc = 0x6ee45b; continue; } // 6ee3a2: jle 0x6ee45b
        pc = 0x6ee3a8; continue;
      case 0x6ee3a8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee3a8: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ee3ab: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ee3b1: test dl, dl
        if (R.zf) { pc = 0x6ee3c0; continue; } // 6ee3b3: je 0x6ee3c0
        pc = 0x6ee3b5; continue;
      case 0x6ee3b5:
        R.edx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6ee3b5: mov edx, dword ptr [ecx + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6ee3bb: mov ecx, dword ptr [edx + 0x20]
        pc = 0x6ee3c9; continue; // 6ee3be: jmp 0x6ee3c9
      case 0x6ee3c0:
        R.ecx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6ee3c0: mov ecx, dword ptr [ecx + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ee3c6: mov ecx, dword ptr [ecx + 0x1c]
        pc = 0x6ee3c9; continue;
      case 0x6ee3c9:
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ee3c9: movsx edx, word ptr [ecx + 0x80]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ee3d0: movsx eax, ax
        R.edx = (R.add((R.edx >>> 0), 0xfa, 32)) | 0; // 6ee3d3: add edx, 0xfa
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6ee3d9: cmp eax, edx
        if (R.cLE) { pc = 0x6ee45b; continue; } // 6ee3db: jle 0x6ee45b
        pc = 0x6ee3dd; continue;
      case 0x6ee3dd:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee3dd: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee3e3: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee3e9: fstp dword ptr [esi + 0xf5]
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6ee3ef: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee3f2: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x7d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee3f8: fstp dword ptr [esi + 0x7d]
        R.sub(R.m.u8(((R.ebp + 0x44) | 0) >>> 0), 0xb5, 8); // 6ee3fb: cmp byte ptr [ebp + 0x44], 0xb5
        if (!R.cL) { pc = 0x6ee45b; continue; } // 6ee3ff: jge 0x6ee45b
        pc = 0x6ee401; continue;
      case 0x6ee401:
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ee401: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee407: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee40d: fstp dword ptr [esi + 0xf1]
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ee413: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee419: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee41f: fstp dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ee425: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee42b: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee431: fstp dword ptr [esi + 0x95]
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6ee437: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee43d: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x99) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee443: fstp dword ptr [esi + 0x99]
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6ee449: fld dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee44f: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0xc1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee455: fstp dword ptr [esi + 0xc1]
        pc = 0x6ee45b; continue;
      case 0x6ee45b:
        R.logic(R.m.u8(((R.ebp + 0x45) | 0) >>> 0) & 0x17, 8); // 6ee45b: test byte ptr [ebp + 0x45], 0x17
        if (R.zf) { pc = 0x6ee497; continue; } // 6ee45f: je 0x6ee497
        pc = 0x6ee461; continue;
      case 0x6ee461:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee461: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee464: mov cl, byte ptr [eax + 0x5b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6ee467: cmp cl, 0xf
        if (R.cLE) { pc = 0x6ee480; continue; } // 6ee46a: jle 0x6ee480
        pc = 0x6ee46c; continue;
      case 0x6ee46c:
        R.sub(R.m.u8(((R.eax + 0x57) | 0) >>> 0), 0xf, 8); // 6ee46c: cmp byte ptr [eax + 0x57], 0xf
        if (R.cLE) { pc = 0x6ee480; continue; } // 6ee470: jle 0x6ee480
        pc = 0x6ee472; continue;
      case 0x6ee472:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee472: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 1.100000023841858; // 6ee478: fmul dword ptr [0x96a33c]
        pc = 0x6ee491; continue; // 6ee47e: jmp 0x6ee491
      case 0x6ee480:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 6ee480: cmp cl, 5
        if (!R.cL) { pc = 0x6ee497; continue; } // 6ee483: jge 0x6ee497
        pc = 0x6ee485; continue;
      case 0x6ee485:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee485: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee48b: fmul dword ptr [0x96a32c]
        pc = 0x6ee491; continue;
      case 0x6ee491:
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee491: fstp dword ptr [esi + 0xf5]
        pc = 0x6ee497; continue;
      case 0x6ee497:
        R.logic(R.m.u32(((R.ebp + 0x45) | 0) >>> 0) & 0x2088, 32); // 6ee497: test dword ptr [ebp + 0x45], 0x2088
        if (R.zf) { pc = 0x6ee4cc; continue; } // 6ee49e: je 0x6ee4cc
        pc = 0x6ee4a0; continue;
      case 0x6ee4a0:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee4a0: mov eax, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6ee4a3: mov ecx, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x109a, 16); // 6ee4a6: cmp word ptr [ecx + 0xb], 0x109a
        if (R.cLE) { pc = 0x6ee4b4; continue; } // 6ee4ac: jle 0x6ee4b4
        pc = 0x6ee4ae; continue;
      case 0x6ee4ae:
        R.sub(R.m.u8(((R.eax + 0x5b) | 0) >>> 0), 0xa, 8); // 6ee4ae: cmp byte ptr [eax + 0x5b], 0xa
        if (R.cL) { pc = 0x6ee4ba; continue; } // 6ee4b2: jl 0x6ee4ba
        pc = 0x6ee4b4; continue;
      case 0x6ee4b4:
        R.sub(R.m.u8(((R.eax + 0x5b) | 0) >>> 0), 0x5, 8); // 6ee4b4: cmp byte ptr [eax + 0x5b], 5
        if (!R.cL) { pc = 0x6ee4cc; continue; } // 6ee4b8: jge 0x6ee4cc
        pc = 0x6ee4ba; continue;
      case 0x6ee4ba:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee4ba: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee4c0: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee4c6: fstp dword ptr [esi + 0xf5]
        pc = 0x6ee4cc; continue;
      case 0x6ee4cc:
        R.logic(R.m.u32(((R.ebp + 0x45) | 0) >>> 0) & 0x38da00, 32); // 6ee4cc: test dword ptr [ebp + 0x45], 0x38da00
        if (R.zf) { pc = 0x6ee503; continue; } // 6ee4d3: je 0x6ee503
        pc = 0x6ee4d5; continue;
      case 0x6ee4d5:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee4d5: mov edx, dword ptr [esi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee4d8: mov al, byte ptr [edx + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6ee4db: cmp al, 1
        if (!R.zf) { pc = 0x6ee4ed; continue; } // 6ee4dd: jne 0x6ee4ed
        pc = 0x6ee4df; continue;
      case 0x6ee4df:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee4df: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.800000011920929; // 6ee4e5: fmul dword ptr [0x96d38c]
        pc = 0x6ee4fd; continue; // 6ee4eb: jmp 0x6ee4fd
      case 0x6ee4ed:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ee4ed: cmp al, 6
        if (!R.cL) { pc = 0x6ee503; continue; } // 6ee4ef: jge 0x6ee503
        pc = 0x6ee4f1; continue;
      case 0x6ee4f1:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee4f1: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee4f7: fmul dword ptr [0x96b014]
        pc = 0x6ee4fd; continue;
      case 0x6ee4fd:
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee4fd: fstp dword ptr [esi + 0xf5]
        pc = 0x6ee503; continue;
      case 0x6ee503:
        R.eax = (R.m.u32(((R.ebp + 0x45) | 0) >>> 0)) | 0; // 6ee503: mov eax, dword ptr [ebp + 0x45]
        R.edi = (0x1482) | 0; // 6ee506: mov edi, 0x1482
        R.logic((R.eax >>> 0) & 0x20000, 32); // 6ee50b: test eax, 0x20000
        if (R.zf) { pc = 0x6ee61d; continue; } // 6ee510: je 0x6ee61d
        pc = 0x6ee516; continue;
      case 0x6ee516:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee516: mov eax, dword ptr [esi + 0x69]
        R.sub(R.m.u8(((R.eax + 0x5a) | 0) >>> 0), 0x5, 8); // 6ee519: cmp byte ptr [eax + 0x5a], 5
        if (!R.cL) { pc = 0x6ee59c; continue; } // 6ee51d: jge 0x6ee59c
        pc = 0x6ee51f; continue;
      case 0x6ee51f:
        R.sub(R.m.u8(((R.eax + 0x5b) | 0) >>> 0), 0x6, 8); // 6ee51f: cmp byte ptr [eax + 0x5b], 6
        if (!R.cL) { pc = 0x6ee59c; continue; } // 6ee523: jge 0x6ee59c
        pc = 0x6ee525; continue;
      case 0x6ee525:
        R.sub(R.m.u8(((R.eax + 0x5d) | 0) >>> 0), 0xa, 8); // 6ee525: cmp byte ptr [eax + 0x5d], 0xa
        if (!R.cL) { pc = 0x6ee59c; continue; } // 6ee529: jge 0x6ee59c
        pc = 0x6ee52b; continue;
      case 0x6ee52b:
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6ee52b: mov eax, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 6ee52e: cmp word ptr [eax + 0xd], di
        if (R.cLE) { pc = 0x6ee59c; continue; } // 6ee532: jle 0x6ee59c
        pc = 0x6ee534; continue;
      case 0x6ee534:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee534: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.800000011920929; // 6ee53a: fmul dword ptr [0x96d38c]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee540: fstp dword ptr [esi + 0xf5]
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ee546: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee54c: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee552: fstp dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ee558: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee55e: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee564: fstp dword ptr [esi + 0xf1]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ee56a: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee570: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee576: fstp dword ptr [esi + 0x95]
        R.fpush(R.f32(((R.esi + 0x91) | 0))); // 6ee57c: fld dword ptr [esi + 0x91]
        R.st[0] = R.st[0] * 0.800000011920929; // 6ee582: fmul dword ptr [0x96d38c]
        R.m.wf32(((R.esi + 0x91) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee588: fstp dword ptr [esi + 0x91]
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6ee58e: fld dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee594: fmul dword ptr [0x96a32c]
        pc = 0x6ee617; continue; // 6ee59a: jmp 0x6ee617
      case 0x6ee59c:
        R.push(0x14); // 6ee59c: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ee59e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee5a3: mov ecx, dword ptr [esi + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ee5a6: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee5a9: movsx edx, byte ptr [ecx + 0x5a]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6ee5ad: cmp edx, eax
        if (!R.cL) { pc = 0x6ee61d; continue; } // 6ee5af: jge 0x6ee61d
        pc = 0x6ee5b1; continue;
      case 0x6ee5b1:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee5b1: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee5b7: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee5bd: fstp dword ptr [esi + 0xf5]
        R.fpush(R.f32(((R.esi + 0x91) | 0))); // 6ee5c3: fld dword ptr [esi + 0x91]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee5c9: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0x91) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee5cf: fstp dword ptr [esi + 0x91]
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ee5d5: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee5db: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee5e1: fstp dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ee5e7: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee5ed: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee5f3: fstp dword ptr [esi + 0xf1]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ee5f9: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee5ff: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee605: fstp dword ptr [esi + 0x95]
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6ee60b: fld dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee611: fmul dword ptr [0x96b014]
        pc = 0x6ee617; continue;
      case 0x6ee617:
        R.m.wf32(((R.esi + 0xc1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee617: fstp dword ptr [esi + 0xc1]
        pc = 0x6ee61d; continue;
      case 0x6ee61d:
        R.logic(R.m.u8(((R.ebp + 0x45) | 0) >>> 0) & 0x40, 8); // 6ee61d: test byte ptr [ebp + 0x45], 0x40
        if (R.zf) { pc = 0x6ee72e; continue; } // 6ee621: je 0x6ee72e
        pc = 0x6ee627; continue;
      case 0x6ee627:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee627: mov eax, dword ptr [esi + 0x69]
        R.sub(R.m.u8(((R.eax + 0x5a) | 0) >>> 0), 0x5, 8); // 6ee62a: cmp byte ptr [eax + 0x5a], 5
        if (!R.cL) { pc = 0x6ee6ad; continue; } // 6ee62e: jge 0x6ee6ad
        pc = 0x6ee630; continue;
      case 0x6ee630:
        R.sub(R.m.u8(((R.eax + 0x5b) | 0) >>> 0), 0x6, 8); // 6ee630: cmp byte ptr [eax + 0x5b], 6
        if (!R.cL) { pc = 0x6ee6ad; continue; } // 6ee634: jge 0x6ee6ad
        pc = 0x6ee636; continue;
      case 0x6ee636:
        R.sub(R.m.u8(((R.eax + 0x5d) | 0) >>> 0), 0xa, 8); // 6ee636: cmp byte ptr [eax + 0x5d], 0xa
        if (!R.cL) { pc = 0x6ee6ad; continue; } // 6ee63a: jge 0x6ee6ad
        pc = 0x6ee63c; continue;
      case 0x6ee63c:
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6ee63c: mov eax, dword ptr [eax + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 6ee63f: cmp word ptr [eax + 0xd], di
        if (R.cLE) { pc = 0x6ee6ad; continue; } // 6ee643: jle 0x6ee6ad
        pc = 0x6ee645; continue;
      case 0x6ee645:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee645: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.800000011920929; // 6ee64b: fmul dword ptr [0x96d38c]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee651: fstp dword ptr [esi + 0xf5]
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ee657: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee65d: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee663: fstp dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ee669: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee66f: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee675: fstp dword ptr [esi + 0xf1]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ee67b: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee681: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee687: fstp dword ptr [esi + 0x95]
        R.fpush(R.f32(((R.esi + 0x91) | 0))); // 6ee68d: fld dword ptr [esi + 0x91]
        R.st[0] = R.st[0] * 0.800000011920929; // 6ee693: fmul dword ptr [0x96d38c]
        R.m.wf32(((R.esi + 0x91) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee699: fstp dword ptr [esi + 0x91]
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6ee69f: fld dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee6a5: fmul dword ptr [0x96a32c]
        pc = 0x6ee728; continue; // 6ee6ab: jmp 0x6ee728
      case 0x6ee6ad:
        R.push(0x19); // 6ee6ad: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ee6af: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee6b4: mov ecx, dword ptr [esi + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ee6b7: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee6ba: movsx edx, byte ptr [ecx + 0x5a]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6ee6be: cmp edx, eax
        if (!R.cL) { pc = 0x6ee72e; continue; } // 6ee6c0: jge 0x6ee72e
        pc = 0x6ee6c2; continue;
      case 0x6ee6c2:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee6c2: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee6c8: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee6ce: fstp dword ptr [esi + 0xf5]
        R.fpush(R.f32(((R.esi + 0x91) | 0))); // 6ee6d4: fld dword ptr [esi + 0x91]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee6da: fmul dword ptr [0x96b014]
        R.m.wf32(((R.esi + 0x91) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee6e0: fstp dword ptr [esi + 0x91]
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ee6e6: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee6ec: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x9d) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee6f2: fstp dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ee6f8: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee6fe: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0xf1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee704: fstp dword ptr [esi + 0xf1]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6ee70a: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.8999999761581421; // 6ee710: fmul dword ptr [0x96a32c]
        R.m.wf32(((R.esi + 0x95) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee716: fstp dword ptr [esi + 0x95]
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6ee71c: fld dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] * 0.949999988079071; // 6ee722: fmul dword ptr [0x96b014]
        pc = 0x6ee728; continue;
      case 0x6ee728:
        R.m.wf32(((R.esi + 0xc1) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee728: fstp dword ptr [esi + 0xc1]
        pc = 0x6ee72e; continue;
      case 0x6ee72e:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ee72e: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ee734: mov ecx, dword ptr [eax + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee73a: mov dl, byte ptr [ecx + 0x40]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ee73d: test dl, dl
        if (R.zf) { pc = 0x6eeca2; continue; } // 6ee73f: je 0x6eeca2
        pc = 0x6ee745; continue;
      case 0x6ee745:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee745: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ee748: test cl, cl
        if (!R.zf) { pc = 0x6ee757; continue; } // 6ee74a: jne 0x6ee757
        pc = 0x6ee74c; continue;
      case 0x6ee74c:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ee74c: mov edx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6ee752: mov eax, dword ptr [edx + 0x20]
        pc = 0x6ee760; continue; // 6ee755: jmp 0x6ee760
      case 0x6ee757:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ee757: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6ee75d: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6ee760; continue;
      case 0x6ee760:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee760: mov ecx, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6ee763: push eax
        R.push((R.ecx >>> 0)); // 6ee764: push ecx
        R.call(0x547d30, { n: 2, thisEcx: false, calleeClean: false }); // 6ee765: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ee76a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee76d: test eax, eax
        if (R.zf) { pc = 0x6ee7a7; continue; } // 6ee76f: je 0x6ee7a7
        pc = 0x6ee771; continue;
      case 0x6ee771:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee771: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] + 5.0; // 6ee777: fadd dword ptr [0x968990]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee77d: mov edx, dword ptr [esi + 0x69]
        R.ecx = (0x19) | 0; // 6ee780: mov ecx, 0x19
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee785: fstp dword ptr [esi + 0xf5]
        R.eax = (((R.m.u8(((R.edx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee78b: movsx eax, byte ptr [edx + 0x5b]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ee78f: sub ecx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ee791: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee795: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.20000000298023224; // 6ee799: fmul dword ptr [0x96d668]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x75) | 0)); // 6ee79f: fadd dword ptr [esi + 0x75]
        pc = 0x6ee829; continue; // 6ee7a2: jmp 0x6ee829
      case 0x6ee7a7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee7a7: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ee7aa: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ee7b0: test cl, cl
        if (!R.zf) { pc = 0x6ee7bf; continue; } // 6ee7b2: jne 0x6ee7bf
        pc = 0x6ee7b4; continue;
      case 0x6ee7b4:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ee7b4: mov edx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6ee7ba: mov eax, dword ptr [edx + 0x20]
        pc = 0x6ee7c8; continue; // 6ee7bd: jmp 0x6ee7c8
      case 0x6ee7bf:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ee7bf: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6ee7c5: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6ee7c8; continue;
      case 0x6ee7c8:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee7c8: mov ecx, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6ee7cb: push eax
        R.push((R.ecx >>> 0)); // 6ee7cc: push ecx
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 6ee7cd: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ee7d2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee7d5: test eax, eax
        if (R.zf) { pc = 0x6ee82c; continue; } // 6ee7d7: je 0x6ee82c
        pc = 0x6ee7d9; continue;
      case 0x6ee7d9:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee7d9: mov eax, dword ptr [esi + 0x69]
        R.ecx = (0x32) | 0; // 6ee7dc: mov ecx, 0x32
        R.edx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee7e1: movsx edx, byte ptr [eax + 0x5b]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6ee7e5: sub ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee7e7: movsx edx, byte ptr [eax + 0x59]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6ee7eb: sub ecx, edx
        R.edx = (0x32) | 0; // 6ee7ed: mov edx, 0x32
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ee7f2: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee7f6: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.10000000149011612; // 6ee7fa: fmul dword ptr [0x96afc4]
        R.st[0] = R.f32(((R.esi + 0xf5) | 0)) - R.st[0]; // 6ee800: fsubr dword ptr [esi + 0xf5]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee806: fstp dword ptr [esi + 0xf5]
        R.ecx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee80c: movsx ecx, byte ptr [eax + 0x5b]
        R.eax = (((R.m.u8(((R.eax + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee810: movsx eax, byte ptr [eax + 0x59]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ee814: sub edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ee816: sub edx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ee818: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee81c: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.10000000149011612; // 6ee820: fmul dword ptr [0x96afc4]
        R.st[0] = R.f32(((R.esi + 0x75) | 0)) - R.st[0]; // 6ee826: fsubr dword ptr [esi + 0x75]
        pc = 0x6ee829; continue;
      case 0x6ee829:
        R.m.wf32(((R.esi + 0x75) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee829: fstp dword ptr [esi + 0x75]
        pc = 0x6ee82c; continue;
      case 0x6ee82c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee82c: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ee82f: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ee831: sete cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ee834: movsx eax, cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ee837: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6ee83d: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6ee840: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee843: mov edx, dword ptr [esi + 0x69]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6ee846: shl eax, 4
        R.push((R.edx >>> 0)); // 6ee849: push edx
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x904d) | 0) >>> 0)) | 0; // 6ee84a: mov eax, dword ptr [eax + ecx + 0x904d]
        R.push((R.eax >>> 0)); // 6ee851: push eax
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 6ee852: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ee857: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee85a: test eax, eax
        if (R.zf) { pc = 0x6ee894; continue; } // 6ee85c: je 0x6ee894
        pc = 0x6ee85e; continue;
      case 0x6ee85e:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee85e: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] + 5.0; // 6ee864: fadd dword ptr [0x968990]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee86a: mov eax, dword ptr [esi + 0x69]
        R.edx = (0x19) | 0; // 6ee86d: mov edx, 0x19
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee872: fstp dword ptr [esi + 0xf5]
        R.ecx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee878: movsx ecx, byte ptr [eax + 0x5b]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ee87c: sub edx, ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ee87e: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee882: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.20000000298023224; // 6ee886: fmul dword ptr [0x96d668]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x75) | 0)); // 6ee88c: fadd dword ptr [esi + 0x75]
        pc = 0x6ee916; continue; // 6ee88f: jmp 0x6ee916
      case 0x6ee894:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee894: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ee897: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ee899: sete al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ee89c: movsx eax, al
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6ee89f: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6ee8a2: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ee8a5: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee8ab: mov ecx, dword ptr [esi + 0x69]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6ee8ae: shl edx, 4
        R.push((R.ecx >>> 0)); // 6ee8b1: push ecx
        R.eax = (R.m.u32(((R.edx + R.eax + 0x904d) | 0) >>> 0)) | 0; // 6ee8b2: mov eax, dword ptr [edx + eax + 0x904d]
        R.push((R.eax >>> 0)); // 6ee8b9: push eax
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 6ee8ba: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ee8bf: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee8c2: test eax, eax
        if (R.zf) { pc = 0x6ee919; continue; } // 6ee8c4: je 0x6ee919
        pc = 0x6ee8c6; continue;
      case 0x6ee8c6:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee8c6: mov eax, dword ptr [esi + 0x69]
        R.ecx = (0x32) | 0; // 6ee8c9: mov ecx, 0x32
        R.edx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee8ce: movsx edx, byte ptr [eax + 0x5b]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6ee8d2: sub ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee8d4: movsx edx, byte ptr [eax + 0x59]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6ee8d8: sub ecx, edx
        R.edx = (0x32) | 0; // 6ee8da: mov edx, 0x32
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ee8df: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee8e3: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.10000000149011612; // 6ee8e7: fmul dword ptr [0x96afc4]
        R.st[0] = R.f32(((R.esi + 0xf5) | 0)) - R.st[0]; // 6ee8ed: fsubr dword ptr [esi + 0xf5]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee8f3: fstp dword ptr [esi + 0xf5]
        R.ecx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee8f9: movsx ecx, byte ptr [eax + 0x5b]
        R.eax = (((R.m.u8(((R.eax + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee8fd: movsx eax, byte ptr [eax + 0x59]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ee901: sub edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ee903: sub edx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6ee905: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee909: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.10000000149011612; // 6ee90d: fmul dword ptr [0x96afc4]
        R.st[0] = R.f32(((R.esi + 0x75) | 0)) - R.st[0]; // 6ee913: fsubr dword ptr [esi + 0x75]
        pc = 0x6ee916; continue;
      case 0x6ee916:
        R.m.wf32(((R.esi + 0x75) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee916: fstp dword ptr [esi + 0x75]
        pc = 0x6ee919; continue;
      case 0x6ee919:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee919: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ee91c: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ee922: test cl, cl
        if (R.zf) { pc = 0x6ee931; continue; } // 6ee924: je 0x6ee931
        pc = 0x6ee926; continue;
      case 0x6ee926:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ee926: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6ee92c: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6ee93a; continue; // 6ee92f: jmp 0x6ee93a
      case 0x6ee931:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ee931: mov edx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6ee937: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6ee93a; continue;
      case 0x6ee93a:
        R.push((R.eax >>> 0)); // 6ee93a: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee93b: mov eax, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6ee93e: push eax
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 6ee93f: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ee944: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee947: test eax, eax
        if (R.zf) { pc = 0x6ee959; continue; } // 6ee949: je 0x6ee959
        pc = 0x6ee94b; continue;
      case 0x6ee94b:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ee94b: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] + 5.0; // 6ee951: fadd dword ptr [0x968990]
        pc = 0x6ee9ad; continue; // 6ee957: jmp 0x6ee9ad
      case 0x6ee959:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ee959: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ee95c: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ee962: test cl, cl
        if (R.zf) { pc = 0x6ee971; continue; } // 6ee964: je 0x6ee971
        pc = 0x6ee966; continue;
      case 0x6ee966:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ee966: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6ee96c: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6ee97a; continue; // 6ee96f: jmp 0x6ee97a
      case 0x6ee971:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ee971: mov edx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6ee977: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6ee97a; continue;
      case 0x6ee97a:
        R.push((R.eax >>> 0)); // 6ee97a: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee97b: mov eax, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6ee97e: push eax
        R.call(0x547d30, { n: 2, thisEcx: false, calleeClean: false }); // 6ee97f: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ee984: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee987: test eax, eax
        if (R.zf) { pc = 0x6ee9b3; continue; } // 6ee989: je 0x6ee9b3
        pc = 0x6ee98b; continue;
      case 0x6ee98b:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee98b: mov ecx, dword ptr [esi + 0x69]
        R.eax = (0x19) | 0; // 6ee98e: mov eax, 0x19
        R.edx = (((R.m.u8(((R.ecx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee993: movsx edx, byte ptr [ecx + 0x5b]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ee997: sub eax, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6ee999: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee99d: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.20000000298023224; // 6ee9a1: fmul dword ptr [0x96d668]
        R.st[0] = R.f32(((R.esi + 0xf5) | 0)) - R.st[0]; // 6ee9a7: fsubr dword ptr [esi + 0xf5]
        pc = 0x6ee9ad; continue;
      case 0x6ee9ad:
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6ee9ad: fstp dword ptr [esi + 0xf5]
        pc = 0x6ee9b3; continue;
      case 0x6ee9b3:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee9b3: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6ee9b7: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6ee9ba: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ee9bd: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee9c3: mov ecx, dword ptr [esi + 0x69]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6ee9c6: shl edx, 4
        R.push((R.ecx >>> 0)); // 6ee9c9: push ecx
        R.eax = (R.m.u32(((R.edx + R.eax + 0x904d) | 0) >>> 0)) | 0; // 6ee9ca: mov eax, dword ptr [edx + eax + 0x904d]
        R.push((R.eax >>> 0)); // 6ee9d1: push eax
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 6ee9d2: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ee9d7: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ee9da: test eax, eax
        if (R.zf) { pc = 0x6eea27; continue; } // 6ee9dc: je 0x6eea27
        pc = 0x6ee9de; continue;
      case 0x6ee9de:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ee9de: mov eax, dword ptr [esi + 0x69]
        R.ecx = (0x19) | 0; // 6ee9e1: mov ecx, 0x19
        R.edx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ee9e6: movsx edx, byte ptr [eax + 0x5b]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6ee9ea: sub ecx, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6ee9ec: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6ee9f0: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.20000000298023224; // 6ee9f4: fmul dword ptr [0x96d668]
        R.st[0] = R.f32(((R.esi + 0xf5) | 0)) - R.st[0]; // 6ee9fa: fsubr dword ptr [esi + 0xf5]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6eea00: fstp dword ptr [esi + 0xf5]
        R.edx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eea06: movsx edx, byte ptr [eax + 0x5b]
        R.eax = (0x19) | 0; // 6eea0a: mov eax, 0x19
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eea0f: sub eax, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6eea11: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eea15: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.20000000298023224; // 6eea19: fmul dword ptr [0x96d668]
        R.st[0] = R.f32(((R.esi + 0xe1) | 0)) - R.st[0]; // 6eea1f: fsubr dword ptr [esi + 0xe1]
        pc = 0x6eea70; continue; // 6eea25: jmp 0x6eea70
      case 0x6eea27:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eea27: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6eea2b: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6eea2e: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eea31: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eea37: mov ecx, dword ptr [esi + 0x69]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6eea3a: shl edx, 4
        R.push((R.ecx >>> 0)); // 6eea3d: push ecx
        R.eax = (R.m.u32(((R.edx + R.eax + 0x904d) | 0) >>> 0)) | 0; // 6eea3e: mov eax, dword ptr [edx + eax + 0x904d]
        R.push((R.eax >>> 0)); // 6eea45: push eax
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 6eea46: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eea4b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eea4e: test eax, eax
        if (R.zf) { pc = 0x6eea76; continue; } // 6eea50: je 0x6eea76
        pc = 0x6eea52; continue;
      case 0x6eea52:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6eea52: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] + 5.0; // 6eea58: fadd dword ptr [0x968990]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6eea5e: fstp dword ptr [esi + 0xf5]
        R.fpush(R.f32(((R.esi + 0xe1) | 0))); // 6eea64: fld dword ptr [esi + 0xe1]
        R.st[0] = R.st[0] + 5.0; // 6eea6a: fadd dword ptr [0x968990]
        pc = 0x6eea70; continue;
      case 0x6eea70:
        R.m.wf32(((R.esi + 0xe1) | 0) >>> 0, R.st[0]); R.fpop(); // 6eea70: fstp dword ptr [esi + 0xe1]
        pc = 0x6eea76; continue;
      case 0x6eea76:
        R.edi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eea76: mov edi, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eea7c: mov bl, byte ptr [esi + 0x27]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6eea7f: test bl, bl
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6eea81: mov ecx, dword ptr [edi + 0x4792]
        if (R.zf) { pc = 0x6eea98; continue; } // 6eea87: je 0x6eea98
        pc = 0x6eea89; continue;
      case 0x6eea89:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eea89: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6eea8c: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eea8f: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eea91: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6eea93: sete al
        pc = 0x6eeaa5; continue; // 6eea96: jmp 0x6eeaa5
      case 0x6eea98:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eea98: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6eea9b: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eea9e: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eeaa0: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6eeaa2: sete al
        pc = 0x6eeaa5; continue;
      case 0x6eeaa5:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eeaa5: movsx edx, al
        R.push(0x0); // 6eeaa8: push 0
        R.push((R.edx >>> 0)); // 6eeaaa: push edx
        R.push((R.ecx >>> 0)); // 6eeaab: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6eeaac: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6eeab2: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eeab7: movsx ecx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eeaba: movsx eax, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6eeabd: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6eeac0: lea eax, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eeac3: mov edx, dword ptr [esi + 0x69]
        R.push((R.edx >>> 0)); // 6eeac6: push edx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6eeac7: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eeace: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6eead0: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eead3: sub ecx, eax
        R.eax = (((R.edi + R.ecx * 2 + 0x4796) | 0)) | 0; // 6eead5: lea eax, [edi + ecx*2 + 0x4796]
        R.eax = (R.m.u32(((R.edi + R.ecx * 2 + 0x47ff) | 0) >>> 0)) | 0; // 6eeadc: mov eax, dword ptr [edi + ecx*2 + 0x47ff]
        R.push((R.eax >>> 0)); // 6eeae3: push eax
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 6eeae4: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eeae9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eeaec: test eax, eax
        if (R.zf) { pc = 0x6eeb3c; continue; } // 6eeaee: je 0x6eeb3c
        pc = 0x6eeaf0; continue;
      case 0x6eeaf0:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eeaf0: mov eax, dword ptr [esi + 0x69]
        R.edx = (0x19) | 0; // 6eeaf3: mov edx, 0x19
        R.ecx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eeaf8: movsx ecx, byte ptr [eax + 0x5b]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6eeafc: sub edx, ecx
        R.ecx = (0x19) | 0; // 6eeafe: mov ecx, 0x19
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6eeb03: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eeb07: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.20000000298023224; // 6eeb0b: fmul dword ptr [0x96d668]
        R.st[0] = R.f32(((R.esi + 0xf5) | 0)) - R.st[0]; // 6eeb11: fsubr dword ptr [esi + 0xf5]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6eeb17: fstp dword ptr [esi + 0xf5]
        R.eax = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eeb1d: movsx eax, byte ptr [eax + 0x5b]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eeb21: sub ecx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6eeb23: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eeb27: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.20000000298023224; // 6eeb2b: fmul dword ptr [0x96d668]
        R.st[0] = R.f32(((R.esi + 0xe1) | 0)) - R.st[0]; // 6eeb31: fsubr dword ptr [esi + 0xe1]
        pc = 0x6eebd4; continue; // 6eeb37: jmp 0x6eebd4
      case 0x6eeb3c:
        R.edi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eeb3c: mov edi, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eeb42: mov bl, byte ptr [esi + 0x27]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6eeb45: test bl, bl
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6eeb47: mov ecx, dword ptr [edi + 0x4792]
        if (R.zf) { pc = 0x6eeb5e; continue; } // 6eeb4d: je 0x6eeb5e
        pc = 0x6eeb4f; continue;
      case 0x6eeb4f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eeb4f: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6eeb52: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eeb55: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eeb57: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6eeb59: sete al
        pc = 0x6eeb6b; continue; // 6eeb5c: jmp 0x6eeb6b
      case 0x6eeb5e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eeb5e: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6eeb61: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eeb64: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eeb66: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6eeb68: sete al
        pc = 0x6eeb6b; continue;
      case 0x6eeb6b:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eeb6b: movsx edx, al
        R.push(0x0); // 6eeb6e: push 0
        R.push((R.edx >>> 0)); // 6eeb70: push edx
        R.push((R.ecx >>> 0)); // 6eeb71: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6eeb72: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6eeb78: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eeb7d: movsx ecx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eeb80: movsx eax, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6eeb83: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6eeb86: lea eax, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eeb89: mov edx, dword ptr [esi + 0x69]
        R.push((R.edx >>> 0)); // 6eeb8c: push edx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6eeb8d: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eeb94: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6eeb96: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eeb99: sub ecx, eax
        R.eax = (((R.edi + R.ecx * 2 + 0x4796) | 0)) | 0; // 6eeb9b: lea eax, [edi + ecx*2 + 0x4796]
        R.eax = (R.m.u32(((R.edi + R.ecx * 2 + 0x47ff) | 0) >>> 0)) | 0; // 6eeba2: mov eax, dword ptr [edi + ecx*2 + 0x47ff]
        R.push((R.eax >>> 0)); // 6eeba9: push eax
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 6eebaa: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6eebaf: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eebb2: test eax, eax
        if (R.zf) { pc = 0x6eebda; continue; } // 6eebb4: je 0x6eebda
        pc = 0x6eebb6; continue;
      case 0x6eebb6:
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6eebb6: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] + 5.0; // 6eebbc: fadd dword ptr [0x968990]
        R.m.wf32(((R.esi + 0xf5) | 0) >>> 0, R.st[0]); R.fpop(); // 6eebc2: fstp dword ptr [esi + 0xf5]
        R.fpush(R.f32(((R.esi + 0xe1) | 0))); // 6eebc8: fld dword ptr [esi + 0xe1]
        R.st[0] = R.st[0] + 5.0; // 6eebce: fadd dword ptr [0x968990]
        pc = 0x6eebd4; continue;
      case 0x6eebd4:
        R.m.wf32(((R.esi + 0xe1) | 0) >>> 0, R.st[0]); R.fpop(); // 6eebd4: fstp dword ptr [esi + 0xe1]
        pc = 0x6eebda; continue;
      case 0x6eebda:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6eebda: mov ecx, dword ptr [esp + 0x2c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eebde: test ecx, ecx
        if (R.zf) { pc = 0x6eeca2; continue; } // 6eebe0: je 0x6eeca2
        pc = 0x6eebe6; continue;
      case 0x6eebe6:
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 6eebe6: mov eax, dword ptr [ecx + 0x10]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6eebe9: cmp eax, -1
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6eebec: mov dword ptr [esp + 0x34], eax
        if (R.cLE) { pc = 0x6eec44; continue; } // 6eebf0: jle 0x6eec44
        pc = 0x6eebf2; continue;
      case 0x6eebf2:
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 6eebf2: mov eax, dword ptr [ecx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eebf5: test eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6eebf7: mov dword ptr [esp + 0x2c], eax
        if (R.cLE) { pc = 0x6eec44; continue; } // 6eebfb: jle 0x6eec44
        pc = 0x6eebfd; continue;
      case 0x6eebfd:
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eebfd: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 40.0; // 6eec01: fmul dword ptr [0x96d664]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x2c) | 0) >>> 0); // 6eec07: fidiv dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 1.01); // 6eec0b: fcom qword ptr [0x96afa8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6eec11: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6eec13: test ah, 0x41
        if (!R.zf) { pc = 0x6eec42; continue; } // 6eec16: jne 0x6eec42
        pc = 0x6eec18; continue;
      case 0x6eec18:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eec18: mov eax, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eec1b: movsx edx, byte ptr [eax + 0x5b]
        R.eax = (0x19) | 0; // 6eec1f: mov eax, 0x19
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eec24: sub eax, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6eec26: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eec2a: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * R.st[1]; // 6eec2e: fmul st(1)
        R.st[0] = R.st[0] * 0.13333334028720856; // 6eec30: fmul dword ptr [0x96d660]
        R.st[0] = R.f32(((R.esi + 0xe1) | 0)) - R.st[0]; // 6eec36: fsubr dword ptr [esi + 0xe1]
        R.m.wf32(((R.esi + 0xe1) | 0) >>> 0, R.st[0]); R.fpop(); // 6eec3c: fstp dword ptr [esi + 0xe1]
        pc = 0x6eec42; continue;
      case 0x6eec42:
        R.fpop(); // 6eec42: fstp st(0)
        pc = 0x6eec44; continue;
      case 0x6eec44:
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6eec44: mov eax, dword ptr [ecx + 0x14]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6eec47: cmp eax, -1
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6eec4a: mov dword ptr [esp + 0x34], eax
        if (R.cLE) { pc = 0x6eeca2; continue; } // 6eec4e: jle 0x6eeca2
        pc = 0x6eec50; continue;
      case 0x6eec50:
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 6eec50: mov eax, dword ptr [ecx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eec53: test eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6eec55: mov dword ptr [esp + 0x2c], eax
        if (R.cLE) { pc = 0x6eeca2; continue; } // 6eec59: jle 0x6eeca2
        pc = 0x6eec5b; continue;
      case 0x6eec5b:
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eec5b: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 40.0; // 6eec5f: fmul dword ptr [0x96d664]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x2c) | 0) >>> 0); // 6eec65: fidiv dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 1.01); // 6eec69: fcom qword ptr [0x96afa8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6eec6f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6eec71: test ah, 0x41
        if (!R.zf) { pc = 0x6eeca0; continue; } // 6eec74: jne 0x6eeca0
        pc = 0x6eec76; continue;
      case 0x6eec76:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6eec76: mov ecx, dword ptr [esi + 0x69]
        R.eax = (0x19) | 0; // 6eec79: mov eax, 0x19
        R.edx = (((R.m.u8(((R.ecx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eec7e: movsx edx, byte ptr [ecx + 0x5b]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eec82: sub eax, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6eec84: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6eec88: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * R.st[1]; // 6eec8c: fmul st(1)
        R.st[0] = R.st[0] * 0.13333334028720856; // 6eec8e: fmul dword ptr [0x96d660]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xe1) | 0)); // 6eec94: fadd dword ptr [esi + 0xe1]
        R.m.wf32(((R.esi + 0xe1) | 0) >>> 0, R.st[0]); R.fpop(); // 6eec9a: fstp dword ptr [esi + 0xe1]
        pc = 0x6eeca0; continue;
      case 0x6eeca0:
        R.fpop(); // 6eeca0: fstp st(0)
        pc = 0x6eeca2; continue;
      case 0x6eeca2:
        R.edi = (R.pop()) | 0; // 6eeca2: pop edi
        R.esi = (R.pop()) | 0; // 6eeca3: pop esi
        R.ebp = (R.pop()) | 0; // 6eeca4: pop ebp
        R.ebx = (R.pop()) | 0; // 6eeca5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 6eeca6: add esp, 0x54
        return R.ret(0); // 6eeca9: ret 
      default: throw new Error(`f_6ec010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
