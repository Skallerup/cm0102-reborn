// 0x8025e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 77ac30=3tc, 84cbc0=3tc, 84ccc0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8025e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8025e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8025e0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8025e0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 8025e6: push ebx
        R.push((R.ebp >>> 0)); // 8025e7: push ebp
        R.push((R.esi >>> 0)); // 8025e8: push esi
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8025e9: mov esi, dword ptr [esp + 0x210]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8025f0: mov ebx, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8025f2: xor ebp, ebp
        R.m.w8(((R.esi) | 0) >>> 0, 0xff); // 8025f4: mov byte ptr [esi], 0xff
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 8025f7: movsx eax, word ptr [ebx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8025fe: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 802601: shl eax, 8
        R.sub(R.m.u16(((R.eax + R.ebx + 0x7d4) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 802604: cmp word ptr [eax + ebx + 0x7d4], bp
        if (!R.zf) { pc = 0x802655; continue; } // 80260c: jne 0x802655
        pc = 0x80260e; continue;
      case 0x80260e:
        R.ecx = (R.m.u32(((0xdd7eec) | 0) >>> 0)) | 0; // 80260e: mov ecx, dword ptr [0xdd7eec]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 802614: cmp ecx, ebp
        if (R.zf) { pc = 0x8029de; continue; } // 802616: je 0x8029de
        pc = 0x80261c; continue;
      case 0x80261c:
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 80261c: mov edx, dword ptr [esp + 0x21c]
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 802623: mov eax, dword ptr [esp + 0x218]
        R.push((R.edx >>> 0)); // 80262a: push edx
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 80262b: mov edx, dword ptr [esp + 0x218]
        R.push((R.eax >>> 0)); // 802632: push eax
        R.push((R.edx >>> 0)); // 802633: push edx
        R.call(0x84cbc0, { n: 3, thisEcx: true, calleeClean: true }); // 802634: call 0x84cbc0
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 802639: mov byte ptr [esi], al
        R.ecx = (R.m.u32(((0xdd7eec) | 0) >>> 0)) | 0; // 80263b: mov ecx, dword ptr [0xdd7eec]
        R.push(0x64); // 802641: push 0x64
        R.push((R.eax >>> 0)); // 802643: push eax
        R.call(0x84ccc0, { n: 2, thisEcx: true, calleeClean: true }); // 802644: call 0x84ccc0
        R.esi = (R.pop()) | 0; // 802649: pop esi
        R.ebp = (R.pop()) | 0; // 80264a: pop ebp
        R.ebx = (R.pop()) | 0; // 80264b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 80264c: add esp, 0x200
        return R.ret(4); // 802652: ret 0x10
      case 0x802655:
        R.eax = ((R.ebp >>> 0)) | 0; // 802655: mov eax, ebp
        R.m.w32(((R.ebx + 0x3802) | 0) >>> 0, (R.ebp >>> 0)); // 802657: mov dword ptr [ebx + 0x3802], ebp
        R.edx = (R.m.u32(((R.ebx + 0x3806) | 0) >>> 0)) | 0; // 80265d: mov edx, dword ptr [ebx + 0x3806]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 802663: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 802666: cmp ecx, edx
        if (R.cBE) { pc = 0x8026c8; continue; } // 802668: jbe 0x8026c8
        pc = 0x80266a; continue;
      case 0x80266a:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 80266a: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 80266e: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 802675: push edx
        R.push((R.eax >>> 0)); // 802676: push eax
        R.push((R.ebp >>> 0)); // 802677: push ebp
        R.push((R.ebp >>> 0)); // 802678: push ebp
        R.push(0x9c3734); // 802679: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 80267e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 802683: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 802686: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 80268a: lea edx, [esp + 0x10c]
        R.push(0x85); // 802691: push 0x85
        R.push((R.ecx >>> 0)); // 802696: push ecx
        R.push((R.edx >>> 0)); // 802697: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 802698: call 0x90d130
        R.push((R.eax >>> 0)); // 80269d: push eax
        R.push(0x9870e8); // 80269e: push 0x9870e8
        R.push(0xae24d0); // 8026a3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8026a8: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8026ad: push ebp
        R.push(0xae24d0); // 8026ae: push 0xae24d0
        R.push(0x9870e0); // 8026b3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8026b8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8026bd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8026c0: mov dword ptr [0xb67a34], ebp
        pc = 0x8026df; continue; // 8026c6: jmp 0x8026df
      case 0x8026c8:
        R.ecx = (R.m.u32(((R.ebx + 0x37fe) | 0) >>> 0)) | 0; // 8026c8: mov ecx, dword ptr [ebx + 0x37fe]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, 0xa); // 8026ce: mov byte ptr [eax + ecx], 0xa
        R.eax = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 8026d2: mov eax, dword ptr [ebx + 0x3802]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8026d8: inc eax
        R.m.w32(((R.ebx + 0x3802) | 0) >>> 0, (R.eax >>> 0)); // 8026d9: mov dword ptr [ebx + 0x3802], eax
        pc = 0x8026df; continue;
      case 0x8026df:
        R.eax = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 8026df: mov eax, dword ptr [ebx + 0x3802]
        R.ecx = (R.m.u32(((R.ebx + 0x3806) | 0) >>> 0)) | 0; // 8026e5: mov ecx, dword ptr [ebx + 0x3806]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 8026eb: lea edx, [eax + 4]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8026ee: cmp edx, ecx
        if (R.cBE) { pc = 0x802750; continue; } // 8026f0: jbe 0x802750
        pc = 0x8026f2; continue;
      case 0x8026f2:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 8026f2: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8026f9: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8026fd: push eax
        R.push((R.ecx >>> 0)); // 8026fe: push ecx
        R.push((R.ebp >>> 0)); // 8026ff: push ebp
        R.push((R.ebp >>> 0)); // 802700: push ebp
        R.push(0x9c3734); // 802701: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 802706: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 80270b: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 80270e: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 802715: lea eax, [esp + 0xc]
        R.push(0x89); // 802719: push 0x89
        R.push((R.edx >>> 0)); // 80271e: push edx
        R.push((R.eax >>> 0)); // 80271f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 802720: call 0x90d130
        R.push((R.eax >>> 0)); // 802725: push eax
        R.push(0x9870e8); // 802726: push 0x9870e8
        R.push(0xae24d0); // 80272b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 802730: call 0x944c9f
        R.push((R.ebp >>> 0)); // 802735: push ebp
        R.push(0xae24d0); // 802736: push 0xae24d0
        R.push(0x9870e0); // 80273b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 802740: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 802745: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 802748: mov dword ptr [0xb67a34], ebp
        pc = 0x802768; continue; // 80274e: jmp 0x802768
      case 0x802750:
        R.ecx = (R.m.u32(((R.ebx + 0x37fe) | 0) >>> 0)) | 0; // 802750: mov ecx, dword ptr [ebx + 0x37fe]
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 802756: mov dword ptr [eax + ecx], esi
        R.eax = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 802759: mov eax, dword ptr [ebx + 0x3802]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 80275f: add eax, 4
        R.m.w32(((R.ebx + 0x3802) | 0) >>> 0, (R.eax >>> 0)); // 802762: mov dword ptr [ebx + 0x3802], eax
        pc = 0x802768; continue;
      case 0x802768:
        R.eax = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 802768: mov eax, dword ptr [ebx + 0x3802]
        R.ecx = (R.m.u32(((R.ebx + 0x3806) | 0) >>> 0)) | 0; // 80276e: mov ecx, dword ptr [ebx + 0x3806]
        R.edx = (((R.eax + 0x1) | 0)) | 0; // 802774: lea edx, [eax + 1]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 802777: cmp edx, ecx
        if (R.cBE) { pc = 0x8027d9; continue; } // 802779: jbe 0x8027d9
        pc = 0x80277b; continue;
      case 0x80277b:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 80277b: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 802782: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 802786: push eax
        R.push((R.ecx >>> 0)); // 802787: push ecx
        R.push((R.ebp >>> 0)); // 802788: push ebp
        R.push((R.ebp >>> 0)); // 802789: push ebp
        R.push(0x9c3734); // 80278a: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 80278f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 802794: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 802797: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 80279e: lea eax, [esp + 0xc]
        R.push(0x85); // 8027a2: push 0x85
        R.push((R.edx >>> 0)); // 8027a7: push edx
        R.push((R.eax >>> 0)); // 8027a8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8027a9: call 0x90d130
        R.push((R.eax >>> 0)); // 8027ae: push eax
        R.push(0x9870e8); // 8027af: push 0x9870e8
        R.push(0xae24d0); // 8027b4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8027b9: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8027be: push ebp
        R.push(0xae24d0); // 8027bf: push 0xae24d0
        R.push(0x9870e0); // 8027c4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8027c9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8027ce: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8027d1: mov dword ptr [0xb67a34], ebp
        pc = 0x8027f6; continue; // 8027d7: jmp 0x8027f6
      case 0x8027d9:
        R.ecx = (R.m.u32(((R.ebx + 0x37fe) | 0) >>> 0)) | 0; // 8027d9: mov ecx, dword ptr [ebx + 0x37fe]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8027df: mov dl, byte ptr [esp + 0x214]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8027e6: mov byte ptr [ecx + eax], dl
        R.eax = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 8027e9: mov eax, dword ptr [ebx + 0x3802]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8027ef: inc eax
        R.m.w32(((R.ebx + 0x3802) | 0) >>> 0, (R.eax >>> 0)); // 8027f0: mov dword ptr [ebx + 0x3802], eax
        pc = 0x8027f6; continue;
      case 0x8027f6:
        R.eax = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 8027f6: mov eax, dword ptr [ebx + 0x3802]
        R.edx = (R.m.u32(((R.ebx + 0x3806) | 0) >>> 0)) | 0; // 8027fc: mov edx, dword ptr [ebx + 0x3806]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 802802: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 802805: cmp ecx, edx
        if (R.cBE) { pc = 0x802867; continue; } // 802807: jbe 0x802867
        pc = 0x802809; continue;
      case 0x802809:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 802809: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 802810: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 802814: push edx
        R.push((R.eax >>> 0)); // 802815: push eax
        R.push((R.ebp >>> 0)); // 802816: push ebp
        R.push((R.ebp >>> 0)); // 802817: push ebp
        R.push(0x9c3734); // 802818: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 80281d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 802822: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 802825: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 80282c: lea edx, [esp + 0xc]
        R.push(0x85); // 802830: push 0x85
        R.push((R.ecx >>> 0)); // 802835: push ecx
        R.push((R.edx >>> 0)); // 802836: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 802837: call 0x90d130
        R.push((R.eax >>> 0)); // 80283c: push eax
        R.push(0x9870e8); // 80283d: push 0x9870e8
        R.push(0xae24d0); // 802842: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 802847: call 0x944c9f
        R.push((R.ebp >>> 0)); // 80284c: push ebp
        R.push(0xae24d0); // 80284d: push 0xae24d0
        R.push(0x9870e0); // 802852: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 802857: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 80285c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 80285f: mov dword ptr [0xb67a34], ebp
        pc = 0x802884; continue; // 802865: jmp 0x802884
      case 0x802867:
        R.ecx = (R.m.u32(((R.ebx + 0x37fe) | 0) >>> 0)) | 0; // 802867: mov ecx, dword ptr [ebx + 0x37fe]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 80286d: mov dl, byte ptr [esp + 0x21c]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 802874: mov byte ptr [eax + ecx], dl
        R.eax = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 802877: mov eax, dword ptr [ebx + 0x3802]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 80287d: inc eax
        R.m.w32(((R.ebx + 0x3802) | 0) >>> 0, (R.eax >>> 0)); // 80287e: mov dword ptr [ebx + 0x3802], eax
        pc = 0x802884; continue;
      case 0x802884:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 802884: mov esi, dword ptr [esp + 0x218]
        R.push((R.edi >>> 0)); // 80288b: push edi
        R.edi = ((R.esi >>> 0)) | 0; // 80288c: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 80288e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 802891: xor eax, eax
        R.edx = (R.m.u32(((R.ebx + 0x3806) | 0) >>> 0)) | 0; // 802893: mov edx, dword ptr [ebx + 0x3806]
        R.str('repne scasb'); // 802899: repne scasb al, byte ptr es:[edi]
        R.eax = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 80289b: mov eax, dword ptr [ebx + 0x3802]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 8028a1: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8028a3: dec ecx
        R.edi = ((R.ecx >>> 0)) | 0; // 8028a4: mov edi, ecx
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 8028a6: lea ecx, [eax + 2]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8028a9: inc edi
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8028aa: cmp ecx, edx
        if (R.cBE) { pc = 0x80290c; continue; } // 8028ac: jbe 0x80290c
        pc = 0x8028ae; continue;
      case 0x8028ae:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 8028ae: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8028b5: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8028b9: push edx
        R.push((R.eax >>> 0)); // 8028ba: push eax
        R.push((R.ebp >>> 0)); // 8028bb: push ebp
        R.push((R.ebp >>> 0)); // 8028bc: push ebp
        R.push(0x9c3734); // 8028bd: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8028c2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8028c7: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 8028ca: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8028d1: lea edx, [esp + 0x10]
        R.push(0x86); // 8028d5: push 0x86
        R.push((R.ecx >>> 0)); // 8028da: push ecx
        R.push((R.edx >>> 0)); // 8028db: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8028dc: call 0x90d130
        R.push((R.eax >>> 0)); // 8028e1: push eax
        R.push(0x9870e8); // 8028e2: push 0x9870e8
        R.push(0xae24d0); // 8028e7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8028ec: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8028f1: push ebp
        R.push(0xae24d0); // 8028f2: push 0xae24d0
        R.push(0x9870e0); // 8028f7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8028fc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 802901: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 802904: mov dword ptr [0xb67a34], ebp
        pc = 0x802925; continue; // 80290a: jmp 0x802925
      case 0x80290c:
        R.ecx = (R.m.u32(((R.ebx + 0x37fe) | 0) >>> 0)) | 0; // 80290c: mov ecx, dword ptr [ebx + 0x37fe]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 802912: mov word ptr [eax + ecx], di
        R.eax = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 802916: mov eax, dword ptr [ebx + 0x3802]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 80291c: add eax, 2
        R.m.w32(((R.ebx + 0x3802) | 0) >>> 0, (R.eax >>> 0)); // 80291f: mov dword ptr [ebx + 0x3802], eax
        pc = 0x802925; continue;
      case 0x802925:
        R.edx = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 802925: mov edx, dword ptr [ebx + 0x3802]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 80292b: movsx eax, di
        R.edi = (R.m.u32(((R.ebx + 0x37fe) | 0) >>> 0)) | 0; // 80292e: mov edi, dword ptr [ebx + 0x37fe]
        R.ecx = ((R.eax >>> 0)) | 0; // 802934: mov ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 802936: add edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 802938: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 80293a: shr ecx, 2
        R.str('rep movsd'); // 80293d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 80293f: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 802941: and ecx, 3
        R.str('rep movsb'); // 802944: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0x3802) | 0) >>> 0)) | 0; // 802946: mov ecx, dword ptr [ebx + 0x3802]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 80294c: add ecx, eax
        R.m.w32(((R.ebx + 0x3802) | 0) >>> 0, (R.ecx >>> 0)); // 80294e: mov dword ptr [ebx + 0x3802], ecx
        R.edx = (R.m.u32(((R.ebx + 0x37fe) | 0) >>> 0)) | 0; // 802954: mov edx, dword ptr [ebx + 0x37fe]
        R.eax = (((R.m.u16(((R.ebx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 80295a: movsx eax, word ptr [ebx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 802961: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 802964: shl eax, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ebx + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 802967: mov ax, word ptr [eax + ebx + 0x7d4]
        R.push((R.eax >>> 0)); // 80296f: push eax
        R.push((R.ecx >>> 0)); // 802970: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x3840) | 0) >>> 0)) | 0; // 802971: mov ecx, dword ptr [ebx + 0x3840]
        R.push((R.edx >>> 0)); // 802977: push edx
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 802978: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 80297d: test eax, eax
        R.edi = (R.pop()) | 0; // 80297f: pop edi
        if (!R.zf) { pc = 0x8029de; continue; } // 802980: jne 0x8029de
        pc = 0x802982; continue;
      case 0x802982:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 802982: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 802989: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 80298d: push ecx
        R.push((R.edx >>> 0)); // 80298e: push edx
        R.push((R.ebp >>> 0)); // 80298f: push ebp
        R.push((R.ebp >>> 0)); // 802990: push ebp
        R.push(0xa7ddbc); // 802991: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 802996: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 80299b: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 80299e: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8029a5: lea ecx, [esp + 0xc]
        R.push(0xbb0); // 8029a9: push 0xbb0
        R.push((R.eax >>> 0)); // 8029ae: push eax
        R.push((R.ecx >>> 0)); // 8029af: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8029b0: call 0x90d130
        R.push((R.eax >>> 0)); // 8029b5: push eax
        R.push(0x9870e8); // 8029b6: push 0x9870e8
        R.push(0xae24d0); // 8029bb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8029c0: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8029c5: push ebp
        R.push(0xae24d0); // 8029c6: push 0xae24d0
        R.push(0x9870e0); // 8029cb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8029d0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8029d5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8029d8: mov dword ptr [0xb67a34], ebp
        pc = 0x8029de; continue;
      case 0x8029de:
        R.esi = (R.pop()) | 0; // 8029de: pop esi
        R.ebp = (R.pop()) | 0; // 8029df: pop ebp
        R.ebx = (R.pop()) | 0; // 8029e0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8029e1: add esp, 0x200
        return R.ret(4); // 8029e7: ret 0x10
      default: throw new Error(`f_8025e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
