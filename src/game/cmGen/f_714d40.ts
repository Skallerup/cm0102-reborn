// 0x714d40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5b5270=1tc, 5b57c0=1tc, 5cc7d0=0, 5e8290=9, 6c2a40=3tc, 6c2be0=4tc, 6c38c0=1tc, 6c3950=4tcf, 6c4130=1tc, 6c4180=2tc, 6cb930=2c, 6cb960=3c, 6cc4e0=4cf, 6cd5f0=1tc, 6ce110=1tc, 6cfda0=1tc, 6d6f70=7tc, 6f0630=0t, 6f09f0=5tc, 6f46b0=2tc, 6f4920=4tc, 6f5b80=1tc, 715f50=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_714d40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x714d40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x714d40:
        R.push((R.ebp >>> 0)); // 714d40: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 714d41: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 714d43: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x238, 32)) | 0; // 714d46: sub esp, 0x238
        R.push((R.ebx >>> 0)); // 714d4c: push ebx
        R.push((R.ebp >>> 0)); // 714d4d: push ebp
        R.push((R.esi >>> 0)); // 714d4e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 714d4f: mov esi, ecx
        R.push((R.edi >>> 0)); // 714d51: push edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 714d52: mov byte ptr [esp + 0x13], 0
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714d57: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x0); // 714d5d: mov byte ptr [esp + 0x27], 0
        R.sub(R.m.u8(((R.eax + 0x8eae) | 0) >>> 0), 0xff, 8); // 714d62: cmp byte ptr [eax + 0x8eae], 0xff
        if (!R.zf) { pc = 0x714dda; continue; } // 714d69: jne 0x714dda
        pc = 0x714d6b; continue;
      case 0x714d6b:
        R.sub(R.m.u32(((R.eax + 0xf57a) | 0) >>> 0), (R.esi >>> 0), 32); // 714d6b: cmp dword ptr [eax + 0xf57a], esi
        if (!R.zf) { pc = 0x714dac; continue; } // 714d71: jne 0x714dac
        pc = 0x714d73; continue;
      case 0x714d73:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714d73: mov bl, byte ptr [esi + 0x107]
        R.push(0x14); // 714d79: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714d7b: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714d80: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 714d83: add esp, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 714d86: add eax, ecx
        if (R.zf) { pc = 0x714dac; continue; } // 714d88: je 0x714dac
        pc = 0x714d8a; continue;
      case 0x714d8a:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714d8a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 714d90: push 0
        R.push(0x0); // 714d92: push 0
        R.push(0x100); // 714d94: push 0x100
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714d99: mov dl, byte ptr [eax + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714d9f: mov al, byte ptr [eax + 0x8ea7]
        R.push((R.edx >>> 0)); // 714da5: push edx
        R.push((R.eax >>> 0)); // 714da6: push eax
        pc = 0x715261; continue; // 714da7: jmp 0x715261
      case 0x714dac:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714dac: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ecx + 0xf57a) | 0) >>> 0)) | 0; // 714db2: mov eax, dword ptr [ecx + 0xf57a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 714db8: test eax, eax
        if (!R.zf) { pc = 0x714dda; continue; } // 714dba: jne 0x714dda
        pc = 0x714dbc; continue;
      case 0x714dbc:
        R.push((R.esi >>> 0)); // 714dbc: push esi
        R.call(0x6cfda0, { n: 1, thisEcx: true, calleeClean: true }); // 714dbd: call 0x6cfda0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714dc2: test al, al
        if (R.zf) { pc = 0x714dda; continue; } // 714dc4: je 0x714dda
        pc = 0x714dc6; continue;
      case 0x714dc6:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714dc6: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1c5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714dcc: mov cl, byte ptr [eax + 0x1c5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 714dd2: test cl, cl
        if (R.zf) { pc = 0x71524a; continue; } // 714dd4: je 0x71524a
        pc = 0x714dda; continue;
      case 0x714dda:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714dda: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 714ddd: push eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 714dde: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 714de2: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 714de5: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 714de8: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 714dea: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 714ded: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714df0: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 714df6: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 714df9: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 714e00: call 0x5b57c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 714e05: test al, 4
        if (R.zf) { pc = 0x714e0e; continue; } // 714e07: je 0x714e0e
        pc = 0x714e09; continue;
      case 0x714e09:
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x1); // 714e09: mov byte ptr [esp + 0x27], 1
        pc = 0x714e0e; continue;
      case 0x714e0e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714e0e: mov ecx, dword ptr [esi + 0x19e]
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0xffff); // 714e14: mov word ptr [esi + 0x198], 0xffff
        R.push((R.esi >>> 0)); // 714e1d: push esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714e1e: mov dl, byte ptr [ecx + 0x8ea7]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714e24: mov al, byte ptr [ecx + 0x8ea8]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 714e2a: mov byte ptr [esp + 0x24], dl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 714e2e: mov byte ptr [esp + 0x18], al
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 714e32: call 0x6c38c0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714e37: mov ecx, dword ptr [esi + 0x19e]
        R.edi = ((R.eax >>> 0)) | 0; // 714e3d: mov edi, eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 714e3f: mov dword ptr [esp + 0x38], edi
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 714e43: cmp byte ptr [ecx + 0x8ea9], 0xff
        if (!R.zf) { pc = 0x714e87; continue; } // 714e4a: jne 0x714e87
        pc = 0x714e4c; continue;
      case 0x714e4c:
        R.sub(R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0), 0xff, 8); // 714e4c: cmp byte ptr [ecx + 0x8eae], 0xff
        if (R.zf) { pc = 0x714e87; continue; } // 714e53: je 0x714e87
        pc = 0x714e55; continue;
      case 0x714e55:
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 714e55: lea edx, [esp + 0x40]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 714e59: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 714e5d: push edx
        R.push((R.eax >>> 0)); // 714e5e: push eax
        R.push((R.esi >>> 0)); // 714e5f: push esi
        R.call(0x6c2a40, { n: 3, thisEcx: true, calleeClean: true }); // 714e60: call 0x6c2a40
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 714e65: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 714e69: mov edx, dword ptr [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 714e6d: push ecx
        R.push((R.edx >>> 0)); // 714e6e: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 714e6f: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x68); // 714e71: mov word ptr [esi + 0x198], 0x68
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 714e7a: call 0x6f46b0
        R.edi = (R.pop()) | 0; // 714e7f: pop edi
        R.esi = (R.pop()) | 0; // 714e80: pop esi
        R.ebp = (R.pop()) | 0; // 714e81: pop ebp
        R.ebx = (R.pop()) | 0; // 714e82: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 714e83: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 714e85: pop ebp
        return R.ret(0); // 714e86: ret 
      case 0x714e87:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714e87: mov al, byte ptr [esi + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714e8a: mov bl, byte ptr [esi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714e90: test al, al
        R.ebp = (0x400) | 0; // 714e92: mov ebp, 0x400
        if (!R.zf) { pc = 0x71502d; continue; } // 714e97: jne 0x71502d
        pc = 0x714e9d; continue;
      case 0x714e9d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714e9d: mov al, byte ptr [esi + 0x106]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714ea3: mov cl, byte ptr [esi + 0x105]
        R.push(0x19); // 714ea9: push 0x19
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 714eab: mov byte ptr [esp + 0x16], al
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 714eaf: mov byte ptr [esp + 0x23], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714eb3: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 714eb8: movsx edx, byte ptr [esp + 0x23]
        R.ecx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 714ebd: movsx ecx, byte ptr [esp + 0x16]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 714ec2: imul edx, ecx
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714ec5: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 714ec8: imul edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 714ecb: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 714ece: cmp edx, eax
        if (R.cLE) { pc = 0x7151b4; continue; } // 714ed0: jle 0x7151b4
        pc = 0x714ed6; continue;
      case 0x714ed6:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714ed6: mov edx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.edx + 0xf582) | 0) >>> 0)) | 0; // 714edc: mov eax, dword ptr [edx + 0xf582]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 714ee2: test eax, eax
        if (R.zf) { pc = 0x7151b4; continue; } // 714ee4: je 0x7151b4
        pc = 0x714eea; continue;
      case 0x714eea:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 714eea: cmp di, 1
        if (R.zf) { pc = 0x7151b4; continue; } // 714eee: je 0x7151b4
        pc = 0x714ef4; continue;
      case 0x714ef4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714ef4: mov al, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714efa: mov cl, byte ptr [esp + 0x14]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 714efe: cmp cl, al
        if (R.cLE) { pc = 0x7151b4; continue; } // 714f00: jle 0x7151b4
        pc = 0x714f06; continue;
      case 0x714f06:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 714f06: cmp al, 6
        if (!R.cL) { pc = 0x7151b4; continue; } // 714f08: jge 0x7151b4
        pc = 0x714f0e; continue;
      case 0x714f0e:
        R.eax = (R.m.u32(((R.edx + 0xf59a) | 0) >>> 0)) | 0; // 714f0e: mov eax, dword ptr [edx + 0xf59a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 714f14: test eax, eax
        if (R.zf) { pc = 0x714f20; continue; } // 714f16: je 0x714f20
        pc = 0x714f18; continue;
      case 0x714f18:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714f18: mov al, byte ptr [eax + 0x103]
        pc = 0x714f22; continue; // 714f1e: jmp 0x714f22
      case 0x714f20:
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 714f20: mov al, 9
        pc = 0x714f22; continue;
      case 0x714f22:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714f22: mov bl, byte ptr [edx + 0x8eb0]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 714f28: cmp al, bl
        if (!R.cLE) { pc = 0x7151b4; continue; } // 714f2a: jg 0x7151b4
        pc = 0x714f30; continue;
      case 0x714f30:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 714f30: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 714f34: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 714f37: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 714f3a: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 714f3c: lea ecx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 714f3f: add eax, edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 714f41: lea ecx, [ecx + ecx*4]
        R.logic(R.m.u32(((R.eax + R.ecx * 2 + 0x9766) | 0) >>> 0) & (R.ebp >>> 0), 32); // 714f44: test dword ptr [eax + ecx*2 + 0x9766], ebp
        if (R.zf) { pc = 0x714f92; continue; } // 714f4b: je 0x714f92
        pc = 0x714f4d; continue;
      case 0x714f4d:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 714f4d: movsx eax, byte ptr [esi + 0x103]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714f54: movsx ecx, bl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 714f57: sub eax, ecx
        R.sub((R.eax >>> 0), 0x2, 32); // 714f59: cmp eax, 2
        if (!R.cL) { pc = 0x714f92; continue; } // 714f5c: jge 0x714f92
        pc = 0x714f5e; continue;
      case 0x714f5e:
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 714f5e: cmp eax, -2
        if (R.cLE) { pc = 0x714f92; continue; } // 714f61: jle 0x714f92
        pc = 0x714f63; continue;
      case 0x714f63:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714f63: mov al, byte ptr [esi + 0x102]
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x7a); // 714f69: mov word ptr [esi + 0x198], 0x7a
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714f72: mov dl, byte ptr [edx + 0x8eb0]
        R.push(0x0); // 714f78: push 0
        R.push(0x0); // 714f7a: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 714f7c: add dl, 2
        R.push(0xffffffff); // 714f7f: push -1
        R.push((R.edx >>> 0)); // 714f81: push edx
        R.push((R.eax >>> 0)); // 714f82: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 714f83: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714f85: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714f8a: pop edi
        R.esi = (R.pop()) | 0; // 714f8b: pop esi
        R.ebp = (R.pop()) | 0; // 714f8c: pop ebp
        R.ebx = (R.pop()) | 0; // 714f8d: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 714f8e: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 714f90: pop ebp
        return R.ret(0); // 714f91: ret 
      case 0x714f92:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714f92: mov cl, byte ptr [esi + 0x106]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714f98: mov bl, byte ptr [esi + 0x10b]
        R.push(0x64); // 714f9e: push 0x64
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 714fa0: mov byte ptr [esp + 0x16], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714fa4: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 714fa9: movsx edx, byte ptr [esp + 0x16]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714fae: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 714fb1: imul edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 714fb4: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 714fb7: cmp edx, eax
        if (R.cLE) { pc = 0x7151b4; continue; } // 714fb9: jle 0x7151b4
        pc = 0x714fbf; continue;
      case 0x714fbf:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714fbf: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 714fc5: movsx ecx, byte ptr [esi + 0x103]
        R.edx = (((R.m.u8(((R.eax + 0x8eb0) | 0) >>> 0)) << 24 >> 24)) | 0; // 714fcc: movsx edx, byte ptr [eax + 0x8eb0]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 714fd3: sub ecx, edx
        R.sub((R.ecx >>> 0), 0x1, 32); // 714fd5: cmp ecx, 1
        if (!R.zf) { pc = 0x7151b4; continue; } // 714fd8: jne 0x7151b4
        pc = 0x714fde; continue;
      case 0x714fde:
        R.ecx = (R.m.u32(((R.eax + 0xf59a) | 0) >>> 0)) | 0; // 714fde: mov ecx, dword ptr [eax + 0xf59a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 714fe4: test ecx, ecx
        if (R.zf) { pc = 0x714ff0; continue; } // 714fe6: je 0x714ff0
        pc = 0x714fe8; continue;
      case 0x714fe8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714fe8: mov cl, byte ptr [ecx + 0x103]
        pc = 0x714ff2; continue; // 714fee: jmp 0x714ff2
      case 0x714ff0:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 714ff0: mov cl, 9
        pc = 0x714ff2; continue;
      case 0x714ff2:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714ff2: movsx ecx, cl
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 714ff5: inc ecx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 714ff6: cmp ecx, edx
        if (!R.cLE) { pc = 0x7151b4; continue; } // 714ff8: jg 0x7151b4
        pc = 0x714ffe; continue;
      case 0x714ffe:
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x7a); // 714ffe: mov word ptr [esi + 0x198], 0x7a
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715007: mov dl, byte ptr [eax + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71500d: mov al, byte ptr [esi + 0x102]
        R.push(0x0); // 715013: push 0
        R.push(0x0); // 715015: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 715017: add dl, 2
        R.push(0xffffffff); // 71501a: push -1
        R.push((R.edx >>> 0)); // 71501c: push edx
        R.push((R.eax >>> 0)); // 71501d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 71501e: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 715020: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 715025: pop edi
        R.esi = (R.pop()) | 0; // 715026: pop esi
        R.ebp = (R.pop()) | 0; // 715027: pop ebp
        R.ebx = (R.pop()) | 0; // 715028: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715029: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 71502b: pop ebp
        return R.ret(0); // 71502c: ret 
      case 0x71502d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71502d: mov cl, byte ptr [esi + 0x106]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715033: mov dl, byte ptr [esi + 0x105]
        R.push(0x19); // 715039: push 0x19
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 71503b: mov byte ptr [esp + 0x23], cl
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 71503f: mov byte ptr [esp + 0x16], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 715043: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 715048: movsx ecx, byte ptr [esp + 0x16]
        R.edx = (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 71504d: movsx edx, byte ptr [esp + 0x23]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 715052: imul ecx, edx
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715055: movsx edx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 715058: imul ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71505b: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 71505e: cmp ecx, eax
        if (R.cLE) { pc = 0x7151b4; continue; } // 715060: jle 0x7151b4
        pc = 0x715066; continue;
      case 0x715066:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715066: mov edx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.edx + 0xf582) | 0) >>> 0)) | 0; // 71506c: mov eax, dword ptr [edx + 0xf582]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 715072: test eax, eax
        if (R.zf) { pc = 0x7151b4; continue; } // 715074: je 0x7151b4
        pc = 0x71507a; continue;
      case 0x71507a:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 71507a: cmp di, 1
        if (R.zf) { pc = 0x7151b4; continue; } // 71507e: je 0x7151b4
        pc = 0x715084; continue;
      case 0x715084:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715084: mov al, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71508a: mov cl, byte ptr [esp + 0x14]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 71508e: cmp cl, al
        if (!R.cL) { pc = 0x7151b4; continue; } // 715090: jge 0x7151b4
        pc = 0x715096; continue;
      case 0x715096:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 715096: cmp al, 5
        if (R.cLE) { pc = 0x7151b4; continue; } // 715098: jle 0x7151b4
        pc = 0x71509e; continue;
      case 0x71509e:
        R.eax = (R.m.u32(((R.edx + 0xf596) | 0) >>> 0)) | 0; // 71509e: mov eax, dword ptr [edx + 0xf596]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7150a4: test eax, eax
        if (R.zf) { pc = 0x7150b0; continue; } // 7150a6: je 0x7150b0
        pc = 0x7150a8; continue;
      case 0x7150a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7150a8: mov al, byte ptr [eax + 0x103]
        pc = 0x7150b2; continue; // 7150ae: jmp 0x7150b2
      case 0x7150b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 7150b0: or al, 0xff
        pc = 0x7150b2; continue;
      case 0x7150b2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7150b2: mov bl, byte ptr [edx + 0x8eaf]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7150b8: cmp al, bl
        if (R.cL) { pc = 0x7151b4; continue; } // 7150ba: jl 0x7151b4
        pc = 0x7150c0; continue;
      case 0x7150c0:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7150c0: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7150c4: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 7150c7: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7150ca: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7150cc: lea ecx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7150cf: add eax, edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7150d1: lea ecx, [ecx + ecx*4]
        R.logic(R.m.u32(((R.eax + R.ecx * 2 + 0x9766) | 0) >>> 0) & (R.ebp >>> 0), 32); // 7150d4: test dword ptr [eax + ecx*2 + 0x9766], ebp
        if (R.zf) { pc = 0x715122; continue; } // 7150db: je 0x715122
        pc = 0x7150dd; continue;
      case 0x7150dd:
        R.ecx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 7150dd: movsx ecx, byte ptr [esi + 0x103]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7150e4: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7150e7: sub eax, ecx
        R.sub((R.eax >>> 0), 0x2, 32); // 7150e9: cmp eax, 2
        if (!R.cL) { pc = 0x715122; continue; } // 7150ec: jge 0x715122
        pc = 0x7150ee; continue;
      case 0x7150ee:
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 7150ee: cmp eax, -2
        if (R.cLE) { pc = 0x715122; continue; } // 7150f1: jle 0x715122
        pc = 0x7150f3; continue;
      case 0x7150f3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7150f3: mov al, byte ptr [esi + 0x102]
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x7a); // 7150f9: mov word ptr [esi + 0x198], 0x7a
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715102: mov dl, byte ptr [edx + 0x8eaf]
        R.push(0x0); // 715108: push 0
        R.push(0x0); // 71510a: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 71510c: sub dl, 2
        R.push(0xffffffff); // 71510f: push -1
        R.push((R.edx >>> 0)); // 715111: push edx
        R.push((R.eax >>> 0)); // 715112: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 715113: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 715115: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 71511a: pop edi
        R.esi = (R.pop()) | 0; // 71511b: pop esi
        R.ebp = (R.pop()) | 0; // 71511c: pop ebp
        R.ebx = (R.pop()) | 0; // 71511d: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 71511e: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715120: pop ebp
        return R.ret(0); // 715121: ret 
      case 0x715122:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715122: mov cl, byte ptr [esi + 0x106]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715128: mov bl, byte ptr [esi + 0x10b]
        R.push(0x64); // 71512e: push 0x64
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 715130: mov byte ptr [esp + 0x16], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 715134: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 715139: movsx edx, byte ptr [esp + 0x16]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71513e: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 715141: imul edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 715144: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 715147: cmp edx, eax
        if (R.cLE) { pc = 0x7151b4; continue; } // 715149: jle 0x7151b4
        pc = 0x71514b; continue;
      case 0x71514b:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71514b: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 715151: movsx ecx, byte ptr [esi + 0x103]
        R.edx = (((R.m.u8(((R.eax + 0x8eaf) | 0) >>> 0)) << 24 >> 24)) | 0; // 715158: movsx edx, byte ptr [eax + 0x8eaf]
        R.ebx = ((R.edx >>> 0)) | 0; // 71515f: mov ebx, edx
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 715161: sub ebx, ecx
        R.sub((R.ebx >>> 0), 0x1, 32); // 715163: cmp ebx, 1
        if (!R.zf) { pc = 0x7151b4; continue; } // 715166: jne 0x7151b4
        pc = 0x715168; continue;
      case 0x715168:
        R.ecx = (R.m.u32(((R.eax + 0xf596) | 0) >>> 0)) | 0; // 715168: mov ecx, dword ptr [eax + 0xf596]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71516e: test ecx, ecx
        if (R.zf) { pc = 0x71517a; continue; } // 715170: je 0x71517a
        pc = 0x715172; continue;
      case 0x715172:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715172: mov cl, byte ptr [ecx + 0x103]
        pc = 0x71517d; continue; // 715178: jmp 0x71517d
      case 0x71517a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 71517a: or cl, 0xff
        pc = 0x71517d; continue;
      case 0x71517d:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71517d: movsx ecx, cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 715180: dec ecx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 715181: cmp ecx, edx
        if (R.cL) { pc = 0x7151b4; continue; } // 715183: jl 0x7151b4
        pc = 0x715185; continue;
      case 0x715185:
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x7a); // 715185: mov word ptr [esi + 0x198], 0x7a
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71518e: mov dl, byte ptr [eax + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715194: mov al, byte ptr [esi + 0x102]
        R.push(0x0); // 71519a: push 0
        R.push(0x0); // 71519c: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 71519e: sub dl, 2
        R.push(0xffffffff); // 7151a1: push -1
        R.push((R.edx >>> 0)); // 7151a3: push edx
        R.push((R.eax >>> 0)); // 7151a4: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7151a5: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 7151a7: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 7151ac: pop edi
        R.esi = (R.pop()) | 0; // 7151ad: pop esi
        R.ebp = (R.pop()) | 0; // 7151ae: pop ebp
        R.ebx = (R.pop()) | 0; // 7151af: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7151b0: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7151b2: pop ebp
        return R.ret(0); // 7151b3: ret 
      case 0x7151b4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7151b4: mov cl, byte ptr [esi + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7151ba: mov dl, byte ptr [esi + 0x103]
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 7151c0: cmp di, 1
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7151c4: mov byte ptr [esp + 0x3c], cl
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7151c8: mov byte ptr [esp + 0x40], dl
        R.ebp = (0x100) | 0; // 7151cc: mov ebp, 0x100
        if (R.zf) { pc = 0x7153cf; continue; } // 7151d1: je 0x7153cf
        pc = 0x7151d7; continue;
      case 0x7151d7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7151d7: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0), 0xff, 8); // 7151dd: cmp byte ptr [ecx + 0x8eae], 0xff
        if (R.zf) { pc = 0x71521c; continue; } // 7151e4: je 0x71521c
        pc = 0x7151e6; continue;
      case 0x7151e6:
        R.eax = (R.m.u32(((R.ecx + 0xf582) | 0) >>> 0)) | 0; // 7151e6: mov eax, dword ptr [ecx + 0xf582]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7151ec: test eax, eax
        if (R.zf) { pc = 0x7153cf; continue; } // 7151ee: je 0x7153cf
        pc = 0x7151f4; continue;
      case 0x7151f4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7151f4: mov dl, byte ptr [esi + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7151f7: mov bl, byte ptr [eax + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 7151fa: cmp bl, dl
        if (R.zf) { pc = 0x7153cf; continue; } // 7151fc: je 0x7153cf
        pc = 0x715202; continue;
      case 0x715202:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715202: mov al, byte ptr [eax + 0x103]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 715208: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 71520a: sete dl
        R.push((R.eax >>> 0)); // 71520d: push eax
        R.push((R.edx >>> 0)); // 71520e: push edx
        R.call(0x6c4180, { n: 2, thisEcx: true, calleeClean: true }); // 71520f: call 0x6c4180
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715214: test al, al
        if (R.cL) { pc = 0x7153cf; continue; } // 715216: jl 0x7153cf
        pc = 0x71521c; continue;
      case 0x71521c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71521c: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ecx + 0xf57a) | 0) >>> 0)) | 0; // 715222: mov eax, dword ptr [ecx + 0xf57a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 715228: test eax, eax
        if (R.zf) { pc = 0x71523a; continue; } // 71522a: je 0x71523a
        pc = 0x71522c; continue;
      case 0x71522c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71522c: mov al, byte ptr [eax + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71522f: mov dl, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 715232: cmp al, dl
        if (R.zf) { pc = 0x7153cf; continue; } // 715234: je 0x7153cf
        pc = 0x71523a; continue;
      case 0x71523a:
        R.push((R.esi >>> 0)); // 71523a: push esi
        R.call(0x6cfda0, { n: 1, thisEcx: true, calleeClean: true }); // 71523b: call 0x6cfda0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715240: test al, al
        if (R.zf) { pc = 0x715279; continue; } // 715242: je 0x715279
        pc = 0x715244; continue;
      case 0x715244:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715244: mov eax, dword ptr [esi + 0x19e]
        pc = 0x71524a; continue;
      case 0x71524a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71524a: mov cl, byte ptr [eax + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715250: mov dl, byte ptr [eax + 0x8ea7]
        R.push(0x0); // 715256: push 0
        R.push(0x0); // 715258: push 0
        R.push(0x100); // 71525a: push 0x100
        R.push((R.ecx >>> 0)); // 71525f: push ecx
        R.push((R.edx >>> 0)); // 715260: push edx
        pc = 0x715261; continue;
      case 0x715261:
        R.ecx = ((R.esi >>> 0)) | 0; // 715261: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 715263: call 0x6f09f0
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x100); // 715268: mov word ptr [esi + 0x198], 0x100
        R.edi = (R.pop()) | 0; // 715271: pop edi
        R.esi = (R.pop()) | 0; // 715272: pop esi
        R.ebp = (R.pop()) | 0; // 715273: pop ebp
        R.ebx = (R.pop()) | 0; // 715274: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715275: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715277: pop ebp
        return R.ret(0); // 715278: ret 
      case 0x715279:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715279: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71527f: test ecx, ecx
        if (R.zf) { pc = 0x71528b; continue; } // 715281: je 0x71528b
        pc = 0x715283; continue;
      case 0x715283:
        R.push((R.esi >>> 0)); // 715283: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 715284: call 0x6c38c0
        pc = 0x71528d; continue; // 715289: jmp 0x71528d
      case 0x71528b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71528b: xor eax, eax
        pc = 0x71528d; continue;
      case 0x71528d:
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 71528d: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 715292: test ax, ax
        if (!R.zf) { pc = 0x7152d4; continue; } // 715295: jne 0x7152d4
        pc = 0x715297; continue;
      case 0x715297:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715297: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71529d: test ecx, ecx
        if (R.zf) { pc = 0x7152a9; continue; } // 71529f: je 0x7152a9
        pc = 0x7152a1; continue;
      case 0x7152a1:
        R.push((R.esi >>> 0)); // 7152a1: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7152a2: call 0x6c38c0
        pc = 0x7152ab; continue; // 7152a7: jmp 0x7152ab
      case 0x7152a9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7152a9: xor eax, eax
        pc = 0x7152ab; continue;
      case 0x7152ab:
        R.eax = (R.logic((R.eax >>> 0) & (R.ebp >>> 0), 32)) | 0; // 7152ab: and eax, ebp
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7152ad: test ax, ax
        if (!R.zf) { pc = 0x7152d4; continue; } // 7152b0: jne 0x7152d4
        pc = 0x7152b2; continue;
      case 0x7152b2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7152b2: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7152b8: test ecx, ecx
        if (R.zf) { pc = 0x7152c4; continue; } // 7152ba: je 0x7152c4
        pc = 0x7152bc; continue;
      case 0x7152bc:
        R.push((R.esi >>> 0)); // 7152bc: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7152bd: call 0x6c38c0
        pc = 0x7152c6; continue; // 7152c2: jmp 0x7152c6
      case 0x7152c4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7152c4: xor eax, eax
        pc = 0x7152c6; continue;
      case 0x7152c6:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 7152c6: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7152cb: test ax, ax
        if (R.zf) { pc = 0x7153cf; continue; } // 7152ce: je 0x7153cf
        pc = 0x7152d4; continue;
      case 0x7152d4:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7152d4: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7152da: test ecx, ecx
        if (R.zf) { pc = 0x7152e6; continue; } // 7152dc: je 0x7152e6
        pc = 0x7152de; continue;
      case 0x7152de:
        R.push((R.esi >>> 0)); // 7152de: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7152df: call 0x6c38c0
        pc = 0x7152e8; continue; // 7152e4: jmp 0x7152e8
      case 0x7152e6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7152e6: xor eax, eax
        pc = 0x7152e8; continue;
      case 0x7152e8:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 7152e8: test al, 8
        if (!R.zf) { pc = 0x715320; continue; } // 7152ea: jne 0x715320
        pc = 0x7152ec; continue;
      case 0x7152ec:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7152ec: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7152f2: test ecx, ecx
        if (R.zf) { pc = 0x7152fe; continue; } // 7152f4: je 0x7152fe
        pc = 0x7152f6; continue;
      case 0x7152f6:
        R.push((R.esi >>> 0)); // 7152f6: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7152f7: call 0x6c38c0
        pc = 0x715300; continue; // 7152fc: jmp 0x715300
      case 0x7152fe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7152fe: xor eax, eax
        pc = 0x715300; continue;
      case 0x715300:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 715300: test al, 0x10
        if (!R.zf) { pc = 0x715320; continue; } // 715302: jne 0x715320
        pc = 0x715304; continue;
      case 0x715304:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715304: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71530a: test ecx, ecx
        if (R.zf) { pc = 0x715316; continue; } // 71530c: je 0x715316
        pc = 0x71530e; continue;
      case 0x71530e:
        R.push((R.esi >>> 0)); // 71530e: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71530f: call 0x6c38c0
        pc = 0x715318; continue; // 715314: jmp 0x715318
      case 0x715316:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 715316: xor eax, eax
        pc = 0x715318; continue;
      case 0x715318:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 715318: test al, 0x20
        if (R.zf) { pc = 0x7153cf; continue; } // 71531a: je 0x7153cf
        pc = 0x715320; continue;
      case 0x715320:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715320: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715326: mov bl, byte ptr [esi + 0x10d]
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 71532c: movsx eax, byte ptr [esi + 0x103]
        R.edx = (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 715333: movsx edx, byte ptr [ecx + 0x8ea8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71533a: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 71533c: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 71533d: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71533f: sub eax, edx
        R.ecx = (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 715341: movsx ecx, byte ptr [ecx + 0x8ea7]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715348: movsx eax, al
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 71534b: lea edi, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 71534e: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 715355: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 715357: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 715358: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71535a: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71535c: movsx edx, al
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 71535f: add edi, edx
        R.fpush(R.f32(((R.edi * 4 + 0xa15e44) | 0))); // 715361: fld dword ptr [edi*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 715368: fstp dword ptr [esp + 0x2c]
        R.fpush(R.f32(((R.esi + 0xdd) | 0))); // 71536c: fld dword ptr [esi + 0xdd]
        R.ftol(); // 715372: call 0x945640
        R.push((R.eax >>> 0)); // 715377: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 715378: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 71537d: fld dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 8.0; // 715381: fmul dword ptr [0x96d784]
        R.edi = ((R.eax >>> 0)) | 0; // 715387: mov edi, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715389: movsx eax, bl
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 71538c: add edi, eax
        R.ftol(); // 71538e: call 0x945640
        R.push((R.eax >>> 0)); // 715393: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 715394: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 715399: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 71539c: cmp edi, eax
        if (R.cLE) { pc = 0x7153cf; continue; } // 71539e: jle 0x7153cf
        pc = 0x7153a0; continue;
      case 0x7153a0:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7153a0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 7153a6: push 0
        R.push(0x0); // 7153a8: push 0
        R.push((R.ebp >>> 0)); // 7153aa: push ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7153ab: mov cl, byte ptr [eax + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7153b1: mov dl, byte ptr [eax + 0x8ea7]
        R.push((R.ecx >>> 0)); // 7153b7: push ecx
        R.push((R.edx >>> 0)); // 7153b8: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 7153b9: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 7153bb: call 0x6f09f0
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 7153c0: mov word ptr [esi + 0x198], bp
        R.edi = (R.pop()) | 0; // 7153c7: pop edi
        R.esi = (R.pop()) | 0; // 7153c8: pop esi
        R.ebp = (R.pop()) | 0; // 7153c9: pop ebp
        R.ebx = (R.pop()) | 0; // 7153ca: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7153cb: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7153cd: pop ebp
        return R.ret(0); // 7153ce: ret 
      case 0x7153cf:
        R.edi = (R.m.u32(((R.esi + 0x1aa) | 0) >>> 0)) | 0; // 7153cf: mov edi, dword ptr [esi + 0x1aa]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7153d5: test edi, edi
        if (R.zf) { pc = 0x71558d; continue; } // 7153d7: je 0x71558d
        pc = 0x7153dd; continue;
      case 0x7153dd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7153dd: mov bl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7153e0: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7153e6: movsx eax, bl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7153e9: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7153ec: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7153ef: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 7153f1: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7153f4: add eax, ecx
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 7153f6: lea edx, [edx + edx*4]
        R.logic(R.m.u8(((R.eax + R.edx * 2 + 0x9767) | 0) >>> 0) & 0x4, 8); // 7153f9: test byte ptr [eax + edx*2 + 0x9767], 4
        if (R.zf) { pc = 0x715470; continue; } // 715401: je 0x715470
        pc = 0x715403; continue;
      case 0x715403:
        R.eax = (R.m.u32(((R.ecx + 0xf582) | 0) >>> 0)) | 0; // 715403: mov eax, dword ptr [ecx + 0xf582]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 715409: test eax, eax
        if (R.zf) { pc = 0x715470; continue; } // 71540b: je 0x715470
        pc = 0x71540d; continue;
      case 0x71540d:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 71540d: test bl, bl
        if (!R.zf) { pc = 0x715438; continue; } // 71540f: jne 0x715438
        pc = 0x715411; continue;
      case 0x715411:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715411: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 715417: cmp al, 6
        if (!R.cL) { pc = 0x715438; continue; } // 715419: jge 0x715438
        pc = 0x71541b; continue;
      case 0x71541b:
        R.edx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 71541b: movsx edx, byte ptr [esp + 0x14]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715420: movsx eax, al
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 715423: dec edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 715424: cmp edx, eax
        if (R.cL) { pc = 0x715470; continue; } // 715426: jl 0x715470
        pc = 0x715428; continue;
      case 0x715428:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715428: mov dl, byte ptr [ecx + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71542e: mov al, byte ptr [edi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 715434: cmp dl, al
        if (R.cLE) { pc = 0x715470; continue; } // 715436: jle 0x715470
        pc = 0x715438; continue;
      case 0x715438:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 715438: cmp bl, 1
        if (!R.zf) { pc = 0x71558d; continue; } // 71543b: jne 0x71558d
        pc = 0x715441; continue;
      case 0x715441:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715441: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 715447: cmp al, 5
        if (R.cLE) { pc = 0x71558d; continue; } // 715449: jle 0x71558d
        pc = 0x71544f; continue;
      case 0x71544f:
        R.edx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 71544f: movsx edx, byte ptr [esp + 0x14]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715454: movsx eax, al
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 715457: inc edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 715458: cmp edx, eax
        if (!R.cLE) { pc = 0x715470; continue; } // 71545a: jg 0x715470
        pc = 0x71545c; continue;
      case 0x71545c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71545c: mov dl, byte ptr [ecx + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715462: mov al, byte ptr [edi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 715468: cmp dl, al
        if (R.cL) { pc = 0x71558d; continue; } // 71546a: jl 0x71558d
        pc = 0x715470; continue;
      case 0x715470:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715470: mov al, byte ptr [edi + 0x19]
        R.sub(((R.eax >>> 0) & 0xff), 0xfb, 8); // 715473: cmp al, 0xfb
        if (R.zf) { pc = 0x715583; continue; } // 715475: je 0x715583
        pc = 0x71547b; continue;
      case 0x71547b:
        R.sub(((R.eax >>> 0) & 0xff), 0xfc, 8); // 71547b: cmp al, 0xfc
        if (R.cLE) { pc = 0x715487; continue; } // 71547d: jle 0x715487
        pc = 0x71547f; continue;
      case 0x71547f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71547f: test al, al
        if (R.cL) { pc = 0x715583; continue; } // 715481: jl 0x715583
        pc = 0x715487; continue;
      case 0x715487:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715487: mov al, byte ptr [esi + 0x105]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71548d: test al, al
        if (R.zf) { pc = 0x7154c1; continue; } // 71548f: je 0x7154c1
        pc = 0x715491; continue;
      case 0x715491:
        R.sub(R.m.u32(((R.ecx + 0xf57a) | 0) >>> 0), (R.edi >>> 0), 32); // 715491: cmp dword ptr [ecx + 0xf57a], edi
        if (!R.zf) { pc = 0x7154c1; continue; } // 715497: jne 0x7154c1
        pc = 0x715499; continue;
      case 0x715499:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 715499: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 71549d: mov ecx, dword ptr [esp + 0x20]
        R.push(0x0); // 7154a1: push 0
        R.push(0x0); // 7154a3: push 0
        R.push(0xffffffff); // 7154a5: push -1
        R.push((R.eax >>> 0)); // 7154a7: push eax
        R.push((R.ecx >>> 0)); // 7154a8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7154a9: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x105); // 7154ab: mov word ptr [esi + 0x198], 0x105
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 7154b4: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 7154b9: pop edi
        R.esi = (R.pop()) | 0; // 7154ba: pop esi
        R.ebp = (R.pop()) | 0; // 7154bb: pop ebp
        R.ebx = (R.pop()) | 0; // 7154bc: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7154bd: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7154bf: pop ebp
        return R.ret(0); // 7154c0: ret 
      case 0x7154c1:
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x105); // 7154c1: mov word ptr [esi + 0x198], 0x105
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7154ca: mov al, byte ptr [edi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7154d0: mov dl, byte ptr [edi + 0x102]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7154d6: mov byte ptr [esp + 0x14], al
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7154da: mov byte ptr [esp + 0x20], dl
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7154de: mov edx, dword ptr [esp + 0x14]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7154e2: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7154e4: sete al
        R.push((R.edx >>> 0)); // 7154e7: push edx
        R.push((R.eax >>> 0)); // 7154e8: push eax
        R.call(0x6cb930, { n: 2, thisEcx: false, calleeClean: true }); // 7154e9: call 0x6cb930
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7154ee: test al, al
        if (!R.zf) { pc = 0x715564; continue; } // 7154f0: jne 0x715564
        pc = 0x7154f2; continue;
      case 0x7154f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7154f2: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7154f6: test al, al
        if (!R.zf) { pc = 0x715564; continue; } // 7154f8: jne 0x715564
        pc = 0x7154fa; continue;
      case 0x7154fa:
        R.edi = (R.m.u32(((R.esi + 0x1aa) | 0) >>> 0)) | 0; // 7154fa: mov edi, dword ptr [esi + 0x1aa]
        R.push(0x15); // 715500: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 715502: call 0x90cfc0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 715507: mov dword ptr [esp + 0x30], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71550b: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 71550e: fild dword ptr [esp + 0x2c]
        R.fcom(R.st[0], R.f32(((R.edi + 0xad) | 0))); R.fpop(); // 715512: fcomp dword ptr [edi + 0xad]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 715518: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 71551a: test ah, 0x41
        if (!R.zf) { pc = 0x715564; continue; } // 71551d: jne 0x715564
        pc = 0x71551f; continue;
      case 0x71551f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71551f: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715522: test al, al
        if (!R.zf) { pc = 0x715534; continue; } // 715524: jne 0x715534
        pc = 0x715526; continue;
      case 0x715526:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715526: mov cl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71552a: test cl, cl
        if (R.cLE) { pc = 0x715534; continue; } // 71552c: jle 0x715534
        pc = 0x71552e; continue;
      case 0x71552e:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 71552e: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 715530: dec al
        pc = 0x715542; continue; // 715532: jmp 0x715542
      case 0x715534:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 715534: cmp al, 1
        if (!R.zf) { pc = 0x715546; continue; } // 715536: jne 0x715546
        pc = 0x715538; continue;
      case 0x715538:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715538: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 71553c: cmp al, 0xb
        if (!R.cL) { pc = 0x715546; continue; } // 71553e: jge 0x715546
        pc = 0x715540; continue;
      case 0x715540:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 715540: inc al
        pc = 0x715542; continue;
      case 0x715542:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 715542: mov byte ptr [esp + 0x14], al
        pc = 0x715546; continue;
      case 0x715546:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715546: mov al, byte ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 71554a: cmp al, 2
        if (!R.cLE) { pc = 0x715556; continue; } // 71554c: jg 0x715556
        pc = 0x71554e; continue;
      case 0x71554e:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 71554e: cmp al, 8
        if (!R.cL) { pc = 0x715556; continue; } // 715550: jge 0x715556
        pc = 0x715552; continue;
      case 0x715552:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 715552: inc al
        pc = 0x715560; continue; // 715554: jmp 0x715560
      case 0x715556:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 715556: cmp al, 6
        if (R.cL) { pc = 0x715564; continue; } // 715558: jl 0x715564
        pc = 0x71555a; continue;
      case 0x71555a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71555a: test al, al
        if (R.cLE) { pc = 0x715564; continue; } // 71555c: jle 0x715564
        pc = 0x71555e; continue;
      case 0x71555e:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 71555e: dec al
        pc = 0x715560; continue;
      case 0x715560:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 715560: mov byte ptr [esp + 0x20], al
        pc = 0x715564; continue;
      case 0x715564:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 715564: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 715568: mov edx, dword ptr [esp + 0x20]
        R.push(0x0); // 71556c: push 0
        R.push(0x0); // 71556e: push 0
        R.push(0xffffffff); // 715570: push -1
        R.push((R.ecx >>> 0)); // 715572: push ecx
        R.push((R.edx >>> 0)); // 715573: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 715574: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 715576: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 71557b: pop edi
        R.esi = (R.pop()) | 0; // 71557c: pop esi
        R.ebp = (R.pop()) | 0; // 71557d: pop ebp
        R.ebx = (R.pop()) | 0; // 71557e: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 71557f: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715581: pop ebp
        return R.ret(0); // 715582: ret 
      case 0x715583:
        R.m.w32(((R.esi + 0x1aa) | 0) >>> 0, 0x0); // 715583: mov dword ptr [esi + 0x1aa], 0
        pc = 0x71558d; continue;
      case 0x71558d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71558d: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0), 0xff, 8); // 715593: cmp byte ptr [ecx + 0x8eae], 0xff
        if (R.zf) { pc = 0x71584d; continue; } // 71559a: je 0x71584d
        pc = 0x7155a0; continue;
      case 0x7155a0:
        R.logic(R.m.u8(((R.esp + 0x38) | 0) >>> 0) & 0x1, 8); // 7155a0: test byte ptr [esp + 0x38], 1
        if (!R.zf) { pc = 0x71584d; continue; } // 7155a5: jne 0x71584d
        pc = 0x7155ab; continue;
      case 0x7155ab:
        R.fpush(R.f32(((R.esi + 0xe1) | 0))); // 7155ab: fld dword ptr [esi + 0xe1]
        R.st[0] = R.st[0] + 0.5; // 7155b1: fadd qword ptr [0x968968]
        R.ftol(); // 7155b7: call 0x945640
        R.push((R.eax >>> 0)); // 7155bc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7155bd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7155c2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7155c5: test eax, eax
        if (!R.zf) { pc = 0x7155d4; continue; } // 7155c7: jne 0x7155d4
        pc = 0x7155c9; continue;
      case 0x7155c9:
        R.fpush(0.0); // 7155c9: fld qword ptr [0x9689a0]
        pc = 0x715672; continue; // 7155cf: jmp 0x715672
      case 0x7155d4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7155d4: mov bl, byte ptr [esi + 0x10d]
        R.push(0xa); // 7155da: push 0xa
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 7155dc: mov dword ptr [esp + 0x34], 0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x3ff80000); // 7155e4: mov dword ptr [esp + 0x38], 0x3ff80000
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7155ec: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7155f1: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7155f4: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7155f7: cmp ecx, eax
        if (R.cLE) { pc = 0x71560b; continue; } // 7155f9: jle 0x71560b
        pc = 0x7155fb; continue;
      case 0x7155fb:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x1eb851ec); // 7155fb: mov dword ptr [esp + 0x30], 0x1eb851ec
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x3fffeb85); // 715603: mov dword ptr [esp + 0x34], 0x3fffeb85
        pc = 0x71560b; continue;
      case 0x71560b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71560b: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715611: test al, al
        if (!R.zf) { pc = 0x715623; continue; } // 715613: jne 0x715623
        pc = 0x715615; continue;
      case 0x715615:
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 715615: fld qword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 1.33; // 715619: fmul qword ptr [0x968ee0]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 71561f: fstp qword ptr [esp + 0x30]
        pc = 0x715623; continue;
      case 0x715623:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715623: mov al, byte ptr [esi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715629: test al, al
        if (!R.zf) { pc = 0x71563b; continue; } // 71562b: jne 0x71563b
        pc = 0x71562d; continue;
      case 0x71562d:
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 71562d: fld qword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 1.33; // 715631: fmul qword ptr [0x968ee0]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 715637: fstp qword ptr [esp + 0x30]
        pc = 0x71563b; continue;
      case 0x71563b:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 71563b: fld dword ptr [esi + 0x1a2]
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 715641: fstp dword ptr [esp + 0x44]
        R.push(0x96); // 715645: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71564a: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 71564f: add eax, 0x1e
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 715652: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 715655: mov dword ptr [esp + 0x2c], eax
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 715659: fild dword ptr [esp + 0x2c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x44) | 0))); R.fpop(); // 71565d: fcomp dword ptr [esp + 0x44]
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 715661: fld qword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 715665: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 715667: test ah, 1
        if (R.zf) { pc = 0x715672; continue; } // 71566a: je 0x715672
        pc = 0x71566c; continue;
      case 0x71566c:
        R.st[0] = R.st[0] * 1.33; // 71566c: fmul qword ptr [0x968ee0]
        pc = 0x715672; continue;
      case 0x715672:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 715672: movsx eax, byte ptr [esi + 0x103]
        R.edx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 715679: movsx edx, byte ptr [esp + 0x14]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71567e: sub eax, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715680: mov bl, byte ptr [esp + 0x20]
        R.edx = R.eax < 0 ? -1 : 0; // 715684: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 715685: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 715687: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715689: movsx eax, al
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71568c: movsx edx, bl
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 71568f: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 715692: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 715699: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 71569b: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 71569c: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71569e: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7156a0: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7156a3: add ecx, eax
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 7156a5: fld dword ptr [ecx*4 + 0xa15e44]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7156ac: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7156ae: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7156b0: test ah, 1
        R.fpop(); // 7156b3: fstp st(0)
        if (R.zf) { pc = 0x71582e; continue; } // 7156b5: je 0x71582e
        pc = 0x7156bb; continue;
      case 0x7156bb:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7156bb: movsx eax, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7156bf: mov cl, byte ptr [esi + 0x19]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7156c2: lea edx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 7156c5: push ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7156c6: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7156c9: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 7156cb: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7156ce: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 7156d1: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7156d4: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.edx + R.eax + 0x91e2) | 0)) | 0; // 7156da: lea ecx, [edx + eax + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 7156e1: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x8000, 32)) | 0; // 7156e6: and eax, 0x8000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7156eb: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 7156ed: or eax, ecx
        if (!R.zf) { pc = 0x71581a; continue; } // 7156ef: jne 0x71581a
        pc = 0x7156f5; continue;
      case 0x7156f5:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7156f5: movsx eax, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7156f9: mov cl, byte ptr [esi + 0x19]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7156fc: lea edx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 7156ff: push ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 715700: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 715703: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 715705: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 715708: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 71570b: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71570e: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.edx + R.eax + 0x91e2) | 0)) | 0; // 715714: lea ecx, [edx + eax + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 71571b: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 715720: and eax, 0x2000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 715725: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 715727: or eax, ecx
        if (R.zf) { pc = 0x715753; continue; } // 715729: je 0x715753
        pc = 0x71572b; continue;
      case 0x71572b:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 71572b: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 71572f: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 715732: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 715735: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 715737: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 71573a: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71573d: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 715743: lea eax, [eax + edx*2]
        R.logic(R.m.u32(((R.eax + R.ecx + 0x9766) | 0) >>> 0) & (R.ebp >>> 0), 32); // 715746: test dword ptr [eax + ecx + 0x9766], ebp
        if (!R.zf) { pc = 0x71581a; continue; } // 71574d: jne 0x71581a
        pc = 0x715753; continue;
      case 0x715753:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 715753: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715757: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 71575d: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 715760: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 715763: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 715765: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 715768: add eax, ecx
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 71576a: lea edx, [edx + edx*4]
        R.logic(R.m.u32(((R.eax + R.edx * 2 + 0x9766) | 0) >>> 0) & 0x4000, 32); // 71576d: test dword ptr [eax + edx*2 + 0x9766], 0x4000
        if (!R.zf) { pc = 0x71581a; continue; } // 715778: jne 0x71581a
        pc = 0x71577e; continue;
      case 0x71577e:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71577e: test ecx, ecx
        if (R.zf) { pc = 0x71578a; continue; } // 715780: je 0x71578a
        pc = 0x715782; continue;
      case 0x715782:
        R.push((R.esi >>> 0)); // 715782: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 715783: call 0x6c38c0
        pc = 0x71578c; continue; // 715788: jmp 0x71578c
      case 0x71578a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71578a: xor eax, eax
        pc = 0x71578c; continue;
      case 0x71578c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 71578c: test al, 2
        if (!R.zf) { pc = 0x7157fb; continue; } // 71578e: jne 0x7157fb
        pc = 0x715790; continue;
      case 0x715790:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715790: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 715796: test ecx, ecx
        if (R.zf) { pc = 0x7157a2; continue; } // 715798: je 0x7157a2
        pc = 0x71579a; continue;
      case 0x71579a:
        R.push((R.esi >>> 0)); // 71579a: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71579b: call 0x6c38c0
        pc = 0x7157a4; continue; // 7157a0: jmp 0x7157a4
      case 0x7157a2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7157a2: xor eax, eax
        pc = 0x7157a4; continue;
      case 0x7157a4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 7157a4: test al, 4
        if (!R.zf) { pc = 0x7157fb; continue; } // 7157a6: jne 0x7157fb
        pc = 0x7157a8; continue;
      case 0x7157a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7157a8: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7157ab: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7157ad: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7157b3: sete cl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7157b6: movsx edx, cl
        R.ecx = (((R.m.u8(((R.edx + R.eax + 0x8d46) | 0) >>> 0)) << 24 >> 24)) | 0; // 7157b9: movsx ecx, byte ptr [edx + eax + 0x8d46]
        R.push((R.ecx >>> 0)); // 7157c1: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7157c2: call 0x90cfc0
        R.push(0x19); // 7157c7: push 0x19
        R.edi = ((R.eax >>> 0)) | 0; // 7157c9: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7157cb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7157d0: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7157d3: cmp edi, eax
        if (R.cLE) { pc = 0x7157fb; continue; } // 7157d5: jle 0x7157fb
        pc = 0x7157d7; continue;
      case 0x7157d7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7157d7: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 7157dd: push esi
        R.call(0x6cd5f0, { n: 1, thisEcx: true, calleeClean: true }); // 7157de: call 0x6cd5f0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7157e3: test al, al
        if (!R.zf) { pc = 0x7157fb; continue; } // 7157e5: jne 0x7157fb
        pc = 0x7157e7; continue;
      case 0x7157e7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7157e7: mov dl, byte ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7157eb: mov byte ptr [esp + 0x18], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7157ef: mov bl, 1
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7157f1: mov byte ptr [esp + 0x28], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7157f5: mov byte ptr [esp + 0x13], bl
        pc = 0x715873; continue; // 7157f9: jmp 0x715873
      case 0x7157fb:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 7157fb: lea eax, [esp + 0x28]
        R.push(0x1); // 7157ff: push 1
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 715801: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 715805: push eax
        R.push((R.ecx >>> 0)); // 715806: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715807: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 71580d: push esi
        R.call(0x6c2be0, { n: 4, thisEcx: true, calleeClean: true }); // 71580e: call 0x6c2be0
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 715813: mov edx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 715817: push edx
        pc = 0x715864; continue; // 715818: jmp 0x715864
      case 0x71581a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71581a: mov al, byte ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 71581e: mov byte ptr [esp + 0x18], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 715822: mov bl, 1
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 715824: mov byte ptr [esp + 0x28], al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 715828: mov byte ptr [esp + 0x13], bl
        pc = 0x715873; continue; // 71582c: jmp 0x715873
      case 0x71582e:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 71582e: lea ecx, [esp + 0x28]
        R.push(0x1); // 715832: push 1
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 715834: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 715838: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715839: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 71583f: push edx
        R.push((R.esi >>> 0)); // 715840: push esi
        R.call(0x6c2be0, { n: 4, thisEcx: true, calleeClean: true }); // 715841: call 0x6c2be0
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 715846: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 71584a: push eax
        pc = 0x715864; continue; // 71584b: jmp 0x715864
      case 0x71584d:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 71584d: lea edx, [esp + 0x28]
        R.push(0x1); // 715851: push 1
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 715853: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 715857: push edx
        R.push((R.eax >>> 0)); // 715858: push eax
        R.push((R.esi >>> 0)); // 715859: push esi
        R.call(0x6c2be0, { n: 4, thisEcx: true, calleeClean: true }); // 71585a: call 0x6c2be0
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 71585f: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 715863: push ecx
        pc = 0x715864; continue;
      case 0x715864:
        R.ecx = ((R.esi >>> 0)) | 0; // 715864: mov ecx, esi
        R.call(0x715f50, { n: 1, thisEcx: true, calleeClean: true }); // 715866: call 0x715f50
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71586b: mov bl, byte ptr [esp + 0x13]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 71586f: mov byte ptr [esp + 0x18], al
        pc = 0x715873; continue;
      case 0x715873:
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0x1, 16); // 715873: cmp word ptr [esp + 0x38], 1
        if (R.zf) { pc = 0x7159d4; continue; } // 715879: je 0x7159d4
        pc = 0x71587f; continue;
      case 0x71587f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71587f: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 715885: mov edi, dword ptr [esp + 0x20]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 715889: mov ebp, dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0), 0xff, 8); // 71588d: cmp byte ptr [ecx + 0x8eae], 0xff
        if (R.zf) { pc = 0x7158ba; continue; } // 715894: je 0x7158ba
        pc = 0x715896; continue;
      case 0x715896:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715896: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715899: mov al, byte ptr [esi + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 71589f: cmp dl, 1
        if (!R.zf) { pc = 0x7158f6; continue; } // 7158a2: jne 0x7158f6
        pc = 0x7158a4; continue;
      case 0x7158a4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7158a4: cmp al, 2
        if (R.cL) { pc = 0x7158ba; continue; } // 7158a6: jl 0x7158ba
        pc = 0x7158a8; continue;
      case 0x7158a8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7158a8: cmp al, 6
        if (!R.cLE) { pc = 0x7158ba; continue; } // 7158aa: jg 0x7158ba
        pc = 0x7158ac; continue;
      case 0x7158ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7158ac: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7158b2: cmp al, 0xa
        if (R.cL) { pc = 0x7158ba; continue; } // 7158b4: jl 0x7158ba
        pc = 0x7158b6; continue;
      case 0x7158b6:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7158b6: cmp al, 0xb
        if (R.cLE) { pc = 0x71590c; continue; } // 7158b8: jle 0x71590c
        pc = 0x7158ba; continue;
      case 0x7158ba:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7158ba: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 7158c0: push esi
        R.call(0x6c4130, { n: 1, thisEcx: true, calleeClean: true }); // 7158c1: call 0x6c4130
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7158c6: test al, al
        if (R.cL) { pc = 0x715c08; continue; } // 7158c8: jl 0x715c08
        pc = 0x7158ce; continue;
      case 0x7158ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7158ce: mov al, byte ptr [esi + 0x107]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7158d4: test al, al
        if (R.zf) { pc = 0x715c08; continue; } // 7158d6: je 0x715c08
        pc = 0x7158dc; continue;
      case 0x7158dc:
        R.push(0x0); // 7158dc: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 7158de: mov ecx, esi
        R.call(0x6f5b80, { n: 1, thisEcx: true, calleeClean: true }); // 7158e0: call 0x6f5b80
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6b); // 7158e5: mov word ptr [esi + 0x198], 0x6b
        R.edi = (R.pop()) | 0; // 7158ee: pop edi
        R.esi = (R.pop()) | 0; // 7158ef: pop esi
        R.ebp = (R.pop()) | 0; // 7158f0: pop ebp
        R.ebx = (R.pop()) | 0; // 7158f1: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7158f2: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7158f4: pop ebp
        return R.ret(0); // 7158f5: ret 
      case 0x7158f6:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7158f6: cmp al, 2
        if (R.cL) { pc = 0x7158ba; continue; } // 7158f8: jl 0x7158ba
        pc = 0x7158fa; continue;
      case 0x7158fa:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7158fa: cmp al, 6
        if (!R.cLE) { pc = 0x7158ba; continue; } // 7158fc: jg 0x7158ba
        pc = 0x7158fe; continue;
      case 0x7158fe:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7158fe: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715904: test al, al
        if (R.cL) { pc = 0x7158ba; continue; } // 715906: jl 0x7158ba
        pc = 0x715908; continue;
      case 0x715908:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 715908: cmp al, 1
        if (!R.cLE) { pc = 0x7158ba; continue; } // 71590a: jg 0x7158ba
        pc = 0x71590c; continue;
      case 0x71590c:
        R.push((R.ebp >>> 0)); // 71590c: push ebp
        R.push((R.edi >>> 0)); // 71590d: push edi
        R.push((R.edx >>> 0)); // 71590e: push edx
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 71590f: call 0x6cb960
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715914: test al, al
        if (R.zf) { pc = 0x7158ba; continue; } // 715916: je 0x7158ba
        pc = 0x715918; continue;
      case 0x715918:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715918: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71591b: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 715921: push edx
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 715922: call 0x6ce110
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 715927: test eax, eax
        if (!R.zf) { pc = 0x71599f; continue; } // 715929: jne 0x71599f
        pc = 0x71592b; continue;
      case 0x71592b:
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 71592b: lea eax, [esp + 0x48]
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 71592f: lea ecx, [esp + 0x148]
        R.push((R.eax >>> 0)); // 715936: push eax
        R.push((R.ecx >>> 0)); // 715937: push ecx
        R.push(0x0); // 715938: push 0
        R.push(0x0); // 71593a: push 0
        R.push(0xa16058); // 71593c: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 715941: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 715946: add esp, 0x14
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 715949: lea edx, [esp + 0x48]
        R.eax = (((R.esp + 0x148) | 0)) | 0; // 71594d: lea eax, [esp + 0x148]
        R.push(0x5418); // 715954: push 0x5418
        R.push((R.edx >>> 0)); // 715959: push edx
        R.push((R.eax >>> 0)); // 71595a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 71595b: call 0x90d130
        R.push((R.eax >>> 0)); // 715960: push eax
        R.push(0x9870e8); // 715961: push 0x9870e8
        R.push(0xae24d0); // 715966: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 71596b: call 0x944c9f
        R.push(0x0); // 715970: push 0
        R.push(0xae24d0); // 715972: push 0xae24d0
        R.push(0x9870e0); // 715977: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 71597c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 715981: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 715984: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 71598e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 715993: call 0x5a8f60
        R.push(0xffffffff); // 715998: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 71599a: call 0x945934
        pc = 0x71599f; continue;
      case 0x71599f:
        R.sub(R.m.u8(((R.eax + 0x2b) | 0) >>> 0), 0x1, 8); // 71599f: cmp byte ptr [eax + 0x2b], 1
        if (R.cLE) { pc = 0x7158ba; continue; } // 7159a3: jle 0x7158ba
        pc = 0x7159a9; continue;
      case 0x7159a9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7159a9: mov cl, byte ptr [esi + 0x27]
        R.push(0x0); // 7159ac: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7159ae: neg cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 7159b0: sbb cl, cl
        R.push(0x0); // 7159b2: push 0
        R.ecx = (R.logic((R.ecx >>> 0) & 0xb, 32)) | 0; // 7159b4: and ecx, 0xb
        R.push(0xffffffff); // 7159b7: push -1
        R.push((R.ecx >>> 0)); // 7159b9: push ecx
        R.push(0x4); // 7159ba: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 7159bc: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 7159be: call 0x6f09f0
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x78); // 7159c3: mov word ptr [esi + 0x198], 0x78
        R.edi = (R.pop()) | 0; // 7159cc: pop edi
        R.esi = (R.pop()) | 0; // 7159cd: pop esi
        R.ebp = (R.pop()) | 0; // 7159ce: pop ebp
        R.ebx = (R.pop()) | 0; // 7159cf: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 7159d0: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 7159d2: pop ebp
        return R.ret(0); // 7159d3: ret 
      case 0x7159d4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7159d4: mov dl, byte ptr [esi + 0x102]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7159da: mov al, byte ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 7159de: cmp al, dl
        if (!R.zf) { pc = 0x715a80; continue; } // 7159e0: jne 0x715a80
        pc = 0x7159e6; continue;
      case 0x7159e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7159e6: mov cl, byte ptr [esi + 0x103]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7159ec: mov bl, byte ptr [esp + 0x14]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7159f0: cmp bl, cl
        if (!R.zf) { pc = 0x715a84; continue; } // 7159f2: jne 0x715a84
        pc = 0x7159f8; continue;
      case 0x7159f8:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7159f8: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.eax + 0x8eae) | 0) >>> 0), 0xff, 8); // 7159fe: cmp byte ptr [eax + 0x8eae], 0xff
        if (!R.zf) { pc = 0x715f1f; continue; } // 715a05: jne 0x715f1f
        pc = 0x715a0b; continue;
      case 0x715a0b:
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x5, 8); // 715a0b: cmp byte ptr [eax + 0x8ea9], 5
        if (!R.cL) { pc = 0x715f1f; continue; } // 715a12: jge 0x715f1f
        pc = 0x715a18; continue;
      case 0x715a18:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1c5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715a18: mov bl, byte ptr [eax + 0x1c5]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 715a1e: test bl, bl
        if (!R.zf) { pc = 0x715f1f; continue; } // 715a20: jne 0x715f1f
        pc = 0x715a26; continue;
      case 0x715a26:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715a26: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715a29: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 715a2b: setne al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 715a2e: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0xb, 32)) | 0; // 715a2f: and eax, 0xb
        R.push((R.eax >>> 0)); // 715a32: push eax
        R.push(0x4); // 715a33: push 4
        R.push((R.ecx >>> 0)); // 715a35: push ecx
        R.push((R.edx >>> 0)); // 715a36: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 715a37: mov ecx, esi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 715a39: call 0x6f4920
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715a3e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715a41: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715a44: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 715a4a: push 0
        R.push(0xffffffff); // 715a4c: push -1
        R.push(0xffffffff); // 715a4e: push -1
        R.push((R.ecx >>> 0)); // 715a50: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 715a51: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 715a57: push edx
        R.push((R.eax >>> 0)); // 715a58: push eax
        R.push(0x1f46); // 715a59: push 0x1f46
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 715a5e: call 0x6d6f70
        R.ecx = ((R.esi >>> 0)) | 0; // 715a63: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 715a65: call 0x6f0630
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x4, 16)); // 715a6a: add word ptr [esi + 0x35], 4
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x103); // 715a6f: mov word ptr [esi + 0x198], 0x103
        R.edi = (R.pop()) | 0; // 715a78: pop edi
        R.esi = (R.pop()) | 0; // 715a79: pop esi
        R.ebp = (R.pop()) | 0; // 715a7a: pop ebp
        R.ebx = (R.pop()) | 0; // 715a7b: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715a7c: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715a7e: pop ebp
        return R.ret(0); // 715a7f: ret 
      case 0x715a80:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715a80: mov bl, byte ptr [esp + 0x14]
        pc = 0x715a84; continue;
      case 0x715a84:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715a84: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 715a8a: push esi
        R.call(0x6cfda0, { n: 1, thisEcx: true, calleeClean: true }); // 715a8b: call 0x6cfda0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715a90: test al, al
        if (R.zf) { pc = 0x715bf4; continue; } // 715a92: je 0x715bf4
        pc = 0x715a98; continue;
      case 0x715a98:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 715a98: movsx eax, byte ptr [esi + 0x103]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715a9f: movsx ecx, bl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 715aa2: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 715aa4: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 715aa5: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 715aa7: sub eax, edx
        R.edx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 715aa9: movsx edx, byte ptr [esp + 0x20]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715aae: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 715ab1: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 715ab4: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 715abb: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 715abd: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 715abe: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 715ac0: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715ac2: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 715ac5: add ecx, eax
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 715ac7: fld dword ptr [ecx*4 + 0xa15e44]
        R.fcom(R.st[0], 1.5); R.fpop(); // 715ace: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 715ad4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 715ad6: test ah, 0x41
        if (R.zf) { pc = 0x715bf4; continue; } // 715ad9: je 0x715bf4
        pc = 0x715adf; continue;
      case 0x715adf:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 715adf: mov edi, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 715ae3: mov ebp, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715ae7: mov cl, byte ptr [esi + 0x27]
        R.push((R.edi >>> 0)); // 715aea: push edi
        R.push((R.ebp >>> 0)); // 715aeb: push ebp
        R.push((R.ecx >>> 0)); // 715aec: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715aed: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 715af3: call 0x6cb960
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715af8: test al, al
        if (R.zf) { pc = 0x715b42; continue; } // 715afa: je 0x715b42
        pc = 0x715afc; continue;
      case 0x715afc:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715afc: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8eae) | 0) >>> 0), 0xff, 8); // 715b02: cmp byte ptr [edx + 0x8eae], 0xff
        if (R.zf) { pc = 0x715b1f; continue; } // 715b09: je 0x715b1f
        pc = 0x715b0b; continue;
      case 0x715b0b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715b0b: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715b11: test al, al
        if (!R.zf) { pc = 0x715b42; continue; } // 715b13: jne 0x715b42
        pc = 0x715b15; continue;
      case 0x715b15:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715b15: mov al, byte ptr [esi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715b1b: test al, al
        if (!R.zf) { pc = 0x715b42; continue; } // 715b1d: jne 0x715b42
        pc = 0x715b1f; continue;
      case 0x715b1f:
        R.push(0x0); // 715b1f: push 0
        R.push(0x0); // 715b21: push 0
        R.push(0x100); // 715b23: push 0x100
        R.push((R.edi >>> 0)); // 715b28: push edi
        R.push((R.ebp >>> 0)); // 715b29: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 715b2a: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x103); // 715b2c: mov word ptr [esi + 0x198], 0x103
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 715b35: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 715b3a: pop edi
        R.esi = (R.pop()) | 0; // 715b3b: pop esi
        R.ebp = (R.pop()) | 0; // 715b3c: pop ebp
        R.ebx = (R.pop()) | 0; // 715b3d: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715b3e: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715b40: pop ebp
        return R.ret(0); // 715b41: ret 
      case 0x715b42:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715b42: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0), 0xff, 8); // 715b48: cmp byte ptr [ecx + 0x8eae], 0xff
        if (!R.zf) { pc = 0x715bcc; continue; } // 715b4f: jne 0x715bcc
        pc = 0x715b51; continue;
      case 0x715b51:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715b51: mov al, byte ptr [esi + 0x27]
        R.push(0x1); // 715b54: push 1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715b56: test al, al
        R.push((R.edi >>> 0)); // 715b58: push edi
        R.push((R.ebp >>> 0)); // 715b59: push ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 715b5a: sete al
        R.push((R.eax >>> 0)); // 715b5d: push eax
        R.call(0x6c3950, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 715b5e: call 0x6c3950
        R.fcom(R.st[0], 2.5); R.fpop(); // 715b63: fcomp qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 715b69: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 715b6b: test ah, 0x41
        if (R.zf) { pc = 0x715b84; continue; } // 715b6e: je 0x715b84
        pc = 0x715b70; continue;
      case 0x715b70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715b70: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715b76: test al, al
        if (!R.zf) { pc = 0x715bcc; continue; } // 715b78: jne 0x715bcc
        pc = 0x715b7a; continue;
      case 0x715b7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715b7a: mov al, byte ptr [esi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715b80: test al, al
        if (!R.zf) { pc = 0x715bcc; continue; } // 715b82: jne 0x715bcc
        pc = 0x715b84; continue;
      case 0x715b84:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715b84: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715b88: test al, al
        if (R.cL) { pc = 0x715f1f; continue; } // 715b8a: jl 0x715f1f
        pc = 0x715b90; continue;
      case 0x715b90:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 715b90: cmp al, 9
        if (!R.cL) { pc = 0x715f1f; continue; } // 715b92: jge 0x715f1f
        pc = 0x715b98; continue;
      case 0x715b98:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 715b98: test bl, bl
        if (R.cL) { pc = 0x715f1f; continue; } // 715b9a: jl 0x715f1f
        pc = 0x715ba0; continue;
      case 0x715ba0:
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 715ba0: cmp bl, 0xc
        if (!R.cL) { pc = 0x715f1f; continue; } // 715ba3: jge 0x715f1f
        pc = 0x715ba9; continue;
      case 0x715ba9:
        R.push(0x0); // 715ba9: push 0
        R.push(0x0); // 715bab: push 0
        R.push(0x100); // 715bad: push 0x100
        R.push((R.edi >>> 0)); // 715bb2: push edi
        R.push((R.ebp >>> 0)); // 715bb3: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 715bb4: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x103); // 715bb6: mov word ptr [esi + 0x198], 0x103
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 715bbf: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 715bc4: pop edi
        R.esi = (R.pop()) | 0; // 715bc5: pop esi
        R.ebp = (R.pop()) | 0; // 715bc6: pop ebp
        R.ebx = (R.pop()) | 0; // 715bc7: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715bc8: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715bca: pop ebp
        return R.ret(0); // 715bcb: ret 
      case 0x715bcc:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 715bcc: mov ecx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 715bd0: mov edx, dword ptr [esp + 0x18]
        R.push(0x0); // 715bd4: push 0
        R.push(0x0); // 715bd6: push 0
        R.push(0xffffffff); // 715bd8: push -1
        R.push((R.ecx >>> 0)); // 715bda: push ecx
        R.push((R.edx >>> 0)); // 715bdb: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 715bdc: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x71); // 715bde: mov word ptr [esi + 0x198], 0x71
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 715be7: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 715bec: pop edi
        R.esi = (R.pop()) | 0; // 715bed: pop esi
        R.ebp = (R.pop()) | 0; // 715bee: pop ebp
        R.ebx = (R.pop()) | 0; // 715bef: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715bf0: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715bf2: pop ebp
        return R.ret(0); // 715bf3: ret 
      case 0x715bf4:
        R.push(0x0); // 715bf4: push 0
        R.push(0x0); // 715bf6: push 0
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x71); // 715bf8: mov word ptr [esi + 0x198], 0x71
        R.push(0xffffffff); // 715c01: push -1
        pc = 0x715f0e; continue; // 715c03: jmp 0x715f0e
      case 0x715c08:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715c08: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 715c0e: push esi
        R.call(0x6cfda0, { n: 1, thisEcx: true, calleeClean: true }); // 715c0f: call 0x6cfda0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715c14: test al, al
        if (R.zf) { pc = 0x715e0c; continue; } // 715c16: je 0x715e0c
        pc = 0x715c1c; continue;
      case 0x715c1c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715c1c: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715c22: mov dl, byte ptr [ecx + 0x8eae]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 715c28: cmp dl, 0xff
        if (!R.zf) { pc = 0x715c6c; continue; } // 715c2b: jne 0x715c6c
        pc = 0x715c2d; continue;
      case 0x715c2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715c2d: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 715c30: cmp al, 1
        if (!R.zf) { pc = 0x715c3d; continue; } // 715c32: jne 0x715c3d
        pc = 0x715c34; continue;
      case 0x715c34:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 715c34: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x715ca6; continue; } // 715c3b: jge 0x715ca6
        pc = 0x715c3d; continue;
      case 0x715c3d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715c3d: test al, al
        if (!R.zf) { pc = 0x715c4a; continue; } // 715c3f: jne 0x715c4a
        pc = 0x715c41; continue;
      case 0x715c41:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 715c41: cmp byte ptr [esi + 0x103], 6
        if (R.cL) { pc = 0x715ca6; continue; } // 715c48: jl 0x715ca6
        pc = 0x715c4a; continue;
      case 0x715c4a:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 715c4a: cmp dl, 0xff
        if (!R.zf) { pc = 0x715c6c; continue; } // 715c4d: jne 0x715c6c
        pc = 0x715c4f; continue;
      case 0x715c4f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715c4f: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 715c52: cmp al, 1
        if (!R.zf) { pc = 0x715c5f; continue; } // 715c54: jne 0x715c5f
        pc = 0x715c56; continue;
      case 0x715c56:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 715c56: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x715c6c; continue; } // 715c5d: jge 0x715c6c
        pc = 0x715c5f; continue;
      case 0x715c5f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715c5f: test al, al
        if (!R.zf) { pc = 0x715c76; continue; } // 715c61: jne 0x715c76
        pc = 0x715c63; continue;
      case 0x715c63:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 715c63: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x715c76; continue; } // 715c6a: jge 0x715c76
        pc = 0x715c6c; continue;
      case 0x715c6c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715c6c: mov al, byte ptr [esi + 0x10d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715c72: test al, al
        if (!R.zf) { pc = 0x715ca6; continue; } // 715c74: jne 0x715ca6
        pc = 0x715c76; continue;
      case 0x715c76:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715c76: mov al, byte ptr [esi + 0x10d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715c7c: test al, al
        if (R.zf) { pc = 0x715e0c; continue; } // 715c7e: je 0x715e0c
        pc = 0x715c84; continue;
      case 0x715c84:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 715c84: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 715c88: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 715c8c: push edx
        R.push((R.eax >>> 0)); // 715c8d: push eax
        R.push((R.ebp >>> 0)); // 715c8e: push ebp
        R.push((R.edi >>> 0)); // 715c8f: push edi
        R.call(0x6cc4e0, { n: 4, thisEcx: false, calleeClean: true, float: true }); // 715c90: call 0x6cc4e0
        R.fcom(R.st[0], 2.0); R.fpop(); // 715c95: fcomp dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 715c9b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 715c9d: test ah, 1
        if (R.zf) { pc = 0x715e0c; continue; } // 715ca0: je 0x715e0c
        pc = 0x715ca6; continue;
      case 0x715ca6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715ca6: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715caa: test al, al
        if (R.cL) { pc = 0x715df3; continue; } // 715cac: jl 0x715df3
        pc = 0x715cb2; continue;
      case 0x715cb2:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 715cb2: cmp al, 9
        if (!R.cL) { pc = 0x715df3; continue; } // 715cb4: jge 0x715df3
        pc = 0x715cba; continue;
      case 0x715cba:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715cba: mov dl, byte ptr [esp + 0x14]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 715cbe: test dl, dl
        if (R.cL) { pc = 0x715df3; continue; } // 715cc0: jl 0x715df3
        pc = 0x715cc6; continue;
      case 0x715cc6:
        R.sub(((R.edx >>> 0) & 0xff), 0xc, 8); // 715cc6: cmp dl, 0xc
        if (!R.cL) { pc = 0x715df3; continue; } // 715cc9: jge 0x715df3
        pc = 0x715ccf; continue;
      case 0x715ccf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715ccf: mov cl, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 715cd5: cmp al, cl
        if (!R.zf) { pc = 0x715dd0; continue; } // 715cd7: jne 0x715dd0
        pc = 0x715cdd; continue;
      case 0x715cdd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715cdd: mov al, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 715ce3: cmp dl, al
        if (!R.zf) { pc = 0x715dd0; continue; } // 715ce5: jne 0x715dd0
        pc = 0x715ceb; continue;
      case 0x715ceb:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715ceb: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8eae) | 0) >>> 0), 0xff, 8); // 715cf1: cmp byte ptr [edx + 0x8eae], 0xff
        if (!R.zf) { pc = 0x715edd; continue; } // 715cf8: jne 0x715edd
        pc = 0x715cfe; continue;
      case 0x715cfe:
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0x5, 8); // 715cfe: cmp byte ptr [edx + 0x8ea9], 5
        if (!R.cL) { pc = 0x715edd; continue; } // 715d05: jge 0x715edd
        pc = 0x715d0b; continue;
      case 0x715d0b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x1c5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715d0b: mov bl, byte ptr [edx + 0x1c5]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 715d11: test bl, bl
        if (!R.zf) { pc = 0x715edd; continue; } // 715d13: jne 0x715edd
        pc = 0x715d19; continue;
      case 0x715d19:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715d19: mov dl, byte ptr [esi + 0x27]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x4, 16)); // 715d1c: add word ptr [esi + 0x35], 4
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 715d21: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 715d23: setne dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 715d26: dec edx
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x100); // 715d27: mov word ptr [esi + 0x198], 0x100
        R.edx = (R.logic((R.edx >>> 0) & 0xb, 32)) | 0; // 715d30: and edx, 0xb
        R.push((R.edx >>> 0)); // 715d33: push edx
        R.push(0x4); // 715d34: push 4
        R.push((R.eax >>> 0)); // 715d36: push eax
        R.push((R.ecx >>> 0)); // 715d37: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 715d38: mov ecx, esi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 715d3a: call 0x6f4920
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715d3f: mov eax, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715d45: mov bl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715d4b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1cd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715d4e: mov cl, byte ptr [eax + 0x1cd]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 715d54: test cl, cl
        if (R.zf) { pc = 0x715da5; continue; } // 715d56: je 0x715da5
        pc = 0x715d58; continue;
      case 0x715d58:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 715d58: test dl, dl
        if (!R.zf) { pc = 0x715d71; continue; } // 715d5a: jne 0x715d71
        pc = 0x715d5c; continue;
      case 0x715d5c:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 715d5c: cmp bl, 0xa
        if (R.cL) { pc = 0x715d71; continue; } // 715d5f: jl 0x715d71
        pc = 0x715d61; continue;
      case 0x715d61:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715d61: mov bl, byte ptr [esi + 0x102]
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 715d67: cmp bl, 5
        if (!R.cLE) { pc = 0x715d71; continue; } // 715d6a: jg 0x715d71
        pc = 0x715d6c; continue;
      case 0x715d6c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 715d6c: cmp bl, 3
        if (!R.cL) { pc = 0x715d92; continue; } // 715d6f: jge 0x715d92
        pc = 0x715d71; continue;
      case 0x715d71:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 715d71: test cl, cl
        if (R.zf) { pc = 0x715da5; continue; } // 715d73: je 0x715da5
        pc = 0x715d75; continue;
      case 0x715d75:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 715d75: cmp dl, 1
        if (!R.zf) { pc = 0x715da5; continue; } // 715d78: jne 0x715da5
        pc = 0x715d7a; continue;
      case 0x715d7a:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 715d7a: cmp byte ptr [esi + 0x103], dl
        if (!R.cLE) { pc = 0x715da5; continue; } // 715d80: jg 0x715da5
        pc = 0x715d82; continue;
      case 0x715d82:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715d82: mov cl, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 715d88: cmp cl, 5
        if (!R.cLE) { pc = 0x715da5; continue; } // 715d8b: jg 0x715da5
        pc = 0x715d8d; continue;
      case 0x715d8d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 715d8d: cmp cl, 3
        if (R.cL) { pc = 0x715da5; continue; } // 715d90: jl 0x715da5
        pc = 0x715d92; continue;
      case 0x715d92:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715d92: mov cl, byte ptr [esi + 0x2e]
        R.push(0x0); // 715d95: push 0
        R.push(0xffffffff); // 715d97: push -1
        R.push(0xffffffff); // 715d99: push -1
        R.push((R.edx >>> 0)); // 715d9b: push edx
        R.push((R.ecx >>> 0)); // 715d9c: push ecx
        R.push((R.eax >>> 0)); // 715d9d: push eax
        R.push(0x2113); // 715d9e: push 0x2113
        pc = 0x715db6; continue; // 715da3: jmp 0x715db6
      case 0x715da5:
        R.push(0x0); // 715da5: push 0
        R.push(0xffffffff); // 715da7: push -1
        R.push(0xffffffff); // 715da9: push -1
        R.push((R.edx >>> 0)); // 715dab: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715dac: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 715daf: push edx
        R.push((R.eax >>> 0)); // 715db0: push eax
        R.push(0x1f46); // 715db1: push 0x1f46
        pc = 0x715db6; continue;
      case 0x715db6:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 715db6: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 715dbc: call 0x6d6f70
        R.ecx = ((R.esi >>> 0)) | 0; // 715dc1: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 715dc3: call 0x6f0630
        R.edi = (R.pop()) | 0; // 715dc8: pop edi
        R.esi = (R.pop()) | 0; // 715dc9: pop esi
        R.ebp = (R.pop()) | 0; // 715dca: pop ebp
        R.ebx = (R.pop()) | 0; // 715dcb: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715dcc: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715dce: pop ebp
        return R.ret(0); // 715dcf: ret 
      case 0x715dd0:
        R.push(0x0); // 715dd0: push 0
        R.push(0x0); // 715dd2: push 0
        R.push(0x100); // 715dd4: push 0x100
        R.push((R.ebp >>> 0)); // 715dd9: push ebp
        R.push((R.edi >>> 0)); // 715dda: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 715ddb: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x100); // 715ddd: mov word ptr [esi + 0x198], 0x100
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 715de6: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 715deb: pop edi
        R.esi = (R.pop()) | 0; // 715dec: pop esi
        R.ebp = (R.pop()) | 0; // 715ded: pop ebp
        R.ebx = (R.pop()) | 0; // 715dee: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715def: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715df1: pop ebp
        return R.ret(0); // 715df2: ret 
      case 0x715df3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 715df3: neg bl
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 715df5: sbb ebx, ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0x98, 32)) | 0; // 715df7: and ebx, 0x98
        R.ebx = (R.add((R.ebx >>> 0), 0x68, 32)) | 0; // 715dfd: add ebx, 0x68
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 715e00: mov word ptr [esi + 0x198], bx
        pc = 0x715f05; continue; // 715e07: jmp 0x715f05
      case 0x715e0c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715e0c: mov bl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715e0f: mov dl, byte ptr [esi + 0x102]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 715e15: cmp bl, 1
        if (!R.zf) { pc = 0x715e6f; continue; } // 715e18: jne 0x715e6f
        pc = 0x715e1a; continue;
      case 0x715e1a:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 715e1a: cmp dl, 2
        if (R.cL) { pc = 0x715e34; continue; } // 715e1d: jl 0x715e34
        pc = 0x715e1f; continue;
      case 0x715e1f:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 715e1f: cmp dl, 6
        if (!R.cLE) { pc = 0x715e34; continue; } // 715e22: jg 0x715e34
        pc = 0x715e24; continue;
      case 0x715e24:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715e24: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 715e2a: cmp cl, 0xa
        if (R.cL) { pc = 0x715e34; continue; } // 715e2d: jl 0x715e34
        pc = 0x715e2f; continue;
      case 0x715e2f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 715e2f: cmp cl, 0xb
        if (R.cLE) { pc = 0x715e88; continue; } // 715e32: jle 0x715e88
        pc = 0x715e34; continue;
      case 0x715e34:
        R.sub(R.m.u8(((R.esp + 0x18) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 715e34: cmp byte ptr [esp + 0x18], dl
        if (!R.zf) { pc = 0x715eee; continue; } // 715e38: jne 0x715eee
        pc = 0x715e3e; continue;
      case 0x715e3e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715e3e: mov dl, byte ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715e42: mov al, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 715e48: cmp dl, al
        if (!R.zf) { pc = 0x715eee; continue; } // 715e4a: jne 0x715eee
        pc = 0x715e50; continue;
      case 0x715e50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715e50: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 715e54: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 715e56: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x8a, 32)) | 0; // 715e58: and eax, 0x8a
        R.eax = (R.add((R.eax >>> 0), 0x76, 32)) | 0; // 715e5d: add eax, 0x76
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 715e60: mov word ptr [esi + 0x198], ax
        R.edi = (R.pop()) | 0; // 715e67: pop edi
        R.esi = (R.pop()) | 0; // 715e68: pop esi
        R.ebp = (R.pop()) | 0; // 715e69: pop ebp
        R.ebx = (R.pop()) | 0; // 715e6a: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715e6b: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715e6d: pop ebp
        return R.ret(0); // 715e6e: ret 
      case 0x715e6f:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 715e6f: cmp dl, 2
        if (R.cL) { pc = 0x715e34; continue; } // 715e72: jl 0x715e34
        pc = 0x715e74; continue;
      case 0x715e74:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 715e74: cmp dl, 6
        if (!R.cLE) { pc = 0x715e34; continue; } // 715e77: jg 0x715e34
        pc = 0x715e79; continue;
      case 0x715e79:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715e79: mov cl, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 715e7f: test cl, cl
        if (R.cL) { pc = 0x715e34; continue; } // 715e81: jl 0x715e34
        pc = 0x715e83; continue;
      case 0x715e83:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 715e83: cmp cl, 1
        if (!R.cLE) { pc = 0x715e34; continue; } // 715e86: jg 0x715e34
        pc = 0x715e88; continue;
      case 0x715e88:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715e88: movsx eax, dl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715e8b: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 715e8e: lea eax, [eax + eax*2]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 715e91: lea eax, [ecx + eax*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 715e94: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 715e9a: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 715e9d: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 715ea0: shl eax, 1
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 715ea2: test bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 715ea4: sete bl
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 715ea7: movsx edi, bl
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 715eaa: add edi, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax + 0x21b6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715eac: mov bl, byte ptr [edi + eax + 0x21b6]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 715eb3: test bl, bl
        if (R.zf) { pc = 0x715e34; continue; } // 715eb5: je 0x715e34
        pc = 0x715ebb; continue;
      case 0x715ebb:
        R.edi = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 715ebb: movsx edi, byte ptr [esi + 0x27]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 715ebf: add edi, ecx
        R.sub(R.m.u8(((R.edi + R.eax + 0x21b6) | 0) >>> 0), 0x1, 8); // 715ec1: cmp byte ptr [edi + eax + 0x21b6], 1
        if (!R.zf) { pc = 0x715e34; continue; } // 715ec9: jne 0x715e34
        pc = 0x715ecf; continue;
      case 0x715ecf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715ecf: mov al, byte ptr [esi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 715ed5: test al, al
        if (R.zf) { pc = 0x715e34; continue; } // 715ed7: je 0x715e34
        pc = 0x715edd; continue;
      case 0x715edd:
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x104); // 715edd: mov word ptr [esi + 0x198], 0x104
        R.edi = (R.pop()) | 0; // 715ee6: pop edi
        R.esi = (R.pop()) | 0; // 715ee7: pop esi
        R.ebp = (R.pop()) | 0; // 715ee8: pop ebp
        R.ebx = (R.pop()) | 0; // 715ee9: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715eea: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715eec: pop ebp
        return R.ret(0); // 715eed: ret 
      case 0x715eee:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 715eee: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 715ef2: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 715ef4: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x98, 32)) | 0; // 715ef6: and eax, 0x98
        R.eax = (R.add((R.eax >>> 0), 0x68, 32)) | 0; // 715efb: add eax, 0x68
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 715efe: mov word ptr [esi + 0x198], ax
        pc = 0x715f05; continue;
      case 0x715f05:
        R.push(0x0); // 715f05: push 0
        R.push(0x0); // 715f07: push 0
        R.push(0x100); // 715f09: push 0x100
        pc = 0x715f0e; continue;
      case 0x715f0e:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 715f0e: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 715f12: mov ecx, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 715f16: push eax
        R.push((R.ecx >>> 0)); // 715f17: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 715f18: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 715f1a: call 0x6f09f0
        pc = 0x715f1f; continue;
      case 0x715f1f:
        R.edi = (R.pop()) | 0; // 715f1f: pop edi
        R.esi = (R.pop()) | 0; // 715f20: pop esi
        R.ebp = (R.pop()) | 0; // 715f21: pop ebp
        R.ebx = (R.pop()) | 0; // 715f22: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 715f23: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 715f25: pop ebp
        return R.ret(0); // 715f26: ret 
      default: throw new Error(`f_714d40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
