// 0x942350 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93bd70=5, 93be40=8, 941630=6, 941760=2, 942560=7
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_942350(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x942350;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x942350:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 942350: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 942354: mov ecx, dword ptr [esp + 0x14]
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 942358: sub esp, 0x10
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 94235b: mov word ptr [eax], 0
        R.m.w16(((R.ecx) | 0) >>> 0, 0x0); // 942360: mov word ptr [ecx], 0
        R.push((R.ebx >>> 0)); // 942365: push ebx
        R.push((R.ebp >>> 0)); // 942366: push ebp
        R.push((R.esi >>> 0)); // 942367: push esi
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 942368: mov esi, dword ptr [esp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94236c: xor eax, eax
        R.push((R.edi >>> 0)); // 94236e: push edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94236f: mov edx, dword ptr [esi]
        R.ecx = (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 942371: movsx ecx, word ptr [edx + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 942375: test ecx, ecx
        if (R.cLE) { pc = 0x942392; continue; } // 942377: jle 0x942392
        pc = 0x942379; continue;
      case 0x942379:
        R.edx = (R.m.u32(((R.edx + 0x10) | 0) >>> 0)) | 0; // 942379: mov edx, dword ptr [edx + 0x10]
        R.ebx = (0x676c7966) | 0; // 94237c: mov ebx, 0x676c7966
        R.edi = ((R.edx >>> 0)) | 0; // 942381: mov edi, edx
        pc = 0x942383; continue;
      case 0x942383:
        R.ebp = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 942383: mov ebp, dword ptr [edi]
        R.sub(R.m.u32(((R.ebp + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 942385: cmp dword ptr [ebp + 4], ebx
        if (R.zf) { pc = 0x9423b6; continue; } // 942388: je 0x9423b6
        pc = 0x94238a; continue;
      case 0x94238a:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 94238a: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 94238b: add edi, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 94238e: cmp eax, ecx
        if (R.cL) { pc = 0x942383; continue; } // 942390: jl 0x942383
        pc = 0x942392; continue;
      case 0x942392:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 942392: mov ebp, dword ptr [esp + 0x28]
        pc = 0x942396; continue;
      case 0x942396:
        R.edx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 942396: mov edx, dword ptr [esi + 0x5c]
        R.push(0x0); // 942399: push 0
        R.push(0x0); // 94239b: push 0
        R.push(0x0); // 94239d: push 0
        R.push(0x0); // 94239f: push 0
        R.push((R.edx >>> 0)); // 9423a1: push edx
        R.call(0x93bd70, { n: 5, thisEcx: false, calleeClean: false }); // 9423a2: call 0x93bd70
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9423a7: add esp, 0x14
        R.m.w16(((R.eax + 0x71) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 9423aa: mov word ptr [eax + 0x71], bp
        R.edi = (R.pop()) | 0; // 9423ae: pop edi
        R.esi = (R.pop()) | 0; // 9423af: pop esi
        R.ebp = (R.pop()) | 0; // 9423b0: pop ebp
        R.ebx = (R.pop()) | 0; // 9423b1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9423b2: add esp, 0x10
        return R.ret(0); // 9423b5: ret 
      case 0x9423b6:
        R.eax = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 9423b6: mov eax, dword ptr [edx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9423b9: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 9423bb: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x942392; continue; } // 9423bf: je 0x942392
        pc = 0x9423c1; continue;
      case 0x9423c1:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 9423c1: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9423c4: test eax, eax
        if (R.zf) { pc = 0x942392; continue; } // 9423c6: je 0x942392
        pc = 0x9423c8; continue;
      case 0x9423c8:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 9423c8: mov edx, dword ptr [esi + 0x20]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 9423cb: test edx, edx
        if (!R.zf) { pc = 0x9423d6; continue; } // 9423cd: jne 0x9423d6
        pc = 0x9423cf; continue;
      case 0x9423cf:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 9423cf: mov ecx, dword ptr [esi + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9423d2: test ecx, ecx
        if (R.zf) { pc = 0x942392; continue; } // 9423d4: je 0x942392
        pc = 0x9423d6; continue;
      case 0x9423d6:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 9423d6: mov ebp, dword ptr [esp + 0x28]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 9423da: test ebp, ebp
        if (R.cL) { pc = 0x942396; continue; } // 9423dc: jl 0x942396
        pc = 0x9423de; continue;
      case 0x9423de:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0x64) | 0) >>> 0), 32); // 9423de: cmp ebp, dword ptr [esi + 0x64]
        if (!R.cL) { pc = 0x942396; continue; } // 9423e1: jge 0x942396
        pc = 0x9423e3; continue;
      case 0x9423e3:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 9423e3: mov eax, dword ptr [eax + 4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9423e6: xor ebx, ebx
        R.edi = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 9423e8: mov edi, dword ptr [eax + ebp*4]
        R.eax = (R.m.u32(((R.eax + R.ebp * 4 + 0x4) | 0) >>> 0)) | 0; // 9423eb: mov eax, dword ptr [eax + ebp*4 + 4]
        R.ecx = ((R.eax >>> 0)) | 0; // 9423ef: mov ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 9423f1: mov dword ptr [esp + 0x14], edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 9423f5: sub ecx, edi
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 9423f7: cmp edx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 9423f9: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x942419; continue; } // 9423fd: je 0x942419
        pc = 0x9423ff; continue;
      case 0x9423ff:
        R.eax = (R.m.u32(((R.edx + 0x10) | 0) >>> 0)) | 0; // 9423ff: mov eax, dword ptr [edx + 0x10]
        R.edx = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 942402: mov edx, dword ptr [edx + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942405: mov ax, word ptr [eax + ebp*2]
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942409: mov word ptr [esp + 0x24], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 94240e: mov ax, word ptr [edx + ebp*2]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942412: mov word ptr [esp + 0x10], ax
        pc = 0x942425; continue; // 942417: jmp 0x942425
      case 0x942419:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x800); // 942419: mov dword ptr [esp + 0x24], 0x800
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 942421: mov dword ptr [esp + 0x10], ebx
        pc = 0x942425; continue;
      case 0x942425:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 942425: mov eax, dword ptr [esi + 0x24]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 942428: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94242a: test eax, eax
        if (R.zf) { pc = 0x94243e; continue; } // 94242c: je 0x94243e
        pc = 0x94242e; continue;
      case 0x94242e:
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 94242e: mov edx, dword ptr [eax + 0x10]
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 942431: mov eax, dword ptr [eax + 0xc]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942434: mov di, word ptr [edx + ebp*2]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942438: mov bx, word ptr [eax + ebp*2]
        pc = 0x94246c; continue; // 94243c: jmp 0x94246c
      case 0x94243e:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 94243e: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 942441: test eax, eax
        if (R.zf) { pc = 0x94246c; continue; } // 942443: je 0x94246c
        pc = 0x942445; continue;
      case 0x942445:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942445: mov di, word ptr [eax + 0xc]
        R.edi = ((R.edi & 0xffff0000) | (((R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax + 0xa) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 942449: sub di, word ptr [eax + 0xa]
        R.edi = ((R.edi & 0xffff0000) | (((R.add(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax + 0x8) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 94244d: add di, word ptr [eax + 8]
        R.eax = (0x66666667) | 0; // 942451: mov eax, 0x66666667
        R.edx = ((R.edi >>> 0)) | 0; // 942456: mov edx, edi
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 942458: and edx, 0xffff
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 94245e: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 942460: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 942463: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 942465: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 942468: add edx, eax
        R.ebx = ((R.edx >>> 0)) | 0; // 94246a: mov ebx, edx
        pc = 0x94246c; continue;
      case 0x94246c:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94246c: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 942470: mov edx, dword ptr [esp + 0x18]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 942474: cmp edx, eax
        if (R.cBE) { pc = 0x942542; continue; } // 942476: jbe 0x942542
        pc = 0x94247c; continue;
      case 0x94247c:
        R.push(0x0); // 94247c: push 0
        R.push(0x2); // 94247e: push 2
        R.push((R.ecx >>> 0)); // 942480: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 942481: mov ecx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 942485: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 942488: mov ecx, dword ptr [esi + 0x5c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 94248b: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x54) | 0) >>> 0)) | 0; // 94248d: mov eax, dword ptr [esi + 0x54]
        R.push((R.edx >>> 0)); // 942490: push edx
        R.push((R.eax >>> 0)); // 942491: push eax
        R.push((R.ecx >>> 0)); // 942492: push ecx
        R.call(0x941630, { n: 6, thisEcx: false, calleeClean: false }); // 942493: call 0x941630
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 942498: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 94249b: add esp, 0x18
        R.ebp = ((R.eax >>> 0)) | 0; // 94249e: mov ebp, eax
        R.sub(R.m.u16(((R.edx + 0x38) | 0) >>> 0), 0x7d0, 16); // 9424a0: cmp word ptr [edx + 0x38], 0x7d0
        if (!R.zf) { pc = 0x9424cc; continue; } // 9424a6: jne 0x9424cc
        pc = 0x9424a8; continue;
      case 0x9424a8:
        R.eax = (R.m.u32(((R.esi + 0x60) | 0) >>> 0)) | 0; // 9424a8: mov eax, dword ptr [esi + 0x60]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9424ab: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9424af: mov edx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 9424b3: push eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9424b4: mov eax, dword ptr [esp + 0x30]
        R.push((R.edi >>> 0)); // 9424b8: push edi
        R.push((R.ebx >>> 0)); // 9424b9: push ebx
        R.push((R.ecx >>> 0)); // 9424ba: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 9424bb: mov ecx, dword ptr [esi + 0x5c]
        R.push((R.edx >>> 0)); // 9424be: push edx
        R.push((R.eax >>> 0)); // 9424bf: push eax
        R.push((R.ebp >>> 0)); // 9424c0: push ebp
        R.push((R.ecx >>> 0)); // 9424c1: push ecx
        R.call(0x93be40, { n: 8, thisEcx: false, calleeClean: false }); // 9424c2: call 0x93be40
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 9424c7: add esp, 0x20
        pc = 0x9424ea; continue; // 9424ca: jmp 0x9424ea
      case 0x9424cc:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9424cc: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9424d0: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9424d4: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.edi >>> 0)); // 9424d8: push edi
        R.push((R.ebx >>> 0)); // 9424d9: push ebx
        R.push((R.edx >>> 0)); // 9424da: push edx
        R.edx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 9424db: mov edx, dword ptr [esi + 0x5c]
        R.push((R.eax >>> 0)); // 9424de: push eax
        R.push((R.ecx >>> 0)); // 9424df: push ecx
        R.push((R.ebp >>> 0)); // 9424e0: push ebp
        R.push((R.edx >>> 0)); // 9424e1: push edx
        R.call(0x942560, { n: 7, thisEcx: false, calleeClean: false }); // 9424e2: call 0x942560
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 9424e7: add esp, 0x1c
        pc = 0x9424ea; continue;
      case 0x9424ea:
        R.push(0x0); // 9424ea: push 0
        R.push((R.ebp >>> 0)); // 9424ec: push ebp
        R.ebx = ((R.eax >>> 0)) | 0; // 9424ed: mov ebx, eax
        R.call(0x941760, { n: 2, thisEcx: false, calleeClean: false }); // 9424ef: call 0x941760
        R.edx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 9424f4: mov edx, dword ptr [esi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9424f7: add esp, 8
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 9424fa: test edx, edx
        if (R.zf) { pc = 0x94251d; continue; } // 9424fc: je 0x94251d
        pc = 0x9424fe; continue;
      case 0x9424fe:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9424fe: mov eax, dword ptr [esi + 0xc]
        R.ecx = (0x800) | 0; // 942501: mov ecx, 0x800
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 942506: test eax, eax
        if (R.zf) { pc = 0x94250e; continue; } // 942508: je 0x94250e
        pc = 0x94250a; continue;
      case 0x94250a:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 94250a: mov cx, word ptr [eax + 0x16]
        pc = 0x94250e; continue;
      case 0x94250e:
        R.eax = (((R.esi + 0x44) | 0)) | 0; // 94250e: lea eax, [esi + 0x44]
        R.push((R.eax >>> 0)); // 942511: push eax
        R.push((R.ecx >>> 0)); // 942512: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 942513: mov ecx, dword ptr [esi + 0x5c]
        R.push((R.ecx >>> 0)); // 942516: push ecx
        R.push((R.ebx >>> 0)); // 942517: push ebx
        R.callInd((R.edx >>> 0)); // 942518: call edx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 94251a: add esp, 0x10
        pc = 0x94251d; continue;
      case 0x94251d:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 94251d: mov ebp, dword ptr [esp + 0x28]
        pc = 0x942521; continue;
      case 0x942521:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 942521: mov eax, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942525: mov dx, word ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 94252a: mov ecx, dword ptr [esp + 0x34]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 94252e: mov word ptr [eax], dx
        R.eax = ((R.ebx >>> 0)) | 0; // 942531: mov eax, ebx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 942533: mov word ptr [ecx], di
        R.edi = (R.pop()) | 0; // 942536: pop edi
        R.m.w16(((R.ebx + 0x71) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 942537: mov word ptr [ebx + 0x71], bp
        R.esi = (R.pop()) | 0; // 94253b: pop esi
        R.ebp = (R.pop()) | 0; // 94253c: pop ebp
        R.ebx = (R.pop()) | 0; // 94253d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 94253e: add esp, 0x10
        return R.ret(0); // 942541: ret 
      case 0x942542:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 942542: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 942546: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x5c) | 0) >>> 0)) | 0; // 94254a: mov ecx, dword ptr [esi + 0x5c]
        R.push((R.edi >>> 0)); // 94254d: push edi
        R.push((R.ebx >>> 0)); // 94254e: push ebx
        R.push((R.edx >>> 0)); // 94254f: push edx
        R.push((R.eax >>> 0)); // 942550: push eax
        R.push((R.ecx >>> 0)); // 942551: push ecx
        R.call(0x93bd70, { n: 5, thisEcx: false, calleeClean: false }); // 942552: call 0x93bd70
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 942557: add esp, 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 94255a: mov ebx, eax
        pc = 0x942521; continue; // 94255c: jmp 0x942521
      default: throw new Error(`f_942350: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
