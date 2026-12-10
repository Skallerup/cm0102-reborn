// 0x545e90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 4cf5a0=1tc, 7c1e30=4tcf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_545e90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x545e90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x545e90:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 545e90: sub esp, 8
        R.push((R.ebx >>> 0)); // 545e93: push ebx
        R.push((R.ebp >>> 0)); // 545e94: push ebp
        R.push((R.esi >>> 0)); // 545e95: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 545e96: mov esi, dword ptr [esp + 0x18]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 545e9a: xor ebp, ebp
        R.push((R.edi >>> 0)); // 545e9c: push edi
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 545e9d: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 545ea0: test eax, eax
        if (!R.zf) { pc = 0x545eb3; continue; } // 545ea2: jne 0x545eb3
        pc = 0x545ea4; continue;
      case 0x545ea4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 545ea4: mov ax, word ptr [esi + 0x80]
        R.edi = (R.pop()) | 0; // 545eab: pop edi
        R.esi = (R.pop()) | 0; // 545eac: pop esi
        R.ebp = (R.pop()) | 0; // 545ead: pop ebp
        R.ebx = (R.pop()) | 0; // 545eae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 545eaf: add esp, 8
        return R.ret(0); // 545eb2: ret 
      case 0x545eb3:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 545eb3: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 545eb5: mov edx, dword ptr [0xadadfc]
        R.edi = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 545ebb: mov edi, dword ptr [edx + ecx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 545ebe: test edi, edi
        if (R.zf) { pc = 0x546116; continue; } // 545ec0: je 0x546116
        pc = 0x545ec6; continue;
      case 0x545ec6:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 545ec6: movsx eax, word ptr [eax + 0x69]
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 545eca: movsx ecx, word ptr [esi + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 545ed1: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 545ed4: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 545ed7: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 545eda: shl eax, 2
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 545edd: cmp eax, ecx
        if (R.cLE) { pc = 0x546116; continue; } // 545edf: jle 0x546116
        pc = 0x545ee5; continue;
      case 0x545ee5:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 545ee5: mov ecx, dword ptr [edi + 8]
        R.push((R.esi >>> 0)); // 545ee8: push esi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 545ee9: call 0x4a4850
        R.ebx = ((R.eax >>> 0)) | 0; // 545eee: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 545ef0: test ebx, ebx
        if (!R.zf) { pc = 0x545eff; continue; } // 545ef2: jne 0x545eff
        pc = 0x545ef4; continue;
      case 0x545ef4:
        R.edi = (R.pop()) | 0; // 545ef4: pop edi
        R.esi = (R.pop()) | 0; // 545ef5: pop esi
        R.ebp = (R.pop()) | 0; // 545ef6: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 545ef7: xor ax, ax
        R.ebx = (R.pop()) | 0; // 545efa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 545efb: add esp, 8
        return R.ret(0); // 545efe: ret 
      case 0x545eff:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 545eff: mov cx, word ptr [edi + 0x3e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 545f03: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 545f05: mov al, byte ptr [ebx + 0x73]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 545f08: dec eax
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 545f09: test cx, cx
        if (R.zf) { pc = 0x545f20; continue; } // 545f0c: je 0x545f20
        pc = 0x545f0e; continue;
      case 0x545f0e:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x14, 16); // 545f0e: cmp cx, 0x14
        if (R.zf) { pc = 0x545f20; continue; } // 545f12: je 0x545f20
        pc = 0x545f14; continue;
      case 0x545f14:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 545f14: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 545f17: shl eax, 2
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 545f1a: movsx edi, cx
        R.edx = R.eax < 0 ? -1 : 0; // 545f1d: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 545f1e: idiv edi
        pc = 0x545f20; continue;
      case 0x545f20:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 545f20: test eax, eax
        if (!R.cL) { pc = 0x545f28; continue; } // 545f22: jge 0x545f28
        pc = 0x545f24; continue;
      case 0x545f24:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 545f24: xor eax, eax
        pc = 0x545f32; continue; // 545f26: jmp 0x545f32
      case 0x545f28:
        R.sub((R.eax >>> 0), 0x13, 32); // 545f28: cmp eax, 0x13
        if (R.cLE) { pc = 0x545f32; continue; } // 545f2b: jle 0x545f32
        pc = 0x545f2d; continue;
      case 0x545f2d:
        R.eax = (0x13) | 0; // 545f2d: mov eax, 0x13
        pc = 0x545f32; continue;
      case 0x545f32:
        R.fpush(R.f64(((R.eax * 8 + 0x9b59c0) | 0))); // 545f32: fld qword ptr [eax*8 + 0x9b59c0]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 545f39: mov bl, byte ptr [ebx + 4]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 545f3c: fst qword ptr [esp + 0x10]
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 545f40: cmp bl, 0x14
        if (!R.cf) { pc = 0x545fe3; continue; } // 545f43: jae 0x545fe3
        pc = 0x545f49; continue;
      case 0x545f49:
        R.edx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 545f49: mov edx, dword ptr [esi + 0x5b]
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 545f4c: mov eax, dword ptr [esi + 0x57]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 545f4f: cmp edx, eax
        if (!R.zf) { pc = 0x545fab; continue; } // 545f51: jne 0x545fab
        pc = 0x545f53; continue;
      case 0x545f53:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 545f53: test cx, cx
        if (R.zf) { pc = 0x545f94; continue; } // 545f56: je 0x545f94
        pc = 0x545f58; continue;
      case 0x545f58:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x14, 16); // 545f58: cmp cx, 0x14
        if (R.zf) { pc = 0x545f94; continue; } // 545f5c: je 0x545f94
        pc = 0x545f5e; continue;
      case 0x545f5e:
        R.eax = (((R.m.u8(((R.esi + 0x5f) | 0) >>> 0)) << 24 >> 24)) | 0; // 545f5e: movsx eax, byte ptr [esi + 0x5f]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 545f62: movsx ecx, cx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 545f65: lea eax, [eax + eax*4]
        R.eax = (((R.eax * 4 + -0x14) | 0)) | 0; // 545f68: lea eax, [eax*4 - 0x14]
        R.edx = R.eax < 0 ? -1 : 0; // 545f6f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 545f70: idiv ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 545f72: test eax, eax
        if (!R.cL) { pc = 0x545f81; continue; } // 545f74: jge 0x545f81
        pc = 0x545f76; continue;
      case 0x545f76:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 545f76: xor eax, eax
        R.fpush(R.f64(((R.eax * 8 + 0x9b59c0) | 0))); // 545f78: fld qword ptr [eax*8 + 0x9b59c0]
        pc = 0x545fb1; continue; // 545f7f: jmp 0x545fb1
      case 0x545f81:
        R.sub((R.eax >>> 0), 0x13, 32); // 545f81: cmp eax, 0x13
        if (R.cLE) { pc = 0x545f8b; continue; } // 545f84: jle 0x545f8b
        pc = 0x545f86; continue;
      case 0x545f86:
        R.eax = (0x13) | 0; // 545f86: mov eax, 0x13
        pc = 0x545f8b; continue;
      case 0x545f8b:
        R.fpush(R.f64(((R.eax * 8 + 0x9b59c0) | 0))); // 545f8b: fld qword ptr [eax*8 + 0x9b59c0]
        pc = 0x545fb1; continue; // 545f92: jmp 0x545fb1
      case 0x545f94:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 545f94: mov al, byte ptr [esi + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 545f97: test al, al
        if (R.cLE) { pc = 0x545fab; continue; } // 545f99: jle 0x545fab
        pc = 0x545f9b; continue;
      case 0x545f9b:
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 545f9b: cmp al, 0x15
        if (!R.cL) { pc = 0x545fab; continue; } // 545f9d: jge 0x545fab
        pc = 0x545f9f; continue;
      case 0x545f9f:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 545f9f: movsx edx, al
        R.fpush(R.f64(((R.edx * 8 + 0x9b59b8) | 0))); // 545fa2: fld qword ptr [edx*8 + 0x9b59b8]
        pc = 0x545fb1; continue; // 545fa9: jmp 0x545fb1
      case 0x545fab:
        R.fpush(1.3); // 545fab: fld qword ptr [0x968de8]
        pc = 0x545fb1; continue;
      case 0x545fb1:
        R.eax = ((R.ebx >>> 0)) | 0; // 545fb1: mov eax, ebx
        R.ecx = (0x14) | 0; // 545fb3: mov ecx, 0x14
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 545fb8: and eax, 0xff
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 545fbd: sub ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 545fbf: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 545fc3: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 545fc7: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.st[1]; // 545fcb: fmul st(1)
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 545fcd: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.st[3]; // 545fd1: fmul st(3)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 545fd3: faddp st(1)
        R.st[0] = R.st[0] * 0.05; // 545fd5: fmul qword ptr [0x967888]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 545fdb: fst qword ptr [esp + 0x10]
        R.st[2] = R.st[0]; R.fpop(); // 545fdf: fstp st(2)
        R.fpop(); // 545fe1: fstp st(0)
        pc = 0x545fe3; continue;
      case 0x545fe3:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 545fe3: mov edi, dword ptr [esp + 0x20]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 545fe7: test edi, edi
        if (R.zf) { pc = 0x54608f; continue; } // 545fe9: je 0x54608f
        pc = 0x545fef; continue;
      case 0x545fef:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 545fef: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 545ff2: test eax, eax
        if (R.zf) { pc = 0x54608f; continue; } // 545ff4: je 0x54608f
        pc = 0x545ffa; continue;
      case 0x545ffa:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 545ffa: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 546000: push edi
        R.fpop(); // 546001: fstp st(0)
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 546003: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 546008: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 54600a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x546029; continue; } // 54600f: je 0x546029
        pc = 0x546011; continue;
      case 0x546011:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 546011: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 546014: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 54601a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 54601d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 546020: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 546022: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 546024: lea eax, [ecx + edx*4]
        pc = 0x54602b; continue; // 546027: jmp 0x54602b
      case 0x546029:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 546029: xor eax, eax
        pc = 0x54602b; continue;
      case 0x54602b:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 54602b: cmp eax, esi
        if (!R.zf) { pc = 0x54608b; continue; } // 54602d: jne 0x54608b
        pc = 0x54602f; continue;
      case 0x54602f:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 54602f: fld qword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 546033: mov edx, dword ptr [edi + 0x61]
        R.push((R.ecx >>> 0)); // 546036: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546037: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 54603d: fstp dword ptr [esp]
        R.push(0x14); // 546040: push 0x14
        R.push(0x6); // 546042: push 6
        R.push((R.edx >>> 0)); // 546044: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546045: call 0x7c1e30
        R.eax = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 54604a: mov eax, dword ptr [edi + 0x65]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x10) | 0)); // 54604d: fadd qword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 546051: test eax, eax
        R.st[0] = R.st[0] * 0.5; // 546053: fmul qword ptr [0x968968]
        if (R.zf) { pc = 0x54608f; continue; } // 546059: je 0x54608f
        pc = 0x54605b; continue;
      case 0x54605b:
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), (R.esi >>> 0), 32); // 54605b: cmp dword ptr [eax + 4], esi
        if (R.zf) { pc = 0x54606a; continue; } // 54605e: je 0x54606a
        pc = 0x546060; continue;
      case 0x546060:
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), (R.esi >>> 0), 32); // 546060: cmp dword ptr [eax + 8], esi
        if (R.zf) { pc = 0x54606a; continue; } // 546063: je 0x54606a
        pc = 0x546065; continue;
      case 0x546065:
        R.sub(R.m.u32(((R.eax + 0xc) | 0) >>> 0), (R.esi >>> 0), 32); // 546065: cmp dword ptr [eax + 0xc], esi
        if (!R.zf) { pc = 0x546071; continue; } // 546068: jne 0x546071
        pc = 0x54606a; continue;
      case 0x54606a:
        R.ebp = (0x1f4) | 0; // 54606a: mov ebp, 0x1f4
        pc = 0x54608f; continue; // 54606f: jmp 0x54608f
      case 0x546071:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 546071: test eax, eax
        if (R.zf) { pc = 0x54608f; continue; } // 546073: je 0x54608f
        pc = 0x546075; continue;
      case 0x546075:
        R.sub(R.m.u32(((R.eax + 0x10) | 0) >>> 0), (R.esi >>> 0), 32); // 546075: cmp dword ptr [eax + 0x10], esi
        if (R.zf) { pc = 0x546084; continue; } // 546078: je 0x546084
        pc = 0x54607a; continue;
      case 0x54607a:
        R.sub(R.m.u32(((R.eax + 0x14) | 0) >>> 0), (R.esi >>> 0), 32); // 54607a: cmp dword ptr [eax + 0x14], esi
        if (R.zf) { pc = 0x546084; continue; } // 54607d: je 0x546084
        pc = 0x54607f; continue;
      case 0x54607f:
        R.sub(R.m.u32(((R.eax + 0x18) | 0) >>> 0), (R.esi >>> 0), 32); // 54607f: cmp dword ptr [eax + 0x18], esi
        if (!R.zf) { pc = 0x54608f; continue; } // 546082: jne 0x54608f
        pc = 0x546084; continue;
      case 0x546084:
        R.ebp = (0xfffffe0c) | 0; // 546084: mov ebp, 0xfffffe0c
        pc = 0x54608f; continue; // 546089: jmp 0x54608f
      case 0x54608b:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 54608b: fld qword ptr [esp + 0x10]
        pc = 0x54608f; continue;
      case 0x54608f:
        R.st[0] = R.st[0] * 14.0; // 54608f: fmul qword ptr [0x969558]
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 546095: mov eax, dword ptr [esi + 0x57]
        R.st[0] = R.st[0] - 18.0; // 546098: fsub qword ptr [0x969550]
        R.fpush(0.0); // 54609e: fld qword ptr [0x9689a0]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5460a4: mov cx, word ptr [eax + 0x69]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 5460a8: fcomp st(1)
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(500); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 5460aa: imul cx, cx, 0x1f4
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5460af: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5460b1: test ah, 0x41
        if (!R.zf) { pc = 0x5460c0; continue; } // 5460b4: jne 0x5460c0
        pc = 0x5460b6; continue;
      case 0x5460b6:
        R.fpop(); // 5460b6: fstp st(0)
        R.fpush(0.0); // 5460b8: fld qword ptr [0x9689a0]
        pc = 0x5460d7; continue; // 5460be: jmp 0x5460d7
      case 0x5460c0:
        R.fpush(10.0); // 5460c0: fld qword ptr [0x9688b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 5460c6: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5460c8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5460ca: test ah, 1
        if (R.zf) { pc = 0x5460d7; continue; } // 5460cd: je 0x5460d7
        pc = 0x5460cf; continue;
      case 0x5460cf:
        R.fpop(); // 5460cf: fstp st(0)
        R.fpush(10.0); // 5460d1: fld qword ptr [0x9688b0]
        pc = 0x5460d7; continue;
      case 0x5460d7:
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5460d7: movsx edx, word ptr [esi + 0x80]
        R.fpush(10.0); // 5460de: fld qword ptr [0x9688b0]
        R.st[0] = R.st[0] - R.st[1]; // 5460e4: fsub st(1)
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5460e6: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 5460ea: fild dword ptr [esp + 0x20]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5460ee: movsx eax, cx
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 5460f1: fmulp st(1)
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5460f3: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 5460f7: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.st[2]; // 5460fb: fmul st(2)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5460fd: faddp st(1)
        R.st[0] = R.st[0] * 0.1; // 5460ff: fmul qword ptr [0x967880]
        R.ftol(); // 546105: call 0x945640
        R.edi = (R.pop()) | 0; // 54610a: pop edi
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 54610b: add eax, ebp
        R.esi = (R.pop()) | 0; // 54610d: pop esi
        R.ebp = (R.pop()) | 0; // 54610e: pop ebp
        R.fpop(); // 54610f: fstp st(0)
        R.ebx = (R.pop()) | 0; // 546111: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 546112: add esp, 8
        return R.ret(0); // 546115: ret 
      case 0x546116:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 546116: mov edi, dword ptr [esp + 0x20]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 54611a: test edi, edi
        if (R.zf) { pc = 0x54619c; continue; } // 54611c: je 0x54619c
        pc = 0x54611e; continue;
      case 0x54611e:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 54611e: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 546121: test eax, eax
        if (R.zf) { pc = 0x54619c; continue; } // 546123: je 0x54619c
        pc = 0x546125; continue;
      case 0x546125:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 546125: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 54612b: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 54612c: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 546131: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 546133: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x546152; continue; } // 546138: je 0x546152
        pc = 0x54613a; continue;
      case 0x54613a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 54613a: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 54613d: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 546143: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 546146: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 546149: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54614b: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 54614d: lea eax, [edx + ecx*4]
        pc = 0x546154; continue; // 546150: jmp 0x546154
      case 0x546152:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 546152: xor eax, eax
        pc = 0x546154; continue;
      case 0x546154:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 546154: cmp eax, esi
        if (!R.zf) { pc = 0x54619c; continue; } // 546156: jne 0x54619c
        pc = 0x546158; continue;
      case 0x546158:
        R.eax = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 546158: mov eax, dword ptr [edi + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54615b: test eax, eax
        if (R.zf) { pc = 0x54619c; continue; } // 54615d: je 0x54619c
        pc = 0x54615f; continue;
      case 0x54615f:
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), (R.esi >>> 0), 32); // 54615f: cmp dword ptr [eax + 4], esi
        if (R.zf) { pc = 0x54616e; continue; } // 546162: je 0x54616e
        pc = 0x546164; continue;
      case 0x546164:
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), (R.esi >>> 0), 32); // 546164: cmp dword ptr [eax + 8], esi
        if (R.zf) { pc = 0x54616e; continue; } // 546167: je 0x54616e
        pc = 0x546169; continue;
      case 0x546169:
        R.sub(R.m.u32(((R.eax + 0xc) | 0) >>> 0), (R.esi >>> 0), 32); // 546169: cmp dword ptr [eax + 0xc], esi
        if (!R.zf) { pc = 0x546184; continue; } // 54616c: jne 0x546184
        pc = 0x54616e; continue;
      case 0x54616e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54616e: mov ax, word ptr [esi + 0x80]
        R.ebp = (0x1f4) | 0; // 546175: mov ebp, 0x1f4
        R.edi = (R.pop()) | 0; // 54617a: pop edi
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 54617b: add eax, ebp
        R.esi = (R.pop()) | 0; // 54617d: pop esi
        R.ebp = (R.pop()) | 0; // 54617e: pop ebp
        R.ebx = (R.pop()) | 0; // 54617f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 546180: add esp, 8
        return R.ret(0); // 546183: ret 
      case 0x546184:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 546184: test eax, eax
        if (R.zf) { pc = 0x54619c; continue; } // 546186: je 0x54619c
        pc = 0x546188; continue;
      case 0x546188:
        R.sub(R.m.u32(((R.eax + 0x10) | 0) >>> 0), (R.esi >>> 0), 32); // 546188: cmp dword ptr [eax + 0x10], esi
        if (R.zf) { pc = 0x546197; continue; } // 54618b: je 0x546197
        pc = 0x54618d; continue;
      case 0x54618d:
        R.sub(R.m.u32(((R.eax + 0x14) | 0) >>> 0), (R.esi >>> 0), 32); // 54618d: cmp dword ptr [eax + 0x14], esi
        if (R.zf) { pc = 0x546197; continue; } // 546190: je 0x546197
        pc = 0x546192; continue;
      case 0x546192:
        R.sub(R.m.u32(((R.eax + 0x18) | 0) >>> 0), (R.esi >>> 0), 32); // 546192: cmp dword ptr [eax + 0x18], esi
        if (!R.zf) { pc = 0x54619c; continue; } // 546195: jne 0x54619c
        pc = 0x546197; continue;
      case 0x546197:
        R.ebp = (0xfffffe0c) | 0; // 546197: mov ebp, 0xfffffe0c
        pc = 0x54619c; continue;
      case 0x54619c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54619c: mov ax, word ptr [esi + 0x80]
        R.edi = (R.pop()) | 0; // 5461a3: pop edi
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5461a4: add eax, ebp
        R.esi = (R.pop()) | 0; // 5461a6: pop esi
        R.ebp = (R.pop()) | 0; // 5461a7: pop ebp
        R.ebx = (R.pop()) | 0; // 5461a8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5461a9: add esp, 8
        return R.ret(0); // 5461ac: ret 
      default: throw new Error(`f_545e90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
