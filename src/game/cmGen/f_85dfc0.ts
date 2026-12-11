// 0x85dfc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 5fa7d0=3tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85dfc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85dfc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85dfc0:
        R.esp = (R.sub((R.esp >>> 0), 0x230, 32)) | 0; // 85dfc0: sub esp, 0x230
        R.push((R.ebx >>> 0)); // 85dfc6: push ebx
        R.push((R.ebp >>> 0)); // 85dfc7: push ebp
        R.push((R.esi >>> 0)); // 85dfc8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 85dfc9: mov esi, ecx
        R.push((R.edi >>> 0)); // 85dfcb: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 85dfcc: xor edi, edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85dfce: mov eax, dword ptr [esi + 0xc]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 85dfd1: mov byte ptr [esp + 0x13], 0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85dfd6: cmp eax, edi
        if (R.zf) { pc = 0x85dfec; continue; } // 85dfd8: je 0x85dfec
        pc = 0x85dfda; continue;
      case 0x85dfda:
        R.push((R.eax >>> 0)); // 85dfda: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 85dfdb: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85dfe0: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 85dfe3: mov dword ptr [esi + 0xc], edi
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 85dfe6: mov dword ptr [esi + 0x14], edi
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 85dfe9: mov dword ptr [esi + 0x10], edi
        pc = 0x85dfec; continue;
      case 0x85dfec:
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 85dfec: mov ecx, dword ptr [0xb5e134]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 85dff2: cmp ecx, edi
        if (!R.zf) { pc = 0x85e054; continue; } // 85dff4: jne 0x85e054
        pc = 0x85dff6; continue;
      case 0x85dff6:
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 85dff6: lea eax, [esp + 0x40]
        R.ecx = (((R.esp + 0x140) | 0)) | 0; // 85dffa: lea ecx, [esp + 0x140]
        R.push((R.eax >>> 0)); // 85e001: push eax
        R.push((R.ecx >>> 0)); // 85e002: push ecx
        R.push((R.edi >>> 0)); // 85e003: push edi
        R.push((R.edi >>> 0)); // 85e004: push edi
        R.push(0xa835b0); // 85e005: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85e00a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85e00f: add esp, 0x14
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 85e012: lea edx, [esp + 0x40]
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 85e016: lea eax, [esp + 0x140]
        R.push(0x858); // 85e01d: push 0x858
        R.push((R.edx >>> 0)); // 85e022: push edx
        R.push((R.eax >>> 0)); // 85e023: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 85e024: call 0x90d130
        R.push((R.eax >>> 0)); // 85e029: push eax
        R.push(0x9870e8); // 85e02a: push 0x9870e8
        R.push(0xae24d0); // 85e02f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85e034: call 0x944c9f
        R.push((R.edi >>> 0)); // 85e039: push edi
        R.push(0xae24d0); // 85e03a: push 0xae24d0
        R.push(0x9870e0); // 85e03f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 85e044: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 85e049: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 85e04c: mov dword ptr [0xb67a34], edi
        pc = 0x85e0b6; continue; // 85e052: jmp 0x85e0b6
      case 0x85e054:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 85e054: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 85e058: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 85e05c: push edx
        R.edx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 85e05d: mov edx, dword ptr [0x9cf79c]
        R.push((R.eax >>> 0)); // 85e063: push eax
        R.push((R.edx >>> 0)); // 85e064: push edx
        R.call(0x5fa7d0, { n: 3, thisEcx: true, calleeClean: true }); // 85e065: call 0x5fa7d0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85e06a: mov bl, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85e06c: movsx eax, bl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 85e06f: shl eax, 2
        R.ecx = (((R.esp + R.eax + 0x1c) | 0)) | 0; // 85e072: lea ecx, [esp + eax + 0x1c]
        R.edx = (((R.esp + R.eax + 0x18) | 0)) | 0; // 85e076: lea edx, [esp + eax + 0x18]
        R.eax = (R.m.u32(((0x9cf7a4) | 0) >>> 0)) | 0; // 85e07a: mov eax, dword ptr [0x9cf7a4]
        R.push((R.ecx >>> 0)); // 85e07f: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 85e080: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 85e086: push edx
        R.push((R.eax >>> 0)); // 85e087: push eax
        R.call(0x5fa7d0, { n: 3, thisEcx: true, calleeClean: true }); // 85e088: call 0x5fa7d0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85e08d: add bl, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85e08f: movsx eax, bl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 85e092: shl eax, 2
        R.ecx = (((R.esp + R.eax + 0x1c) | 0)) | 0; // 85e095: lea ecx, [esp + eax + 0x1c]
        R.edx = (((R.esp + R.eax + 0x18) | 0)) | 0; // 85e099: lea edx, [esp + eax + 0x18]
        R.eax = (R.m.u32(((0x9cf7ac) | 0) >>> 0)) | 0; // 85e09d: mov eax, dword ptr [0x9cf7ac]
        R.push((R.ecx >>> 0)); // 85e0a2: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 85e0a3: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 85e0a9: push edx
        R.push((R.eax >>> 0)); // 85e0aa: push eax
        R.call(0x5fa7d0, { n: 3, thisEcx: true, calleeClean: true }); // 85e0ab: call 0x5fa7d0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85e0b0: add bl, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85e0b2: mov byte ptr [esp + 0x13], bl
        pc = 0x85e0b6; continue;
      case 0x85e0b6:
        R.eax = (R.m.u32(((0xae2358) | 0) >>> 0)) | 0; // 85e0b6: mov eax, dword ptr [0xae2358]
        R.ebp = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 85e0bb: mov ebp, dword ptr [0xae23b0]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85e0c1: cmp eax, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 85e0c3: mov dword ptr [esp + 0x14], edi
        if (R.cLE) { pc = 0x85e22a; continue; } // 85e0c7: jle 0x85e22a
        pc = 0x85e0cd; continue;
      case 0x85e0cd:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85e0cd: mov ebx, dword ptr [esp + 0x14]
        pc = 0x85e0d5; continue; // 85e0d1: jmp 0x85e0d5
      case 0x85e0d3:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 85e0d3: xor edi, edi
        pc = 0x85e0d5; continue;
      case 0x85e0d5:
        R.eax = (R.m.u32(((R.ebp + 0x38) | 0) >>> 0)) | 0; // 85e0d5: mov eax, dword ptr [ebp + 0x38]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85e0d8: cmp eax, edi
        if (R.zf) { pc = 0x85e20d; continue; } // 85e0da: je 0x85e20d
        pc = 0x85e0e0; continue;
      case 0x85e0e0:
        R.ebx = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 85e0e0: mov ebx, dword ptr [eax + 0x1f]
        if (R.zf) { pc = 0x85e20d; continue; } // 85e0e3: je 0x85e20d
        pc = 0x85e0e9; continue;
      case 0x85e0e9:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 85e0e9: cmp ebx, edi
        if (R.zf) { pc = 0x85e20d; continue; } // 85e0eb: je 0x85e20d
        pc = 0x85e0f1; continue;
      case 0x85e0f1:
        R.sub(R.m.u32(((R.ebx + 0x71) | 0) >>> 0), (R.edi >>> 0), 32); // 85e0f1: cmp dword ptr [ebx + 0x71], edi
        if (R.zf) { pc = 0x85e20d; continue; } // 85e0f4: je 0x85e20d
        pc = 0x85e0fa; continue;
      case 0x85e0fa:
        R.edi = (0xa835ec) | 0; // 85e0fa: mov edi, 0xa835ec
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 85e0ff: lea eax, [ebp + 4]
        pc = 0x85e102; continue;
      case 0x85e102:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85e102: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85e104: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.edi) | 0) >>> 0), 8); // 85e106: cmp dl, byte ptr [edi]
        if (!R.zf) { pc = 0x85e126; continue; } // 85e108: jne 0x85e126
        pc = 0x85e10a; continue;
      case 0x85e10a:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 85e10a: test cl, cl
        if (R.zf) { pc = 0x85e122; continue; } // 85e10c: je 0x85e122
        pc = 0x85e10e; continue;
      case 0x85e10e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85e10e: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85e111: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.edi + 0x1) | 0) >>> 0), 8); // 85e113: cmp dl, byte ptr [edi + 1]
        if (!R.zf) { pc = 0x85e126; continue; } // 85e116: jne 0x85e126
        pc = 0x85e118; continue;
      case 0x85e118:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 85e118: add eax, 2
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 85e11b: add edi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 85e11e: test cl, cl
        if (!R.zf) { pc = 0x85e102; continue; } // 85e120: jne 0x85e102
        pc = 0x85e122; continue;
      case 0x85e122:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85e122: xor eax, eax
        pc = 0x85e12b; continue; // 85e124: jmp 0x85e12b
      case 0x85e126:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 85e126: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 85e128: sbb eax, -1
        pc = 0x85e12b; continue;
      case 0x85e12b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85e12b: test eax, eax
        if (R.zf) { pc = 0x85e20d; continue; } // 85e12d: je 0x85e20d
        pc = 0x85e133; continue;
      case 0x85e133:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85e133: mov al, byte ptr [ebx + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85e139: test al, al
        if (R.zf) { pc = 0x85e14a; continue; } // 85e13b: je 0x85e14a
        pc = 0x85e13d; continue;
      case 0x85e13d:
        R.sub(R.m.u32(((R.ebp + 0x3c) | 0) >>> 0), 0x1388, 32); // 85e13d: cmp dword ptr [ebp + 0x3c], 0x1388
        if (R.cL) { pc = 0x85e20d; continue; } // 85e144: jl 0x85e20d
        pc = 0x85e14a; continue;
      case 0x85e14a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85e14a: mov dl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85e14e: xor al, al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 85e150: test dl, dl
        if (R.cLE) { pc = 0x85e16e; continue; } // 85e152: jle 0x85e16e
        pc = 0x85e154; continue;
      case 0x85e154:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85e154: mov ecx, dword ptr [ebx]
        pc = 0x85e156; continue;
      case 0x85e156:
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85e156: movsx edi, al
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + R.edi * 4 + 0x18) | 0) >>> 0), 32); // 85e159: cmp ecx, dword ptr [esp + edi*4 + 0x18]
        if (!R.zf) { pc = 0x85e168; continue; } // 85e15d: jne 0x85e168
        pc = 0x85e15f; continue;
      case 0x85e15f:
        R.sub(R.m.u32(((R.ebp + 0x3c) | 0) >>> 0), 0x1388, 32); // 85e15f: cmp dword ptr [ebp + 0x3c], 0x1388
        if (R.cL) { pc = 0x85e16e; continue; } // 85e166: jl 0x85e16e
        pc = 0x85e168; continue;
      case 0x85e168:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85e168: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 85e16a: cmp al, dl
        if (R.cL) { pc = 0x85e156; continue; } // 85e16c: jl 0x85e156
        pc = 0x85e16e; continue;
      case 0x85e16e:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85e16e: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85e171: test eax, eax
        if (!R.zf) { pc = 0x85e196; continue; } // 85e173: jne 0x85e196
        pc = 0x85e175; continue;
      case 0x85e175:
        R.push(0x1e0); // 85e175: push 0x1e0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 85e17a: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85e17f: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 85e182: mov dword ptr [esi + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85e185: test eax, eax
        if (R.zf) { pc = 0x85e250; continue; } // 85e187: je 0x85e250
        pc = 0x85e18d; continue;
      case 0x85e18d:
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, 0x1e); // 85e18d: mov dword ptr [esi + 0x14], 0x1e
        pc = 0x85e1bf; continue; // 85e194: jmp 0x85e1bf
      case 0x85e196:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 85e196: mov ecx, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 85e199: mov edx, dword ptr [esi + 0x10]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 85e19c: cmp edx, ecx
        if (!R.zf) { pc = 0x85e1bf; continue; } // 85e19e: jne 0x85e1bf
        pc = 0x85e1a0; continue;
      case 0x85e1a0:
        R.ecx = (R.add((R.ecx >>> 0), 0x1e, 32)) | 0; // 85e1a0: add ecx, 0x1e
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85e1a3: shl ecx, 4
        R.push((R.ecx >>> 0)); // 85e1a6: push ecx
        R.push((R.eax >>> 0)); // 85e1a7: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 85e1a8: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85e1ad: add esp, 8
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 85e1b0: mov dword ptr [esi + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85e1b3: test eax, eax
        if (R.zf) { pc = 0x85e282; continue; } // 85e1b5: je 0x85e282
        pc = 0x85e1bb; continue;
      case 0x85e1bb:
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0x14) | 0) >>> 0), 0x1e, 32)); // 85e1bb: add dword ptr [esi + 0x14], 0x1e
        pc = 0x85e1bf; continue;
      case 0x85e1bf:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 85e1bf: mov eax, dword ptr [esi + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85e1c2: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 85e1c5: mov edx, dword ptr [ebx]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 85e1c7: shl eax, 4
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 85e1ca: mov dword ptr [eax + ecx], edx
        R.eax = (R.m.u32(((R.ebx + 0x71) | 0) >>> 0)) | 0; // 85e1cd: mov eax, dword ptr [ebx + 0x71]
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 85e1d0: mov ecx, dword ptr [esi + 0x10]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85e1d3: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85e1d6: mov eax, dword ptr [eax]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85e1d8: shl ecx, 4
        R.m.w32(((R.ecx + R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 85e1db: mov dword ptr [ecx + edx + 4], eax
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 85e1df: mov ecx, dword ptr [esi + 0x10]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85e1e2: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85e1e5: xor eax, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85e1e7: shl ecx, 4
        R.m.w32(((R.ecx + R.edx + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 85e1ea: mov dword ptr [ecx + edx + 0xc], ebp
        R.edi = (R.m.u32(((R.ebx + 0x80) | 0) >>> 0)) | 0; // 85e1ee: mov edi, dword ptr [ebx + 0x80]
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 85e1f4: mov ecx, dword ptr [esi + 0x10]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85e1f7: mov edx, dword ptr [esi + 0xc]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 85e1fa: cmp edi, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 85e1fc: sete al
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85e1ff: shl ecx, 4
        R.m.w32(((R.ecx + R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 85e202: mov dword ptr [ecx + edx + 8], eax
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 85e206: mov eax, dword ptr [esi + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 85e209: inc eax
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 85e20a: mov dword ptr [esi + 0x10], eax
        pc = 0x85e20d; continue;
      case 0x85e20d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85e20d: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae2358) | 0) >>> 0)) | 0; // 85e211: mov ecx, dword ptr [0xae2358]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 85e217: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x4e, 32)) | 0; // 85e218: add ebp, 0x4e
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 85e21b: mov dword ptr [esp + 0x14], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85e21f: movsx eax, ax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85e222: cmp eax, ecx
        if (R.cL) { pc = 0x85e0d3; continue; } // 85e224: jl 0x85e0d3
        pc = 0x85e22a; continue;
      case 0x85e22a:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 85e22a: mov eax, dword ptr [esi + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85e22d: mov ecx, dword ptr [esi + 0xc]
        R.push(0x85e2f0); // 85e230: push 0x85e2f0
        R.push(0x10); // 85e235: push 0x10
        R.push((R.eax >>> 0)); // 85e237: push eax
        R.push((R.ecx >>> 0)); // 85e238: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 85e239: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85e23e: add esp, 0x10
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x1); // 85e241: mov byte ptr [esi + 0x18], 1
        R.edi = (R.pop()) | 0; // 85e245: pop edi
        R.esi = (R.pop()) | 0; // 85e246: pop esi
        R.ebp = (R.pop()) | 0; // 85e247: pop ebp
        R.ebx = (R.pop()) | 0; // 85e248: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 85e249: add esp, 0x230
        return R.ret(0); // 85e24f: ret 
      case 0x85e250:
        R.ecx = (((R.esp + 0x140) | 0)) | 0; // 85e250: lea ecx, [esp + 0x140]
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 85e257: lea edx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 85e25b: push ecx
        R.push((R.edx >>> 0)); // 85e25c: push edx
        R.push(0x0); // 85e25d: push 0
        R.push(0x0); // 85e25f: push 0
        R.push(0xa835b0); // 85e261: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85e266: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85e26b: add esp, 0x14
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 85e26e: lea eax, [esp + 0x140]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 85e275: lea ecx, [esp + 0x40]
        R.push(0x89c); // 85e279: push 0x89c
        R.push((R.eax >>> 0)); // 85e27e: push eax
        R.push((R.ecx >>> 0)); // 85e27f: push ecx
        pc = 0x85e2b2; continue; // 85e280: jmp 0x85e2b2
      case 0x85e282:
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 85e282: lea edx, [esp + 0x140]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 85e289: lea eax, [esp + 0x40]
        R.push((R.edx >>> 0)); // 85e28d: push edx
        R.push((R.eax >>> 0)); // 85e28e: push eax
        R.push(0x0); // 85e28f: push 0
        R.push(0x0); // 85e291: push 0
        R.push(0xa835b0); // 85e293: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85e298: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85e29d: add esp, 0x14
        R.ecx = (((R.esp + 0x140) | 0)) | 0; // 85e2a0: lea ecx, [esp + 0x140]
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 85e2a7: lea edx, [esp + 0x40]
        R.push(0x8ac); // 85e2ab: push 0x8ac
        R.push((R.ecx >>> 0)); // 85e2b0: push ecx
        R.push((R.edx >>> 0)); // 85e2b1: push edx
        pc = 0x85e2b2; continue;
      case 0x85e2b2:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 85e2b2: call 0x90d130
        R.push((R.eax >>> 0)); // 85e2b7: push eax
        R.push(0x9870e8); // 85e2b8: push 0x9870e8
        R.push(0xae24d0); // 85e2bd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85e2c2: call 0x944c9f
        R.push(0x0); // 85e2c7: push 0
        R.push(0xae24d0); // 85e2c9: push 0xae24d0
        R.push(0x9870e0); // 85e2ce: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 85e2d3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 85e2d8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 85e2db: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 85e2e5: pop edi
        R.esi = (R.pop()) | 0; // 85e2e6: pop esi
        R.ebp = (R.pop()) | 0; // 85e2e7: pop ebp
        R.ebx = (R.pop()) | 0; // 85e2e8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x230, 32)) | 0; // 85e2e9: add esp, 0x230
        return R.ret(0); // 85e2ef: ret 
      default: throw new Error(`f_85dfc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
