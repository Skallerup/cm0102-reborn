// 0x59cfa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 53b900=1, 540a50=3, 59b630=1tc, 59fae0=3c, 59fe10=2c, 59ffb0=3c, 5e8290=9, 600a50=5, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59cfa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59cfa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59cfa0:
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 59cfa0: sub esp, 0x21c
        R.push((R.ebx >>> 0)); // 59cfa6: push ebx
        R.push((R.ebp >>> 0)); // 59cfa7: push ebp
        R.push((R.esi >>> 0)); // 59cfa8: push esi
        R.push((R.edi >>> 0)); // 59cfa9: push edi
        R.edi = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 59cfaa: mov edi, dword ptr [esp + 0x230]
        R.ebp = ((R.ecx >>> 0)) | 0; // 59cfb1: mov ebp, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 59cfb3: xor ebx, ebx
        R.push((R.edi >>> 0)); // 59cfb5: push edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 59cfb6: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 59cfba: mov dword ptr [esp + 0x24], ebx
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 59cfbe: mov byte ptr [esp + 0x17], bl
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59cfc2: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59cfc7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59cfca: test eax, eax
        if (!R.zf) { pc = 0x59dd2a; continue; } // 59cfcc: jne 0x59dd2a
        pc = 0x59cfd2; continue;
      case 0x59cfd2:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 59cfd2: cmp edi, ebx
        R.esi = ((R.edi >>> 0)) | 0; // 59cfd4: mov esi, edi
        if (!R.zf) { pc = 0x59d036; continue; } // 59cfd6: jne 0x59d036
        pc = 0x59cfd8; continue;
      case 0x59cfd8:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 59cfd8: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 59cfdc: lea ecx, [esp + 0x12c]
        R.push((R.eax >>> 0)); // 59cfe3: push eax
        R.push((R.ecx >>> 0)); // 59cfe4: push ecx
        R.push((R.ebx >>> 0)); // 59cfe5: push ebx
        R.push((R.ebx >>> 0)); // 59cfe6: push ebx
        R.push(0x9c8784); // 59cfe7: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59cfec: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59cff1: add esp, 0x14
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 59cff4: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 59cff8: lea eax, [esp + 0x12c]
        R.push(0x20b5); // 59cfff: push 0x20b5
        R.push((R.edx >>> 0)); // 59d004: push edx
        R.push((R.eax >>> 0)); // 59d005: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 59d006: call 0x90d130
        R.push((R.eax >>> 0)); // 59d00b: push eax
        R.push(0x9870e8); // 59d00c: push 0x9870e8
        R.push(0xae24d0); // 59d011: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59d016: call 0x944c9f
        R.push((R.ebx >>> 0)); // 59d01b: push ebx
        R.push(0xae24d0); // 59d01c: push 0xae24d0
        R.push(0x9870e0); // 59d021: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 59d026: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59d02b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 59d02e: mov dword ptr [0xb67a34], ebx
        pc = 0x59d066; continue; // 59d034: jmp 0x59d066
      case 0x59d036:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 59d036: lea ecx, [esp + 0x28]
        R.push(0x1); // 59d03a: push 1
        R.push((R.ecx >>> 0)); // 59d03c: push ecx
        R.push((R.edi >>> 0)); // 59d03d: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 59d03e: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 59d043: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 59d046: cmp eax, ebx
        if (R.zf) { pc = 0x59d052; continue; } // 59d048: je 0x59d052
        pc = 0x59d04a; continue;
      case 0x59d04a:
        R.sub(R.m.u32(((R.esp + 0x28) | 0) >>> 0), (R.ebx >>> 0), 32); // 59d04a: cmp dword ptr [esp + 0x28], ebx
        if (!R.zf) { pc = 0x59d052; continue; } // 59d04e: jne 0x59d052
        pc = 0x59d050; continue;
      case 0x59d050:
        R.esi = ((R.eax >>> 0)) | 0; // 59d050: mov esi, eax
        pc = 0x59d052; continue;
      case 0x59d052:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d052: mov eax, dword ptr [esi]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 59d054: lea esi, [eax + eax*4]
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 59d057: lea esi, [esi + esi*8]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 59d05a: shl esi, 3
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59d05d: sub esi, eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59d05f: mov eax, dword ptr [ebp]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59d062: add esi, eax
        if (!R.zf) { pc = 0x59d0cf; continue; } // 59d064: jne 0x59d0cf
        pc = 0x59d066; continue;
      case 0x59d066:
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 59d066: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 59d06d: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 59d071: push edx
        R.push((R.eax >>> 0)); // 59d072: push eax
        R.push((R.ebx >>> 0)); // 59d073: push ebx
        R.push((R.ebx >>> 0)); // 59d074: push ebx
        R.push(0x9c8784); // 59d075: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 59d07a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59d07f: add esp, 0x14
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 59d082: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 59d089: lea edx, [esp + 0x2c]
        R.push(0x168a); // 59d08d: push 0x168a
        R.push((R.ecx >>> 0)); // 59d092: push ecx
        R.push((R.edx >>> 0)); // 59d093: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 59d094: call 0x90d130
        R.push((R.eax >>> 0)); // 59d099: push eax
        R.push(0x9870e8); // 59d09a: push 0x9870e8
        R.push(0xae24d0); // 59d09f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 59d0a4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 59d0a9: push ebx
        R.push(0xae24d0); // 59d0aa: push 0xae24d0
        R.push(0x9870e0); // 59d0af: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 59d0b4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59d0b9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 59d0bc: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 59d0c2: pop edi
        R.esi = (R.pop()) | 0; // 59d0c3: pop esi
        R.ebp = (R.pop()) | 0; // 59d0c4: pop ebp
        R.ebx = (R.pop()) | 0; // 59d0c5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 59d0c6: add esp, 0x21c
        return R.ret(1); // 59d0cc: ret 4
      case 0x59d0cf:
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d0cf: mov ecx, dword ptr [edi + 0x69]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d0d2: mov eax, dword ptr [esi]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 59d0d4: cmp ecx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 59d0d6: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x59daf2; continue; } // 59d0da: je 0x59daf2
        pc = 0x59d0e0; continue;
      case 0x59d0e0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d0e0: mov dl, byte ptr [edi + 0x6d]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 59d0e3: test dl, dl
        if (!R.zf) { pc = 0x59d2aa; continue; } // 59d0e5: jne 0x59d2aa
        pc = 0x59d0eb; continue;
      case 0x59d0eb:
        R.sub(R.m.u32(((R.edi + 0x57) | 0) >>> 0), (R.ebx >>> 0), 32); // 59d0eb: cmp dword ptr [edi + 0x57], ebx
        if (R.zf) { pc = 0x59d2aa; continue; } // 59d0ee: je 0x59d2aa
        pc = 0x59d0f4; continue;
      case 0x59d0f4:
        R.sub((R.eax >>> 0), 0x2160ec0, 32); // 59d0f4: cmp eax, 0x2160ec0
        if (R.cLE) { pc = 0x59daf2; continue; } // 59d0f9: jle 0x59daf2
        pc = 0x59d0ff; continue;
      case 0x59d0ff:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59d0ff: mov edx, dword ptr [0xae235c]
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59d105: mov ebp, dword ptr [0xae23b4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 59d10b: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 59d10d: test edx, edx
        if (R.cLE) { pc = 0x59d12c; continue; } // 59d10f: jle 0x59d12c
        pc = 0x59d111; continue;
      case 0x59d111:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 59d111: cmp ebp, edi
        if (R.zf) { pc = 0x59d121; continue; } // 59d113: je 0x59d121
        pc = 0x59d115; continue;
      case 0x59d115:
        R.sub(R.m.u32(((R.ebp + 0x69) | 0) >>> 0), (R.ecx >>> 0), 32); // 59d115: cmp dword ptr [ebp + 0x69], ecx
        if (!R.zf) { pc = 0x59d121; continue; } // 59d118: jne 0x59d121
        pc = 0x59d11a; continue;
      case 0x59d11a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d11a: mov bl, byte ptr [ebp + 0x6d]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 59d11d: test bl, bl
        if (!R.zf) { pc = 0x59d17a; continue; } // 59d11f: jne 0x59d17a
        pc = 0x59d121; continue;
      case 0x59d121:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59d121: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x245, 32)) | 0; // 59d122: add ebp, 0x245
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 59d128: cmp eax, edx
        if (R.cL) { pc = 0x59d111; continue; } // 59d12a: jl 0x59d111
        pc = 0x59d12c; continue;
      case 0x59d12c:
        R.m.w8(((R.edi + 0x6d) | 0) >>> 0, 0x1); // 59d12c: mov byte ptr [edi + 0x6d], 1
        R.ebx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59d130: mov ebx, dword ptr [esi + 0x8c]
        R.edx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59d136: mov edx, dword ptr [esi + 0x12c]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d13c: mov eax, dword ptr [esi]
        R.ecx = (0x1312d00) | 0; // 59d13e: mov ecx, 0x1312d00
        R.push(0x4); // 59d143: push 4
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d145: add ebx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d147: add edx, ecx
        R.eax = (R.add((R.eax >>> 0), 0xfeced300, 32)) | 0; // 59d149: add eax, 0xfeced300
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.ebx >>> 0)); // 59d14e: mov dword ptr [esi + 0x8c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 59d154: mov dword ptr [esi], eax
        R.ebp = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59d156: mov ebp, dword ptr [esi + 4]
        R.ebp = (R.add((R.ebp >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 59d159: adc ebp, -1
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59d15c: mov dword ptr [esi + 0x12c], edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59d162: mov dword ptr [esi + 4], ebp
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d165: mov eax, dword ptr [edi + 0x69]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59d168: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 59d16a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 59d16b: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 59d16f: push edi
        R.call(0x59ffb0, { n: 3, thisEcx: false, calleeClean: true }); // 59d170: call 0x59ffb0
        pc = 0x59daf2; continue; // 59d175: jmp 0x59daf2
      case 0x59d17a:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 59d17a: test ebp, ebp
        if (R.zf) { pc = 0x59daf2; continue; } // 59d17c: je 0x59daf2
        pc = 0x59d182; continue;
      case 0x59d182:
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 59d182: lea edx, [esp + 0x20]
        R.push(0x1); // 59d186: push 1
        R.push((R.edx >>> 0)); // 59d188: push edx
        R.push((R.ebp >>> 0)); // 59d189: push ebp
        R.ebx = ((R.ebp >>> 0)) | 0; // 59d18a: mov ebx, ebp
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 59d18c: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 59d191: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d194: test eax, eax
        if (R.zf) { pc = 0x59d1a2; continue; } // 59d196: je 0x59d1a2
        pc = 0x59d198; continue;
      case 0x59d198:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 59d198: mov ecx, dword ptr [esp + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59d19c: test ecx, ecx
        if (!R.zf) { pc = 0x59d1a2; continue; } // 59d19e: jne 0x59d1a2
        pc = 0x59d1a0; continue;
      case 0x59d1a0:
        R.ebx = ((R.eax >>> 0)) | 0; // 59d1a0: mov ebx, eax
        pc = 0x59d1a2; continue;
      case 0x59d1a2:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 59d1a2: mov ecx, dword ptr [ebx]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59d1a4: mov ebx, dword ptr [esp + 0x14]
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 59d1a8: lea eax, [ecx + ecx*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 59d1ab: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 59d1ae: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d1b1: sub eax, ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 59d1b3: mov ecx, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d1b5: add eax, ecx
        if (!R.zf) { pc = 0x59d206; continue; } // 59d1b7: jne 0x59d206
        pc = 0x59d1b9; continue;
      case 0x59d1b9:
        R.m.w8(((R.edi + 0x6d) | 0) >>> 0, 0x1); // 59d1b9: mov byte ptr [edi + 0x6d], 1
        R.ebp = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59d1bd: mov ebp, dword ptr [esi + 0x8c]
        R.edx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59d1c3: mov edx, dword ptr [esi + 0x12c]
        R.ecx = (0x1312d00) | 0; // 59d1c9: mov ecx, 0x1312d00
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d1ce: add ebp, ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d1d0: add edx, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d1d2: mov ecx, dword ptr [esi]
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.ebp >>> 0)); // 59d1d4: mov dword ptr [esi + 0x8c], ebp
        R.ecx = (R.add((R.ecx >>> 0), 0xfeced300, 32)) | 0; // 59d1da: add ecx, 0xfeced300
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59d1e0: mov dword ptr [esi + 0x12c], edx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 59d1e6: mov dword ptr [esi], ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59d1e8: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 59d1eb: adc eax, -1
        R.push(0x4); // 59d1ee: push 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59d1f0: mov dword ptr [esi + 4], eax
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d1f3: mov eax, dword ptr [edi + 0x69]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59d1f6: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 59d1f8: push ecx
        R.push((R.edi >>> 0)); // 59d1f9: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 59d1fa: mov ecx, ebx
        R.call(0x59ffb0, { n: 3, thisEcx: false, calleeClean: true }); // 59d1fc: call 0x59ffb0
        pc = 0x59daf2; continue; // 59d201: jmp 0x59daf2
      case 0x59d206:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x165) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d206: mov cl, byte ptr [eax + 0x165]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 59d20c: cmp cl, 1
        if (R.zf) { pc = 0x59d21e; continue; } // 59d20f: je 0x59d21e
        pc = 0x59d211; continue;
      case 0x59d211:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 59d211: cmp cl, 2
        if (!R.zf) { pc = 0x59daf2; continue; } // 59d214: jne 0x59daf2
        pc = 0x59d21a; continue;
      case 0x59d21a:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59d21a: mov ebx, dword ptr [esp + 0x14]
        pc = 0x59d21e; continue;
      case 0x59d21e:
        R.m.w8(((R.edi + 0x6d) | 0) >>> 0, 0x1); // 59d21e: mov byte ptr [edi + 0x6d], 1
        R.m.w8(((R.ebp + 0x6d) | 0) >>> 0, 0x0); // 59d222: mov byte ptr [ebp + 0x6d], 0
        R.edx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59d226: mov edx, dword ptr [esi + 0x8c]
        R.ecx = (0x1312d00) | 0; // 59d22c: mov ecx, 0x1312d00
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d231: add edx, ecx
        R.push(0x4); // 59d233: push 4
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59d235: mov dword ptr [esi + 0x8c], edx
        R.edx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59d23b: mov edx, dword ptr [esi + 0x12c]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d241: add edx, ecx
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59d243: mov dword ptr [esi + 0x12c], edx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d249: mov edx, dword ptr [esi]
        R.edx = (R.add((R.edx >>> 0), 0xfeced300, 32)) | 0; // 59d24b: add edx, 0xfeced300
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 59d251: mov dword ptr [esi], edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59d253: mov edx, dword ptr [esi + 4]
        R.edx = (R.add((R.edx >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 59d256: adc edx, -1
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 59d259: mov dword ptr [esi + 4], edx
        R.edx = (R.m.u32(((R.eax + 0xb4) | 0) >>> 0)) | 0; // 59d25c: mov edx, dword ptr [eax + 0xb4]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d262: add edx, ecx
        R.m.w32(((R.eax + 0xb4) | 0) >>> 0, (R.edx >>> 0)); // 59d264: mov dword ptr [eax + 0xb4], edx
        R.edx = (R.m.u32(((R.eax + 0x154) | 0) >>> 0)) | 0; // 59d26a: mov edx, dword ptr [eax + 0x154]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d270: add edx, ecx
        R.m.w32(((R.eax + 0x154) | 0) >>> 0, (R.edx >>> 0)); // 59d272: mov dword ptr [eax + 0x154], edx
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59d278: mov edx, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d27a: add edx, ecx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 59d27c: mov dword ptr [eax], edx
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 59d27e: mov ecx, dword ptr [eax + 4]
        R.ecx = (R.add((R.ecx >>> 0), 0x0, 32, R.cf ? 1 : 0)) | 0; // 59d281: adc ecx, 0
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 59d284: mov dword ptr [eax + 4], ecx
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d287: mov edx, dword ptr [edi + 0x69]
        R.ecx = ((R.ebx >>> 0)) | 0; // 59d28a: mov ecx, ebx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 59d28c: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 59d28e: push eax
        R.push((R.edi >>> 0)); // 59d28f: push edi
        R.call(0x59ffb0, { n: 3, thisEcx: false, calleeClean: true }); // 59d290: call 0x59ffb0
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d295: mov ecx, dword ptr [edi + 0x69]
        R.push(0x5); // 59d298: push 5
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59d29a: mov edx, dword ptr [ecx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 59d29c: mov ecx, ebx
        R.push((R.edx >>> 0)); // 59d29e: push edx
        R.push((R.ebp >>> 0)); // 59d29f: push ebp
        R.call(0x59ffb0, { n: 3, thisEcx: false, calleeClean: true }); // 59d2a0: call 0x59ffb0
        pc = 0x59daf2; continue; // 59d2a5: jmp 0x59daf2
      case 0x59d2aa:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 59d2aa: cmp ecx, ebx
        if (R.zf) { pc = 0x59daf2; continue; } // 59d2ac: je 0x59daf2
        pc = 0x59d2b2; continue;
      case 0x59d2b2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d2b2: mov al, byte ptr [edi + 0x6d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59d2b5: test al, al
        if (R.zf) { pc = 0x59daf2; continue; } // 59d2b7: je 0x59daf2
        pc = 0x59d2bd; continue;
      case 0x59d2bd:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 59d2bd: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d2c0: test eax, eax
        if (R.zf) { pc = 0x59daf2; continue; } // 59d2c2: je 0x59daf2
        pc = 0x59d2c8; continue;
      case 0x59d2c8:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 59d2c8: mov ebp, dword ptr [esp + 0x18]
        R.sub((R.ebp >>> 0), 0xb71b0, 32); // 59d2cc: cmp ebp, 0xb71b0
        if (R.cLE) { pc = 0x59d32a; continue; } // 59d2d2: jle 0x59d32a
        pc = 0x59d2d4; continue;
      case 0x59d2d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x166) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d2d4: mov al, byte ptr [esi + 0x166]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 59d2da: cmp al, 0xa
        if (R.cLE) { pc = 0x59d32a; continue; } // 59d2dc: jle 0x59d32a
        pc = 0x59d2de; continue;
      case 0x59d2de:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59d2de: movsx eax, al
        R.edx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59d2e1: mov edx, dword ptr [esi + 0x12c]
        R.ebx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59d2e7: mov ebx, dword ptr [esi + 0x8c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d2ed: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d2f0: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d2f3: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d2f6: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59d2f9: shl eax, 4
        R.ecx = ((R.eax >>> 0)) | 0; // 59d2fc: mov ecx, eax
        R.eax = (0xa) | 0; // 59d2fe: mov eax, 0xa
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d303: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d305: mov ecx, dword ptr [esi]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d307: add edx, eax
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 59d309: sub ebp, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d30b: add ebx, eax
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59d30d: mov dword ptr [esi + 0x12c], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59d313: cdq 
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d314: sub ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 59d316: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 59d31a: mov dword ptr [esi], ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59d31c: mov eax, dword ptr [esi + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59d31f: sbb eax, edx
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.ebx >>> 0)); // 59d321: mov dword ptr [esi + 0x8c], ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59d327: mov dword ptr [esi + 4], eax
        pc = 0x59d32a; continue;
      case 0x59d32a:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 59d32a: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d330: test eax, eax
        if (R.zf) { pc = 0x59d549; continue; } // 59d332: je 0x59d549
        pc = 0x59d338; continue;
      case 0x59d338:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x0, 16); // 59d338: cmp word ptr [edi + 0x80], 0
        if (R.zf) { pc = 0x59d549; continue; } // 59d340: je 0x59d549
        pc = 0x59d346; continue;
      case 0x59d346:
        R.sub(R.m.u8(((R.edi + 0x7f) | 0) >>> 0), 0x14, 8); // 59d346: cmp byte ptr [edi + 0x7f], 0x14
        if (!R.cL) { pc = 0x59d549; continue; } // 59d34a: jge 0x59d549
        pc = 0x59d350; continue;
      case 0x59d350:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 59d350: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59d353: test ecx, ecx
        if (R.zf) { pc = 0x59d549; continue; } // 59d355: je 0x59d549
        pc = 0x59d35b; continue;
      case 0x59d35b:
        R.push(0x0); // 59d35b: push 0
        R.push(0x0); // 59d35d: push 0
        R.push(0x1); // 59d35f: push 1
        R.push(0x0); // 59d361: push 0
        R.push((R.edi >>> 0)); // 59d363: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 59d364: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59d369: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d36c: test eax, eax
        if (!R.zf) { pc = 0x59d549; continue; } // 59d36e: jne 0x59d549
        pc = 0x59d374; continue;
      case 0x59d374:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59d374: movsx ecx, word ptr [edi + 0x80]
        R.eax = (0x10624dd3) | 0; // 59d37b: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d380: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 59d382: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 59d385: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59d387: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d38a: add edx, eax
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59d38c: movsx ecx, dl
        R.edx = (((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) << 24 >> 24)) | 0; // 59d38f: movsx edx, byte ptr [edi + 0x7f]
        R.ecx = (R.add((R.ecx >>> 0), 0x8, 32)) | 0; // 59d393: add ecx, 8
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 59d396: cmp edx, ecx
        if (R.cLE) { pc = 0x59d549; continue; } // 59d398: jle 0x59d549
        pc = 0x59d39e; continue;
      case 0x59d39e:
        R.sub((R.ebp >>> 0), 0x225510, 32); // 59d39e: cmp ebp, 0x225510
        if (R.cLE) { pc = 0x59d549; continue; } // 59d3a4: jle 0x59d549
        pc = 0x59d3aa; continue;
      case 0x59d3aa:
        R.push(0x28); // 59d3aa: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59d3ac: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 59d3b1: mov ecx, dword ptr [edi + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59d3b7: add esp, 4
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 59d3ba: mov edx, dword ptr [ecx + 0x69]
        R.ecx = (((R.m.u8(((R.edx + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 59d3bd: movsx ecx, byte ptr [edx + 0x22]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 59d3c1: cmp ecx, eax
        if (R.cLE) { pc = 0x59d549; continue; } // 59d3c3: jle 0x59d549
        pc = 0x59d3c9; continue;
      case 0x59d3c9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d3c9: mov cl, byte ptr [edi + 0x7f]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59d3cc: movsx eax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d3cf: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d3d2: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d3d5: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d3d8: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d3db: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59d3de: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), 0x124f8, 32)) | 0; // 59d3e1: add eax, 0x124f8
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 59d3e6: cmp cl, 0x14
        if (!R.cL) { pc = 0x59d3f0; continue; } // 59d3e9: jge 0x59d3f0
        pc = 0x59d3eb; continue;
      case 0x59d3eb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 59d3eb: inc cl
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 59d3ed: mov byte ptr [edi + 0x7f], cl
        pc = 0x59d3f0; continue;
      case 0x59d3f0:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59d3f0: mov edx, dword ptr [edi]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59d3f2: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (((R.edx + R.edx * 4) | 0)) | 0; // 59d3f6: lea ecx, [edx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 59d3f9: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 59d3fc: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 59d3ff: sub ecx, edx
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 59d401: mov edx, dword ptr [ebx]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 59d403: add ecx, edx
        R.edx = (R.m.u32(((R.ecx + 0x8c) | 0) >>> 0)) | 0; // 59d405: mov edx, dword ptr [ecx + 0x8c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d40b: add edx, eax
        R.m.w32(((R.ecx + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59d40d: mov dword ptr [ecx + 0x8c], edx
        R.edx = (R.m.u32(((R.ecx + 0x12c) | 0) >>> 0)) | 0; // 59d413: mov edx, dword ptr [ecx + 0x12c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d419: add edx, eax
        R.m.w32(((R.ecx + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59d41b: mov dword ptr [ecx + 0x12c], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59d421: cdq 
        R.m.w32(((R.ecx) | 0) >>> 0, R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.eax >>> 0), 32)); // 59d422: sub dword ptr [ecx], eax
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 59d424: mov eax, dword ptr [ecx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59d427: sbb eax, edx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59d429: mov dword ptr [ecx + 4], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d42c: mov cl, byte ptr [edi + 0x7f]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 59d42f: cmp cl, 0x14
        if (!R.cL) { pc = 0x59d4d0; continue; } // 59d432: jge 0x59d4d0
        pc = 0x59d438; continue;
      case 0x59d438:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x203a, 16); // 59d438: cmp word ptr [edi + 0x80], 0x203a
        if (R.cLE) { pc = 0x59d474; continue; } // 59d441: jle 0x59d474
        pc = 0x59d443; continue;
      case 0x59d443:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59d443: movsx eax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d446: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d449: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d44c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d44f: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 59d452: lea edx, [eax + eax*4]
        R.eax = (0x44aa20) | 0; // 59d455: mov eax, 0x44aa20
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 59d45a: shl edx, 6
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59d45d: sub eax, edx
        R.sub((R.eax >>> 0), 0xf4240, 32); // 59d45f: cmp eax, 0xf4240
        if (!R.cL) { pc = 0x59d46b; continue; } // 59d464: jge 0x59d46b
        pc = 0x59d466; continue;
      case 0x59d466:
        R.eax = (0xf4240) | 0; // 59d466: mov eax, 0xf4240
        pc = 0x59d46b; continue;
      case 0x59d46b:
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, 0x14); // 59d46b: mov byte ptr [edi + 0x7f], 0x14
        pc = 0x59d50f; continue; // 59d46f: jmp 0x59d50f
      case 0x59d474:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 59d474: cmp cl, 0x14
        if (!R.cL) { pc = 0x59d4d0; continue; } // 59d477: jge 0x59d4d0
        pc = 0x59d479; continue;
      case 0x59d479:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59d479: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 59d47b: lea edx, [eax + eax*4]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 59d47e: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 59d481: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d484: sub edx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 59d486: mov eax, edx
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ebx) | 0) >>> 0), 32)) | 0; // 59d488: add eax, dword ptr [ebx]
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), 0x0, 32); // 59d48a: cmp dword ptr [eax + 4], 0
        if (R.cL) { pc = 0x59d4d0; continue; } // 59d48e: jl 0x59d4d0
        pc = 0x59d490; continue;
      case 0x59d490:
        if (!R.cLE) { pc = 0x59d49a; continue; } // 59d490: jg 0x59d49a
        pc = 0x59d492; continue;
      case 0x59d492:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xe4e1c0, 32); // 59d492: cmp dword ptr [eax], 0xe4e1c0
        if (R.cBE) { pc = 0x59d4d0; continue; } // 59d498: jbe 0x59d4d0
        pc = 0x59d49a; continue;
      case 0x59d49a:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59d49a: movsx eax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d49d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d4a0: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d4a3: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d4a6: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d4a9: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 59d4ac: shl eax, 6
        R.ecx = ((R.eax >>> 0)) | 0; // 59d4af: mov ecx, eax
        R.eax = (0x44aa20) | 0; // 59d4b1: mov eax, 0x44aa20
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d4b6: sub eax, ecx
        R.sub((R.eax >>> 0), 0xf4240, 32); // 59d4b8: cmp eax, 0xf4240
        if (!R.cL) { pc = 0x59d4c4; continue; } // 59d4bd: jge 0x59d4c4
        pc = 0x59d4bf; continue;
      case 0x59d4bf:
        R.eax = (0xf4240) | 0; // 59d4bf: mov eax, 0xf4240
        pc = 0x59d4c4; continue;
      case 0x59d4c4:
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, 0x14); // 59d4c4: mov byte ptr [edi + 0x7f], 0x14
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 59d4c8: mov ecx, dword ptr [ebx]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d4ca: add edx, ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 59d4cc: mov ecx, edx
        pc = 0x59d520; continue; // 59d4ce: jmp 0x59d520
      case 0x59d4d0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x10, 8); // 59d4d0: cmp cl, 0x10
        if (!R.cL) { pc = 0x59d4e0; continue; } // 59d4d3: jge 0x59d4e0
        pc = 0x59d4d5; continue;
      case 0x59d4d5:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x1482, 16); // 59d4d5: cmp word ptr [edi + 0x80], 0x1482
        if (!R.cLE) { pc = 0x59d4f0; continue; } // 59d4de: jg 0x59d4f0
        pc = 0x59d4e0; continue;
      case 0x59d4e0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 59d4e0: cmp cl, 0x14
        if (!R.cL) { pc = 0x59d54d; continue; } // 59d4e3: jge 0x59d54d
        pc = 0x59d4e5; continue;
      case 0x59d4e5:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x1c52, 16); // 59d4e5: cmp word ptr [edi + 0x80], 0x1c52
        if (R.cLE) { pc = 0x59d54d; continue; } // 59d4ee: jle 0x59d54d
        pc = 0x59d4f0; continue;
      case 0x59d4f0:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59d4f0: movsx eax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d4f3: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d4f6: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d4f9: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d4fc: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d4ff: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59d502: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), 0x124f8, 32)) | 0; // 59d505: add eax, 0x124f8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 59d50a: inc cl
        R.m.w8(((R.edi + 0x7f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 59d50c: mov byte ptr [edi + 0x7f], cl
        pc = 0x59d50f; continue;
      case 0x59d50f:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59d50f: mov edx, dword ptr [edi]
        R.ecx = (((R.edx + R.edx * 4) | 0)) | 0; // 59d511: lea ecx, [edx + edx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 59d514: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 59d517: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 59d51a: sub ecx, edx
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 59d51c: mov edx, dword ptr [ebx]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 59d51e: add ecx, edx
        pc = 0x59d520; continue;
      case 0x59d520:
        R.edx = (R.m.u32(((R.ecx + 0x8c) | 0) >>> 0)) | 0; // 59d520: mov edx, dword ptr [ecx + 0x8c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d526: add edx, eax
        R.m.w32(((R.ecx + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59d528: mov dword ptr [ecx + 0x8c], edx
        R.edx = (R.m.u32(((R.ecx + 0x12c) | 0) >>> 0)) | 0; // 59d52e: mov edx, dword ptr [ecx + 0x12c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d534: add edx, eax
        R.m.w32(((R.ecx + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59d536: mov dword ptr [ecx + 0x12c], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59d53c: cdq 
        R.m.w32(((R.ecx) | 0) >>> 0, R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.eax >>> 0), 32)); // 59d53d: sub dword ptr [ecx], eax
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 59d53f: mov eax, dword ptr [ecx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59d542: sbb eax, edx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59d544: mov dword ptr [ecx + 4], eax
        pc = 0x59d54d; continue; // 59d547: jmp 0x59d54d
      case 0x59d549:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59d549: mov ebx, dword ptr [esp + 0x14]
        pc = 0x59d54d; continue;
      case 0x59d54d:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59d54d: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 59d54f: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 59d555: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 59d558: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59d55b: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d55d: mov al, byte ptr [eax + edx + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 59d561: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 59d563: sar al, 7
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 59d566: mov byte ptr [esp + 0x1f], al
        if (R.zf) { pc = 0x59d59d; continue; } // 59d56a: je 0x59d59d
        pc = 0x59d56c; continue;
      case 0x59d56c:
        R.push(0x0); // 59d56c: push 0
        R.push(0x0); // 59d56e: push 0
        R.push(0x1); // 59d570: push 1
        R.push(0x0); // 59d572: push 0
        R.push((R.edi >>> 0)); // 59d574: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 59d575: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59d57a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d57d: test eax, eax
        if (R.zf) { pc = 0x59d59d; continue; } // 59d57f: je 0x59d59d
        pc = 0x59d581; continue;
      case 0x59d581:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59d581: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 59d583: mov ecx, dword ptr [0xb67a44]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 59d589: mov byte ptr [esp + 0x13], 1
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59d58e: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 59d590: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 59d593: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 59d596: lea eax, [eax + ecx + 2]
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0xbf, 8)); // 59d59a: and byte ptr [eax], 0xbf
        pc = 0x59d59d; continue;
      case 0x59d59d:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d59d: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d5a0: test eax, eax
        if (R.zf) { pc = 0x59d681; continue; } // 59d5a2: je 0x59d681
        pc = 0x59d5a8; continue;
      case 0x59d5a8:
        R.sub((R.ebp >>> 0), 0x10b0760, 32); // 59d5a8: cmp ebp, 0x10b0760
        if (R.cLE) { pc = 0x59d617; continue; } // 59d5ae: jle 0x59d617
        pc = 0x59d5b0; continue;
      case 0x59d5b0:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x1d4c, 16); // 59d5b0: cmp word ptr [edi + 0x80], 0x1d4c
        if (R.cLE) { pc = 0x59d617; continue; } // 59d5b9: jle 0x59d617
        pc = 0x59d5bb; continue;
      case 0x59d5bb:
        R.sub(R.m.u32(((R.eax + 0x3c) | 0) >>> 0), 0x61a8, 32); // 59d5bb: cmp dword ptr [eax + 0x3c], 0x61a8
        if (R.cLE) { pc = 0x59d617; continue; } // 59d5c2: jle 0x59d617
        pc = 0x59d5c4; continue;
      case 0x59d5c4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d5c4: mov cl, byte ptr [eax + 0x4d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 59d5c7: test cl, cl
        if (!R.zf) { pc = 0x59d617; continue; } // 59d5c9: jne 0x59d617
        pc = 0x59d5cb; continue;
      case 0x59d5cb:
        R.m.w8(((R.eax + 0x4d) | 0) >>> 0, 0x1); // 59d5cb: mov byte ptr [eax + 0x4d], 1
        R.edx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59d5cf: mov edx, dword ptr [esi + 0x8c]
        R.ecx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59d5d5: mov ecx, dword ptr [esi + 0x12c]
        R.eax = (0x16e360) | 0; // 59d5db: mov eax, 0x16e360
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d5e0: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d5e2: add ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d5e4: mov eax, dword ptr [esi]
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59d5e6: mov dword ptr [esi + 0x8c], edx
        R.eax = (R.add((R.eax >>> 0), 0xffe91ca0, 32)) | 0; // 59d5ec: add eax, 0xffe91ca0
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ecx >>> 0)); // 59d5f1: mov dword ptr [esi + 0x12c], ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 59d5f7: mov dword ptr [esi], eax
        R.ebp = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59d5f9: mov ebp, dword ptr [esi + 4]
        R.ebp = (R.add((R.ebp >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 59d5fc: adc ebp, -1
        R.push(0x6); // 59d5ff: push 6
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59d601: mov dword ptr [esi + 4], ebp
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d604: mov edx, dword ptr [edi + 0x69]
        R.ecx = ((R.ebx >>> 0)) | 0; // 59d607: mov ecx, ebx
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 59d609: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 59d60b: push eax
        R.push((R.edi >>> 0)); // 59d60c: push edi
        R.call(0x59ffb0, { n: 3, thisEcx: false, calleeClean: true }); // 59d60d: call 0x59ffb0
        pc = 0x59daf2; continue; // 59d612: jmp 0x59daf2
      case 0x59d617:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d617: test eax, eax
        if (R.zf) { pc = 0x59d681; continue; } // 59d619: je 0x59d681
        pc = 0x59d61b; continue;
      case 0x59d61b:
        R.sub((R.ebp >>> 0), 0x47868c0, 32); // 59d61b: cmp ebp, 0x47868c0
        if (R.cLE) { pc = 0x59d681; continue; } // 59d621: jle 0x59d681
        pc = 0x59d623; continue;
      case 0x59d623:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x2422, 16); // 59d623: cmp word ptr [edi + 0x80], 0x2422
        if (R.cLE) { pc = 0x59d681; continue; } // 59d62c: jle 0x59d681
        pc = 0x59d62e; continue;
      case 0x59d62e:
        R.sub(R.m.u32(((R.eax + 0x3c) | 0) >>> 0), 0xe09c, 32); // 59d62e: cmp dword ptr [eax + 0x3c], 0xe09c
        if (R.cLE) { pc = 0x59d681; continue; } // 59d635: jle 0x59d681
        pc = 0x59d637; continue;
      case 0x59d637:
        R.sub(R.m.u8(((R.edi + 0x7f) | 0) >>> 0), 0x14, 8); // 59d637: cmp byte ptr [edi + 0x7f], 0x14
        if (!R.zf) { pc = 0x59d681; continue; } // 59d63b: jne 0x59d681
        pc = 0x59d63d; continue;
      case 0x59d63d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d63d: mov cl, byte ptr [eax + 0x4c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 59d640: test cl, cl
        if (!R.zf) { pc = 0x59d681; continue; } // 59d642: jne 0x59d681
        pc = 0x59d644; continue;
      case 0x59d644:
        R.m.w8(((R.eax + 0x4c) | 0) >>> 0, 0x1); // 59d644: mov byte ptr [eax + 0x4c], 1
        R.ebx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59d648: mov ebx, dword ptr [esi + 0x8c]
        R.edx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59d64e: mov edx, dword ptr [esi + 0x12c]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d654: mov ecx, dword ptr [esi]
        R.eax = (0x7270e0) | 0; // 59d656: mov eax, 0x7270e0
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d65b: add ebx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d65d: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0xff8d8f20, 32)) | 0; // 59d65f: add ecx, 0xff8d8f20
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.ebx >>> 0)); // 59d665: mov dword ptr [esi + 0x8c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 59d66b: mov dword ptr [esi], ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59d66d: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 59d670: adc eax, -1
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59d673: mov dword ptr [esi + 0x12c], edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59d679: mov dword ptr [esi + 4], eax
        pc = 0x59daf2; continue; // 59d67c: jmp 0x59daf2
      case 0x59d681:
        R.sub((R.ebp >>> 0), 0x501bd0, 32); // 59d681: cmp ebp, 0x501bd0
        if (!R.cLE) { pc = 0x59d6cd; continue; } // 59d687: jg 0x59d6cd
        pc = 0x59d689; continue;
      case 0x59d689:
        R.push(0x0); // 59d689: push 0
        R.push(0x0); // 59d68b: push 0
        R.push(0x1); // 59d68d: push 1
        R.push(0x0); // 59d68f: push 0
        R.push((R.edi >>> 0)); // 59d691: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 59d692: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59d697: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d69a: test eax, eax
        if (R.zf) { pc = 0x59d6ba; continue; } // 59d69c: je 0x59d6ba
        pc = 0x59d69e; continue;
      case 0x59d69e:
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59d69e: movsx eax, word ptr [edi + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d6a5: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d6a8: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 59d6ab: lea ecx, [eax + eax*4]
        R.edx = (((R.ebp + R.ecx * 8) | 0)) | 0; // 59d6ae: lea edx, [ebp + ecx*8]
        R.sub((R.edx >>> 0), 0x501bd0, 32); // 59d6b2: cmp edx, 0x501bd0
        if (!R.cLE) { pc = 0x59d6cd; continue; } // 59d6b8: jg 0x59d6cd
        pc = 0x59d6ba; continue;
      case 0x59d6ba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d6ba: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59d6be: test al, al
        if (R.zf) { pc = 0x59daf2; continue; } // 59d6c0: je 0x59daf2
        pc = 0x59d6c6; continue;
      case 0x59d6c6:
        R.push(0xffffffff); // 59d6c6: push -1
        pc = 0x59dae6; continue; // 59d6c8: jmp 0x59dae6
      case 0x59d6cd:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 59d6cd: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d6d0: test eax, eax
        if (R.zf) { pc = 0x59d70b; continue; } // 59d6d2: je 0x59d70b
        pc = 0x59d6d4; continue;
      case 0x59d6d4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59d6d4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 59d6d6: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 59d6dc: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d6df: test eax, eax
        if (R.zf) { pc = 0x59d70b; continue; } // 59d6e1: je 0x59d70b
        pc = 0x59d6e3; continue;
      case 0x59d6e3:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 59d6e3: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59d6e6: test ecx, ecx
        if (R.zf) { pc = 0x59d70b; continue; } // 59d6e8: je 0x59d70b
        pc = 0x59d6ea; continue;
      case 0x59d6ea:
        R.push((R.edi >>> 0)); // 59d6ea: push edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 59d6eb: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59d6f0: test eax, eax
        if (R.zf) { pc = 0x59d70b; continue; } // 59d6f2: je 0x59d70b
        pc = 0x59d6f4; continue;
      case 0x59d6f4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d6f4: mov cl, byte ptr [eax + 5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 59d6f7: test cl, cl
        if (R.zf) { pc = 0x59d70b; continue; } // 59d6f9: je 0x59d70b
        pc = 0x59d6fb; continue;
      case 0x59d6fb:
        R.eax = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 59d6fb: mov eax, dword ptr [eax + 6]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 59d6fe: and ecx, 0xff
        R.edx = R.eax < 0 ? -1 : 0; // 59d704: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 59d705: idiv ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 59d707: mov dword ptr [esp + 0x20], eax
        pc = 0x59d70b; continue;
      case 0x59d70b:
        R.ebx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d70b: mov ebx, dword ptr [edi + 0x69]
        R.ebp = (R.m.u32(((R.ebx + 0x3c) | 0) >>> 0)) | 0; // 59d70e: mov ebp, dword ptr [ebx + 0x3c]
        R.sub((R.ebp >>> 0), 0x1e848, 32); // 59d711: cmp ebp, 0x1e848
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 59d717: mov dword ptr [esp + 0x24], ebp
        if (!R.cLE) { pc = 0x59daf2; continue; } // 59d71b: jg 0x59daf2
        pc = 0x59d721; continue;
      case 0x59d721:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d721: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59d725: test al, al
        if (!R.zf) { pc = 0x59d88e; continue; } // 59d727: jne 0x59d88e
        pc = 0x59d72d; continue;
      case 0x59d72d:
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 59d72d: movsx edx, word ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 59d732: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 59d736: fild dword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 59d73a: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.92; // 59d73e: fmul qword ptr [0x96a720]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 59d744: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 59d746: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 59d748: test ah, 1
        if (!R.zf) { pc = 0x59d88e; continue; } // 59d74b: jne 0x59d88e
        pc = 0x59d751; continue;
      case 0x59d751:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59d751: mov ax, word ptr [edi + 0x80]
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 59d758: lea ecx, [eax + eax]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59d75b: movsx edx, cx
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 59d75e: cmp edx, ebp
        if (R.cLE) { pc = 0x59d76c; continue; } // 59d760: jle 0x59d76c
        pc = 0x59d762; continue;
      case 0x59d762:
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 59d762: cmp ax, 0x109a
        if (!R.cLE) { pc = 0x59d88e; continue; } // 59d766: jg 0x59d88e
        pc = 0x59d76c; continue;
      case 0x59d76c:
        R.push(0x14); // 59d76c: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59d76e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 59d773: mov ecx, dword ptr [edi + 0x57]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 59d776: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59d779: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 59d77c: movsx edx, word ptr [ecx + 0x69]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 59d780: cmp eax, edx
        if (!R.cL) { pc = 0x59daf2; continue; } // 59d782: jge 0x59daf2
        pc = 0x59d788; continue;
      case 0x59d788:
        R.ebx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d788: mov ebx, dword ptr [edi + 0x69]
        R.ebp = (R.m.u32(((R.ebx + 0x3c) | 0) >>> 0)) | 0; // 59d78b: mov ebp, dword ptr [ebx + 0x3c]
        R.ecx = (R.m.u32(((R.ebx + 0x40) | 0) >>> 0)) | 0; // 59d78e: mov ecx, dword ptr [ebx + 0x40]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d791: sub ebp, ecx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 59d793: test ebp, ebp
        if (R.cLE) { pc = 0x59daf2; continue; } // 59d795: jle 0x59daf2
        pc = 0x59d79b; continue;
      case 0x59d79b:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59d79b: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.2; // 59d79f: fmul qword ptr [0x968918]
        R.ftol(); // 59d7a5: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 59d7aa: mov ecx, eax
        R.eax = (0x1b4e81b5) | 0; // 59d7ac: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d7b1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 59d7b3: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 59d7b6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59d7b8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d7bb: add edx, eax
        R.eax = (0x10624dd3) | 0; // 59d7bd: mov eax, 0x10624dd3
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59d7c2: movsx ecx, dx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d7c5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 59d7c7: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 59d7ca: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 59d7cc: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d7cf: add edx, ecx
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59d7d1: movsx eax, dx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d7d4: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d7d7: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d7da: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 59d7dd: shl eax, 2
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 59d7e0: cmp eax, ebp
        if (R.cL) { pc = 0x59d7e6; continue; } // 59d7e2: jl 0x59d7e6
        pc = 0x59d7e4; continue;
      case 0x59d7e4:
        R.eax = ((R.ebp >>> 0)) | 0; // 59d7e4: mov eax, ebp
        pc = 0x59d7e6; continue;
      case 0x59d7e6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f4, 16); // 59d7e6: cmp ax, 0x1f4
        if (R.cL) { pc = 0x59d875; continue; } // 59d7ea: jl 0x59d875
        pc = 0x59d7f0; continue;
      case 0x59d7f0:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59d7f0: movsx ecx, ax
        R.eax = (R.m.u32(((R.ebx + 0x3c) | 0) >>> 0)) | 0; // 59d7f3: mov eax, dword ptr [ebx + 0x3c]
        R.push(0x3); // 59d7f6: push 3
        R.push((R.ecx >>> 0)); // 59d7f8: push ecx
        R.push((R.edi >>> 0)); // 59d7f9: push edi
        R.edx = (((R.ecx + R.eax) | 0)) | 0; // 59d7fa: lea edx, [ecx + eax]
        R.m.w32(((R.ebx + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 59d7fd: mov dword ptr [ebx + 0x3c], edx
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59d800: mov eax, dword ptr [edi + 0x69]
        R.edx = (R.m.u32(((R.eax + 0x40) | 0) >>> 0)) | 0; // 59d803: mov edx, dword ptr [eax + 0x40]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d806: add edx, ecx
        R.m.w32(((R.eax + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 59d808: mov dword ptr [eax + 0x40], edx
        R.eax = (0x10624dd3) | 0; // 59d80b: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d810: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 59d812: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 59d815: mov eax, edx
        R.ebp = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59d817: mov ebp, dword ptr [esi + 0x12c]
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59d81d: shr eax, 0x1f
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d820: mov ebx, dword ptr [esi]
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 59d822: lea eax, [edx + eax + 1]
        R.edx = ((R.ecx >>> 0)) | 0; // 59d826: mov edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59d828: shl edx, 4
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d82b: lea eax, [eax + eax*4]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d82e: sub edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 59d830: mov ecx, dword ptr [esp + 0x20]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d834: lea eax, [eax + eax*4]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 59d837: lea edx, [edx + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d83a: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d83d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d840: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59d843: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59d846: add eax, edx
        R.edx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59d848: mov edx, dword ptr [esi + 0x8c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d84e: add edx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 59d850: add ebp, eax
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59d852: mov dword ptr [esi + 0x8c], edx
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebp >>> 0)); // 59d858: mov dword ptr [esi + 0x12c], ebp
        R.edx = R.eax < 0 ? -1 : 0; // 59d85e: cdq 
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d85f: sub ebx, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 59d861: mov dword ptr [esi], ebx
        R.ebp = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59d863: mov ebp, dword ptr [esi + 4]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59d866: sbb ebp, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59d868: mov dword ptr [esi + 4], ebp
        R.call(0x59ffb0, { n: 3, thisEcx: false, calleeClean: true }); // 59d86b: call 0x59ffb0
        pc = 0x59daf2; continue; // 59d870: jmp 0x59daf2
      case 0x59d875:
        R.sub(R.m.u32(((R.ebx + 0x3c) | 0) >>> 0), 0x7530, 32); // 59d875: cmp dword ptr [ebx + 0x3c], 0x7530
        if (!R.cL) { pc = 0x59daf2; continue; } // 59d87c: jge 0x59daf2
        pc = 0x59d882; continue;
      case 0x59d882:
        R.m.w32(((R.ebx + 0x44) | 0) >>> 0, R.add(R.m.u32(((R.ebx + 0x44) | 0) >>> 0), 0x5dc, 32)); // 59d882: add dword ptr [ebx + 0x44], 0x5dc
        pc = 0x59dae4; continue; // 59d889: jmp 0x59dae4
      case 0x59d88e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59d88e: mov al, byte ptr [edi + 0x64]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 59d891: cmp al, 1
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 59d893: mov eax, dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x59d9af; continue; } // 59d897: je 0x59d9af
        pc = 0x59d89d; continue;
      case 0x59d89d:
        R.sub((R.eax >>> 0), 0x1312d00, 32); // 59d89d: cmp eax, 0x1312d00
        if (R.cLE) { pc = 0x59d8ab; continue; } // 59d8a2: jle 0x59d8ab
        pc = 0x59d8a4; continue;
      case 0x59d8a4:
        R.edx = (0x5208) | 0; // 59d8a4: mov edx, 0x5208
        pc = 0x59d8cd; continue; // 59d8a9: jmp 0x59d8cd
      case 0x59d8ab:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59d8ab: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.2; // 59d8af: fmul qword ptr [0x968918]
        R.ftol(); // 59d8b5: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 59d8ba: mov ecx, eax
        R.eax = (0x51eb851f) | 0; // 59d8bc: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d8c1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 59d8c3: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 59d8c6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59d8c8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d8cb: add edx, eax
        pc = 0x59d8cd; continue;
      case 0x59d8cd:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59d8cd: movsx ecx, dx
        R.eax = (0x10624dd3) | 0; // 59d8d0: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d8d5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 59d8d7: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 59d8da: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 59d8dc: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d8df: add edx, ecx
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 59d8e1: lea eax, [edx + edx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 59d8e4: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebx + 0x44) | 0) >>> 0)) | 0; // 59d8e7: mov eax, dword ptr [ebx + 0x44]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 59d8ea: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 59d8ed: shl ecx, 2
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59d8f0: movsx edx, cx
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 59d8f3: add edx, ebp
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 59d8f5: cmp edx, eax
        if (R.cLE) { pc = 0x59d906; continue; } // 59d8f7: jle 0x59d906
        pc = 0x59d8f9; continue;
      case 0x59d8f9:
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 59d8f9: sub eax, ebp
        R.ecx = (0x0) | 0; // 59d8fb: mov ecx, 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sf ? 1 : 0) & 0xff) << 0)) | 0; // 59d900: sets cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 59d903: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & (R.eax >>> 0), 32)) | 0; // 59d904: and ecx, eax
        pc = 0x59d906; continue;
      case 0x59d906:
        R.eax = (0x55555556) | 0; // 59d906: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.ebx + 0x44) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d90b: imul dword ptr [ebx + 0x44]
        R.eax = ((R.edx >>> 0)) | 0; // 59d90e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59d910: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d913: add edx, eax
        R.sub((R.edx >>> 0), 0x1388, 32); // 59d915: cmp edx, 0x1388
        if (!R.cL) { pc = 0x59d922; continue; } // 59d91b: jge 0x59d922
        pc = 0x59d91d; continue;
      case 0x59d91d:
        R.edx = (0x1388) | 0; // 59d91d: mov edx, 0x1388
        pc = 0x59d922; continue;
      case 0x59d922:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59d922: movsx eax, cx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 59d925: cmp eax, edx
        if (R.cL) { pc = 0x59d92b; continue; } // 59d927: jl 0x59d92b
        pc = 0x59d929; continue;
      case 0x59d929:
        R.eax = ((R.edx >>> 0)) | 0; // 59d929: mov eax, edx
        pc = 0x59d92b; continue;
      case 0x59d92b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 59d92b: cmp ax, 0x3e8
        if (R.cL) { pc = 0x59d99e; continue; } // 59d92f: jl 0x59d99e
        pc = 0x59d931; continue;
      case 0x59d931:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59d931: movsx ecx, ax
        R.eax = (0x10624dd3) | 0; // 59d934: mov eax, 0x10624dd3
        R.push(0x2); // 59d939: push 2
        R.edx = (((R.ecx + R.ebp) | 0)) | 0; // 59d93b: lea edx, [ecx + ebp]
        R.push((R.ecx >>> 0)); // 59d93e: push ecx
        R.m.w32(((R.ebx + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 59d93f: mov dword ptr [ebx + 0x3c], edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d942: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 59d944: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 59d947: mov eax, edx
        R.ebp = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59d949: mov ebp, dword ptr [esi + 0x12c]
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59d94f: shr eax, 0x1f
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59d952: mov ebx, dword ptr [esi]
        R.push((R.edi >>> 0)); // 59d954: push edi
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 59d955: lea eax, [edx + eax + 1]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d959: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d95c: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 59d95f: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 8) | 0)) | 0; // 59d962: lea eax, [ecx + edx*8]
        R.edx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59d965: mov edx, dword ptr [esi + 0x8c]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 59d96b: mov ecx, dword ptr [esp + 0x20]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d96f: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59d972: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 59d975: shl eax, 1
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d977: add edx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 59d979: add ebp, eax
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59d97b: mov dword ptr [esi + 0x8c], edx
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebp >>> 0)); // 59d981: mov dword ptr [esi + 0x12c], ebp
        R.edx = R.eax < 0 ? -1 : 0; // 59d987: cdq 
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d988: sub ebx, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 59d98a: mov dword ptr [esi], ebx
        R.ebp = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59d98c: mov ebp, dword ptr [esi + 4]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59d98f: sbb ebp, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59d991: mov dword ptr [esi + 4], ebp
        R.call(0x59ffb0, { n: 3, thisEcx: false, calleeClean: true }); // 59d994: call 0x59ffb0
        pc = 0x59daf2; continue; // 59d999: jmp 0x59daf2
      case 0x59d99e:
        R.sub((R.ebp >>> 0), 0x7530, 32); // 59d99e: cmp ebp, 0x7530
        if (!R.cL) { pc = 0x59dad2; continue; } // 59d9a4: jge 0x59dad2
        pc = 0x59d9aa; continue;
      case 0x59d9aa:
        pc = 0x59dac7; continue; // 59d9aa: jmp 0x59dac7
      case 0x59d9af:
        R.sub((R.eax >>> 0), 0x1312d00, 32); // 59d9af: cmp eax, 0x1312d00
        if (R.cLE) { pc = 0x59d9bd; continue; } // 59d9b4: jle 0x59d9bd
        pc = 0x59d9b6; continue;
      case 0x59d9b6:
        R.edx = (0x3e80) | 0; // 59d9b6: mov edx, 0x3e80
        pc = 0x59d9df; continue; // 59d9bb: jmp 0x59d9df
      case 0x59d9bd:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59d9bd: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.1; // 59d9c1: fmul qword ptr [0x967880]
        R.ftol(); // 59d9c7: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 59d9cc: mov ecx, eax
        R.eax = (0x10624dd3) | 0; // 59d9ce: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d9d3: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 59d9d5: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 59d9d8: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59d9da: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59d9dd: add edx, eax
        pc = 0x59d9df; continue;
      case 0x59d9df:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59d9df: movsx ecx, dx
        R.eax = (0x10624dd3) | 0; // 59d9e2: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59d9e7: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 59d9e9: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 59d9ec: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 59d9ee: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59d9f1: add edx, ecx
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 59d9f3: lea eax, [edx + edx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 59d9f6: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebx + 0x44) | 0) >>> 0)) | 0; // 59d9f9: mov eax, dword ptr [ebx + 0x44]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 59d9fc: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 59d9ff: shl ecx, 2
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59da02: movsx edx, cx
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 59da05: add edx, ebp
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 59da07: cmp edx, eax
        if (R.cLE) { pc = 0x59da18; continue; } // 59da09: jle 0x59da18
        pc = 0x59da0b; continue;
      case 0x59da0b:
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 59da0b: sub eax, ebp
        R.ecx = (0x0) | 0; // 59da0d: mov ecx, 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sf ? 1 : 0) & 0xff) << 0)) | 0; // 59da12: sets cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 59da15: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & (R.eax >>> 0), 32)) | 0; // 59da16: and ecx, eax
        pc = 0x59da18; continue;
      case 0x59da18:
        R.eax = (0x55555556) | 0; // 59da18: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.ebx + 0x44) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59da1d: imul dword ptr [ebx + 0x44]
        R.eax = ((R.edx >>> 0)) | 0; // 59da20: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59da22: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59da25: add edx, eax
        R.sub((R.edx >>> 0), 0x1388, 32); // 59da27: cmp edx, 0x1388
        if (!R.cL) { pc = 0x59da34; continue; } // 59da2d: jge 0x59da34
        pc = 0x59da2f; continue;
      case 0x59da2f:
        R.edx = (0x1388) | 0; // 59da2f: mov edx, 0x1388
        pc = 0x59da34; continue;
      case 0x59da34:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59da34: movsx eax, cx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 59da37: cmp eax, edx
        if (R.cL) { pc = 0x59da3d; continue; } // 59da39: jl 0x59da3d
        pc = 0x59da3b; continue;
      case 0x59da3b:
        R.eax = ((R.edx >>> 0)) | 0; // 59da3b: mov eax, edx
        pc = 0x59da3d; continue;
      case 0x59da3d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3e8, 16); // 59da3d: cmp ax, 0x3e8
        if (R.cL) { pc = 0x59dabf; continue; } // 59da41: jl 0x59dabf
        pc = 0x59da43; continue;
      case 0x59da43:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59da43: movsx ecx, ax
        R.push(0x1); // 59da46: push 1
        R.push((R.ecx >>> 0)); // 59da48: push ecx
        R.edx = (((R.ecx + R.ebp) | 0)) | 0; // 59da49: lea edx, [ecx + ebp]
        R.push((R.edi >>> 0)); // 59da4c: push edi
        R.m.w32(((R.ebx + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 59da4d: mov dword ptr [ebx + 0x3c], edx
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 59da50: mov eax, dword ptr [edi + 0x69]
        R.edx = (R.m.u32(((R.eax + 0x40) | 0) >>> 0)) | 0; // 59da53: mov edx, dword ptr [eax + 0x40]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59da56: add edx, ecx
        R.m.w32(((R.eax + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 59da58: mov dword ptr [eax + 0x40], edx
        R.eax = (0x10624dd3) | 0; // 59da5b: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59da60: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 59da62: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 59da65: mov eax, edx
        R.ebp = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59da67: mov ebp, dword ptr [esi + 0x12c]
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59da6d: shr eax, 0x1f
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59da70: mov ebx, dword ptr [esi]
        R.edx = (((R.edx + R.eax + 0x1) | 0)) | 0; // 59da72: lea edx, [edx + eax + 1]
        R.eax = ((R.edx >>> 0)) | 0; // 59da76: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59da78: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59da7b: sub eax, edx
        R.edx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59da7d: mov edx, dword ptr [esi + 0x8c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59da83: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59da86: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59da89: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59da8c: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 59da8e: mov ecx, dword ptr [esp + 0x20]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59da92: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59da95: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59da98: lea eax, [eax + eax*4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59da9b: add edx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 59da9d: add ebp, eax
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59da9f: mov dword ptr [esi + 0x8c], edx
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebp >>> 0)); // 59daa5: mov dword ptr [esi + 0x12c], ebp
        R.edx = R.eax < 0 ? -1 : 0; // 59daab: cdq 
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 59daac: sub ebx, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 59daae: mov dword ptr [esi], ebx
        R.ebp = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59dab0: mov ebp, dword ptr [esi + 4]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59dab3: sbb ebp, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59dab5: mov dword ptr [esi + 4], ebp
        R.call(0x59ffb0, { n: 3, thisEcx: false, calleeClean: true }); // 59dab8: call 0x59ffb0
        pc = 0x59daf2; continue; // 59dabd: jmp 0x59daf2
      case 0x59dabf:
        R.sub((R.ebp >>> 0), 0x7530, 32); // 59dabf: cmp ebp, 0x7530
        if (!R.cL) { pc = 0x59dadc; continue; } // 59dac5: jge 0x59dadc
        pc = 0x59dac7; continue;
      case 0x59dac7:
        R.eax = (R.m.u32(((R.ebx + 0x44) | 0) >>> 0)) | 0; // 59dac7: mov eax, dword ptr [ebx + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0x5dc, 32)) | 0; // 59daca: add eax, 0x5dc
        R.m.w32(((R.ebx + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 59dacf: mov dword ptr [ebx + 0x44], eax
        pc = 0x59dad2; continue;
      case 0x59dad2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59dad2: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59dad6: test al, al
        if (R.zf) { pc = 0x59daf2; continue; } // 59dad8: je 0x59daf2
        pc = 0x59dada; continue;
      case 0x59dada:
        pc = 0x59dae4; continue; // 59dada: jmp 0x59dae4
      case 0x59dadc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59dadc: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59dae0: test al, al
        if (R.zf) { pc = 0x59daf2; continue; } // 59dae2: je 0x59daf2
        pc = 0x59dae4; continue;
      case 0x59dae4:
        R.push(0x2); // 59dae4: push 2
        pc = 0x59dae6; continue;
      case 0x59dae6:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 59dae6: mov ecx, dword ptr [esp + 0x18]
        R.push(0x2); // 59daea: push 2
        R.push((R.edi >>> 0)); // 59daec: push edi
        R.call(0x59fae0, { n: 3, thisEcx: false, calleeClean: true }); // 59daed: call 0x59fae0
        pc = 0x59daf2; continue;
      case 0x59daf2:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59daf2: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 59daf4: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 59daf7: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 59dafa: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59daff: mov ecx, dword ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59db01: mov dl, byte ptr [edx + ecx + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 59db05: sar dl, 7
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 59db08: mov byte ptr [esp + 0x1f], dl
        if (R.zf) { pc = 0x59db6f; continue; } // 59db0c: je 0x59db6f
        pc = 0x59db0e; continue;
      case 0x59db0e:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59db0e: movsx ecx, word ptr [edi + 0x80]
        R.eax = (0x1f4) | 0; // 59db15: mov eax, 0x1f4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59db1a: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59db1c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59db1f: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 59db22: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 59db25: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 59db29: shl edx, 2
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 59db2c: cmp eax, edx
        if (R.cLE) { pc = 0x59db4a; continue; } // 59db2e: jle 0x59db4a
        pc = 0x59db30; continue;
      case 0x59db30:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59db30: mov ebx, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 59db34: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 59db35: mov ecx, ebx
        R.call(0x59b630, { n: 1, thisEcx: true, calleeClean: true }); // 59db37: call 0x59b630
        R.push(0x8); // 59db3c: push 8
        R.push(0xffffffff); // 59db3e: push -1
        R.push((R.edi >>> 0)); // 59db40: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 59db41: mov ecx, ebx
        R.call(0x59ffb0, { n: 3, thisEcx: false, calleeClean: true }); // 59db43: call 0x59ffb0
        pc = 0x59db58; continue; // 59db48: jmp 0x59db58
      case 0x59db4a:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59db4a: mov ecx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 59db4e: push -1
        R.push(0x8); // 59db50: push 8
        R.push((R.edi >>> 0)); // 59db52: push edi
        R.call(0x59fae0, { n: 3, thisEcx: false, calleeClean: true }); // 59db53: call 0x59fae0
        pc = 0x59db58; continue;
      case 0x59db58:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59db58: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 59db5a: mov ecx, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59db60: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 59db62: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 59db65: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 59db68: lea eax, [eax + ecx + 2]
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0x7f, 8)); // 59db6c: and byte ptr [eax], 0x7f
        pc = 0x59db6f; continue;
      case 0x59db6f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59db6f: mov cx, word ptr [edi + 0x80]
        R.ebp = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59db76: movsx ebp, cx
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 59db79: lea eax, [ebp + ebp*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59db7d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59db80: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 59db83: shl eax, 6
        R.sub((R.eax >>> 0), 0x7a120, 32); // 59db86: cmp eax, 0x7a120
        if (!R.cL) { pc = 0x59db92; continue; } // 59db8b: jge 0x59db92
        pc = 0x59db8d; continue;
      case 0x59db8d:
        R.eax = (0x7a120) | 0; // 59db8d: mov eax, 0x7a120
        pc = 0x59db92; continue;
      case 0x59db92:
        R.ebx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59db92: mov ebx, dword ptr [esi + 4]
        R.edx = R.eax < 0 ? -1 : 0; // 59db95: cdq 
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 59db96: cmp ebx, edx
        if (R.cL) { pc = 0x59dc05; continue; } // 59db98: jl 0x59dc05
        pc = 0x59db9a; continue;
      case 0x59db9a:
        if (!R.cLE) { pc = 0x59dba0; continue; } // 59db9a: jg 0x59dba0
        pc = 0x59db9c; continue;
      case 0x59db9c:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.eax >>> 0), 32); // 59db9c: cmp dword ptr [esi], eax
        if (R.cBE) { pc = 0x59dc05; continue; } // 59db9e: jbe 0x59dc05
        pc = 0x59dba0; continue;
      case 0x59dba0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59dba0: mov al, byte ptr [edi + 0x82]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59dba6: test al, al
        if (R.zf) { pc = 0x59dc05; continue; } // 59dba8: je 0x59dc05
        pc = 0x59dbaa; continue;
      case 0x59dbaa:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfa0, 16); // 59dbaa: cmp cx, 0xfa0
        R.push(0x1f5); // 59dbaf: push 0x1f5
        if (!R.cL) { pc = 0x59dbe6; continue; } // 59dbb4: jge 0x59dbe6
        pc = 0x59dbb6; continue;
      case 0x59dbb6:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59dbb6: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59dbbb: movsx edx, word ptr [edi + 0x80]
        R.ecx = ((R.eax >>> 0)) | 0; // 59dbc2: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59dbc4: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x5dc, 32)) | 0; // 59dbc7: add ecx, 0x5dc
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 59dbcd: imul ecx, edx
        R.sub((R.ecx >>> 0), 0xc350, 32); // 59dbd0: cmp ecx, 0xc350
        if (!R.cL) { pc = 0x59dcf2; continue; } // 59dbd6: jge 0x59dcf2
        pc = 0x59dbdc; continue;
      case 0x59dbdc:
        R.ecx = (0xc350) | 0; // 59dbdc: mov ecx, 0xc350
        pc = 0x59dcf2; continue; // 59dbe1: jmp 0x59dcf2
      case 0x59dbe6:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59dbe6: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 59dbeb: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59dbed: add esp, 4
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59dbf0: movsx eax, word ptr [edi + 0x80]
        R.ecx = (R.add((R.ecx >>> 0), 0x7d0, 32)) | 0; // 59dbf7: add ecx, 0x7d0
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 59dbfd: imul ecx, eax
        pc = 0x59dcf2; continue; // 59dc00: jmp 0x59dcf2
      case 0x59dc05:
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 59dc05: mov eax, dword ptr [edi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59dc0b: test eax, eax
        if (R.zf) { pc = 0x59dc46; continue; } // 59dc0d: je 0x59dc46
        pc = 0x59dc0f; continue;
      case 0x59dc0f:
        R.edx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 59dc0f: mov edx, dword ptr [eax + 0x69]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 59dc12: test edx, edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 59dc14: mov dword ptr [esp + 0x24], edx
        if (R.zf) { pc = 0x59dc46; continue; } // 59dc18: je 0x59dc46
        pc = 0x59dc1a; continue;
      case 0x59dc1a:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 59dc1a: movsx dx, byte ptr [eax + 0x59]
        R.eax = (0x7) | 0; // 59dc1f: mov eax, 7
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59dc24: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 59dc26: mov edx, dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edx + 0x20) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 59dc2a: movsx dx, byte ptr [edx + 0x20]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 59dc2f: lea eax, [eax + eax*2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59dc32: sub eax, edx
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 59dc34: lea ecx, [ecx + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59dc37: add eax, ecx
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f4, 16); // 59dc39: cmp ax, 0x1f4
        if (!R.cL) { pc = 0x59dc48; continue; } // 59dc3d: jge 0x59dc48
        pc = 0x59dc3f; continue;
      case 0x59dc3f:
        R.eax = (0x1f4) | 0; // 59dc3f: mov eax, 0x1f4
        pc = 0x59dc48; continue; // 59dc44: jmp 0x59dc48
      case 0x59dc46:
        R.eax = ((R.ecx >>> 0)) | 0; // 59dc46: mov eax, ecx
        pc = 0x59dc48; continue;
      case 0x59dc48:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59dc48: movsx ecx, ax
        R.eax = ((R.ecx >>> 0)) | 0; // 59dc4b: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59dc4d: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59dc50: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59dc52: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59dc55: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59dc58: shl eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 59dc5b: cdq 
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 59dc5c: cmp ebx, edx
        if (R.cL) { pc = 0x59dcae; continue; } // 59dc5e: jl 0x59dcae
        pc = 0x59dc60; continue;
      case 0x59dc60:
        if (!R.cLE) { pc = 0x59dc66; continue; } // 59dc60: jg 0x59dc66
        pc = 0x59dc62; continue;
      case 0x59dc62:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.eax >>> 0), 32); // 59dc62: cmp dword ptr [esi], eax
        if (R.cBE) { pc = 0x59dcae; continue; } // 59dc64: jbe 0x59dcae
        pc = 0x59dc66; continue;
      case 0x59dc66:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0xfa0, 16); // 59dc66: cmp word ptr [edi + 0x80], 0xfa0
        R.push(0x1f5); // 59dc6f: push 0x1f5
        if (!R.cL) { pc = 0x59dc92; continue; } // 59dc74: jge 0x59dc92
        pc = 0x59dc76; continue;
      case 0x59dc76:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59dc76: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59dc7b: movsx edx, word ptr [edi + 0x80]
        R.ecx = ((R.eax >>> 0)) | 0; // 59dc82: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59dc84: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x3e8, 32)) | 0; // 59dc87: add ecx, 0x3e8
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 59dc8d: imul ecx, edx
        pc = 0x59dcf2; continue; // 59dc90: jmp 0x59dcf2
      case 0x59dc92:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59dc92: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 59dc97: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59dc99: add esp, 4
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59dc9c: movsx eax, word ptr [edi + 0x80]
        R.ecx = (R.add((R.ecx >>> 0), 0x5dc, 32)) | 0; // 59dca3: add ecx, 0x5dc
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 59dca9: imul ecx, eax
        pc = 0x59dcf2; continue; // 59dcac: jmp 0x59dcf2
      case 0x59dcae:
        R.eax = ((R.ecx >>> 0)) | 0; // 59dcae: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59dcb0: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59dcb3: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59dcb5: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59dcb8: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 59dcbb: shl eax, 3
        R.edx = R.eax < 0 ? -1 : 0; // 59dcbe: cdq 
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 59dcbf: cmp ebx, edx
        if (R.cL) { pc = 0x59dd2a; continue; } // 59dcc1: jl 0x59dd2a
        pc = 0x59dcc3; continue;
      case 0x59dcc3:
        if (!R.cLE) { pc = 0x59dcc9; continue; } // 59dcc3: jg 0x59dcc9
        pc = 0x59dcc5; continue;
      case 0x59dcc5:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.eax >>> 0), 32); // 59dcc5: cmp dword ptr [esi], eax
        if (R.cBE) { pc = 0x59dd2a; continue; } // 59dcc7: jbe 0x59dd2a
        pc = 0x59dcc9; continue;
      case 0x59dcc9:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0xfa0, 16); // 59dcc9: cmp word ptr [edi + 0x80], 0xfa0
        if (!R.cL) { pc = 0x59dce3; continue; } // 59dcd2: jge 0x59dce3
        pc = 0x59dcd4; continue;
      case 0x59dcd4:
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 59dcd4: lea eax, [ebp + ebp*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59dcd8: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 59dcdb: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 59dcde: shl ecx, 2
        pc = 0x59dcf2; continue; // 59dce1: jmp 0x59dcf2
      case 0x59dce3:
        R.eax = ((R.ebp >>> 0)) | 0; // 59dce3: mov eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59dce5: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 59dce8: sub eax, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59dcea: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 59dced: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 59dcf0: shl ecx, 1
        pc = 0x59dcf2; continue;
      case 0x59dcf2:
        R.edx = (R.m.u32(((R.esi + 0x94) | 0) >>> 0)) | 0; // 59dcf2: mov edx, dword ptr [esi + 0x94]
        R.push((R.ecx >>> 0)); // 59dcf8: push ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59dcf9: add edx, ecx
        R.push((R.edi >>> 0)); // 59dcfb: push edi
        R.m.w32(((R.esi + 0x94) | 0) >>> 0, (R.edx >>> 0)); // 59dcfc: mov dword ptr [esi + 0x94], edx
        R.eax = (R.m.u32(((R.esi + 0x134) | 0) >>> 0)) | 0; // 59dd02: mov eax, dword ptr [esi + 0x134]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59dd08: add eax, ecx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.eax >>> 0)); // 59dd0a: mov dword ptr [esi + 0x134], eax
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59dd10: mov ebp, dword ptr [esi]
        R.eax = ((R.ecx >>> 0)) | 0; // 59dd12: mov eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 59dd14: mov ecx, dword ptr [esp + 0x1c]
        R.edx = R.eax < 0 ? -1 : 0; // 59dd18: cdq 
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 59dd19: sub ebp, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebp >>> 0)); // 59dd1b: mov dword ptr [esi], ebp
        R.ebx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59dd1d: mov ebx, dword ptr [esi + 4]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59dd20: sbb ebx, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 59dd22: mov dword ptr [esi + 4], ebx
        R.call(0x59fe10, { n: 2, thisEcx: false, calleeClean: true }); // 59dd25: call 0x59fe10
        pc = 0x59dd2a; continue;
      case 0x59dd2a:
        R.edi = (R.pop()) | 0; // 59dd2a: pop edi
        R.esi = (R.pop()) | 0; // 59dd2b: pop esi
        R.ebp = (R.pop()) | 0; // 59dd2c: pop ebp
        R.ebx = (R.pop()) | 0; // 59dd2d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 59dd2e: add esp, 0x21c
        return R.ret(1); // 59dd34: ret 4
      default: throw new Error(`f_59cfa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
