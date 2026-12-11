// 0x5e13b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4bf850=4, 86a800=3tc, 86b0b0=3tc, 86b710=3tc, 86bdd0=5tc, 86c000=5tc, 86c1d0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e13b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e13b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e13b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e13b0: mov al, byte ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 5e13b4: push esi
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5e13b5: cmp al, 2
        R.push((R.edi >>> 0)); // 5e13b7: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 5e13b8: mov esi, ecx
        if (!R.cL) { pc = 0x5e140f; continue; } // 5e13ba: jge 0x5e140f
        pc = 0x5e13bc; continue;
      case 0x5e13bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e13bc: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5e13c0: cmp al, 6
        if (!R.zf) { pc = 0x5e13e5; continue; } // 5e13c2: jne 0x5e13e5
        pc = 0x5e13c4; continue;
      case 0x5e13c4:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e13c4: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e13c7: mov ecx, dword ptr [esp + 0xc]
        R.push(0x19); // 5e13cb: push 0x19
        R.push(0x78); // 5e13cd: push 0x78
        R.push(0x0); // 5e13cf: push 0
        R.push((R.eax >>> 0)); // 5e13d1: push eax
        R.push((R.ecx >>> 0)); // 5e13d2: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5e13d3: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 5e13d9: call 0x86bdd0
        R.edi = (R.pop()) | 0; // 5e13de: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e13df: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e13e1: pop esi
        return R.ret(6); // 5e13e2: ret 0x18
      case 0x5e13e5:
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 5e13e5: cmp al, 0xfe
        if (!R.zf) { pc = 0x5e151a; continue; } // 5e13e7: jne 0x5e151a
        pc = 0x5e13ed; continue;
      case 0x5e13ed:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e13ed: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e13f0: mov eax, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5e13f4: mov ecx, dword ptr [0xdd7f00]
        R.push(0x19); // 5e13fa: push 0x19
        R.push(0x41c); // 5e13fc: push 0x41c
        R.push((R.edx >>> 0)); // 5e1401: push edx
        R.push((R.eax >>> 0)); // 5e1402: push eax
        R.call(0x86c1d0, { n: 4, thisEcx: true, calleeClean: true }); // 5e1403: call 0x86c1d0
        R.edi = (R.pop()) | 0; // 5e1408: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e1409: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e140b: pop esi
        return R.ret(6); // 5e140c: ret 0x18
      case 0x5e140f:
        if (!R.zf) { pc = 0x5e151a; continue; } // 5e140f: jne 0x5e151a
        pc = 0x5e1415; continue;
      case 0x5e1415:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e1415: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5e1419: test al, al
        if (!R.zf) { pc = 0x5e1471; continue; } // 5e141b: jne 0x5e1471
        pc = 0x5e141d; continue;
      case 0x5e141d:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e141d: mov edi, dword ptr [esp + 0x1c]
        R.push(0x3); // 5e1421: push 3
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e1423: mov cx, word ptr [edi + 0x34]
        R.push((R.ecx >>> 0)); // 5e1427: push ecx
        R.push(0x64); // 5e1428: push 0x64
        R.push(0x28); // 5e142a: push 0x28
        R.call(0x4bf850, { n: 4, thisEcx: false, calleeClean: false }); // 5e142c: call 0x4bf850
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5e1431: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e1434: add esp, 0x10
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 5e1437: mov ecx, dword ptr [edx + 8]
        R.push((R.eax >>> 0)); // 5e143a: push eax
        R.eax = (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e143b: movsx eax, word ptr [edi + 0x34]
        R.ecx = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 5e143f: mov ecx, dword ptr [ecx + 0xa3]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5e1445: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 5e1448: lea eax, [eax + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 8 + 0x6f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e144b: mov dx, word ptr [ecx + eax*8 + 0x6f]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e1450: mov ax, word ptr [edi + 0x32]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e1454: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 5e1457: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e1458: mov edx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 5e145c: push eax
        R.push((R.ecx >>> 0)); // 5e145d: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5e145e: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 5e1464: push edx
        R.call(0x86bdd0, { n: 5, thisEcx: true, calleeClean: true }); // 5e1465: call 0x86bdd0
        R.edi = (R.pop()) | 0; // 5e146a: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e146b: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e146d: pop esi
        return R.ret(6); // 5e146e: ret 0x18
      case 0x5e1471:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5e1471: cmp al, 0xff
        if (!R.zf) { pc = 0x5e14b2; continue; } // 5e1473: jne 0x5e14b2
        pc = 0x5e1475; continue;
      case 0x5e1475:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e1475: mov edi, dword ptr [esp + 0x1c]
        R.push(0x3); // 5e1479: push 3
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e147b: mov ax, word ptr [edi + 0x34]
        R.push((R.eax >>> 0)); // 5e147f: push eax
        R.push(0x64); // 5e1480: push 0x64
        R.push(0x28); // 5e1482: push 0x28
        R.call(0x4bf850, { n: 4, thisEcx: false, calleeClean: false }); // 5e1484: call 0x4bf850
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e1489: mov cx, word ptr [edi + 0x30]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e148d: mov dx, word ptr [edi + 0x32]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e1491: add esp, 0x10
        R.push((R.eax >>> 0)); // 5e1494: push eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e1495: mov eax, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 5e1498: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e1499: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 5e149d: push edx
        R.push((R.eax >>> 0)); // 5e149e: push eax
        R.push((R.ecx >>> 0)); // 5e149f: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5e14a0: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86c000, { n: 5, thisEcx: true, calleeClean: true }); // 5e14a6: call 0x86c000
        R.edi = (R.pop()) | 0; // 5e14ab: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e14ac: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e14ae: pop esi
        return R.ret(6); // 5e14af: ret 0x18
      case 0x5e14b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5e14b2: cmp al, 1
        if (!R.zf) { pc = 0x5e14d7; continue; } // 5e14b4: jne 0x5e14d7
        pc = 0x5e14b6; continue;
      case 0x5e14b6:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e14b6: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e14ba: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e14be: mov ecx, dword ptr [esp + 0xc]
        R.push((R.edx >>> 0)); // 5e14c2: push edx
        R.push((R.eax >>> 0)); // 5e14c3: push eax
        R.push((R.ecx >>> 0)); // 5e14c4: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5e14c5: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86a800, { n: 3, thisEcx: true, calleeClean: true }); // 5e14cb: call 0x86a800
        R.edi = (R.pop()) | 0; // 5e14d0: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e14d1: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e14d3: pop esi
        return R.ret(6); // 5e14d4: ret 0x18
      case 0x5e14d7:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5e14d7: cmp al, 2
        if (!R.zf) { pc = 0x5e14fc; continue; } // 5e14d9: jne 0x5e14fc
        pc = 0x5e14db; continue;
      case 0x5e14db:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e14db: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e14df: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e14e3: mov ecx, dword ptr [esp + 0xc]
        R.push((R.edx >>> 0)); // 5e14e7: push edx
        R.push((R.eax >>> 0)); // 5e14e8: push eax
        R.push((R.ecx >>> 0)); // 5e14e9: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5e14ea: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86b0b0, { n: 3, thisEcx: true, calleeClean: true }); // 5e14f0: call 0x86b0b0
        R.edi = (R.pop()) | 0; // 5e14f5: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e14f6: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e14f8: pop esi
        return R.ret(6); // 5e14f9: ret 0x18
      case 0x5e14fc:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5e14fc: cmp al, 3
        if (!R.zf) { pc = 0x5e151a; continue; } // 5e14fe: jne 0x5e151a
        pc = 0x5e1500; continue;
      case 0x5e1500:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e1500: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e1504: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e1508: mov ecx, dword ptr [esp + 0xc]
        R.push((R.edx >>> 0)); // 5e150c: push edx
        R.push((R.eax >>> 0)); // 5e150d: push eax
        R.push((R.ecx >>> 0)); // 5e150e: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5e150f: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86b710, { n: 3, thisEcx: true, calleeClean: true }); // 5e1515: call 0x86b710
        pc = 0x5e151a; continue;
      case 0x5e151a:
        R.edi = (R.pop()) | 0; // 5e151a: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e151b: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e151d: pop esi
        return R.ret(6); // 5e151e: ret 0x18
      default: throw new Error(`f_5e13b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
