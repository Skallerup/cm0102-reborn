// 0x7b1260 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 5e8290=9, 7e4920=2, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7b1260(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7b1260;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7b1260:
        R.push(0xffffffff); // 7b1260: push -1
        R.push(0x95f456); // 7b1262: push 0x95f456
        R.eax = (0) | 0; // 7b1267: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7b126d: push eax
        /* fs */ // 7b126e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x238, 32)) | 0; // 7b1275: sub esp, 0x238
        R.push((R.ebx >>> 0)); // 7b127b: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 7b127c: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 7b127e: push ebp
        R.push((R.esi >>> 0)); // 7b127f: push esi
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7b1280: lea ecx, [esp + 0x24]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7b1284: call 0x54a110
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7b1289: xor ebp, ebp
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7b128b: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, (R.ebp >>> 0)); // 7b128f: mov dword ptr [esp + 0x24c], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7b1296: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 7b129b: mov eax, dword ptr [esp + 0x254]
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, 0x1); // 7b12a2: mov dword ptr [esp + 0x24c], 1
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7b12ad: cmp eax, ebp
        if (!R.zf) { pc = 0x7b12e4; continue; } // 7b12af: jne 0x7b12e4
        pc = 0x7b12b1; continue;
      case 0x7b12b1:
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 7b12b1: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7b12b5: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 7b12bc: push eax
        R.push((R.ecx >>> 0)); // 7b12bd: push ecx
        R.push((R.ebp >>> 0)); // 7b12be: push ebp
        R.push((R.ebp >>> 0)); // 7b12bf: push ebp
        R.push(0xa701b0); // 7b12c0: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7b12c5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b12ca: add esp, 0x14
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 7b12cd: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7b12d1: lea eax, [esp + 0x144]
        R.push(0x733); // 7b12d8: push 0x733
        R.push((R.edx >>> 0)); // 7b12dd: push edx
        R.push((R.eax >>> 0)); // 7b12de: push eax
        pc = 0x7b137b; continue; // 7b12df: jmp 0x7b137b
      case 0x7b12e4:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7b12e4: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 7b12e8: push ecx
        R.push((R.eax >>> 0)); // 7b12e9: push eax
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 7b12ea: call 0x7e4920
        R.eax = (R.m.u32(((R.ebx + 0x1f6) | 0) >>> 0)) | 0; // 7b12ef: mov eax, dword ptr [ebx + 0x1f6]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7b12f5: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7b12f8: cmp eax, ebp
        if (!R.zf) { pc = 0x7b132b; continue; } // 7b12fa: jne 0x7b132b
        pc = 0x7b12fc; continue;
      case 0x7b12fc:
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 7b12fc: lea edx, [esp + 0x144]
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 7b1303: lea eax, [esp + 0x44]
        R.push((R.edx >>> 0)); // 7b1307: push edx
        R.push((R.eax >>> 0)); // 7b1308: push eax
        R.push((R.ebp >>> 0)); // 7b1309: push ebp
        R.push((R.ebp >>> 0)); // 7b130a: push ebp
        R.push(0xa701b0); // 7b130b: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7b1310: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b1315: add esp, 0x14
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7b1318: lea ecx, [esp + 0x144]
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 7b131f: lea edx, [esp + 0x44]
        R.push(0x73d); // 7b1323: push 0x73d
        R.push((R.ecx >>> 0)); // 7b1328: push ecx
        pc = 0x7b137a; continue; // 7b1329: jmp 0x7b137a
      case 0x7b132b:
        R.push(0x7bce50); // 7b132b: push 0x7bce50
        R.push(0x2d); // 7b1330: push 0x2d
        R.push((R.eax >>> 0)); // 7b1332: push eax
        R.eax = (R.m.u32(((R.ebx + 0x1ee) | 0) >>> 0)) | 0; // 7b1333: mov eax, dword ptr [ebx + 0x1ee]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7b1339: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 7b133d: push eax
        R.push((R.ecx >>> 0)); // 7b133e: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 7b133f: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 7b1344: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b1346: add esp, 0x14
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 7b1349: cmp esi, ebp
        if (!R.zf) { pc = 0x7b13b0; continue; } // 7b134b: jne 0x7b13b0
        pc = 0x7b134d; continue;
      case 0x7b134d:
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 7b134d: lea edx, [esp + 0x144]
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 7b1354: lea eax, [esp + 0x44]
        R.push((R.edx >>> 0)); // 7b1358: push edx
        R.push((R.eax >>> 0)); // 7b1359: push eax
        R.push((R.ebp >>> 0)); // 7b135a: push ebp
        R.push((R.ebp >>> 0)); // 7b135b: push ebp
        R.push(0xa701b0); // 7b135c: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7b1361: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b1366: add esp, 0x14
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7b1369: lea ecx, [esp + 0x144]
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 7b1370: lea edx, [esp + 0x44]
        R.push(0x747); // 7b1374: push 0x747
        R.push((R.ecx >>> 0)); // 7b1379: push ecx
        pc = 0x7b137a; continue;
      case 0x7b137a:
        R.push((R.edx >>> 0)); // 7b137a: push edx
        pc = 0x7b137b; continue;
      case 0x7b137b:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7b137b: call 0x90d130
        R.push((R.eax >>> 0)); // 7b1380: push eax
        R.push(0x9870e8); // 7b1381: push 0x9870e8
        R.push(0xae24d0); // 7b1386: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7b138b: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7b1390: push ebp
        R.push(0xae24d0); // 7b1391: push 0xae24d0
        R.push(0x9870e0); // 7b1396: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7b139b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7b13a0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7b13a3: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b13a9: xor eax, eax
        pc = 0x7b147a; continue; // 7b13ab: jmp 0x7b147a
      case 0x7b13b0:
        R.eax = (R.m.u32(((R.ebx + 0x1f6) | 0) >>> 0)) | 0; // 7b13b0: mov eax, dword ptr [ebx + 0x1f6]
        R.ecx = (R.m.u32(((R.ebx + 0x1ee) | 0) >>> 0)) | 0; // 7b13b6: mov ecx, dword ptr [ebx + 0x1ee]
        R.push((R.edi >>> 0)); // 7b13bc: push edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b13bd: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 7b13c0: lea eax, [eax + eax*8]
        R.edx = (R.m.u32(((R.eax + R.ecx + -0x2d) | 0) >>> 0)) | 0; // 7b13c3: mov edx, dword ptr [eax + ecx - 0x2d]
        R.edi = (((R.eax + R.ecx + -0x2d) | 0)) | 0; // 7b13c7: lea edi, [eax + ecx - 0x2d]
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 7b13cb: mov dword ptr [esi], edx
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7b13cd: mov eax, dword ptr [edi + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7b13d0: mov dword ptr [esi + 4], eax
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 7b13d3: mov ecx, dword ptr [edi + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 7b13d6: mov dword ptr [esi + 8], ecx
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 7b13d9: mov edx, dword ptr [edi + 0xc]
        R.eax = (((R.edi + 0x10) | 0)) | 0; // 7b13dc: lea eax, [edi + 0x10]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7b13df: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7b13e3: push eax
        R.push((R.ecx >>> 0)); // 7b13e4: push ecx
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 7b13e5: lea ecx, [esi + 0x10]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 7b13e8: mov dword ptr [esi + 0xc], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b13eb: call 0x417c10
        R.edx = (((R.edi + 0x18) | 0)) | 0; // 7b13f0: lea edx, [edi + 0x18]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7b13f3: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 7b13f7: push edx
        R.push((R.eax >>> 0)); // 7b13f8: push eax
        R.ecx = (((R.esi + 0x18) | 0)) | 0; // 7b13f9: lea ecx, [esi + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b13fc: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b1401: mov cl, byte ptr [edi + 0x20]
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7b1404: mov byte ptr [esi + 0x20], cl
        R.edx = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 7b1407: mov edx, dword ptr [edi + 0x21]
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.edx >>> 0)); // 7b140a: mov dword ptr [esi + 0x21], edx
        R.eax = (R.m.u32(((R.edi + 0x25) | 0) >>> 0)) | 0; // 7b140d: mov eax, dword ptr [edi + 0x25]
        R.m.w32(((R.esi + 0x25) | 0) >>> 0, (R.eax >>> 0)); // 7b1410: mov dword ptr [esi + 0x25], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b1413: mov cl, byte ptr [edi + 0x29]
        R.m.w8(((R.esi + 0x29) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7b1416: mov byte ptr [esi + 0x29], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b1419: mov dl, byte ptr [edi + 0x2a]
        R.m.w8(((R.esi + 0x2a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7b141c: mov byte ptr [esi + 0x2a], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b141f: mov al, byte ptr [edi + 0x2b]
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7b1422: mov byte ptr [esi + 0x2b], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b1425: mov cl, byte ptr [edi + 0x2c]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7b1428: mov byte ptr [esi + 0x2c], cl
        R.eax = (R.m.u32(((R.ebx + 0x1f6) | 0) >>> 0)) | 0; // 7b142b: mov eax, dword ptr [ebx + 0x1f6]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7b1431: dec eax
        R.edi = (R.pop()) | 0; // 7b1432: pop edi
        R.m.w32(((R.ebx + 0x1f6) | 0) >>> 0, (R.eax >>> 0)); // 7b1433: mov dword ptr [ebx + 0x1f6], eax
        if (R.zf) { pc = 0x7b1454; continue; } // 7b1439: je 0x7b1454
        pc = 0x7b143b; continue;
      case 0x7b143b:
        R.edx = (R.m.u32(((R.ebx + 0x1ee) | 0) >>> 0)) | 0; // 7b143b: mov edx, dword ptr [ebx + 0x1ee]
        R.push(0x7bce50); // 7b1441: push 0x7bce50
        R.push(0x2d); // 7b1446: push 0x2d
        R.push((R.eax >>> 0)); // 7b1448: push eax
        R.push((R.edx >>> 0)); // 7b1449: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7b144a: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7b144f: add esp, 0x10
        pc = 0x7b146f; continue; // 7b1452: jmp 0x7b146f
      case 0x7b1454:
        R.eax = (R.m.u32(((R.ebx + 0x1ee) | 0) >>> 0)) | 0; // 7b1454: mov eax, dword ptr [ebx + 0x1ee]
        R.push((R.eax >>> 0)); // 7b145a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7b145b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7b1460: add esp, 4
        R.m.w32(((R.ebx + 0x1ee) | 0) >>> 0, (R.ebp >>> 0)); // 7b1463: mov dword ptr [ebx + 0x1ee], ebp
        R.m.w32(((R.ebx + 0x1f2) | 0) >>> 0, (R.ebp >>> 0)); // 7b1469: mov dword ptr [ebx + 0x1f2], ebp
        pc = 0x7b146f; continue;
      case 0x7b146f:
        R.m.w32(((R.ebx + 0x2a4) | 0) >>> 0, (R.ebp >>> 0)); // 7b146f: mov dword ptr [ebx + 0x2a4], ebp
        R.eax = (0x1) | 0; // 7b1475: mov eax, 1
        pc = 0x7b147a; continue;
      case 0x7b147a:
        R.ecx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 7b147a: mov ecx, dword ptr [esp + 0x244]
        R.esi = (R.pop()) | 0; // 7b1481: pop esi
        R.ebp = (R.pop()) | 0; // 7b1482: pop ebp
        R.ebx = (R.pop()) | 0; // 7b1483: pop ebx
        /* fs */ // 7b1484: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x244, 32)) | 0; // 7b148b: add esp, 0x244
        return R.ret(1); // 7b1491: ret 4
      default: throw new Error(`f_7b1260: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
