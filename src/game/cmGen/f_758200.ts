// 0x758200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4ca470=2c, 4cf5f0=2tc, 53c590=3, 548150=3, 5481a0=2t, 548810=3, 54cdb0=2tc, 75b6e0=5tc, 75cfc0=4c, 8674e0=1tc, 867560=1tc, 8676d0=1tc, 8676f0=0t, 867700=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_758200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x758200;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x758200:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 758200: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 758203: push ebx
        R.push((R.ebp >>> 0)); // 758204: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 758205: mov ebp, dword ptr [esp + 0x24]
        R.push((R.esi >>> 0)); // 758209: push esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 75820a: test ebp, ebp
        R.push((R.edi >>> 0)); // 75820c: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 75820d: mov dword ptr [esp + 0x1c], ecx
        if (R.zf) { pc = 0x758dd3; continue; } // 758211: je 0x758dd3
        pc = 0x758217; continue;
      case 0x758217:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 758217: mov esi, dword ptr [esp + 0x30]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 75821b: test esi, esi
        if (R.zf) { pc = 0x758dd3; continue; } // 75821d: je 0x758dd3
        pc = 0x758223; continue;
      case 0x758223:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 758223: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758226: test eax, eax
        if (R.zf) { pc = 0x758dd3; continue; } // 758228: je 0x758dd3
        pc = 0x75822e; continue;
      case 0x75822e:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x13, 8); // 75822e: cmp byte ptr [ebp + 0x18], 0x13
        if (R.cL) { pc = 0x758dd3; continue; } // 758232: jl 0x758dd3
        pc = 0x758238; continue;
      case 0x758238:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x109a, 16); // 758238: cmp word ptr [eax + 0xb], 0x109a
        if (R.cL) { pc = 0x758dd3; continue; } // 75823e: jl 0x758dd3
        pc = 0x758244; continue;
      case 0x758244:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 758244: mov eax, dword ptr [ecx + 8]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 758247: mov byte ptr [esp + 0x12], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75824c: test eax, eax
        if (R.cLE) { pc = 0x7583a2; continue; } // 75824e: jle 0x7583a2
        pc = 0x758254; continue;
      case 0x758254:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 758254: mov eax, dword ptr [ecx]
        R.sub(R.m.u32(((R.eax + 0x13) | 0) >>> 0), 0xbd0, 32); // 758256: cmp dword ptr [eax + 0x13], 0xbd0
        if (!R.zf) { pc = 0x7583a2; continue; } // 75825d: jne 0x7583a2
        pc = 0x758263; continue;
      case 0x758263:
        R.sub(R.m.u16(((R.eax + 0x11) | 0) >>> 0), 0x25, 16); // 758263: cmp word ptr [eax + 0x11], 0x25
        if (!R.zf) { pc = 0x7583a2; continue; } // 758268: jne 0x7583a2
        pc = 0x75826e; continue;
      case 0x75826e:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x25, 32); // 75826e: cmp dword ptr [esi], 0x25
        if (!R.zf) { pc = 0x7583a2; continue; } // 758271: jne 0x7583a2
        pc = 0x758277; continue;
      case 0x758277:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758277: mov bl, byte ptr [eax + 0x10]
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 75827a: mov eax, dword ptr [eax + 8]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 75827d: cmp eax, -1
        if (R.zf) { pc = 0x75839e; continue; } // 758280: je 0x75839e
        pc = 0x758286; continue;
      case 0x758286:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 758286: lea ecx, [eax + eax*4]
        R.push((R.ebp >>> 0)); // 758289: push ebp
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 75828a: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 75828d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 758290: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 758295: lea edi, [eax + edx*2]
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 758298: call 0x5481a0
        R.push((R.edi >>> 0)); // 75829d: push edi
        R.esi = ((R.eax >>> 0)) | 0; // 75829e: mov esi, eax
        R.call(0x5481a0, { n: 2, thisEcx: true, calleeClean: false }); // 7582a0: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7582a5: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7582a8: cmp esi, eax
        if (!R.zf) { pc = 0x75839e; continue; } // 7582aa: jne 0x75839e
        pc = 0x7582b0; continue;
      case 0x7582b0:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7582b0: mov ecx, dword ptr [ebp + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7582b3: mov ax, word ptr [ecx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x128e, 16); // 7582b7: cmp ax, 0x128e
        if (!R.cLE) { pc = 0x7582d5; continue; } // 7582bb: jg 0x7582d5
        pc = 0x7582bd; continue;
      case 0x7582bd:
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 7582bd: mov edx, dword ptr [edi + 0x61]
        R.ecx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 7582c0: movsx ecx, word ptr [edx + 0xb]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7582c4: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x5dc, 32)) | 0; // 7582c7: sub edx, 0x5dc
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7582cd: cmp edx, ecx
        if (R.cLE) { pc = 0x75839e; continue; } // 7582cf: jle 0x75839e
        pc = 0x7582d5; continue;
      case 0x7582d5:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7582d5: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7582d9: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 7582df: push eax
        R.push((R.edi >>> 0)); // 7582e0: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 7582e1: call 0x4cf5f0
        R.esi = ((R.eax >>> 0)) | 0; // 7582e6: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7582e8: test esi, esi
        if (R.zf) { pc = 0x75839e; continue; } // 7582ea: je 0x75839e
        pc = 0x7582f0; continue;
      case 0x7582f0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 7582f0: cmp bl, 1
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 7582f3: mov byte ptr [esp + 0x12], 1
        if (!R.zf) { pc = 0x75830a; continue; } // 7582f8: jne 0x75830a
        pc = 0x7582fa; continue;
      case 0x7582fa:
        R.push(0x0); // 7582fa: push 0
        R.push(0x8000000); // 7582fc: push 0x8000000
        R.ecx = ((R.esi >>> 0)) | 0; // 758301: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 758303: call 0x867700
        pc = 0x758379; continue; // 758308: jmp 0x758379
      case 0x75830a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 75830a: cmp bl, 2
        if (!R.zf) { pc = 0x758342; continue; } // 75830d: jne 0x758342
        pc = 0x75830f; continue;
      case 0x75830f:
        R.ecx = ((R.esi >>> 0)) | 0; // 75830f: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758311: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 758316: test ah, 8
        if (R.zf) { pc = 0x758386; continue; } // 758319: je 0x758386
        pc = 0x75831b; continue;
      case 0x75831b:
        R.push(0x200); // 75831b: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 758320: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 758322: call 0x867560
        R.push((R.ebp >>> 0)); // 758327: push ebp
        R.push(0x80000000); // 758328: push 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 75832d: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 75832f: call 0x867700
        R.push(0x80); // 758334: push 0x80
        R.ecx = ((R.esi >>> 0)) | 0; // 758339: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 75833b: call 0x867560
        pc = 0x758386; continue; // 758340: jmp 0x758386
      case 0x758342:
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 758342: movsx ecx, byte ptr [edi + 0x5b]
        R.push((R.ecx >>> 0)); // 758346: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758347: call 0x90cfc0
        R.push(0xa); // 75834c: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 75834e: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758350: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 758355: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 758358: cmp ebx, eax
        if (!R.cL) { pc = 0x758386; continue; } // 75835a: jge 0x758386
        pc = 0x75835c; continue;
      case 0x75835c:
        R.push(0x80); // 75835c: push 0x80
        R.ecx = ((R.esi >>> 0)) | 0; // 758361: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 758363: call 0x867560
        R.edx = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 758368: movsx edx, byte ptr [edi + 0x5a]
        R.push((R.edx >>> 0)); // 75836c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75836d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 758372: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758375: test eax, eax
        if (!R.zf) { pc = 0x758386; continue; } // 758377: jne 0x758386
        pc = 0x758379; continue;
      case 0x758379:
        R.push((R.ebp >>> 0)); // 758379: push ebp
        R.push(0x80000000); // 75837a: push 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 75837f: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 758381: call 0x867700
        pc = 0x758386; continue;
      case 0x758386:
        R.ecx = ((R.esi >>> 0)) | 0; // 758386: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758388: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 75838d: test ah, 8
        if (R.zf) { pc = 0x75839e; continue; } // 758390: je 0x75839e
        pc = 0x758392; continue;
      case 0x758392:
        R.push(0x800); // 758392: push 0x800
        R.ecx = ((R.esi >>> 0)) | 0; // 758397: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 758399: call 0x8676d0
        pc = 0x75839e; continue;
      case 0x75839e:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 75839e: mov esi, dword ptr [esp + 0x30]
        pc = 0x7583a2; continue;
      case 0x7583a2:
        R.push(0x0); // 7583a2: push 0
        R.push(0x0); // 7583a4: push 0
        R.push((R.esi >>> 0)); // 7583a6: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 7583a7: call 0x53c590
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7583ac: mov byte ptr [esp + 0x20], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7583b0: mov ax, word ptr [esi + 0x80]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7583b7: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xffff), 0x9c4, 16); // 7583ba: cmp ax, 0x9c4
        if (!R.cL) { pc = 0x7583c7; continue; } // 7583be: jge 0x7583c7
        pc = 0x7583c0; continue;
      case 0x7583c0:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x14); // 7583c0: mov byte ptr [esp + 0x13], 0x14
        pc = 0x7583e5; continue; // 7583c5: jmp 0x7583e5
      case 0x7583c7:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1482, 16); // 7583c7: cmp ax, 0x1482
        if (!R.cL) { pc = 0x7583d4; continue; } // 7583cb: jge 0x7583d4
        pc = 0x7583cd; continue;
      case 0x7583cd:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x19); // 7583cd: mov byte ptr [esp + 0x13], 0x19
        pc = 0x7583e5; continue; // 7583d2: jmp 0x7583e5
      case 0x7583d4:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 7583d4: cmp ax, 0x1c52
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7583d8: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7583db: dec eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 7583dc: and al, 0xfe
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 7583de: add eax, 0x20
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7583e1: mov byte ptr [esp + 0x13], al
        pc = 0x7583e5; continue;
      case 0x7583e5:
        R.push((R.ebp >>> 0)); // 7583e5: push ebp
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 7583e6: call 0x5481a0
        R.push((R.eax >>> 0)); // 7583eb: push eax
        R.push((R.esi >>> 0)); // 7583ec: push esi
        R.call(0x548150, { n: 3, thisEcx: false, calleeClean: false }); // 7583ed: call 0x548150
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7583f2: mov byte ptr [esp + 0x21], al
        R.eax = (((R.esi + 0xd7) | 0)) | 0; // 7583f6: lea eax, [esi + 0xd7]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7583fc: add esp, 0xc
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7583ff: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 758403: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x32); // 758407: mov dword ptr [esp + 0x20], 0x32
        pc = 0x75840f; continue;
      case 0x75840f:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75840f: mov edi, dword ptr [eax]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 758411: test edi, edi
        if (R.zf) { pc = 0x758643; continue; } // 758413: je 0x758643
        pc = 0x758419; continue;
      case 0x758419:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 758419: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75841c: test eax, eax
        if (R.zf) { pc = 0x758643; continue; } // 75841e: je 0x758643
        pc = 0x758424; continue;
      case 0x758424:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 758424: cmp edi, ebp
        if (R.zf) { pc = 0x758643; continue; } // 758426: je 0x758643
        pc = 0x75842c; continue;
      case 0x75842c:
        R.eax = (R.m.u32(((R.edi + 0x42) | 0) >>> 0)) | 0; // 75842c: mov eax, dword ptr [edi + 0x42]
        R.ecx = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 75842f: mov ecx, dword ptr [edi + 0x3e]
        R.push((R.eax >>> 0)); // 758432: push eax
        R.push((R.ecx >>> 0)); // 758433: push ecx
        R.ecx = (0xae2c90) | 0; // 758434: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 758439: call 0x54cdb0
        R.edx = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 75843e: movsx edx, byte ptr [edi + 0x5a]
        R.edx = (R.add((R.edx >>> 0), 0xf, 32)) | 0; // 758442: add edx, 0xf
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 758445: cmp eax, edx
        if (R.cLE) { pc = 0x758643; continue; } // 758447: jle 0x758643
        pc = 0x75844d; continue;
      case 0x75844d:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 75844d: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 758451: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 758457: push eax
        R.push((R.edi >>> 0)); // 758458: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 758459: call 0x4cf5f0
        R.esi = ((R.eax >>> 0)) | 0; // 75845e: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 758460: test esi, esi
        if (R.zf) { pc = 0x758643; continue; } // 758462: je 0x758643
        pc = 0x758468; continue;
      case 0x758468:
        R.ecx = ((R.esi >>> 0)) | 0; // 758468: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 75846a: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 75846f: test ah, 8
        if (R.zf) { pc = 0x7584e1; continue; } // 758472: je 0x7584e1
        pc = 0x758474; continue;
      case 0x758474:
        R.push((R.ebp >>> 0)); // 758474: push ebp
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 758475: call 0x5481a0
        R.push((R.edi >>> 0)); // 75847a: push edi
        R.ebx = ((R.eax >>> 0)) | 0; // 75847b: mov ebx, eax
        R.call(0x5481a0, { n: 2, thisEcx: true, calleeClean: false }); // 75847d: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 758482: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 758485: cmp ebx, eax
        if (!R.zf) { pc = 0x7584e1; continue; } // 758487: jne 0x7584e1
        pc = 0x758489; continue;
      case 0x758489:
        R.push(0x800); // 758489: push 0x800
        R.ecx = ((R.esi >>> 0)) | 0; // 75848e: mov ecx, esi
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x1); // 758490: mov byte ptr [esp + 0x16], 1
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 758495: call 0x8676d0
        R.push((R.ebp >>> 0)); // 75849a: push ebp
        R.push(0x80000000); // 75849b: push 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 7584a0: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 7584a2: call 0x867700
        R.ecx = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7584a7: movsx ecx, byte ptr [edi + 0x5a]
        R.push((R.ecx >>> 0)); // 7584ab: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7584ac: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7584b1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7584b4: test eax, eax
        if (!R.zf) { pc = 0x7584c4; continue; } // 7584b6: jne 0x7584c4
        pc = 0x7584b8; continue;
      case 0x7584b8:
        R.push(0x200); // 7584b8: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 7584bd: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 7584bf: call 0x867560
        pc = 0x7584c4; continue;
      case 0x7584c4:
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7584c4: movsx edx, byte ptr [edi + 0x5b]
        R.push((R.edx >>> 0)); // 7584c8: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7584c9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7584ce: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7584d1: test eax, eax
        if (!R.zf) { pc = 0x7584e1; continue; } // 7584d3: jne 0x7584e1
        pc = 0x7584d5; continue;
      case 0x7584d5:
        R.push(0x80); // 7584d5: push 0x80
        R.ecx = ((R.esi >>> 0)) | 0; // 7584da: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 7584dc: call 0x867560
        pc = 0x7584e1; continue;
      case 0x7584e1:
        R.ecx = ((R.esi >>> 0)) | 0; // 7584e1: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 7584e3: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 7584e8: test ah, 4
        if (R.zf) { pc = 0x758505; continue; } // 7584eb: je 0x758505
        pc = 0x7584ed; continue;
      case 0x7584ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7584ed: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7584f1: mov cl, byte ptr [esp + 0x14]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7584f5: cmp cl, al
        if (R.cL) { pc = 0x758505; continue; } // 7584f7: jl 0x758505
        pc = 0x7584f9; continue;
      case 0x7584f9:
        R.push(0x400); // 7584f9: push 0x400
        R.ecx = ((R.esi >>> 0)) | 0; // 7584fe: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 758500: call 0x8676d0
        pc = 0x758505; continue;
      case 0x758505:
        R.sub(R.m.u8(((R.esp + 0x15) | 0) >>> 0), 0x2, 8); // 758505: cmp byte ptr [esp + 0x15], 2
        if (R.cLE) { pc = 0x7585eb; continue; } // 75850a: jle 0x7585eb
        pc = 0x758510; continue;
      case 0x758510:
        R.ecx = ((R.esi >>> 0)) | 0; // 758510: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758512: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 758517: test ah, 4
        if (!R.zf) { pc = 0x7585eb; continue; } // 75851a: jne 0x7585eb
        pc = 0x758520; continue;
      case 0x758520:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 758520: mov ecx, dword ptr [edi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x109a, 16); // 758523: cmp word ptr [ecx + 0xb], 0x109a
        if (R.cLE) { pc = 0x7585eb; continue; } // 758529: jle 0x7585eb
        pc = 0x75852f; continue;
      case 0x75852f:
        R.push((R.ebp >>> 0)); // 75852f: push ebp
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 758530: call 0x5481a0
        R.push((R.edi >>> 0)); // 758535: push edi
        R.ebx = ((R.eax >>> 0)) | 0; // 758536: mov ebx, eax
        R.call(0x5481a0, { n: 2, thisEcx: true, calleeClean: false }); // 758538: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75853d: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 758540: cmp ebx, eax
        if (!R.zf) { pc = 0x7585eb; continue; } // 758542: jne 0x7585eb
        pc = 0x758548; continue;
      case 0x758548:
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 758548: mov edx, dword ptr [ebp + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75854b: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x128e, 16); // 75854f: cmp ax, 0x128e
        if (!R.cLE) { pc = 0x75856c; continue; } // 758553: jg 0x75856c
        pc = 0x758555; continue;
      case 0x758555:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 758555: mov ecx, dword ptr [esp + 0x30]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 758559: movsx eax, ax
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 75855c: movsx edx, word ptr [ecx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), 0x5dc, 32)) | 0; // 758563: sub eax, 0x5dc
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 758568: cmp eax, edx
        if (R.cLE) { pc = 0x7585eb; continue; } // 75856a: jle 0x7585eb
        pc = 0x75856c; continue;
      case 0x75856c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75856c: mov al, byte ptr [edi + 0x5a]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 75856f: cmp al, 0xf
        if (!R.cL) { pc = 0x7585eb; continue; } // 758571: jge 0x7585eb
        pc = 0x758573; continue;
      case 0x758573:
        R.sub(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), 0xf, 8); // 758573: cmp byte ptr [edi + 0x5b], 0xf
        if (!R.cL) { pc = 0x7585eb; continue; } // 758577: jge 0x7585eb
        pc = 0x758579; continue;
      case 0x758579:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 758579: movsx ecx, al
        R.eax = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 75857c: movsx eax, byte ptr [esp + 0x15]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 758581: lea edx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 758584: cmp ecx, edx
        if (!R.cL) { pc = 0x7585eb; continue; } // 758586: jge 0x7585eb
        pc = 0x758588; continue;
      case 0x758588:
        R.edx = (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 758588: movsx edx, byte ptr [edi + 0x57]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 75858c: add eax, 8
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 75858f: cmp edx, eax
        if (!R.cL) { pc = 0x7585eb; continue; } // 758591: jge 0x7585eb
        pc = 0x758593; continue;
      case 0x758593:
        R.push((R.ecx >>> 0)); // 758593: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758594: call 0x90cfc0
        R.push(0x6); // 758599: push 6
        R.ebx = ((R.eax >>> 0)) | 0; // 75859b: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75859d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7585a2: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7585a5: cmp ebx, eax
        if (!R.cL) { pc = 0x7585eb; continue; } // 7585a7: jge 0x7585eb
        pc = 0x7585a9; continue;
      case 0x7585a9:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7585a9: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7585af: push esi
        R.push((R.edi >>> 0)); // 7585b0: push edi
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x1); // 7585b1: mov byte ptr [esp + 0x1a], 1
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 7585b6: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7585bb: cmp al, 1
        if (R.zf) { pc = 0x7585de; continue; } // 7585bd: je 0x7585de
        pc = 0x7585bf; continue;
      case 0x7585bf:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7585bf: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7585c5: push esi
        R.push((R.edi >>> 0)); // 7585c6: push edi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 7585c7: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7585cc: cmp al, 2
        if (R.zf) { pc = 0x7585de; continue; } // 7585ce: je 0x7585de
        pc = 0x7585d0; continue;
      case 0x7585d0:
        R.push(0x200); // 7585d0: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 7585d5: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 7585d7: call 0x867560
        pc = 0x7585eb; continue; // 7585dc: jmp 0x7585eb
      case 0x7585de:
        R.push((R.ebp >>> 0)); // 7585de: push ebp
        R.push(0x80000000); // 7585df: push 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 7585e4: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 7585e6: call 0x867700
        pc = 0x7585eb; continue;
      case 0x7585eb:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x20000000, 32); // 7585eb: test dword ptr [esi + 0x45], 0x20000000
        if (R.zf) { pc = 0x758643; continue; } // 7585f2: je 0x758643
        pc = 0x7585f4; continue;
      case 0x7585f4:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7585f4: mov eax, dword ptr [ebp + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7585f7: mov ax, word ptr [eax + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1482, 16); // 7585fb: cmp ax, 0x1482
        if (!R.cLE) { pc = 0x758619; continue; } // 7585ff: jg 0x758619
        pc = 0x758601; continue;
      case 0x758601:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 758601: mov edx, dword ptr [esp + 0x30]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 758605: movsx ecx, ax
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 758608: movsx eax, word ptr [edx + 0x80]
        R.ecx = (R.sub((R.ecx >>> 0), 0x4e2, 32)) | 0; // 75860f: sub ecx, 0x4e2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 758615: cmp ecx, eax
        if (R.cLE) { pc = 0x758643; continue; } // 758617: jle 0x758643
        pc = 0x758619; continue;
      case 0x758619:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758619: mov al, byte ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 75861d: mov byte ptr [esp + 0x12], 1
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 758622: cmp al, 0x28
        if (!R.cLE) { pc = 0x758637; continue; } // 758624: jg 0x758637
        pc = 0x758626; continue;
      case 0x758626:
        R.ecx = (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 758626: movsx ecx, byte ptr [edi + 0x5a]
        R.push((R.ecx >>> 0)); // 75862a: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75862b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 758630: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758633: test eax, eax
        if (R.zf) { pc = 0x758643; continue; } // 758635: je 0x758643
        pc = 0x758637; continue;
      case 0x758637:
        R.push(0x20000000); // 758637: push 0x20000000
        R.ecx = ((R.esi >>> 0)) | 0; // 75863c: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 75863e: call 0x8674e0
        pc = 0x758643; continue;
      case 0x758643:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 758643: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 758647: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 75864b: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 75864e: dec ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 75864f: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 758653: mov dword ptr [esp + 0x20], ecx
        if (!R.zf) { pc = 0x75840f; continue; } // 758657: jne 0x75840f
        pc = 0x75865d; continue;
      case 0x75865d:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 75865d: mov eax, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x186a, 16); // 758660: cmp word ptr [eax + 0xd], 0x186a
        if (R.cLE) { pc = 0x7586e7; continue; } // 758666: jle 0x7586e7
        pc = 0x758668; continue;
      case 0x758668:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 758668: mov ax, word ptr [eax + 0xb]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 75866c: mov edx, dword ptr [esp + 0x30]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 758670: movsx ecx, ax
        R.esi = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 758673: movsx esi, word ptr [edx + 0x80]
        R.ecx = (R.add((R.ecx >>> 0), 0x2ee, 32)) | 0; // 75867a: add ecx, 0x2ee
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 758680: cmp ecx, esi
        if (!R.cLE) { pc = 0x75868a; continue; } // 758682: jg 0x75868a
        pc = 0x758684; continue;
      case 0x758684:
        R.sub(((R.eax >>> 0) & 0xffff), 0x222e, 16); // 758684: cmp ax, 0x222e
        if (R.cLE) { pc = 0x7586e7; continue; } // 758688: jle 0x7586e7
        pc = 0x75868a; continue;
      case 0x75868a:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 75868a: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 75868c: mov ecx, dword ptr [0xb67a44]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 758692: lea esi, [eax + eax*8]
        R.eax = (((R.eax + R.esi * 8) | 0)) | 0; // 758695: lea eax, [eax + esi*8]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 758698: mov esi, dword ptr [ecx]
        R.m.w16(((R.eax + R.esi + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.esi + 0x8) | 0) >>> 0), 0x1f4, 16)); // 75869a: add word ptr [eax + esi + 8], 0x1f4
        R.eax = (((R.eax + R.esi + 0x8) | 0)) | 0; // 7586a1: lea eax, [eax + esi + 8]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7586a5: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7586a7: mov ecx, dword ptr [ecx]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 7586a9: lea esi, [eax + eax*8]
        R.eax = (((R.eax + R.esi * 8) | 0)) | 0; // 7586ac: lea eax, [eax + esi*8]
        R.ecx = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 7586af: lea ecx, [eax + ecx + 8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7586b3: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7586b6: cmp ax, 1
        if (!R.cL) { pc = 0x7586c3; continue; } // 7586ba: jge 0x7586c3
        pc = 0x7586bc; continue;
      case 0x7586bc:
        R.eax = (0x1) | 0; // 7586bc: mov eax, 1
        pc = 0x7586d3; continue; // 7586c1: jmp 0x7586d3
      case 0x7586c3:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 7586c3: cmp ax, 0x2710
        if (R.cLE) { pc = 0x7586d0; continue; } // 7586c7: jle 0x7586d0
        pc = 0x7586c9; continue;
      case 0x7586c9:
        R.eax = (0x2710) | 0; // 7586c9: mov eax, 0x2710
        pc = 0x7586d3; continue; // 7586ce: jmp 0x7586d3
      case 0x7586d0:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7586d0: movsx eax, ax
        pc = 0x7586d3; continue;
      case 0x7586d3:
        R.push(0x0); // 7586d3: push 0
        R.push(0x1); // 7586d5: push 1
        R.push(0x1); // 7586d7: push 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7586d9: mov word ptr [ecx], ax
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7586dc: mov ecx, dword ptr [esp + 0x28]
        R.push((R.edx >>> 0)); // 7586e0: push edx
        R.push((R.ebp >>> 0)); // 7586e1: push ebp
        R.call(0x75b6e0, { n: 5, thisEcx: true, calleeClean: true }); // 7586e2: call 0x75b6e0
        pc = 0x7586e7; continue;
      case 0x7586e7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7586e7: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7586eb: test al, al
        if (R.zf) { pc = 0x758800; continue; } // 7586ed: je 0x758800
        pc = 0x7586f3; continue;
      case 0x7586f3:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7586f3: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 7586f7: mov eax, dword ptr [edx + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x186a, 16); // 7586fa: cmp word ptr [eax + 0xd], 0x186a
        if (R.cLE) { pc = 0x758800; continue; } // 758700: jle 0x758800
        pc = 0x758706; continue;
      case 0x758706:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 758706: mov ecx, dword ptr [esp + 0x30]
        R.eax = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 75870a: movsx eax, word ptr [eax + 0xb]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 75870e: movsx edx, word ptr [ecx + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x2ee, 32)) | 0; // 758715: add eax, 0x2ee
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 75871a: cmp eax, edx
        if (R.cLE) { pc = 0x758800; continue; } // 75871c: jle 0x758800
        pc = 0x758722; continue;
      case 0x758722:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 758722: mov eax, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.eax + 0x5b) | 0) >>> 0), 0xa, 8); // 758726: cmp byte ptr [eax + 0x5b], 0xa
        if (R.cLE) { pc = 0x758800; continue; } // 75872a: jle 0x758800
        pc = 0x758730; continue;
      case 0x758730:
        R.ecx = ((R.eax >>> 0)) | 0; // 758730: mov ecx, eax
        R.sub(R.m.u8(((R.ecx + 0x59) | 0) >>> 0), 0x6, 8); // 758732: cmp byte ptr [ecx + 0x59], 6
        if (R.cLE) { pc = 0x758800; continue; } // 758736: jle 0x758800
        pc = 0x75873c; continue;
      case 0x75873c:
        R.push(0x3); // 75873c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75873e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 758743: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758746: test eax, eax
        if (R.zf) { pc = 0x758800; continue; } // 758748: je 0x758800
        pc = 0x75874e; continue;
      case 0x75874e:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 75874e: mov ebp, dword ptr [esp + 0x24]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 758752: xor edi, edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 758754: xor ebx, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x32); // 758756: mov dword ptr [esp + 0x20], 0x32
        pc = 0x75875e; continue;
      case 0x75875e:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 75875e: mov esi, dword ptr [ebp]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 758761: test esi, esi
        if (R.zf) { pc = 0x7587d2; continue; } // 758763: je 0x7587d2
        pc = 0x758765; continue;
      case 0x758765:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 758765: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758768: test eax, eax
        if (R.zf) { pc = 0x7587d2; continue; } // 75876a: je 0x7587d2
        pc = 0x75876c; continue;
      case 0x75876c:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x2c) | 0) >>> 0), 32); // 75876c: cmp esi, dword ptr [esp + 0x2c]
        if (R.zf) { pc = 0x7587d2; continue; } // 758770: je 0x7587d2
        pc = 0x758772; continue;
      case 0x758772:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 758772: mov cx, word ptr [eax + 0xb]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x109a, 16); // 758776: cmp cx, 0x109a
        if (R.cLE) { pc = 0x7587d2; continue; } // 75877b: jle 0x7587d2
        pc = 0x75877d; continue;
      case 0x75877d:
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 75877d: movsx eax, byte ptr [esi + 0x5b]
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 758781: movsx edx, byte ptr [esi + 0x59]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 758785: add eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 758787: movsx ecx, cx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 75878a: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 75878d: lea ecx, [ecx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758790: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 758793: cmp al, 0x13
        if (!R.cL) { pc = 0x75879f; continue; } // 758795: jge 0x75879f
        pc = 0x758797; continue;
      case 0x758797:
        R.ecx = (R.sub((R.ecx >>> 0), 0x5dc, 32)) | 0; // 758797: sub ecx, 0x5dc
        pc = 0x7587c1; continue; // 75879d: jmp 0x7587c1
      case 0x75879f:
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 75879f: cmp al, 0x17
        if (!R.cL) { pc = 0x7587ab; continue; } // 7587a1: jge 0x7587ab
        pc = 0x7587a3; continue;
      case 0x7587a3:
        R.ecx = (R.sub((R.ecx >>> 0), 0x2ee, 32)) | 0; // 7587a3: sub ecx, 0x2ee
        pc = 0x7587c1; continue; // 7587a9: jmp 0x7587c1
      case 0x7587ab:
        R.sub(((R.eax >>> 0) & 0xff), 0x1c, 8); // 7587ab: cmp al, 0x1c
        if (!R.cL) { pc = 0x7587b7; continue; } // 7587ad: jge 0x7587b7
        pc = 0x7587af; continue;
      case 0x7587af:
        R.ecx = (R.sub((R.ecx >>> 0), 0xfa, 32)) | 0; // 7587af: sub ecx, 0xfa
        pc = 0x7587c1; continue; // 7587b5: jmp 0x7587c1
      case 0x7587b7:
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 7587b7: cmp al, 0x22
        if (!R.cL) { pc = 0x7587c1; continue; } // 7587b9: jge 0x7587c1
        pc = 0x7587bb; continue;
      case 0x7587bb:
        R.ecx = (R.add((R.ecx >>> 0), 0xfa, 32)) | 0; // 7587bb: add ecx, 0xfa
        pc = 0x7587c1; continue;
      case 0x7587c1:
        R.push((R.ecx >>> 0)); // 7587c1: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7587c2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7587c7: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7587ca: cmp eax, edi
        if (R.cLE) { pc = 0x7587d2; continue; } // 7587cc: jle 0x7587d2
        pc = 0x7587ce; continue;
      case 0x7587ce:
        R.edi = ((R.eax >>> 0)) | 0; // 7587ce: mov edi, eax
        R.ebx = ((R.esi >>> 0)) | 0; // 7587d0: mov ebx, esi
        pc = 0x7587d2; continue;
      case 0x7587d2:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7587d2: mov eax, dword ptr [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 7587d6: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7587d9: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7587da: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x75875e; continue; } // 7587de: jne 0x75875e
        pc = 0x7587e4; continue;
      case 0x7587e4:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7587e4: test ebx, ebx
        if (R.zf) { pc = 0x758800; continue; } // 7587e6: je 0x758800
        pc = 0x7587e8; continue;
      case 0x7587e8:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7587e8: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7587ec: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7587f0: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 7587f4: push ebx
        R.push(0x1); // 7587f5: push 1
        R.push(0x2); // 7587f7: push 2
        R.push((R.edx >>> 0)); // 7587f9: push edx
        R.push((R.eax >>> 0)); // 7587fa: push eax
        R.call(0x75b6e0, { n: 5, thisEcx: true, calleeClean: true }); // 7587fb: call 0x75b6e0
        pc = 0x758800; continue;
      case 0x758800:
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 758800: mov edi, dword ptr [esp + 0x34]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 758804: mov byte ptr [esp + 0x12], 0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 758809: test edi, edi
        if (R.zf) { pc = 0x758dd3; continue; } // 75880b: je 0x758dd3
        pc = 0x758811; continue;
      case 0x758811:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 758811: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758814: test eax, eax
        if (R.zf) { pc = 0x758dd3; continue; } // 758816: je 0x758dd3
        pc = 0x75881c; continue;
      case 0x75881c:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 75881c: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 75881e: mov edx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 758824: cmp dword ptr [edx + ecx*4], 0
        if (R.zf) { pc = 0x758dd3; continue; } // 758828: je 0x758dd3
        pc = 0x75882e; continue;
      case 0x75882e:
        R.push(0x0); // 75882e: push 0
        R.push(0x0); // 758830: push 0
        R.push((R.edi >>> 0)); // 758832: push edi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 758833: call 0x53c590
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 758838: mov byte ptr [esp + 0x20], al
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 75883c: mov eax, dword ptr [edi + 0x53]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 75883f: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758842: test eax, eax
        if (R.zf) { pc = 0x75888e; continue; } // 758844: je 0x75888e
        pc = 0x758846; continue;
      case 0x758846:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 758846: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 758848: mov ecx, dword ptr [0x9cf31c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 75884e: cmp eax, ecx
        if (R.zf) { pc = 0x758882; continue; } // 758850: je 0x758882
        pc = 0x758852; continue;
      case 0x758852:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 758852: cmp eax, dword ptr [0x9cf4a8]
        if (R.zf) { pc = 0x758882; continue; } // 758858: je 0x758882
        pc = 0x75885a; continue;
      case 0x75885a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 75885a: cmp eax, dword ptr [0x9cf510]
        if (R.zf) { pc = 0x758882; continue; } // 758860: je 0x758882
        pc = 0x758862; continue;
      case 0x758862:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 758862: cmp eax, dword ptr [0x9cf2fc]
        if (R.zf) { pc = 0x758882; continue; } // 758868: je 0x758882
        pc = 0x75886a; continue;
      case 0x75886a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 75886a: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x758882; continue; } // 758870: je 0x758882
        pc = 0x758872; continue;
      case 0x758872:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 758872: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x758882; continue; } // 758878: je 0x758882
        pc = 0x75887a; continue;
      case 0x75887a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf224) | 0) >>> 0), 32); // 75887a: cmp eax, dword ptr [0x9cf224]
        if (!R.zf) { pc = 0x75888e; continue; } // 758880: jne 0x75888e
        pc = 0x758882; continue;
      case 0x758882:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x19); // 758882: mov byte ptr [esp + 0x13], 0x19
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x2d); // 758887: mov byte ptr [esp + 0x17], 0x2d
        pc = 0x7588c3; continue; // 75888c: jmp 0x7588c3
      case 0x75888e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75888e: mov ax, word ptr [edi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1482, 16); // 758895: cmp ax, 0x1482
        if (!R.cL) { pc = 0x7588a7; continue; } // 758899: jge 0x7588a7
        pc = 0x75889b; continue;
      case 0x75889b:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x19); // 75889b: mov byte ptr [esp + 0x13], 0x19
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x2d); // 7588a0: mov byte ptr [esp + 0x17], 0x2d
        pc = 0x7588c3; continue; // 7588a5: jmp 0x7588c3
      case 0x7588a7:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 7588a7: cmp ax, 0x1c52
        if (!R.cL) { pc = 0x7588b9; continue; } // 7588ab: jge 0x7588b9
        pc = 0x7588ad; continue;
      case 0x7588ad:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x2d); // 7588ad: mov byte ptr [esp + 0x17], 0x2d
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1e); // 7588b2: mov byte ptr [esp + 0x13], 0x1e
        pc = 0x7588c3; continue; // 7588b7: jmp 0x7588c3
      case 0x7588b9:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x2e); // 7588b9: mov byte ptr [esp + 0x17], 0x2e
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x23); // 7588be: mov byte ptr [esp + 0x13], 0x23
        pc = 0x7588c3; continue;
      case 0x7588c3:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7588c3: mov ebp, dword ptr [esp + 0x2c]
        R.push((R.ebp >>> 0)); // 7588c7: push ebp
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 7588c8: call 0x5481a0
        R.push((R.eax >>> 0)); // 7588cd: push eax
        R.push((R.edi >>> 0)); // 7588ce: push edi
        R.call(0x548150, { n: 3, thisEcx: false, calleeClean: false }); // 7588cf: call 0x548150
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7588d4: mov byte ptr [esp + 0x21], al
        R.eax = (((R.edi + 0xd7) | 0)) | 0; // 7588d8: lea eax, [edi + 0xd7]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7588de: add esp, 0xc
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7588e1: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7588e5: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x32); // 7588e9: mov dword ptr [esp + 0x20], 0x32
        pc = 0x7588f1; continue;
      case 0x7588f1:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7588f1: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7588f5: mov ebx, dword ptr [eax]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7588f7: test ebx, ebx
        if (R.zf) { pc = 0x758c97; continue; } // 7588f9: je 0x758c97
        pc = 0x7588ff; continue;
      case 0x7588ff:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 7588ff: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758902: test eax, eax
        if (R.zf) { pc = 0x758c97; continue; } // 758904: je 0x758c97
        pc = 0x75890a; continue;
      case 0x75890a:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 75890a: cmp ebx, ebp
        if (R.zf) { pc = 0x758c97; continue; } // 75890c: je 0x758c97
        pc = 0x758912; continue;
      case 0x758912:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 758912: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 758918: push edi
        R.push((R.ebx >>> 0)); // 758919: push ebx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 75891a: call 0x4cf5f0
        R.esi = ((R.eax >>> 0)) | 0; // 75891f: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 758921: test esi, esi
        if (R.zf) { pc = 0x758c97; continue; } // 758923: je 0x758c97
        pc = 0x758929; continue;
      case 0x758929:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 758929: mov eax, dword ptr [esi + 0x45]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x0); // 75892c: mov byte ptr [esp + 0x16], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758931: test eax, eax
        if (R.zf) { pc = 0x75893a; continue; } // 758933: je 0x75893a
        pc = 0x758935; continue;
      case 0x758935:
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x3); // 758935: mov byte ptr [esp + 0x16], 3
        pc = 0x75893a; continue;
      case 0x75893a:
        R.ecx = ((R.esi >>> 0)) | 0; // 75893a: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 75893c: call 0x8676f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758941: test eax, eax
        if (R.zf) { pc = 0x758949; continue; } // 758943: je 0x758949
        pc = 0x758945; continue;
      case 0x758945:
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 1, 8)); // 758945: inc byte ptr [esp + 0x16]
        pc = 0x758949; continue;
      case 0x758949:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xe7, 8); // 758949: cmp byte ptr [esi + 0x44], 0xe7
        if (!R.cL) { pc = 0x758953; continue; } // 75894d: jge 0x758953
        pc = 0x75894f; continue;
      case 0x75894f:
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x16) | 0) >>> 0), 1, 8)); // 75894f: inc byte ptr [esp + 0x16]
        pc = 0x758953; continue;
      case 0x758953:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758953: mov al, byte ptr [esp + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 758957: test al, al
        if (R.zf) { pc = 0x758a56; continue; } // 758959: je 0x758a56
        pc = 0x75895f; continue;
      case 0x75895f:
        R.ecx = ((R.esi >>> 0)) | 0; // 75895f: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758961: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 758966: test ah, 2
        if (!R.zf) { pc = 0x758a56; continue; } // 758969: jne 0x758a56
        pc = 0x75896f; continue;
      case 0x75896f:
        R.ecx = ((R.esi >>> 0)) | 0; // 75896f: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758971: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 758976: test ah, 8
        if (!R.zf) { pc = 0x758a56; continue; } // 758979: jne 0x758a56
        pc = 0x75897f; continue;
      case 0x75897f:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x80000000, 32); // 75897f: test dword ptr [esi + 0x45], 0x80000000
        if (!R.zf) { pc = 0x758a56; continue; } // 758986: jne 0x758a56
        pc = 0x75898c; continue;
      case 0x75898c:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x28, 8); // 75898c: cmp byte ptr [esp + 0x14], 0x28
        if (R.cL) { pc = 0x75899e; continue; } // 758991: jl 0x75899e
        pc = 0x758993; continue;
      case 0x758993:
        R.sub(R.m.u8(((R.esp + 0x15) | 0) >>> 0), 0x6, 8); // 758993: cmp byte ptr [esp + 0x15], 6
        if (!R.cL) { pc = 0x758a56; continue; } // 758998: jge 0x758a56
        pc = 0x75899e; continue;
      case 0x75899e:
        R.push((R.ebp >>> 0)); // 75899e: push ebp
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 75899f: call 0x5481a0
        R.push((R.ebx >>> 0)); // 7589a4: push ebx
        R.edi = ((R.eax >>> 0)) | 0; // 7589a5: mov edi, eax
        R.call(0x5481a0, { n: 2, thisEcx: true, calleeClean: false }); // 7589a7: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7589ac: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7589af: cmp edi, eax
        if (!R.zf) { pc = 0x7589be; continue; } // 7589b1: jne 0x7589be
        pc = 0x7589b3; continue;
      case 0x7589b3:
        R.sub(R.m.u8(((R.esp + 0x15) | 0) >>> 0), 0x2, 8); // 7589b3: cmp byte ptr [esp + 0x15], 2
        if (!R.cL) { pc = 0x758a56; continue; } // 7589b8: jge 0x758a56
        pc = 0x7589be; continue;
      case 0x7589be:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7589be: mov ecx, dword ptr [ebp + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7589c1: mov ax, word ptr [ecx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1e46, 16); // 7589c5: cmp ax, 0x1e46
        if (!R.cLE) { pc = 0x7589e0; continue; } // 7589c9: jg 0x7589e0
        pc = 0x7589cb; continue;
      case 0x7589cb:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7589cb: mov edx, dword ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7589cf: mov cx, word ptr [edx + 0x80]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), 0x2ee, 16)) & 0xffff) << 0)) | 0; // 7589d6: sub cx, 0x2ee
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7589db: cmp ax, cx
        if (R.cLE) { pc = 0x758a56; continue; } // 7589de: jle 0x758a56
        pc = 0x7589e0; continue;
      case 0x7589e0:
        R.edi = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 7589e0: movsx edi, byte ptr [esp + 0x16]
        R.push(0x6); // 7589e5: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7589e7: call 0x90cfc0
        R.edx = (((R.m.u8(((R.ebx + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 7589ec: movsx edx, byte ptr [ebx + 0x57]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 7589f0: add eax, 0xa
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 7589f3: add edx, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7589f5: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7589f8: cmp edx, eax
        if (R.cLE) { pc = 0x758a56; continue; } // 7589fa: jle 0x758a56
        pc = 0x7589fc; continue;
      case 0x7589fc:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0x19, 8); // 7589fc: cmp byte ptr [esi + 0x3d], 0x19
        if (R.cLE) { pc = 0x758a56; continue; } // 758a00: jle 0x758a56
        pc = 0x758a02; continue;
      case 0x758a02:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 758a02: mov eax, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x109a, 16); // 758a05: cmp word ptr [eax + 0xb], 0x109a
        if (R.cLE) { pc = 0x758a56; continue; } // 758a0b: jle 0x758a56
        pc = 0x758a0d; continue;
      case 0x758a0d:
        R.ecx = (((R.m.u8(((R.ebx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 758a0d: movsx ecx, byte ptr [ebx + 0x5b]
        R.push((R.ecx >>> 0)); // 758a11: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758a12: call 0x90cfc0
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 758a17: add edi, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 758a1a: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 758a1d: cmp eax, edi
        if (!R.cL) { pc = 0x758a56; continue; } // 758a1f: jge 0x758a56
        pc = 0x758a21; continue;
      case 0x758a21:
        R.edx = (((R.m.u8(((R.ebx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 758a21: movsx edx, byte ptr [ebx + 0x5a]
        R.push((R.edx >>> 0)); // 758a25: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758a26: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 758a2b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758a2e: test eax, eax
        if (!R.zf) { pc = 0x758a56; continue; } // 758a30: jne 0x758a56
        pc = 0x758a32; continue;
      case 0x758a32:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x18, 8); // 758a32: cmp byte ptr [ebp + 0x18], 0x18
        if (!R.cL) { pc = 0x758af9; continue; } // 758a36: jge 0x758af9
        pc = 0x758a3c; continue;
      case 0x758a3c:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 758a3c: mov eax, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x128e, 16); // 758a3f: cmp word ptr [eax + 0xd], 0x128e
        if (!R.cL) { pc = 0x758af9; continue; } // 758a45: jge 0x758af9
        pc = 0x758a4b; continue;
      case 0x758a4b:
        R.push((R.ebp >>> 0)); // 758a4b: push ebp
        R.push(0x40000000); // 758a4c: push 0x40000000
        pc = 0x758aff; continue; // 758a51: jmp 0x758aff
      case 0x758a56:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x17, 8); // 758a56: cmp byte ptr [ebp + 0x18], 0x17
        if (R.cLE) { pc = 0x758b0b; continue; } // 758a5a: jle 0x758b0b
        pc = 0x758a60; continue;
      case 0x758a60:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758a60: mov al, byte ptr [esp + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 758a64: test al, al
        if (R.zf) { pc = 0x758b0b; continue; } // 758a66: je 0x758b0b
        pc = 0x758a6c; continue;
      case 0x758a6c:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 758a6c: mov ecx, dword ptr [esp + 0x30]
        R.push((R.ebp >>> 0)); // 758a70: push ebp
        R.push((R.ecx >>> 0)); // 758a71: push ecx
        R.push((R.ebx >>> 0)); // 758a72: push ebx
        R.call(0x548810, { n: 3, thisEcx: false, calleeClean: false }); // 758a73: call 0x548810
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 758a78: add esp, 0xc
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 758a7b: test al, al
        if (R.zf) { pc = 0x758b0b; continue; } // 758a7d: je 0x758b0b
        pc = 0x758a83; continue;
      case 0x758a83:
        R.push((R.ebp >>> 0)); // 758a83: push ebp
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 758a84: call 0x5481a0
        R.push((R.ebx >>> 0)); // 758a89: push ebx
        R.edi = ((R.eax >>> 0)) | 0; // 758a8a: mov edi, eax
        R.call(0x5481a0, { n: 2, thisEcx: true, calleeClean: false }); // 758a8c: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 758a91: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 758a94: cmp edi, eax
        if (R.zf) { pc = 0x758b0b; continue; } // 758a96: je 0x758b0b
        pc = 0x758a98; continue;
      case 0x758a98:
        R.edx = (((R.m.u8(((R.ebx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 758a98: movsx edx, byte ptr [ebx + 0x5b]
        R.push((R.edx >>> 0)); // 758a9c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758a9d: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 758aa2: movsx ecx, byte ptr [esp + 0x1a]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 758aa7: add ecx, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 758aaa: add esp, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 758aad: cmp eax, ecx
        if (!R.cL) { pc = 0x758b0b; continue; } // 758aaf: jge 0x758b0b
        pc = 0x758ab1; continue;
      case 0x758ab1:
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 758ab1: mov edx, dword ptr [ebp + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 758ab4: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1e46, 16); // 758ab8: cmp ax, 0x1e46
        if (!R.cLE) { pc = 0x758af9; continue; } // 758abc: jg 0x758af9
        pc = 0x758abe; continue;
      case 0x758abe:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 758abe: mov ecx, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 758ac2: mov dx, word ptr [ecx + 0x80]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), 0x2ee, 16)) & 0xffff) << 0)) | 0; // 758ac9: sub dx, 0x2ee
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 758ace: cmp ax, dx
        if (!R.cLE) { pc = 0x758af9; continue; } // 758ad1: jg 0x758af9
        pc = 0x758ad3; continue;
      case 0x758ad3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758ad3: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 758ad6: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffe7, 32)) | 0; // 758ad9: add ecx, -0x19
        R.sub((R.ecx >>> 0), 0x64, 32); // 758adc: cmp ecx, 0x64
        if (R.cLE) { pc = 0x758ae7; continue; } // 758adf: jle 0x758ae7
        pc = 0x758ae1; continue;
      case 0x758ae1:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 758ae1: mov byte ptr [esi + 0x44], 0x64
        pc = 0x758b0b; continue; // 758ae5: jmp 0x758b0b
      case 0x758ae7:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 758ae7: cmp ecx, -0x64
        if (!R.cL) { pc = 0x758af2; continue; } // 758aea: jge 0x758af2
        pc = 0x758aec; continue;
      case 0x758aec:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 758aec: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x758b0b; continue; // 758af0: jmp 0x758b0b
      case 0x758af2:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x19, 8)) & 0xff) << 0)) | 0; // 758af2: sub al, 0x19
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 758af4: mov byte ptr [esi + 0x44], al
        pc = 0x758b0b; continue; // 758af7: jmp 0x758b0b
      case 0x758af9:
        R.push((R.ebp >>> 0)); // 758af9: push ebp
        R.push(0x20000000); // 758afa: push 0x20000000
        pc = 0x758aff; continue;
      case 0x758aff:
        R.ecx = ((R.esi >>> 0)) | 0; // 758aff: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 758b01: call 0x867700
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 758b06: mov byte ptr [esp + 0x12], 1
        pc = 0x758b0b; continue;
      case 0x758b0b:
        R.sub(R.m.u8(((R.ebx + 0x18) | 0) >>> 0), 0x17, 8); // 758b0b: cmp byte ptr [ebx + 0x18], 0x17
        if (R.cLE) { pc = 0x758b6b; continue; } // 758b0f: jle 0x758b6b
        pc = 0x758b11; continue;
      case 0x758b11:
        R.ecx = ((R.esi >>> 0)) | 0; // 758b11: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758b13: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 758b18: test ah, 4
        if (!R.zf) { pc = 0x758b6b; continue; } // 758b1b: jne 0x758b6b
        pc = 0x758b1d; continue;
      case 0x758b1d:
        R.sub(R.m.u8(((R.ebx + 0x57) | 0) >>> 0), 0xf, 8); // 758b1d: cmp byte ptr [ebx + 0x57], 0xf
        if (R.cLE) { pc = 0x758b6b; continue; } // 758b21: jle 0x758b6b
        pc = 0x758b23; continue;
      case 0x758b23:
        R.push(0xa); // 758b23: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758b25: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758b2a: mov cl, byte ptr [ebx + 0x58]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 758b2d: add al, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 758b2f: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 758b32: cmp cl, al
        if (R.cLE) { pc = 0x758b6b; continue; } // 758b34: jle 0x758b6b
        pc = 0x758b36; continue;
      case 0x758b36:
        R.sub(R.m.u8(((R.ebx + 0x5b) | 0) >>> 0), 0xa, 8); // 758b36: cmp byte ptr [ebx + 0x5b], 0xa
        if (R.cLE) { pc = 0x758b6b; continue; } // 758b3a: jle 0x758b6b
        pc = 0x758b3c; continue;
      case 0x758b3c:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 758b3c: mov ecx, dword ptr [ebp + 0x61]
        R.eax = (0x109a) | 0; // 758b3f: mov eax, 0x109a
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 758b44: cmp word ptr [ecx + 0xb], ax
        if (R.cLE) { pc = 0x758b6b; continue; } // 758b48: jle 0x758b6b
        pc = 0x758b4a; continue;
      case 0x758b4a:
        R.edx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 758b4a: mov edx, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 758b4d: cmp word ptr [edx + 0xb], ax
        if (R.cLE) { pc = 0x758b6b; continue; } // 758b51: jle 0x758b6b
        pc = 0x758b53; continue;
      case 0x758b53:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758b53: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758b57: mov cl, byte ptr [esp + 0x14]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 758b5b: cmp cl, al
        if (!R.cL) { pc = 0x758b6b; continue; } // 758b5d: jge 0x758b6b
        pc = 0x758b5f; continue;
      case 0x758b5f:
        R.push(0x400); // 758b5f: push 0x400
        R.ecx = ((R.esi >>> 0)) | 0; // 758b64: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 758b66: call 0x867560
        pc = 0x758b6b; continue;
      case 0x758b6b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758b6b: mov cl, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758b6f: mov al, byte ptr [esp + 0x17]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 758b73: cmp cl, al
        if (R.cL) { pc = 0x758b7e; continue; } // 758b75: jl 0x758b7e
        pc = 0x758b77; continue;
      case 0x758b77:
        R.sub(R.m.u8(((R.esp + 0x15) | 0) >>> 0), 0x2, 8); // 758b77: cmp byte ptr [esp + 0x15], 2
        if (!R.cL) { pc = 0x758bab; continue; } // 758b7c: jge 0x758bab
        pc = 0x758b7e; continue;
      case 0x758b7e:
        R.push((R.ebp >>> 0)); // 758b7e: push ebp
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 758b7f: call 0x5481a0
        R.push((R.ebx >>> 0)); // 758b84: push ebx
        R.edi = ((R.eax >>> 0)) | 0; // 758b85: mov edi, eax
        R.call(0x5481a0, { n: 2, thisEcx: true, calleeClean: false }); // 758b87: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 758b8c: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 758b8f: cmp edi, eax
        if (!R.zf) { pc = 0x758bab; continue; } // 758b91: jne 0x758bab
        pc = 0x758b93; continue;
      case 0x758b93:
        R.ecx = ((R.esi >>> 0)) | 0; // 758b93: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758b95: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 758b9a: test ah, 2
        if (R.zf) { pc = 0x758bab; continue; } // 758b9d: je 0x758bab
        pc = 0x758b9f; continue;
      case 0x758b9f:
        R.push(0x200); // 758b9f: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 758ba4: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 758ba6: call 0x8676d0
        pc = 0x758bab; continue;
      case 0x758bab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758bab: mov dl, byte ptr [esp + 0x17]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758baf: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 758bb3: cmp al, dl
        if (!R.cL) { pc = 0x758be6; continue; } // 758bb5: jge 0x758be6
        pc = 0x758bb7; continue;
      case 0x758bb7:
        R.eax = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 758bb7: movsx eax, byte ptr [ebp + 0x5a]
        R.push((R.eax >>> 0)); // 758bbb: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758bbc: call 0x90cfc0
        R.push(0xa); // 758bc1: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 758bc3: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758bc5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 758bca: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 758bcd: cmp edi, eax
        if (R.cLE) { pc = 0x758be6; continue; } // 758bcf: jle 0x758be6
        pc = 0x758bd1; continue;
      case 0x758bd1:
        R.push((R.ebp >>> 0)); // 758bd1: push ebp
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 758bd2: call 0x5481a0
        R.push((R.ebx >>> 0)); // 758bd7: push ebx
        R.edi = ((R.eax >>> 0)) | 0; // 758bd8: mov edi, eax
        R.call(0x5481a0, { n: 2, thisEcx: true, calleeClean: false }); // 758bda: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 758bdf: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 758be2: cmp edi, eax
        if (R.zf) { pc = 0x758bed; continue; } // 758be4: je 0x758bed
        pc = 0x758be6; continue;
      case 0x758be6:
        R.sub(R.m.u8(((R.esp + 0x15) | 0) >>> 0), 0x2, 8); // 758be6: cmp byte ptr [esp + 0x15], 2
        if (!R.cL) { pc = 0x758c05; continue; } // 758beb: jge 0x758c05
        pc = 0x758bed; continue;
      case 0x758bed:
        R.ecx = ((R.esi >>> 0)) | 0; // 758bed: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758bef: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 758bf4: test ah, 8
        if (R.zf) { pc = 0x758c05; continue; } // 758bf7: je 0x758c05
        pc = 0x758bf9; continue;
      case 0x758bf9:
        R.push(0x800); // 758bf9: push 0x800
        R.ecx = ((R.esi >>> 0)) | 0; // 758bfe: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 758c00: call 0x8676d0
        pc = 0x758c05; continue;
      case 0x758c05:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758c05: mov cl, byte ptr [esp + 0x17]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758c09: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 758c0d: cmp al, cl
        if (!R.cL) { pc = 0x758c26; continue; } // 758c0f: jge 0x758c26
        pc = 0x758c11; continue;
      case 0x758c11:
        R.push((R.ebp >>> 0)); // 758c11: push ebp
        R.call(0x5481a0, { n: 0, thisEcx: true, calleeClean: false }); // 758c12: call 0x5481a0
        R.push((R.ebx >>> 0)); // 758c17: push ebx
        R.edi = ((R.eax >>> 0)) | 0; // 758c18: mov edi, eax
        R.call(0x5481a0, { n: 2, thisEcx: true, calleeClean: false }); // 758c1a: call 0x5481a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 758c1f: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 758c22: cmp edi, eax
        if (R.zf) { pc = 0x758c2d; continue; } // 758c24: je 0x758c2d
        pc = 0x758c26; continue;
      case 0x758c26:
        R.sub(R.m.u8(((R.esp + 0x15) | 0) >>> 0), 0x2, 8); // 758c26: cmp byte ptr [esp + 0x15], 2
        if (!R.cL) { pc = 0x758c42; continue; } // 758c2b: jge 0x758c42
        pc = 0x758c2d; continue;
      case 0x758c2d:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x80000000, 32); // 758c2d: test dword ptr [esi + 0x45], 0x80000000
        if (R.zf) { pc = 0x758c42; continue; } // 758c34: je 0x758c42
        pc = 0x758c36; continue;
      case 0x758c36:
        R.push(0x80000000); // 758c36: push 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 758c3b: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 758c3d: call 0x8674e0
        pc = 0x758c42; continue;
      case 0x758c42:
        R.ecx = ((R.esi >>> 0)) | 0; // 758c42: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758c44: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 758c49: test ah, 4
        if (R.zf) { pc = 0x758c93; continue; } // 758c4c: je 0x758c93
        pc = 0x758c4e; continue;
      case 0x758c4e:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x80000000, 32); // 758c4e: test dword ptr [esi + 0x45], 0x80000000
        if (R.zf) { pc = 0x758c63; continue; } // 758c55: je 0x758c63
        pc = 0x758c57; continue;
      case 0x758c57:
        R.push(0x80000000); // 758c57: push 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 758c5c: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 758c5e: call 0x8674e0
        pc = 0x758c63; continue;
      case 0x758c63:
        R.ecx = ((R.esi >>> 0)) | 0; // 758c63: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758c65: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 758c6a: test ah, 8
        if (R.zf) { pc = 0x758c7b; continue; } // 758c6d: je 0x758c7b
        pc = 0x758c6f; continue;
      case 0x758c6f:
        R.push(0x800); // 758c6f: push 0x800
        R.ecx = ((R.esi >>> 0)) | 0; // 758c74: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 758c76: call 0x8676d0
        pc = 0x758c7b; continue;
      case 0x758c7b:
        R.ecx = ((R.esi >>> 0)) | 0; // 758c7b: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 758c7d: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 758c82: test ah, 2
        if (R.zf) { pc = 0x758c93; continue; } // 758c85: je 0x758c93
        pc = 0x758c87; continue;
      case 0x758c87:
        R.push(0x200); // 758c87: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 758c8c: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 758c8e: call 0x8676d0
        pc = 0x758c93; continue;
      case 0x758c93:
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 758c93: mov edi, dword ptr [esp + 0x34]
        pc = 0x758c97; continue;
      case 0x758c97:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 758c97: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 758c9b: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 758c9f: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 758ca2: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 758ca3: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 758ca7: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x7588f1; continue; } // 758cab: jne 0x7588f1
        pc = 0x758cb1; continue;
      case 0x758cb1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758cb1: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 758cb5: test al, al
        if (R.zf) { pc = 0x758dd3; continue; } // 758cb7: je 0x758dd3
        pc = 0x758cbd; continue;
      case 0x758cbd:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x23, 8); // 758cbd: cmp byte ptr [ebp + 0x18], 0x23
        if (!R.cL) { pc = 0x758dd3; continue; } // 758cc1: jge 0x758dd3
        pc = 0x758cc7; continue;
      case 0x758cc7:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 758cc7: mov eax, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x64, 16); // 758cca: cmp word ptr [eax + 5], 0x64
        if (R.cLE) { pc = 0x758dd3; continue; } // 758ccf: jle 0x758dd3
        pc = 0x758cd5; continue;
      case 0x758cd5:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x186a, 16); // 758cd5: cmp word ptr [eax + 0xd], 0x186a
        if (R.cLE) { pc = 0x758dd3; continue; } // 758cdb: jle 0x758dd3
        pc = 0x758ce1; continue;
      case 0x758ce1:
        R.edx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 758ce1: movsx edx, word ptr [eax + 0xb]
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 758ce5: movsx eax, word ptr [edi + 0x80]
        R.edx = (R.add((R.edx >>> 0), 0x2ee, 32)) | 0; // 758cec: add edx, 0x2ee
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 758cf2: cmp edx, eax
        if (R.cLE) { pc = 0x758dd3; continue; } // 758cf4: jle 0x758dd3
        pc = 0x758cfa; continue;
      case 0x758cfa:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0xa, 8); // 758cfa: cmp byte ptr [ebp + 0x5b], 0xa
        if (R.cLE) { pc = 0x758dd3; continue; } // 758cfe: jle 0x758dd3
        pc = 0x758d04; continue;
      case 0x758d04:
        R.sub(R.m.u8(((R.ebp + 0x59) | 0) >>> 0), 0x6, 8); // 758d04: cmp byte ptr [ebp + 0x59], 6
        if (R.cLE) { pc = 0x758dd3; continue; } // 758d08: jle 0x758dd3
        pc = 0x758d0e; continue;
      case 0x758d0e:
        R.push(0x3); // 758d0e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758d10: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 758d15: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758d18: test eax, eax
        if (R.zf) { pc = 0x758dd3; continue; } // 758d1a: je 0x758dd3
        pc = 0x758d20; continue;
      case 0x758d20:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 758d20: mov ebp, dword ptr [esp + 0x24]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 758d24: xor edi, edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 758d26: xor ebx, ebx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x32); // 758d28: mov dword ptr [esp + 0x38], 0x32
        pc = 0x758d30; continue;
      case 0x758d30:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 758d30: mov esi, dword ptr [ebp]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 758d33: test esi, esi
        if (R.zf) { pc = 0x758da4; continue; } // 758d35: je 0x758da4
        pc = 0x758d37; continue;
      case 0x758d37:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 758d37: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 758d3a: test eax, eax
        if (R.zf) { pc = 0x758da4; continue; } // 758d3c: je 0x758da4
        pc = 0x758d3e; continue;
      case 0x758d3e:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x2c) | 0) >>> 0), 32); // 758d3e: cmp esi, dword ptr [esp + 0x2c]
        if (R.zf) { pc = 0x758da4; continue; } // 758d42: je 0x758da4
        pc = 0x758d44; continue;
      case 0x758d44:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 758d44: mov cx, word ptr [eax + 0xb]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x109a, 16); // 758d48: cmp cx, 0x109a
        if (R.cLE) { pc = 0x758da4; continue; } // 758d4d: jle 0x758da4
        pc = 0x758d4f; continue;
      case 0x758d4f:
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 758d4f: movsx eax, byte ptr [esi + 0x5b]
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 758d53: movsx edx, byte ptr [esi + 0x59]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 758d57: add eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 758d59: movsx ecx, cx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 758d5c: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 758d5f: lea ecx, [ecx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 758d62: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 758d65: cmp al, 0x13
        if (!R.cL) { pc = 0x758d71; continue; } // 758d67: jge 0x758d71
        pc = 0x758d69; continue;
      case 0x758d69:
        R.ecx = (R.sub((R.ecx >>> 0), 0x5dc, 32)) | 0; // 758d69: sub ecx, 0x5dc
        pc = 0x758d93; continue; // 758d6f: jmp 0x758d93
      case 0x758d71:
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 758d71: cmp al, 0x17
        if (!R.cL) { pc = 0x758d7d; continue; } // 758d73: jge 0x758d7d
        pc = 0x758d75; continue;
      case 0x758d75:
        R.ecx = (R.sub((R.ecx >>> 0), 0x2ee, 32)) | 0; // 758d75: sub ecx, 0x2ee
        pc = 0x758d93; continue; // 758d7b: jmp 0x758d93
      case 0x758d7d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1c, 8); // 758d7d: cmp al, 0x1c
        if (!R.cL) { pc = 0x758d89; continue; } // 758d7f: jge 0x758d89
        pc = 0x758d81; continue;
      case 0x758d81:
        R.ecx = (R.sub((R.ecx >>> 0), 0xfa, 32)) | 0; // 758d81: sub ecx, 0xfa
        pc = 0x758d93; continue; // 758d87: jmp 0x758d93
      case 0x758d89:
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 758d89: cmp al, 0x22
        if (!R.cL) { pc = 0x758d93; continue; } // 758d8b: jge 0x758d93
        pc = 0x758d8d; continue;
      case 0x758d8d:
        R.ecx = (R.add((R.ecx >>> 0), 0xfa, 32)) | 0; // 758d8d: add ecx, 0xfa
        pc = 0x758d93; continue;
      case 0x758d93:
        R.push((R.ecx >>> 0)); // 758d93: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 758d94: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 758d99: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 758d9c: cmp eax, edi
        if (R.cLE) { pc = 0x758da4; continue; } // 758d9e: jle 0x758da4
        pc = 0x758da0; continue;
      case 0x758da0:
        R.edi = ((R.eax >>> 0)) | 0; // 758da0: mov edi, eax
        R.ebx = ((R.esi >>> 0)) | 0; // 758da2: mov ebx, esi
        pc = 0x758da4; continue;
      case 0x758da4:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 758da4: mov eax, dword ptr [esp + 0x38]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 758da8: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 758dab: dec eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 758dac: mov dword ptr [esp + 0x38], eax
        if (!R.zf) { pc = 0x758d30; continue; } // 758db0: jne 0x758d30
        pc = 0x758db6; continue;
      case 0x758db6:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 758db6: test ebx, ebx
        if (R.zf) { pc = 0x758dd3; continue; } // 758db8: je 0x758dd3
        pc = 0x758dba; continue;
      case 0x758dba:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 758dba: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 758dbe: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 758dc2: mov ecx, dword ptr [esp + 0x34]
        R.push((R.ebx >>> 0)); // 758dc6: push ebx
        R.push((R.edx >>> 0)); // 758dc7: push edx
        R.push((R.eax >>> 0)); // 758dc8: push eax
        R.push((R.ecx >>> 0)); // 758dc9: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 758dca: mov ecx, dword ptr [esp + 0x2c]
        R.call(0x75cfc0, { n: 4, thisEcx: false, calleeClean: true }); // 758dce: call 0x75cfc0
        pc = 0x758dd3; continue;
      case 0x758dd3:
        R.edi = (R.pop()) | 0; // 758dd3: pop edi
        R.esi = (R.pop()) | 0; // 758dd4: pop esi
        R.ebp = (R.pop()) | 0; // 758dd5: pop ebp
        R.ebx = (R.pop()) | 0; // 758dd6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 758dd7: add esp, 0x18
        return R.ret(4); // 758dda: ret 0x10
      default: throw new Error(`f_758200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
