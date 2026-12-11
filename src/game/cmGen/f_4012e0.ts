// 0x4012e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=16, 521eb0=9, 521f10=0, 5e8290=9, 68a160=0, 68a1c0=21, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4012e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4012e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4012e0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4012e0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 4012e6: push ebx
        R.push((R.esi >>> 0)); // 4012e7: push esi
        R.push((R.edi >>> 0)); // 4012e8: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4012e9: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4012eb: mov cl, byte ptr [esp + 0x210]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 4012f2: cmp cl, 3
        if (!R.cL) { pc = 0x401610; continue; } // 4012f5: jge 0x401610
        pc = 0x4012fb; continue;
      case 0x4012fb:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 4012fb: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 401302: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 401304: cmp eax, ebx
        if (R.zf) { pc = 0x40130e; continue; } // 401306: je 0x40130e
        pc = 0x401308; continue;
      case 0x401308:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 401308: mov dword ptr [eax], 1
        pc = 0x40130e; continue;
      case 0x40130e:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 40130e: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 401315: mov edx, dword ptr [esp + 0x218]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 40131c: movsx cx, cl
        R.ecx = (R.add((R.ecx >>> 0), 0x3e9, 32)) | 0; // 401320: add ecx, 0x3e9
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 401326: mov word ptr [eax], 3
        R.push(0xc3); // 40132b: push 0xc3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 401330: mov word ptr [edx], cx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 401333: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 401338: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40133a: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 40133d: cmp esi, ebx
        if (!R.zf) { pc = 0x401373; continue; } // 40133f: jne 0x401373
        pc = 0x401341; continue;
      case 0x401341:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 401341: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 401345: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 40134c: push eax
        R.push((R.ecx >>> 0)); // 40134d: push ecx
        R.push((R.ebx >>> 0)); // 40134e: push ebx
        R.push((R.ebx >>> 0)); // 40134f: push ebx
        R.push(0x9870f8); // 401350: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 401355: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40135a: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 40135d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 401361: lea eax, [esp + 0x10c]
        R.push(0x9e); // 401368: push 0x9e
        R.push((R.edx >>> 0)); // 40136d: push edx
        pc = 0x40167b; continue; // 40136e: jmp 0x40167b
      case 0x401373:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 401373: mov cx, word ptr [edi + 0x40]
        R.push(0x1); // 401377: push 1
        R.push((R.ecx >>> 0)); // 401379: push ecx
        R.push(0x1); // 40137a: push 1
        R.push(0x6); // 40137c: push 6
        R.push((R.ebx >>> 0)); // 40137e: push ebx
        R.push(0x1); // 40137f: push 1
        R.push(0x8); // 401381: push 8
        R.push((R.ebx >>> 0)); // 401383: push ebx
        R.push((R.esi >>> 0)); // 401384: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 401385: call 0x68a160
        R.push((R.ebx >>> 0)); // 40138a: push ebx
        R.push(0xffffffff); // 40138b: push -1
        R.push(0xffffffff); // 40138d: push -1
        R.push(0xffffffff); // 40138f: push -1
        R.push(0x2); // 401391: push 2
        R.push((R.ebx >>> 0)); // 401393: push ebx
        R.push((R.esi >>> 0)); // 401394: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 401395: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40139a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 40139e: add esp, 0x40
        R.push(0x1); // 4013a1: push 1
        R.push((R.edx >>> 0)); // 4013a3: push edx
        R.push(0x1); // 4013a4: push 1
        R.push(0x3); // 4013a6: push 3
        R.push((R.ebx >>> 0)); // 4013a8: push ebx
        R.push(0x1); // 4013a9: push 1
        R.push(0xc); // 4013ab: push 0xc
        R.push(0x1); // 4013ad: push 1
        R.push((R.esi >>> 0)); // 4013af: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 4013b0: call 0x68a160
        R.push((R.ebx >>> 0)); // 4013b5: push ebx
        R.push(0xffffffff); // 4013b6: push -1
        R.push(0xffffffff); // 4013b8: push -1
        R.push(0xffffffff); // 4013ba: push -1
        R.push(0x2); // 4013bc: push 2
        R.push(0x1); // 4013be: push 1
        R.push((R.esi >>> 0)); // 4013c0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 4013c1: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4013c6: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 4013ca: add esp, 0x40
        R.push(0x1); // 4013cd: push 1
        R.push((R.eax >>> 0)); // 4013cf: push eax
        R.push(0x1); // 4013d0: push 1
        R.push((R.ebx >>> 0)); // 4013d2: push ebx
        R.push((R.ebx >>> 0)); // 4013d3: push ebx
        R.push(0x1); // 4013d4: push 1
        R.push(0x10); // 4013d6: push 0x10
        R.push(0x2); // 4013d8: push 2
        R.push((R.esi >>> 0)); // 4013da: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 4013db: call 0x68a160
        R.push((R.ebx >>> 0)); // 4013e0: push ebx
        R.push(0xffffffff); // 4013e1: push -1
        R.push(0xffffffff); // 4013e3: push -1
        R.push(0xffffffff); // 4013e5: push -1
        R.push(0x2); // 4013e7: push 2
        R.push(0x2); // 4013e9: push 2
        R.push((R.esi >>> 0)); // 4013eb: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 4013ec: call 0x68a1c0
        R.eax = (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) << 24 >> 24)) | 0; // 4013f1: movsx eax, byte ptr [esp + 0x250]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 4013f9: add esp, 0x40
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4013fc: inc eax
        R.sub((R.eax >>> 0), 0x3, 32); // 4013fd: cmp eax, 3
        if (!R.cBE) { pc = 0x401602; continue; } // 401400: ja 0x401602
        pc = 0x401406; continue;
      case 0x401406:
        pc = [0x40140d, 0x401488, 0x4014ff, 0x401587][R.eax >>> 0]; continue; // 401406: jmp dword ptr [eax*4 + 0x4019a8]
      case 0x40140d:
        R.push(0x4); // 40140d: push 4
        R.push(0x3); // 40140f: push 3
        R.push(0x1); // 401411: push 1
        R.push(0x5); // 401413: push 5
        R.push((R.ebx >>> 0)); // 401415: push ebx
        R.push((R.ebx >>> 0)); // 401416: push ebx
        R.push((R.esi >>> 0)); // 401417: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 401418: call 0x68a1c0
        R.push(0x40); // 40141d: push 0x40
        R.push(0x3); // 40141f: push 3
        R.push(0x1); // 401421: push 1
        R.push(0x6); // 401423: push 6
        R.push(0x1); // 401425: push 1
        R.push((R.ebx >>> 0)); // 401427: push ebx
        R.push((R.esi >>> 0)); // 401428: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 401429: call 0x68a1c0
        R.push(0x4); // 40142e: push 4
        R.push(0x3); // 401430: push 3
        R.push(0x1); // 401432: push 1
        R.push(0x2); // 401434: push 2
        R.push((R.ebx >>> 0)); // 401436: push ebx
        R.push(0x1); // 401437: push 1
        R.push((R.esi >>> 0)); // 401439: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 40143a: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40143f: add esp, 0x54
        R.push(0x40); // 401442: push 0x40
        R.push(0x3); // 401444: push 3
        R.push(0x2); // 401446: push 2
        R.push(0x2); // 401448: push 2
        R.push(0x1); // 40144a: push 1
        R.push(0x1); // 40144c: push 1
        R.push((R.esi >>> 0)); // 40144e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40144f: call 0x68a1c0
        R.push(0x4); // 401454: push 4
        R.push(0x3); // 401456: push 3
        R.push(0x1); // 401458: push 1
        R.push(0x6); // 40145a: push 6
        R.push((R.ebx >>> 0)); // 40145c: push ebx
        R.push(0x2); // 40145d: push 2
        R.push((R.esi >>> 0)); // 40145f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 401460: call 0x68a1c0
        R.push(0x40); // 401465: push 0x40
        R.push(0x3); // 401467: push 3
        R.push(0x1); // 401469: push 1
        R.push(0x6); // 40146b: push 6
        R.push(0x1); // 40146d: push 1
        R.push(0x2); // 40146f: push 2
        R.push((R.esi >>> 0)); // 401471: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 401472: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 401477: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 40147a: mov eax, esi
        R.edi = (R.pop()) | 0; // 40147c: pop edi
        R.esi = (R.pop()) | 0; // 40147d: pop esi
        R.ebx = (R.pop()) | 0; // 40147e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40147f: add esp, 0x200
        return R.ret(4); // 401485: ret 0x10
      case 0x401488:
        R.push(0x4); // 401488: push 4
        R.push(0x3); // 40148a: push 3
        R.push(0x1); // 40148c: push 1
        R.push((R.ebx >>> 0)); // 40148e: push ebx
        R.push((R.ebx >>> 0)); // 40148f: push ebx
        R.push((R.ebx >>> 0)); // 401490: push ebx
        R.push((R.esi >>> 0)); // 401491: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 401492: call 0x68a1c0
        R.push(0x40); // 401497: push 0x40
        R.push(0x3); // 401499: push 3
        R.push(0x2); // 40149b: push 2
        R.push((R.ebx >>> 0)); // 40149d: push ebx
        R.push(0x1); // 40149e: push 1
        R.push((R.ebx >>> 0)); // 4014a0: push ebx
        R.push((R.esi >>> 0)); // 4014a1: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 4014a2: call 0x68a1c0
        R.push(0x4); // 4014a7: push 4
        R.push(0x3); // 4014a9: push 3
        R.push(0x1); // 4014ab: push 1
        R.push(0x3); // 4014ad: push 3
        R.push((R.ebx >>> 0)); // 4014af: push ebx
        R.push(0x1); // 4014b0: push 1
        R.push((R.esi >>> 0)); // 4014b2: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 4014b3: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 4014b8: add esp, 0x54
        R.push(0x40); // 4014bb: push 0x40
        R.push(0x3); // 4014bd: push 3
        R.push(0x2); // 4014bf: push 2
        R.push(0x3); // 4014c1: push 3
        R.push(0x1); // 4014c3: push 1
        R.push(0x1); // 4014c5: push 1
        R.push((R.esi >>> 0)); // 4014c7: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 4014c8: call 0x68a1c0
        R.push(0x4); // 4014cd: push 4
        R.push(0x3); // 4014cf: push 3
        R.push(0x1); // 4014d1: push 1
        R.push((R.ebx >>> 0)); // 4014d3: push ebx
        R.push((R.ebx >>> 0)); // 4014d4: push ebx
        R.push(0x2); // 4014d5: push 2
        R.push((R.esi >>> 0)); // 4014d7: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 4014d8: call 0x68a1c0
        R.push(0x40); // 4014dd: push 0x40
        R.push(0x3); // 4014df: push 3
        R.push(0x1); // 4014e1: push 1
        R.push((R.ebx >>> 0)); // 4014e3: push ebx
        R.push(0x1); // 4014e4: push 1
        R.push(0x2); // 4014e6: push 2
        R.push((R.esi >>> 0)); // 4014e8: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 4014e9: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 4014ee: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 4014f1: mov eax, esi
        R.edi = (R.pop()) | 0; // 4014f3: pop edi
        R.esi = (R.pop()) | 0; // 4014f4: pop esi
        R.ebx = (R.pop()) | 0; // 4014f5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4014f6: add esp, 0x200
        return R.ret(4); // 4014fc: ret 0x10
      case 0x4014ff:
        R.push(0x80); // 4014ff: push 0x80
        R.push(0x3); // 401504: push 3
        R.push(0x1); // 401506: push 1
        R.push(0x6); // 401508: push 6
        R.push((R.ebx >>> 0)); // 40150a: push ebx
        R.push((R.ebx >>> 0)); // 40150b: push ebx
        R.push((R.esi >>> 0)); // 40150c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40150d: call 0x68a1c0
        R.push(0x80); // 401512: push 0x80
        R.push(0x3); // 401517: push 3
        R.push(0x2); // 401519: push 2
        R.push(0x6); // 40151b: push 6
        R.push(0x1); // 40151d: push 1
        R.push((R.ebx >>> 0)); // 40151f: push ebx
        R.push((R.esi >>> 0)); // 401520: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 401521: call 0x68a1c0
        R.push(0x80); // 401526: push 0x80
        R.push(0x3); // 40152b: push 3
        R.push(0x2); // 40152d: push 2
        R.push(0x2); // 40152f: push 2
        R.push((R.ebx >>> 0)); // 401531: push ebx
        R.push(0x1); // 401532: push 1
        R.push((R.esi >>> 0)); // 401534: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 401535: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40153a: add esp, 0x54
        R.push(0x80); // 40153d: push 0x80
        R.push(0x3); // 401542: push 3
        R.push(0x2); // 401544: push 2
        R.push(0x3); // 401546: push 3
        R.push(0x1); // 401548: push 1
        R.push(0x1); // 40154a: push 1
        R.push((R.esi >>> 0)); // 40154c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 40154d: call 0x68a1c0
        R.push(0x80); // 401552: push 0x80
        R.push(0x3); // 401557: push 3
        R.push(0x2); // 401559: push 2
        R.push((R.ebx >>> 0)); // 40155b: push ebx
        R.push((R.ebx >>> 0)); // 40155c: push ebx
        R.push(0x2); // 40155d: push 2
        R.push((R.esi >>> 0)); // 40155f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 401560: call 0x68a1c0
        R.push(0x40); // 401565: push 0x40
        R.push(0x3); // 401567: push 3
        R.push(0x2); // 401569: push 2
        R.push((R.ebx >>> 0)); // 40156b: push ebx
        R.push(0x1); // 40156c: push 1
        R.push(0x2); // 40156e: push 2
        R.push((R.esi >>> 0)); // 401570: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 401571: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 401576: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 401579: mov eax, esi
        R.edi = (R.pop()) | 0; // 40157b: pop edi
        R.esi = (R.pop()) | 0; // 40157c: pop esi
        R.ebx = (R.pop()) | 0; // 40157d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40157e: add esp, 0x200
        return R.ret(4); // 401584: ret 0x10
      case 0x401587:
        R.push(0x80); // 401587: push 0x80
        R.push(0x3); // 40158c: push 3
        R.push(0x2); // 40158e: push 2
        R.push((R.ebx >>> 0)); // 401590: push ebx
        R.push((R.ebx >>> 0)); // 401591: push ebx
        R.push((R.ebx >>> 0)); // 401592: push ebx
        R.push((R.esi >>> 0)); // 401593: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 401594: call 0x68a1c0
        R.push(0x80); // 401599: push 0x80
        R.push(0x3); // 40159e: push 3
        R.push(0x2); // 4015a0: push 2
        R.push(0x1); // 4015a2: push 1
        R.push(0x1); // 4015a4: push 1
        R.push((R.ebx >>> 0)); // 4015a6: push ebx
        R.push((R.esi >>> 0)); // 4015a7: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 4015a8: call 0x68a1c0
        R.push(0x80); // 4015ad: push 0x80
        R.push(0x3); // 4015b2: push 3
        R.push(0x1); // 4015b4: push 1
        R.push(0x4); // 4015b6: push 4
        R.push((R.ebx >>> 0)); // 4015b8: push ebx
        R.push(0x1); // 4015b9: push 1
        R.push((R.esi >>> 0)); // 4015bb: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 4015bc: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 4015c1: add esp, 0x54
        R.push(0x80); // 4015c4: push 0x80
        R.push(0x3); // 4015c9: push 3
        R.push(0x2); // 4015cb: push 2
        R.push(0x4); // 4015cd: push 4
        R.push(0x1); // 4015cf: push 1
        R.push(0x1); // 4015d1: push 1
        R.push((R.esi >>> 0)); // 4015d3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 4015d4: call 0x68a1c0
        R.push(0x40); // 4015d9: push 0x40
        R.push(0x3); // 4015db: push 3
        R.push(0x1); // 4015dd: push 1
        R.push(0x1); // 4015df: push 1
        R.push((R.ebx >>> 0)); // 4015e1: push ebx
        R.push(0x2); // 4015e2: push 2
        R.push((R.esi >>> 0)); // 4015e4: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 4015e5: call 0x68a1c0
        R.push(0x80); // 4015ea: push 0x80
        R.push(0x3); // 4015ef: push 3
        R.push(0x1); // 4015f1: push 1
        R.push(0x1); // 4015f3: push 1
        R.push(0x1); // 4015f5: push 1
        R.push(0x2); // 4015f7: push 2
        R.push((R.esi >>> 0)); // 4015f9: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 4015fa: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 4015ff: add esp, 0x54
        pc = 0x401602; continue;
      case 0x401602:
        R.eax = ((R.esi >>> 0)) | 0; // 401602: mov eax, esi
        R.edi = (R.pop()) | 0; // 401604: pop edi
        R.esi = (R.pop()) | 0; // 401605: pop esi
        R.ebx = (R.pop()) | 0; // 401606: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 401607: add esp, 0x200
        return R.ret(4); // 40160d: ret 0x10
      case 0x401610:
        if (!R.zf) { pc = 0x4016aa; continue; } // 401610: jne 0x4016aa
        pc = 0x401616; continue;
      case 0x401616:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 401616: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 40161d: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 40161f: cmp eax, ebx
        if (R.zf) { pc = 0x401625; continue; } // 401621: je 0x401625
        pc = 0x401623; continue;
      case 0x401623:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 401623: mov dword ptr [eax], ebx
        pc = 0x401625; continue;
      case 0x401625:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 401625: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 40162c: mov edx, dword ptr [esp + 0x218]
        R.push(0x1a0); // 401633: push 0x1a0
        R.m.w16(((R.ecx) | 0) >>> 0, 0x4); // 401638: mov word ptr [ecx], 4
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40163d: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 401640: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 401645: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 401647: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 40164a: cmp esi, ebx
        if (!R.zf) { pc = 0x4016b8; continue; } // 40164c: jne 0x4016b8
        pc = 0x40164e; continue;
      case 0x40164e:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 40164e: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 401655: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 401659: push eax
        R.push((R.ecx >>> 0)); // 40165a: push ecx
        R.push((R.ebx >>> 0)); // 40165b: push ebx
        R.push((R.ebx >>> 0)); // 40165c: push ebx
        R.push(0x9870f8); // 40165d: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 401662: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 401667: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 40166a: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 401671: lea eax, [esp + 0xc]
        R.push(0xe0); // 401675: push 0xe0
        R.push((R.edx >>> 0)); // 40167a: push edx
        pc = 0x40167b; continue;
      case 0x40167b:
        R.push((R.eax >>> 0)); // 40167b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 40167c: call 0x90d130
        R.push((R.eax >>> 0)); // 401681: push eax
        R.push(0x9870e8); // 401682: push 0x9870e8
        R.push(0xae24d0); // 401687: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 40168c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 401691: push ebx
        R.push(0xae24d0); // 401692: push 0xae24d0
        R.push(0x9870e0); // 401697: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 40169c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4016a1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4016a4: mov dword ptr [0xb67a34], ebx
        pc = 0x4016aa; continue;
      case 0x4016aa:
        R.edi = (R.pop()) | 0; // 4016aa: pop edi
        R.esi = (R.pop()) | 0; // 4016ab: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4016ac: xor eax, eax
        R.ebx = (R.pop()) | 0; // 4016ae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4016af: add esp, 0x200
        return R.ret(4); // 4016b5: ret 0x10
      case 0x4016b8:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4016b8: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 4016bc: push ecx
        R.push(0x2); // 4016bd: push 2
        R.push((R.ebx >>> 0)); // 4016bf: push ebx
        R.push(0x1); // 4016c0: push 1
        R.push(0x12); // 4016c2: push 0x12
        R.push((R.ebx >>> 0)); // 4016c4: push ebx
        R.push((R.esi >>> 0)); // 4016c5: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 4016c6: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4016cb: movsx edx, word ptr [edi + 0x40]
        R.push(0x1); // 4016cf: push 1
        R.push((R.edx >>> 0)); // 4016d1: push edx
        R.push(0x1); // 4016d2: push 1
        R.push(0x5); // 4016d4: push 5
        R.push((R.ebx >>> 0)); // 4016d6: push ebx
        R.push(0x1); // 4016d7: push 1
        R.push(0x15); // 4016d9: push 0x15
        R.push((R.ebx >>> 0)); // 4016db: push ebx
        R.push((R.esi >>> 0)); // 4016dc: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 4016dd: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 4016e2: add esp, 0x40
        R.push(0x80); // 4016e5: push 0x80
        R.push(0x3); // 4016ea: push 3
        R.push(0x2); // 4016ec: push 2
        R.push(0x4); // 4016ee: push 4
        R.push((R.ebx >>> 0)); // 4016f0: push ebx
        R.push((R.ebx >>> 0)); // 4016f1: push ebx
        R.push((R.esi >>> 0)); // 4016f2: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 4016f3: call 0x521f10
        R.push(0x4); // 4016f8: push 4
        R.push(0x3); // 4016fa: push 3
        R.push(0x1); // 4016fc: push 1
        R.push(0x5); // 4016fe: push 5
        R.push(0x1); // 401700: push 1
        R.push((R.ebx >>> 0)); // 401702: push ebx
        R.push((R.esi >>> 0)); // 401703: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 401704: call 0x521f10
        R.push(0x40); // 401709: push 0x40
        R.push(0x3); // 40170b: push 3
        R.push(0x2); // 40170d: push 2
        R.push(0x5); // 40170f: push 5
        R.push(0x2); // 401711: push 2
        R.push((R.ebx >>> 0)); // 401713: push ebx
        R.push((R.esi >>> 0)); // 401714: push esi
        R.call(0x521f10, { n: 21, thisEcx: false, calleeClean: false }); // 401715: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40171a: add esp, 0x54
        R.push(0x40); // 40171d: push 0x40
        R.push(0x3); // 40171f: push 3
        R.push(0x1); // 401721: push 1
        R.push(0x6); // 401723: push 6
        R.push(0x3); // 401725: push 3
        R.push((R.ebx >>> 0)); // 401727: push ebx
        R.push((R.esi >>> 0)); // 401728: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 401729: call 0x521f10
        R.push((R.ebx >>> 0)); // 40172e: push ebx
        R.push(0xffffffff); // 40172f: push -1
        R.push(0xffffffff); // 401731: push -1
        R.push(0xffffffff); // 401733: push -1
        R.push(0x4); // 401735: push 4
        R.push((R.ebx >>> 0)); // 401737: push ebx
        R.push((R.esi >>> 0)); // 401738: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 401739: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x78); // 40173e: mov word ptr [esi + 7], 0x78
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 401744: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 401748: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x303); // 40174c: mov word ptr [esi + 0xd], 0x303
        R.eax = (0x8) | 0; // 401752: mov eax, 8
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 401757: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 40175b: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x4); // 40175f: mov word ptr [esi + 0x1a], 4
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 401765: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 401769: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40176d: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401771: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 401774: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401778: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 40177b: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 40177e: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 401781: mov dword ptr [esi + 0x64], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 401784: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 401788: push eax
        R.push((R.ebx >>> 0)); // 401789: push ebx
        R.push((R.ebx >>> 0)); // 40178a: push ebx
        R.push(0x1); // 40178b: push 1
        R.push(0x17); // 40178d: push 0x17
        R.push(0x1); // 40178f: push 1
        R.push((R.esi >>> 0)); // 401791: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 401792: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 401797: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 40179b: add esp, 0x54
        R.push(0x1); // 40179e: push 1
        R.push((R.ecx >>> 0)); // 4017a0: push ecx
        R.push(0x1); // 4017a1: push 1
        R.push(0x2); // 4017a3: push 2
        R.push((R.ebx >>> 0)); // 4017a5: push ebx
        R.push(0x1); // 4017a6: push 1
        R.push(0x19); // 4017a8: push 0x19
        R.push(0x1); // 4017aa: push 1
        R.push((R.esi >>> 0)); // 4017ac: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 4017ad: call 0x521eb0
        R.push(0x4); // 4017b2: push 4
        R.push(0x3); // 4017b4: push 3
        R.push(0x1); // 4017b6: push 1
        R.push(0x2); // 4017b8: push 2
        R.push((R.ebx >>> 0)); // 4017ba: push ebx
        R.push(0x1); // 4017bb: push 1
        R.push((R.esi >>> 0)); // 4017bd: push esi
        R.call(0x521f10, { n: 16, thisEcx: false, calleeClean: false }); // 4017be: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 4017c3: add esp, 0x40
        R.push(0x80); // 4017c6: push 0x80
        R.push(0x3); // 4017cb: push 3
        R.push(0x2); // 4017cd: push 2
        R.push(0x2); // 4017cf: push 2
        R.push(0x1); // 4017d1: push 1
        R.push(0x1); // 4017d3: push 1
        R.push((R.esi >>> 0)); // 4017d5: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 4017d6: call 0x521f10
        R.push((R.ebx >>> 0)); // 4017db: push ebx
        R.push(0xffffffff); // 4017dc: push -1
        R.push(0xffffffff); // 4017de: push -1
        R.push(0xffffffff); // 4017e0: push -1
        R.push(0x2); // 4017e2: push 2
        R.push(0x1); // 4017e4: push 1
        R.push((R.esi >>> 0)); // 4017e6: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 4017e7: call 0x521f10
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x82); // 4017ec: mov word ptr [esi + 0x6f], 0x82
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 4017f2: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4017f8: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x303); // 4017fc: mov word ptr [esi + 0x75], 0x303
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 401802: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x4); // 401806: mov word ptr [esi + 0x80], 4
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0x2); // 40180f: mov word ptr [esi + 0x82], 2
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 401818: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40181f: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 401823: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40182a: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 401830: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401837: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 40183d: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 401843: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 401849: mov dword ptr [esi + 0xcc], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40184f: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 401853: push edx
        R.push(0x3); // 401854: push 3
        R.push((R.ebx >>> 0)); // 401856: push ebx
        R.push(0x1); // 401857: push 1
        R.push(0x1a); // 401859: push 0x1a
        R.push(0x2); // 40185b: push 2
        R.push((R.esi >>> 0)); // 40185d: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 40185e: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 401863: movsx eax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 401867: add esp, 0x54
        R.push(0x4); // 40186a: push 4
        R.push((R.eax >>> 0)); // 40186c: push eax
        R.push(0x1); // 40186d: push 1
        R.push(0x5); // 40186f: push 5
        R.push((R.ebx >>> 0)); // 401871: push ebx
        R.push(0x1); // 401872: push 1
        R.push(0x1c); // 401874: push 0x1c
        R.push(0x2); // 401876: push 2
        R.push((R.esi >>> 0)); // 401878: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 401879: call 0x521eb0
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x96); // 40187e: mov word ptr [esi + 0xd7], 0x96
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 401887: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 401890: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x203); // 401897: mov word ptr [esi + 0xdd], 0x203
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0xa); // 4018a0: mov byte ptr [esi + 0xe7], 0xa
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x2); // 4018a7: mov word ptr [esi + 0xe8], 2
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x1); // 4018b0: mov word ptr [esi + 0xea], 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4018b9: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4018c0: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4018c7: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4018ce: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 4018d4: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4018db: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 4018e1: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 4018e7: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 4018ed: mov dword ptr [esi + 0x134], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4018f3: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 4018f7: push ecx
        R.push(0x3); // 4018f8: push 3
        R.push((R.ebx >>> 0)); // 4018fa: push ebx
        R.push(0x1); // 4018fb: push 1
        R.push(0x1a); // 4018fd: push 0x1a
        R.push(0x3); // 4018ff: push 3
        R.push((R.esi >>> 0)); // 401901: push esi
        R.call(0x521e60, { n: 16, thisEcx: false, calleeClean: false }); // 401902: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 401907: movsx edx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 40190b: add esp, 0x40
        R.push(0x40); // 40190e: push 0x40
        R.push((R.edx >>> 0)); // 401910: push edx
        R.push(0x2); // 401911: push 2
        R.push(0x4); // 401913: push 4
        R.push((R.ebx >>> 0)); // 401915: push ebx
        R.push(0x1); // 401916: push 1
        R.push(0x1b); // 401918: push 0x1b
        R.push(0x3); // 40191a: push 3
        R.push((R.esi >>> 0)); // 40191c: push esi
        R.call(0x521eb0, { n: 9, thisEcx: false, calleeClean: false }); // 40191d: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 401922: add esp, 0x24
        R.m.w16(((R.esi + 0x13f) | 0) >>> 0, 0x8c); // 401925: mov word ptr [esi + 0x13f], 0x8c
        R.m.w16(((R.esi + 0x141) | 0) >>> 0, 0x3); // 40192e: mov word ptr [esi + 0x141], 3
        R.m.w16(((R.esi + 0x143) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 401937: mov word ptr [esi + 0x143], bx
        R.m.w16(((R.esi + 0x145) | 0) >>> 0, 0x203); // 40193e: mov word ptr [esi + 0x145], 0x203
        R.m.w8(((R.esi + 0x14f) | 0) >>> 0, 0xa); // 401947: mov byte ptr [esi + 0x14f], 0xa
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, 0x2); // 40194e: mov word ptr [esi + 0x150], 2
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, 0x1); // 401957: mov word ptr [esi + 0x152], 1
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 401960: mov word ptr [esi + 0x154], bx
        R.m.w16(((R.esi + 0x147) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 401967: mov word ptr [esi + 0x147], bx
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40196e: mov word ptr [esi + 0x156], bx
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401975: mov byte ptr [esi + 0x158], bl
        R.m.w8(((R.esi + 0x159) | 0) >>> 0, 0x1); // 40197b: mov byte ptr [esi + 0x159], 1
        R.m.w8(((R.esi + 0x15a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 401982: mov byte ptr [esi + 0x15a], bl
        R.m.w32(((R.esi + 0x194) | 0) >>> 0, (R.ebx >>> 0)); // 401988: mov dword ptr [esi + 0x194], ebx
        R.m.w32(((R.esi + 0x198) | 0) >>> 0, (R.ebx >>> 0)); // 40198e: mov dword ptr [esi + 0x198], ebx
        R.m.w32(((R.esi + 0x19c) | 0) >>> 0, (R.ebx >>> 0)); // 401994: mov dword ptr [esi + 0x19c], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 40199a: mov eax, esi
        R.edi = (R.pop()) | 0; // 40199c: pop edi
        R.esi = (R.pop()) | 0; // 40199d: pop esi
        R.ebx = (R.pop()) | 0; // 40199e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40199f: add esp, 0x200
        return R.ret(4); // 4019a5: ret 0x10
      default: throw new Error(`f_4012e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
