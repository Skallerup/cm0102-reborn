// 0x8ca8a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448ad0=3tc, 4cf5a0=1tc, 599800=2tc, 599890=2tc, 5a0590=1tc, 68d0d0=2tc, 8caaf0=1tc, 8cac40=1tc, 8cad90=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8ca8a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8ca8a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8ca8a0:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 8ca8a0: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 8ca8a3: push ebx
        R.push((R.ebp >>> 0)); // 8ca8a4: push ebp
        R.push((R.esi >>> 0)); // 8ca8a5: push esi
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8ca8a6: mov esi, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ca8aa: mov edx, dword ptr [0xae23b4]
        R.ebp = ((R.ecx >>> 0)) | 0; // 8ca8b0: mov ebp, ecx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8ca8b2: mov eax, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 8ca8b5: push edi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca8b6: add edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 8ca8b8: mov dword ptr [esp + 0x10], ebp
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ca8bc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca8bf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca8c2: add ecx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8ca8c4: mov eax, dword ptr [esi + 0xc]
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 8ca8c7: lea ebx, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8ca8ca: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8ca8cd: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8ca8d0: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8ca8d3: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8ca8d8: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8ca8db: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8ca8dc: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8ca8e2: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca8e7: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8ca8e9: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8ca913; continue; } // 8ca8ee: je 0x8ca913
        pc = 0x8ca8f0; continue;
      case 0x8ca8f0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca8f0: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8ca8f3: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8ca8f6: cmp dl, 5
        if (R.zf) { pc = 0x8ca913; continue; } // 8ca8f9: je 0x8ca913
        pc = 0x8ca8fb; continue;
      case 0x8ca8fb:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8ca8fb: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ca8fe: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ca904: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8ca907: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca90a: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ca90c: add edx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8ca90e: lea edi, [edx + ecx*4]
        pc = 0x8ca915; continue; // 8ca911: jmp 0x8ca915
      case 0x8ca913:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8ca913: xor edi, edi
        pc = 0x8ca915; continue;
      case 0x8ca915:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8ca915: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 8ca91b: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8ca91c: call 0x5a0590
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8ca921: test edi, edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8ca923: mov dword ptr [esp + 0x2c], eax
        if (R.zf) { pc = 0x8ca939; continue; } // 8ca927: je 0x8ca939
        pc = 0x8ca929; continue;
      case 0x8ca929:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8ca929: mov ecx, dword ptr [0xae2a38]
        R.push((R.edi >>> 0)); // 8ca92f: push edi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8ca930: call 0x5a0590
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8ca935: mov dword ptr [esp + 0x14], eax
        pc = 0x8ca939; continue;
      case 0x8ca939:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca939: mov al, byte ptr [esi + 0x40]
        R.ecx = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8ca93c: mov ecx, dword ptr [esi + 0x1b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8ca93f: test al, al
        if (R.cLE) { pc = 0x8ca95a; continue; } // 8ca941: jle 0x8ca95a
        pc = 0x8ca943; continue;
      case 0x8ca943:
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8ca943: movsx ebp, al
        R.eax = ((R.ecx >>> 0)) | 0; // 8ca946: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 8ca948: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8ca949: idiv ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8ca94b: mov ebp, dword ptr [esp + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 8ca94f: cdq 
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8ca950: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 8ca954: mov dword ptr [esp + 0x1c], edx
        pc = 0x8ca965; continue; // 8ca958: jmp 0x8ca965
      case 0x8ca95a:
        R.eax = ((R.ecx >>> 0)) | 0; // 8ca95a: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 8ca95c: cdq 
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8ca95d: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 8ca961: mov dword ptr [esp + 0x1c], edx
        pc = 0x8ca965; continue;
      case 0x8ca965:
        R.push((R.edi >>> 0)); // 8ca965: push edi
        R.push((R.ebx >>> 0)); // 8ca966: push ebx
        R.push((R.ecx >>> 0)); // 8ca967: push ecx
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 8ca968: mov ecx, dword ptr [0xad9dac]
        R.call(0x448ad0, { n: 3, thisEcx: true, calleeClean: true }); // 8ca96e: call 0x448ad0
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8ca973: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8ca977: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 8ca97b: push eax
        R.push((R.ecx >>> 0)); // 8ca97c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8ca97d: mov ecx, dword ptr [esp + 0x34]
        R.call(0x599890, { n: 2, thisEcx: true, calleeClean: true }); // 8ca981: call 0x599890
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8ca986: mov ecx, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8ca98a: test ecx, ecx
        if (R.zf) { pc = 0x8ca99d; continue; } // 8ca98c: je 0x8ca99d
        pc = 0x8ca98e; continue;
      case 0x8ca98e:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8ca98e: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8ca992: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 8ca996: push edx
        R.push((R.eax >>> 0)); // 8ca997: push eax
        R.call(0x599800, { n: 2, thisEcx: true, calleeClean: true }); // 8ca998: call 0x599800
        pc = 0x8ca99d; continue;
      case 0x8ca99d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ca99d: mov cl, byte ptr [esi + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8ca9a0: test cl, cl
        if (R.cLE) { pc = 0x8caa2f; continue; } // 8ca9a2: jle 0x8caa2f
        pc = 0x8ca9a8; continue;
      case 0x8ca9a8:
        R.eax = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8ca9a8: mov eax, dword ptr [esi + 0x1b]
        R.push((R.ebx >>> 0)); // 8ca9ab: push ebx
        R.ebp = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8ca9ac: movsx ebp, cl
        R.edx = R.eax < 0 ? -1 : 0; // 8ca9af: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 8ca9b0: idiv ebp
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8ca9b2: mov edx, dword ptr [ebx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8ca9b4: dec cl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8ca9b6: mov byte ptr [esp + 0x28], cl
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8ca9ba: mov ecx, dword ptr [0xae2a38]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 8ca9c0: mov dword ptr [esp + 0x20], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8ca9c4: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8ca9c8: mov eax, dword ptr [edi]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8ca9ca: mov dword ptr [esp + 0x24], eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8ca9ce: call 0x5a0590
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8ca9d3: mov ecx, dword ptr [0xae2a38]
        R.push((R.edi >>> 0)); // 8ca9d9: push edi
        R.ebp = ((R.eax >>> 0)) | 0; // 8ca9da: mov ebp, eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8ca9dc: call 0x5a0590
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8ca9e1: test ebp, ebp
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8ca9e3: mov dword ptr [esp + 0x2c], eax
        if (R.zf) { pc = 0x8ca9fb; continue; } // 8ca9e7: je 0x8ca9fb
        pc = 0x8ca9e9; continue;
      case 0x8ca9e9:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8ca9e9: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * -0.23809523809523808; // 8ca9ed: fmul qword ptr [0x970420]
        R.ftol(); // 8ca9f3: call 0x945640
        R.m.w32(((R.ebp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32)); // 8ca9f8: add dword ptr [ebp + 0x1c], eax
        pc = 0x8ca9fb; continue;
      case 0x8ca9fb:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8ca9fb: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ca9ff: test eax, eax
        if (R.zf) { pc = 0x8caa19; continue; } // 8caa01: je 0x8caa19
        pc = 0x8caa03; continue;
      case 0x8caa03:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 8caa03: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.23809523809523808; // 8caa07: fmul qword ptr [0x970418]
        R.ftol(); // 8caa0d: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8caa12: mov ecx, dword ptr [esp + 0x2c]
        R.m.w32(((R.ecx + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.ecx + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32)); // 8caa16: add dword ptr [ecx + 0x1c], eax
        pc = 0x8caa19; continue;
      case 0x8caa19:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8caa19: mov ebp, dword ptr [esp + 0x10]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8caa1d: lea ecx, [esp + 0x18]
        R.push(0xd); // 8caa21: push 0xd
        R.push((R.ecx >>> 0)); // 8caa23: push ecx
        R.ecx = (((R.ebp + 0x872) | 0)) | 0; // 8caa24: lea ecx, [ebp + 0x872]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 8caa2a: call 0x68d0d0
        pc = 0x8caa2f; continue;
      case 0x8caa2f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8caa2f: mov al, byte ptr [esi + 0x3f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8caa32: test al, al
        if (R.cLE) { pc = 0x8caa68; continue; } // 8caa34: jle 0x8caa68
        pc = 0x8caa36; continue;
      case 0x8caa36:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8caa36: mov edx, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8caa38: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, (R.edx >>> 0)); // 8caa3b: mov dword ptr [esp + 0x19], edx
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8caa3f: mov byte ptr [esp + 0x18], al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8caa43: mov eax, dword ptr [edi]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 8caa45: lea edx, [esp + 0x18]
        R.m.w32(((R.esp + 0x21) | 0) >>> 0, (R.ecx >>> 0)); // 8caa49: mov dword ptr [esp + 0x21], ecx
        R.push((R.edx >>> 0)); // 8caa4d: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8caa4e: mov ecx, ebp
        R.m.w32(((R.esp + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 8caa50: mov dword ptr [esp + 0x21], eax
        R.call(0x8caaf0, { n: 1, thisEcx: true, calleeClean: true }); // 8caa54: call 0x8caaf0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8caa59: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8caa5c: mov ecx, dword ptr [ebp + 0x86e]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8caa62: lea eax, [ecx + eax*8]
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x8, 8)); // 8caa65: or byte ptr [eax], 8
        pc = 0x8caa68; continue;
      case 0x8caa68:
        R.eax = (R.m.u32(((R.esi + 0x35) | 0) >>> 0)) | 0; // 8caa68: mov eax, dword ptr [esi + 0x35]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8caa6b: test eax, eax
        if (R.cLE) { pc = 0x8caaa2; continue; } // 8caa6d: jle 0x8caaa2
        pc = 0x8caa6f; continue;
      case 0x8caa6f:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8caa6f: mov edx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8caa72: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8caa74: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8caa78: mov dword ptr [esp + 0x1c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8caa7c: mov al, byte ptr [esi + 0x39]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 8caa7f: lea edx, [esp + 0x18]
        R.m.w32(((R.esp + 0x21) | 0) >>> 0, (R.ecx >>> 0)); // 8caa83: mov dword ptr [esp + 0x21], ecx
        R.push((R.edx >>> 0)); // 8caa87: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8caa88: mov ecx, ebp
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8caa8a: mov byte ptr [esp + 0x24], al
        R.call(0x8cac40, { n: 1, thisEcx: true, calleeClean: true }); // 8caa8e: call 0x8cac40
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8caa93: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8caa96: mov ecx, dword ptr [ebp + 0x86e]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8caa9c: lea eax, [ecx + eax*8]
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x2, 8)); // 8caa9f: or byte ptr [eax], 2
        pc = 0x8caaa2; continue;
      case 0x8caaa2:
        R.eax = (R.m.u32(((R.esi + 0x3a) | 0) >>> 0)) | 0; // 8caaa2: mov eax, dword ptr [esi + 0x3a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8caaa5: test eax, eax
        if (R.cLE) { pc = 0x8caadc; continue; } // 8caaa7: jle 0x8caadc
        pc = 0x8caaa9; continue;
      case 0x8caaa9:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8caaa9: mov edx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8caaac: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8caaae: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8caab2: mov dword ptr [esp + 0x1c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8caab6: mov al, byte ptr [esi + 0x3e]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 8caab9: lea edx, [esp + 0x18]
        R.m.w32(((R.esp + 0x21) | 0) >>> 0, (R.ecx >>> 0)); // 8caabd: mov dword ptr [esp + 0x21], ecx
        R.push((R.edx >>> 0)); // 8caac1: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8caac2: mov ecx, ebp
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8caac4: mov byte ptr [esp + 0x24], al
        R.call(0x8cad90, { n: 1, thisEcx: true, calleeClean: true }); // 8caac8: call 0x8cad90
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8caacd: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8caad0: mov ecx, dword ptr [ebp + 0x86e]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8caad6: lea eax, [ecx + eax*8]
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) | 0x4, 8)); // 8caad9: or byte ptr [eax], 4
        pc = 0x8caadc; continue;
      case 0x8caadc:
        R.edi = (R.pop()) | 0; // 8caadc: pop edi
        R.esi = (R.pop()) | 0; // 8caadd: pop esi
        R.ebp = (R.pop()) | 0; // 8caade: pop ebp
        R.ebx = (R.pop()) | 0; // 8caadf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8caae0: add esp, 0x18
        return R.ret(1); // 8caae3: ret 4
      default: throw new Error(`f_8ca8a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
