// 0x716e10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bb8d0=2tc, 6cb960=3c, 6cda20=2tc, 6cfd40=4tc, 6d6f70=7tc, 7164b0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_716e10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x716e10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x716e10:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 716e10: sub esp, 8
        R.push((R.ebx >>> 0)); // 716e13: push ebx
        R.push((R.esi >>> 0)); // 716e14: push esi
        R.push((R.edi >>> 0)); // 716e15: push edi
        R.push(0x0); // 716e16: push 0
        R.esi = ((R.ecx >>> 0)) | 0; // 716e18: mov esi, ecx
        R.push(0x5); // 716e1a: push 5
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 716e1c: mov byte ptr [esp + 0x17], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 716e21: xor bl, bl
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 716e23: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716e28: test al, al
        if (R.zf) { pc = 0x716e90; continue; } // 716e2a: je 0x716e90
        pc = 0x716e2c; continue;
      case 0x716e2c:
        R.fpush(20.0); // 716e2c: fld dword ptr [0x96afb0]
        R.st[0] = R.st[0] - R.f32(((R.esi + 0x75) | 0)); // 716e32: fsub dword ptr [esi + 0x75]
        R.ftol(); // 716e35: call 0x945640
        R.push((R.eax >>> 0)); // 716e3a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716e3b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 716e40: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 716e43: test eax, eax
        if (!R.zf) { pc = 0x716eff; continue; } // 716e45: jne 0x716eff
        pc = 0x716e4b; continue;
      case 0x716e4b:
        R.fpush(R.f32(((R.esi + 0x75) | 0))); // 716e4b: fld dword ptr [esi + 0x75]
        R.fcom(R.st[0], 5.0); R.fpop(); // 716e4e: fcomp qword ptr [0x9688a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 716e54: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 716e56: test ah, 1
        if (!R.zf) { pc = 0x716eff; continue; } // 716e59: jne 0x716eff
        pc = 0x716e5f; continue;
      case 0x716e5f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716e5f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716e62: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716e65: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 716e6b: push 0
        R.push(0xffffffff); // 716e6d: push -1
        R.push(0xffffffff); // 716e6f: push -1
        R.push((R.ecx >>> 0)); // 716e71: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716e72: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 716e78: push edx
        R.push((R.eax >>> 0)); // 716e79: push eax
        R.push(0x20db); // 716e7a: push 0x20db
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716e7f: call 0x6d6f70
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 716e84: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 716e88: push eax
        R.push(0x5); // 716e89: push 5
        pc = 0x716ff3; continue; // 716e8b: jmp 0x716ff3
      case 0x716e90:
        R.push(0x0); // 716e90: push 0
        R.push(0x4); // 716e92: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 716e94: mov ecx, esi
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 716e96: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716e9b: test al, al
        if (R.zf) { pc = 0x716f37; continue; } // 716e9d: je 0x716f37
        pc = 0x716ea3; continue;
      case 0x716ea3:
        R.fpush(20.0); // 716ea3: fld dword ptr [0x96afb0]
        R.st[0] = R.st[0] - R.f32(((R.esi + 0x75) | 0)); // 716ea9: fsub dword ptr [esi + 0x75]
        R.ftol(); // 716eac: call 0x945640
        R.push((R.eax >>> 0)); // 716eb1: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716eb2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 716eb7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 716eba: test eax, eax
        if (!R.zf) { pc = 0x716eff; continue; } // 716ebc: jne 0x716eff
        pc = 0x716ebe; continue;
      case 0x716ebe:
        R.fpush(R.f32(((R.esi + 0x75) | 0))); // 716ebe: fld dword ptr [esi + 0x75]
        R.fcom(R.st[0], 5.0); R.fpop(); // 716ec1: fcomp qword ptr [0x9688a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 716ec7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 716ec9: test ah, 1
        if (!R.zf) { pc = 0x716eff; continue; } // 716ecc: jne 0x716eff
        pc = 0x716ece; continue;
      case 0x716ece:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716ece: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716ed1: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716ed4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 716eda: push 0
        R.push(0xffffffff); // 716edc: push -1
        R.push(0xffffffff); // 716ede: push -1
        R.push((R.ecx >>> 0)); // 716ee0: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716ee1: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 716ee7: push edx
        R.push((R.eax >>> 0)); // 716ee8: push eax
        R.push(0x20da); // 716ee9: push 0x20da
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716eee: call 0x6d6f70
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 716ef3: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 716ef7: push eax
        R.push(0x4); // 716ef8: push 4
        pc = 0x716ff3; continue; // 716efa: jmp 0x716ff3
      case 0x716eff:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716eff: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716f02: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716f05: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 716f0b: push 0
        R.push(0xffffffff); // 716f0d: push -1
        R.push(0xffffffff); // 716f0f: push -1
        R.push((R.edx >>> 0)); // 716f11: push edx
        R.push((R.ecx >>> 0)); // 716f12: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716f13: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 716f19: push eax
        R.push(0x20e6); // 716f1a: push 0x20e6
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 716f1f: mov bl, 1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716f21: call 0x6d6f70
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 716f26: mov edx, dword ptr [esp + 0x18]
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 716f2a: lea eax, [esp + 0xf]
        R.push((R.edx >>> 0)); // 716f2e: push edx
        R.push(0x3); // 716f2f: push 3
        R.push((R.eax >>> 0)); // 716f31: push eax
        pc = 0x716ff8; continue; // 716f32: jmp 0x716ff8
      case 0x716f37:
        R.push(0x0); // 716f37: push 0
        R.push(0x2); // 716f39: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 716f3b: mov ecx, esi
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 716f3d: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716f42: test al, al
        if (R.zf) { pc = 0x716f76; continue; } // 716f44: je 0x716f76
        pc = 0x716f46; continue;
      case 0x716f46:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716f46: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716f49: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716f4c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 716f52: push 0
        R.push(0xffffffff); // 716f54: push -1
        R.push(0xffffffff); // 716f56: push -1
        R.push((R.ecx >>> 0)); // 716f58: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716f59: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 716f5f: push edx
        R.push((R.eax >>> 0)); // 716f60: push eax
        R.push(0x20e6); // 716f61: push 0x20e6
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 716f66: mov bl, 1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716f68: call 0x6d6f70
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 716f6d: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 716f71: push eax
        R.push(0x3); // 716f72: push 3
        pc = 0x716ff3; continue; // 716f74: jmp 0x716ff3
      case 0x716f76:
        R.push(0x0); // 716f76: push 0
        R.push(0x2); // 716f78: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 716f7a: mov ecx, esi
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 716f7c: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716f81: test al, al
        if (R.zf) { pc = 0x716fb8; continue; } // 716f83: je 0x716fb8
        pc = 0x716f85; continue;
      case 0x716f85:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716f85: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716f88: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716f8b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 716f91: push 0
        R.push(0xffffffff); // 716f93: push -1
        R.push(0xffffffff); // 716f95: push -1
        R.push((R.edx >>> 0)); // 716f97: push edx
        R.push((R.ecx >>> 0)); // 716f98: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716f99: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 716f9f: push eax
        R.push(0x20d8); // 716fa0: push 0x20d8
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716fa5: call 0x6d6f70
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 716faa: mov edx, dword ptr [esp + 0x18]
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 716fae: lea eax, [esp + 0xf]
        R.push((R.edx >>> 0)); // 716fb2: push edx
        R.push(0x2); // 716fb3: push 2
        R.push((R.eax >>> 0)); // 716fb5: push eax
        pc = 0x716ff8; continue; // 716fb6: jmp 0x716ff8
      case 0x716fb8:
        R.push(0x0); // 716fb8: push 0
        R.push(0x1); // 716fba: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 716fbc: mov ecx, esi
        R.call(0x7164b0, { n: 2, thisEcx: true, calleeClean: true }); // 716fbe: call 0x7164b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716fc3: test al, al
        if (R.zf) { pc = 0x717004; continue; } // 716fc5: je 0x717004
        pc = 0x716fc7; continue;
      case 0x716fc7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716fc7: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716fca: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716fcd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 716fd3: push 0
        R.push(0xffffffff); // 716fd5: push -1
        R.push(0xffffffff); // 716fd7: push -1
        R.push((R.ecx >>> 0)); // 716fd9: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716fda: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 716fe0: push edx
        R.push((R.eax >>> 0)); // 716fe1: push eax
        R.push(0x20d8); // 716fe2: push 0x20d8
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716fe7: call 0x6d6f70
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 716fec: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 716ff0: push eax
        R.push(0x1); // 716ff1: push 1
        pc = 0x716ff3; continue;
      case 0x716ff3:
        R.ecx = (((R.esp + 0x17) | 0)) | 0; // 716ff3: lea ecx, [esp + 0x17]
        R.push((R.ecx >>> 0)); // 716ff7: push ecx
        pc = 0x716ff8; continue;
      case 0x716ff8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716ff8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 716ffe: push esi
        R.call(0x6cfd40, { n: 4, thisEcx: true, calleeClean: true }); // 716fff: call 0x6cfd40
        pc = 0x717004; continue;
      case 0x717004:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717004: mov cl, byte ptr [esp + 0xf]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 717008: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 71700b: add eax, -2
        R.sub((R.eax >>> 0), 0x7, 32); // 71700e: cmp eax, 7
        if (!R.cBE) { pc = 0x717144; continue; } // 717011: ja 0x717144
        pc = 0x717017; continue;
      case 0x717017:
        pc = [0x71702a, 0x71701e, 0x717036, 0x717144, 0x717144, 0x717144, 0x717144, 0x717042][R.eax >>> 0]; continue; // 717017: jmp dword ptr [eax*4 + 0x7172b0]
      case 0x71701e:
        R.edi = (0x1ff7) | 0; // 71701e: mov edi, 0x1ff7
        R.push(0x3f400000); // 717023: push 0x3f400000
        pc = 0x71704c; continue; // 717028: jmp 0x71704c
      case 0x71702a:
        R.edi = (0x1ff9) | 0; // 71702a: mov edi, 0x1ff9
        R.push(0x3f59999a); // 71702f: push 0x3f59999a
        pc = 0x71704c; continue; // 717034: jmp 0x71704c
      case 0x717036:
        R.edi = (0x1ff8) | 0; // 717036: mov edi, 0x1ff8
        R.push(0x3f000000); // 71703b: push 0x3f000000
        pc = 0x71704c; continue; // 717040: jmp 0x71704c
      case 0x717042:
        R.edi = (0x210a) | 0; // 717042: mov edi, 0x210a
        R.push(0x3f733333); // 717047: push 0x3f733333
        pc = 0x71704c; continue;
      case 0x71704c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71704c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 717052: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 717053: call 0x6bb8d0
        R.push(0x8); // 717058: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71705a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71705f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 717062: test eax, eax
        if (R.zf) { pc = 0x717103; continue; } // 717064: je 0x717103
        pc = 0x71706a; continue;
      case 0x71706a:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 71706a: test bl, bl
        if (R.zf) { pc = 0x717103; continue; } // 71706c: je 0x717103
        pc = 0x717072; continue;
      case 0x717072:
        R.push(0x3); // 717072: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717074: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717079: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 71707c: test eax, eax
        if (R.zf) { pc = 0x7170de; continue; } // 71707e: je 0x7170de
        pc = 0x717080; continue;
      case 0x717080:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717080: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717086: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 717089: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 71708b: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x717098; continue; } // 717091: jne 0x717098
        pc = 0x717093; continue;
      case 0x717093:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 717093: mov edx, dword ptr [edx + 0x20]
        pc = 0x71709b; continue; // 717096: jmp 0x71709b
      case 0x717098:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 717098: mov edx, dword ptr [edx + 0x1c]
        pc = 0x71709b; continue;
      case 0x71709b:
        R.ebx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 71709b: mov ebx, dword ptr [edx + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 71709e: test ebx, ebx
        if (R.zf) { pc = 0x7170de; continue; } // 7170a0: je 0x7170de
        pc = 0x7170a2; continue;
      case 0x7170a2:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7170a2: test cl, cl
        if (!R.zf) { pc = 0x7170b1; continue; } // 7170a4: jne 0x7170b1
        pc = 0x7170a6; continue;
      case 0x7170a6:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 7170a6: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 7170ac: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x7170ba; continue; // 7170af: jmp 0x7170ba
      case 0x7170b1:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 7170b1: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 7170b7: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x7170ba; continue;
      case 0x7170ba:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 7170ba: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 7170bd: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x7170de; continue; } // 7170c1: jne 0x7170de
        pc = 0x7170c3; continue;
      case 0x7170c3:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7170c3: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 7170c9: push 0
        R.push(0xffffffff); // 7170cb: push -1
        R.push(0xffffffff); // 7170cd: push -1
        R.push(0x0); // 7170cf: push 0
        R.push(0x0); // 7170d1: push 0
        R.push((R.eax >>> 0)); // 7170d3: push eax
        R.push(0x20f5); // 7170d4: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 7170d9: call 0x6d6f70
        pc = 0x7170de; continue;
      case 0x7170de:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7170de: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7170e1: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7170e4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7170ea: push 0
        R.push(0xffffffff); // 7170ec: push -1
        R.push(0xffffffff); // 7170ee: push -1
        R.push((R.edx >>> 0)); // 7170f0: push edx
        R.push((R.ecx >>> 0)); // 7170f1: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7170f2: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 7170f8: push eax
        R.push(0x2109); // 7170f9: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 7170fe: call 0x6d6f70
        pc = 0x717103; continue;
      case 0x717103:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717103: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717106: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717109: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 71710f: push 0
        R.push(0xffffffff); // 717111: push -1
        R.push(0xffffffff); // 717113: push -1
        R.push((R.edx >>> 0)); // 717115: push edx
        R.push((R.ecx >>> 0)); // 717116: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 717117: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 71711d: push eax
        R.push((R.edi >>> 0)); // 71711e: push edi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 71711f: call 0x6d6f70
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717124: mov cl, byte ptr [esp + 0xf]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 717128: cmp cl, 3
        if (R.zf) { pc = 0x717132; continue; } // 71712b: je 0x717132
        pc = 0x71712d; continue;
      case 0x71712d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 71712d: cmp cl, 4
        if (!R.zf) { pc = 0x717144; continue; } // 717130: jne 0x717144
        pc = 0x717132; continue;
      case 0x717132:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717132: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 717138: push 0
        R.push((R.esi >>> 0)); // 71713a: push esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 71713b: call 0x6cda20
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717140: mov cl, byte ptr [esp + 0xf]
        pc = 0x717144; continue;
      case 0x717144:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717144: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71714a: mov dl, byte ptr [esi + 0x27]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 71714d: xor ebx, ebx
        R.edi = (((R.m.u8(((R.eax + 0x8eae) | 0) >>> 0)) << 24 >> 24)) | 0; // 71714f: movsx edi, byte ptr [eax + 0x8eae]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 717156: test dl, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 717158: sete bl
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 71715b: cmp edi, ebx
        if (!R.zf) { pc = 0x7172a6; continue; } // 71715d: jne 0x7172a6
        pc = 0x717163; continue;
      case 0x717163:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 717163: test cl, cl
        if (R.zf) { pc = 0x7172a6; continue; } // 717165: je 0x7172a6
        pc = 0x71716b; continue;
      case 0x71716b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 71716b: cmp cl, 9
        if (R.zf) { pc = 0x7172a6; continue; } // 71716e: je 0x7172a6
        pc = 0x717174; continue;
      case 0x717174:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717174: mov cl, byte ptr [eax + 0x8ea8]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71717a: test cl, cl
        if (R.cLE) { pc = 0x7172a6; continue; } // 71717c: jle 0x7172a6
        pc = 0x717182; continue;
      case 0x717182:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 717182: mov bl, 0xb
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 717184: cmp cl, bl
        if (!R.cL) { pc = 0x7172a6; continue; } // 717186: jge 0x7172a6
        pc = 0x71718c; continue;
      case 0x71718c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71718c: mov cl, byte ptr [eax + 0x8eb2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 717192: cmp cl, 6
        if (R.zf) { pc = 0x7171a0; continue; } // 717195: je 0x7171a0
        pc = 0x717197; continue;
      case 0x717197:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 717197: cmp cl, 7
        if (!R.zf) { pc = 0x7172a6; continue; } // 71719a: jne 0x7172a6
        pc = 0x7171a0; continue;
      case 0x7171a0:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 7171a0: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 7171a6: mov ecx, dword ptr [ecx + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7171a9: test ecx, ecx
        if (R.zf) { pc = 0x7172a6; continue; } // 7171ab: je 0x7172a6
        pc = 0x7171b1; continue;
      case 0x7171b1:
        R.ecx = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 7171b1: mov ecx, dword ptr [ecx + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7171b4: test ecx, ecx
        if (R.zf) { pc = 0x7172a6; continue; } // 7171b6: je 0x7172a6
        pc = 0x7171bc; continue;
      case 0x7171bc:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7171bc: mov ecx, dword ptr [ecx]
        R.edi = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 7171be: mov edi, dword ptr [0x9cf2e4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 7171c4: cmp ecx, edi
        if (!R.zf) { pc = 0x7172a6; continue; } // 7171c6: jne 0x7172a6
        pc = 0x7171cc; continue;
      case 0x7171cc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7171cc: mov cl, byte ptr [eax + 0x8ea8]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7171d2: test dl, dl
        if (R.zf) { pc = 0x7171f0; continue; } // 7171d4: je 0x7171f0
        pc = 0x7171d6; continue;
      case 0x7171d6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 7171d6: dec cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7171d8: cmp cl, bl
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7171da: mov byte ptr [eax + 0x8ea8], cl
        if (R.cLE) { pc = 0x7171ea; continue; } // 7171e0: jle 0x7171ea
        pc = 0x7171e2; continue;
      case 0x7171e2:
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7171e2: mov byte ptr [eax + 0x8ea8], bl
        pc = 0x71720f; continue; // 7171e8: jmp 0x71720f
      case 0x7171ea:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7171ea: test cl, cl
        if (!R.cL) { pc = 0x71720f; continue; } // 7171ec: jge 0x71720f
        pc = 0x7171ee; continue;
      case 0x7171ee:
        pc = 0x717208; continue; // 7171ee: jmp 0x717208
      case 0x7171f0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7171f0: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7171f2: cmp cl, bl
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7171f4: mov byte ptr [eax + 0x8ea8], cl
        if (R.cLE) { pc = 0x717204; continue; } // 7171fa: jle 0x717204
        pc = 0x7171fc; continue;
      case 0x7171fc:
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7171fc: mov byte ptr [eax + 0x8ea8], bl
        pc = 0x71720f; continue; // 717202: jmp 0x71720f
      case 0x717204:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 717204: test cl, cl
        if (!R.cL) { pc = 0x71720f; continue; } // 717206: jge 0x71720f
        pc = 0x717208; continue;
      case 0x717208:
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, 0x0); // 717208: mov byte ptr [eax + 0x8ea8], 0
        pc = 0x71720f; continue;
      case 0x71720f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71720f: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717212: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 717218: test cl, cl
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 71721a: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 717220: push 0
        R.push(0xffffffff); // 717222: push -1
        R.push(0xffffffff); // 717224: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 717226: sete dl
        R.push((R.edx >>> 0)); // 717229: push edx
        R.push(0xffffffff); // 71722a: push -1
        R.push((R.eax >>> 0)); // 71722c: push eax
        R.push(0x21b9); // 71722d: push 0x21b9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 717232: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717237: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71723d: mov al, byte ptr [ecx + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717243: mov dl, byte ptr [ecx + 0x8ea7]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 717249: mov byte ptr [esp + 0x18], al
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 71724d: mov byte ptr [esp + 0x10], dl
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 717251: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 717255: mov edx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 717259: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71725a: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 71725d: push edx
        R.push((R.eax >>> 0)); // 71725e: push eax
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 71725f: call 0x6cb960
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 717264: test al, al
        if (R.zf) { pc = 0x7172a6; continue; } // 717266: je 0x7172a6
        pc = 0x717268; continue;
      case 0x717268:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717268: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0), 0x6, 8); // 71726e: cmp byte ptr [eax + 0x8eb2], 6
        if (!R.zf) { pc = 0x717299; continue; } // 717275: jne 0x717299
        pc = 0x717277; continue;
      case 0x717277:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717277: mov cl, byte ptr [esi + 0x27]
        R.push(0x0); // 71727a: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71727c: test cl, cl
        R.push(0xffffffff); // 71727e: push -1
        R.push(0xffffffff); // 717280: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 717282: sete cl
        R.push((R.ecx >>> 0)); // 717285: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 717286: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 71728c: push -1
        R.push((R.eax >>> 0)); // 71728e: push eax
        R.push(0x21ba); // 71728f: push 0x21ba
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 717294: call 0x6d6f70
        pc = 0x717299; continue;
      case 0x717299:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717299: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x7); // 71729f: mov byte ptr [edx + 0x8eb2], 7
        pc = 0x7172a6; continue;
      case 0x7172a6:
        R.edi = (R.pop()) | 0; // 7172a6: pop edi
        R.esi = (R.pop()) | 0; // 7172a7: pop esi
        R.ebx = (R.pop()) | 0; // 7172a8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7172a9: add esp, 8
        return R.ret(1); // 7172ac: ret 4
      default: throw new Error(`f_716e10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
