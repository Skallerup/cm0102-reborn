// 0x8caee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 599800=2tc, 599890=2tc, 5a0590=1tc, 68d1b0=0t, 68d1f0=1tc, 9452ca=1t, 945501=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8caee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8caee0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8caee0:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 8caee0: sub esp, 0xc
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 8caee3: mov eax, dword ptr [0xae235c]
        R.push((R.ebx >>> 0)); // 8caee8: push ebx
        R.push((R.ebp >>> 0)); // 8caee9: push ebp
        R.push((R.esi >>> 0)); // 8caeea: push esi
        R.push((R.edi >>> 0)); // 8caeeb: push edi
        R.push(0x1); // 8caeec: push 1
        R.esi = ((R.ecx >>> 0)) | 0; // 8caeee: mov esi, ecx
        R.push((R.eax >>> 0)); // 8caef0: push eax
        R.call(0x945501, { n: 0, thisEcx: false, calleeClean: false }); // 8caef1: call 0x945501
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 8caef6: mov ecx, dword ptr [0xae235c]
        R.push(0x1); // 8caefc: push 1
        R.push((R.ecx >>> 0)); // 8caefe: push ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8caeff: mov dword ptr [esp + 0x20], eax
        R.call(0x945501, { n: 4, thisEcx: false, calleeClean: false }); // 8caf03: call 0x945501
        R.edx = (R.m.u32(((R.esi + 0x874) | 0) >>> 0)) | 0; // 8caf08: mov edx, dword ptr [esi + 0x874]
        R.ebx = (((R.esi + 0x872) | 0)) | 0; // 8caf0e: lea ebx, [esi + 0x872]
        R.ebp = ((R.eax >>> 0)) | 0; // 8caf14: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8caf16: add esp, 0x10
        R.ecx = ((R.ebx >>> 0)) | 0; // 8caf19: mov ecx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 8caf1b: mov dword ptr [esp + 0x14], ebp
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8caf1f: mov dword ptr [ebx + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8caf22: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8caf27: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8caf29: test esi, esi
        if (R.zf) { pc = 0x8cb03e; continue; } // 8caf2b: je 0x8cb03e
        pc = 0x8caf31; continue;
      case 0x8caf31:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8caf31: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8caf34: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8caf3a: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8caf3c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8caf3f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8caf42: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8caf44: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8caf47: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 8caf4d: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8caf4e: call 0x5a0590
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8caf53: mov edx, dword ptr [0xae23b4]
        R.edi = ((R.eax >>> 0)) | 0; // 8caf59: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8caf5b: mov eax, dword ptr [esi + 4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8caf5e: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8caf60: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8caf63: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8caf66: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8caf68: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8caf6b: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 8caf71: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8caf72: call 0x5a0590
        R.ebp = ((R.eax >>> 0)) | 0; // 8caf77: mov ebp, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8caf79: mov eax, dword ptr [esi]
        R.edx = R.eax < 0 ? -1 : 0; // 8caf7b: cdq 
        R.push((R.edx >>> 0)); // 8caf7c: push edx
        R.push((R.eax >>> 0)); // 8caf7d: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8caf7e: mov ecx, ebp
        R.call(0x599890, { n: 2, thisEcx: true, calleeClean: true }); // 8caf80: call 0x599890
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8caf85: mov eax, dword ptr [esi]
        R.ecx = ((R.edi >>> 0)) | 0; // 8caf87: mov ecx, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8caf89: cdq 
        R.push((R.edx >>> 0)); // 8caf8a: push edx
        R.push((R.eax >>> 0)); // 8caf8b: push eax
        R.call(0x599800, { n: 2, thisEcx: true, calleeClean: true }); // 8caf8c: call 0x599800
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8caf91: mov dl, byte ptr [esi + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8caf94: dec dl
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8caf96: mov al, dl
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8caf98: mov byte ptr [esi + 0xc], dl
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8caf9b: cmp al, 4
        if (!R.cL) { pc = 0x8cafb9; continue; } // 8caf9d: jge 0x8cafb9
        pc = 0x8caf9f; continue;
      case 0x8caf9f:
        R.fpush(R.m.s32(((R.esi) | 0) >>> 0)); // 8caf9f: fild dword ptr [esi]
        R.st[0] = R.st[0] * 0.2; // 8cafa1: fmul qword ptr [0x968918]
        R.ftol(); // 8cafa7: call 0x945640
        R.m.w32(((R.ebp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32)); // 8cafac: add dword ptr [ebp + 0x1c], eax
        R.fpush(R.m.s32(((R.esi) | 0) >>> 0)); // 8cafaf: fild dword ptr [esi]
        R.st[0] = R.st[0] * -0.2; // 8cafb1: fmul qword ptr [0x968f30]
        pc = 0x8cafd5; continue; // 8cafb7: jmp 0x8cafd5
      case 0x8cafb9:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 8cafb9: cmp al, 8
        if (!R.cL) { pc = 0x8cafdd; continue; } // 8cafbb: jge 0x8cafdd
        pc = 0x8cafbd; continue;
      case 0x8cafbd:
        R.fpush(R.m.s32(((R.esi) | 0) >>> 0)); // 8cafbd: fild dword ptr [esi]
        R.st[0] = R.st[0] * 0.1; // 8cafbf: fmul qword ptr [0x967880]
        R.ftol(); // 8cafc5: call 0x945640
        R.m.w32(((R.ebp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32)); // 8cafca: add dword ptr [ebp + 0x1c], eax
        R.fpush(R.m.s32(((R.esi) | 0) >>> 0)); // 8cafcd: fild dword ptr [esi]
        R.st[0] = R.st[0] * -0.1; // 8cafcf: fmul qword ptr [0x969518]
        pc = 0x8cafd5; continue;
      case 0x8cafd5:
        R.ftol(); // 8cafd5: call 0x945640
        R.m.w32(((R.edi + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.edi + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32)); // 8cafda: add dword ptr [edi + 0x1c], eax
        pc = 0x8cafdd; continue;
      case 0x8cafdd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cafdd: mov al, byte ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cafe0: test al, al
        if (!R.zf) { pc = 0x8cafee; continue; } // 8cafe2: jne 0x8cafee
        pc = 0x8cafe4; continue;
      case 0x8cafe4:
        R.push((R.esi >>> 0)); // 8cafe4: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8cafe5: mov ecx, ebx
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 8cafe7: call 0x68d1f0
        pc = 0x8cb029; continue; // 8cafec: jmp 0x8cb029
      case 0x8cafee:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8cafee: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8caff1: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8caff7: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8caff9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8caffc: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cafff: add ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8cb001: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cb004: mov ecx, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + R.ecx) | 0) >>> 0, 0x1); // 8cb008: mov byte ptr [eax + ecx], 1
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8cb00c: mov esi, dword ptr [esi + 4]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb00f: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 8cb014: lea edx, [esi + esi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8cb017: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 8cb01a: add edx, esi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 8cb01c: add eax, esi
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8cb01e: mov ecx, dword ptr [eax + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cb021: mov edx, dword ptr [esp + 0x14]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, 0x1); // 8cb025: mov byte ptr [ecx + edx], 1
        pc = 0x8cb029; continue;
      case 0x8cb029:
        R.ecx = ((R.ebx >>> 0)) | 0; // 8cb029: mov ecx, ebx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8cb02b: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8cb030: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cb032: test esi, esi
        if (!R.zf) { pc = 0x8caf31; continue; } // 8cb034: jne 0x8caf31
        pc = 0x8cb03a; continue;
      case 0x8cb03a:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cb03a: mov ebp, dword ptr [esp + 0x14]
        pc = 0x8cb03e; continue;
      case 0x8cb03e:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 8cb03e: mov eax, dword ptr [0xae235c]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8cb043: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8cb045: cmp eax, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 8cb047: mov dword ptr [esp + 0x14], edi
        if (R.cLE) { pc = 0x8cb0be; continue; } // 8cb04b: jle 0x8cb0be
        pc = 0x8cb04d; continue;
      case 0x8cb04d:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cb04d: mov eax, dword ptr [esp + 0x10]
        R.esi = ((R.ebp >>> 0)) | 0; // 8cb051: mov esi, ebp
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 8cb053: sub eax, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8cb055: mov dword ptr [esp + 0x18], eax
        pc = 0x8cb059; continue;
      case 0x8cb059:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb059: mov eax, dword ptr [0xae23b4]
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 8cb05e: lea ecx, [edi + eax]
        R.push((R.ecx >>> 0)); // 8cb061: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8cb062: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8cb068: call 0x5a0590
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8cb06d: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8cb06f: cmp eax, ebx
        if (R.zf) { pc = 0x8cb0a4; continue; } // 8cb071: je 0x8cb0a4
        pc = 0x8cb073; continue;
      case 0x8cb073:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cb073: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb077: mov cl, byte ptr [edx + esi]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8cb07a: test cl, cl
        if (!R.zf) { pc = 0x8cb083; continue; } // 8cb07c: jne 0x8cb083
        pc = 0x8cb07e; continue;
      case 0x8cb07e:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 8cb07e: cmp byte ptr [esi], 0
        if (R.zf) { pc = 0x8cb0a1; continue; } // 8cb081: je 0x8cb0a1
        pc = 0x8cb083; continue;
      case 0x8cb083:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cb083: mov dl, byte ptr [esi]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8cb085: test dl, dl
        if (R.zf) { pc = 0x8cb094; continue; } // 8cb087: je 0x8cb094
        pc = 0x8cb089; continue;
      case 0x8cb089:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8cb089: test cl, cl
        if (!R.zf) { pc = 0x8cb098; continue; } // 8cb08b: jne 0x8cb098
        pc = 0x8cb08d; continue;
      case 0x8cb08d:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.ebx >>> 0), 32); // 8cb08d: cmp dword ptr [eax + 0x1c], ebx
        if (R.cLE) { pc = 0x8cb0a4; continue; } // 8cb090: jle 0x8cb0a4
        pc = 0x8cb092; continue;
      case 0x8cb092:
        pc = 0x8cb0a1; continue; // 8cb092: jmp 0x8cb0a1
      case 0x8cb094:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8cb094: test cl, cl
        if (R.zf) { pc = 0x8cb0a4; continue; } // 8cb096: je 0x8cb0a4
        pc = 0x8cb098; continue;
      case 0x8cb098:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8cb098: test dl, dl
        if (!R.zf) { pc = 0x8cb0a4; continue; } // 8cb09a: jne 0x8cb0a4
        pc = 0x8cb09c; continue;
      case 0x8cb09c:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.ebx >>> 0), 32); // 8cb09c: cmp dword ptr [eax + 0x1c], ebx
        if (!R.cL) { pc = 0x8cb0a4; continue; } // 8cb09f: jge 0x8cb0a4
        pc = 0x8cb0a1; continue;
      case 0x8cb0a1:
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 8cb0a1: mov dword ptr [eax + 0x1c], ebx
        pc = 0x8cb0a4; continue;
      case 0x8cb0a4:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cb0a4: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 8cb0a8: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8cb0ae: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 8cb0af: add edi, 0x245
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8cb0b5: inc esi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8cb0b6: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8cb0b8: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x8cb059; continue; } // 8cb0bc: jl 0x8cb059
        pc = 0x8cb0be; continue;
      case 0x8cb0be:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cb0be: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb0c2: test eax, eax
        if (R.zf) { pc = 0x8cb0cf; continue; } // 8cb0c4: je 0x8cb0cf
        pc = 0x8cb0c6; continue;
      case 0x8cb0c6:
        R.push((R.eax >>> 0)); // 8cb0c6: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8cb0c7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cb0cc: add esp, 4
        pc = 0x8cb0cf; continue;
      case 0x8cb0cf:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8cb0cf: test ebp, ebp
        if (R.zf) { pc = 0x8cb0dc; continue; } // 8cb0d1: je 0x8cb0dc
        pc = 0x8cb0d3; continue;
      case 0x8cb0d3:
        R.push((R.ebp >>> 0)); // 8cb0d3: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8cb0d4: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8cb0d9: add esp, 4
        pc = 0x8cb0dc; continue;
      case 0x8cb0dc:
        R.edi = (R.pop()) | 0; // 8cb0dc: pop edi
        R.esi = (R.pop()) | 0; // 8cb0dd: pop esi
        R.ebp = (R.pop()) | 0; // 8cb0de: pop ebp
        R.ebx = (R.pop()) | 0; // 8cb0df: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cb0e0: add esp, 0xc
        return R.ret(0); // 8cb0e3: ret 
      default: throw new Error(`f_8caee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
