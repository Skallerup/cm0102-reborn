// 0x7612c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53dba0=4, 542100=6, 55f990=18tc, 55fba0=11tc, 66f4e0=4, 7ffd80=3tc, 7ffe40=1tc, 838de0=0, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7612c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7612c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7612c0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7612c0: mov ax, word ptr [0xb77c7a]
        R.esp = (R.sub((R.esp >>> 0), 0x178, 32)) | 0; // 7612c6: sub esp, 0x178
        R.ecx = (((R.esp + 0x2) | 0)) | 0; // 7612cc: lea ecx, [esp + 2]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7612d0: lea edx, [esp + 0xc]
        R.push((R.ebp >>> 0)); // 7612d4: push ebp
        R.push((R.esi >>> 0)); // 7612d5: push esi
        R.push((R.eax >>> 0)); // 7612d6: push eax
        R.push((R.ecx >>> 0)); // 7612d7: push ecx
        R.push((R.edx >>> 0)); // 7612d8: push edx
        R.ecx = (0xb74450) | 0; // 7612d9: mov ecx, 0xb74450
        R.call(0x7ffd80, { n: 3, thisEcx: true, calleeClean: true }); // 7612de: call 0x7ffd80
        R.sub(R.m.u16(((R.esp + 0xa) | 0) >>> 0), 0x1, 16); // 7612e3: cmp word ptr [esp + 0xa], 1
        if (R.cLE) { pc = 0x7615b9; continue; } // 7612e9: jle 0x7615b9
        pc = 0x7612ef; continue;
      case 0x7612ef:
        R.call(0x838de0, { n: 0, thisEcx: false, calleeClean: false }); // 7612ef: call 0x838de0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7612f4: test eax, eax
        if (!R.zf) { pc = 0x7615b9; continue; } // 7612f6: jne 0x7615b9
        pc = 0x7612fc; continue;
      case 0x7612fc:
        R.esi = (R.m.u32(((R.esp + 0x188) | 0) >>> 0)) | 0; // 7612fc: mov esi, dword ptr [esp + 0x188]
        R.push(0xa5a800); // 761303: push 0xa5a800
        R.push(0xde1f64); // 761308: push 0xde1f64
        R.m.w32(((R.esi) | 0) >>> 0, R.incdec(R.m.u32(((R.esi) | 0) >>> 0), 1, 32)); // 76130d: inc dword ptr [esi]
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 76130f: call 0x66f4e0
        R.ecx = (R.m.u32(((R.esp + 0x18c) | 0) >>> 0)) | 0; // 761314: mov ecx, dword ptr [esp + 0x18c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebde8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76131b: mov ax, word ptr [0xaebde8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 761321: add esp, 8
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 761324: mov word ptr [esp + 0xc], ax
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 761329: mov edx, dword ptr [esp + 0xc]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76132d: mov esi, dword ptr [esi]
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76132f: movsx eax, word ptr [0xb77c7a]
        R.push((R.ecx >>> 0)); // 761336: push ecx
        R.push(0x0); // 761337: push 0
        R.push(0x0); // 761339: push 0
        R.push(0x0); // 76133b: push 0
        R.push(0xde1f64); // 76133d: push 0xde1f64
        R.push((R.edx >>> 0)); // 761342: push edx
        R.push(0x1); // 761343: push 1
        R.push(0xc); // 761345: push 0xc
        R.push(0x0); // 761347: push 0
        R.push(0x0); // 761349: push 0
        R.push(0x1021); // 76134b: push 0x1021
        R.push((R.esi >>> 0)); // 761350: push esi
        R.push(0x0); // 761351: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 761353: lea eax, [eax + eax*2]
        R.push(0x0); // 761356: push 0
        R.push(0x0); // 761358: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 76135a: shl eax, 8
        R.push(0x0); // 76135d: push 0
        R.push(0x0); // 76135f: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 761361: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x82); // 761367: push 0x82
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 76136c: call 0x55f990
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 761371: mov cx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 761378: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 761379: movsx eax, word ptr [0xb77c7a]
        R.push((R.ecx >>> 0)); // 761380: push ecx
        R.push(0x30); // 761381: push 0x30
        R.push(0x0); // 761383: push 0
        R.push(0x0); // 761385: push 0
        R.push(0x0); // 761387: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 761389: lea edx, [eax + eax*2]
        R.push(0x0); // 76138c: push 0
        R.push(0x0); // 76138e: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 761390: shl edx, 8
        R.push(0x0); // 761393: push 0
        R.push(0x0); // 761395: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 761397: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x0); // 76139d: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 76139f: call 0x55fba0
        R.ebp = ((R.eax >>> 0)) | 0; // 7613a4: mov ebp, eax
        R.push(0x540270); // 7613a6: push 0x540270
        R.eax = (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7613ab: movsx eax, word ptr [esp + 0xe]
        R.push(0x4); // 7613b0: push 4
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7613b2: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7613b6: push eax
        R.push((R.ecx >>> 0)); // 7613b7: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7613b8: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7613bd: add esp, 0x10
        R.sub(R.m.u16(((R.esp + 0xa) | 0) >>> 0), 0x0, 16); // 7613c0: cmp word ptr [esp + 0xa], 0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 7613c6: mov dword ptr [esp + 0x10], 0
        if (R.cLE) { pc = 0x7615b9; continue; } // 7613ce: jle 0x7615b9
        pc = 0x7613d4; continue;
      case 0x7613d4:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 7613d4: lea esi, [esp + 0x14]
        R.push((R.ebx >>> 0)); // 7613d8: push ebx
        R.push((R.edi >>> 0)); // 7613d9: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7613da: mov dword ptr [esp + 0x14], esi
        pc = 0x7613de; continue;
      case 0x7613de:
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7613de: mov ebx, dword ptr [esi]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7613e0: test ebx, ebx
        if (R.zf) { pc = 0x76158c; continue; } // 7613e2: je 0x76158c
        pc = 0x7613e8; continue;
      case 0x7613e8:
        R.push(0x1); // 7613e8: push 1
        R.edx = (((R.esp + 0xc4) | 0)) | 0; // 7613ea: lea edx, [esp + 0xc4]
        R.push(0xc8); // 7613f1: push 0xc8
        R.push((R.edx >>> 0)); // 7613f6: push edx
        R.push((R.ebx >>> 0)); // 7613f7: push ebx
        R.call(0x53dba0, { n: 4, thisEcx: false, calleeClean: false }); // 7613f8: call 0x53dba0
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 7613fd: mov eax, dword ptr [ebx + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 761400: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 761403: test eax, eax
        if (R.zf) { pc = 0x76143e; continue; } // 761405: je 0x76143e
        pc = 0x761407; continue;
      case 0x761407:
        R.push(0x1); // 761407: push 1
        R.push(0x1); // 761409: push 1
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 76140b: lea ecx, [esp + 0x64]
        R.push(0x64); // 76140f: push 0x64
        R.push((R.ecx >>> 0)); // 761411: push ecx
        R.push(0x0); // 761412: push 0
        R.push((R.eax >>> 0)); // 761414: push eax
        R.call(0x542100, { n: 6, thisEcx: false, calleeClean: false }); // 761415: call 0x542100
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 76141a: add esp, 0x18
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 76141d: lea edx, [esp + 0x5c]
        R.eax = (((R.esp + 0xc0) | 0)) | 0; // 761421: lea eax, [esp + 0xc0]
        R.push((R.edx >>> 0)); // 761428: push edx
        R.push((R.eax >>> 0)); // 761429: push eax
        R.push(0xa5a7d8); // 76142a: push 0xa5a7d8
        R.push(0xde1f64); // 76142f: push 0xde1f64
        R.call(0x66f4e0, { n: 4, thisEcx: false, calleeClean: false }); // 761434: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 761439: add esp, 0x10
        pc = 0x76146e; continue; // 76143c: jmp 0x76146e
      case 0x76143e:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 76143e: mov eax, dword ptr [ebx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 761441: test eax, eax
        if (!R.zf) { pc = 0x761407; continue; } // 761443: jne 0x761407
        pc = 0x761445; continue;
      case 0x761445:
        R.edi = (((R.esp + 0xc0) | 0)) | 0; // 761445: lea edi, [esp + 0xc0]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 76144c: or ecx, 0xffffffff
        R.str('repne scasb'); // 76144f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 761451: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 761453: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 761455: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 761457: mov esi, edi
        R.edi = (0xde1f64) | 0; // 761459: mov edi, 0xde1f64
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 76145e: shr ecx, 2
        R.str('rep movsd'); // 761461: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 761463: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 761465: and ecx, 3
        R.str('rep movsb'); // 761468: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76146a: mov esi, dword ptr [esp + 0x14]
        pc = 0x76146e; continue;
      case 0x76146e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76146e: mov ax, word ptr [0xb77c7a]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 761474: mov edx, dword ptr [esi]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 761476: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 761479: lea ecx, [ecx + ecx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 76147c: shl ecx, 8
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0xb74c26) | 0) >>> 0), 32); // 76147f: cmp edx, dword ptr [ecx + 0xb74c26]
        if (!R.zf) { pc = 0x7614d5; continue; } // 761485: jne 0x7614d5
        pc = 0x761487; continue;
      case 0x761487:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 761487: mov dx, word ptr [0xae3184]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76148e: mov cx, word ptr [0xaebdea]
        R.push((R.ebp >>> 0)); // 761495: push ebp
        R.push((R.ebx >>> 0)); // 761496: push ebx
        R.push(0x3fd); // 761497: push 0x3fd
        R.push(0x0); // 76149c: push 0
        R.push(0xde1f64); // 76149e: push 0xde1f64
        R.push((R.edx >>> 0)); // 7614a3: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7614a4: mov dx, word ptr [0xae31aa]
        R.push(0x1); // 7614ab: push 1
        R.push(0x1); // 7614ad: push 1
        R.push((R.ecx >>> 0)); // 7614af: push ecx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7614b0: movsx eax, ax
        R.push((R.edx >>> 0)); // 7614b3: push edx
        R.push(0x10); // 7614b4: push 0x10
        R.push(0x0); // 7614b6: push 0
        R.push(0x0); // 7614b8: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7614ba: lea eax, [eax + eax*2]
        R.push(0x0); // 7614bd: push 0
        R.push(0x0); // 7614bf: push 0
        R.push(0x0); // 7614c1: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7614c3: shl eax, 8
        R.push(0x0); // 7614c6: push 0
        R.push(0x2); // 7614c8: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 7614ca: mov ecx, dword ptr [eax + 0xb74c4c]
        pc = 0x761587; continue; // 7614d0: jmp 0x761587
      case 0x7614d5:
        R.push((R.edx >>> 0)); // 7614d5: push edx
        R.ecx = (0xb74450) | 0; // 7614d6: mov ecx, 0xb74450
        R.call(0x7ffe40, { n: 1, thisEcx: true, calleeClean: true }); // 7614db: call 0x7ffe40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7614e0: test eax, eax
        if (R.zf) { pc = 0x76153b; continue; } // 7614e2: je 0x76153b
        pc = 0x7614e4; continue;
      case 0x7614e4:
        R.eax = (R.m.u32(((R.esp + 0x194) | 0) >>> 0)) | 0; // 7614e4: mov eax, dword ptr [esp + 0x194]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7614eb: test eax, eax
        if (!R.zf) { pc = 0x76153b; continue; } // 7614ed: jne 0x76153b
        pc = 0x7614ef; continue;
      case 0x7614ef:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7614ef: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7614f6: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7614fd: mov ax, word ptr [0xae31aa]
        R.push((R.ebp >>> 0)); // 761503: push ebp
        R.push(0x0); // 761504: push 0
        R.push(0x0); // 761506: push 0
        R.push(0x0); // 761508: push 0
        R.push(0xde1f64); // 76150a: push 0xde1f64
        R.push((R.ecx >>> 0)); // 76150f: push ecx
        R.push(0x1); // 761510: push 1
        R.push(0x21); // 761512: push 0x21
        R.push((R.edx >>> 0)); // 761514: push edx
        R.push((R.eax >>> 0)); // 761515: push eax
        R.push(0x10); // 761516: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 761518: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 76151f: push 0
        R.push(0x0); // 761521: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 761523: lea ecx, [eax + eax*2]
        R.push(0x0); // 761526: push 0
        R.push(0x0); // 761528: push 0
        R.push(0x0); // 76152a: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 76152c: shl ecx, 8
        R.push(0x0); // 76152f: push 0
        R.push(0x2); // 761531: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 761533: mov ecx, dword ptr [ecx + 0xb74c4c]
        pc = 0x761587; continue; // 761539: jmp 0x761587
      case 0x76153b:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76153b: mov dx, word ptr [0xaebdea]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 761542: mov ax, word ptr [0xaebdec]
        R.push((R.ebp >>> 0)); // 761548: push ebp
        R.push((R.ebx >>> 0)); // 761549: push ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76154a: mov cx, word ptr [0xae31aa]
        R.push(0x3fd); // 761551: push 0x3fd
        R.push(0x0); // 761556: push 0
        R.push(0xde1f64); // 761558: push 0xde1f64
        R.push((R.edx >>> 0)); // 76155d: push edx
        R.push(0x1); // 76155e: push 1
        R.push(0x1); // 761560: push 1
        R.push((R.eax >>> 0)); // 761562: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 761563: movsx eax, word ptr [0xb77c7a]
        R.push((R.ecx >>> 0)); // 76156a: push ecx
        R.push(0x10); // 76156b: push 0x10
        R.push(0x0); // 76156d: push 0
        R.push(0x0); // 76156f: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 761571: lea edx, [eax + eax*2]
        R.push(0x0); // 761574: push 0
        R.push(0x0); // 761576: push 0
        R.push(0x0); // 761578: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 76157a: shl edx, 8
        R.push(0x0); // 76157d: push 0
        R.push(0x2); // 76157f: push 2
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 761581: mov ecx, dword ptr [edx + 0xb74c4c]
        pc = 0x761587; continue;
      case 0x761587:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 761587: call 0x55f990
        pc = 0x76158c; continue;
      case 0x76158c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76158c: mov eax, dword ptr [esp + 0x18]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 761590: add esi, 4
        R.ecx = (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 761593: movsx ecx, word ptr [esp + 0x12]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 761598: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 761599: mov dword ptr [esp + 0x14], esi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76159d: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 76159f: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x7613de; continue; } // 7615a3: jl 0x7613de
        pc = 0x7615a9; continue;
      case 0x7615a9:
        R.edi = (R.pop()) | 0; // 7615a9: pop edi
        R.ebx = (R.pop()) | 0; // 7615aa: pop ebx
        R.esi = (R.pop()) | 0; // 7615ab: pop esi
        R.eax = (0x1) | 0; // 7615ac: mov eax, 1
        R.ebp = (R.pop()) | 0; // 7615b1: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x178, 32)) | 0; // 7615b2: add esp, 0x178
        return R.ret(0); // 7615b8: ret 
      case 0x7615b9:
        R.esi = (R.pop()) | 0; // 7615b9: pop esi
        R.eax = (0x1) | 0; // 7615ba: mov eax, 1
        R.ebp = (R.pop()) | 0; // 7615bf: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x178, 32)) | 0; // 7615c0: add esp, 0x178
        return R.ret(0); // 7615c6: ret 
      default: throw new Error(`f_7612c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
