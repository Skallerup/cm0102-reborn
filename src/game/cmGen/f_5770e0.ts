// 0x5770e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 549f70=4tc, 5e8290=9, 68a160=0, 68a1c0=16, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5770e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5770e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5770e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5770e0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5770e4: sub esp, 0x208
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5770ea: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 5770ec: push ebx
        R.push((R.esi >>> 0)); // 5770ed: push esi
        R.push((R.edi >>> 0)); // 5770ee: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5770ef: mov edi, ecx
        if (!R.zf) { pc = 0x577d8b; continue; } // 5770f1: jne 0x577d8b
        pc = 0x5770f7; continue;
      case 0x5770f7:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5770f7: mov eax, dword ptr [esp + 0x224]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5770fe: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 577100: cmp eax, ebx
        if (R.zf) { pc = 0x57710a; continue; } // 577102: je 0x57710a
        pc = 0x577104; continue;
      case 0x577104:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 577104: mov dword ptr [eax], 1
        pc = 0x57710a; continue;
      case 0x57710a:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 57710a: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 577111: mov ecx, dword ptr [esp + 0x220]
        R.push(0xbae); // 577118: push 0xbae
        R.m.w16(((R.eax) | 0) >>> 0, 0x2e); // 57711d: mov word ptr [eax], 0x2e
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 577122: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 577125: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 57712a: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57712c: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 57712f: cmp esi, ebx
        if (!R.zf) { pc = 0x577165; continue; } // 577131: jne 0x577165
        pc = 0x577133; continue;
      case 0x577133:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 577133: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 577137: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 57713e: push edx
        R.push((R.eax >>> 0)); // 57713f: push eax
        R.push((R.ebx >>> 0)); // 577140: push ebx
        R.push((R.ebx >>> 0)); // 577141: push ebx
        R.push(0x9c4424); // 577142: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 577147: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57714c: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 57714f: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 577153: lea edx, [esp + 0x114]
        R.push(0xb3); // 57715a: push 0xb3
        R.push((R.ecx >>> 0)); // 57715f: push ecx
        pc = 0x577dfa; continue; // 577160: jmp 0x577dfa
      case 0x577165:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577165: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 577169: push ebx
        R.push((R.eax >>> 0)); // 57716a: push eax
        R.push(0x1); // 57716b: push 1
        R.push(0x5); // 57716d: push 5
        R.push((R.ebx >>> 0)); // 57716f: push ebx
        R.push(0x7); // 577170: push 7
        R.push(0xc); // 577172: push 0xc
        R.push((R.ebx >>> 0)); // 577174: push ebx
        R.push((R.esi >>> 0)); // 577175: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577176: call 0x68a160
        R.push((R.ebx >>> 0)); // 57717b: push ebx
        R.push(0xffffffff); // 57717c: push -1
        R.push(0xffffffff); // 57717e: push -1
        R.push(0xffffffff); // 577180: push -1
        R.push((R.ebx >>> 0)); // 577182: push ebx
        R.push((R.ebx >>> 0)); // 577183: push ebx
        R.push((R.esi >>> 0)); // 577184: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577185: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57718a: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57718e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577191: push ebx
        R.push((R.ecx >>> 0)); // 577192: push ecx
        R.push(0x1); // 577193: push 1
        R.push(0x5); // 577195: push 5
        R.push((R.ebx >>> 0)); // 577197: push ebx
        R.push(0x7); // 577198: push 7
        R.push(0x13); // 57719a: push 0x13
        R.push(0x1); // 57719c: push 1
        R.push((R.esi >>> 0)); // 57719e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57719f: call 0x68a160
        R.push((R.ebx >>> 0)); // 5771a4: push ebx
        R.push(0xffffffff); // 5771a5: push -1
        R.push(0xffffffff); // 5771a7: push -1
        R.push(0xffffffff); // 5771a9: push -1
        R.push((R.ebx >>> 0)); // 5771ab: push ebx
        R.push(0x1); // 5771ac: push 1
        R.push((R.esi >>> 0)); // 5771ae: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5771af: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5771b4: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5771b8: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5771bb: push ebx
        R.push((R.edx >>> 0)); // 5771bc: push edx
        R.push(0x1); // 5771bd: push 1
        R.push(0x5); // 5771bf: push 5
        R.push((R.ebx >>> 0)); // 5771c1: push ebx
        R.push(0x7); // 5771c2: push 7
        R.push(0x1a); // 5771c4: push 0x1a
        R.push(0x2); // 5771c6: push 2
        R.push((R.esi >>> 0)); // 5771c8: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5771c9: call 0x68a160
        R.push((R.ebx >>> 0)); // 5771ce: push ebx
        R.push(0xffffffff); // 5771cf: push -1
        R.push(0xffffffff); // 5771d1: push -1
        R.push(0xffffffff); // 5771d3: push -1
        R.push((R.ebx >>> 0)); // 5771d5: push ebx
        R.push(0x2); // 5771d6: push 2
        R.push((R.esi >>> 0)); // 5771d8: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5771d9: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5771de: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5771e2: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5771e5: push ebx
        R.push((R.eax >>> 0)); // 5771e6: push eax
        R.push(0x2); // 5771e7: push 2
        R.push((R.ebx >>> 0)); // 5771e9: push ebx
        R.push((R.ebx >>> 0)); // 5771ea: push ebx
        R.push(0x7); // 5771eb: push 7
        R.push(0x1c); // 5771ed: push 0x1c
        R.push(0x3); // 5771ef: push 3
        R.push((R.esi >>> 0)); // 5771f1: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5771f2: call 0x68a160
        R.push((R.ebx >>> 0)); // 5771f7: push ebx
        R.push(0xffffffff); // 5771f8: push -1
        R.push(0xffffffff); // 5771fa: push -1
        R.push(0xffffffff); // 5771fc: push -1
        R.push((R.ebx >>> 0)); // 5771fe: push ebx
        R.push(0x3); // 5771ff: push 3
        R.push((R.esi >>> 0)); // 577201: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577202: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577207: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57720a: push ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57720b: mov cx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 57720f: push ecx
        R.push(0x1); // 577210: push 1
        R.push(0x5); // 577212: push 5
        R.push((R.ebx >>> 0)); // 577214: push ebx
        R.push(0x8); // 577215: push 8
        R.push(0x2); // 577217: push 2
        R.push(0x4); // 577219: push 4
        R.push((R.esi >>> 0)); // 57721b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57721c: call 0x68a160
        R.push((R.ebx >>> 0)); // 577221: push ebx
        R.push(0xffffffff); // 577222: push -1
        R.push(0xffffffff); // 577224: push -1
        R.push(0xffffffff); // 577226: push -1
        R.push((R.ebx >>> 0)); // 577228: push ebx
        R.push(0x4); // 577229: push 4
        R.push((R.esi >>> 0)); // 57722b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57722c: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577231: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577235: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577238: push ebx
        R.push((R.edx >>> 0)); // 577239: push edx
        R.push(0x1); // 57723a: push 1
        R.push(0x5); // 57723c: push 5
        R.push((R.ebx >>> 0)); // 57723e: push ebx
        R.push(0x8); // 57723f: push 8
        R.push(0x9); // 577241: push 9
        R.push(0x5); // 577243: push 5
        R.push((R.esi >>> 0)); // 577245: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577246: call 0x68a160
        R.push((R.ebx >>> 0)); // 57724b: push ebx
        R.push(0xffffffff); // 57724c: push -1
        R.push(0xffffffff); // 57724e: push -1
        R.push(0xffffffff); // 577250: push -1
        R.push((R.ebx >>> 0)); // 577252: push ebx
        R.push(0x5); // 577253: push 5
        R.push((R.esi >>> 0)); // 577255: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577256: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57725b: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57725f: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577262: push ebx
        R.push((R.eax >>> 0)); // 577263: push eax
        R.push(0x2); // 577264: push 2
        R.push(0x2); // 577266: push 2
        R.push((R.ebx >>> 0)); // 577268: push ebx
        R.push(0x8); // 577269: push 8
        R.push(0xd); // 57726b: push 0xd
        R.push(0x6); // 57726d: push 6
        R.push((R.esi >>> 0)); // 57726f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577270: call 0x68a160
        R.push((R.ebx >>> 0)); // 577275: push ebx
        R.push(0xffffffff); // 577276: push -1
        R.push(0xffffffff); // 577278: push -1
        R.push(0xffffffff); // 57727a: push -1
        R.push((R.ebx >>> 0)); // 57727c: push ebx
        R.push(0x6); // 57727d: push 6
        R.push((R.esi >>> 0)); // 57727f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577280: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577285: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577289: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57728c: push ebx
        R.push((R.ecx >>> 0)); // 57728d: push ecx
        R.push(0x1); // 57728e: push 1
        R.push(0x5); // 577290: push 5
        R.push((R.ebx >>> 0)); // 577292: push ebx
        R.push(0x8); // 577293: push 8
        R.push(0x10); // 577295: push 0x10
        R.push(0x7); // 577297: push 7
        R.push((R.esi >>> 0)); // 577299: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57729a: call 0x68a160
        R.push((R.ebx >>> 0)); // 57729f: push ebx
        R.push(0xffffffff); // 5772a0: push -1
        R.push(0xffffffff); // 5772a2: push -1
        R.push(0xffffffff); // 5772a4: push -1
        R.push((R.ebx >>> 0)); // 5772a6: push ebx
        R.push(0x7); // 5772a7: push 7
        R.push((R.esi >>> 0)); // 5772a9: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5772aa: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5772af: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5772b3: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5772b6: push ebx
        R.push((R.edx >>> 0)); // 5772b7: push edx
        R.push(0x1); // 5772b8: push 1
        R.push(0x5); // 5772ba: push 5
        R.push((R.ebx >>> 0)); // 5772bc: push ebx
        R.push(0x8); // 5772bd: push 8
        R.push(0x17); // 5772bf: push 0x17
        R.push(0x8); // 5772c1: push 8
        R.push((R.esi >>> 0)); // 5772c3: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5772c4: call 0x68a160
        R.push((R.ebx >>> 0)); // 5772c9: push ebx
        R.push(0xffffffff); // 5772ca: push -1
        R.push(0xffffffff); // 5772cc: push -1
        R.push(0xffffffff); // 5772ce: push -1
        R.push((R.ebx >>> 0)); // 5772d0: push ebx
        R.push(0x8); // 5772d1: push 8
        R.push((R.esi >>> 0)); // 5772d3: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5772d4: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5772d9: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5772dd: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5772e0: push ebx
        R.push((R.eax >>> 0)); // 5772e1: push eax
        R.push(0x1); // 5772e2: push 1
        R.push(0x5); // 5772e4: push 5
        R.push((R.ebx >>> 0)); // 5772e6: push ebx
        R.push(0x8); // 5772e7: push 8
        R.push(0x1e); // 5772e9: push 0x1e
        R.push(0x9); // 5772eb: push 9
        R.push((R.esi >>> 0)); // 5772ed: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5772ee: call 0x68a160
        R.push((R.ebx >>> 0)); // 5772f3: push ebx
        R.push(0xffffffff); // 5772f4: push -1
        R.push(0xffffffff); // 5772f6: push -1
        R.push(0xffffffff); // 5772f8: push -1
        R.push((R.ebx >>> 0)); // 5772fa: push ebx
        R.push(0x9); // 5772fb: push 9
        R.push((R.esi >>> 0)); // 5772fd: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5772fe: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577303: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577307: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57730a: push ebx
        R.push((R.ecx >>> 0)); // 57730b: push ecx
        R.push(0x1); // 57730c: push 1
        R.push(0x5); // 57730e: push 5
        R.push((R.ebx >>> 0)); // 577310: push ebx
        R.push(0x9); // 577311: push 9
        R.push(0x7); // 577313: push 7
        R.push(0xa); // 577315: push 0xa
        R.push((R.esi >>> 0)); // 577317: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577318: call 0x68a160
        R.push((R.ebx >>> 0)); // 57731d: push ebx
        R.push(0xffffffff); // 57731e: push -1
        R.push(0xffffffff); // 577320: push -1
        R.push(0xffffffff); // 577322: push -1
        R.push((R.ebx >>> 0)); // 577324: push ebx
        R.push(0xa); // 577325: push 0xa
        R.push((R.esi >>> 0)); // 577327: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577328: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57732d: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577331: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577334: push ebx
        R.push((R.edx >>> 0)); // 577335: push edx
        R.push(0x1); // 577336: push 1
        R.push(0x5); // 577338: push 5
        R.push((R.ebx >>> 0)); // 57733a: push ebx
        R.push(0x9); // 57733b: push 9
        R.push(0xe); // 57733d: push 0xe
        R.push(0xb); // 57733f: push 0xb
        R.push((R.esi >>> 0)); // 577341: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577342: call 0x68a160
        R.push((R.ebx >>> 0)); // 577347: push ebx
        R.push(0xffffffff); // 577348: push -1
        R.push(0xffffffff); // 57734a: push -1
        R.push(0xffffffff); // 57734c: push -1
        R.push((R.ebx >>> 0)); // 57734e: push ebx
        R.push(0xb); // 57734f: push 0xb
        R.push((R.esi >>> 0)); // 577351: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577352: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577357: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57735b: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57735e: push ebx
        R.push((R.eax >>> 0)); // 57735f: push eax
        R.push(0x2); // 577360: push 2
        R.push(0x1); // 577362: push 1
        R.push((R.ebx >>> 0)); // 577364: push ebx
        R.push(0x9); // 577365: push 9
        R.push(0x11); // 577367: push 0x11
        R.push(0xc); // 577369: push 0xc
        R.push((R.esi >>> 0)); // 57736b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57736c: call 0x68a160
        R.push((R.ebx >>> 0)); // 577371: push ebx
        R.push(0xffffffff); // 577372: push -1
        R.push(0xffffffff); // 577374: push -1
        R.push(0xffffffff); // 577376: push -1
        R.push((R.ebx >>> 0)); // 577378: push ebx
        R.push(0xc); // 577379: push 0xc
        R.push((R.esi >>> 0)); // 57737b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57737c: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577381: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577385: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577388: push ebx
        R.push((R.ecx >>> 0)); // 577389: push ecx
        R.push(0x1); // 57738a: push 1
        R.push(0x5); // 57738c: push 5
        R.push((R.ebx >>> 0)); // 57738e: push ebx
        R.push(0x9); // 57738f: push 9
        R.push(0x15); // 577391: push 0x15
        R.push(0xd); // 577393: push 0xd
        R.push((R.esi >>> 0)); // 577395: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577396: call 0x68a160
        R.push((R.ebx >>> 0)); // 57739b: push ebx
        R.push(0xffffffff); // 57739c: push -1
        R.push(0xffffffff); // 57739e: push -1
        R.push(0xffffffff); // 5773a0: push -1
        R.push((R.ebx >>> 0)); // 5773a2: push ebx
        R.push(0xd); // 5773a3: push 0xd
        R.push((R.esi >>> 0)); // 5773a5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5773a6: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5773ab: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5773af: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5773b2: push ebx
        R.push((R.edx >>> 0)); // 5773b3: push edx
        R.push(0x2); // 5773b4: push 2
        R.push(0x1); // 5773b6: push 1
        R.push((R.ebx >>> 0)); // 5773b8: push ebx
        R.push(0x9); // 5773b9: push 9
        R.push(0x18); // 5773bb: push 0x18
        R.push(0xe); // 5773bd: push 0xe
        R.push((R.esi >>> 0)); // 5773bf: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5773c0: call 0x68a160
        R.push((R.ebx >>> 0)); // 5773c5: push ebx
        R.push(0xffffffff); // 5773c6: push -1
        R.push(0xffffffff); // 5773c8: push -1
        R.push(0xffffffff); // 5773ca: push -1
        R.push((R.ebx >>> 0)); // 5773cc: push ebx
        R.push(0xe); // 5773cd: push 0xe
        R.push((R.esi >>> 0)); // 5773cf: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5773d0: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5773d5: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5773d9: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5773dc: push ebx
        R.push((R.eax >>> 0)); // 5773dd: push eax
        R.push(0x1); // 5773de: push 1
        R.push(0x5); // 5773e0: push 5
        R.push((R.ebx >>> 0)); // 5773e2: push ebx
        R.push(0x9); // 5773e3: push 9
        R.push(0x1c); // 5773e5: push 0x1c
        R.push(0xf); // 5773e7: push 0xf
        R.push((R.esi >>> 0)); // 5773e9: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5773ea: call 0x68a160
        R.push((R.ebx >>> 0)); // 5773ef: push ebx
        R.push(0xffffffff); // 5773f0: push -1
        R.push(0xffffffff); // 5773f2: push -1
        R.push(0xffffffff); // 5773f4: push -1
        R.push((R.ebx >>> 0)); // 5773f6: push ebx
        R.push(0xf); // 5773f7: push 0xf
        R.push((R.esi >>> 0)); // 5773f9: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5773fa: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5773ff: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577403: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577406: push ebx
        R.push((R.ecx >>> 0)); // 577407: push ecx
        R.push(0x1); // 577408: push 1
        R.push(0x5); // 57740a: push 5
        R.push((R.ebx >>> 0)); // 57740c: push ebx
        R.push(0xa); // 57740d: push 0xa
        R.push(0x4); // 57740f: push 4
        R.push(0x10); // 577411: push 0x10
        R.push((R.esi >>> 0)); // 577413: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577414: call 0x68a160
        R.push((R.ebx >>> 0)); // 577419: push ebx
        R.push(0xffffffff); // 57741a: push -1
        R.push(0xffffffff); // 57741c: push -1
        R.push(0xffffffff); // 57741e: push -1
        R.push((R.ebx >>> 0)); // 577420: push ebx
        R.push(0x10); // 577421: push 0x10
        R.push((R.esi >>> 0)); // 577423: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577424: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577429: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57742d: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577430: push ebx
        R.push((R.edx >>> 0)); // 577431: push edx
        R.push(0x1); // 577432: push 1
        R.push(0x5); // 577434: push 5
        R.push((R.ebx >>> 0)); // 577436: push ebx
        R.push(0xa); // 577437: push 0xa
        R.push(0xb); // 577439: push 0xb
        R.push(0x11); // 57743b: push 0x11
        R.push((R.esi >>> 0)); // 57743d: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57743e: call 0x68a160
        R.push((R.ebx >>> 0)); // 577443: push ebx
        R.push(0xffffffff); // 577444: push -1
        R.push(0xffffffff); // 577446: push -1
        R.push(0xffffffff); // 577448: push -1
        R.push((R.ebx >>> 0)); // 57744a: push ebx
        R.push(0x11); // 57744b: push 0x11
        R.push((R.esi >>> 0)); // 57744d: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57744e: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577453: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577457: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57745a: push ebx
        R.push((R.eax >>> 0)); // 57745b: push eax
        R.push(0x1); // 57745c: push 1
        R.push(0x5); // 57745e: push 5
        R.push((R.ebx >>> 0)); // 577460: push ebx
        R.push(0xa); // 577461: push 0xa
        R.push(0x12); // 577463: push 0x12
        R.push(0x12); // 577465: push 0x12
        R.push((R.esi >>> 0)); // 577467: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577468: call 0x68a160
        R.push((R.ebx >>> 0)); // 57746d: push ebx
        R.push(0xffffffff); // 57746e: push -1
        R.push(0xffffffff); // 577470: push -1
        R.push(0xffffffff); // 577472: push -1
        R.push((R.ebx >>> 0)); // 577474: push ebx
        R.push(0x12); // 577475: push 0x12
        R.push((R.esi >>> 0)); // 577477: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577478: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57747d: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577481: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577484: push ebx
        R.push((R.ecx >>> 0)); // 577485: push ecx
        R.push(0x1); // 577486: push 1
        R.push(0x5); // 577488: push 5
        R.push((R.ebx >>> 0)); // 57748a: push ebx
        R.push(0xa); // 57748b: push 0xa
        R.push(0x19); // 57748d: push 0x19
        R.push(0x13); // 57748f: push 0x13
        R.push((R.esi >>> 0)); // 577491: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577492: call 0x68a160
        R.push((R.ebx >>> 0)); // 577497: push ebx
        R.push(0xffffffff); // 577498: push -1
        R.push(0xffffffff); // 57749a: push -1
        R.push(0xffffffff); // 57749c: push -1
        R.push((R.ebx >>> 0)); // 57749e: push ebx
        R.push(0x13); // 57749f: push 0x13
        R.push((R.esi >>> 0)); // 5774a1: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5774a2: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5774a7: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5774ab: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5774ae: push ebx
        R.push((R.edx >>> 0)); // 5774af: push edx
        R.push(0x1); // 5774b0: push 1
        R.push(0x5); // 5774b2: push 5
        R.push((R.ebx >>> 0)); // 5774b4: push ebx
        R.push(0xb); // 5774b5: push 0xb
        R.push(0x2); // 5774b7: push 2
        R.push(0x14); // 5774b9: push 0x14
        R.push((R.esi >>> 0)); // 5774bb: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5774bc: call 0x68a160
        R.push((R.ebx >>> 0)); // 5774c1: push ebx
        R.push(0xffffffff); // 5774c2: push -1
        R.push(0xffffffff); // 5774c4: push -1
        R.push(0xffffffff); // 5774c6: push -1
        R.push((R.ebx >>> 0)); // 5774c8: push ebx
        R.push(0x14); // 5774c9: push 0x14
        R.push((R.esi >>> 0)); // 5774cb: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5774cc: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5774d1: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5774d5: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5774d8: push ebx
        R.push((R.eax >>> 0)); // 5774d9: push eax
        R.push(0x1); // 5774da: push 1
        R.push(0x5); // 5774dc: push 5
        R.push((R.ebx >>> 0)); // 5774de: push ebx
        R.push(0xb); // 5774df: push 0xb
        R.push(0x9); // 5774e1: push 9
        R.push(0x15); // 5774e3: push 0x15
        R.push((R.esi >>> 0)); // 5774e5: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5774e6: call 0x68a160
        R.push((R.ebx >>> 0)); // 5774eb: push ebx
        R.push(0xffffffff); // 5774ec: push -1
        R.push(0xffffffff); // 5774ee: push -1
        R.push(0xffffffff); // 5774f0: push -1
        R.push((R.ebx >>> 0)); // 5774f2: push ebx
        R.push(0x15); // 5774f3: push 0x15
        R.push((R.esi >>> 0)); // 5774f5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5774f6: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5774fb: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5774ff: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577502: push ebx
        R.push((R.ecx >>> 0)); // 577503: push ecx
        R.push(0x1); // 577504: push 1
        R.push(0x5); // 577506: push 5
        R.push((R.ebx >>> 0)); // 577508: push ebx
        R.push(0xb); // 577509: push 0xb
        R.push(0x10); // 57750b: push 0x10
        R.push(0x16); // 57750d: push 0x16
        R.push((R.esi >>> 0)); // 57750f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577510: call 0x68a160
        R.push((R.ebx >>> 0)); // 577515: push ebx
        R.push(0xffffffff); // 577516: push -1
        R.push(0xffffffff); // 577518: push -1
        R.push(0xffffffff); // 57751a: push -1
        R.push((R.ebx >>> 0)); // 57751c: push ebx
        R.push(0x16); // 57751d: push 0x16
        R.push((R.esi >>> 0)); // 57751f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577520: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577525: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577529: add esp, 0x40
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 57752c: lea ecx, [esp + 0xc]
        R.push(0xffffffff); // 577530: push -1
        R.push((R.edx >>> 0)); // 577532: push edx
        R.push(0xb); // 577533: push 0xb
        R.push(0x1); // 577535: push 1
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 577537: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x596) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57753c: mov cx, word ptr [esi + 0x596]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 577543: sub cx, word ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 577546: inc ecx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 577547: movsx eax, cx
        R.eax = (R.add((R.eax >>> 0), 0xfffffff3, 32)) | 0; // 57754a: add eax, -0xd
        R.sub((R.eax >>> 0), 0x6, 32); // 57754d: cmp eax, 6
        if (!R.cBE) { pc = 0x57794c; continue; } // 577550: ja 0x57794c
        pc = 0x577556; continue;
      case 0x577556:
        pc = [0x57755d, 0x5775ef, 0x577681, 0x577713, 0x5777a5, 0x577837, 0x57789f][R.eax >>> 0]; continue; // 577556: jmp dword ptr [eax*4 + 0x577f4c]
      case 0x57755d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57755d: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 577561: push ebx
        R.push((R.edx >>> 0)); // 577562: push edx
        R.push(0x1); // 577563: push 1
        R.push(0xffffffff); // 577565: push -1
        R.push((R.ebx >>> 0)); // 577567: push ebx
        R.push(0xb); // 577568: push 0xb
        R.push(0x14); // 57756a: push 0x14
        R.push(0x17); // 57756c: push 0x17
        R.push((R.esi >>> 0)); // 57756e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57756f: call 0x68a160
        R.push((R.ebx >>> 0)); // 577574: push ebx
        R.push(0xffffffff); // 577575: push -1
        R.push(0xffffffff); // 577577: push -1
        R.push(0xffffffff); // 577579: push -1
        R.push((R.ebx >>> 0)); // 57757b: push ebx
        R.push(0x17); // 57757c: push 0x17
        R.push((R.esi >>> 0)); // 57757e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57757f: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577584: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577588: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57758b: push ebx
        R.push((R.eax >>> 0)); // 57758c: push eax
        R.push(0x1); // 57758d: push 1
        R.push(0xffffffff); // 57758f: push -1
        R.push((R.ebx >>> 0)); // 577591: push ebx
        R.push(0xb); // 577592: push 0xb
        R.push(0x1b); // 577594: push 0x1b
        R.push(0x18); // 577596: push 0x18
        R.push((R.esi >>> 0)); // 577598: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577599: call 0x68a160
        R.push((R.ebx >>> 0)); // 57759e: push ebx
        R.push(0xffffffff); // 57759f: push -1
        R.push(0xffffffff); // 5775a1: push -1
        R.push(0xffffffff); // 5775a3: push -1
        R.push((R.ebx >>> 0)); // 5775a5: push ebx
        R.push(0x18); // 5775a6: push 0x18
        R.push((R.esi >>> 0)); // 5775a8: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5775a9: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5775ae: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5775b2: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5775b5: push ebx
        R.push((R.ecx >>> 0)); // 5775b6: push ecx
        R.push(0x2); // 5775b7: push 2
        R.push(0xffffffff); // 5775b9: push -1
        R.push((R.ebx >>> 0)); // 5775bb: push ebx
        R.push(0xb); // 5775bc: push 0xb
        R.push(0x1e); // 5775be: push 0x1e
        R.push(0x19); // 5775c0: push 0x19
        R.push((R.esi >>> 0)); // 5775c2: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5775c3: call 0x68a160
        R.push((R.ebx >>> 0)); // 5775c8: push ebx
        R.push(0xffffffff); // 5775c9: push -1
        R.push(0xffffffff); // 5775cb: push -1
        R.push(0xffffffff); // 5775cd: push -1
        R.push((R.ebx >>> 0)); // 5775cf: push ebx
        R.push(0x19); // 5775d0: push 0x19
        R.push((R.esi >>> 0)); // 5775d2: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5775d3: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5775d8: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5775dc: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5775df: push ebx
        R.push((R.edx >>> 0)); // 5775e0: push edx
        R.push(0x1); // 5775e1: push 1
        R.push(0xffffffff); // 5775e3: push -1
        R.push(0x1); // 5775e5: push 1
        R.push((R.ebx >>> 0)); // 5775e7: push ebx
        R.push(0x3); // 5775e8: push 3
        pc = 0x57792c; continue; // 5775ea: jmp 0x57792c
      case 0x5775ef:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5775ef: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5775f3: push ebx
        R.push((R.eax >>> 0)); // 5775f4: push eax
        R.push(0x1); // 5775f5: push 1
        R.push(0xffffffff); // 5775f7: push -1
        R.push((R.ebx >>> 0)); // 5775f9: push ebx
        R.push(0xb); // 5775fa: push 0xb
        R.push(0x15); // 5775fc: push 0x15
        R.push(0x17); // 5775fe: push 0x17
        R.push((R.esi >>> 0)); // 577600: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577601: call 0x68a160
        R.push((R.ebx >>> 0)); // 577606: push ebx
        R.push(0xffffffff); // 577607: push -1
        R.push(0xffffffff); // 577609: push -1
        R.push(0xffffffff); // 57760b: push -1
        R.push((R.ebx >>> 0)); // 57760d: push ebx
        R.push(0x17); // 57760e: push 0x17
        R.push((R.esi >>> 0)); // 577610: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577611: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577616: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57761a: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57761d: push ebx
        R.push((R.ecx >>> 0)); // 57761e: push ecx
        R.push(0x1); // 57761f: push 1
        R.push(0xffffffff); // 577621: push -1
        R.push((R.ebx >>> 0)); // 577623: push ebx
        R.push(0xb); // 577624: push 0xb
        R.push(0x1a); // 577626: push 0x1a
        R.push(0x18); // 577628: push 0x18
        R.push((R.esi >>> 0)); // 57762a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57762b: call 0x68a160
        R.push((R.ebx >>> 0)); // 577630: push ebx
        R.push(0xffffffff); // 577631: push -1
        R.push(0xffffffff); // 577633: push -1
        R.push(0xffffffff); // 577635: push -1
        R.push((R.ebx >>> 0)); // 577637: push ebx
        R.push(0x18); // 577638: push 0x18
        R.push((R.esi >>> 0)); // 57763a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57763b: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577640: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577644: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577647: push ebx
        R.push((R.edx >>> 0)); // 577648: push edx
        R.push(0x1); // 577649: push 1
        R.push(0xffffffff); // 57764b: push -1
        R.push((R.ebx >>> 0)); // 57764d: push ebx
        R.push(0xb); // 57764e: push 0xb
        R.push(0x1c); // 577650: push 0x1c
        R.push(0x19); // 577652: push 0x19
        R.push((R.esi >>> 0)); // 577654: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577655: call 0x68a160
        R.push((R.ebx >>> 0)); // 57765a: push ebx
        R.push(0xffffffff); // 57765b: push -1
        R.push(0xffffffff); // 57765d: push -1
        R.push(0xffffffff); // 57765f: push -1
        R.push((R.ebx >>> 0)); // 577661: push ebx
        R.push(0x19); // 577662: push 0x19
        R.push((R.esi >>> 0)); // 577664: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577665: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57766a: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57766e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577671: push ebx
        R.push((R.eax >>> 0)); // 577672: push eax
        R.push(0x1); // 577673: push 1
        R.push(0xffffffff); // 577675: push -1
        R.push(0x1); // 577677: push 1
        R.push((R.ebx >>> 0)); // 577679: push ebx
        R.push(0x1); // 57767a: push 1
        pc = 0x57792c; continue; // 57767c: jmp 0x57792c
      case 0x577681:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577681: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 577685: push ebx
        R.push((R.ecx >>> 0)); // 577686: push ecx
        R.push(0x1); // 577687: push 1
        R.push(0xffffffff); // 577689: push -1
        R.push((R.ebx >>> 0)); // 57768b: push ebx
        R.push(0xb); // 57768c: push 0xb
        R.push(0x16); // 57768e: push 0x16
        R.push(0x17); // 577690: push 0x17
        R.push((R.esi >>> 0)); // 577692: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577693: call 0x68a160
        R.push((R.ebx >>> 0)); // 577698: push ebx
        R.push(0xffffffff); // 577699: push -1
        R.push(0xffffffff); // 57769b: push -1
        R.push(0xffffffff); // 57769d: push -1
        R.push((R.ebx >>> 0)); // 57769f: push ebx
        R.push(0x17); // 5776a0: push 0x17
        R.push((R.esi >>> 0)); // 5776a2: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5776a3: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5776a8: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5776ac: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5776af: push ebx
        R.push((R.edx >>> 0)); // 5776b0: push edx
        R.push(0x1); // 5776b1: push 1
        R.push(0xffffffff); // 5776b3: push -1
        R.push((R.ebx >>> 0)); // 5776b5: push ebx
        R.push(0xb); // 5776b6: push 0xb
        R.push(0x1a); // 5776b8: push 0x1a
        R.push(0x18); // 5776ba: push 0x18
        R.push((R.esi >>> 0)); // 5776bc: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5776bd: call 0x68a160
        R.push((R.ebx >>> 0)); // 5776c2: push ebx
        R.push(0xffffffff); // 5776c3: push -1
        R.push(0xffffffff); // 5776c5: push -1
        R.push(0xffffffff); // 5776c7: push -1
        R.push((R.ebx >>> 0)); // 5776c9: push ebx
        R.push(0x18); // 5776ca: push 0x18
        R.push((R.esi >>> 0)); // 5776cc: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5776cd: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5776d2: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5776d6: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5776d9: push ebx
        R.push((R.eax >>> 0)); // 5776da: push eax
        R.push(0x1); // 5776db: push 1
        R.push(0xffffffff); // 5776dd: push -1
        R.push((R.ebx >>> 0)); // 5776df: push ebx
        R.push(0xb); // 5776e0: push 0xb
        R.push(0x1d); // 5776e2: push 0x1d
        pc = 0x5776e4; continue;
      case 0x5776e4:
        R.push(0x19); // 5776e4: push 0x19
        R.push((R.esi >>> 0)); // 5776e6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5776e7: call 0x68a160
        R.push((R.ebx >>> 0)); // 5776ec: push ebx
        R.push(0xffffffff); // 5776ed: push -1
        R.push(0xffffffff); // 5776ef: push -1
        R.push(0xffffffff); // 5776f1: push -1
        R.push((R.ebx >>> 0)); // 5776f3: push ebx
        R.push(0x19); // 5776f4: push 0x19
        R.push((R.esi >>> 0)); // 5776f6: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5776f7: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5776fc: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577700: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577703: push ebx
        R.push((R.ecx >>> 0)); // 577704: push ecx
        R.push(0x1); // 577705: push 1
        R.push(0xffffffff); // 577707: push -1
        R.push(0x1); // 577709: push 1
        R.push((R.ebx >>> 0)); // 57770b: push ebx
        R.push(0x1); // 57770c: push 1
        pc = 0x57792c; continue; // 57770e: jmp 0x57792c
      case 0x577713:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577713: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 577717: push ebx
        R.push((R.edx >>> 0)); // 577718: push edx
        R.push(0x1); // 577719: push 1
        R.push(0xffffffff); // 57771b: push -1
        R.push((R.ebx >>> 0)); // 57771d: push ebx
        R.push(0xb); // 57771e: push 0xb
        R.push(0x17); // 577720: push 0x17
        R.push(0x17); // 577722: push 0x17
        R.push((R.esi >>> 0)); // 577724: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577725: call 0x68a160
        R.push((R.ebx >>> 0)); // 57772a: push ebx
        R.push(0xffffffff); // 57772b: push -1
        R.push(0xffffffff); // 57772d: push -1
        R.push(0xffffffff); // 57772f: push -1
        R.push((R.ebx >>> 0)); // 577731: push ebx
        R.push(0x17); // 577732: push 0x17
        R.push((R.esi >>> 0)); // 577734: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577735: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57773a: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57773e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577741: push ebx
        R.push((R.eax >>> 0)); // 577742: push eax
        R.push(0x1); // 577743: push 1
        R.push(0xffffffff); // 577745: push -1
        R.push((R.ebx >>> 0)); // 577747: push ebx
        R.push(0xb); // 577748: push 0xb
        R.push(0x1a); // 57774a: push 0x1a
        R.push(0x18); // 57774c: push 0x18
        R.push((R.esi >>> 0)); // 57774e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57774f: call 0x68a160
        R.push((R.ebx >>> 0)); // 577754: push ebx
        R.push(0xffffffff); // 577755: push -1
        R.push(0xffffffff); // 577757: push -1
        R.push(0xffffffff); // 577759: push -1
        R.push((R.ebx >>> 0)); // 57775b: push ebx
        R.push(0x18); // 57775c: push 0x18
        R.push((R.esi >>> 0)); // 57775e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57775f: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577764: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577768: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57776b: push ebx
        R.push((R.ecx >>> 0)); // 57776c: push ecx
        R.push(0x1); // 57776d: push 1
        R.push(0xffffffff); // 57776f: push -1
        R.push((R.ebx >>> 0)); // 577771: push ebx
        R.push(0xb); // 577772: push 0xb
        R.push(0x1e); // 577774: push 0x1e
        R.push(0x19); // 577776: push 0x19
        R.push((R.esi >>> 0)); // 577778: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577779: call 0x68a160
        R.push((R.ebx >>> 0)); // 57777e: push ebx
        R.push(0xffffffff); // 57777f: push -1
        R.push(0xffffffff); // 577781: push -1
        R.push(0xffffffff); // 577783: push -1
        R.push((R.ebx >>> 0)); // 577785: push ebx
        R.push(0x19); // 577786: push 0x19
        R.push((R.esi >>> 0)); // 577788: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577789: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57778e: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577792: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577795: push ebx
        R.push((R.edx >>> 0)); // 577796: push edx
        R.push(0x1); // 577797: push 1
        R.push(0xffffffff); // 577799: push -1
        R.push(0x1); // 57779b: push 1
        R.push((R.ebx >>> 0)); // 57779d: push ebx
        R.push(0x1); // 57779e: push 1
        pc = 0x57792c; continue; // 5777a0: jmp 0x57792c
      case 0x5777a5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5777a5: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5777a9: push ebx
        R.push((R.eax >>> 0)); // 5777aa: push eax
        R.push(0x2); // 5777ab: push 2
        R.push(0xffffffff); // 5777ad: push -1
        R.push((R.ebx >>> 0)); // 5777af: push ebx
        R.push(0xb); // 5777b0: push 0xb
        R.push(0x15); // 5777b2: push 0x15
        R.push(0x17); // 5777b4: push 0x17
        R.push((R.esi >>> 0)); // 5777b6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5777b7: call 0x68a160
        R.push((R.ebx >>> 0)); // 5777bc: push ebx
        R.push(0xffffffff); // 5777bd: push -1
        R.push(0xffffffff); // 5777bf: push -1
        R.push(0xffffffff); // 5777c1: push -1
        R.push((R.ebx >>> 0)); // 5777c3: push ebx
        R.push(0x17); // 5777c4: push 0x17
        R.push((R.esi >>> 0)); // 5777c6: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5777c7: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5777cc: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5777d0: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5777d3: push ebx
        R.push((R.ecx >>> 0)); // 5777d4: push ecx
        R.push(0x1); // 5777d5: push 1
        R.push(0xffffffff); // 5777d7: push -1
        R.push((R.ebx >>> 0)); // 5777d9: push ebx
        R.push(0xb); // 5777da: push 0xb
        R.push(0x1a); // 5777dc: push 0x1a
        R.push(0x18); // 5777de: push 0x18
        R.push((R.esi >>> 0)); // 5777e0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5777e1: call 0x68a160
        R.push((R.ebx >>> 0)); // 5777e6: push ebx
        R.push(0xffffffff); // 5777e7: push -1
        R.push(0xffffffff); // 5777e9: push -1
        R.push(0xffffffff); // 5777eb: push -1
        R.push((R.ebx >>> 0)); // 5777ed: push ebx
        R.push(0x18); // 5777ee: push 0x18
        R.push((R.esi >>> 0)); // 5777f0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5777f1: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5777f6: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5777fa: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5777fd: push ebx
        R.push((R.edx >>> 0)); // 5777fe: push edx
        R.push(0x1); // 5777ff: push 1
        R.push(0xffffffff); // 577801: push -1
        R.push((R.ebx >>> 0)); // 577803: push ebx
        R.push(0xb); // 577804: push 0xb
        R.push(0x1f); // 577806: push 0x1f
        R.push(0x19); // 577808: push 0x19
        R.push((R.esi >>> 0)); // 57780a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57780b: call 0x68a160
        R.push((R.ebx >>> 0)); // 577810: push ebx
        R.push(0xffffffff); // 577811: push -1
        R.push(0xffffffff); // 577813: push -1
        R.push(0xffffffff); // 577815: push -1
        R.push((R.ebx >>> 0)); // 577817: push ebx
        R.push(0x19); // 577818: push 0x19
        R.push((R.esi >>> 0)); // 57781a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57781b: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577820: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577824: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577827: push ebx
        R.push((R.eax >>> 0)); // 577828: push eax
        R.push(0x2); // 577829: push 2
        R.push(0xffffffff); // 57782b: push -1
        R.push(0x1); // 57782d: push 1
        R.push((R.ebx >>> 0)); // 57782f: push ebx
        R.push(0x4); // 577830: push 4
        pc = 0x57792c; continue; // 577832: jmp 0x57792c
      case 0x577837:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577837: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57783b: push ebx
        R.push((R.ecx >>> 0)); // 57783c: push ecx
        R.push(0x2); // 57783d: push 2
        R.push(0xffffffff); // 57783f: push -1
        R.push((R.ebx >>> 0)); // 577841: push ebx
        R.push(0xb); // 577842: push 0xb
        R.push(0x16); // 577844: push 0x16
        R.push(0x17); // 577846: push 0x17
        R.push((R.esi >>> 0)); // 577848: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577849: call 0x68a160
        R.push((R.ebx >>> 0)); // 57784e: push ebx
        R.push(0xffffffff); // 57784f: push -1
        R.push(0xffffffff); // 577851: push -1
        R.push(0xffffffff); // 577853: push -1
        R.push((R.ebx >>> 0)); // 577855: push ebx
        R.push(0x17); // 577856: push 0x17
        R.push((R.esi >>> 0)); // 577858: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577859: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57785e: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577862: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577865: push ebx
        R.push((R.edx >>> 0)); // 577866: push edx
        R.push(0x1); // 577867: push 1
        R.push(0xffffffff); // 577869: push -1
        R.push((R.ebx >>> 0)); // 57786b: push ebx
        R.push(0xb); // 57786c: push 0xb
        R.push(0x1a); // 57786e: push 0x1a
        R.push(0x18); // 577870: push 0x18
        R.push((R.esi >>> 0)); // 577872: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577873: call 0x68a160
        R.push((R.ebx >>> 0)); // 577878: push ebx
        R.push(0xffffffff); // 577879: push -1
        R.push(0xffffffff); // 57787b: push -1
        R.push(0xffffffff); // 57787d: push -1
        R.push((R.ebx >>> 0)); // 57787f: push ebx
        R.push(0x18); // 577880: push 0x18
        R.push((R.esi >>> 0)); // 577882: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577883: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577888: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57788c: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57788f: push ebx
        R.push((R.eax >>> 0)); // 577890: push eax
        R.push(0x2); // 577891: push 2
        R.push(0xffffffff); // 577893: push -1
        R.push((R.ebx >>> 0)); // 577895: push ebx
        R.push(0xb); // 577896: push 0xb
        R.push(0x1c); // 577898: push 0x1c
        pc = 0x5776e4; continue; // 57789a: jmp 0x5776e4
      case 0x57789f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57789f: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5778a3: push ebx
        R.push((R.edx >>> 0)); // 5778a4: push edx
        R.push(0x1); // 5778a5: push 1
        R.push(0xffffffff); // 5778a7: push -1
        R.push((R.ebx >>> 0)); // 5778a9: push ebx
        R.push(0xb); // 5778aa: push 0xb
        R.push(0x1a); // 5778ac: push 0x1a
        R.push(0x17); // 5778ae: push 0x17
        R.push((R.esi >>> 0)); // 5778b0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5778b1: call 0x68a160
        R.push((R.ebx >>> 0)); // 5778b6: push ebx
        R.push(0xffffffff); // 5778b7: push -1
        R.push(0xffffffff); // 5778b9: push -1
        R.push(0xffffffff); // 5778bb: push -1
        R.push((R.ebx >>> 0)); // 5778bd: push ebx
        R.push(0x17); // 5778be: push 0x17
        R.push((R.esi >>> 0)); // 5778c0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5778c1: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5778c6: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5778ca: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5778cd: push ebx
        R.push((R.eax >>> 0)); // 5778ce: push eax
        R.push(0x2); // 5778cf: push 2
        R.push(0xffffffff); // 5778d1: push -1
        R.push((R.ebx >>> 0)); // 5778d3: push ebx
        R.push(0xb); // 5778d4: push 0xb
        R.push(0x1c); // 5778d6: push 0x1c
        R.push(0x18); // 5778d8: push 0x18
        R.push((R.esi >>> 0)); // 5778da: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5778db: call 0x68a160
        R.push((R.ebx >>> 0)); // 5778e0: push ebx
        R.push(0xffffffff); // 5778e1: push -1
        R.push(0xffffffff); // 5778e3: push -1
        R.push(0xffffffff); // 5778e5: push -1
        R.push((R.ebx >>> 0)); // 5778e7: push ebx
        R.push(0x18); // 5778e8: push 0x18
        R.push((R.esi >>> 0)); // 5778ea: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5778eb: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5778f0: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5778f4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5778f7: push ebx
        R.push((R.ecx >>> 0)); // 5778f8: push ecx
        R.push(0x1); // 5778f9: push 1
        R.push(0xffffffff); // 5778fb: push -1
        R.push(0x1); // 5778fd: push 1
        R.push((R.ebx >>> 0)); // 5778ff: push ebx
        R.push(0x2); // 577900: push 2
        R.push(0x19); // 577902: push 0x19
        R.push((R.esi >>> 0)); // 577904: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577905: call 0x68a160
        R.push((R.ebx >>> 0)); // 57790a: push ebx
        R.push(0xffffffff); // 57790b: push -1
        R.push(0xffffffff); // 57790d: push -1
        R.push(0xffffffff); // 57790f: push -1
        R.push((R.ebx >>> 0)); // 577911: push ebx
        R.push(0x19); // 577912: push 0x19
        R.push((R.esi >>> 0)); // 577914: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577915: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57791a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57791e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577921: push ebx
        R.push((R.edx >>> 0)); // 577922: push edx
        R.push(0x2); // 577923: push 2
        R.push(0xffffffff); // 577925: push -1
        R.push(0x1); // 577927: push 1
        R.push((R.ebx >>> 0)); // 577929: push ebx
        R.push(0x5); // 57792a: push 5
        pc = 0x57792c; continue;
      case 0x57792c:
        R.push(0x1a); // 57792c: push 0x1a
        R.push((R.esi >>> 0)); // 57792e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57792f: call 0x68a160
        R.push((R.ebx >>> 0)); // 577934: push ebx
        R.push(0xffffffff); // 577935: push -1
        R.push(0xffffffff); // 577937: push -1
        R.push(0xffffffff); // 577939: push -1
        R.push((R.ebx >>> 0)); // 57793b: push ebx
        R.push(0x1a); // 57793c: push 0x1a
        R.push((R.esi >>> 0)); // 57793e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57793f: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577944: add esp, 0x40
        pc = 0x577a4f; continue; // 577947: jmp 0x577a4f
      case 0x57794c:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 57794c: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 577953: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 577957: push eax
        R.push((R.ecx >>> 0)); // 577958: push ecx
        R.push((R.ebx >>> 0)); // 577959: push ebx
        R.push((R.ebx >>> 0)); // 57795a: push ebx
        R.push(0x9c4424); // 57795b: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 577960: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 577965: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 577968: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 57796f: lea eax, [esp + 0x14]
        R.push(0x161); // 577973: push 0x161
        R.push((R.edx >>> 0)); // 577978: push edx
        R.push((R.eax >>> 0)); // 577979: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57797a: call 0x90d130
        R.push((R.eax >>> 0)); // 57797f: push eax
        R.push(0x9870e8); // 577980: push 0x9870e8
        R.push(0xae24d0); // 577985: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57798a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57798f: push ebx
        R.push(0xae24d0); // 577990: push 0xae24d0
        R.push(0x9870e0); // 577995: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 57799a: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57799f: mov dword ptr [0xb67a34], ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5779a5: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5779a9: push ebx
        R.push((R.ecx >>> 0)); // 5779aa: push ecx
        R.push(0x1); // 5779ab: push 1
        R.push(0x5); // 5779ad: push 5
        R.push((R.ebx >>> 0)); // 5779af: push ebx
        R.push(0xb); // 5779b0: push 0xb
        R.push(0x1a); // 5779b2: push 0x1a
        R.push(0x17); // 5779b4: push 0x17
        R.push((R.esi >>> 0)); // 5779b6: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 5779b7: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 5779bc: add esp, 0x48
        R.push((R.ebx >>> 0)); // 5779bf: push ebx
        R.push(0xffffffff); // 5779c0: push -1
        R.push(0xffffffff); // 5779c2: push -1
        R.push(0xffffffff); // 5779c4: push -1
        R.push((R.ebx >>> 0)); // 5779c6: push ebx
        R.push(0x17); // 5779c7: push 0x17
        R.push((R.esi >>> 0)); // 5779c9: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5779ca: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5779cf: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5779d3: push ebx
        R.push((R.edx >>> 0)); // 5779d4: push edx
        R.push(0x2); // 5779d5: push 2
        R.push((R.ebx >>> 0)); // 5779d7: push ebx
        R.push((R.ebx >>> 0)); // 5779d8: push ebx
        R.push(0xb); // 5779d9: push 0xb
        R.push(0x1c); // 5779db: push 0x1c
        R.push(0x18); // 5779dd: push 0x18
        R.push((R.esi >>> 0)); // 5779df: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5779e0: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5779e5: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5779e8: push ebx
        R.push(0xffffffff); // 5779e9: push -1
        R.push(0xffffffff); // 5779eb: push -1
        R.push(0xffffffff); // 5779ed: push -1
        R.push((R.ebx >>> 0)); // 5779ef: push ebx
        R.push(0x18); // 5779f0: push 0x18
        R.push((R.esi >>> 0)); // 5779f2: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5779f3: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5779f8: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5779fc: push ebx
        R.push((R.eax >>> 0)); // 5779fd: push eax
        R.push(0x1); // 5779fe: push 1
        R.push(0xffffffff); // 577a00: push -1
        R.push(0x1); // 577a02: push 1
        R.push((R.ebx >>> 0)); // 577a04: push ebx
        R.push(0x2); // 577a05: push 2
        R.push(0x19); // 577a07: push 0x19
        R.push((R.esi >>> 0)); // 577a09: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 577a0a: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577a0f: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577a12: push ebx
        R.push(0xffffffff); // 577a13: push -1
        R.push(0xffffffff); // 577a15: push -1
        R.push(0xffffffff); // 577a17: push -1
        R.push((R.ebx >>> 0)); // 577a19: push ebx
        R.push(0x19); // 577a1a: push 0x19
        R.push((R.esi >>> 0)); // 577a1c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 577a1d: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577a22: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 577a26: push ebx
        R.push((R.ecx >>> 0)); // 577a27: push ecx
        R.push(0x2); // 577a28: push 2
        R.push(0xffffffff); // 577a2a: push -1
        R.push(0x1); // 577a2c: push 1
        R.push((R.ebx >>> 0)); // 577a2e: push ebx
        R.push(0x5); // 577a2f: push 5
        R.push(0x1a); // 577a31: push 0x1a
        R.push((R.esi >>> 0)); // 577a33: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 577a34: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577a39: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577a3c: push ebx
        R.push(0xffffffff); // 577a3d: push -1
        R.push(0xffffffff); // 577a3f: push -1
        R.push(0xffffffff); // 577a41: push -1
        R.push((R.ebx >>> 0)); // 577a43: push ebx
        R.push(0x1a); // 577a44: push 0x1a
        R.push((R.esi >>> 0)); // 577a46: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 577a47: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 577a4c: add esp, 0x1c
        pc = 0x577a4f; continue;
      case 0x577a4f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577a4f: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 577a53: push ebx
        R.push((R.edx >>> 0)); // 577a54: push edx
        R.push(0x1); // 577a55: push 1
        R.push(0x5); // 577a57: push 5
        R.push(0x1); // 577a59: push 1
        R.push((R.ebx >>> 0)); // 577a5b: push ebx
        R.push(0xd); // 577a5c: push 0xd
        R.push(0x1b); // 577a5e: push 0x1b
        R.push((R.esi >>> 0)); // 577a60: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577a61: call 0x68a160
        R.push((R.ebx >>> 0)); // 577a66: push ebx
        R.push(0xffffffff); // 577a67: push -1
        R.push(0xffffffff); // 577a69: push -1
        R.push(0xffffffff); // 577a6b: push -1
        R.push((R.ebx >>> 0)); // 577a6d: push ebx
        R.push(0x1b); // 577a6e: push 0x1b
        R.push((R.esi >>> 0)); // 577a70: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577a71: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577a76: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577a7a: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577a7d: push ebx
        R.push((R.eax >>> 0)); // 577a7e: push eax
        R.push(0x1); // 577a7f: push 1
        R.push(0x5); // 577a81: push 5
        R.push(0x1); // 577a83: push 1
        R.push((R.ebx >>> 0)); // 577a85: push ebx
        R.push(0x14); // 577a86: push 0x14
        R.push(0x1c); // 577a88: push 0x1c
        R.push((R.esi >>> 0)); // 577a8a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577a8b: call 0x68a160
        R.push((R.ebx >>> 0)); // 577a90: push ebx
        R.push(0xffffffff); // 577a91: push -1
        R.push(0xffffffff); // 577a93: push -1
        R.push(0xffffffff); // 577a95: push -1
        R.push((R.ebx >>> 0)); // 577a97: push ebx
        R.push(0x1c); // 577a98: push 0x1c
        R.push((R.esi >>> 0)); // 577a9a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577a9b: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577aa0: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577aa4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577aa7: push ebx
        R.push((R.ecx >>> 0)); // 577aa8: push ecx
        R.push(0x1); // 577aa9: push 1
        R.push(0x5); // 577aab: push 5
        R.push(0x1); // 577aad: push 1
        R.push(0x1); // 577aaf: push 1
        R.push(0x3); // 577ab1: push 3
        R.push(0x1d); // 577ab3: push 0x1d
        R.push((R.esi >>> 0)); // 577ab5: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577ab6: call 0x68a160
        R.push((R.ebx >>> 0)); // 577abb: push ebx
        R.push(0xffffffff); // 577abc: push -1
        R.push(0xffffffff); // 577abe: push -1
        R.push(0xffffffff); // 577ac0: push -1
        R.push((R.ebx >>> 0)); // 577ac2: push ebx
        R.push(0x1d); // 577ac3: push 0x1d
        R.push((R.esi >>> 0)); // 577ac5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577ac6: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577acb: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577acf: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577ad2: push ebx
        R.push((R.edx >>> 0)); // 577ad3: push edx
        R.push(0x1); // 577ad4: push 1
        R.push(0x5); // 577ad6: push 5
        R.push(0x1); // 577ad8: push 1
        R.push(0x1); // 577ada: push 1
        R.push(0xa); // 577adc: push 0xa
        R.push(0x1e); // 577ade: push 0x1e
        R.push((R.esi >>> 0)); // 577ae0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577ae1: call 0x68a160
        R.push((R.ebx >>> 0)); // 577ae6: push ebx
        R.push(0xffffffff); // 577ae7: push -1
        R.push(0xffffffff); // 577ae9: push -1
        R.push(0xffffffff); // 577aeb: push -1
        R.push((R.ebx >>> 0)); // 577aed: push ebx
        R.push(0x1e); // 577aee: push 0x1e
        R.push((R.esi >>> 0)); // 577af0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577af1: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577af6: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577af9: push ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577afa: mov ax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 577afe: push eax
        R.push(0x1); // 577aff: push 1
        R.push(0x5); // 577b01: push 5
        R.push(0x1); // 577b03: push 1
        R.push(0x1); // 577b05: push 1
        R.push(0x11); // 577b07: push 0x11
        R.push(0x1f); // 577b09: push 0x1f
        R.push((R.esi >>> 0)); // 577b0b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577b0c: call 0x68a160
        R.push((R.ebx >>> 0)); // 577b11: push ebx
        R.push(0xffffffff); // 577b12: push -1
        R.push(0xffffffff); // 577b14: push -1
        R.push(0xffffffff); // 577b16: push -1
        R.push((R.ebx >>> 0)); // 577b18: push ebx
        R.push(0x1f); // 577b19: push 0x1f
        R.push((R.esi >>> 0)); // 577b1b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577b1c: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577b21: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577b25: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577b28: push ebx
        R.push((R.ecx >>> 0)); // 577b29: push ecx
        R.push(0x2); // 577b2a: push 2
        R.push(0x1); // 577b2c: push 1
        R.push(0x1); // 577b2e: push 1
        R.push(0x1); // 577b30: push 1
        R.push(0x14); // 577b32: push 0x14
        R.push(0x20); // 577b34: push 0x20
        R.push((R.esi >>> 0)); // 577b36: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577b37: call 0x68a160
        R.push((R.ebx >>> 0)); // 577b3c: push ebx
        R.push(0xffffffff); // 577b3d: push -1
        R.push(0xffffffff); // 577b3f: push -1
        R.push(0xffffffff); // 577b41: push -1
        R.push((R.ebx >>> 0)); // 577b43: push ebx
        R.push(0x20); // 577b44: push 0x20
        R.push((R.esi >>> 0)); // 577b46: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577b47: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577b4c: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577b50: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577b53: push ebx
        R.push((R.edx >>> 0)); // 577b54: push edx
        R.push(0x1); // 577b55: push 1
        R.push(0x5); // 577b57: push 5
        R.push(0x1); // 577b59: push 1
        R.push(0x1); // 577b5b: push 1
        R.push(0x18); // 577b5d: push 0x18
        R.push(0x21); // 577b5f: push 0x21
        R.push((R.esi >>> 0)); // 577b61: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577b62: call 0x68a160
        R.push((R.ebx >>> 0)); // 577b67: push ebx
        R.push(0xffffffff); // 577b68: push -1
        R.push(0xffffffff); // 577b6a: push -1
        R.push(0xffffffff); // 577b6c: push -1
        R.push((R.ebx >>> 0)); // 577b6e: push ebx
        R.push(0x21); // 577b6f: push 0x21
        R.push((R.esi >>> 0)); // 577b71: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577b72: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577b77: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577b7b: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577b7e: push ebx
        R.push((R.eax >>> 0)); // 577b7f: push eax
        R.push(0x1); // 577b80: push 1
        R.push(0x5); // 577b82: push 5
        R.push(0x1); // 577b84: push 1
        R.push(0x2); // 577b86: push 2
        R.push(0x3); // 577b88: push 3
        R.push(0x22); // 577b8a: push 0x22
        R.push((R.esi >>> 0)); // 577b8c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577b8d: call 0x68a160
        R.push((R.ebx >>> 0)); // 577b92: push ebx
        R.push(0xffffffff); // 577b93: push -1
        R.push(0xffffffff); // 577b95: push -1
        R.push(0xffffffff); // 577b97: push -1
        R.push((R.ebx >>> 0)); // 577b99: push ebx
        R.push(0x22); // 577b9a: push 0x22
        R.push((R.esi >>> 0)); // 577b9c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577b9d: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577ba2: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577ba6: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577ba9: push ebx
        R.push((R.ecx >>> 0)); // 577baa: push ecx
        R.push(0x2); // 577bab: push 2
        R.push(0x2); // 577bad: push 2
        R.push(0x1); // 577baf: push 1
        R.push(0x2); // 577bb1: push 2
        R.push(0x7); // 577bb3: push 7
        R.push(0x23); // 577bb5: push 0x23
        R.push((R.esi >>> 0)); // 577bb7: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577bb8: call 0x68a160
        R.push((R.ebx >>> 0)); // 577bbd: push ebx
        R.push(0xffffffff); // 577bbe: push -1
        R.push(0xffffffff); // 577bc0: push -1
        R.push(0xffffffff); // 577bc2: push -1
        R.push((R.ebx >>> 0)); // 577bc4: push ebx
        R.push(0x23); // 577bc5: push 0x23
        R.push((R.esi >>> 0)); // 577bc7: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577bc8: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577bcd: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577bd1: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577bd4: push ebx
        R.push((R.edx >>> 0)); // 577bd5: push edx
        R.push(0x1); // 577bd6: push 1
        R.push(0x5); // 577bd8: push 5
        R.push(0x1); // 577bda: push 1
        R.push(0x2); // 577bdc: push 2
        R.push(0xa); // 577bde: push 0xa
        R.push(0x24); // 577be0: push 0x24
        R.push((R.esi >>> 0)); // 577be2: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577be3: call 0x68a160
        R.push((R.ebx >>> 0)); // 577be8: push ebx
        R.push(0xffffffff); // 577be9: push -1
        R.push(0xffffffff); // 577beb: push -1
        R.push(0xffffffff); // 577bed: push -1
        R.push((R.ebx >>> 0)); // 577bef: push ebx
        R.push(0x24); // 577bf0: push 0x24
        R.push((R.esi >>> 0)); // 577bf2: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577bf3: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577bf8: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577bfc: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577bff: push ebx
        R.push((R.eax >>> 0)); // 577c00: push eax
        R.push(0x2); // 577c01: push 2
        R.push(0x1); // 577c03: push 1
        R.push(0x1); // 577c05: push 1
        R.push(0x2); // 577c07: push 2
        R.push(0x11); // 577c09: push 0x11
        R.push(0x25); // 577c0b: push 0x25
        R.push((R.esi >>> 0)); // 577c0d: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577c0e: call 0x68a160
        R.push((R.ebx >>> 0)); // 577c13: push ebx
        R.push(0xffffffff); // 577c14: push -1
        R.push(0xffffffff); // 577c16: push -1
        R.push(0xffffffff); // 577c18: push -1
        R.push((R.ebx >>> 0)); // 577c1a: push ebx
        R.push(0x25); // 577c1b: push 0x25
        R.push((R.esi >>> 0)); // 577c1d: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577c1e: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577c23: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577c27: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577c2a: push ebx
        R.push((R.ecx >>> 0)); // 577c2b: push ecx
        R.push(0x1); // 577c2c: push 1
        R.push(0x5); // 577c2e: push 5
        R.push(0x1); // 577c30: push 1
        R.push(0x2); // 577c32: push 2
        R.push(0x18); // 577c34: push 0x18
        R.push(0x26); // 577c36: push 0x26
        R.push((R.esi >>> 0)); // 577c38: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577c39: call 0x68a160
        R.push((R.ebx >>> 0)); // 577c3e: push ebx
        R.push(0xffffffff); // 577c3f: push -1
        R.push(0xffffffff); // 577c41: push -1
        R.push(0xffffffff); // 577c43: push -1
        R.push((R.ebx >>> 0)); // 577c45: push ebx
        R.push(0x26); // 577c46: push 0x26
        R.push((R.esi >>> 0)); // 577c48: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577c49: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577c4e: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577c52: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577c55: push ebx
        R.push((R.edx >>> 0)); // 577c56: push edx
        R.push(0x1); // 577c57: push 1
        R.push(0x5); // 577c59: push 5
        R.push(0x1); // 577c5b: push 1
        R.push(0x2); // 577c5d: push 2
        R.push(0x1f); // 577c5f: push 0x1f
        R.push(0x27); // 577c61: push 0x27
        R.push((R.esi >>> 0)); // 577c63: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577c64: call 0x68a160
        R.push((R.ebx >>> 0)); // 577c69: push ebx
        R.push(0xffffffff); // 577c6a: push -1
        R.push(0xffffffff); // 577c6c: push -1
        R.push(0xffffffff); // 577c6e: push -1
        R.push((R.ebx >>> 0)); // 577c70: push ebx
        R.push(0x27); // 577c71: push 0x27
        R.push((R.esi >>> 0)); // 577c73: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577c74: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577c79: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577c7d: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577c80: push ebx
        R.push((R.eax >>> 0)); // 577c81: push eax
        R.push(0x1); // 577c82: push 1
        R.push(0x5); // 577c84: push 5
        R.push(0x1); // 577c86: push 1
        R.push(0x3); // 577c88: push 3
        R.push(0x7); // 577c8a: push 7
        R.push(0x28); // 577c8c: push 0x28
        R.push((R.esi >>> 0)); // 577c8e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577c8f: call 0x68a160
        R.push((R.ebx >>> 0)); // 577c94: push ebx
        R.push(0xffffffff); // 577c95: push -1
        R.push(0xffffffff); // 577c97: push -1
        R.push(0xffffffff); // 577c99: push -1
        R.push((R.ebx >>> 0)); // 577c9b: push ebx
        R.push(0x28); // 577c9c: push 0x28
        R.push((R.esi >>> 0)); // 577c9e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577c9f: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577ca4: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577ca8: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577cab: push ebx
        R.push((R.ecx >>> 0)); // 577cac: push ecx
        R.push(0x1); // 577cad: push 1
        R.push(0x5); // 577caf: push 5
        R.push(0x1); // 577cb1: push 1
        R.push(0x3); // 577cb3: push 3
        R.push(0xe); // 577cb5: push 0xe
        R.push(0x29); // 577cb7: push 0x29
        R.push((R.esi >>> 0)); // 577cb9: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577cba: call 0x68a160
        R.push((R.ebx >>> 0)); // 577cbf: push ebx
        R.push(0xffffffff); // 577cc0: push -1
        R.push(0xffffffff); // 577cc2: push -1
        R.push(0xffffffff); // 577cc4: push -1
        R.push((R.ebx >>> 0)); // 577cc6: push ebx
        R.push(0x29); // 577cc7: push 0x29
        R.push((R.esi >>> 0)); // 577cc9: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577cca: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577ccf: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577cd3: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577cd6: push ebx
        R.push((R.edx >>> 0)); // 577cd7: push edx
        R.push(0x2); // 577cd8: push 2
        R.push((R.ebx >>> 0)); // 577cda: push ebx
        R.push(0x1); // 577cdb: push 1
        R.push(0x3); // 577cdd: push 3
        R.push(0x10); // 577cdf: push 0x10
        R.push(0x2a); // 577ce1: push 0x2a
        R.push((R.esi >>> 0)); // 577ce3: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577ce4: call 0x68a160
        R.push((R.ebx >>> 0)); // 577ce9: push ebx
        R.push(0xffffffff); // 577cea: push -1
        R.push(0xffffffff); // 577cec: push -1
        R.push(0xffffffff); // 577cee: push -1
        R.push((R.ebx >>> 0)); // 577cf0: push ebx
        R.push(0x2a); // 577cf1: push 0x2a
        R.push((R.esi >>> 0)); // 577cf3: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577cf4: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577cf9: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577cfd: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577d00: push ebx
        R.push((R.eax >>> 0)); // 577d01: push eax
        R.push(0x1); // 577d02: push 1
        R.push(0x5); // 577d04: push 5
        R.push(0x1); // 577d06: push 1
        R.push(0x3); // 577d08: push 3
        R.push(0x15); // 577d0a: push 0x15
        R.push(0x2b); // 577d0c: push 0x2b
        R.push((R.esi >>> 0)); // 577d0e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577d0f: call 0x68a160
        R.push((R.ebx >>> 0)); // 577d14: push ebx
        R.push(0xffffffff); // 577d15: push -1
        R.push(0xffffffff); // 577d17: push -1
        R.push(0xffffffff); // 577d19: push -1
        R.push((R.ebx >>> 0)); // 577d1b: push ebx
        R.push(0x2b); // 577d1c: push 0x2b
        R.push((R.esi >>> 0)); // 577d1e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577d1f: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577d24: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577d28: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577d2b: push ebx
        R.push((R.ecx >>> 0)); // 577d2c: push ecx
        R.push(0x1); // 577d2d: push 1
        R.push(0x5); // 577d2f: push 5
        R.push(0x1); // 577d31: push 1
        R.push(0x3); // 577d33: push 3
        R.push(0x1c); // 577d35: push 0x1c
        R.push(0x2c); // 577d37: push 0x2c
        R.push((R.esi >>> 0)); // 577d39: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577d3a: call 0x68a160
        R.push((R.ebx >>> 0)); // 577d3f: push ebx
        R.push(0xffffffff); // 577d40: push -1
        R.push(0xffffffff); // 577d42: push -1
        R.push(0xffffffff); // 577d44: push -1
        R.push((R.ebx >>> 0)); // 577d46: push ebx
        R.push(0x2c); // 577d47: push 0x2c
        R.push((R.esi >>> 0)); // 577d49: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577d4a: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 577d4f: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577d53: add esp, 0x40
        R.push((R.ebx >>> 0)); // 577d56: push ebx
        R.push((R.edx >>> 0)); // 577d57: push edx
        R.push(0x1); // 577d58: push 1
        R.push(0x6); // 577d5a: push 6
        R.push(0x1); // 577d5c: push 1
        R.push(0x4); // 577d5e: push 4
        R.push(0x6); // 577d60: push 6
        R.push(0x2d); // 577d62: push 0x2d
        R.push((R.esi >>> 0)); // 577d64: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 577d65: call 0x68a160
        R.push((R.ebx >>> 0)); // 577d6a: push ebx
        R.push(0xffffffff); // 577d6b: push -1
        R.push(0xffffffff); // 577d6d: push -1
        R.push(0xffffffff); // 577d6f: push -1
        R.push((R.ebx >>> 0)); // 577d71: push ebx
        R.push(0x2d); // 577d72: push 0x2d
        R.push((R.esi >>> 0)); // 577d74: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 577d75: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577d7a: add esp, 0x40
        R.eax = ((R.esi >>> 0)) | 0; // 577d7d: mov eax, esi
        R.edi = (R.pop()) | 0; // 577d7f: pop edi
        R.esi = (R.pop()) | 0; // 577d80: pop esi
        R.ebx = (R.pop()) | 0; // 577d81: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 577d82: add esp, 0x208
        return R.ret(4); // 577d88: ret 0x10
      case 0x577d8b:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 577d8b: xor ebx, ebx
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 577d8d: cmp al, bl
        if (!R.zf) { pc = 0x577e29; continue; } // 577d8f: jne 0x577e29
        pc = 0x577d95; continue;
      case 0x577d95:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 577d95: mov eax, dword ptr [esp + 0x224]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 577d9c: cmp eax, ebx
        if (R.zf) { pc = 0x577da2; continue; } // 577d9e: je 0x577da2
        pc = 0x577da0; continue;
      case 0x577da0:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 577da0: mov dword ptr [eax], ebx
        pc = 0x577da2; continue;
      case 0x577da2:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 577da2: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 577da9: mov ecx, dword ptr [esp + 0x220]
        R.push(0xd0); // 577db0: push 0xd0
        R.m.w16(((R.eax) | 0) >>> 0, 0x2); // 577db5: mov word ptr [eax], 2
        R.m.w16(((R.ecx) | 0) >>> 0, 0xa0); // 577dba: mov word ptr [ecx], 0xa0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 577dbf: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 577dc4: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 577dc6: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 577dc9: cmp esi, ebx
        if (!R.zf) { pc = 0x577e37; continue; } // 577dcb: jne 0x577e37
        pc = 0x577dcd; continue;
      case 0x577dcd:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 577dcd: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 577dd4: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 577dd8: push edx
        R.push((R.eax >>> 0)); // 577dd9: push eax
        R.push((R.ebx >>> 0)); // 577dda: push ebx
        R.push((R.ebx >>> 0)); // 577ddb: push ebx
        R.push(0x9c4424); // 577ddc: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 577de1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 577de6: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 577de9: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 577df0: lea edx, [esp + 0x14]
        R.push(0x1ba); // 577df4: push 0x1ba
        R.push((R.ecx >>> 0)); // 577df9: push ecx
        pc = 0x577dfa; continue;
      case 0x577dfa:
        R.push((R.edx >>> 0)); // 577dfa: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 577dfb: call 0x90d130
        R.push((R.eax >>> 0)); // 577e00: push eax
        R.push(0x9870e8); // 577e01: push 0x9870e8
        R.push(0xae24d0); // 577e06: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 577e0b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 577e10: push ebx
        R.push(0xae24d0); // 577e11: push 0xae24d0
        R.push(0x9870e0); // 577e16: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 577e1b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 577e20: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 577e23: mov dword ptr [0xb67a34], ebx
        pc = 0x577e29; continue;
      case 0x577e29:
        R.edi = (R.pop()) | 0; // 577e29: pop edi
        R.esi = (R.pop()) | 0; // 577e2a: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 577e2b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 577e2d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 577e2e: add esp, 0x208
        return R.ret(4); // 577e34: ret 0x10
      case 0x577e37:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 577e37: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 577e3b: push eax
        R.push((R.ebx >>> 0)); // 577e3c: push ebx
        R.push(0x1); // 577e3d: push 1
        R.push(0x4); // 577e3f: push 4
        R.push(0x7); // 577e41: push 7
        R.push((R.ebx >>> 0)); // 577e43: push ebx
        R.push((R.esi >>> 0)); // 577e44: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 577e45: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 577e4a: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 577e4e: push ebx
        R.push((R.ecx >>> 0)); // 577e4f: push ecx
        R.push(0x1); // 577e50: push 1
        R.push(0x5); // 577e52: push 5
        R.push(0x1); // 577e54: push 1
        R.push(0x4); // 577e56: push 4
        R.push(0xc); // 577e58: push 0xc
        R.push((R.ebx >>> 0)); // 577e5a: push ebx
        R.push((R.esi >>> 0)); // 577e5b: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 577e5c: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x82); // 577e61: mov word ptr [esi + 7], 0x82
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 577e67: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 577e6b: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x204); // 577e6f: mov word ptr [esi + 0xd], 0x204
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x5); // 577e75: mov byte ptr [esi + 0x17], 5
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, 0x4); // 577e79: mov word ptr [esi + 0x18], 4
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x2); // 577e7f: mov word ptr [esi + 0x1a], 2
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, 0x4); // 577e85: mov word ptr [esi + 0x1c], 4
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 577e8b: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 577e91: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 577e95: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 577e98: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x4); // 577e9c: mov byte ptr [esi + 0x22], 4
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 577ea0: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 577ea3: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 577ea6: mov dword ptr [esi + 0x64], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 577ea9: movsx edx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577ead: add esp, 0x40
        R.push((R.edx >>> 0)); // 577eb0: push edx
        R.push(0x3); // 577eb1: push 3
        R.push(0x1); // 577eb3: push 1
        R.push(0x4); // 577eb5: push 4
        R.push(0x11); // 577eb7: push 0x11
        R.push(0x1); // 577eb9: push 1
        R.push((R.esi >>> 0)); // 577ebb: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 577ebc: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 577ec1: movsx eax, word ptr [edi + 0x40]
        R.push(0x4); // 577ec5: push 4
        R.edi = (0x1) | 0; // 577ec7: mov edi, 1
        R.push((R.eax >>> 0)); // 577ecc: push eax
        R.push((R.edi >>> 0)); // 577ecd: push edi
        R.push(0x5); // 577ece: push 5
        R.push((R.edi >>> 0)); // 577ed0: push edi
        R.push(0x4); // 577ed1: push 4
        R.push(0x1a); // 577ed3: push 0x1a
        R.push((R.edi >>> 0)); // 577ed5: push edi
        R.push((R.esi >>> 0)); // 577ed6: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 577ed7: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 577edc: add esp, 0x40
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 577edf: mov word ptr [esi + 0x71], di
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 577ee3: mov word ptr [esi + 0x82], di
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x96); // 577eea: mov word ptr [esi + 0x6f], 0x96
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 577ef0: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x3); // 577ef4: mov word ptr [esi + 0x75], 3
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x5); // 577efa: mov byte ptr [esi + 0x7f], 5
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x2); // 577efe: mov word ptr [esi + 0x80], 2
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 577f07: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 577f0e: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 577f12: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 577f19: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 577f1f: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 577f26: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 577f2c: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 577f32: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 577f38: mov dword ptr [esi + 0xcc], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 577f3e: mov eax, esi
        R.edi = (R.pop()) | 0; // 577f40: pop edi
        R.esi = (R.pop()) | 0; // 577f41: pop esi
        R.ebx = (R.pop()) | 0; // 577f42: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 577f43: add esp, 0x208
        return R.ret(4); // 577f49: ret 0x10
      default: throw new Error(`f_5770e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
