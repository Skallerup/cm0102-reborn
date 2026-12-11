// 0x6e1cf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 53ce90=2, 54cdb0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e1cf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e1cf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e1cf0:
        R.push((R.ebp >>> 0)); // 6e1cf0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 6e1cf1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 6e1cf3: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 6e1cf6: sub esp, 0x28
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 6e1cf9: mov eax, dword ptr [ebp + 0xc]
        R.push((R.esi >>> 0)); // 6e1cfc: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1cfd: test eax, eax
        R.push((R.edi >>> 0)); // 6e1cff: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6e1d00: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff00000); // 6e1d08: mov dword ptr [esp + 0x24], 0x3ff00000
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6e1d10: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6e1d18: mov dword ptr [esp + 0x14], 0
        if (R.zf) { pc = 0x6e1d27; continue; } // 6e1d20: je 0x6e1d27
        pc = 0x6e1d22; continue;
      case 0x6e1d22:
        R.esi = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6e1d22: mov esi, dword ptr [eax + 0x69]
        pc = 0x6e1d2a; continue; // 6e1d25: jmp 0x6e1d2a
      case 0x6e1d27:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6e1d27: mov esi, dword ptr [ebp + 8]
        pc = 0x6e1d2a; continue;
      case 0x6e1d2a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e1d2a: test esi, esi
        if (!R.zf) { pc = 0x6e1d38; continue; } // 6e1d2c: jne 0x6e1d38
        pc = 0x6e1d2e; continue;
      case 0x6e1d2e:
        R.eax = ((R.eax & 0xffff0000) | (((0xd8f0) & 0xffff) << 0)) | 0; // 6e1d2e: mov ax, 0xd8f0
        R.edi = (R.pop()) | 0; // 6e1d32: pop edi
        R.esi = (R.pop()) | 0; // 6e1d33: pop esi
        R.esp = ((R.ebp >>> 0)) | 0; // 6e1d34: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e1d36: pop ebp
        return R.ret(0); // 6e1d37: ret 
      case 0x6e1d38:
        R.edi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 6e1d38: mov edi, dword ptr [ebp + 0x10]
        R.push((R.edi >>> 0)); // 6e1d3b: push edi
        R.push((R.esi >>> 0)); // 6e1d3c: push esi
        R.call(0x53ce90, { n: 2, thisEcx: false, calleeClean: false }); // 6e1d3d: call 0x53ce90
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6e1d42: mov ecx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e1d45: add esp, 8
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1d48: movsx eax, al
        R.edx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e1d4b: movsx edx, word ptr [ecx + 0xd]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6e1d4f: mov dword ptr [esp + 0xc], eax
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e1d53: movsx eax, word ptr [edi + 0x80]
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1d5a: fild dword ptr [esp + 0xc]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e1d5e: sub edx, eax
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6e1d60: fstp qword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 6e1d64: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1d68: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.002; // 6e1d6c: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.5; // 6e1d72: fadd qword ptr [0x968940]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6e1d78: fstp qword ptr [esp + 0x18]
        R.fpush(-4.0); // 6e1d7c: fld qword ptr [0x96d220]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); R.fpop(); // 6e1d82: fcomp qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e1d86: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e1d88: test ah, 0x41
        if (!R.zf) { pc = 0x6e1d9f; continue; } // 6e1d8b: jne 0x6e1d9f
        pc = 0x6e1d8d; continue;
      case 0x6e1d8d:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6e1d8d: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xc0100000); // 6e1d95: mov dword ptr [esp + 0x1c], 0xc0100000
        pc = 0x6e1dc0; continue; // 6e1d9d: jmp 0x6e1dc0
      case 0x6e1d9f:
        R.fpush(4.0); // 6e1d9f: fld qword ptr [0x968938]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); R.fpop(); // 6e1da5: fcomp qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e1da9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e1dab: test ah, 1
        if (R.zf) { pc = 0x6e1dc0; continue; } // 6e1dae: je 0x6e1dc0
        pc = 0x6e1db0; continue;
      case 0x6e1db0:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6e1db0: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x40100000); // 6e1db8: mov dword ptr [esp + 0x1c], 0x40100000
        pc = 0x6e1dc0; continue;
      case 0x6e1dc0:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6e1dc0: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 6e1dc6: push edi
        R.push((R.esi >>> 0)); // 6e1dc7: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6e1dc8: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1dcd: test eax, eax
        if (R.zf) { pc = 0x6e1e5c; continue; } // 6e1dcf: je 0x6e1e5c
        pc = 0x6e1dd5; continue;
      case 0x6e1dd5:
        R.ecx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e1dd5: movsx ecx, byte ptr [eax + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1dd9: mov dl, byte ptr [eax + 0x4f]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6e1ddc: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1de0: fild dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6e1de4: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1de7: movsx eax, dl
        R.st[0] = R.st[0] * 0.013333333333333334; // 6e1dea: fmul qword ptr [0x968ef8]
        R.sub((R.eax >>> 0), 0x8, 32); // 6e1df0: cmp eax, 8
        R.st[0] = R.st[0] + 0.5; // 6e1df3: fadd qword ptr [0x968968]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6e1df9: fstp qword ptr [esp + 0x10]
        if (!R.cBE) { pc = 0x6e1e5c; continue; } // 6e1dfd: ja 0x6e1e5c
        pc = 0x6e1dff; continue;
      case 0x6e1dff:
        pc = [0x6e1e06, 0x6e1e12, 0x6e1e1e, 0x6e1e5c, 0x6e1e2a, 0x6e1e06, 0x6e1e36, 0x6e1e42, 0x6e1e4e][R.eax >>> 0]; continue; // 6e1dff: jmp dword ptr [eax*4 + 0x6e1fd8]
      case 0x6e1e06:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6e1e06: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 10.0; // 6e1e0a: fsub qword ptr [0x9688b0]
        pc = 0x6e1e58; continue; // 6e1e10: jmp 0x6e1e58
      case 0x6e1e12:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6e1e12: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] + 2.5; // 6e1e16: fadd qword ptr [0x968e18]
        pc = 0x6e1e58; continue; // 6e1e1c: jmp 0x6e1e58
      case 0x6e1e1e:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6e1e1e: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] + 2.0; // 6e1e22: fadd qword ptr [0x968950]
        pc = 0x6e1e58; continue; // 6e1e28: jmp 0x6e1e58
      case 0x6e1e2a:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6e1e2a: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 3.0; // 6e1e2e: fsub qword ptr [0x968930]
        pc = 0x6e1e58; continue; // 6e1e34: jmp 0x6e1e58
      case 0x6e1e36:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6e1e36: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 15.0; // 6e1e3a: fsub qword ptr [0x968e08]
        pc = 0x6e1e58; continue; // 6e1e40: jmp 0x6e1e58
      case 0x6e1e42:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6e1e42: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 20.0; // 6e1e46: fsub qword ptr [0x968ea8]
        pc = 0x6e1e58; continue; // 6e1e4c: jmp 0x6e1e58
      case 0x6e1e4e:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6e1e4e: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 50.0; // 6e1e52: fsub qword ptr [0x968ff8]
        pc = 0x6e1e58; continue;
      case 0x6e1e58:
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6e1e58: fstp qword ptr [esp + 0x10]
        pc = 0x6e1e5c; continue;
      case 0x6e1e5c:
        R.push((R.edi >>> 0)); // 6e1e5c: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6e1e5d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e1e62: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1e65: test eax, eax
        if (R.zf) { pc = 0x6e1e7e; continue; } // 6e1e67: je 0x6e1e7e
        pc = 0x6e1e69; continue;
      case 0x6e1e69:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e1e69: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1e6b: mov al, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6e1e6e: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1e72: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 75.0; // 6e1e76: fmul qword ptr [0x96d520]
        pc = 0x6e1e98; continue; // 6e1e7c: jmp 0x6e1e98
      case 0x6e1e7e:
        R.ecx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 6e1e7e: mov ecx, dword ptr [esi + 0x42]
        R.edx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 6e1e81: mov edx, dword ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 6e1e84: push ecx
        R.push((R.edx >>> 0)); // 6e1e85: push edx
        R.ecx = (0xae2c90) | 0; // 6e1e86: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6e1e8b: call 0x54cdb0
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6e1e90: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1e94: fild dword ptr [esp + 0xc]
        pc = 0x6e1e98; continue;
      case 0x6e1e98:
        R.fcom(R.st[0], 1000.0); // 6e1e98: fcom qword ptr [0x968908]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e1e9e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e1ea0: test ah, 0x41
        if (!R.zf) { pc = 0x6e1ebb; continue; } // 6e1ea3: jne 0x6e1ebb
        pc = 0x6e1ea5; continue;
      case 0x6e1ea5:
        R.fpush(R.st[0]); // 6e1ea5: fld st(0)
        R.st[0] = R.st[0] - 1000.0; // 6e1ea7: fsub qword ptr [0x968908]
        R.st[0] = R.st[0] * 0.000125; // 6e1ead: fmul qword ptr [0x96a6b8]
        R.st[0] = R.st[0] + 1.0; // 6e1eb3: fadd qword ptr [0x967890]
        pc = 0x6e1ebf; continue; // 6e1eb9: jmp 0x6e1ebf
      case 0x6e1ebb:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 6e1ebb: fld qword ptr [esp + 0x20]
        pc = 0x6e1ebf; continue;
      case 0x6e1ebf:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6e1ebf: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e1ec2: movsx ecx, byte ptr [eax + 0x2f]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6e1ec6: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1eca: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * R.st[1]; // 6e1ece: fmul st(1)
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 6e1ed0: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 6e1ed4: fmul qword ptr [esp + 0x28]
        R.st[0] = R.st[0] + 5.0; // 6e1ed8: fadd qword ptr [0x9688a0]
        R.st[0] = R.st[0] * 0.1; // 6e1ede: fmul qword ptr [0x967880]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6e1ee4: fsubp st(1)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x18) | 0)); // 6e1ee6: fadd qword ptr [esp + 0x18]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x10) | 0)); // 6e1eea: fadd qword ptr [esp + 0x10]
        R.st[0] = R.st[0] + 0.5; // 6e1eee: fadd qword ptr [0x968968]
        R.ftol(); // 6e1ef4: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 6e1ef9: mov ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1efb: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 6e1efe: cmp al, 0x12
        R.fpop(); // 6e1f00: fstp st(0)
        if (!R.cL) { pc = 0x6e1f17; continue; } // 6e1f02: jge 0x6e1f17
        pc = 0x6e1f04; continue;
      case 0x6e1f04:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e1f04: movsx edx, cx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 6e1f07: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1f0b: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 6e1f0f: fmul qword ptr [0x968968]
        pc = 0x6e1f5a; continue; // 6e1f15: jmp 0x6e1f5a
      case 0x6e1f17:
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 6e1f17: cmp al, 0x15
        if (!R.cL) { pc = 0x6e1f2e; continue; } // 6e1f19: jge 0x6e1f2e
        pc = 0x6e1f1b; continue;
      case 0x6e1f1b:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e1f1b: movsx eax, cx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6e1f1e: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1f22: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.75; // 6e1f26: fmul qword ptr [0x969040]
        pc = 0x6e1f5a; continue; // 6e1f2c: jmp 0x6e1f5a
      case 0x6e1f2e:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 6e1f2e: cmp al, 0x18
        if (!R.cL) { pc = 0x6e1f45; continue; } // 6e1f30: jge 0x6e1f45
        pc = 0x6e1f32; continue;
      case 0x6e1f32:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e1f32: movsx ecx, cx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6e1f35: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1f39: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.9; // 6e1f3d: fmul qword ptr [0x9689d8]
        pc = 0x6e1f5a; continue; // 6e1f43: jmp 0x6e1f5a
      case 0x6e1f45:
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 6e1f45: cmp al, 0x19
        if (R.cLE) { pc = 0x6e1f61; continue; } // 6e1f47: jle 0x6e1f61
        pc = 0x6e1f49; continue;
      case 0x6e1f49:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e1f49: movsx edx, cx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 6e1f4c: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1f50: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.05; // 6e1f54: fmul qword ptr [0x9689b8]
        pc = 0x6e1f5a; continue;
      case 0x6e1f5a:
        R.ftol(); // 6e1f5a: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 6e1f5f: mov ecx, eax
        pc = 0x6e1f61; continue;
      case 0x6e1f61:
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e1f61: movsx edx, byte ptr [esi + 0x59]
        R.eax = (0x32) | 0; // 6e1f65: mov eax, 0x32
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e1f6a: sub eax, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6e1f6c: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6e1f6f: shl eax, 1
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6e1f71: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1f75: fild dword ptr [esp + 0xc]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6e1f79: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6e1f7b: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e1f7d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e1f7f: test ah, 1
        if (R.zf) { pc = 0x6e1f9c; continue; } // 6e1f82: je 0x6e1f9c
        pc = 0x6e1f84; continue;
      case 0x6e1f84:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e1f84: movsx ecx, cx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6e1f87: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1f8b: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.9; // 6e1f8f: fmul qword ptr [0x9689d8]
        R.ftol(); // 6e1f95: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 6e1f9a: mov ecx, eax
        pc = 0x6e1f9c; continue;
      case 0x6e1f9c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1f9c: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6e1f9f: cmp al, 0xa
        if (!R.cL) { pc = 0x6e1fce; continue; } // 6e1fa1: jge 0x6e1fce
        pc = 0x6e1fa3; continue;
      case 0x6e1fa3:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1fa3: movsx edx, al
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 6e1fa6: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1faa: fild dword ptr [esp + 0xc]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e1fae: movsx eax, cx
        R.st[0] = R.st[0] * 0.01; // 6e1fb1: fmul qword ptr [0x967898]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6e1fb7: mov dword ptr [esp + 0xc], eax
        R.st[0] = R.st[0] + 0.9; // 6e1fbb: fadd qword ptr [0x9689d8]
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1fc1: fild dword ptr [esp + 0xc]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e1fc5: fmulp st(1)
        R.ftol(); // 6e1fc7: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 6e1fcc: mov ecx, eax
        pc = 0x6e1fce; continue;
      case 0x6e1fce:
        R.edi = (R.pop()) | 0; // 6e1fce: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ecx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6e1fcf: mov ax, cx
        R.esi = (R.pop()) | 0; // 6e1fd2: pop esi
        R.esp = ((R.ebp >>> 0)) | 0; // 6e1fd3: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e1fd5: pop ebp
        return R.ret(0); // 6e1fd6: ret 
      default: throw new Error(`f_6e1cf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
