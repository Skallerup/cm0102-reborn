// 0x9025c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9025c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9025c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9025c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9025c0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 9025c4: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 9025ca: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 9025cc: push ebx
        R.push((R.ebp >>> 0)); // 9025cd: push ebp
        R.push((R.esi >>> 0)); // 9025ce: push esi
        R.push((R.edi >>> 0)); // 9025cf: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 9025d0: mov ebp, ecx
        if (!R.zf) { pc = 0x90266e; continue; } // 9025d2: jne 0x90266e
        pc = 0x9025d8; continue;
      case 0x9025d8:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 9025d8: mov eax, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9025df: xor ebx, ebx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 9025e1: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9025e3: cmp eax, ebx
        if (R.zf) { pc = 0x9025e9; continue; } // 9025e5: je 0x9025e9
        pc = 0x9025e7; continue;
      case 0x9025e7:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 9025e7: mov dword ptr [eax], ebx
        pc = 0x9025e9; continue;
      case 0x9025e9:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 9025e9: mov eax, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9025f0: mov ecx, dword ptr [esp + 0x21c]
        R.push(0x3a8); // 9025f7: push 0x3a8
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 9025fc: mov word ptr [eax], 9
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902601: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 902604: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 902609: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90260b: add esp, 4
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 90260e: cmp edi, ebx
        if (!R.zf) { pc = 0x90267d; continue; } // 902610: jne 0x90267d
        pc = 0x902612; continue;
      case 0x902612:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 902612: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 902616: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 90261d: push edx
        R.push((R.eax >>> 0)); // 90261e: push eax
        R.push((R.ebx >>> 0)); // 90261f: push ebx
        R.push((R.ebx >>> 0)); // 902620: push ebx
        R.push(0xaa19e0); // 902621: push 0xaa19e0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 902626: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90262b: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 90262e: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 902632: lea edx, [esp + 0x110]
        R.push(0xe0); // 902639: push 0xe0
        R.push((R.ecx >>> 0)); // 90263e: push ecx
        R.push((R.edx >>> 0)); // 90263f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 902640: call 0x90d130
        R.push((R.eax >>> 0)); // 902645: push eax
        R.push(0x9870e8); // 902646: push 0x9870e8
        R.push(0xae24d0); // 90264b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 902650: call 0x944c9f
        R.push((R.ebx >>> 0)); // 902655: push ebx
        R.push(0xae24d0); // 902656: push 0xae24d0
        R.push(0x9870e0); // 90265b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 902660: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 902665: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 902668: mov dword ptr [0xb67a34], ebx
        pc = 0x90266e; continue;
      case 0x90266e:
        R.edi = (R.pop()) | 0; // 90266e: pop edi
        R.esi = (R.pop()) | 0; // 90266f: pop esi
        R.ebp = (R.pop()) | 0; // 902670: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 902671: xor eax, eax
        R.ebx = (R.pop()) | 0; // 902673: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 902674: add esp, 0x200
        return R.ret(4); // 90267a: ret 0x10
      case 0x90267d:
        R.sub(R.m.u8(((R.ebp + 0xb2) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90267d: cmp byte ptr [ebp + 0xb2], bl
        if (R.cLE) { pc = 0x90271c; continue; } // 902683: jle 0x90271c
        pc = 0x902689; continue;
      case 0x902689:
        R.eax = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 902689: movsx eax, word ptr [ebp + 0x40]
        R.push((R.eax >>> 0)); // 90268d: push eax
        R.push(0x2); // 90268e: push 2
        R.push((R.ebx >>> 0)); // 902690: push ebx
        R.push(0x5); // 902691: push 5
        R.push(0x1c); // 902693: push 0x1c
        R.push((R.ebx >>> 0)); // 902695: push ebx
        R.push((R.edi >>> 0)); // 902696: push edi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 902697: call 0x521e60
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90269c: movsx ecx, word ptr [ebp + 0x40]
        R.push((R.ebx >>> 0)); // 9026a0: push ebx
        R.push((R.ecx >>> 0)); // 9026a1: push ecx
        R.push(0x2); // 9026a2: push 2
        R.push(0x3); // 9026a4: push 3
        R.push((R.ebx >>> 0)); // 9026a6: push ebx
        R.push(0x6); // 9026a7: push 6
        R.push(0x6); // 9026a9: push 6
        R.push((R.ebx >>> 0)); // 9026ab: push ebx
        R.push((R.edi >>> 0)); // 9026ac: push edi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 9026ad: call 0x521eb0
        R.m.w16(((R.edi + 0x7) | 0) >>> 0, 0xa0); // 9026b2: mov word ptr [edi + 7], 0xa0
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9026b8: mov word ptr [edi + 9], bx
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9026bc: mov word ptr [edi + 0xb], bx
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, 0x200); // 9026c0: mov word ptr [edi + 0xd], 0x200
        R.m.w16(((R.edi + 0xf) | 0) >>> 0, 0x3); // 9026c6: mov word ptr [edi + 0xf], 3
        R.m.w8(((R.edi + 0x17) | 0) >>> 0, 0x7); // 9026cc: mov byte ptr [edi + 0x17], 7
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9026d0: movsx dx, byte ptr [ebp + 0xb2]
        R.m.w16(((R.edi + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 9026d8: mov word ptr [edi + 0x18], dx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9026dc: add esp, 0x40
        R.eax = (((R.m.u8(((R.ebp + 0xb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 9026df: movsx eax, byte ptr [ebp + 0xb2]
        R.edx = R.eax < 0 ? -1 : 0; // 9026e6: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9026e7: sub eax, edx
        R.esi = (0x1) | 0; // 9026e9: mov esi, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 9026ee: sar eax, 1
        R.m.w16(((R.edi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9026f0: mov word ptr [edi + 0x1a], ax
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ebp + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 9026f4: movsx ax, byte ptr [ebp + 0xb2]
        R.m.w16(((R.edi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9026fc: mov word ptr [edi + 0x1c], ax
        R.m.w16(((R.edi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902700: mov word ptr [edi + 0x1e], bx
        R.m.w8(((R.edi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902704: mov byte ptr [edi + 0x20], bl
        R.m.w8(((R.edi + 0x21) | 0) >>> 0, 0x2); // 902707: mov byte ptr [edi + 0x21], 2
        R.m.w8(((R.edi + 0x22) | 0) >>> 0, 0xe); // 90270b: mov byte ptr [edi + 0x22], 0xe
        R.m.w32(((R.edi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 90270f: mov dword ptr [edi + 0x5c], ebx
        R.m.w32(((R.edi + 0x60) | 0) >>> 0, 0xffffffff); // 902712: mov dword ptr [edi + 0x60], 0xffffffff
        R.m.w32(((R.edi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 902719: mov dword ptr [edi + 0x64], ebx
        pc = 0x90271c; continue;
      case 0x90271c:
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90271c: movsx ecx, word ptr [ebp + 0x40]
        R.push((R.ecx >>> 0)); // 902720: push ecx
        R.push(0x4); // 902721: push 4
        R.push((R.ebx >>> 0)); // 902723: push ebx
        R.push(0x6); // 902724: push 6
        R.push(0x1c); // 902726: push 0x1c
        R.push((R.esi >>> 0)); // 902728: push esi
        R.push((R.edi >>> 0)); // 902729: push edi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 90272a: call 0x521e60
        R.edx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90272f: movsx edx, word ptr [ebp + 0x40]
        R.push((R.ebx >>> 0)); // 902733: push ebx
        R.push((R.edx >>> 0)); // 902734: push edx
        R.push(0x2); // 902735: push 2
        R.push(0x3); // 902737: push 3
        R.push((R.ebx >>> 0)); // 902739: push ebx
        R.push(0x7); // 90273a: push 7
        R.push(0xa); // 90273c: push 0xa
        R.push((R.esi >>> 0)); // 90273e: push esi
        R.push((R.edi >>> 0)); // 90273f: push edi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 902740: call 0x521eb0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902745: movsx eax, si
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 902748: add esp, 0x40
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 90274b: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 90274e: lea edx, [eax + ecx*4]
        R.ecx = (((R.edi + R.edx * 8) | 0)) | 0; // 902751: lea ecx, [edi + edx*8]
        R.m.w16(((R.ecx + 0x7) | 0) >>> 0, 0xdc); // 902754: mov word ptr [ecx + 7], 0xdc
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 90275a: mov word ptr [ecx + 9], si
        R.m.w16(((R.ecx + 0xb) | 0) >>> 0, 0x4); // 90275e: mov word ptr [ecx + 0xb], 4
        R.m.w16(((R.ecx + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902764: mov word ptr [ecx + 0xd], bx
        R.m.w16(((R.ecx + 0xf) | 0) >>> 0, 0x3); // 902768: mov word ptr [ecx + 0xf], 3
        R.m.w8(((R.ecx + 0x17) | 0) >>> 0, 0x7); // 90276e: mov byte ptr [ecx + 0x17], 7
        R.m.w16(((R.ecx + 0x18) | 0) >>> 0, 0x52); // 902772: mov word ptr [ecx + 0x18], 0x52
        R.m.w16(((R.ecx + 0x1a) | 0) >>> 0, 0x29); // 902778: mov word ptr [ecx + 0x1a], 0x29
        R.eax = (((R.m.u8(((R.ebp + 0xb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 90277e: movsx eax, byte ptr [ebp + 0xb2]
        R.edx = R.eax < 0 ? -1 : 0; // 902785: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 902786: sub eax, edx
        R.edx = (0x52) | 0; // 902788: mov edx, 0x52
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 90278d: sar eax, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90278f: sub edx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 902791: inc esi
        R.m.w16(((R.ecx + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 902792: mov word ptr [ecx + 0x1c], dx
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ebp + 0xb2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 902796: movsx ax, byte ptr [ebp + 0xb2]
        R.m.w16(((R.ecx + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90279e: mov word ptr [ecx + 0x1e], ax
        R.m.w8(((R.ecx + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9027a2: mov byte ptr [ecx + 0x20], bl
        R.m.w8(((R.ecx + 0x21) | 0) >>> 0, 0x2); // 9027a5: mov byte ptr [ecx + 0x21], 2
        R.m.w8(((R.ecx + 0x22) | 0) >>> 0, 0xe); // 9027a9: mov byte ptr [ecx + 0x22], 0xe
        R.m.w32(((R.ecx + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 9027ad: mov dword ptr [ecx + 0x5c], ebx
        R.m.w32(((R.ecx + 0x60) | 0) >>> 0, 0xffffffff); // 9027b0: mov dword ptr [ecx + 0x60], 0xffffffff
        R.m.w32(((R.ecx + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 9027b7: mov dword ptr [ecx + 0x64], ebx
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9027ba: movsx ecx, word ptr [ebp + 0x40]
        R.push((R.ecx >>> 0)); // 9027be: push ecx
        R.push(0x4); // 9027bf: push 4
        R.push((R.ebx >>> 0)); // 9027c1: push ebx
        R.push(0x7); // 9027c2: push 7
        R.push(0x19); // 9027c4: push 0x19
        R.push((R.esi >>> 0)); // 9027c6: push esi
        R.push((R.edi >>> 0)); // 9027c7: push edi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 9027c8: call 0x521e60
        R.edx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9027cd: movsx edx, word ptr [ebp + 0x40]
        R.push((R.ebx >>> 0)); // 9027d1: push ebx
        R.push((R.edx >>> 0)); // 9027d2: push edx
        R.push(0x2); // 9027d3: push 2
        R.push(0x3); // 9027d5: push 3
        R.push((R.ebx >>> 0)); // 9027d7: push ebx
        R.push(0x8); // 9027d8: push 8
        R.push(0xe); // 9027da: push 0xe
        R.push((R.esi >>> 0)); // 9027dc: push esi
        R.push((R.edi >>> 0)); // 9027dd: push edi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 9027de: call 0x521eb0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9027e3: movsx eax, si
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9027e6: add esp, 0x40
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 9027e9: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 9027ec: lea edx, [eax + ecx*4]
        R.ecx = (((R.edi + R.edx * 8) | 0)) | 0; // 9027ef: lea ecx, [edi + edx*8]
        R.m.w16(((R.ecx + 0x7) | 0) >>> 0, 0xa); // 9027f2: mov word ptr [ecx + 7], 0xa
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 9027f8: mov word ptr [ecx + 9], si
        R.m.w16(((R.ecx + 0xb) | 0) >>> 0, 0x4); // 9027fc: mov word ptr [ecx + 0xb], 4
        R.m.w16(((R.ecx + 0xd) | 0) >>> 0, 0x400); // 902802: mov word ptr [ecx + 0xd], 0x400
        R.m.w16(((R.ecx + 0xf) | 0) >>> 0, 0x3); // 902808: mov word ptr [ecx + 0xf], 3
        R.m.w8(((R.ecx + 0x17) | 0) >>> 0, 0x7); // 90280e: mov byte ptr [ecx + 0x17], 7
        R.m.w16(((R.ecx + 0x18) | 0) >>> 0, 0x60); // 902812: mov word ptr [ecx + 0x18], 0x60
        R.m.w16(((R.ecx + 0x1a) | 0) >>> 0, 0x30); // 902818: mov word ptr [ecx + 0x1a], 0x30
        R.m.w16(((R.ecx + 0x1c) | 0) >>> 0, 0x37); // 90281e: mov word ptr [ecx + 0x1c], 0x37
        R.eax = (((R.m.u8(((R.ebp + 0xb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 902824: movsx eax, byte ptr [ebp + 0xb2]
        R.edx = R.eax < 0 ? -1 : 0; // 90282b: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 90282c: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 90282e: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), 0x52, 32)) | 0; // 902830: add eax, 0x52
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 902833: inc esi
        R.m.w16(((R.ecx + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 902834: mov word ptr [ecx + 0x1e], ax
        R.m.w8(((R.ecx + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902838: mov byte ptr [ecx + 0x20], bl
        R.m.w8(((R.ecx + 0x21) | 0) >>> 0, 0x2); // 90283b: mov byte ptr [ecx + 0x21], 2
        R.m.w8(((R.ecx + 0x22) | 0) >>> 0, 0xe); // 90283f: mov byte ptr [ecx + 0x22], 0xe
        R.m.w32(((R.ecx + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 902843: mov dword ptr [ecx + 0x5c], ebx
        R.m.w32(((R.ecx + 0x60) | 0) >>> 0, 0xffffffff); // 902846: mov dword ptr [ecx + 0x60], 0xffffffff
        R.m.w32(((R.ecx + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 90284d: mov dword ptr [ecx + 0x64], ebx
        R.eax = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 902850: movsx eax, word ptr [ebp + 0x40]
        R.push((R.eax >>> 0)); // 902854: push eax
        R.push(0x4); // 902855: push 4
        R.push((R.ebx >>> 0)); // 902857: push ebx
        R.push(0x8); // 902858: push 8
        R.push(0x1d); // 90285a: push 0x1d
        R.push((R.esi >>> 0)); // 90285c: push esi
        R.push((R.edi >>> 0)); // 90285d: push edi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 90285e: call 0x521e60
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 902863: movsx ecx, word ptr [ebp + 0x40]
        R.push((R.ebx >>> 0)); // 902867: push ebx
        R.push((R.ecx >>> 0)); // 902868: push ecx
        R.push(0x2); // 902869: push 2
        R.push(0x3); // 90286b: push 3
        R.push((R.ebx >>> 0)); // 90286d: push ebx
        R.push(0x9); // 90286e: push 9
        R.push(0x13); // 902870: push 0x13
        R.push((R.esi >>> 0)); // 902872: push esi
        R.push((R.edi >>> 0)); // 902873: push edi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 902874: call 0x521eb0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902879: movsx eax, si
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90287c: add esp, 0x40
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 90287f: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 902882: lea eax, [eax + edx*4]
        R.eax = (((R.edi + R.eax * 8) | 0)) | 0; // 902885: lea eax, [edi + eax*8]
        R.m.w16(((R.eax + 0x7) | 0) >>> 0, 0x14); // 902888: mov word ptr [eax + 7], 0x14
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 90288e: mov word ptr [eax + 9], si
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, 0x4); // 902892: mov word ptr [eax + 0xb], 4
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902898: mov word ptr [eax + 0xd], bx
        R.m.w8(((R.eax + 0x17) | 0) >>> 0, 0x7); // 90289c: mov byte ptr [eax + 0x17], 7
        R.m.w16(((R.eax + 0x18) | 0) >>> 0, 0x30); // 9028a0: mov word ptr [eax + 0x18], 0x30
        R.m.w16(((R.eax + 0x1a) | 0) >>> 0, 0x18); // 9028a6: mov word ptr [eax + 0x1a], 0x18
        R.m.w16(((R.eax + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9028ac: mov word ptr [eax + 0x1c], bx
        R.m.w16(((R.eax + 0xf) | 0) >>> 0, 0x3); // 9028b0: mov word ptr [eax + 0xf], 3
        R.m.w16(((R.eax + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9028b6: mov word ptr [eax + 0x1e], bx
        R.m.w8(((R.eax + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9028ba: mov byte ptr [eax + 0x20], bl
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x2); // 9028bd: mov byte ptr [eax + 0x21], 2
        R.m.w8(((R.eax + 0x22) | 0) >>> 0, 0xe); // 9028c1: mov byte ptr [eax + 0x22], 0xe
        R.m.w32(((R.eax + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 9028c5: mov dword ptr [eax + 0x5c], ebx
        R.m.w32(((R.eax + 0x60) | 0) >>> 0, 0xffffffff); // 9028c8: mov dword ptr [eax + 0x60], 0xffffffff
        R.m.w32(((R.eax + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 9028cf: mov dword ptr [eax + 0x64], ebx
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9028d2: movsx ecx, word ptr [ebp + 0x40]
        R.push((R.ecx >>> 0)); // 9028d6: push ecx
        R.push(0x4); // 9028d7: push 4
        R.push((R.ebx >>> 0)); // 9028d9: push ebx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 9028da: inc esi
        R.push(0xa); // 9028db: push 0xa
        R.push(0x3); // 9028dd: push 3
        R.push((R.esi >>> 0)); // 9028df: push esi
        R.push((R.edi >>> 0)); // 9028e0: push edi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 9028e1: call 0x521e60
        R.edx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9028e6: movsx edx, word ptr [ebp + 0x40]
        R.push((R.ebx >>> 0)); // 9028ea: push ebx
        R.push((R.edx >>> 0)); // 9028eb: push edx
        R.push(0x2); // 9028ec: push 2
        R.push(0x3); // 9028ee: push 3
        R.push((R.ebx >>> 0)); // 9028f0: push ebx
        R.push(0xa); // 9028f1: push 0xa
        R.push(0x17); // 9028f3: push 0x17
        R.push((R.esi >>> 0)); // 9028f5: push esi
        R.push((R.edi >>> 0)); // 9028f6: push edi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 9028f7: call 0x521eb0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9028fc: movsx eax, si
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9028ff: add esp, 0x40
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 902902: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 902905: lea edx, [eax + ecx*4]
        R.ecx = (((R.edi + R.edx * 8) | 0)) | 0; // 902908: lea ecx, [edi + edx*8]
        R.m.w16(((R.ecx + 0x7) | 0) >>> 0, 0x1e); // 90290b: mov word ptr [ecx + 7], 0x1e
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 902911: mov word ptr [ecx + 9], si
        R.m.w16(((R.ecx + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902915: mov word ptr [ecx + 0xb], bx
        R.m.w16(((R.ecx + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902919: mov word ptr [ecx + 0xd], bx
        R.m.w8(((R.ecx + 0x17) | 0) >>> 0, 0x8); // 90291d: mov byte ptr [ecx + 0x17], 8
        R.m.w16(((R.ecx + 0x18) | 0) >>> 0, 0x20); // 902921: mov word ptr [ecx + 0x18], 0x20
        R.m.w16(((R.ecx + 0x1a) | 0) >>> 0, 0x10); // 902927: mov word ptr [ecx + 0x1a], 0x10
        R.m.w16(((R.ecx + 0x1c) | 0) >>> 0, 0x8); // 90292d: mov word ptr [ecx + 0x1c], 8
        R.m.w16(((R.ecx + 0xf) | 0) >>> 0, 0x3); // 902933: mov word ptr [ecx + 0xf], 3
        R.eax = (((R.m.u8(((R.ebp + 0xb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 902939: movsx eax, byte ptr [ebp + 0xb2]
        R.edx = R.eax < 0 ? -1 : 0; // 902940: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 902941: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 902943: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), 0x89, 32)) | 0; // 902945: add eax, 0x89
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 90294a: inc esi
        R.m.w16(((R.ecx + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90294b: mov word ptr [ecx + 0x1e], ax
        R.m.w8(((R.ecx + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90294f: mov byte ptr [ecx + 0x20], bl
        R.m.w8(((R.ecx + 0x21) | 0) >>> 0, 0x2); // 902952: mov byte ptr [ecx + 0x21], 2
        R.m.w8(((R.ecx + 0x22) | 0) >>> 0, 0xe); // 902956: mov byte ptr [ecx + 0x22], 0xe
        R.m.w32(((R.ecx + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 90295a: mov dword ptr [ecx + 0x5c], ebx
        R.m.w32(((R.ecx + 0x60) | 0) >>> 0, 0xffffffff); // 90295d: mov dword ptr [ecx + 0x60], 0xffffffff
        R.m.w32(((R.ecx + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 902964: mov dword ptr [ecx + 0x64], ebx
        R.eax = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 902967: movsx eax, word ptr [ebp + 0x40]
        R.push((R.eax >>> 0)); // 90296b: push eax
        R.push(0x4); // 90296c: push 4
        R.push((R.ebx >>> 0)); // 90296e: push ebx
        R.push(0xb); // 90296f: push 0xb
        R.push(0x8); // 902971: push 8
        R.push((R.esi >>> 0)); // 902973: push esi
        R.push((R.edi >>> 0)); // 902974: push edi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 902975: call 0x521e60
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90297a: movsx ecx, word ptr [ebp + 0x40]
        R.push((R.ebx >>> 0)); // 90297e: push ebx
        R.push((R.ecx >>> 0)); // 90297f: push ecx
        R.push(0x2); // 902980: push 2
        R.push(0x3); // 902982: push 3
        R.push(0x1); // 902984: push 1
        R.push(0x2); // 902986: push 2
        R.push(0x1); // 902988: push 1
        R.push((R.esi >>> 0)); // 90298a: push esi
        R.push((R.edi >>> 0)); // 90298b: push edi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 90298c: call 0x521eb0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902991: movsx eax, si
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 902994: add esp, 0x40
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 902997: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 90299a: lea eax, [eax + edx*4]
        R.eax = (((R.edi + R.eax * 8) | 0)) | 0; // 90299d: lea eax, [edi + eax*8]
        R.m.w16(((R.eax + 0x7) | 0) >>> 0, 0x28); // 9029a0: mov word ptr [eax + 7], 0x28
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 9029a6: mov word ptr [eax + 9], si
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9029aa: mov word ptr [eax + 0xb], bx
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9029ae: mov word ptr [eax + 0xd], bx
        R.m.w8(((R.eax + 0x17) | 0) >>> 0, 0x8); // 9029b2: mov byte ptr [eax + 0x17], 8
        R.m.w16(((R.eax + 0x18) | 0) >>> 0, 0x10); // 9029b6: mov word ptr [eax + 0x18], 0x10
        R.m.w16(((R.eax + 0x1a) | 0) >>> 0, 0x8); // 9029bc: mov word ptr [eax + 0x1a], 8
        R.m.w16(((R.eax + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9029c2: mov word ptr [eax + 0x1c], bx
        R.m.w16(((R.eax + 0xf) | 0) >>> 0, 0x3); // 9029c6: mov word ptr [eax + 0xf], 3
        R.m.w16(((R.eax + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9029cc: mov word ptr [eax + 0x1e], bx
        R.m.w8(((R.eax + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9029d0: mov byte ptr [eax + 0x20], bl
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x2); // 9029d3: mov byte ptr [eax + 0x21], 2
        R.m.w8(((R.eax + 0x22) | 0) >>> 0, 0x7); // 9029d7: mov byte ptr [eax + 0x22], 7
        R.m.w32(((R.eax + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 9029db: mov dword ptr [eax + 0x5c], ebx
        R.m.w32(((R.eax + 0x60) | 0) >>> 0, 0xffffffff); // 9029de: mov dword ptr [eax + 0x60], 0xffffffff
        R.m.w32(((R.eax + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 9029e5: mov dword ptr [eax + 0x64], ebx
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9029e8: movsx ecx, word ptr [ebp + 0x40]
        R.push((R.ecx >>> 0)); // 9029ec: push ecx
        R.push(0x4); // 9029ed: push 4
        R.push(0x1); // 9029ef: push 1
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 9029f1: inc esi
        R.push(0x2); // 9029f2: push 2
        R.push(0x9); // 9029f4: push 9
        R.push((R.esi >>> 0)); // 9029f6: push esi
        R.push((R.edi >>> 0)); // 9029f7: push edi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 9029f8: call 0x521e60
        R.edx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9029fd: movsx edx, word ptr [ebp + 0x40]
        R.push((R.ebx >>> 0)); // 902a01: push ebx
        R.push((R.edx >>> 0)); // 902a02: push edx
        R.push(0x2); // 902a03: push 2
        R.push(0x3); // 902a05: push 3
        R.push(0x1); // 902a07: push 1
        R.push(0x2); // 902a09: push 2
        R.push(0xf); // 902a0b: push 0xf
        R.push((R.esi >>> 0)); // 902a0d: push esi
        R.push((R.edi >>> 0)); // 902a0e: push edi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 902a0f: call 0x521eb0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902a14: movsx eax, si
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 902a17: add esp, 0x40
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 902a1a: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 902a1d: lea edx, [eax + ecx*4]
        R.eax = (((R.edi + R.edx * 8) | 0)) | 0; // 902a20: lea eax, [edi + edx*8]
        R.m.w16(((R.eax + 0x7) | 0) >>> 0, 0x78); // 902a23: mov word ptr [eax + 7], 0x78
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 902a29: mov word ptr [eax + 9], si
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902a2d: mov word ptr [eax + 0xb], bx
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902a31: mov word ptr [eax + 0xd], bx
        R.m.w8(((R.eax + 0x17) | 0) >>> 0, 0x8); // 902a35: mov byte ptr [eax + 0x17], 8
        R.m.w16(((R.eax + 0x18) | 0) >>> 0, 0x8); // 902a39: mov word ptr [eax + 0x18], 8
        R.m.w16(((R.eax + 0x1a) | 0) >>> 0, 0x4); // 902a3f: mov word ptr [eax + 0x1a], 4
        R.m.w16(((R.eax + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902a45: mov word ptr [eax + 0x1c], bx
        R.m.w16(((R.eax + 0xf) | 0) >>> 0, 0x3); // 902a49: mov word ptr [eax + 0xf], 3
        R.m.w16(((R.eax + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902a4f: mov word ptr [eax + 0x1e], bx
        R.m.w8(((R.eax + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902a53: mov byte ptr [eax + 0x20], bl
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x2); // 902a56: mov byte ptr [eax + 0x21], 2
        R.m.w8(((R.eax + 0x22) | 0) >>> 0, 0x7); // 902a5a: mov byte ptr [eax + 0x22], 7
        R.m.w32(((R.eax + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 902a5e: mov dword ptr [eax + 0x5c], ebx
        R.m.w32(((R.eax + 0x60) | 0) >>> 0, 0xffffffff); // 902a61: mov dword ptr [eax + 0x60], 0xffffffff
        R.m.w32(((R.eax + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 902a68: mov dword ptr [eax + 0x64], ebx
        R.eax = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 902a6b: movsx eax, word ptr [ebp + 0x40]
        R.push((R.eax >>> 0)); // 902a6f: push eax
        R.push(0x4); // 902a70: push 4
        R.push(0x1); // 902a72: push 1
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 902a74: inc esi
        R.push(0x2); // 902a75: push 2
        R.push(0x17); // 902a77: push 0x17
        R.push((R.esi >>> 0)); // 902a79: push esi
        R.push((R.edi >>> 0)); // 902a7a: push edi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 902a7b: call 0x521e60
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 902a80: movsx ecx, word ptr [ebp + 0x40]
        R.push((R.ebx >>> 0)); // 902a84: push ebx
        R.push((R.ecx >>> 0)); // 902a85: push ecx
        R.push(0x2); // 902a86: push 2
        R.push(0x3); // 902a88: push 3
        R.push(0x1); // 902a8a: push 1
        R.push(0x3); // 902a8c: push 3
        R.push(0x5); // 902a8e: push 5
        R.push((R.esi >>> 0)); // 902a90: push esi
        R.push((R.edi >>> 0)); // 902a91: push edi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 902a92: call 0x521eb0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902a97: movsx eax, si
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 902a9a: add esp, 0x40
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 902a9d: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 902aa0: lea eax, [eax + edx*4]
        R.eax = (((R.edi + R.eax * 8) | 0)) | 0; // 902aa3: lea eax, [edi + eax*8]
        R.m.w16(((R.eax + 0x7) | 0) >>> 0, 0x82); // 902aa6: mov word ptr [eax + 7], 0x82
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 902aac: mov word ptr [eax + 9], si
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902ab0: mov word ptr [eax + 0xb], bx
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902ab4: mov word ptr [eax + 0xd], bx
        R.m.w8(((R.eax + 0x17) | 0) >>> 0, 0x8); // 902ab8: mov byte ptr [eax + 0x17], 8
        R.m.w16(((R.eax + 0x18) | 0) >>> 0, 0x4); // 902abc: mov word ptr [eax + 0x18], 4
        R.m.w16(((R.eax + 0x1a) | 0) >>> 0, 0x2); // 902ac2: mov word ptr [eax + 0x1a], 2
        R.m.w16(((R.eax + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902ac8: mov word ptr [eax + 0x1c], bx
        R.m.w16(((R.eax + 0xf) | 0) >>> 0, 0x3); // 902acc: mov word ptr [eax + 0xf], 3
        R.m.w16(((R.eax + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902ad2: mov word ptr [eax + 0x1e], bx
        R.m.w8(((R.eax + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902ad6: mov byte ptr [eax + 0x20], bl
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x2); // 902ad9: mov byte ptr [eax + 0x21], 2
        R.m.w8(((R.eax + 0x22) | 0) >>> 0, 0xe); // 902add: mov byte ptr [eax + 0x22], 0xe
        R.m.w32(((R.eax + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 902ae1: mov dword ptr [eax + 0x5c], ebx
        R.m.w32(((R.eax + 0x60) | 0) >>> 0, 0xffffffff); // 902ae4: mov dword ptr [eax + 0x60], 0xffffffff
        R.m.w32(((R.eax + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 902aeb: mov dword ptr [eax + 0x64], ebx
        R.ecx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 902aee: movsx ecx, word ptr [ebp + 0x40]
        R.push((R.ecx >>> 0)); // 902af2: push ecx
        R.push(0x4); // 902af3: push 4
        R.push(0x1); // 902af5: push 1
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 902af7: inc esi
        R.push(0x3); // 902af8: push 3
        R.push(0x14); // 902afa: push 0x14
        R.push((R.esi >>> 0)); // 902afc: push esi
        R.push((R.edi >>> 0)); // 902afd: push edi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 902afe: call 0x521e60
        R.edx = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 902b03: movsx edx, word ptr [ebp + 0x40]
        R.push(0x4); // 902b07: push 4
        R.push((R.edx >>> 0)); // 902b09: push edx
        R.push(0x2); // 902b0a: push 2
        R.push(0x2); // 902b0c: push 2
        R.push(0x1); // 902b0e: push 1
        R.push(0x4); // 902b10: push 4
        R.push(0x10); // 902b12: push 0x10
        R.push((R.esi >>> 0)); // 902b14: push esi
        R.push((R.edi >>> 0)); // 902b15: push edi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 902b16: call 0x521eb0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 902b1b: movsx eax, si
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 902b1e: add esp, 0x40
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 902b21: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 902b24: lea edx, [eax + ecx*4]
        R.eax = (((R.edi + R.edx * 8) | 0)) | 0; // 902b27: lea eax, [edi + edx*8]
        R.m.w16(((R.eax + 0x7) | 0) >>> 0, 0x96); // 902b2a: mov word ptr [eax + 7], 0x96
        R.m.w16(((R.eax + 0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 902b30: mov word ptr [eax + 9], si
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902b34: mov word ptr [eax + 0xb], bx
        R.m.w16(((R.eax + 0xd) | 0) >>> 0, 0x83); // 902b38: mov word ptr [eax + 0xd], 0x83
        R.m.w8(((R.eax + 0x17) | 0) >>> 0, 0x8); // 902b3e: mov byte ptr [eax + 0x17], 8
        R.m.w16(((R.eax + 0x18) | 0) >>> 0, 0x2); // 902b42: mov word ptr [eax + 0x18], 2
        R.m.w16(((R.eax + 0x1a) | 0) >>> 0, 0x1); // 902b48: mov word ptr [eax + 0x1a], 1
        R.m.w16(((R.eax + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902b4e: mov word ptr [eax + 0x1c], bx
        R.m.w16(((R.eax + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902b52: mov word ptr [eax + 0xf], bx
        R.m.w16(((R.eax + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 902b56: mov word ptr [eax + 0x1e], bx
        R.m.w8(((R.eax + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902b5a: mov byte ptr [eax + 0x20], bl
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x1); // 902b5d: mov byte ptr [eax + 0x21], 1
        R.m.w8(((R.eax + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902b61: mov byte ptr [eax + 0x22], bl
        R.m.w32(((R.eax + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 902b64: mov dword ptr [eax + 0x5c], ebx
        R.m.w32(((R.eax + 0x60) | 0) >>> 0, 0x16e360); // 902b67: mov dword ptr [eax + 0x60], 0x16e360
        R.m.w32(((R.eax + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 902b6e: mov dword ptr [eax + 0x64], ebx
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 902b71: mov eax, dword ptr [esp + 0x218]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 902b78: inc esi
        R.m.w16(((R.eax) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 902b79: mov word ptr [eax], si
        R.eax = ((R.edi >>> 0)) | 0; // 902b7c: mov eax, edi
        R.edi = (R.pop()) | 0; // 902b7e: pop edi
        R.esi = (R.pop()) | 0; // 902b7f: pop esi
        R.ebp = (R.pop()) | 0; // 902b80: pop ebp
        R.ebx = (R.pop()) | 0; // 902b81: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 902b82: add esp, 0x200
        return R.ret(4); // 902b88: ret 0x10
      default: throw new Error(`f_9025c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
