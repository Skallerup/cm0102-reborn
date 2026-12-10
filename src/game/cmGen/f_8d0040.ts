// 0x8d0040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca30=1tc, 4cf5a0=1tc, 4cf6d0=1tc, 53dba0=4, 549f70=4tc, 54a110=0t, 54a130=4tc, 54cf70=0t, 6181d0=4t, 66f4e0=2, 8ce990=4tc, 8d0590=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d0040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d0040;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d0040:
        R.push(0xffffffff); // 8d0040: push -1
        R.push(0x96401b); // 8d0042: push 0x96401b
        R.eax = (0) | 0; // 8d0047: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8d004d: push eax
        /* fs */ // 8d004e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x1c4, 32)) | 0; // 8d0055: sub esp, 0x1c4
        R.push((R.ebx >>> 0)); // 8d005b: push ebx
        R.push((R.ebp >>> 0)); // 8d005c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x1e0) | 0) >>> 0)) | 0; // 8d005d: mov ebp, dword ptr [esp + 0x1e0]
        R.push((R.esi >>> 0)); // 8d0064: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8d0065: mov esi, ecx
        R.push((R.edi >>> 0)); // 8d0067: push edi
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d0068: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d006e: push ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 8d006f: mov dword ptr [esp + 0x18], esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d0073: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d0078: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d007a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d00a4; continue; } // 8d007f: je 0x8d00a4
        pc = 0x8d0081; continue;
      case 0x8d0081:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d0081: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d0084: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d0087: cmp cl, 5
        if (R.zf) { pc = 0x8d00a4; continue; } // 8d008a: je 0x8d00a4
        pc = 0x8d008c; continue;
      case 0x8d008c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d008c: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d008f: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d0095: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d0098: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d009b: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d009d: add ecx, eax
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d009f: lea edi, [ecx + edx*4]
        pc = 0x8d00a6; continue; // 8d00a2: jmp 0x8d00a6
      case 0x8d00a4:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8d00a4: xor edi, edi
        pc = 0x8d00a6; continue;
      case 0x8d00a6:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d00a6: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8d00aa: mov dword ptr [esp + 0x10], edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8d00ae: call 0x54a110
        R.ecx = (0xae2c90) | 0; // 8d00b3: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x1dc) | 0) >>> 0, 0x0); // 8d00b8: mov dword ptr [esp + 0x1dc], 0
        R.call(0x54cf70, { n: 0, thisEcx: true, calleeClean: false }); // 8d00c3: call 0x54cf70
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d00c8: test edi, edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8d00ca: mov dword ptr [esp + 0x2c], eax
        if (!R.zf) { pc = 0x8d00d7; continue; } // 8d00ce: jne 0x8d00d7
        pc = 0x8d00d0; continue;
      case 0x8d00d0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d00d0: xor eax, eax
        pc = 0x8d04f7; continue; // 8d00d2: jmp 0x8d04f7
      case 0x8d00d7:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d00d7: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d00dd: push ebp
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8d00de: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d00e3: test eax, eax
        if (R.zf) { pc = 0x8d00ee; continue; } // 8d00e5: je 0x8d00ee
        pc = 0x8d00e7; continue;
      case 0x8d00e7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d00e7: xor eax, eax
        pc = 0x8d04f7; continue; // 8d00e9: jmp 0x8d04f7
      case 0x8d00ee:
        R.sub(R.m.u8(((R.ebp + 0x3d) | 0) >>> 0), 0xb, 8); // 8d00ee: cmp byte ptr [ebp + 0x3d], 0xb
        if (R.zf) { pc = 0x8d013c; continue; } // 8d00f2: je 0x8d013c
        pc = 0x8d00f4; continue;
      case 0x8d00f4:
        R.eax = (R.m.u32(((R.esp + 0x1ec) | 0) >>> 0)) | 0; // 8d00f4: mov eax, dword ptr [esp + 0x1ec]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d00fb: test eax, eax
        if (R.zf) { pc = 0x8d035a; continue; } // 8d00fd: je 0x8d035a
        pc = 0x8d0103; continue;
      case 0x8d0103:
        R.push(0x1); // 8d0103: push 1
        R.edx = (((R.esp + 0xac) | 0)) | 0; // 8d0105: lea edx, [esp + 0xac]
        R.push(0x12c); // 8d010c: push 0x12c
        R.push((R.edx >>> 0)); // 8d0111: push edx
        R.push((R.ebp >>> 0)); // 8d0112: push ebp
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 8d0113: call 0x53dba0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8d0118: add esp, 0x10
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 8d011b: lea eax, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 8d0122: push eax
        R.push(0xa8f4dc); // 8d0123: push 0xa8f4dc
        R.push(0xde1f64); // 8d0128: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8d012d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8d0132: add esp, 0xc
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d0135: xor eax, eax
        pc = 0x8d04f7; continue; // 8d0137: jmp 0x8d04f7
      case 0x8d013c:
        R.edi = (R.m.u32(((R.esp + 0x1e4) | 0) >>> 0)) | 0; // 8d013c: mov edi, dword ptr [esp + 0x1e4]
        R.ecx = (((R.esp + 0x1a) | 0)) | 0; // 8d0143: lea ecx, [esp + 0x1a]
        R.push(0x0); // 8d0147: push 0
        R.push((R.ecx >>> 0)); // 8d0149: push ecx
        R.push((R.edi >>> 0)); // 8d014a: push edi
        R.push((R.ebp >>> 0)); // 8d014b: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8d014c: mov ecx, esi
        R.call(0x8ce990, { n: 4, thisEcx: true, calleeClean: true }); // 8d014e: call 0x8ce990
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d0153: test eax, eax
        if (!R.zf) { pc = 0x8d0361; continue; } // 8d0155: jne 0x8d0361
        pc = 0x8d015b; continue;
      case 0x8d015b:
        R.esi = (R.m.u32(((R.esp + 0x1ec) | 0) >>> 0)) | 0; // 8d015b: mov esi, dword ptr [esp + 0x1ec]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d0162: test esi, esi
        if (R.zf) { pc = 0x8d035a; continue; } // 8d0164: je 0x8d035a
        pc = 0x8d016a; continue;
      case 0x8d016a:
        R.push(0x1); // 8d016a: push 1
        R.edx = (((R.esp + 0xac) | 0)) | 0; // 8d016c: lea edx, [esp + 0xac]
        R.push(0x12c); // 8d0173: push 0x12c
        R.push((R.edx >>> 0)); // 8d0178: push edx
        R.push((R.ebp >>> 0)); // 8d0179: push ebp
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 8d017a: call 0x53dba0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d017f: mov ax, word ptr [esp + 0x2a]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8d0184: add esp, 0x10
        R.sub(((R.eax >>> 0) & 0xffff), 0x21, 16); // 8d0187: cmp ax, 0x21
        if (!R.zf) { pc = 0x8d0214; continue; } // 8d018b: jne 0x8d0214
        pc = 0x8d0191; continue;
      case 0x8d0191:
        R.esi = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8d0191: mov esi, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8d0197: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8d019a: mov ecx, dword ptr [esi + 0x86e]
        R.logic(R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0) & 0x40, 8); // 8d01a0: test byte ptr [ecx + eax*8], 0x40
        if (R.zf) { pc = 0x8d01e5; continue; } // 8d01a4: je 0x8d01e5
        pc = 0x8d01a6; continue;
      case 0x8d01a6:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d01a6: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8d01ac: push eax
        R.call(0x4cca30, { n: 1, thisEcx: true, calleeClean: true }); // 8d01ad: call 0x4cca30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d01b2: test eax, eax
        if (R.zf) { pc = 0x8d01d6; continue; } // 8d01b4: je 0x8d01d6
        pc = 0x8d01b6; continue;
      case 0x8d01b6:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8d01b6: lea edx, [esp + 0x10]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8d01ba: test edx, edx
        if (R.zf) { pc = 0x8d01e5; continue; } // 8d01bc: je 0x8d01e5
        pc = 0x8d01be; continue;
      case 0x8d01be:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d01be: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d01c1: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d01c7: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d01ca: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d01cd: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d01cf: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d01d1: lea eax, [edx + ecx*4]
        pc = 0x8d01e9; continue; // 8d01d4: jmp 0x8d01e9
      case 0x8d01d6:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8d01d6: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8d01d9: mov ecx, dword ptr [esi + 0x86e]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8d01df: lea eax, [ecx + eax*8]
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0xbf, 8)); // 8d01e2: and byte ptr [eax], 0xbf
        pc = 0x8d01e5; continue;
      case 0x8d01e5:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8d01e5: mov eax, dword ptr [esp + 0x10]
        pc = 0x8d01e9; continue;
      case 0x8d01e9:
        R.ecx = (((R.m.u8(((R.eax + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d01e9: movsx ecx, byte ptr [eax + 0x52]
        R.eax = (R.add((R.eax >>> 0), 0x38, 32)) | 0; // 8d01ed: add eax, 0x38
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 8d01f0: lea edx, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 8d01f7: push eax
        R.push((R.edx >>> 0)); // 8d01f8: push edx
        R.push((R.ecx >>> 0)); // 8d01f9: push ecx
        R.push((R.ecx >>> 0)); // 8d01fa: push ecx
        R.push(0xa8f468); // 8d01fb: push 0xa8f468
        R.push(0xde1f64); // 8d0200: push 0xde1f64
        R.call(0x66f4e0, { n: 6, thisEcx: false, calleeClean: false }); // 8d0205: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8d020a: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d020d: xor eax, eax
        pc = 0x8d04f7; continue; // 8d020f: jmp 0x8d04f7
      case 0x8d0214:
        R.sub(((R.eax >>> 0) & 0xffff), 0x27, 16); // 8d0214: cmp ax, 0x27
        if (!R.zf) { pc = 0x8d022f; continue; } // 8d0218: jne 0x8d022f
        pc = 0x8d021a; continue;
      case 0x8d021a:
        R.push(0xa8f420); // 8d021a: push 0xa8f420
        R.push((R.esi >>> 0)); // 8d021f: push esi
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8d0220: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8d0225: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d0228: xor eax, eax
        pc = 0x8d04f7; continue; // 8d022a: jmp 0x8d04f7
      case 0x8d022f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7, 16); // 8d022f: cmp ax, 7
        if (!R.zf) { pc = 0x8d0252; continue; } // 8d0233: jne 0x8d0252
        pc = 0x8d0235; continue;
      case 0x8d0235:
        R.eax = (((R.esp + 0xa8) | 0)) | 0; // 8d0235: lea eax, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 8d023c: push eax
        R.push(0xa8f3c4); // 8d023d: push 0xa8f3c4
        R.push((R.esi >>> 0)); // 8d0242: push esi
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8d0243: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8d0248: add esp, 0xc
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d024b: xor eax, eax
        pc = 0x8d04f7; continue; // 8d024d: jmp 0x8d04f7
      case 0x8d0252:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 8d0252: cmp ax, 1
        if (!R.zf) { pc = 0x8d0275; continue; } // 8d0256: jne 0x8d0275
        pc = 0x8d0258; continue;
      case 0x8d0258:
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 8d0258: lea ecx, [esp + 0xa8]
        R.push((R.ecx >>> 0)); // 8d025f: push ecx
        R.push(0xa8f378); // 8d0260: push 0xa8f378
        R.push((R.esi >>> 0)); // 8d0265: push esi
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8d0266: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8d026b: add esp, 0xc
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d026e: xor eax, eax
        pc = 0x8d04f7; continue; // 8d0270: jmp 0x8d04f7
      case 0x8d0275:
        R.sub(((R.eax >>> 0) & 0xffff), 0x12, 16); // 8d0275: cmp ax, 0x12
        if (R.zf) { pc = 0x8d0340; continue; } // 8d0279: je 0x8d0340
        pc = 0x8d027f; continue;
      case 0x8d027f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x13, 16); // 8d027f: cmp ax, 0x13
        if (R.zf) { pc = 0x8d0340; continue; } // 8d0283: je 0x8d0340
        pc = 0x8d0289; continue;
      case 0x8d0289:
        R.sub(((R.eax >>> 0) & 0xffff), 0x19, 16); // 8d0289: cmp ax, 0x19
        if (!R.zf) { pc = 0x8d02c1; continue; } // 8d028d: jne 0x8d02c1
        pc = 0x8d028f; continue;
      case 0x8d028f:
        R.eax = (R.m.u32(((0x9cf424) | 0) >>> 0)) | 0; // 8d028f: mov eax, dword ptr [0x9cf424]
        R.push(0xd); // 8d0294: push 0xd
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 8d0296: lea edx, [esp + 0x48]
        R.push(0x64); // 8d029a: push 0x64
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d029c: lea ecx, [eax + eax*8]
        R.push((R.edx >>> 0)); // 8d029f: push edx
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 8d02a0: mov edx, dword ptr [0xae23a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d02a6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d02a9: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 8d02ab: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 8d02ae: push eax
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 8d02af: call 0x6181d0
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d02b4: movsx eax, byte ptr [edi + 0x52]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8d02b8: add esp, 0x10
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8d02bb: lea ecx, [esp + 0x44]
        pc = 0x8d031c; continue; // 8d02bf: jmp 0x8d031c
      case 0x8d02c1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x28, 16); // 8d02c1: cmp ax, 0x28
        if (!R.zf) { pc = 0x8d02e6; continue; } // 8d02c5: jne 0x8d02e6
        pc = 0x8d02c7; continue;
      case 0x8d02c7:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 8d02c7: mov eax, dword ptr [edi + 0x53]
        R.push(0xd); // 8d02ca: push 0xd
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 8d02cc: lea edx, [esp + 0x48]
        R.push(0x64); // 8d02d0: push 0x64
        R.push((R.edx >>> 0)); // 8d02d2: push edx
        R.push((R.eax >>> 0)); // 8d02d3: push eax
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 8d02d4: call 0x6181d0
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d02d9: movsx eax, byte ptr [edi + 0x52]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8d02dd: add esp, 0x10
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8d02e0: lea ecx, [esp + 0x44]
        pc = 0x8d031c; continue; // 8d02e4: jmp 0x8d031c
      case 0x8d02e6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1a, 16); // 8d02e6: cmp ax, 0x1a
        if (!R.zf) { pc = 0x8d035a; continue; } // 8d02ea: jne 0x8d035a
        pc = 0x8d02ec; continue;
      case 0x8d02ec:
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 8d02ec: mov eax, dword ptr [0x9cf488]
        R.push(0xd); // 8d02f1: push 0xd
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 8d02f3: lea edx, [esp + 0x48]
        R.push(0x64); // 8d02f7: push 0x64
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d02f9: lea ecx, [eax + eax*8]
        R.push((R.edx >>> 0)); // 8d02fc: push edx
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 8d02fd: mov edx, dword ptr [0xae23a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d0303: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d0306: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 8d0308: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 8d030b: push eax
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 8d030c: call 0x6181d0
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d0311: movsx eax, byte ptr [edi + 0x52]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8d0315: add esp, 0x10
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8d0318: lea ecx, [esp + 0x44]
        pc = 0x8d031c; continue;
      case 0x8d031c:
        R.edi = (R.add((R.edi >>> 0), 0x38, 32)) | 0; // 8d031c: add edi, 0x38
        R.push((R.ecx >>> 0)); // 8d031f: push ecx
        R.push((R.edi >>> 0)); // 8d0320: push edi
        R.push(0x64); // 8d0321: push 0x64
        R.push(0x64); // 8d0323: push 0x64
        R.push((R.eax >>> 0)); // 8d0325: push eax
        R.push((R.eax >>> 0)); // 8d0326: push eax
        R.push(0xa8f30c); // 8d0327: push 0xa8f30c
        R.push(0xde1f64); // 8d032c: push 0xde1f64
        R.call(0x66f4e0, { n: 8, thisEcx: false, calleeClean: false }); // 8d0331: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 8d0336: add esp, 0x20
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d0339: xor eax, eax
        pc = 0x8d04f7; continue; // 8d033b: jmp 0x8d04f7
      case 0x8d0340:
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 8d0340: lea edx, [esp + 0xa8]
        R.push((R.edx >>> 0)); // 8d0347: push edx
        R.push(0xa8f2bc); // 8d0348: push 0xa8f2bc
        R.push(0xde1f64); // 8d034d: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8d0352: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8d0357: add esp, 0xc
        pc = 0x8d035a; continue;
      case 0x8d035a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d035a: xor eax, eax
        pc = 0x8d04f7; continue; // 8d035c: jmp 0x8d04f7
      case 0x8d0361:
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 8d0361: mov edx, dword ptr [edi + 0x53]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d0364: xor cl, cl
        R.esi = (R.add((R.esi >>> 0), 0x8ac, 32)) | 0; // 8d0366: add esi, 0x8ac
        R.eax = ((R.esi >>> 0)) | 0; // 8d036c: mov eax, esi
        pc = 0x8d036e; continue;
      case 0x8d036e:
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d036e: mov ebx, dword ptr [eax]
        R.sub(R.m.u32(((R.ebx + 0xa) | 0) >>> 0), (R.edx >>> 0), 32); // 8d0370: cmp dword ptr [ebx + 0xa], edx
        if (R.zf) { pc = 0x8d03a0; continue; } // 8d0373: je 0x8d03a0
        pc = 0x8d0375; continue;
      case 0x8d0375:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d0375: inc cl
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8d0377: add eax, 4
        R.sub(((R.ecx >>> 0) & 0xff), 0x1c, 8); // 8d037a: cmp cl, 0x1c
        if (R.cL) { pc = 0x8d036e; continue; } // 8d037d: jl 0x8d036e
        pc = 0x8d037f; continue;
      case 0x8d037f:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8d037f: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d0383: xor cl, cl
        R.eax = ((R.esi >>> 0)) | 0; // 8d0385: mov eax, esi
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 8d0387: mov edx, dword ptr [edx + 0x53]
        pc = 0x8d038a; continue;
      case 0x8d038a:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d038a: mov esi, dword ptr [eax]
        R.sub(R.m.u32(((R.esi + 0xa) | 0) >>> 0), (R.edx >>> 0), 32); // 8d038c: cmp dword ptr [esi + 0xa], edx
        if (R.zf) { pc = 0x8d03c2; continue; } // 8d038f: je 0x8d03c2
        pc = 0x8d0391; continue;
      case 0x8d0391:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d0391: inc cl
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8d0393: add eax, 4
        R.sub(((R.ecx >>> 0) & 0xff), 0x1c, 8); // 8d0396: cmp cl, 0x1c
        if (R.cL) { pc = 0x8d038a; continue; } // 8d0399: jl 0x8d038a
        pc = 0x8d039b; continue;
      case 0x8d039b:
        pc = 0x8d04f2; continue; // 8d039b: jmp 0x8d04f2
      case 0x8d03a0:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d03a0: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d03a2: test eax, eax
        if (R.zf) { pc = 0x8d037f; continue; } // 8d03a4: je 0x8d037f
        pc = 0x8d03a6; continue;
      case 0x8d03a6:
        R.ecx = (R.m.u32(((R.esp + 0x1ec) | 0) >>> 0)) | 0; // 8d03a6: mov ecx, dword ptr [esp + 0x1ec]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d03ad: mov edx, dword ptr [eax]
        R.push(0x0); // 8d03af: push 0
        R.push((R.ecx >>> 0)); // 8d03b1: push ecx
        R.push((R.ebp >>> 0)); // 8d03b2: push ebp
        R.push((R.edi >>> 0)); // 8d03b3: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 8d03b4: mov ecx, eax
        R.callInd(R.m.u32(((R.edx + 0x20) | 0) >>> 0)); // 8d03b6: call dword ptr [edx + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d03b9: test eax, eax
        if (!R.zf) { pc = 0x8d037f; continue; } // 8d03bb: jne 0x8d037f
        pc = 0x8d03bd; continue;
      case 0x8d03bd:
        pc = 0x8d04f7; continue; // 8d03bd: jmp 0x8d04f7
      case 0x8d03c2:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d03c2: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d03c4: test esi, esi
        if (R.zf) { pc = 0x8d04f2; continue; } // 8d03c6: je 0x8d04f2
        pc = 0x8d03cc; continue;
      case 0x8d03cc:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d03cc: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d03d2: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d03d3: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d03d8: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d03da: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d03f9; continue; } // 8d03df: je 0x8d03f9
        pc = 0x8d03e1; continue;
      case 0x8d03e1:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d03e1: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d03e4: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d03ea: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d03ed: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d03f0: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d03f2: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d03f4: lea eax, [edx + ecx*4]
        pc = 0x8d03fb; continue; // 8d03f7: jmp 0x8d03fb
      case 0x8d03f9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d03f9: xor eax, eax
        pc = 0x8d03fb; continue;
      case 0x8d03fb:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d03fb: lea ecx, [esp + 0x24]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 8d03ff: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 8d0403: push ecx
        R.push((R.edx >>> 0)); // 8d0404: push edx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 8d0405: lea ecx, [esp + 0x40]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 8d0409: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 8d040d: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d040e: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 8d0412: push edx
        R.push((R.ebp >>> 0)); // 8d0413: push ebp
        R.push((R.eax >>> 0)); // 8d0414: push eax
        R.push((R.edi >>> 0)); // 8d0415: push edi
        R.call(0x8d0590, { n: 7, thisEcx: true, calleeClean: true }); // 8d0416: call 0x8d0590
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8d041b: mov eax, dword ptr [esp + 0x34]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d041f: mov cl, byte ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 8d0423: cmp al, cl
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8d0425: mov ecx, dword ptr [esp + 0x38]
        if (!R.zf) { pc = 0x8d0436; continue; } // 8d0429: jne 0x8d0436
        pc = 0x8d042b; continue;
      case 0x8d042b:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x24) | 0) >>> 0), 16); // 8d042b: cmp cx, word ptr [esp + 0x24]
        if (R.zf) { pc = 0x8d04f2; continue; } // 8d0430: je 0x8d04f2
        pc = 0x8d0436; continue;
      case 0x8d0436:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8d0436: mov ebx, dword ptr [esp + 0x2c]
        R.push(0xffffffff); // 8d043a: push -1
        R.push((R.ecx >>> 0)); // 8d043c: push ecx
        R.edi = ((R.ecx >>> 0)) | 0; // 8d043d: mov edi, ecx
        R.push((R.eax >>> 0)); // 8d043f: push eax
        R.push((R.ebx >>> 0)); // 8d0440: push ebx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d0441: lea ecx, [esp + 0x2c]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d0445: mov byte ptr [esp + 0x24], al
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 8d0449: call 0x54a130
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8d044e: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d0452: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d0454: lea ecx, [esp + 0x1c]
        R.push(0x1); // 8d0458: push 1
        R.push((R.ecx >>> 0)); // 8d045a: push ecx
        R.push(0x0); // 8d045b: push 0
        R.push((R.ebp >>> 0)); // 8d045d: push ebp
        R.push((R.edx >>> 0)); // 8d045e: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8d045f: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x24) | 0) >>> 0)); // 8d0461: call dword ptr [eax + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d0464: test eax, eax
        if (!R.zf) { pc = 0x8d04f2; continue; } // 8d0466: jne 0x8d04f2
        pc = 0x8d046c; continue;
      case 0x8d046c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d046c: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d0470: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8d0472: cmp al, 0xb
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d0474: mov byte ptr [esp + 0x14], al
        if (R.cLE) { pc = 0x8d0480; continue; } // 8d0478: jle 0x8d0480
        pc = 0x8d047a; continue;
      case 0x8d047a:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8d047a: mov byte ptr [esp + 0x14], 0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8d047f: inc edi
        pc = 0x8d0480; continue;
      case 0x8d0480:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8d0480: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8d0484: mov ecx, dword ptr [esp + 0x28]
        R.push(0xffffffff); // 8d0488: push -1
        R.push((R.eax >>> 0)); // 8d048a: push eax
        R.push((R.ecx >>> 0)); // 8d048b: push ecx
        R.push((R.ebx >>> 0)); // 8d048c: push ebx
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 8d048d: lea ecx, [esp + 0x4c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 8d0491: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d0496: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d0498: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 8d049b: mov dword ptr [esp + 0x2c], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d049f: mov ax, word ptr [esp + 0x2e]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 8d04a4: mov dword ptr [esp + 0x30], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d04a8: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8d04ad: cmp ax, dx
        if (!R.cBE) { pc = 0x8d04c2; continue; } // 8d04b0: ja 0x8d04c2
        pc = 0x8d04b2; continue;
      case 0x8d04b2:
        if (R.cf) { pc = 0x8d0512; continue; } // 8d04b2: jb 0x8d0512
        pc = 0x8d04b4; continue;
      case 0x8d04b4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d04b4: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 8d04b6: cmp cx, word ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8d04bb: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d04be: test eax, eax
        if (R.zf) { pc = 0x8d0512; continue; } // 8d04c0: je 0x8d0512
        pc = 0x8d04c2; continue;
      case 0x8d04c2:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8d04c2: mov eax, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 8d04c6: push -1
        R.push((R.edi >>> 0)); // 8d04c8: push edi
        R.push((R.eax >>> 0)); // 8d04c9: push eax
        R.push((R.ebx >>> 0)); // 8d04ca: push ebx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d04cb: lea ecx, [esp + 0x2c]
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 8d04cf: call 0x54a130
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8d04d4: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d04d8: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8d04da: lea eax, [esp + 0x1c]
        R.push(0x1); // 8d04de: push 1
        R.push((R.eax >>> 0)); // 8d04e0: push eax
        R.push(0x0); // 8d04e1: push 0
        R.push((R.ebp >>> 0)); // 8d04e3: push ebp
        R.push((R.ecx >>> 0)); // 8d04e4: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8d04e5: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x24) | 0) >>> 0)); // 8d04e7: call dword ptr [edx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d04ea: test eax, eax
        if (R.zf) { pc = 0x8d046c; continue; } // 8d04ec: je 0x8d046c
        pc = 0x8d04f2; continue;
      case 0x8d04f2:
        R.eax = (0x1) | 0; // 8d04f2: mov eax, 1
        pc = 0x8d04f7; continue;
      case 0x8d04f7:
        R.ecx = (R.m.u32(((R.esp + 0x1d4) | 0) >>> 0)) | 0; // 8d04f7: mov ecx, dword ptr [esp + 0x1d4]
        R.edi = (R.pop()) | 0; // 8d04fe: pop edi
        R.esi = (R.pop()) | 0; // 8d04ff: pop esi
        R.ebp = (R.pop()) | 0; // 8d0500: pop ebp
        R.ebx = (R.pop()) | 0; // 8d0501: pop ebx
        /* fs */ // 8d0502: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1d0, 32)) | 0; // 8d0509: add esp, 0x1d0
        return R.ret(3); // 8d050f: ret 0xc
      case 0x8d0512:
        R.eax = (R.m.u32(((R.esp + 0x1ec) | 0) >>> 0)) | 0; // 8d0512: mov eax, dword ptr [esp + 0x1ec]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d0519: test eax, eax
        if (R.zf) { pc = 0x8d052b; continue; } // 8d051b: je 0x8d052b
        pc = 0x8d051d; continue;
      case 0x8d051d:
        R.push(0xa8f288); // 8d051d: push 0xa8f288
        R.push((R.eax >>> 0)); // 8d0522: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8d0523: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8d0528: add esp, 8
        pc = 0x8d052b; continue;
      case 0x8d052b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d052b: xor eax, eax
        pc = 0x8d04f7; continue; // 8d052d: jmp 0x8d04f7
      default: throw new Error(`f_8d0040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
