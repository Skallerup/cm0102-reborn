// 0x62c080 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 62bd10=3tc, 62d140=3tc, 62d250=8tc, 62e700=2tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62c080(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62c080;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62c080:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 62c080: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 62c083: push ebx
        R.push((R.ebp >>> 0)); // 62c084: push ebp
        R.push((R.esi >>> 0)); // 62c085: push esi
        R.push((R.edi >>> 0)); // 62c086: push edi
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 62c087: mov edi, dword ptr [esp + 0x38]
        R.ebp = ((R.ecx >>> 0)) | 0; // 62c08b: mov ebp, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x2); // 62c08d: mov dword ptr [esp + 0x24], 2
        R.edx = (((R.edi + 0x1c0) | 0)) | 0; // 62c095: lea edx, [edi + 0x1c0]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 62c09b: mov dword ptr [esp + 0x20], edx
        pc = 0x62c09f; continue;
      case 0x62c09f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62c09f: xor cl, cl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 62c0a1: mov dword ptr [esp + 0x18], edx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62c0a5: mov byte ptr [esp + 0x13], cl
        pc = 0x62c0a9; continue;
      case 0x62c0a9:
        R.eax = (R.m.u32(((R.edx + -0x30) | 0) >>> 0)) | 0; // 62c0a9: mov eax, dword ptr [edx - 0x30]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 62c0ac: cmp eax, -1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 62c0af: mov dword ptr [esp + 0x2c], eax
        if (R.zf) { pc = 0x62c2ab; continue; } // 62c0b3: je 0x62c2ab
        pc = 0x62c0b9; continue;
      case 0x62c0b9:
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 62c0b9: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 62c0bc: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62c0bf: mov esi, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62c0c5: lea eax, [eax + eax*4]
        R.esi = (((R.esi + R.eax * 2) | 0)) | 0; // 62c0c8: lea esi, [esi + eax*2]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62c0cb: test esi, esi
        if (R.zf) { pc = 0x62c0df; continue; } // 62c0cd: je 0x62c0df
        pc = 0x62c0cf; continue;
      case 0x62c0cf:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62c0cf: mov eax, dword ptr [esi]
        R.ebx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62c0d1: mov ebx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 62c0d7: cmp eax, ebx
        if (!R.cL) { pc = 0x62c2ab; continue; } // 62c0d9: jge 0x62c2ab
        pc = 0x62c0df; continue;
      case 0x62c0df:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c0df: mov al, byte ptr [edi + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62c0e2: test al, al
        if (R.zf) { pc = 0x62c0ef; continue; } // 62c0e4: je 0x62c0ef
        pc = 0x62c0e6; continue;
      case 0x62c0e6:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 62c0e6: cmp cl, 0xb
        if (!R.cL) { pc = 0x62c108; continue; } // 62c0e9: jge 0x62c108
        pc = 0x62c0eb; continue;
      case 0x62c0eb:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5a) & 0xff) << 0)) | 0; // 62c0eb: mov bl, 0x5a
        pc = 0x62c127; continue; // 62c0ed: jmp 0x62c127
      case 0x62c0ef:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 62c0ef: cmp cl, 0xb
        if (!R.cL) { pc = 0x62c108; continue; } // 62c0f2: jge 0x62c108
        pc = 0x62c0f4; continue;
      case 0x62c0f4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c0f4: mov bl, byte ptr [edx + 4]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 62c0f7: cmp bl, 0xff
        if (!R.cLE) { pc = 0x62c127; continue; } // 62c0fa: jg 0x62c127
        pc = 0x62c0fc; continue;
      case 0x62c0fc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c0fc: mov bl, byte ptr [edx]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 62c0fe: cmp bl, 0xff
        if (!R.cLE) { pc = 0x62c127; continue; } // 62c101: jg 0x62c127
        pc = 0x62c103; continue;
      case 0x62c103:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c103: mov bl, byte ptr [edi + 0x4d]
        pc = 0x62c127; continue; // 62c106: jmp 0x62c127
      case 0x62c108:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c108: mov al, byte ptr [edx + 2]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 62c10b: cmp al, 0xff
        if (!R.zf) { pc = 0x62c113; continue; } // 62c10d: jne 0x62c113
        pc = 0x62c10f; continue;
      case 0x62c10f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62c10f: xor bl, bl
        pc = 0x62c127; continue; // 62c111: jmp 0x62c127
      case 0x62c113:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c113: mov bl, byte ptr [edx + 4]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 62c116: cmp bl, 0xff
        if (!R.cLE) { pc = 0x62c125; continue; } // 62c119: jg 0x62c125
        pc = 0x62c11b; continue;
      case 0x62c11b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c11b: mov bl, byte ptr [edx]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 62c11d: cmp bl, 0xff
        if (!R.cLE) { pc = 0x62c125; continue; } // 62c120: jg 0x62c125
        pc = 0x62c122; continue;
      case 0x62c122:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c122: mov bl, byte ptr [edi + 0x4d]
        pc = 0x62c125; continue;
      case 0x62c125:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62c125: sub bl, al
        pc = 0x62c127; continue;
      case 0x62c127:
        R.edx = (((R.m.u16(((R.edx + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c127: movsx edx, word ptr [edx + 6]
        R.ecx = (0x2710) | 0; // 62c12b: mov ecx, 0x2710
        R.eax = (0x51eb851f) | 0; // 62c130: mov eax, 0x51eb851f
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62c135: sub ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62c137: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 62c139: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 62c13c: mov eax, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 62c13e: movsx cx, bl
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 62c142: mov ebx, dword ptr [esp + 0x34]
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 62c146: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62c149: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c14b: mov al, byte ptr [ebx + 0x40]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62c14e: add edx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62c150: test al, al
        R.edi = ((R.edx >>> 0)) | 0; // 62c152: mov edi, edx
        if (!R.zf) { pc = 0x62c162; continue; } // 62c154: jne 0x62c162
        pc = 0x62c156; continue;
      case 0x62c156:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62c156: movsx eax, di
        R.edx = R.eax < 0 ? -1 : 0; // 62c159: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62c15a: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 62c15c: sar eax, 1
        R.edi = ((R.eax >>> 0)) | 0; // 62c15e: mov edi, eax
        pc = 0x62c1ac; continue; // 62c160: jmp 0x62c1ac
      case 0x62c162:
        R.push(0x3); // 62c162: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62c164: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 62c169: movsx edx, byte ptr [esi + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x21, 32)) | 0; // 62c16d: add eax, 0x21
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62c170: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 62c173: cmp edx, eax
        if (R.cLE) { pc = 0x62c191; continue; } // 62c175: jle 0x62c191
        pc = 0x62c177; continue;
      case 0x62c177:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62c177: movsx eax, di
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 62c17a: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 62c17e: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 1.25; // 62c182: fmul qword ptr [0x968928]
        R.ftol(); // 62c188: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 62c18d: mov edi, eax
        pc = 0x62c1ac; continue; // 62c18f: jmp 0x62c1ac
      case 0x62c191:
        R.push(0x5); // 62c191: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62c193: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 62c198: movsx edx, byte ptr [esi + 0x18]
        R.ecx = (0x17) | 0; // 62c19c: mov ecx, 0x17
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62c1a1: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62c1a4: sub ecx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 62c1a6: cmp edx, ecx
        if (!R.cL) { pc = 0x62c1ac; continue; } // 62c1a8: jge 0x62c1ac
        pc = 0x62c1aa; continue;
      case 0x62c1aa:
        R.edi = (R.add((R.edi >>> 0), (R.edi >>> 0), 32)) | 0; // 62c1aa: add edi, edi
        pc = 0x62c1ac; continue;
      case 0x62c1ac:
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 62c1ac: mov eax, dword ptr [0xae2c94]
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 62c1b1: mov ecx, dword ptr [0xae2c90]
        R.push((R.eax >>> 0)); // 62c1b7: push eax
        R.push((R.ecx >>> 0)); // 62c1b8: push ecx
        R.ecx = (0xdd6ec8) | 0; // 62c1b9: mov ecx, 0xdd6ec8
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 62c1be: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62c1c3: test eax, eax
        if (R.zf) { pc = 0x62c1c9; continue; } // 62c1c5: je 0x62c1c9
        pc = 0x62c1c7; continue;
      case 0x62c1c7:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 62c1c7: xor edi, edi
        pc = 0x62c1c9; continue;
      case 0x62c1c9:
        R.push((R.edi >>> 0)); // 62c1c9: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62c1ca: mov edi, dword ptr [esp + 0x1c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 62c1ce: mov ecx, ebp
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62c1d0: mov dx, word ptr [edi + 6]
        R.push((R.edx >>> 0)); // 62c1d4: push edx
        R.push((R.esi >>> 0)); // 62c1d5: push esi
        R.call(0x62bd10, { n: 3, thisEcx: true, calleeClean: true }); // 62c1d6: call 0x62bd10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c1db: mov al, byte ptr [edi - 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62c1de: test al, al
        if (R.zf) { pc = 0x62c29f; continue; } // 62c1e0: je 0x62c29f
        pc = 0x62c1e6; continue;
      case 0x62c1e6:
        R.eax = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 62c1e6: mov eax, dword ptr [ebp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62c1e9: test eax, eax
        if (R.zf) { pc = 0x62c29f; continue; } // 62c1eb: je 0x62c29f
        pc = 0x62c1f1; continue;
      case 0x62c1f1:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 62c1f1: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 62c1f4: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 62c1f7: mov ecx, dword ptr [ebp + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 62c1fa: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62c1ff: test eax, eax
        if (R.zf) { pc = 0x62c29f; continue; } // 62c201: je 0x62c29f
        pc = 0x62c207; continue;
      case 0x62c207:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 62c207: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62c20b: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 62c20d: cmp ecx, edx
        if (!R.zf) { pc = 0x62c28f; continue; } // 62c20f: jne 0x62c28f
        pc = 0x62c211; continue;
      case 0x62c211:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c211: mov cl, byte ptr [eax + 4]
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 62c214: cmp cl, 7
        if (!R.zf) { pc = 0x62c222; continue; } // 62c217: jne 0x62c222
        pc = 0x62c219; continue;
      case 0x62c219:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 62c219: mov edx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.edx + 0xf) | 0) >>> 0), 0xf, 8); // 62c21c: cmp byte ptr [edx + 0xf], 0xf
        if (R.cL) { pc = 0x62c28f; continue; } // 62c220: jl 0x62c28f
        pc = 0x62c222; continue;
      case 0x62c222:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c222: mov al, byte ptr [eax + 5]
        R.sub(((R.eax >>> 0) & 0xff), 0x5f, 8); // 62c225: cmp al, 0x5f
        if (R.cLE) { pc = 0x62c230; continue; } // 62c227: jle 0x62c230
        pc = 0x62c229; continue;
      case 0x62c229:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x2); // 62c229: mov byte ptr [esp + 0x14], 2
        pc = 0x62c244; continue; // 62c22e: jmp 0x62c244
      case 0x62c230:
        R.sub(((R.eax >>> 0) & 0xff), 0x41, 8); // 62c230: cmp al, 0x41
        if (R.cLE) { pc = 0x62c23b; continue; } // 62c232: jle 0x62c23b
        pc = 0x62c234; continue;
      case 0x62c234:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 62c234: mov byte ptr [esp + 0x14], 1
        pc = 0x62c244; continue; // 62c239: jmp 0x62c244
      case 0x62c23b:
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 62c23b: cmp al, 0x32
        if (R.cLE) { pc = 0x62c244; continue; } // 62c23d: jle 0x62c244
        pc = 0x62c23f; continue;
      case 0x62c23f:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 62c23f: mov byte ptr [esp + 0x14], 0
        pc = 0x62c244; continue;
      case 0x62c244:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62c244: mov eax, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 62c248: push esi
        R.push((R.eax >>> 0)); // 62c249: push eax
        R.push((R.ecx >>> 0)); // 62c24a: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 62c24b: mov ecx, ebp
        R.call(0x62d140, { n: 3, thisEcx: true, calleeClean: true }); // 62c24d: call 0x62d140
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 62c252: cmp al, 0xff
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62c254: mov byte ptr [esp + 0x1c], al
        if (R.cLE) { pc = 0x62c28f; continue; } // 62c258: jle 0x62c28f
        pc = 0x62c25a; continue;
      case 0x62c25a:
        R.push(0x0); // 62c25a: push 0
        R.push((R.esi >>> 0)); // 62c25c: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 62c25d: mov ecx, ebp
        R.call(0x62e700, { n: 2, thisEcx: true, calleeClean: true }); // 62c25f: call 0x62e700
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 62c264: mov eax, dword ptr [ebx]
        R.push(0x0); // 62c266: push 0
        R.push(0x0); // 62c268: push 0
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 62c26a: cmp eax, -2
        R.push(0xffffffff); // 62c26d: push -1
        R.push(0x1); // 62c26f: push 1
        if (!R.zf) { pc = 0x62c27f; continue; } // 62c271: jne 0x62c27f
        pc = 0x62c273; continue;
      case 0x62c273:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 62c273: mov ecx, dword ptr [esp + 0x2c]
        R.push(0x0); // 62c277: push 0
        R.push((R.esi >>> 0)); // 62c279: push esi
        R.push(0x0); // 62c27a: push 0
        R.push((R.ecx >>> 0)); // 62c27c: push ecx
        pc = 0x62c288; continue; // 62c27d: jmp 0x62c288
      case 0x62c27f:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 62c27f: mov edx, dword ptr [esp + 0x2c]
        R.push((R.ebx >>> 0)); // 62c283: push ebx
        R.push((R.esi >>> 0)); // 62c284: push esi
        R.push(0x0); // 62c285: push 0
        R.push((R.edx >>> 0)); // 62c287: push edx
        pc = 0x62c288; continue;
      case 0x62c288:
        R.ecx = ((R.ebp >>> 0)) | 0; // 62c288: mov ecx, ebp
        R.call(0x62d250, { n: 8, thisEcx: true, calleeClean: true }); // 62c28a: call 0x62d250
        pc = 0x62c28f; continue;
      case 0x62c28f:
        R.ecx = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 62c28f: mov ecx, dword ptr [ebp + 0x28]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 62c292: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62c297: test eax, eax
        if (!R.zf) { pc = 0x62c207; continue; } // 62c299: jne 0x62c207
        pc = 0x62c29f; continue;
      case 0x62c29f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62c29f: mov cl, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62c2a3: mov edx, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 62c2a7: mov edi, dword ptr [esp + 0x38]
        pc = 0x62c2ab; continue;
      case 0x62c2ab:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 62c2ab: inc cl
        R.edx = (R.add((R.edx >>> 0), 0x49, 32)) | 0; // 62c2ad: add edx, 0x49
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 62c2b0: cmp cl, 0x14
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 62c2b3: mov byte ptr [esp + 0x13], cl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 62c2b7: mov dword ptr [esp + 0x18], edx
        if (R.cL) { pc = 0x62c0a9; continue; } // 62c2bb: jl 0x62c0a9
        pc = 0x62c2c1; continue;
      case 0x62c2c1:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 62c2c1: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 62c2c5: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.add((R.edx >>> 0), 0x625, 32)) | 0; // 62c2c9: add edx, 0x625
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 62c2cf: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 62c2d0: mov dword ptr [esp + 0x20], edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 62c2d4: mov dword ptr [esp + 0x24], eax
        if (!R.zf) { pc = 0x62c09f; continue; } // 62c2d8: jne 0x62c09f
        pc = 0x62c2de; continue;
      case 0x62c2de:
        R.edi = (R.pop()) | 0; // 62c2de: pop edi
        R.esi = (R.pop()) | 0; // 62c2df: pop esi
        R.ebp = (R.pop()) | 0; // 62c2e0: pop ebp
        R.ebx = (R.pop()) | 0; // 62c2e1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 62c2e2: add esp, 0x20
        return R.ret(2); // 62c2e5: ret 8
      default: throw new Error(`f_62c080: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
