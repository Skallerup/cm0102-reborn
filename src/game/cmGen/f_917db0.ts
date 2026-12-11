// 0x917db0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2540=2tc, 5e8290=9, 775070=2tc, 775220=2tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_917db0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x917db0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x917db0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 917db0: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 917db6: push ebx
        R.push((R.ebp >>> 0)); // 917db7: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 917db8: mov ebp, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 917dba: xor ebx, ebx
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.ebx >>> 0), 32); // 917dbc: cmp dword ptr [ebp + 8], ebx
        if (!R.zf) { pc = 0x917df1; continue; } // 917dbf: jne 0x917df1
        pc = 0x917dc1; continue;
      case 0x917dc1:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 917dc1: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 917dc5: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 917dcc: push eax
        R.push((R.ecx >>> 0)); // 917dcd: push ecx
        R.push((R.ebx >>> 0)); // 917dce: push ebx
        R.push((R.ebx >>> 0)); // 917dcf: push ebx
        R.push(0xad4850); // 917dd0: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 917dd5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 917dda: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 917ddd: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 917de1: lea eax, [esp + 0x110]
        R.push(0x7cf); // 917de8: push 0x7cf
        R.push((R.edx >>> 0)); // 917ded: push edx
        R.push((R.eax >>> 0)); // 917dee: push eax
        pc = 0x917e39; continue; // 917def: jmp 0x917e39
      case 0x917df1:
        R.ecx = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 917df1: mov ecx, dword ptr [ebp + 0xb6]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 917df7: shl ecx, 2
        R.push((R.ecx >>> 0)); // 917dfa: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 917dfb: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 917e00: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 917e03: cmp eax, ebx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 917e05: mov dword ptr [esp + 8], eax
        if (!R.zf) { pc = 0x917e70; continue; } // 917e09: jne 0x917e70
        pc = 0x917e0b; continue;
      case 0x917e0b:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 917e0b: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 917e12: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 917e16: push edx
        R.push((R.eax >>> 0)); // 917e17: push eax
        R.push((R.ebx >>> 0)); // 917e18: push ebx
        R.push((R.ebx >>> 0)); // 917e19: push ebx
        R.push(0xad4850); // 917e1a: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 917e1f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 917e24: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 917e27: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 917e2e: lea edx, [esp + 0x10]
        R.push(0x7d7); // 917e32: push 0x7d7
        R.push((R.ecx >>> 0)); // 917e37: push ecx
        R.push((R.edx >>> 0)); // 917e38: push edx
        pc = 0x917e39; continue;
      case 0x917e39:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 917e39: call 0x90d130
        R.push((R.eax >>> 0)); // 917e3e: push eax
        R.push(0x9870e8); // 917e3f: push 0x9870e8
        R.push(0xae24d0); // 917e44: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 917e49: call 0x944c9f
        R.push((R.ebx >>> 0)); // 917e4e: push ebx
        R.push(0xae24d0); // 917e4f: push 0xae24d0
        R.push(0x9870e0); // 917e54: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 917e59: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 917e5e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 917e61: mov dword ptr [0xb67a34], ebx
        R.ebp = (R.pop()) | 0; // 917e67: pop ebp
        R.ebx = (R.pop()) | 0; // 917e68: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 917e69: add esp, 0x208
        return R.ret(0); // 917e6f: ret 
      case 0x917e70:
        R.ecx = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 917e70: mov ecx, dword ptr [ebp + 0xb6]
        R.push((R.esi >>> 0)); // 917e76: push esi
        R.esi = (R.m.u32(((R.ebp + 0xb2) | 0) >>> 0)) | 0; // 917e77: mov esi, dword ptr [ebp + 0xb2]
        R.push((R.edi >>> 0)); // 917e7d: push edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 917e7e: shl ecx, 2
        R.edx = ((R.ecx >>> 0)) | 0; // 917e81: mov edx, ecx
        R.edi = ((R.eax >>> 0)) | 0; // 917e83: mov edi, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 917e85: shr ecx, 2
        R.str('rep movsd'); // 917e88: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 917e8a: mov ecx, edx
        R.push(0x4b07d0); // 917e8c: push 0x4b07d0
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 917e91: and ecx, 3
        R.push(0x4); // 917e94: push 4
        R.str('rep movsb'); // 917e96: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 917e98: mov ecx, dword ptr [ebp + 0xb6]
        R.push((R.ecx >>> 0)); // 917e9e: push ecx
        R.push((R.eax >>> 0)); // 917e9f: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 917ea0: call 0x945333
        R.ecx = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 917ea5: mov ecx, dword ptr [0x9cfa14]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 917eab: add esp, 0x10
        R.eax = ((R.ecx >>> 0)) | 0; // 917eae: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 917eb0: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 917eb3: add eax, ecx
        R.push(0x0); // 917eb5: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 917eb7: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 917eba: mov eax, dword ptr [0xae23a4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 917ebf: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 917ec2: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 917ec3: mov ecx, dword ptr [0xb74318]
        R.call(0x775070, { n: 2, thisEcx: true, calleeClean: true }); // 917ec9: call 0x775070
        R.edx = (((R.m.u8(((R.ebp + 0xba) | 0) >>> 0)) << 24 >> 24)) | 0; // 917ece: movsx edx, byte ptr [ebp + 0xba]
        R.eax = (0x3) | 0; // 917ed5: mov eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 917eda: sub eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 917edc: test eax, eax
        if (R.cLE) { pc = 0x917f0b; continue; } // 917ede: jle 0x917f0b
        pc = 0x917ee0; continue;
      case 0x917ee0:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 917ee0: mov edx, dword ptr [esp + 0x10]
        R.push(0x1); // 917ee4: push 1
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 917ee6: movsx ecx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 917ee9: inc ebx
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 917eea: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 917eed: mov ecx, dword ptr [ebp + 8]
        R.push((R.eax >>> 0)); // 917ef0: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 917ef1: call 0x4a2540
        R.eax = (((R.m.u8(((R.ebp + 0xba) | 0) >>> 0)) << 24 >> 24)) | 0; // 917ef6: movsx eax, byte ptr [ebp + 0xba]
        R.ecx = (0x3) | 0; // 917efd: mov ecx, 3
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 917f02: movsx edx, bx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 917f05: sub ecx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 917f07: cmp edx, ecx
        if (R.cL) { pc = 0x917ee0; continue; } // 917f09: jl 0x917ee0
        pc = 0x917f0b; continue;
      case 0x917f0b:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0xba) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 917f0b: movsx cx, byte ptr [ebp + 0xba]
        R.eax = (0x3) | 0; // 917f13: mov eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 917f18: sub eax, ecx
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 917f1a: cmp ax, 6
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 917f1e: mov dword ptr [esp + 0x14], eax
        if (!R.cL) { pc = 0x917f50; continue; } // 917f22: jge 0x917f50
        pc = 0x917f24; continue;
      case 0x917f24:
        pc = 0x917f2a; continue; // 917f24: jmp 0x917f2a
      case 0x917f26:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 917f26: mov eax, dword ptr [esp + 0x14]
        pc = 0x917f2a; continue;
      case 0x917f2a:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 917f2a: mov ecx, dword ptr [esp + 0x10]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 917f2e: movsx edx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 917f31: inc ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 917f32: inc al
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 917f34: mov ecx, dword ptr [ecx + edx*4]
        R.push((R.eax >>> 0)); // 917f37: push eax
        R.push((R.ecx >>> 0)); // 917f38: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 917f39: mov ecx, dword ptr [ebp + 8]
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 917f3c: call 0x4a2540
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 917f41: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 917f45: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 917f46: cmp ax, 6
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 917f4a: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x917f26; continue; } // 917f4e: jl 0x917f26
        pc = 0x917f50; continue;
      case 0x917f50:
        R.esi = (0x6) | 0; // 917f50: mov esi, 6
        pc = 0x917f55; continue;
      case 0x917f55:
        R.sub(((R.esi >>> 0) & 0xffff), 0x9, 16); // 917f55: cmp si, 9
        if (!R.cL) { pc = 0x917f6a; continue; } // 917f59: jge 0x917f6a
        pc = 0x917f5b; continue;
      case 0x917f5b:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 917f5b: mov eax, dword ptr [esp + 0x10]
        R.push(0x7); // 917f5f: push 7
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 917f61: movsx edx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 917f64: inc ebx
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 917f65: mov eax, dword ptr [eax + edx*4]
        pc = 0x917f77; continue; // 917f68: jmp 0x917f77
      case 0x917f6a:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 917f6a: mov edx, dword ptr [esp + 0x10]
        R.push(0xa); // 917f6e: push 0xa
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 917f70: movsx ecx, bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 917f73: inc ebx
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 917f74: mov eax, dword ptr [edx + ecx*4]
        pc = 0x917f77; continue;
      case 0x917f77:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 917f77: mov ecx, dword ptr [ebp + 8]
        R.push((R.eax >>> 0)); // 917f7a: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 917f7b: call 0x4a2540
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 917f80: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), 0xc, 16); // 917f81: cmp si, 0xc
        if (R.cL) { pc = 0x917f55; continue; } // 917f85: jl 0x917f55
        pc = 0x917f87; continue;
      case 0x917f87:
        R.eax = (((R.m.u8(((R.ebp + 0xba) | 0) >>> 0)) << 24 >> 24)) | 0; // 917f87: movsx eax, byte ptr [ebp + 0xba]
        R.ecx = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 917f8e: mov ecx, dword ptr [ebp + 0xb6]
        R.esi = (0xc) | 0; // 917f94: mov esi, 0xc
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 917f99: sub ecx, eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 917f9b: cmp ecx, esi
        if (R.cLE) { pc = 0x917fcc; continue; } // 917f9d: jle 0x917fcc
        pc = 0x917f9f; continue;
      case 0x917f9f:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 917f9f: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 917fa3: mov ecx, dword ptr [ebp + 8]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 917fa6: movsx edx, bx
        R.push(0xd); // 917fa9: push 0xd
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 917fab: inc ebx
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 917fac: mov eax, dword ptr [eax + edx*4]
        R.push((R.eax >>> 0)); // 917faf: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 917fb0: call 0x4a2540
        R.ecx = (((R.m.u8(((R.ebp + 0xba) | 0) >>> 0)) << 24 >> 24)) | 0; // 917fb5: movsx ecx, byte ptr [ebp + 0xba]
        R.edx = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 917fbc: mov edx, dword ptr [ebp + 0xb6]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 917fc2: inc esi
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 917fc3: movsx eax, si
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 917fc6: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 917fc8: cmp eax, edx
        if (R.cL) { pc = 0x917f9f; continue; } // 917fca: jl 0x917f9f
        pc = 0x917fcc; continue;
      case 0x917fcc:
        R.ecx = (((R.m.u8(((R.ebp + 0xba) | 0) >>> 0)) << 24 >> 24)) | 0; // 917fcc: movsx ecx, byte ptr [ebp + 0xba]
        R.edx = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 917fd3: mov edx, dword ptr [ebp + 0xb6]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 917fd9: xor esi, esi
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 917fdb: sub edx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 917fdd: test edx, edx
        if (R.cLE) { pc = 0x91801c; continue; } // 917fdf: jle 0x91801c
        pc = 0x917fe1; continue;
      case 0x917fe1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 917fe1: xor eax, eax
        pc = 0x917fe3; continue;
      case 0x917fe3:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 917fe3: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 917fe7: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 917fea: test eax, eax
        if (R.zf) { pc = 0x918005; continue; } // 917fec: je 0x918005
        pc = 0x917fee; continue;
      case 0x917fee:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 917fee: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 917ff1: test eax, eax
        if (R.zf) { pc = 0x918005; continue; } // 917ff3: je 0x918005
        pc = 0x917ff5; continue;
      case 0x917ff5:
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 917ff5: mov edx, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 917ff8: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 917ffe: push edx
        R.push((R.eax >>> 0)); // 917fff: push eax
        R.call(0x775220, { n: 2, thisEcx: true, calleeClean: true }); // 918000: call 0x775220
        pc = 0x918005; continue;
      case 0x918005:
        R.ecx = (((R.m.u8(((R.ebp + 0xba) | 0) >>> 0)) << 24 >> 24)) | 0; // 918005: movsx ecx, byte ptr [ebp + 0xba]
        R.edx = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 91800c: mov edx, dword ptr [ebp + 0xb6]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 918012: inc esi
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 918013: movsx eax, si
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 918016: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 918018: cmp eax, edx
        if (R.cL) { pc = 0x917fe3; continue; } // 91801a: jl 0x917fe3
        pc = 0x91801c; continue;
      case 0x91801c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91801c: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 918020: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 918021: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 918026: add esp, 4
        R.edi = (R.pop()) | 0; // 918029: pop edi
        R.esi = (R.pop()) | 0; // 91802a: pop esi
        R.ebp = (R.pop()) | 0; // 91802b: pop ebp
        R.ebx = (R.pop()) | 0; // 91802c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 91802d: add esp, 0x208
        return R.ret(0); // 918033: ret 
      default: throw new Error(`f_917db0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
