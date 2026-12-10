// 0x8c1290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 418f60=2tc, 419840=3tc, 4cf5a0=1tc, 4d0c60=5c, 4d1600=6tc, 547af0=3, 547e70=3, 846920=6tcf, 849f00=3tc, 866f60=0t, 867700=2tc, 8e7b50=5tc, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c1290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c1290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c1290:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 8c1290: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 8c1293: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8c1294: mov ebx, dword ptr [esp + 0x28]
        R.push((R.ebp >>> 0)); // 8c1298: push ebp
        R.push((R.esi >>> 0)); // 8c1299: push esi
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8c129a: mov eax, dword ptr [ebx + 0xc]
        R.push((R.edi >>> 0)); // 8c129d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c129e: mov edi, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c12a0: lea ecx, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 8c12a3: mov dword ptr [esp + 0x1c], edi
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c12a7: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c12aa: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c12ad: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c12b2: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c12b5: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c12b6: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c12bc: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c12c1: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c12c7: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c12cc: test eax, eax
        if (R.zf) { pc = 0x8c12e6; continue; } // 8c12ce: je 0x8c12e6
        pc = 0x8c12d0; continue;
      case 0x8c12d0:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c12d0: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c12d3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c12d6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c12d9: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c12db: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c12dd: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 8c12e0: mov dword ptr [esp + 0x34], edx
        pc = 0x8c12ee; continue; // 8c12e4: jmp 0x8c12ee
      case 0x8c12e6:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 8c12e6: mov dword ptr [esp + 0x34], 0
        pc = 0x8c12ee; continue;
      case 0x8c12ee:
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 8c12ee: mov eax, dword ptr [ebx + 8]
        R.push(0x1676); // 8c12f1: push 0x1676
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c12f6: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c12f8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c12fb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c12fe: add edx, eax
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8c1300: mov eax, dword ptr [ebx + 0xc]
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c1303: lea ebp, [ecx + edx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c1306: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c1309: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c130c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c130f: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c1314: lea esi, [eax + edx*2]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c1317: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c131c: movsx ecx, word ptr [ebp + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x109a, 32)) | 0; // 8c1323: add eax, 0x109a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c1328: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8c132b: cmp ecx, eax
        if (R.cLE) { pc = 0x8c1333; continue; } // 8c132d: jle 0x8c1333
        pc = 0x8c132f; continue;
      case 0x8c132f:
        R.m.w8(((R.ebx + 0x2d) | 0) >>> 0, 0x1); // 8c132f: mov byte ptr [ebx + 0x2d], 1
        pc = 0x8c1333; continue;
      case 0x8c1333:
        R.sub(R.m.u8(((R.ebx + 0x2d) | 0) >>> 0), 0x1, 8); // 8c1333: cmp byte ptr [ebx + 0x2d], 1
        if (!R.zf) { pc = 0x8c169e; continue; } // 8c1337: jne 0x8c169e
        pc = 0x8c133d; continue;
      case 0x8c133d:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c133d: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1341: test eax, eax
        if (R.zf) { pc = 0x8c169e; continue; } // 8c1343: je 0x8c169e
        pc = 0x8c1349; continue;
      case 0x8c1349:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8c1349: test ebp, ebp
        if (R.zf) { pc = 0x8c169e; continue; } // 8c134b: je 0x8c169e
        pc = 0x8c1351; continue;
      case 0x8c1351:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8c1351: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1354: test eax, eax
        if (R.zf) { pc = 0x8c169e; continue; } // 8c1356: je 0x8c169e
        pc = 0x8c135c; continue;
      case 0x8c135c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c135c: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c1362: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1363: call 0x4cf5a0
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c1368: mov ecx, dword ptr [edi + 0x856]
        R.push(0x0); // 8c136e: push 0
        R.push((R.ebp >>> 0)); // 8c1370: push ebp
        R.push((R.esi >>> 0)); // 8c1371: push esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8c1372: mov dword ptr [esp + 0x1c], eax
        R.call(0x849f00, { n: 3, thisEcx: true, calleeClean: true }); // 8c1376: call 0x849f00
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c137b: mov byte ptr [esp + 0x18], al
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c137f: mov ecx, dword ptr [edi + 0x856]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c1385: mov edx, dword ptr [esp + 0x18]
        R.push(0x0); // 8c1389: push 0
        R.push((R.edx >>> 0)); // 8c138b: push edx
        R.push(0x0); // 8c138c: push 0
        R.push(0x1); // 8c138e: push 1
        R.push((R.ebp >>> 0)); // 8c1390: push ebp
        R.push((R.esi >>> 0)); // 8c1391: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 8c1392: call 0x846920
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); // 8c1397: fst qword ptr [esp + 0x28]
        R.fpush(4.0); // 8c139b: fld qword ptr [0x968938]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 8c13a1: call 0x945ff0
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 8c13a6: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 300.0; // 8c13aa: fmul qword ptr [0x96a6b0]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 8c13b0: fstp qword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f64(((R.esp + 0x20) | 0))); // 8c13b4: fcom qword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c13b8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c13ba: test ah, 1
        if (R.zf) { pc = 0x8c13c5; continue; } // 8c13bd: je 0x8c13c5
        pc = 0x8c13bf; continue;
      case 0x8c13bf:
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 8c13bf: fstp qword ptr [esp + 0x20]
        pc = 0x8c13d7; continue; // 8c13c3: jmp 0x8c13d7
      case 0x8c13c5:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c13c5: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c13c9: mov ecx, dword ptr [esp + 0x24]
        R.fpop(); // 8c13cd: fstp st(0)
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8c13cf: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8c13d3: mov dword ptr [esp + 0x24], ecx
        pc = 0x8c13d7; continue;
      case 0x8c13d7:
        R.edx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c13d7: movsx edx, byte ptr [esi + 0x5d]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8c13db: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c13df: fild dword ptr [esp + 0x18]
        R.fpush(2.0); // 8c13e3: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 8c13e9: call 0x945ff0
        R.st[0] = R.st[0] * 8.0; // 8c13ee: fmul qword ptr [0x968f10]
        R.st[0] = R.st[0] - 1600.0; // 8c13f4: fsub qword ptr [0x96a590]
        R.ftol(); // 8c13fa: call 0x945640
        R.edi = ((R.edi & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 8c13ff: mov di, ax
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8c1402: mov eax, dword ptr [esi + 0x61]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 8c1405: fld qword ptr [esp + 0x20]
        R.ecx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c1409: movsx ecx, word ptr [eax + 0xb]
        R.eax = (0x66666667) | 0; // 8c140d: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8c1412: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 8c1414: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 8c1417: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8c1419: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c141c: add edx, ecx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8c141e: sub edi, edx
        R.ftol(); // 8c1420: call 0x945640
        R.edx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c1425: movsx edx, byte ptr [esi + 0x57]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8c1429: mov dword ptr [esp + 0x18], edx
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c142d: sub edi, eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c142f: fild dword ptr [esp + 0x18]
        R.fpush(2.0); // 8c1433: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 8c1439: call 0x945ff0
        R.ftol(); // 8c143e: call 0x945640
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1443: sub edi, eax
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c1445: movsx eax, byte ptr [esi + 0x5b]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c1449: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c144d: fild dword ptr [esp + 0x18]
        R.fpush(3.0); // 8c1451: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 8c1457: call 0x945ff0
        R.ftol(); // 8c145c: call 0x945640
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c1461: movsx ecx, byte ptr [esi + 0x59]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8c1465: mov dword ptr [esp + 0x18], ecx
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1469: add edi, eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c146b: fild dword ptr [esp + 0x18]
        R.fpush(3.0); // 8c146f: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 8c1475: call 0x945ff0
        R.ftol(); // 8c147a: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c147f: add edi, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c1481: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1485: test eax, eax
        if (R.zf) { pc = 0x8c169e; continue; } // 8c1487: je 0x8c169e
        pc = 0x8c148d; continue;
      case 0x8c148d:
        R.logic(R.m.u8(((R.eax + 0x4e) | 0) >>> 0) & 0x8, 8); // 8c148d: test byte ptr [eax + 0x4e], 8
        if (R.zf) { pc = 0x8c14a9; continue; } // 8c1491: je 0x8c14a9
        pc = 0x8c1493; continue;
      case 0x8c1493:
        R.push(0x1770); // 8c1493: push 0x1770
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c1498: call 0x90cfc0
        R.edx = (0xfffff830) | 0; // 8c149d: mov edx, 0xfffff830
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c14a2: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c14a5: sub edx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8c14a7: add edi, edx
        pc = 0x8c14a9; continue;
      case 0x8c14a9:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 8c14a9: fld qword ptr [esp + 0x28]
        R.fcom(R.st[0], 5.5); R.fpop(); // 8c14ad: fcomp qword ptr [0x96d298]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c14b3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c14b5: test ah, 1
        if (!R.zf) { pc = 0x8c169e; continue; } // 8c14b8: jne 0x8c169e
        pc = 0x8c14be; continue;
      case 0x8c14be:
        R.push(0x2bc); // 8c14be: push 0x2bc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c14c3: call 0x90cfc0
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8c14c8: movsx ecx, di
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 8c14cb: neg eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c14cd: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8c14d0: cmp ecx, eax
        if (!R.cL) { pc = 0x8c169e; continue; } // 8c14d2: jge 0x8c169e
        pc = 0x8c14d8; continue;
      case 0x8c14d8:
        R.sub(((R.edi >>> 0) & 0xffff), 0xf060, 16); // 8c14d8: cmp di, 0xf060
        if (R.cL) { pc = 0x8c14f2; continue; } // 8c14dd: jl 0x8c14f2
        pc = 0x8c14df; continue;
      case 0x8c14df:
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c14df: movsx edx, byte ptr [esi + 0x5b]
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c14e3: movsx eax, byte ptr [esi + 0x59]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c14e7: add edx, eax
        R.sub((R.edx >>> 0), 0xf, 32); // 8c14e9: cmp edx, 0xf
        if (!R.cL) { pc = 0x8c169e; continue; } // 8c14ec: jge 0x8c169e
        pc = 0x8c14f2; continue;
      case 0x8c14f2:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8c14f2: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0xdac, 16); // 8c14f5: cmp word ptr [ecx + 0xb], 0xdac
        if (R.cLE) { pc = 0x8c169e; continue; } // 8c14fb: jle 0x8c169e
        pc = 0x8c1501; continue;
      case 0x8c1501:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c1501: mov edx, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1505: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 8c150b: push 0
        R.push(0xffffffff); // 8c150d: push -1
        R.push(0x0); // 8c150f: push 0
        R.push((R.edx >>> 0)); // 8c1511: push edx
        R.push((R.esi >>> 0)); // 8c1512: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8c1513: call 0x4d0c60
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c1518: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c151c: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.5; // 8c1520: fmul qword ptr [0x968940]
        R.ftol(); // 8c1526: call 0x945640
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c152b: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 8c1531: push 1
        R.push(0x1); // 8c1533: push 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8c1535: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8c1539: mov eax, dword ptr [esp + 0x3c]
        R.push(0x0); // 8c153d: push 0
        R.push((R.esi >>> 0)); // 8c153f: push esi
        R.push((R.ebp >>> 0)); // 8c1540: push ebp
        R.push((R.eax >>> 0)); // 8c1541: push eax
        R.call(0x4d1600, { n: 6, thisEcx: true, calleeClean: true }); // 8c1542: call 0x4d1600
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c1547: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c154b: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.8; // 8c154f: fmul qword ptr [0x9689b0]
        R.ftol(); // 8c1555: call 0x945640
        R.push(0x1); // 8c155a: push 1
        R.push(0x1); // 8c155c: push 1
        R.push(0x0); // 8c155e: push 0
        R.push(0x0); // 8c1560: push 0
        R.push(0x0); // 8c1562: push 0
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c1564: mov ecx, ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8c1566: mov dword ptr [esp + 0x2c], eax
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8c156a: call 0x8e7b50
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c156f: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c1573: mov ecx, dword ptr [esp + 0x18]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 8c1577: cmp ebx, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8c1579: mov dword ptr [esp + 0x20], eax
        if (!R.cL) { pc = 0x8c1581; continue; } // 8c157d: jge 0x8c1581
        pc = 0x8c157f; continue;
      case 0x8c157f:
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c157f: mov ecx, ebx
        pc = 0x8c1581; continue;
      case 0x8c1581:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c1581: cmp eax, ecx
        if (R.cL) { pc = 0x8c169e; continue; } // 8c1583: jl 0x8c169e
        pc = 0x8c1589; continue;
      case 0x8c1589:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c1589: mov ecx, dword ptr [esp + 0x10]
        R.push(0x0); // 8c158d: push 0
        R.push(0x80); // 8c158f: push 0x80
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 8c1594: call 0x867700
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8c1599: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1482, 16); // 8c159c: cmp word ptr [ecx + 0xb], 0x1482
        if (R.cLE) { pc = 0x8c1649; continue; } // 8c15a2: jle 0x8c1649
        pc = 0x8c15a8; continue;
      case 0x8c15a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c15a8: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 8c15ab: cmp al, 0x12
        if (R.cLE) { pc = 0x8c1649; continue; } // 8c15ad: jle 0x8c1649
        pc = 0x8c15b3; continue;
      case 0x8c15b3:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 8c15b3: cmp al, 0x20
        if (!R.cL) { pc = 0x8c1649; continue; } // 8c15b5: jge 0x8c1649
        pc = 0x8c15bb; continue;
      case 0x8c15bb:
        R.sub(((R.edi >>> 0) & 0xffff), 0xe0c0, 16); // 8c15bb: cmp di, 0xe0c0
        if (!R.cL) { pc = 0x8c1649; continue; } // 8c15c0: jge 0x8c1649
        pc = 0x8c15c6; continue;
      case 0x8c15c6:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c15c6: mov ecx, dword ptr [esp + 0x10]
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 8c15ca: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c15cf: test eax, eax
        if (R.zf) { pc = 0x8c1649; continue; } // 8c15d1: je 0x8c1649
        pc = 0x8c15d3; continue;
      case 0x8c15d3:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c15d3: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c15d7: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.eax + 0x86e) | 0) >>> 0)) | 0; // 8c15d9: mov ecx, dword ptr [eax + 0x86e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 8 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c15df: mov al, byte ptr [ecx + edx*8 + 1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c15e3: test al, al
        if (!R.zf) { pc = 0x8c1649; continue; } // 8c15e5: jne 0x8c1649
        pc = 0x8c15e7; continue;
      case 0x8c15e7:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 8c15e7: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 8c15ed: push 0
        R.push((R.esi >>> 0)); // 8c15ef: push esi
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 8c15f0: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c15f5: test al, al
        if (!R.zf) { pc = 0x8c1649; continue; } // 8c15f7: jne 0x8c1649
        pc = 0x8c15f9; continue;
      case 0x8c15f9:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 8c15f9: mov ecx, dword ptr [0xad9c6c]
        R.push(0x1); // 8c15ff: push 1
        R.push((R.ebp >>> 0)); // 8c1601: push ebp
        R.push((R.esi >>> 0)); // 8c1602: push esi
        R.call(0x419840, { n: 3, thisEcx: true, calleeClean: true }); // 8c1603: call 0x419840
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c1608: mov edx, dword ptr [esp + 0x10]
        R.push(0xc8); // 8c160c: push 0xc8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c1611: mov bl, byte ptr [edx + 0x44]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c1614: call 0x90cfc0
        R.ebx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c1619: movsx ebx, bl
        R.push(0x190); // 8c161c: push 0x190
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1621: sub ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c1623: call 0x90cfc0
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1628: add ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c162a: add esp, 8
        R.sub((R.ebx >>> 0), 0xffffff6a, 32); // 8c162d: cmp ebx, 0xffffff6a
        if (!R.cL) { pc = 0x8c1645; continue; } // 8c1633: jge 0x8c1645
        pc = 0x8c1635; continue;
      case 0x8c1635:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c1635: mov eax, dword ptr [esp + 0x34]
        R.push(0x1); // 8c1639: push 1
        R.push((R.eax >>> 0)); // 8c163b: push eax
        R.push((R.esi >>> 0)); // 8c163c: push esi
        R.call(0x547e70, { n: 3, thisEcx: false, calleeClean: false }); // 8c163d: call 0x547e70
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c1642: add esp, 0xc
        pc = 0x8c1645; continue;
      case 0x8c1645:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c1645: mov ebx, dword ptr [esp + 0x14]
        pc = 0x8c1649; continue;
      case 0x8c1649:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 8c1649: fld qword ptr [esp + 0x28]
        R.fcom(R.st[0], 10.0); R.fpop(); // 8c164d: fcomp qword ptr [0x9688b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c1653: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 8c1655: test ah, 0x41
        if (R.zf) { pc = 0x8c1688; continue; } // 8c1658: je 0x8c1688
        pc = 0x8c165a; continue;
      case 0x8c165a:
        R.sub(((R.edi >>> 0) & 0xffff), 0xec78, 16); // 8c165a: cmp di, 0xec78
        if (R.cL) { pc = 0x8c1688; continue; } // 8c165f: jl 0x8c1688
        pc = 0x8c1661; continue;
      case 0x8c1661:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c1661: mov eax, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 8c1665: mov dword ptr [esp + 0x18], ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8c1669: cmp ebx, eax
        if (R.cL) { pc = 0x8c1671; continue; } // 8c166b: jl 0x8c1671
        pc = 0x8c166d; continue;
      case 0x8c166d:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c166d: mov dword ptr [esp + 0x18], eax
        pc = 0x8c1671; continue;
      case 0x8c1671:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8c1671: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.75; // 8c1675: fmul qword ptr [0x969040]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8c167b: fild dword ptr [esp + 0x18]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8c167f: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c1681: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c1683: test ah, 1
        if (R.zf) { pc = 0x8c169e; continue; } // 8c1686: je 0x8c169e
        pc = 0x8c1688; continue;
      case 0x8c1688:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c1688: mov ecx, dword ptr [esp + 0x34]
        R.push(0x1); // 8c168c: push 1
        R.edx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 8c168e: mov edx, dword ptr [ecx + 0xcf]
        R.push((R.edx >>> 0)); // 8c1694: push edx
        R.push((R.esi >>> 0)); // 8c1695: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 8c1696: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c169b: add esp, 0xc
        pc = 0x8c169e; continue;
      case 0x8c169e:
        R.edi = (R.pop()) | 0; // 8c169e: pop edi
        R.esi = (R.pop()) | 0; // 8c169f: pop esi
        R.ebp = (R.pop()) | 0; // 8c16a0: pop ebp
        R.ebx = (R.pop()) | 0; // 8c16a1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 8c16a2: add esp, 0x20
        return R.ret(1); // 8c16a5: ret 4
      default: throw new Error(`f_8c1290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
