// 0x84abe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4d0c60=5c, 53b900=1, 53ca90=1, 5fd210=1c, 5fea50=2c, 600a50=5, 68d020=0t, 68d040=7t, 68d1b0=0t, 83b6e0=1tc, 83cb40=4tc, 8420e0=2tc, 844660=2tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84abe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84abe0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x84abe0:
        R.push(0xffffffff); // 84abe0: push -1
        R.push(0x9625c8); // 84abe2: push 0x9625c8
        R.eax = (0) | 0; // 84abe7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 84abed: push eax
        /* fs */ // 84abee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 84abf5: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 84abf8: push ebx
        R.push((R.ebp >>> 0)); // 84abf9: push ebp
        R.push((R.esi >>> 0)); // 84abfa: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 84abfb: mov esi, ecx
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 84abfd: lea ecx, [esp + 0xc]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 84ac01: call 0x68d020
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 84ac06: mov ebx, dword ptr [esp + 0x2c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 84ac0a: xor ebp, ebp
        R.push((R.ebx >>> 0)); // 84ac0c: push ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 84ac0d: mov dword ptr [esp + 0x28], ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 84ac11: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84ac16: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84ac19: test eax, eax
        if (R.zf) { pc = 0x84ac42; continue; } // 84ac1b: je 0x84ac42
        pc = 0x84ac1d; continue;
      case 0x84ac1d:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 84ac1d: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 84ac21: mov dword ptr [esp + 0x24], 0xffffffff
        R.call(0x68d040, { n: 7, thisEcx: true, calleeClean: false }); // 84ac29: call 0x68d040
        R.esi = (R.pop()) | 0; // 84ac2e: pop esi
        R.ebp = (R.pop()) | 0; // 84ac2f: pop ebp
        R.ebx = (R.pop()) | 0; // 84ac30: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 84ac31: mov ecx, dword ptr [esp + 0x10]
        /* fs */ // 84ac35: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 84ac3c: add esp, 0x1c
        return R.ret(1); // 84ac3f: ret 4
      case 0x84ac42:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84ac42: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esi + 0xdc) | 0) >>> 0)) | 0; // 84ac44: mov edx, dword ptr [esi + 0xdc]
        R.push((R.edi >>> 0)); // 84ac4a: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 84ac4b: mov ecx, esi
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 84ac4d: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 84ac50: add eax, edx
        R.push((R.eax >>> 0)); // 84ac52: push eax
        R.push((R.ebx >>> 0)); // 84ac53: push ebx
        R.call(0x844660, { n: 2, thisEcx: true, calleeClean: true }); // 84ac54: call 0x844660
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 84ac59: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 84ac5d: push ecx
        R.push((R.ebx >>> 0)); // 84ac5e: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 84ac5f: mov ecx, esi
        R.call(0x8420e0, { n: 2, thisEcx: true, calleeClean: true }); // 84ac61: call 0x8420e0
        R.edx = (R.m.u32(((R.esp + 0x12) | 0) >>> 0)) | 0; // 84ac66: mov edx, dword ptr [esp + 0x12]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 84ac6a: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.edx >>> 0)); // 84ac6e: mov dword ptr [esp + 0x1a], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 84ac72: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 84ac77: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 84ac79: cmp edi, ebp
        if (R.zf) { pc = 0x84ad53; continue; } // 84ac7b: je 0x84ad53
        pc = 0x84ac81; continue;
      case 0x84ac81:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 84ac81: mov eax, dword ptr [esi + 0x10]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84ac84: mov ecx, dword ptr [esi]
        R.push(0x757ea0); // 84ac86: push 0x757ea0
        R.push(0x8); // 84ac8b: push 8
        R.push((R.eax >>> 0)); // 84ac8d: push eax
        R.push((R.ecx >>> 0)); // 84ac8e: push ecx
        R.push((R.edi >>> 0)); // 84ac8f: push edi
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 84ac90: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 84ac95: add esp, 0x14
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 84ac98: cmp eax, ebp
        if (R.zf) { pc = 0x84acde; continue; } // 84ac9a: je 0x84acde
        pc = 0x84ac9c; continue;
      case 0x84ac9c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84ac9c: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 84ac9e: mov edx, dword ptr [esi + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 84aca1: sub eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x3, 32)) | 0; // 84aca3: shr eax, 3
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 84aca6: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 84aca7: cmp eax, edx
        if (!R.cL) { pc = 0x84acc5; continue; } // 84aca9: jge 0x84acc5
        pc = 0x84acab; continue;
      case 0x84acab:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84acab: mov ecx, dword ptr [esi]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 84acad: inc eax
        R.edx = (R.m.u32(((R.ecx + R.eax * 8) | 0) >>> 0)) | 0; // 84acae: mov edx, dword ptr [ecx + eax*8]
        R.m.w32(((R.ecx + R.eax * 8 + -0x8) | 0) >>> 0, (R.edx >>> 0)); // 84acb1: mov dword ptr [ecx + eax*8 - 8], edx
        R.edx = (R.m.u32(((R.ecx + R.eax * 8 + 0x4) | 0) >>> 0)) | 0; // 84acb5: mov edx, dword ptr [ecx + eax*8 + 4]
        R.m.w32(((R.ecx + R.eax * 8 + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 84acb9: mov dword ptr [ecx + eax*8 - 4], edx
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 84acbd: mov ecx, dword ptr [esi + 0x10]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 84acc0: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 84acc1: cmp eax, ecx
        if (R.cL) { pc = 0x84acab; continue; } // 84acc3: jl 0x84acab
        pc = 0x84acc5; continue;
      case 0x84acc5:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 84acc5: mov edx, dword ptr [esi + 0x10]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84acc8: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + R.edx * 8 + -0x4) | 0) >>> 0, (R.ebp >>> 0)); // 84acca: mov dword ptr [eax + edx*8 - 4], ebp
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 84acce: mov ecx, dword ptr [esi + 0x10]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84acd1: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + R.ecx * 8 + -0x8) | 0) >>> 0, (R.ebp >>> 0)); // 84acd3: mov dword ptr [edx + ecx*8 - 8], ebp
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 84acd7: mov eax, dword ptr [esi + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 84acda: dec eax
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 84acdb: mov dword ptr [esi + 0x10], eax
        pc = 0x84acde; continue;
      case 0x84acde:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 84acde: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 84ace1: mov ecx, dword ptr [esi + 4]
        R.push(0x844740); // 84ace4: push 0x844740
        R.push(0x8); // 84ace9: push 8
        R.push((R.eax >>> 0)); // 84aceb: push eax
        R.push((R.ecx >>> 0)); // 84acec: push ecx
        R.push((R.edi >>> 0)); // 84aced: push edi
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 84acee: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 84acf3: add esp, 0x14
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 84acf6: cmp eax, ebp
        if (R.zf) { pc = 0x84ad40; continue; } // 84acf8: je 0x84ad40
        pc = 0x84acfa; continue;
      case 0x84acfa:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 84acfa: mov edx, dword ptr [esi + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 84acfd: sub eax, edx
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 84acff: mov edx, dword ptr [esi + 0x14]
        R.eax = (R.shr((R.eax >>> 0), 0x3, 32)) | 0; // 84ad02: shr eax, 3
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 84ad05: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 84ad06: cmp eax, edx
        if (!R.cL) { pc = 0x84ad25; continue; } // 84ad08: jge 0x84ad25
        pc = 0x84ad0a; continue;
      case 0x84ad0a:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 84ad0a: mov ecx, dword ptr [esi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 84ad0d: inc eax
        R.edx = (R.m.u32(((R.ecx + R.eax * 8) | 0) >>> 0)) | 0; // 84ad0e: mov edx, dword ptr [ecx + eax*8]
        R.m.w32(((R.ecx + R.eax * 8 + -0x8) | 0) >>> 0, (R.edx >>> 0)); // 84ad11: mov dword ptr [ecx + eax*8 - 8], edx
        R.edx = (R.m.u32(((R.ecx + R.eax * 8 + 0x4) | 0) >>> 0)) | 0; // 84ad15: mov edx, dword ptr [ecx + eax*8 + 4]
        R.m.w32(((R.ecx + R.eax * 8 + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 84ad19: mov dword ptr [ecx + eax*8 - 4], edx
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 84ad1d: mov ecx, dword ptr [esi + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 84ad20: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 84ad21: cmp eax, ecx
        if (R.cL) { pc = 0x84ad0a; continue; } // 84ad23: jl 0x84ad0a
        pc = 0x84ad25; continue;
      case 0x84ad25:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 84ad25: mov edx, dword ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 84ad28: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.eax + R.edx * 8 + -0x4) | 0) >>> 0, (R.ebp >>> 0)); // 84ad2b: mov dword ptr [eax + edx*8 - 4], ebp
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 84ad2f: mov ecx, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 84ad32: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.edx + R.ecx * 8 + -0x8) | 0) >>> 0, (R.ebp >>> 0)); // 84ad35: mov dword ptr [edx + ecx*8 - 8], ebp
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 84ad39: mov eax, dword ptr [esi + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 84ad3c: dec eax
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 84ad3d: mov dword ptr [esi + 0x14], eax
        pc = 0x84ad40; continue;
      case 0x84ad40:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 84ad40: lea ecx, [esp + 0x10]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 84ad44: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 84ad49: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 84ad4b: cmp edi, ebp
        if (!R.zf) { pc = 0x84ac81; continue; } // 84ad4d: jne 0x84ac81
        pc = 0x84ad53; continue;
      case 0x84ad53:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84ad53: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 84ad55: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 84ad5b: add edx, eax
        R.push(0x1); // 84ad5d: push 1
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 84ad5f: lea ecx, [eax + eax*8]
        R.push((R.ebp >>> 0)); // 84ad62: push ebp
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 84ad63: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 84ad66: add ecx, eax
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 84ad68: lea ecx, [edx + ecx*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 84ad6b: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 84ad6e: push ecx
        R.ecx = (R.m.u32(((R.esi + 0xdc) | 0) >>> 0)) | 0; // 84ad6f: mov ecx, dword ptr [esi + 0xdc]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 84ad75: add edx, ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 84ad77: mov ecx, esi
        R.push((R.edx >>> 0)); // 84ad79: push edx
        R.call(0x83cb40, { n: 4, thisEcx: true, calleeClean: true }); // 84ad7a: call 0x83cb40
        R.push((R.ebp >>> 0)); // 84ad7f: push ebp
        R.push((R.ebp >>> 0)); // 84ad80: push ebp
        R.push(0x1); // 84ad81: push 1
        R.push((R.ebp >>> 0)); // 84ad83: push ebp
        R.push((R.ebx >>> 0)); // 84ad84: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 84ad85: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 84ad8a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84ad8d: test eax, eax
        if (!R.zf) { pc = 0x84ad99; continue; } // 84ad8f: jne 0x84ad99
        pc = 0x84ad91; continue;
      case 0x84ad91:
        R.push((R.ebx >>> 0)); // 84ad91: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 84ad92: mov ecx, esi
        R.call(0x83b6e0, { n: 1, thisEcx: true, calleeClean: true }); // 84ad94: call 0x83b6e0
        pc = 0x84ad99; continue;
      case 0x84ad99:
        R.push((R.ebp >>> 0)); // 84ad99: push ebp
        R.push((R.ebp >>> 0)); // 84ad9a: push ebp
        R.push(0x1); // 84ad9b: push 1
        R.push(0x1); // 84ad9d: push 1
        R.push((R.ebx >>> 0)); // 84ad9f: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 84ada0: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 84ada5: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84ada8: test eax, eax
        if (R.zf) { pc = 0x84ae47; continue; } // 84adaa: je 0x84ae47
        pc = 0x84adb0; continue;
      case 0x84adb0:
        R.ebp = (((R.ebx + 0xd7) | 0)) | 0; // 84adb0: lea ebp, [ebx + 0xd7]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x32); // 84adb6: mov dword ptr [esp + 0x30], 0x32
        pc = 0x84adbe; continue;
      case 0x84adbe:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 84adbe: mov esi, dword ptr [ebp]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 84adc1: test esi, esi
        if (R.zf) { pc = 0x84ae33; continue; } // 84adc3: je 0x84ae33
        pc = 0x84adc5; continue;
      case 0x84adc5:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84adc5: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 84adc7: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 84adcd: cmp eax, ecx
        if (!R.cL) { pc = 0x84ae33; continue; } // 84adcf: jge 0x84ae33
        pc = 0x84add1; continue;
      case 0x84add1:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 84add1: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 84add7: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 84add8: call 0x4cf5a0
        R.push((R.ebx >>> 0)); // 84addd: push ebx
        R.edi = ((R.eax >>> 0)) | 0; // 84adde: mov edi, eax
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 84ade0: call 0x53ca90
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 84ade5: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84adeb: add esp, 4
        R.push((R.eax >>> 0)); // 84adee: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 84adef: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84adf4: test eax, eax
        if (R.zf) { pc = 0x84ae1d; continue; } // 84adf6: je 0x84ae1d
        pc = 0x84adf8; continue;
      case 0x84adf8:
        R.push((R.ebx >>> 0)); // 84adf8: push ebx
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 84adf9: call 0x53ca90
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 84adfe: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84ae04: add esp, 4
        R.push((R.eax >>> 0)); // 84ae07: push eax
        R.push(0x0); // 84ae08: push 0
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 84ae0a: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 84ae0f: test al, al
        if (R.zf) { pc = 0x84ae1d; continue; } // 84ae11: je 0x84ae1d
        pc = 0x84ae13; continue;
      case 0x84ae13:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 84ae13: test edi, edi
        if (R.zf) { pc = 0x84ae1d; continue; } // 84ae15: je 0x84ae1d
        pc = 0x84ae17; continue;
      case 0x84ae17:
        R.logic(R.m.u8(((R.edi + 0x4e) | 0) >>> 0) & 0x4, 8); // 84ae17: test byte ptr [edi + 0x4e], 4
        if (R.zf) { pc = 0x84ae33; continue; } // 84ae1b: je 0x84ae33
        pc = 0x84ae1d; continue;
      case 0x84ae1d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 84ae1d: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 84ae23: push 1
        R.push(0xffffffff); // 84ae25: push -1
        R.push(0x0); // 84ae27: push 0
        R.push((R.ebx >>> 0)); // 84ae29: push ebx
        R.push((R.esi >>> 0)); // 84ae2a: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 84ae2b: call 0x4d0c60
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 84ae30: mov dword ptr [esi + 0x52], eax
        pc = 0x84ae33; continue;
      case 0x84ae33:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 84ae33: mov eax, dword ptr [esp + 0x30]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 84ae37: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 84ae3a: dec eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 84ae3b: mov dword ptr [esp + 0x30], eax
        if (!R.zf) { pc = 0x84adbe; continue; } // 84ae3f: jne 0x84adbe
        pc = 0x84ae45; continue;
      case 0x84ae45:
        pc = 0x84ae7f; continue; // 84ae45: jmp 0x84ae7f
      case 0x84ae47:
        R.edi = (((R.ebx + 0xd7) | 0)) | 0; // 84ae47: lea edi, [ebx + 0xd7]
        R.ebp = (0x32) | 0; // 84ae4d: mov ebp, 0x32
        pc = 0x84ae52; continue;
      case 0x84ae52:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 84ae52: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 84ae54: test esi, esi
        if (R.zf) { pc = 0x84ae79; continue; } // 84ae56: je 0x84ae79
        pc = 0x84ae58; continue;
      case 0x84ae58:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84ae58: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 84ae5a: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 84ae5f: cmp ecx, eax
        if (!R.cL) { pc = 0x84ae79; continue; } // 84ae61: jge 0x84ae79
        pc = 0x84ae63; continue;
      case 0x84ae63:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 84ae63: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 84ae69: push 0
        R.push(0xffffffff); // 84ae6b: push -1
        R.push(0x0); // 84ae6d: push 0
        R.push((R.ebx >>> 0)); // 84ae6f: push ebx
        R.push((R.esi >>> 0)); // 84ae70: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 84ae71: call 0x4d0c60
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 84ae76: mov dword ptr [esi + 0x52], eax
        pc = 0x84ae79; continue;
      case 0x84ae79:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 84ae79: add edi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 84ae7c: dec ebp
        if (!R.zf) { pc = 0x84ae52; continue; } // 84ae7d: jne 0x84ae52
        pc = 0x84ae7f; continue;
      case 0x84ae7f:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 84ae7f: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffff); // 84ae83: mov dword ptr [esp + 0x28], 0xffffffff
        R.call(0x68d040, { n: 7, thisEcx: true, calleeClean: false }); // 84ae8b: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 84ae90: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 84ae94: pop edi
        R.esi = (R.pop()) | 0; // 84ae95: pop esi
        R.ebp = (R.pop()) | 0; // 84ae96: pop ebp
        R.ebx = (R.pop()) | 0; // 84ae97: pop ebx
        /* fs */ // 84ae98: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 84ae9f: add esp, 0x1c
        return R.ret(1); // 84aea2: ret 4
      default: throw new Error(`f_84abe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
