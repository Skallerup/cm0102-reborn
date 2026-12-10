// 0x8d1130 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 53b620=1, 5407e0=3, 540a50=3, 54a110=0t, 5e8290=9, 68d020=0t, 68d040=0t, 68d1b0=0t, 7875e0=1c, 7c1e30=4tcf, 842180=5tc, 849ce0=4tc, 8e7b50=5tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d1130(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d1130;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d1130:
        R.push(0xffffffff); // 8d1130: push -1
        R.push(0x9640e2); // 8d1132: push 0x9640e2
        R.eax = (0) | 0; // 8d1137: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8d113d: push eax
        /* fs */ // 8d113e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2c4, 32)) | 0; // 8d1145: sub esp, 0x2c4
        R.push((R.ebx >>> 0)); // 8d114b: push ebx
        R.push((R.ebp >>> 0)); // 8d114c: push ebp
        R.push((R.esi >>> 0)); // 8d114d: push esi
        R.push((R.edi >>> 0)); // 8d114e: push edi
        R.edi = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 8d114f: mov edi, dword ptr [esp + 0x2e4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8d1156: mov dword ptr [esp + 0x20], ecx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d115a: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d115d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d1160: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d1163: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d1169: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d116c: mov eax, dword ptr [0xae23bc]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 8d1171: lea ebp, [eax + edx*2]
        R.push((R.ebp >>> 0)); // 8d1174: push ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 8d1175: mov dword ptr [esp + 0x28], ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d1179: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d117e: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d1184: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1189: test eax, eax
        if (R.zf) { pc = 0x8d11aa; continue; } // 8d118b: je 0x8d11aa
        pc = 0x8d118d; continue;
      case 0x8d118d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d118d: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d1190: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8d1193: cmp dl, 5
        if (R.zf) { pc = 0x8d11aa; continue; } // 8d1196: je 0x8d11aa
        pc = 0x8d1198; continue;
      case 0x8d1198:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d1198: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d119b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d119e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d11a1: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8d11a3: add eax, ecx
        R.esi = (((R.eax + R.edx * 4) | 0)) | 0; // 8d11a5: lea esi, [eax + edx*4]
        pc = 0x8d11ac; continue; // 8d11a8: jmp 0x8d11ac
      case 0x8d11aa:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8d11aa: xor esi, esi
        pc = 0x8d11ac; continue;
      case 0x8d11ac:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8d11ac: mov eax, dword ptr [edi + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d11af: xor bl, bl
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d11b1: add ecx, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 8d11b3: mov dword ptr [esp + 0x2c], esi
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d11b7: lea edx, [eax + eax*8]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d11ba: mov byte ptr [esp + 0x11], bl
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d11be: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d11c1: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d11c3: lea eax, [ecx + edx*4]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 8d11c6: lea ecx, [esp + 0x4c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8d11ca: mov dword ptr [esp + 0x1c], eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8d11ce: call 0x68d020
        R.eax = (R.m.u32(((R.esp + 0x2e8) | 0) >>> 0)) | 0; // 8d11d3: mov eax, dword ptr [esp + 0x2e8]
        R.m.w32(((R.esp + 0x2dc) | 0) >>> 0, 0x0); // 8d11da: mov dword ptr [esp + 0x2dc], 0
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 8d11e5: and eax, 2
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 8d11e8: mov dword ptr [esp + 0x5c], eax
        if (R.zf) { pc = 0x8d1214; continue; } // 8d11ec: je 0x8d1214
        pc = 0x8d11ee; continue;
      case 0x8d11ee:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d11ee: test esi, esi
        if (R.zf) { pc = 0x8d1214; continue; } // 8d11f0: je 0x8d1214
        pc = 0x8d11f2; continue;
      case 0x8d11f2:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d11f2: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 8d11f8: push esi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8d11f9: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d11fe: test eax, eax
        if (R.zf) { pc = 0x8d1214; continue; } // 8d1200: je 0x8d1214
        pc = 0x8d1202; continue;
      case 0x8d1202:
        R.ecx = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d1202: mov ecx, dword ptr [esp + 0x2ec]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 8d1209: mov byte ptr [esp + 0x11], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d120e: mov bl, byte ptr [esp + 0x11]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 8d1212: mov dword ptr [ecx], esi
        pc = 0x8d1214; continue;
      case 0x8d1214:
        R.eax = (R.m.u32(((R.esp + 0x2e8) | 0) >>> 0)) | 0; // 8d1214: mov eax, dword ptr [esp + 0x2e8]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d121b: mov esi, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) & 0x1, 32)) | 0; // 8d121f: and eax, 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 8d1222: mov dword ptr [esp + 0x48], eax
        if (R.zf) { pc = 0x8d124b; continue; } // 8d1226: je 0x8d124b
        pc = 0x8d1228; continue;
      case 0x8d1228:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d1228: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 8d122e: push esi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8d122f: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1234: test eax, eax
        if (R.zf) { pc = 0x8d124b; continue; } // 8d1236: je 0x8d124b
        pc = 0x8d1238; continue;
      case 0x8d1238:
        R.eax = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d1238: mov eax, dword ptr [esp + 0x2ec]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d123f: movsx edx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d1242: inc bl
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.esi >>> 0)); // 8d1244: mov dword ptr [eax + edx*4], esi
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d1247: mov byte ptr [esp + 0x11], bl
        pc = 0x8d124b; continue;
      case 0x8d124b:
        R.logic(R.m.u8(((R.esp + 0x2e8) | 0) >>> 0) & 0x4, 8); // 8d124b: test byte ptr [esp + 0x2e8], 4
        if (R.zf) { pc = 0x8d140f; continue; } // 8d1253: je 0x8d140f
        pc = 0x8d1259; continue;
      case 0x8d1259:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d1259: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d125f: push ebp
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8d1260: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1265: test eax, eax
        if (R.zf) { pc = 0x8d12c6; continue; } // 8d1267: je 0x8d12c6
        pc = 0x8d1269; continue;
      case 0x8d1269:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1269: test esi, esi
        if (R.zf) { pc = 0x8d1282; continue; } // 8d126b: je 0x8d1282
        pc = 0x8d126d; continue;
      case 0x8d126d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d126d: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d1273: push ebp
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8d1274: call 0x4cf6d0
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d1279: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d127c: mov eax, dword ptr [esi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8d127e: cmp ecx, eax
        if (R.zf) { pc = 0x8d12c6; continue; } // 8d1280: je 0x8d12c6
        pc = 0x8d1282; continue;
      case 0x8d1282:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 8d1282: mov eax, dword ptr [ebp + 0x39]
        R.edx = (((R.esp + 0x60) | 0)) | 0; // 8d1285: lea edx, [esp + 0x60]
        R.push(0x1); // 8d1289: push 1
        R.push((R.edx >>> 0)); // 8d128b: push edx
        R.push((R.eax >>> 0)); // 8d128c: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 8d128d: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8d1292: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1295: test eax, eax
        if (R.zf) { pc = 0x8d12b0; continue; } // 8d1297: je 0x8d12b0
        pc = 0x8d1299; continue;
      case 0x8d1299:
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 8d1299: mov ecx, dword ptr [esp + 0x60]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d129d: test ecx, ecx
        if (!R.zf) { pc = 0x8d12b0; continue; } // 8d129f: jne 0x8d12b0
        pc = 0x8d12a1; continue;
      case 0x8d12a1:
        R.edx = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d12a1: mov edx, dword ptr [esp + 0x2ec]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d12a8: movsx ecx, bl
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d12ab: mov dword ptr [edx + ecx*4], eax
        pc = 0x8d12c0; continue; // 8d12ae: jmp 0x8d12c0
      case 0x8d12b0:
        R.edx = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d12b0: mov edx, dword ptr [esp + 0x2ec]
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 8d12b7: mov ecx, dword ptr [ebp + 0x39]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d12ba: movsx eax, bl
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 8d12bd: mov dword ptr [edx + eax*4], ecx
        pc = 0x8d12c0; continue;
      case 0x8d12c0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d12c0: inc bl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d12c2: mov byte ptr [esp + 0x11], bl
        pc = 0x8d12c6; continue;
      case 0x8d12c6:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d12c6: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d12c8: test eax, eax
        if (R.zf) { pc = 0x8d140f; continue; } // 8d12ca: je 0x8d140f
        pc = 0x8d12d0; continue;
      case 0x8d12d0:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8d12d0: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8d12d3: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d12d6: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d12d8: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8d12dd: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d12df: test esi, esi
        if (R.zf) { pc = 0x8d140b; continue; } // 8d12e1: je 0x8d140b
        pc = 0x8d12e7; continue;
      case 0x8d12e7:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d12e7: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d12eb: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d12ed: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 8d12ef: mov ecx, dword ptr [ecx + edx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d12f2: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8d12f5: cmp al, 2
        if (R.zf) { pc = 0x8d130d; continue; } // 8d12f7: je 0x8d130d
        pc = 0x8d12f9; continue;
      case 0x8d12f9:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8d12f9: cmp al, 3
        if (R.zf) { pc = 0x8d130d; continue; } // 8d12fb: je 0x8d130d
        pc = 0x8d12fd; continue;
      case 0x8d12fd:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8d12fd: cmp al, 0x14
        if (R.zf) { pc = 0x8d130d; continue; } // 8d12ff: je 0x8d130d
        pc = 0x8d1301; continue;
      case 0x8d1301:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8d1301: cmp al, 0xf
        if (R.zf) { pc = 0x8d1315; continue; } // 8d1303: je 0x8d1315
        pc = 0x8d1305; continue;
      case 0x8d1305:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8d1305: cmp al, 0x10
        if (R.zf) { pc = 0x8d130d; continue; } // 8d1307: je 0x8d130d
        pc = 0x8d1309; continue;
      case 0x8d1309:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8d1309: cmp al, 4
        if (!R.zf) { pc = 0x8d131f; continue; } // 8d130b: jne 0x8d131f
        pc = 0x8d130d; continue;
      case 0x8d130d:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8d130d: cmp al, 0xf
        if (!R.zf) { pc = 0x8d13f6; continue; } // 8d130f: jne 0x8d13f6
        pc = 0x8d1315; continue;
      case 0x8d1315:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), 0x3, 8); // 8d1315: cmp byte ptr [ecx + 0x2e], 3
        if (!R.cf) { pc = 0x8d13f6; continue; } // 8d1319: jae 0x8d13f6
        pc = 0x8d131f; continue;
      case 0x8d131f:
        R.sub((R.edx >>> 0), R.m.u32(((R.edi + 0x20) | 0) >>> 0), 32); // 8d131f: cmp edx, dword ptr [edi + 0x20]
        if (R.zf) { pc = 0x8d13f6; continue; } // 8d1322: je 0x8d13f6
        pc = 0x8d1328; continue;
      case 0x8d1328:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8d1328: mov eax, dword ptr [ecx + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d132b: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1331: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d1333: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d1336: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1339: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d133b: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d133e: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8d1344: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8d1345: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d134a: test eax, eax
        if (R.zf) { pc = 0x8d13f6; continue; } // 8d134c: je 0x8d13f6
        pc = 0x8d1352; continue;
      case 0x8d1352:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x2f0) | 0) >>> 0), 8); // 8d1352: cmp bl, byte ptr [esp + 0x2f0]
        if (!R.cL) { pc = 0x8d138d; continue; } // 8d1359: jge 0x8d138d
        pc = 0x8d135b; continue;
      case 0x8d135b:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d135b: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d135f: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8d1361: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 8d1363: mov eax, dword ptr [edx + eax*4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d1366: mov edx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 8d136c: mov eax, dword ptr [eax + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d136f: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d1371: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d1374: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1377: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d1379: lea eax, [edx + ecx*4]
        R.edx = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d137c: mov edx, dword ptr [esp + 0x2ec]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1383: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d1386: inc bl
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d1388: mov dword ptr [edx + ecx*4], eax
        pc = 0x8d13f6; continue; // 8d138b: jmp 0x8d13f6
      case 0x8d138d:
        R.eax = (((R.esp + 0xd4) | 0)) | 0; // 8d138d: lea eax, [esp + 0xd4]
        R.ecx = (((R.esp + 0x1d4) | 0)) | 0; // 8d1394: lea ecx, [esp + 0x1d4]
        R.push((R.eax >>> 0)); // 8d139b: push eax
        R.push((R.ecx >>> 0)); // 8d139c: push ecx
        R.push(0x0); // 8d139d: push 0
        R.push(0x0); // 8d139f: push 0
        R.push(0xa8d514); // 8d13a1: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8d13a6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8d13ab: add esp, 0x14
        R.edx = (((R.esp + 0xd4) | 0)) | 0; // 8d13ae: lea edx, [esp + 0xd4]
        R.eax = (((R.esp + 0x1d4) | 0)) | 0; // 8d13b5: lea eax, [esp + 0x1d4]
        R.push(0x3936); // 8d13bc: push 0x3936
        R.push((R.edx >>> 0)); // 8d13c1: push edx
        R.push((R.eax >>> 0)); // 8d13c2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8d13c3: call 0x90d130
        R.push((R.eax >>> 0)); // 8d13c8: push eax
        R.push(0x9870e8); // 8d13c9: push 0x9870e8
        R.push(0xae24d0); // 8d13ce: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8d13d3: call 0x944c9f
        R.push(0x0); // 8d13d8: push 0
        R.push(0xae24d0); // 8d13da: push 0xae24d0
        R.push(0x9870e0); // 8d13df: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8d13e4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8d13e9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8d13ec: mov dword ptr [0xb67a34], 0
        pc = 0x8d13f6; continue;
      case 0x8d13f6:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d13f6: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d13f8: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8d13fd: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d13ff: test esi, esi
        if (!R.zf) { pc = 0x8d12e7; continue; } // 8d1401: jne 0x8d12e7
        pc = 0x8d1407; continue;
      case 0x8d1407:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d1407: mov byte ptr [esp + 0x11], bl
        pc = 0x8d140b; continue;
      case 0x8d140b:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d140b: mov esi, dword ptr [esp + 0x1c]
        pc = 0x8d140f; continue;
      case 0x8d140f:
        R.logic(R.m.u8(((R.esp + 0x2e8) | 0) >>> 0) & 0x8, 8); // 8d140f: test byte ptr [esp + 0x2e8], 8
        if (R.zf) { pc = 0x8d15a2; continue; } // 8d1417: je 0x8d15a2
        pc = 0x8d141d; continue;
      case 0x8d141d:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 8d141d: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1420: test eax, eax
        if (R.zf) { pc = 0x8d1463; continue; } // 8d1422: je 0x8d1463
        pc = 0x8d1424; continue;
      case 0x8d1424:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d1424: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d142a: push ebp
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8d142b: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1430: test eax, eax
        if (R.zf) { pc = 0x8d1463; continue; } // 8d1432: je 0x8d1463
        pc = 0x8d1434; continue;
      case 0x8d1434:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1434: test esi, esi
        if (R.zf) { pc = 0x8d144d; continue; } // 8d1436: je 0x8d144d
        pc = 0x8d1438; continue;
      case 0x8d1438:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d1438: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8d143e: push ebp
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8d143f: call 0x4cf6d0
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d1444: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d1447: mov eax, dword ptr [esi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8d1449: cmp ecx, eax
        if (R.zf) { pc = 0x8d1463; continue; } // 8d144b: je 0x8d1463
        pc = 0x8d144d; continue;
      case 0x8d144d:
        R.ecx = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d144d: mov ecx, dword ptr [esp + 0x2ec]
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 8d1454: mov eax, dword ptr [ebp + 0x39]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1457: movsx edx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d145a: inc bl
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d145c: mov dword ptr [ecx + edx*4], eax
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d145f: mov byte ptr [esp + 0x11], bl
        pc = 0x8d1463; continue;
      case 0x8d1463:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d1463: mov eax, dword ptr [esp + 0x20]
        R.push(0x1); // 8d1467: push 1
        R.push(0x1); // 8d1469: push 1
        R.edx = (((R.esp + 0x54) | 0)) | 0; // 8d146b: lea edx, [esp + 0x54]
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 8d146f: mov ecx, dword ptr [eax + 0x856]
        R.push(0x1); // 8d1475: push 1
        R.push((R.edx >>> 0)); // 8d1477: push edx
        R.push((R.ebp >>> 0)); // 8d1478: push ebp
        R.call(0x842180, { n: 5, thisEcx: true, calleeClean: true }); // 8d1479: call 0x842180
        R.ecx = (R.m.u32(((R.esp + 0x4e) | 0) >>> 0)) | 0; // 8d147e: mov ecx, dword ptr [esp + 0x4e]
        R.m.w32(((R.esp + 0x56) | 0) >>> 0, (R.ecx >>> 0)); // 8d1482: mov dword ptr [esp + 0x56], ecx
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 8d1486: lea ecx, [esp + 0x4c]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d148a: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8d148f: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1491: test esi, esi
        if (R.zf) { pc = 0x8d15a2; continue; } // 8d1493: je 0x8d15a2
        pc = 0x8d1499; continue;
      case 0x8d1499:
        R.ebp = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d1499: mov ebp, dword ptr [esp + 0x2ec]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d14a0: mov edi, dword ptr [esp + 0x1c]
        pc = 0x8d14a4; continue;
      case 0x8d14a4:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 8d14a4: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d14a8: mov ecx, dword ptr [0xae23b4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d14ae: test eax, eax
        if (!R.zf) { pc = 0x8d14ca; continue; } // 8d14b0: jne 0x8d14ca
        pc = 0x8d14b2; continue;
      case 0x8d14b2:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d14b2: mov eax, dword ptr [esi + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d14b5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d14b8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d14bb: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8d14bd: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 8d14bf: lea edx, [eax + edx*4]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 8d14c2: cmp edx, edi
        if (R.zf) { pc = 0x8d158b; continue; } // 8d14c4: je 0x8d158b
        pc = 0x8d14ca; continue;
      case 0x8d14ca:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d14ca: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d14cd: mov edx, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8d14cf: cmp eax, edx
        if (R.zf) { pc = 0x8d158b; continue; } // 8d14d1: je 0x8d158b
        pc = 0x8d14d7; continue;
      case 0x8d14d7:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d14d7: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d14da: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d14dc: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d14df: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d14e1: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d14e4: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8d14ea: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8d14eb: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d14f0: test eax, eax
        if (R.zf) { pc = 0x8d158b; continue; } // 8d14f2: je 0x8d158b
        pc = 0x8d14f8; continue;
      case 0x8d14f8:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x2f0) | 0) >>> 0), 8); // 8d14f8: cmp bl, byte ptr [esp + 0x2f0]
        if (!R.cL) { pc = 0x8d1522; continue; } // 8d14ff: jge 0x8d1522
        pc = 0x8d1501; continue;
      case 0x8d1501:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d1501: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d1504: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d150a: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d150c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d150f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d1512: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d1514: lea eax, [edx + ecx*4]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1517: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d151a: inc bl
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d151c: mov dword ptr [ebp + ecx*4], eax
        pc = 0x8d158b; continue; // 8d1520: jmp 0x8d158b
      case 0x8d1522:
        R.edx = (((R.esp + 0x1d4) | 0)) | 0; // 8d1522: lea edx, [esp + 0x1d4]
        R.eax = (((R.esp + 0xd4) | 0)) | 0; // 8d1529: lea eax, [esp + 0xd4]
        R.push((R.edx >>> 0)); // 8d1530: push edx
        R.push((R.eax >>> 0)); // 8d1531: push eax
        R.push(0x0); // 8d1532: push 0
        R.push(0x0); // 8d1534: push 0
        R.push(0xa8d514); // 8d1536: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8d153b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8d1540: add esp, 0x14
        R.ecx = (((R.esp + 0x1d4) | 0)) | 0; // 8d1543: lea ecx, [esp + 0x1d4]
        R.edx = (((R.esp + 0xd4) | 0)) | 0; // 8d154a: lea edx, [esp + 0xd4]
        R.push(0x3959); // 8d1551: push 0x3959
        R.push((R.ecx >>> 0)); // 8d1556: push ecx
        R.push((R.edx >>> 0)); // 8d1557: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8d1558: call 0x90d130
        R.push((R.eax >>> 0)); // 8d155d: push eax
        R.push(0x9870e8); // 8d155e: push 0x9870e8
        R.push(0xae24d0); // 8d1563: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8d1568: call 0x944c9f
        R.push(0x0); // 8d156d: push 0
        R.push(0xae24d0); // 8d156f: push 0xae24d0
        R.push(0x9870e0); // 8d1574: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8d1579: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8d157e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8d1581: mov dword ptr [0xb67a34], 0
        pc = 0x8d158b; continue;
      case 0x8d158b:
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 8d158b: lea ecx, [esp + 0x4c]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d158f: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8d1594: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1596: test esi, esi
        if (!R.zf) { pc = 0x8d14a4; continue; } // 8d1598: jne 0x8d14a4
        pc = 0x8d159e; continue;
      case 0x8d159e:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d159e: mov byte ptr [esp + 0x11], bl
        pc = 0x8d15a2; continue;
      case 0x8d15a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2e8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d15a2: mov al, byte ptr [esp + 0x2e8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 8d15a9: test al, 0x10
        if (R.zf) { pc = 0x8d1cea; continue; } // 8d15ab: je 0x8d1cea
        pc = 0x8d15b1; continue;
      case 0x8d15b1:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 8d15b1: test al, 0x20
        if (R.zf) { pc = 0x8d15c7; continue; } // 8d15b3: je 0x8d15c7
        pc = 0x8d15b5; continue;
      case 0x8d15b5:
        R.eax = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 8d15b5: mov eax, dword ptr [esp + 0x2e4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d15bc: mov cl, byte ptr [eax + 0x2d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8d15bf: test cl, cl
        if (R.zf) { pc = 0x8d1cea; continue; } // 8d15c1: je 0x8d1cea
        pc = 0x8d15c7; continue;
      case 0x8d15c7:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8d15c7: mov ebp, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d15cb: mov ecx, dword ptr [esp + 0x20]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d15cf: mov ebx, dword ptr [esp + 0x1c]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8d15d3: xor edi, edi
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 8d15d5: mov ecx, dword ptr [ecx + 0x856]
        R.push((R.edi >>> 0)); // 8d15db: push edi
        R.push((R.edi >>> 0)); // 8d15dc: push edi
        R.push((R.ebp >>> 0)); // 8d15dd: push ebp
        R.push((R.ebx >>> 0)); // 8d15de: push ebx
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x0); // 8d15df: mov byte ptr [esp + 0x27], 0
        R.m.w8(((R.esp + 0x26) | 0) >>> 0, 0x0); // 8d15e4: mov byte ptr [esp + 0x26], 0
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, 0x0); // 8d15e9: mov byte ptr [esp + 0x22], 0
        R.m.w8(((R.esp + 0x25) | 0) >>> 0, 0x0); // 8d15ee: mov byte ptr [esp + 0x25], 0
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edi >>> 0)); // 8d15f3: mov dword ptr [esp + 0x50], edi
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edi >>> 0)); // 8d15f7: mov dword ptr [esp + 0x54], edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 8d15fb: mov dword ptr [esp + 0x48], edi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 8d15ff: mov dword ptr [esp + 0x40], edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 8d1603: mov dword ptr [esp + 0x38], edi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edi >>> 0)); // 8d1607: mov dword ptr [esp + 0x44], edi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 8d160b: mov dword ptr [esp + 0x4c], edi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 8d160f: call 0x849ce0
        R.edx = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 8d1614: mov edx, dword ptr [esp + 0x2e4]
        R.esi = ((R.eax >>> 0)) | 0; // 8d161b: mov esi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d161d: mov al, byte ptr [edx + 0x11]
        R.push((R.eax >>> 0)); // 8d1620: push eax
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8d1621: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d1626: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1629: test eax, eax
        if (R.zf) { pc = 0x8d1651; continue; } // 8d162b: je 0x8d1651
        pc = 0x8d162d; continue;
      case 0x8d162d:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 8d162d: cmp esi, edi
        if (R.zf) { pc = 0x8d1651; continue; } // 8d162f: je 0x8d1651
        pc = 0x8d1631; continue;
      case 0x8d1631:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1631: mov cl, byte ptr [esi + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x1e, 8)) & 0xff) << 0)) | 0; // 8d1634: and cl, 0x1e
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 8d1637: cmp cl, 6
        if (!R.cf) { pc = 0x8d1651; continue; } // 8d163a: jae 0x8d1651
        pc = 0x8d163c; continue;
      case 0x8d163c:
        R.edx = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 8d163c: mov edx, dword ptr [esp + 0x2e4]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 8d1643: mov byte ptr [esp + 0x13], 1
        R.sub(R.m.u32(((R.edx + 0x1b) | 0) >>> 0), 0xf4240, 32); // 8d1648: cmp dword ptr [edx + 0x1b], 0xf4240
        if (!R.cL) { pc = 0x8d1656; continue; } // 8d164f: jge 0x8d1656
        pc = 0x8d1651; continue;
      case 0x8d1651:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 8d1651: mov byte ptr [esp + 0x13], 0
        pc = 0x8d1656; continue;
      case 0x8d1656:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 8d1656: mov eax, dword ptr [ebp + 0x39]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8d1659: cmp eax, edi
        if (R.zf) { pc = 0x8d1664; continue; } // 8d165b: je 0x8d1664
        pc = 0x8d165d; continue;
      case 0x8d165d:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 8d165d: mov eax, dword ptr [eax + 0x57]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 8d1660: mov dword ptr [esp + 0x3c], eax
        pc = 0x8d1664; continue;
      case 0x8d1664:
        R.ecx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 8d1664: mov ecx, dword ptr [ebx + 0x57]
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 8d1667: mov eax, dword ptr [ebp + 0x61]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8d166a: xor ebx, ebx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8d166c: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d166e: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8d1670: mov dword ptr [esp + 0x20], ecx
        if (R.zf) { pc = 0x8d1684; continue; } // 8d1674: je 0x8d1684
        pc = 0x8d1676; continue;
      case 0x8d1676:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d1676: mov bx, word ptr [eax + 0xb]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d167a: mov di, word ptr [eax + 9]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d167e: mov si, word ptr [eax + 0xd]
        pc = 0x8d16f5; continue; // 8d1682: jmp 0x8d16f5
      case 0x8d1684:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 8d1684: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1687: test eax, eax
        if (R.zf) { pc = 0x8d16f5; continue; } // 8d1689: je 0x8d16f5
        pc = 0x8d168b; continue;
      case 0x8d168b:
        R.edx = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 8d168b: mov edx, dword ptr [esp + 0x2e4]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d1692: mov bx, word ptr [eax + 0xa]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d1696: mov di, word ptr [eax + 8]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d169a: mov si, word ptr [eax + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d169e: mov al, byte ptr [edx + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 8d16a1: cmp al, 9
        if (R.zf) { pc = 0x8d16ad; continue; } // 8d16a3: je 0x8d16ad
        pc = 0x8d16a5; continue;
      case 0x8d16a5:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 8d16a5: cmp al, 8
        if (R.zf) { pc = 0x8d16ad; continue; } // 8d16a7: je 0x8d16ad
        pc = 0x8d16a9; continue;
      case 0x8d16a9:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 8d16a9: cmp al, 0xa
        if (!R.zf) { pc = 0x8d16f5; continue; } // 8d16ab: jne 0x8d16f5
        pc = 0x8d16ad; continue;
      case 0x8d16ad:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d16ad: movsx eax, bx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8d16b0: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d16b4: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.25; // 8d16b8: fmul qword ptr [0x9689e0]
        R.ftol(); // 8d16be: call 0x945640
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d16c3: movsx ecx, di
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8d16c6: mov dword ptr [esp + 0x18], ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 8d16ca: mov ebx, eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d16cc: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.25; // 8d16d0: fmul qword ptr [0x9689e0]
        R.ftol(); // 8d16d6: call 0x945640
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d16db: movsx edx, si
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8d16de: mov dword ptr [esp + 0x18], edx
        R.edi = ((R.eax >>> 0)) | 0; // 8d16e2: mov edi, eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d16e4: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.25; // 8d16e8: fmul qword ptr [0x9689e0]
        R.ftol(); // 8d16ee: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 8d16f3: mov esi, eax
        pc = 0x8d16f5; continue;
      case 0x8d16f5:
        R.ecx = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 8d16f5: mov ecx, dword ptr [esp + 0x2e4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d16fc: mov al, byte ptr [ecx + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d16ff: test al, al
        if (!R.zf) { pc = 0x8d172d; continue; } // 8d1701: jne 0x8d172d
        pc = 0x8d1703; continue;
      case 0x8d1703:
        R.push(0x1); // 8d1703: push 1
        R.push(0x0); // 8d1705: push 0
        R.push(0x0); // 8d1707: push 0
        R.push(0x0); // 8d1709: push 0
        R.push(0x0); // 8d170b: push 0
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8d170d: call 0x8e7b50
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8d1712: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d1716: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.0006; // 8d171a: fmul qword ptr [0x96a610]
        R.st[0] = 3000.0 - R.st[0]; // 8d1720: fsubr qword ptr [0x96d200]
        R.ftol(); // 8d1726: call 0x945640
        pc = 0x8d1732; continue; // 8d172b: jmp 0x8d1732
      case 0x8d172d:
        R.eax = (0x1f4) | 0; // 8d172d: mov eax, 0x1f4
        pc = 0x8d1732; continue;
      case 0x8d1732:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d1732: movsx ecx, ax
        R.eax = (((R.ecx + 0x23f0) | 0)) | 0; // 8d1735: lea eax, [ecx + 0x23f0]
        R.sub((R.eax >>> 0), 0x2616, 32); // 8d173b: cmp eax, 0x2616
        if (R.cL) { pc = 0x8d1747; continue; } // 8d1740: jl 0x8d1747
        pc = 0x8d1742; continue;
      case 0x8d1742:
        R.eax = (0x2616) | 0; // 8d1742: mov eax, 0x2616
        pc = 0x8d1747; continue;
      case 0x8d1747:
        R.ebp = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d1747: movsx ebp, si
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 8d174a: cmp ebp, eax
        if (R.cLE) { pc = 0x8d1758; continue; } // 8d174c: jle 0x8d1758
        pc = 0x8d174e; continue;
      case 0x8d174e:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 8d174e: mov byte ptr [esp + 0x17], 1
        pc = 0x8d1a80; continue; // 8d1753: jmp 0x8d1a80
      case 0x8d1758:
        R.eax = (((R.ecx + 0x206c) | 0)) | 0; // 8d1758: lea eax, [ecx + 0x206c]
        R.sub((R.eax >>> 0), 0x2616, 32); // 8d175e: cmp eax, 0x2616
        if (R.cL) { pc = 0x8d176a; continue; } // 8d1763: jl 0x8d176a
        pc = 0x8d1765; continue;
      case 0x8d1765:
        R.eax = (0x2616) | 0; // 8d1765: mov eax, 0x2616
        pc = 0x8d176a; continue;
      case 0x8d176a:
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 8d176a: cmp ebp, eax
        if (R.cLE) { pc = 0x8d17b2; continue; } // 8d176c: jle 0x8d17b2
        pc = 0x8d176e; continue;
      case 0x8d176e:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8d176e: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 8d1772: mov eax, dword ptr [eax + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1775: test eax, eax
        if (R.zf) { pc = 0x8d1780; continue; } // 8d1777: je 0x8d1780
        pc = 0x8d1779; continue;
      case 0x8d1779:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 8d1779: mov ecx, dword ptr [eax + 0x71]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 8d177c: mov dword ptr [esp + 0x40], ecx
        pc = 0x8d1780; continue;
      case 0x8d1780:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8d1780: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1784: test eax, eax
        if (R.zf) { pc = 0x8d1796; continue; } // 8d1786: je 0x8d1796
        pc = 0x8d1788; continue;
      case 0x8d1788:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8d1788: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d178b: test eax, eax
        if (R.zf) { pc = 0x8d1796; continue; } // 8d178d: je 0x8d1796
        pc = 0x8d178f; continue;
      case 0x8d178f:
        R.edx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 8d178f: mov edx, dword ptr [eax + 0x71]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 8d1792: mov dword ptr [esp + 0x44], edx
        pc = 0x8d1796; continue;
      case 0x8d1796:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d1796: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8d179a: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d179d: test eax, eax
        if (R.zf) { pc = 0x8d17a8; continue; } // 8d179f: je 0x8d17a8
        pc = 0x8d17a1; continue;
      case 0x8d17a1:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 8d17a1: mov ecx, dword ptr [eax + 0x71]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 8d17a4: mov dword ptr [esp + 0x38], ecx
        pc = 0x8d17a8; continue;
      case 0x8d17a8:
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x1); // 8d17a8: mov byte ptr [esp + 0x16], 1
        pc = 0x8d1a80; continue; // 8d17ad: jmp 0x8d1a80
      case 0x8d17b2:
        R.eax = (((R.ecx + 0x1c20) | 0)) | 0; // 8d17b2: lea eax, [ecx + 0x1c20]
        R.sub((R.eax >>> 0), 0x2616, 32); // 8d17b8: cmp eax, 0x2616
        R.ecx = ((R.eax >>> 0)) | 0; // 8d17bd: mov ecx, eax
        if (R.cL) { pc = 0x8d17c6; continue; } // 8d17bf: jl 0x8d17c6
        pc = 0x8d17c1; continue;
      case 0x8d17c1:
        R.ecx = (0x2616) | 0; // 8d17c1: mov ecx, 0x2616
        pc = 0x8d17c6; continue;
      case 0x8d17c6:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d17c6: movsx edx, di
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8d17c9: cmp edx, ecx
        if (!R.cLE) { pc = 0x8d19b9; continue; } // 8d17cb: jg 0x8d19b9
        pc = 0x8d17d1; continue;
      case 0x8d17d1:
        R.sub((R.eax >>> 0), 0x2616, 32); // 8d17d1: cmp eax, 0x2616
        R.ecx = ((R.eax >>> 0)) | 0; // 8d17d6: mov ecx, eax
        if (R.cL) { pc = 0x8d17df; continue; } // 8d17d8: jl 0x8d17df
        pc = 0x8d17da; continue;
      case 0x8d17da:
        R.ecx = (0x2616) | 0; // 8d17da: mov ecx, 0x2616
        pc = 0x8d17df; continue;
      case 0x8d17df:
        R.esi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d17df: movsx esi, bx
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 8d17e2: cmp esi, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 8d17e4: mov dword ptr [esp + 0x18], esi
        if (!R.cLE) { pc = 0x8d19b9; continue; } // 8d17e8: jg 0x8d19b9
        pc = 0x8d17ee; continue;
      case 0x8d17ee:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8d17ee: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 8d17f2: mov eax, dword ptr [edx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d17f5: test eax, eax
        if (R.zf) { pc = 0x8d1855; continue; } // 8d17f7: je 0x8d1855
        pc = 0x8d17f9; continue;
      case 0x8d17f9:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8d17f9: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 8d17ff: push 0x40d00000
        R.push(0x12); // 8d1804: push 0x12
        R.push(0x2); // 8d1806: push 2
        R.push((R.eax >>> 0)); // 8d1808: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 8d1809: call 0x7c1e30
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d180e: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.00025; // 8d1812: fmul qword ptr [0x96a680]
        R.st[0] = 9.25 - R.st[0]; // 8d1818: fsubr qword ptr [0x970428]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8d181e: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8d1820: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8d1822: test ah, 1
        if (R.zf) { pc = 0x8d1855; continue; } // 8d1825: je 0x8d1855
        pc = 0x8d1827; continue;
      case 0x8d1827:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xbb8, 16); // 8d1827: cmp bx, 0xbb8
        if (R.cLE) { pc = 0x8d1855; continue; } // 8d182c: jle 0x8d1855
        pc = 0x8d182e; continue;
      case 0x8d182e:
        R.logic(R.m.u8(((R.esp + 0x2e8) | 0) >>> 0) & 0x80, 8); // 8d182e: test byte ptr [esp + 0x2e8], 0x80
        if (R.zf) { pc = 0x8d1855; continue; } // 8d1836: je 0x8d1855
        pc = 0x8d1838; continue;
      case 0x8d1838:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8d1838: mov eax, dword ptr [esp + 0x2c]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 8d183c: mov byte ptr [esp + 0x12], 1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1841: test eax, eax
        if (R.zf) { pc = 0x8d1a80; continue; } // 8d1843: je 0x8d1a80
        pc = 0x8d1849; continue;
      case 0x8d1849:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8d1849: mov ecx, dword ptr [eax + 0x53]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 8d184c: mov dword ptr [esp + 0x28], ecx
        pc = 0x8d1a80; continue; // 8d1850: jmp 0x8d1a80
      case 0x8d1855:
        R.logic(R.m.u8(((R.esp + 0x2e8) | 0) >>> 0) & 0x40, 8); // 8d1855: test byte ptr [esp + 0x2e8], 0x40
        if (R.zf) { pc = 0x8d1a80; continue; } // 8d185d: je 0x8d1a80
        pc = 0x8d1863; continue;
      case 0x8d1863:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8d1863: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1867: test eax, eax
        if (R.zf) { pc = 0x8d18c9; continue; } // 8d1869: je 0x8d18c9
        pc = 0x8d186b; continue;
      case 0x8d186b:
        R.ecx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 8d186b: movsx ecx, word ptr [eax + 0x69]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 8d186f: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8d1876: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8d1878: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d187b: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 8d187e: shl edx, 1
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 8d1880: cmp esi, edx
        if (R.cLE) { pc = 0x8d188b; continue; } // 8d1882: jle 0x8d188b
        pc = 0x8d1884; continue;
      case 0x8d1884:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x9c4, 16); // 8d1884: cmp bx, 0x9c4
        if (!R.cLE) { pc = 0x8d18c4; continue; } // 8d1889: jg 0x8d18c4
        pc = 0x8d188b; continue;
      case 0x8d188b:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8d188b: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 8d188f: mov eax, dword ptr [eax + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1892: test eax, eax
        if (R.zf) { pc = 0x8d18c9; continue; } // 8d1894: je 0x8d18c9
        pc = 0x8d1896; continue;
      case 0x8d1896:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8d1896: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 8d189c: push 0x40d00000
        R.push(0x12); // 8d18a1: push 0x12
        R.push(0x2); // 8d18a3: push 2
        R.push((R.eax >>> 0)); // 8d18a5: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 8d18a6: call 0x7c1e30
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8d18ab: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.00025; // 8d18af: fmul qword ptr [0x96a680]
        R.st[0] = 9.0 - R.st[0]; // 8d18b5: fsubr qword ptr [0x96d230]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8d18bb: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8d18bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8d18bf: test ah, 1
        if (R.zf) { pc = 0x8d18c9; continue; } // 8d18c2: je 0x8d18c9
        pc = 0x8d18c4; continue;
      case 0x8d18c4:
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x1); // 8d18c4: mov byte ptr [esp + 0x15], 1
        pc = 0x8d18c9; continue;
      case 0x8d18c9:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d18c9: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d18cd: test eax, eax
        if (R.zf) { pc = 0x8d1a80; continue; } // 8d18cf: je 0x8d1a80
        pc = 0x8d18d5; continue;
      case 0x8d18d5:
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 8d18d5: lea ecx, [esp + 0x74]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8d18d9: call 0x54a110
        R.ecx = (((R.esp + 0x8d) | 0)) | 0; // 8d18de: lea ecx, [esp + 0x8d]
        R.m.w8(((R.esp + 0x2dc) | 0) >>> 0, 0x1); // 8d18e5: mov byte ptr [esp + 0x2dc], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8d18ed: call 0x54a110
        R.ecx = (((R.esp + 0x95) | 0)) | 0; // 8d18f2: lea ecx, [esp + 0x95]
        R.m.w8(((R.esp + 0x2dc) | 0) >>> 0, 0x2); // 8d18f9: mov byte ptr [esp + 0x2dc], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8d1901: call 0x54a110
        R.ecx = (((R.esp + 0xa2) | 0)) | 0; // 8d1906: lea ecx, [esp + 0xa2]
        R.m.w8(((R.esp + 0x2dc) | 0) >>> 0, 0x3); // 8d190d: mov byte ptr [esp + 0x2dc], 3
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8d1915: call 0x54a110
        R.ecx = (((R.esp + 0xaa) | 0)) | 0; // 8d191a: lea ecx, [esp + 0xaa]
        R.m.w8(((R.esp + 0x2dc) | 0) >>> 0, 0x4); // 8d1921: mov byte ptr [esp + 0x2dc], 4
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8d1929: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d192e: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8d1932: xor esi, esi
        R.m.w32(((R.esp + 0x9d) | 0) >>> 0, (R.eax >>> 0)); // 8d1934: mov dword ptr [esp + 0x9d], eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8d193b: xor edx, edx
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8d193d: mov ecx, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8d1940: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x7e) | 0) >>> 0, (R.ecx >>> 0)); // 8d1944: mov dword ptr [esp + 0x7e], ecx
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 8d1948: lea ecx, [esp + 0x64]
        R.edi = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 8d194c: mov edi, dword ptr [eax + 0x61]
        R.m.w8(((R.esp + 0x2dc) | 0) >>> 0, 0x5); // 8d194f: mov byte ptr [esp + 0x2dc], 5
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 8d1957: cmp edi, esi
        R.m.w32(((R.esp + 0xcd) | 0) >>> 0, (R.esi >>> 0)); // 8d1959: mov dword ptr [esp + 0xcd], esi
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8d1960: sete dl
        R.push((R.edx >>> 0)); // 8d1963: push edx
        R.push((R.ecx >>> 0)); // 8d1964: push ecx
        R.push((R.eax >>> 0)); // 8d1965: push eax
        R.m.w32(((R.esp + 0xd1) | 0) >>> 0, (R.esi >>> 0)); // 8d1966: mov dword ptr [esp + 0xd1], esi
        R.m.w32(((R.esp + 0x8e) | 0) >>> 0, (R.esi >>> 0)); // 8d196d: mov dword ptr [esp + 0x8e], esi
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.esi >>> 0)); // 8d1974: mov dword ptr [esp + 0x70], esi
        R.call(0x5407e0, { n: 3, thisEcx: false, calleeClean: false }); // 8d1978: call 0x5407e0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d197d: movsx edx, ax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8d1980: mov eax, dword ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8d1984: add esp, 0xc
        R.ecx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 8d1987: movsx ecx, word ptr [eax + 0x69]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 8d198b: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8d1992: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8d1994: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d1997: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 8d199a: shl ecx, 1
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8d199c: cmp edx, ecx
        if (R.cLE) { pc = 0x8d19ac; continue; } // 8d199e: jle 0x8d19ac
        pc = 0x8d19a0; continue;
      case 0x8d19a0:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x5dc, 16); // 8d19a0: cmp bx, 0x5dc
        if (R.cLE) { pc = 0x8d19ac; continue; } // 8d19a5: jle 0x8d19ac
        pc = 0x8d19a7; continue;
      case 0x8d19a7:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 8d19a7: mov byte ptr [esp + 0x13], 1
        pc = 0x8d19ac; continue;
      case 0x8d19ac:
        R.m.w8(((R.esp + 0x2dc) | 0) >>> 0, 0x0); // 8d19ac: mov byte ptr [esp + 0x2dc], 0
        pc = 0x8d1a80; continue; // 8d19b4: jmp 0x8d1a80
      case 0x8d19b9:
        R.sub((R.eax >>> 0), 0x2616, 32); // 8d19b9: cmp eax, 0x2616
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 8d19be: mov byte ptr [esp + 0x12], 1
        R.ecx = ((R.eax >>> 0)) | 0; // 8d19c3: mov ecx, eax
        if (R.cL) { pc = 0x8d19cc; continue; } // 8d19c5: jl 0x8d19cc
        pc = 0x8d19c7; continue;
      case 0x8d19c7:
        R.ecx = (0x2616) | 0; // 8d19c7: mov ecx, 0x2616
        pc = 0x8d19cc; continue;
      case 0x8d19cc:
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8d19cc: cmp edx, ecx
        if (R.cLE) { pc = 0x8d19db; continue; } // 8d19ce: jle 0x8d19db
        pc = 0x8d19d0; continue;
      case 0x8d19d0:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8d19d0: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 8d19d4: mov ecx, dword ptr [edx + 0x1a]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 8d19d7: mov dword ptr [esp + 0x30], ecx
        pc = 0x8d19db; continue;
      case 0x8d19db:
        R.sub((R.eax >>> 0), 0x2616, 32); // 8d19db: cmp eax, 0x2616
        R.ecx = ((R.eax >>> 0)) | 0; // 8d19e0: mov ecx, eax
        if (R.cL) { pc = 0x8d19e9; continue; } // 8d19e2: jl 0x8d19e9
        pc = 0x8d19e4; continue;
      case 0x8d19e4:
        R.ecx = (0x2616) | 0; // 8d19e4: mov ecx, 0x2616
        pc = 0x8d19e9; continue;
      case 0x8d19e9:
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8d19e9: movsx edx, bx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8d19ec: cmp edx, ecx
        if (R.cLE) { pc = 0x8d19ff; continue; } // 8d19ee: jle 0x8d19ff
        pc = 0x8d19f0; continue;
      case 0x8d19f0:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8d19f0: mov ecx, dword ptr [esp + 0x2c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d19f4: test ecx, ecx
        if (R.zf) { pc = 0x8d19ff; continue; } // 8d19f6: je 0x8d19ff
        pc = 0x8d19f8; continue;
      case 0x8d19f8:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 8d19f8: mov ecx, dword ptr [ecx + 0x53]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 8d19fb: mov dword ptr [esp + 0x28], ecx
        pc = 0x8d19ff; continue;
      case 0x8d19ff:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d19ff: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8d1a03: mov edx, dword ptr [esp + 0x30]
        R.esi = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 8d1a07: mov esi, dword ptr [ecx + 0x53]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 8d1a0a: cmp esi, edx
        if (R.zf) { pc = 0x8d1a80; continue; } // 8d1a0c: je 0x8d1a80
        pc = 0x8d1a0e; continue;
      case 0x8d1a0e:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x28) | 0) >>> 0), 32); // 8d1a0e: cmp esi, dword ptr [esp + 0x28]
        if (R.zf) { pc = 0x8d1a80; continue; } // 8d1a12: je 0x8d1a80
        pc = 0x8d1a14; continue;
      case 0x8d1a14:
        R.sub((R.eax >>> 0), 0x2616, 32); // 8d1a14: cmp eax, 0x2616
        if (R.cL) { pc = 0x8d1a20; continue; } // 8d1a19: jl 0x8d1a20
        pc = 0x8d1a1b; continue;
      case 0x8d1a1b:
        R.eax = (0x2616) | 0; // 8d1a1b: mov eax, 0x2616
        pc = 0x8d1a20; continue;
      case 0x8d1a20:
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 8d1a20: cmp ebp, eax
        if (!R.cLE) { pc = 0x8d1a7c; continue; } // 8d1a22: jg 0x8d1a7c
        pc = 0x8d1a24; continue;
      case 0x8d1a24:
        R.esi = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 8d1a24: mov esi, dword ptr [ecx + 0x53]
        R.ecx = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 8d1a27: mov ecx, dword ptr [esp + 0x2e4]
        R.push(0x1); // 8d1a2e: push 1
        R.push(0x0); // 8d1a30: push 0
        R.push(0x0); // 8d1a32: push 0
        R.push(0x0); // 8d1a34: push 0
        R.push(0x0); // 8d1a36: push 0
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8d1a38: call 0x8e7b50
        R.ecx = (((R.m.u8(((R.esi + 0x85) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d1a3d: movsx ecx, byte ptr [esi + 0x85]
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 8d1a44: sub ecx, 0xa
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 8d1a47: lea edx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 8d1a4a: lea ecx, [ecx + edx*8]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8d1a4d: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8d1a50: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8d1a53: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8d1a56: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 8d1a59: shl ecx, 5
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8d1a5c: cmp eax, ecx
        if (!R.cL) { pc = 0x8d1a7c; continue; } // 8d1a5e: jge 0x8d1a7c
        pc = 0x8d1a60; continue;
      case 0x8d1a60:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8d1a60: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 8d1a64: mov eax, dword ptr [ecx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1a67: test eax, eax
        if (R.zf) { pc = 0x8d1a80; continue; } // 8d1a69: je 0x8d1a80
        pc = 0x8d1a6b; continue;
      case 0x8d1a6b:
        R.sub(R.m.u8(((R.ecx + 0x22) | 0) >>> 0), 0x14, 8); // 8d1a6b: cmp byte ptr [ecx + 0x22], 0x14
        if (R.cBE) { pc = 0x8d1a80; continue; } // 8d1a6f: jbe 0x8d1a80
        pc = 0x8d1a71; continue;
      case 0x8d1a71:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x157c, 16); // 8d1a71: cmp word ptr [eax + 0x80], 0x157c
        if (R.cLE) { pc = 0x8d1a80; continue; } // 8d1a7a: jle 0x8d1a80
        pc = 0x8d1a7c; continue;
      case 0x8d1a7c:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 8d1a7c: mov dword ptr [esp + 0x34], esi
        pc = 0x8d1a80; continue;
      case 0x8d1a80:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1a80: mov dl, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d1a84: xor al, al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d1a86: mov byte ptr [esp + 0x14], al
        pc = 0x8d1a8a; continue;
      case 0x8d1a8a:
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esp + 0x2f0) | 0) >>> 0), 8); // 8d1a8a: cmp dl, byte ptr [esp + 0x2f0]
        if (R.zf) { pc = 0x8d1c79; continue; } // 8d1a91: je 0x8d1c79
        pc = 0x8d1a97; continue;
      case 0x8d1a97:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1a97: movsx ecx, al
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8d1a9a: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8d1a9f: sub eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8d1aa1: dec eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d1aa2: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d1aa5: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d1aa8: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8d1aae: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8d1ab1: lea ecx, [ecx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1ab4: mov al, byte ptr [ecx + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d1ab7: test al, al
        if (R.zf) { pc = 0x8d1c61; continue; } // 8d1ab9: je 0x8d1c61
        pc = 0x8d1abf; continue;
      case 0x8d1abf:
        R.eax = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 8d1abf: mov eax, dword ptr [ecx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1ac2: test eax, eax
        if (R.zf) { pc = 0x8d1c61; continue; } // 8d1ac4: je 0x8d1c61
        pc = 0x8d1aca; continue;
      case 0x8d1aca:
        R.esi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 8d1aca: mov esi, dword ptr [esp + 0x48]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1ace: test esi, esi
        if (!R.zf) { pc = 0x8d1adc; continue; } // 8d1ad0: jne 0x8d1adc
        pc = 0x8d1ad2; continue;
      case 0x8d1ad2:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 8d1ad2: cmp eax, dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x8d1c61; continue; } // 8d1ad6: je 0x8d1c61
        pc = 0x8d1adc; continue;
      case 0x8d1adc:
        R.esi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 8d1adc: mov esi, dword ptr [esp + 0x5c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1ae0: test esi, esi
        if (!R.zf) { pc = 0x8d1aee; continue; } // 8d1ae2: jne 0x8d1aee
        pc = 0x8d1ae4; continue;
      case 0x8d1ae4:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x2c) | 0) >>> 0), 32); // 8d1ae4: cmp eax, dword ptr [esp + 0x2c]
        if (R.zf) { pc = 0x8d1c61; continue; } // 8d1ae8: je 0x8d1c61
        pc = 0x8d1aee; continue;
      case 0x8d1aee:
        R.ecx = (R.m.u32(((R.ecx + 0x1a) | 0) >>> 0)) | 0; // 8d1aee: mov ecx, dword ptr [ecx + 0x1a]
        R.edi = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8d1af1: mov edi, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d1af4: test ecx, ecx
        if (R.zf) { pc = 0x8d1afd; continue; } // 8d1af6: je 0x8d1afd
        pc = 0x8d1af8; continue;
      case 0x8d1af8:
        R.esi = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 8d1af8: mov esi, dword ptr [ecx + 0x71]
        pc = 0x8d1aff; continue; // 8d1afb: jmp 0x8d1aff
      case 0x8d1afd:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8d1afd: xor esi, esi
        pc = 0x8d1aff; continue;
      case 0x8d1aff:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d1aff: test edi, edi
        if (R.zf) { pc = 0x8d1b08; continue; } // 8d1b01: je 0x8d1b08
        pc = 0x8d1b03; continue;
      case 0x8d1b03:
        R.ebp = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 8d1b03: mov ebp, dword ptr [edi + 0x71]
        pc = 0x8d1b0a; continue; // 8d1b06: jmp 0x8d1b0a
      case 0x8d1b08:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8d1b08: xor ebp, ebp
        pc = 0x8d1b0a; continue;
      case 0x8d1b0a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1b0a: mov bl, byte ptr [esp + 0x17]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8d1b0e: test bl, bl
        if (!R.zf) { pc = 0x8d1c52; continue; } // 8d1b10: jne 0x8d1c52
        pc = 0x8d1b16; continue;
      case 0x8d1b16:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1b16: mov bl, byte ptr [esp + 0x16]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8d1b1a: test bl, bl
        if (R.zf) { pc = 0x8d1b6b; continue; } // 8d1b1c: je 0x8d1b6b
        pc = 0x8d1b1e; continue;
      case 0x8d1b1e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d1b1e: test esi, esi
        if (R.zf) { pc = 0x8d1b40; continue; } // 8d1b20: je 0x8d1b40
        pc = 0x8d1b22; continue;
      case 0x8d1b22:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x40) | 0) >>> 0), 32); // 8d1b22: cmp esi, dword ptr [esp + 0x40]
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1b26: je 0x8d1c52
        pc = 0x8d1b2c; continue;
      case 0x8d1b2c:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x44) | 0) >>> 0), 32); // 8d1b2c: cmp esi, dword ptr [esp + 0x44]
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1b30: je 0x8d1c52
        pc = 0x8d1b36; continue;
      case 0x8d1b36:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x38) | 0) >>> 0), 32); // 8d1b36: cmp esi, dword ptr [esp + 0x38]
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1b3a: je 0x8d1c52
        pc = 0x8d1b40; continue;
      case 0x8d1b40:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d1b40: test ebp, ebp
        if (R.zf) { pc = 0x8d1c61; continue; } // 8d1b42: je 0x8d1c61
        pc = 0x8d1b48; continue;
      case 0x8d1b48:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x40) | 0) >>> 0), 32); // 8d1b48: cmp ebp, dword ptr [esp + 0x40]
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1b4c: je 0x8d1c52
        pc = 0x8d1b52; continue;
      case 0x8d1b52:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x44) | 0) >>> 0), 32); // 8d1b52: cmp ebp, dword ptr [esp + 0x44]
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1b56: je 0x8d1c52
        pc = 0x8d1b5c; continue;
      case 0x8d1b5c:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x38) | 0) >>> 0), 32); // 8d1b5c: cmp ebp, dword ptr [esp + 0x38]
        if (!R.zf) { pc = 0x8d1c61; continue; } // 8d1b60: jne 0x8d1c61
        pc = 0x8d1b66; continue;
      case 0x8d1b66:
        pc = 0x8d1c52; continue; // 8d1b66: jmp 0x8d1c52
      case 0x8d1b6b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1b6b: mov bl, byte ptr [esp + 0x12]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8d1b6f: test bl, bl
        if (R.zf) { pc = 0x8d1c2c; continue; } // 8d1b71: je 0x8d1c2c
        pc = 0x8d1b77; continue;
      case 0x8d1b77:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d1b77: test ecx, ecx
        if (R.zf) { pc = 0x8d1b9f; continue; } // 8d1b79: je 0x8d1b9f
        pc = 0x8d1b7b; continue;
      case 0x8d1b7b:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8d1b7b: mov ebx, dword ptr [esp + 0x30]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 8d1b7f: cmp ecx, ebx
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1b81: je 0x8d1c52
        pc = 0x8d1b87; continue;
      case 0x8d1b87:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x28) | 0) >>> 0), 32); // 8d1b87: cmp ecx, dword ptr [esp + 0x28]
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1b8b: je 0x8d1c52
        pc = 0x8d1b91; continue;
      case 0x8d1b91:
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8d1b91: mov ebp, dword ptr [esp + 0x34]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 8d1b95: cmp ecx, ebp
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1b97: je 0x8d1c52
        pc = 0x8d1b9d; continue;
      case 0x8d1b9d:
        pc = 0x8d1ba7; continue; // 8d1b9d: jmp 0x8d1ba7
      case 0x8d1b9f:
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8d1b9f: mov ebp, dword ptr [esp + 0x34]
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8d1ba3: mov ebx, dword ptr [esp + 0x30]
        pc = 0x8d1ba7; continue;
      case 0x8d1ba7:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d1ba7: test edi, edi
        if (R.zf) { pc = 0x8d1bc5; continue; } // 8d1ba9: je 0x8d1bc5
        pc = 0x8d1bab; continue;
      case 0x8d1bab:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8d1bab: cmp edi, ebx
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1bad: je 0x8d1c52
        pc = 0x8d1bb3; continue;
      case 0x8d1bb3:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x28) | 0) >>> 0), 32); // 8d1bb3: cmp edi, dword ptr [esp + 0x28]
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1bb7: je 0x8d1c52
        pc = 0x8d1bbd; continue;
      case 0x8d1bbd:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 8d1bbd: cmp edi, ebp
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1bbf: je 0x8d1c52
        pc = 0x8d1bc5; continue;
      case 0x8d1bc5:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d1bc5: test ecx, ecx
        if (R.zf) { pc = 0x8d1c61; continue; } // 8d1bc7: je 0x8d1c61
        pc = 0x8d1bcd; continue;
      case 0x8d1bcd:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8d1bcd: mov ecx, dword ptr [ecx]
        R.edi = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 8d1bcf: mov edi, dword ptr [0x9cf2e4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 8d1bd5: cmp ecx, edi
        if (!R.zf) { pc = 0x8d1c03; continue; } // 8d1bd7: jne 0x8d1c03
        pc = 0x8d1bd9; continue;
      case 0x8d1bd9:
        R.esi = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 8d1bd9: mov esi, dword ptr [0x9cf45c]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d1bdf: test ebx, ebx
        if (R.zf) { pc = 0x8d1be7; continue; } // 8d1be1: je 0x8d1be7
        pc = 0x8d1be3; continue;
      case 0x8d1be3:
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), (R.esi >>> 0), 32); // 8d1be3: cmp dword ptr [ebx], esi
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1be5: je 0x8d1c52
        pc = 0x8d1be7; continue;
      case 0x8d1be7:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8d1be7: mov ebp, dword ptr [esp + 0x28]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d1beb: test ebp, ebp
        if (R.zf) { pc = 0x8d1bf4; continue; } // 8d1bed: je 0x8d1bf4
        pc = 0x8d1bef; continue;
      case 0x8d1bef:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.esi >>> 0), 32); // 8d1bef: cmp dword ptr [ebp], esi
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1bf2: je 0x8d1c52
        pc = 0x8d1bf4; continue;
      case 0x8d1bf4:
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8d1bf4: mov ebp, dword ptr [esp + 0x34]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d1bf8: test ebp, ebp
        if (R.zf) { pc = 0x8d1c09; continue; } // 8d1bfa: je 0x8d1c09
        pc = 0x8d1bfc; continue;
      case 0x8d1bfc:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.esi >>> 0), 32); // 8d1bfc: cmp dword ptr [ebp], esi
        if (!R.zf) { pc = 0x8d1c09; continue; } // 8d1bff: jne 0x8d1c09
        pc = 0x8d1c01; continue;
      case 0x8d1c01:
        pc = 0x8d1c52; continue; // 8d1c01: jmp 0x8d1c52
      case 0x8d1c03:
        R.esi = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 8d1c03: mov esi, dword ptr [0x9cf45c]
        pc = 0x8d1c09; continue;
      case 0x8d1c09:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 8d1c09: cmp ecx, esi
        if (!R.zf) { pc = 0x8d1c61; continue; } // 8d1c0b: jne 0x8d1c61
        pc = 0x8d1c0d; continue;
      case 0x8d1c0d:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d1c0d: test ebx, ebx
        if (R.zf) { pc = 0x8d1c15; continue; } // 8d1c0f: je 0x8d1c15
        pc = 0x8d1c11; continue;
      case 0x8d1c11:
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), (R.edi >>> 0), 32); // 8d1c11: cmp dword ptr [ebx], edi
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1c13: je 0x8d1c52
        pc = 0x8d1c15; continue;
      case 0x8d1c15:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8d1c15: mov ecx, dword ptr [esp + 0x28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d1c19: test ecx, ecx
        if (R.zf) { pc = 0x8d1c21; continue; } // 8d1c1b: je 0x8d1c21
        pc = 0x8d1c1d; continue;
      case 0x8d1c1d:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edi >>> 0), 32); // 8d1c1d: cmp dword ptr [ecx], edi
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1c1f: je 0x8d1c52
        pc = 0x8d1c21; continue;
      case 0x8d1c21:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d1c21: test ebp, ebp
        if (R.zf) { pc = 0x8d1c61; continue; } // 8d1c23: je 0x8d1c61
        pc = 0x8d1c25; continue;
      case 0x8d1c25:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.edi >>> 0), 32); // 8d1c25: cmp dword ptr [ebp], edi
        if (!R.zf) { pc = 0x8d1c61; continue; } // 8d1c28: jne 0x8d1c61
        pc = 0x8d1c2a; continue;
      case 0x8d1c2a:
        pc = 0x8d1c52; continue; // 8d1c2a: jmp 0x8d1c52
      case 0x8d1c2c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1c2c: mov cl, byte ptr [esp + 0x15]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8d1c30: test cl, cl
        if (R.zf) { pc = 0x8d1c3f; continue; } // 8d1c32: je 0x8d1c3f
        pc = 0x8d1c34; continue;
      case 0x8d1c34:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8d1c34: mov ecx, dword ptr [esp + 0x3c]
        R.esi = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 8d1c38: mov esi, dword ptr [eax + 0x57]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 8d1c3b: cmp esi, ecx
        if (R.zf) { pc = 0x8d1c52; continue; } // 8d1c3d: je 0x8d1c52
        pc = 0x8d1c3f; continue;
      case 0x8d1c3f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1c3f: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8d1c43: test cl, cl
        if (R.zf) { pc = 0x8d1c61; continue; } // 8d1c45: je 0x8d1c61
        pc = 0x8d1c47; continue;
      case 0x8d1c47:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d1c47: mov ecx, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 8d1c4b: mov esi, dword ptr [eax + 0x57]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 8d1c4e: cmp esi, ecx
        if (!R.zf) { pc = 0x8d1c61; continue; } // 8d1c50: jne 0x8d1c61
        pc = 0x8d1c52; continue;
      case 0x8d1c52:
        R.esi = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d1c52: mov esi, dword ptr [esp + 0x2ec]
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1c59: movsx ecx, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d1c5c: inc dl
        R.m.w32(((R.esi + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d1c5e: mov dword ptr [esi + ecx*4], eax
        pc = 0x8d1c61; continue;
      case 0x8d1c61:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1c61: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d1c65: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8d1c67: cmp al, 0x10
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d1c69: mov byte ptr [esp + 0x14], al
        if (R.cL) { pc = 0x8d1a8a; continue; } // 8d1c6d: jl 0x8d1a8a
        pc = 0x8d1c73; continue;
      case 0x8d1c73:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8d1c73: mov byte ptr [esp + 0x11], dl
        pc = 0x8d1ce6; continue; // 8d1c77: jmp 0x8d1ce6
      case 0x8d1c79:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8d1c79: mov byte ptr [esp + 0x11], dl
        R.edx = (((R.esp + 0x1d4) | 0)) | 0; // 8d1c7d: lea edx, [esp + 0x1d4]
        R.eax = (((R.esp + 0xd4) | 0)) | 0; // 8d1c84: lea eax, [esp + 0xd4]
        R.push((R.edx >>> 0)); // 8d1c8b: push edx
        R.push((R.eax >>> 0)); // 8d1c8c: push eax
        R.push(0x0); // 8d1c8d: push 0
        R.push(0x0); // 8d1c8f: push 0
        R.push(0xa8d514); // 8d1c91: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8d1c96: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8d1c9b: add esp, 0x14
        R.ecx = (((R.esp + 0x1d4) | 0)) | 0; // 8d1c9e: lea ecx, [esp + 0x1d4]
        R.edx = (((R.esp + 0xd4) | 0)) | 0; // 8d1ca5: lea edx, [esp + 0xd4]
        R.push(0x39f3); // 8d1cac: push 0x39f3
        R.push((R.ecx >>> 0)); // 8d1cb1: push ecx
        R.push((R.edx >>> 0)); // 8d1cb2: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8d1cb3: call 0x90d130
        R.push((R.eax >>> 0)); // 8d1cb8: push eax
        R.push(0x9870e8); // 8d1cb9: push 0x9870e8
        R.push(0xae24d0); // 8d1cbe: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8d1cc3: call 0x944c9f
        R.push(0x0); // 8d1cc8: push 0
        R.push(0xae24d0); // 8d1cca: push 0xae24d0
        R.push(0x9870e0); // 8d1ccf: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8d1cd4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8d1cd9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8d1cdc: mov dword ptr [0xb67a34], 0
        pc = 0x8d1ce6; continue;
      case 0x8d1ce6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1ce6: mov bl, byte ptr [esp + 0x11]
        pc = 0x8d1cea; continue;
      case 0x8d1cea:
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1cea: movsx edi, bl
        R.ebp = (((R.edi + -0x1) | 0)) | 0; // 8d1ced: lea ebp, [edi - 1]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d1cf0: test ebp, ebp
        if (R.cLE) { pc = 0x8d1d3e; continue; } // 8d1cf2: jle 0x8d1d3e
        pc = 0x8d1cf4; continue;
      case 0x8d1cf4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d1cf4: xor eax, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8d1cf6: mov bl, 1
        pc = 0x8d1cf8; continue;
      case 0x8d1cf8:
        R.ecx = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d1cf8: mov ecx, dword ptr [esp + 0x2ec]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 8d1cff: cmp dword ptr [ecx + eax*4], 0
        if (R.zf) { pc = 0x8d1d31; continue; } // 8d1d03: je 0x8d1d31
        pc = 0x8d1d05; continue;
      case 0x8d1d05:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x11) | 0) >>> 0), 8); // 8d1d05: cmp bl, byte ptr [esp + 0x11]
        if (!R.cL) { pc = 0x8d1d31; continue; } // 8d1d09: jge 0x8d1d31
        pc = 0x8d1d0b; continue;
      case 0x8d1d0b:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d1d0b: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8d1d0d: dec al
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1d0f: movsx edx, al
        R.eax = ((R.edi >>> 0)) | 0; // 8d1d12: mov eax, edi
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d1d14: lea esi, [ecx + edx*4]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1d17: movsx edx, bl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8d1d1a: sub eax, edx
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d1d1c: lea ecx, [ecx + edx*4]
        pc = 0x8d1d1f; continue;
      case 0x8d1d1f:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d1d1f: mov edx, dword ptr [esi]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 8d1d21: cmp edx, dword ptr [ecx]
        if (!R.zf) { pc = 0x8d1d2b; continue; } // 8d1d23: jne 0x8d1d2b
        pc = 0x8d1d25; continue;
      case 0x8d1d25:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 8d1d25: mov dword ptr [ecx], 0
        pc = 0x8d1d2b; continue;
      case 0x8d1d2b:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8d1d2b: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8d1d2e: dec eax
        if (!R.zf) { pc = 0x8d1d1f; continue; } // 8d1d2f: jne 0x8d1d1f
        pc = 0x8d1d31; continue;
      case 0x8d1d31:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d1d31: inc bl
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d1d33: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8d1d35: dec al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1d37: movsx eax, al
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8d1d3a: cmp eax, ebp
        if (R.cL) { pc = 0x8d1cf8; continue; } // 8d1d3c: jl 0x8d1cf8
        pc = 0x8d1d3e; continue;
      case 0x8d1d3e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d1d3e: mov al, byte ptr [esp + 0x11]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d1d42: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d1d44: test al, al
        if (R.cLE) { pc = 0x8d1d67; continue; } // 8d1d46: jle 0x8d1d67
        pc = 0x8d1d48; continue;
      case 0x8d1d48:
        R.esi = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 8d1d48: mov esi, dword ptr [esp + 0x2ec]
        R.edx = ((R.edi >>> 0)) | 0; // 8d1d4f: mov edx, edi
        R.ecx = ((R.esi >>> 0)) | 0; // 8d1d51: mov ecx, esi
        pc = 0x8d1d53; continue;
      case 0x8d1d53:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8d1d53: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d1d55: test eax, eax
        if (R.zf) { pc = 0x8d1d61; continue; } // 8d1d57: je 0x8d1d61
        pc = 0x8d1d59; continue;
      case 0x8d1d59:
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d1d59: movsx edi, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d1d5c: inc bl
        R.m.w32(((R.esi + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 8d1d5e: mov dword ptr [esi + edi*4], eax
        pc = 0x8d1d61; continue;
      case 0x8d1d61:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8d1d61: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8d1d64: dec edx
        if (!R.zf) { pc = 0x8d1d53; continue; } // 8d1d65: jne 0x8d1d53
        pc = 0x8d1d67; continue;
      case 0x8d1d67:
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 8d1d67: lea ecx, [esp + 0x4c]
        R.m.w32(((R.esp + 0x2dc) | 0) >>> 0, 0xffffffff); // 8d1d6b: mov dword ptr [esp + 0x2dc], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8d1d76: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x2d4) | 0) >>> 0)) | 0; // 8d1d7b: mov ecx, dword ptr [esp + 0x2d4]
        R.edi = (R.pop()) | 0; // 8d1d82: pop edi
        R.esi = (R.pop()) | 0; // 8d1d83: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d1d84: mov al, bl
        R.ebp = (R.pop()) | 0; // 8d1d86: pop ebp
        R.ebx = (R.pop()) | 0; // 8d1d87: pop ebx
        /* fs */ // 8d1d88: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2d0, 32)) | 0; // 8d1d8f: add esp, 0x2d0
        return R.ret(4); // 8d1d95: ret 0x10
      default: throw new Error(`f_8d1130: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
