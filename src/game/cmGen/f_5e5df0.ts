// 0x5e5df0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t, 5e3730=12, 5e3b50=6, 5e42e0=4, 5e7840=6
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e5df0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e5df0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e5df0:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e5df0: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0xc4, 32)) | 0; // 5e5df5: sub esp, 0xc4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5dfb: test eax, eax
        R.push((R.ebp >>> 0)); // 5e5dfd: push ebp
        R.push((R.edi >>> 0)); // 5e5dfe: push edi
        if (!R.zf) { pc = 0x5e6d75; continue; } // 5e5dff: jne 0x5e6d75
        pc = 0x5e5e05; continue;
      case 0x5e5e05:
        R.eax = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e5e05: mov eax, dword ptr [esp + 0xe0]
        R.push((R.ebx >>> 0)); // 5e5e0c: push ebx
        R.logic((R.eax >>> 0) & 0x20000, 32); // 5e5e0d: test eax, 0x20000
        R.push((R.esi >>> 0)); // 5e5e12: push esi
        if (R.zf) { pc = 0x5e5e39; continue; } // 5e5e13: je 0x5e5e39
        pc = 0x5e5e15; continue;
      case 0x5e5e15:
        R.edx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e5e15: mov edx, dword ptr [esp + 0xe0]
        R.ebx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e5e1c: mov ebx, dword ptr [esp + 0xe4]
        R.edx = (R.sub((R.edx >>> 0), 0x2, 32)) | 0; // 5e5e23: sub edx, 2
        R.ebx = (R.sub((R.ebx >>> 0), 0x2, 32)) | 0; // 5e5e26: sub ebx, 2
        R.m.w32(((R.esp + 0xe0) | 0) >>> 0, (R.edx >>> 0)); // 5e5e29: mov dword ptr [esp + 0xe0], edx
        R.m.w32(((R.esp + 0xe4) | 0) >>> 0, (R.ebx >>> 0)); // 5e5e30: mov dword ptr [esp + 0xe4], ebx
        pc = 0x5e5e40; continue; // 5e5e37: jmp 0x5e5e40
      case 0x5e5e39:
        R.ebx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e5e39: mov ebx, dword ptr [esp + 0xe4]
        pc = 0x5e5e40; continue;
      case 0x5e5e40:
        R.logic((R.eax >>> 0) & 0x40000, 32); // 5e5e40: test eax, 0x40000
        if (R.zf) { pc = 0x5e5e6b; continue; } // 5e5e45: je 0x5e5e6b
        pc = 0x5e5e47; continue;
      case 0x5e5e47:
        R.esi = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5e5e47: mov esi, dword ptr [esp + 0xd8]
        R.edi = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e5e4e: mov edi, dword ptr [esp + 0xdc]
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5e5e55: add esi, 2
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 5e5e58: add edi, 2
        R.m.w32(((R.esp + 0xd8) | 0) >>> 0, (R.esi >>> 0)); // 5e5e5b: mov dword ptr [esp + 0xd8], esi
        R.m.w32(((R.esp + 0xdc) | 0) >>> 0, (R.edi >>> 0)); // 5e5e62: mov dword ptr [esp + 0xdc], edi
        pc = 0x5e5e79; continue; // 5e5e69: jmp 0x5e5e79
      case 0x5e5e6b:
        R.edi = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e5e6b: mov edi, dword ptr [esp + 0xdc]
        R.esi = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5e5e72: mov esi, dword ptr [esp + 0xd8]
        pc = 0x5e5e79; continue;
      case 0x5e5e79:
        R.logic(((R.eax >>> 8) & 0xff) & 0x10, 8); // 5e5e79: test ah, 0x10
        if (R.zf) { pc = 0x5e5f09; continue; } // 5e5e7c: je 0x5e5f09
        pc = 0x5e5e82; continue;
      case 0x5e5e82:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e5e82: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5e87: test eax, eax
        if (!R.zf) { pc = 0x5e5e96; continue; } // 5e5e89: jne 0x5e5e96
        pc = 0x5e5e8b; continue;
      case 0x5e5e8b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5e8b: xor eax, eax
        R.m.w32(((R.esp + 0xec) | 0) >>> 0, (R.eax >>> 0)); // 5e5e8d: mov dword ptr [esp + 0xec], eax
        pc = 0x5e5f10; continue; // 5e5e94: jmp 0x5e5f10
      case 0x5e5e96:
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 5e5e96: lea eax, [esp + 0x58]
        R.push((R.eax >>> 0)); // 5e5e9a: push eax
        R.push((R.edi >>> 0)); // 5e5e9b: push edi
        R.push((R.esi >>> 0)); // 5e5e9c: push esi
        R.push((R.edi >>> 0)); // 5e5e9d: push edi
        R.push((R.esi >>> 0)); // 5e5e9e: push esi
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e5e9f: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e5ea4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5ea7: test eax, eax
        if (!R.zf) { pc = 0x5e5eb4; continue; } // 5e5ea9: jne 0x5e5eb4
        pc = 0x5e5eab; continue;
      case 0x5e5eab:
        R.m.w32(((R.esp + 0xec) | 0) >>> 0, (R.eax >>> 0)); // 5e5eab: mov dword ptr [esp + 0xec], eax
        pc = 0x5e5f10; continue; // 5e5eb2: jmp 0x5e5f10
      case 0x5e5eb4:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e5eb4: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e5eb9: push 0
        R.edx = (((R.esp + 0x6c) | 0)) | 0; // 5e5ebb: lea edx, [esp + 0x6c]
        R.push(0x11); // 5e5ebf: push 0x11
        R.push((R.edx >>> 0)); // 5e5ec1: push edx
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 5e5ec2: lea edx, [esp + 0x64]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, 0x6c); // 5e5ec6: mov dword ptr [esp + 0x74], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e5ece: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e5ed0: push edx
        R.push((R.eax >>> 0)); // 5e5ed1: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e5ed2: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5ed5: test eax, eax
        if (R.zf) { pc = 0x5e5ee4; continue; } // 5e5ed7: je 0x5e5ee4
        pc = 0x5e5ed9; continue;
      case 0x5e5ed9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5ed9: xor eax, eax
        R.m.w32(((R.esp + 0xec) | 0) >>> 0, (R.eax >>> 0)); // 5e5edb: mov dword ptr [esp + 0xec], eax
        pc = 0x5e5f10; continue; // 5e5ee2: jmp 0x5e5f10
      case 0x5e5ee4:
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 5e5ee4: mov eax, dword ptr [esp + 0x8c]
        R.push(0x0); // 5e5eeb: push 0
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e5eed: mov bp, word ptr [eax]
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e5ef0: mov eax, dword ptr [0xaebde4]
        R.push((R.eax >>> 0)); // 5e5ef5: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e5ef6: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e5ef8: call dword ptr [ecx + 0x80]
        R.eax = ((R.ebp >>> 0)) | 0; // 5e5efe: mov eax, ebp
        R.m.w32(((R.esp + 0xec) | 0) >>> 0, (R.eax >>> 0)); // 5e5f00: mov dword ptr [esp + 0xec], eax
        pc = 0x5e5f10; continue; // 5e5f07: jmp 0x5e5f10
      case 0x5e5f09:
        R.eax = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e5f09: mov eax, dword ptr [esp + 0xec]
        pc = 0x5e5f10; continue;
      case 0x5e5f10:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e5f10: mov ecx, dword ptr [esp + 0xe8]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 5e5f17: test cl, 2
        if (R.zf) { pc = 0x5e5f34; continue; } // 5e5f1a: je 0x5e5f34
        pc = 0x5e5f1c; continue;
      case 0x5e5f1c:
        R.edx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e5f1c: mov edx, dword ptr [esp + 0xe0]
        R.push((R.ebx >>> 0)); // 5e5f23: push ebx
        R.push((R.edx >>> 0)); // 5e5f24: push edx
        R.push((R.edi >>> 0)); // 5e5f25: push edi
        R.push((R.esi >>> 0)); // 5e5f26: push esi
        R.call(0x5e42e0, { n: 4, thisEcx: false, calleeClean: false }); // 5e5f27: call 0x5e42e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e5f2c: add esp, 0x10
        pc = 0x5e62dc; continue; // 5e5f2f: jmp 0x5e62dc
      case 0x5e5f34:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x10, 8); // 5e5f34: test cl, 0x10
        if (R.zf) { pc = 0x5e5f73; continue; } // 5e5f37: je 0x5e5f73
        pc = 0x5e5f39; continue;
      case 0x5e5f39:
        R.push((R.eax >>> 0)); // 5e5f39: push eax
        R.push(0x4); // 5e5f3a: push 4
        R.logic((R.ecx >>> 0) & 0x10000, 32); // 5e5f3c: test ecx, 0x10000
        R.push((R.ebx >>> 0)); // 5e5f42: push ebx
        if (R.zf) { pc = 0x5e5f5c; continue; } // 5e5f43: je 0x5e5f5c
        pc = 0x5e5f45; continue;
      case 0x5e5f45:
        R.eax = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e5f45: mov eax, dword ptr [esp + 0xec]
        R.push((R.eax >>> 0)); // 5e5f4c: push eax
        R.push((R.edi >>> 0)); // 5e5f4d: push edi
        R.push((R.esi >>> 0)); // 5e5f4e: push esi
        R.call(0x5e7840, { n: 6, thisEcx: false, calleeClean: false }); // 5e5f4f: call 0x5e7840
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e5f54: add esp, 0x18
        pc = 0x5e62dc; continue; // 5e5f57: jmp 0x5e62dc
      case 0x5e5f5c:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e5f5c: mov ecx, dword ptr [esp + 0xec]
        R.push((R.ecx >>> 0)); // 5e5f63: push ecx
        R.push((R.edi >>> 0)); // 5e5f64: push edi
        R.push((R.esi >>> 0)); // 5e5f65: push esi
        R.call(0x5e3b50, { n: 6, thisEcx: false, calleeClean: false }); // 5e5f66: call 0x5e3b50
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e5f6b: add esp, 0x18
        pc = 0x5e62dc; continue; // 5e5f6e: jmp 0x5e62dc
      case 0x5e5f73:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x4, 8); // 5e5f73: test cl, 4
        if (R.zf) { pc = 0x5e612a; continue; } // 5e5f76: je 0x5e612a
        pc = 0x5e5f7c; continue;
      case 0x5e5f7c:
        R.eax = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e5f7c: mov eax, dword ptr [esp + 0xe0]
        R.ebx = ((R.esi >>> 0)) | 0; // 5e5f83: mov ebx, esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5e5f85: cmp esi, eax
        if (!R.cLE) { pc = 0x5e62dc; continue; } // 5e5f87: jg 0x5e62dc
        pc = 0x5e5f8d; continue;
      case 0x5e5f8d:
        R.ecx = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5e5f8d: mov ecx, dword ptr [esp + 0xd8]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5e5f94: mov dword ptr [esp + 0x10], 0
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e5f9c: sub eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e5f9e: mov dword ptr [esp + 0x14], eax
        pc = 0x5e5fa2; continue;
      case 0x5e5fa2:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e5fa2: mov eax, dword ptr [esp + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 5e5fa6: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(((R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e5fa7: idiv dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 5e5fab: add al, 0x64
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e5fad: mov byte ptr [esp + 0x18], al
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e5fb1: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e5fb6: test eax, eax
        if (R.zf) { pc = 0x5e5fc1; continue; } // 5e5fb8: je 0x5e5fc1
        pc = 0x5e5fba; continue;
      case 0x5e5fba:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e5fba: xor eax, eax
        pc = 0x5e60ed; continue; // 5e5fbc: jmp 0x5e60ed
      case 0x5e5fc1:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e5fc1: mov ecx, dword ptr [esp + 0xec]
        R.edx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e5fc8: mov edx, dword ptr [0xae3168]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e5fce: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 5e5fd4: mov eax, ecx
        R.esi = (((R.edx + 0x1) | 0)) | 0; // 5e5fd6: lea esi, [edx + 1]
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e5fd9: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e5fdb: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e5fdd: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e5fe0: div esi
        R.esi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e5fe2: mov esi, dword ptr [0xae316c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e5fe8: xor edx, edx
        R.edi = (((R.esi + 0x1) | 0)) | 0; // 5e5fea: lea edi, [esi + 1]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e5fed: mov byte ptr [esp + 0x30], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e5ff1: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e5ff3: and eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e5ff5: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e5ff8: div edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e5ffa: xor edx, edx
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e5ffc: mov byte ptr [esp + 0x34], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6000: mov eax, ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e6002: mov ecx, dword ptr [0xae3170]
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e6008: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e600a: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e600d: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e600e: div ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e6010: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e6014: mov edx, dword ptr [esp + 0x30]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e6018: and ecx, 0xff
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e601e: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e6024: imul edx, ecx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6027: mov byte ptr [esp + 0x1c], al
        R.eax = (0x51eb851f) | 0; // 5e602b: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6030: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6032: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6035: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6037: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e603a: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e603c: mov eax, 0x51eb851f
        R.ebp = ((R.edx >>> 0)) | 0; // 5e6041: mov ebp, edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e6043: mov edx, dword ptr [esp + 0x34]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e6047: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e604d: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6050: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6052: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6055: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6057: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e605a: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e605c: mov eax, 0x51eb851f
        R.edi = ((R.edx >>> 0)) | 0; // 5e6061: mov edi, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e6063: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e6067: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e606d: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6070: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6072: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5e6075: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e6077: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e607a: add edx, ecx
        R.sub((R.edx >>> 0), 0xff, 32); // 5e607c: cmp edx, 0xff
        if (R.cL) { pc = 0x5e6089; continue; } // 5e6082: jl 0x5e6089
        pc = 0x5e6084; continue;
      case 0x5e6084:
        R.edx = (0xff) | 0; // 5e6084: mov edx, 0xff
        pc = 0x5e6089; continue;
      case 0x5e6089:
        R.sub((R.edi >>> 0), 0xff, 32); // 5e6089: cmp edi, 0xff
        R.ecx = ((R.edi >>> 0)) | 0; // 5e608f: mov ecx, edi
        if (R.cL) { pc = 0x5e6098; continue; } // 5e6091: jl 0x5e6098
        pc = 0x5e6093; continue;
      case 0x5e6093:
        R.ecx = (0xff) | 0; // 5e6093: mov ecx, 0xff
        pc = 0x5e6098; continue;
      case 0x5e6098:
        R.sub((R.ebp >>> 0), 0xff, 32); // 5e6098: cmp ebp, 0xff
        R.eax = ((R.ebp >>> 0)) | 0; // 5e609e: mov eax, ebp
        if (R.cL) { pc = 0x5e60a7; continue; } // 5e60a0: jl 0x5e60a7
        pc = 0x5e60a2; continue;
      case 0x5e60a2:
        R.eax = (0xff) | 0; // 5e60a2: mov eax, 0xff
        pc = 0x5e60a7; continue;
      case 0x5e60a7:
        R.sub((R.esi >>> 0), 0x7e0, 32); // 5e60a7: cmp esi, 0x7e0
        if (!R.zf) { pc = 0x5e60c9; continue; } // 5e60ad: jne 0x5e60c9
        pc = 0x5e60af; continue;
      case 0x5e60af:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e60af: and al, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e60b1: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e60b5: movzx cx, cl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e60b9: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e60bc: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e60c2: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e60c4: shl eax, 3
        pc = 0x5e60e4; continue; // 5e60c7: jmp 0x5e60e4
      case 0x5e60c9:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e60c9: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e60cd: movzx cx, cl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e60d1: and eax, 0xfff8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e60d6: and ecx, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e60dc: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e60df: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e60e1: shl eax, 2
        pc = 0x5e60e4; continue;
      case 0x5e60e4:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e60e4: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e60e7: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e60eb: or eax, edx
        pc = 0x5e60ed; continue;
      case 0x5e60ed:
        R.ecx = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e60ed: mov ecx, dword ptr [esp + 0xdc]
        R.push((R.eax >>> 0)); // 5e60f4: push eax
        R.eax = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e60f5: mov eax, dword ptr [esp + 0xe8]
        R.push(0x2); // 5e60fc: push 2
        R.push((R.eax >>> 0)); // 5e60fe: push eax
        R.push((R.ebx >>> 0)); // 5e60ff: push ebx
        R.push((R.ecx >>> 0)); // 5e6100: push ecx
        R.push((R.ebx >>> 0)); // 5e6101: push ebx
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e6102: call 0x5e3730
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e6107: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 5e610b: mov eax, dword ptr [esp + 0xf8]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e6112: add esp, 0x18
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e6115: inc ebx
        R.ecx = (R.sub((R.ecx >>> 0), 0x64, 32)) | 0; // 5e6116: sub ecx, 0x64
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5e6119: cmp ebx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5e611b: mov dword ptr [esp + 0x10], ecx
        if (R.cLE) { pc = 0x5e5fa2; continue; } // 5e611f: jle 0x5e5fa2
        pc = 0x5e6125; continue;
      case 0x5e6125:
        pc = 0x5e62dc; continue; // 5e6125: jmp 0x5e62dc
      case 0x5e612a:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 5e612a: test cl, 8
        if (R.zf) { pc = 0x5e62dc; continue; } // 5e612d: je 0x5e62dc
        pc = 0x5e6133; continue;
      case 0x5e6133:
        R.ebx = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e6133: mov ebx, dword ptr [esp + 0xdc]
        R.eax = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e613a: mov eax, dword ptr [esp + 0xe4]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5e6141: cmp ebx, eax
        if (!R.cLE) { pc = 0x5e62dc; continue; } // 5e6143: jg 0x5e62dc
        pc = 0x5e6149; continue;
      case 0x5e6149:
        R.ecx = ((R.ebx >>> 0)) | 0; // 5e6149: mov ecx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5e614b: mov dword ptr [esp + 0x10], 0
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6153: sub eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e6155: mov dword ptr [esp + 0x14], eax
        pc = 0x5e6159; continue;
      case 0x5e6159:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e6159: mov eax, dword ptr [esp + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 5e615d: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(((R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e615e: idiv dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 5e6162: add al, 0x64
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6164: mov byte ptr [esp + 0x18], al
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e6168: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e616d: test eax, eax
        if (R.zf) { pc = 0x5e6178; continue; } // 5e616f: je 0x5e6178
        pc = 0x5e6171; continue;
      case 0x5e6171:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e6171: xor eax, eax
        pc = 0x5e62a4; continue; // 5e6173: jmp 0x5e62a4
      case 0x5e6178:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e6178: mov ecx, dword ptr [esp + 0xec]
        R.edx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e617f: mov edx, dword ptr [0xae3168]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e6185: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 5e618b: mov eax, ecx
        R.esi = (((R.edx + 0x1) | 0)) | 0; // 5e618d: lea esi, [edx + 1]
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e6190: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6192: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6194: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e6197: div esi
        R.esi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e6199: mov esi, dword ptr [0xae316c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e619f: xor edx, edx
        R.edi = (((R.esi + 0x1) | 0)) | 0; // 5e61a1: lea edi, [esi + 1]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e61a4: mov byte ptr [esp + 0x30], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e61a8: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e61aa: and eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e61ac: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e61af: div edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e61b1: xor edx, edx
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e61b3: mov byte ptr [esp + 0x34], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e61b7: mov eax, ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e61b9: mov ecx, dword ptr [0xae3170]
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e61bf: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e61c1: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e61c4: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e61c5: div ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e61c7: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e61cb: mov edx, dword ptr [esp + 0x30]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e61cf: and ecx, 0xff
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e61d5: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e61db: imul edx, ecx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e61de: mov byte ptr [esp + 0x1c], al
        R.eax = (0x51eb851f) | 0; // 5e61e2: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e61e7: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e61e9: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e61ec: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e61ee: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e61f1: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e61f3: mov eax, 0x51eb851f
        R.ebp = ((R.edx >>> 0)) | 0; // 5e61f8: mov ebp, edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e61fa: mov edx, dword ptr [esp + 0x34]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e61fe: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e6204: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6207: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6209: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e620c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e620e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6211: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e6213: mov eax, 0x51eb851f
        R.edi = ((R.edx >>> 0)) | 0; // 5e6218: mov edi, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e621a: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e621e: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e6224: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6227: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6229: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5e622c: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e622e: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6231: add edx, ecx
        R.sub((R.edx >>> 0), 0xff, 32); // 5e6233: cmp edx, 0xff
        if (R.cL) { pc = 0x5e6240; continue; } // 5e6239: jl 0x5e6240
        pc = 0x5e623b; continue;
      case 0x5e623b:
        R.edx = (0xff) | 0; // 5e623b: mov edx, 0xff
        pc = 0x5e6240; continue;
      case 0x5e6240:
        R.sub((R.edi >>> 0), 0xff, 32); // 5e6240: cmp edi, 0xff
        R.ecx = ((R.edi >>> 0)) | 0; // 5e6246: mov ecx, edi
        if (R.cL) { pc = 0x5e624f; continue; } // 5e6248: jl 0x5e624f
        pc = 0x5e624a; continue;
      case 0x5e624a:
        R.ecx = (0xff) | 0; // 5e624a: mov ecx, 0xff
        pc = 0x5e624f; continue;
      case 0x5e624f:
        R.sub((R.ebp >>> 0), 0xff, 32); // 5e624f: cmp ebp, 0xff
        R.eax = ((R.ebp >>> 0)) | 0; // 5e6255: mov eax, ebp
        if (R.cL) { pc = 0x5e625e; continue; } // 5e6257: jl 0x5e625e
        pc = 0x5e6259; continue;
      case 0x5e6259:
        R.eax = (0xff) | 0; // 5e6259: mov eax, 0xff
        pc = 0x5e625e; continue;
      case 0x5e625e:
        R.sub((R.esi >>> 0), 0x7e0, 32); // 5e625e: cmp esi, 0x7e0
        if (!R.zf) { pc = 0x5e6280; continue; } // 5e6264: jne 0x5e6280
        pc = 0x5e6266; continue;
      case 0x5e6266:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e6266: and al, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6268: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e626c: movzx cx, cl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e6270: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e6273: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e6279: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e627b: shl eax, 3
        pc = 0x5e629b; continue; // 5e627e: jmp 0x5e629b
      case 0x5e6280:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6280: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6284: movzx cx, cl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e6288: and eax, 0xfff8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e628d: and ecx, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e6293: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e6296: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e6298: shl eax, 2
        pc = 0x5e629b; continue;
      case 0x5e629b:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e629b: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e629e: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e62a2: or eax, edx
        pc = 0x5e62a4; continue;
      case 0x5e62a4:
        R.ecx = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5e62a4: mov ecx, dword ptr [esp + 0xd8]
        R.push((R.eax >>> 0)); // 5e62ab: push eax
        R.eax = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e62ac: mov eax, dword ptr [esp + 0xe4]
        R.push(0x2); // 5e62b3: push 2
        R.push((R.ebx >>> 0)); // 5e62b5: push ebx
        R.push((R.eax >>> 0)); // 5e62b6: push eax
        R.push((R.ebx >>> 0)); // 5e62b7: push ebx
        R.push((R.ecx >>> 0)); // 5e62b8: push ecx
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e62b9: call 0x5e3730
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e62be: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 5e62c2: mov eax, dword ptr [esp + 0xfc]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e62c9: add esp, 0x18
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e62cc: inc ebx
        R.ecx = (R.sub((R.ecx >>> 0), 0x64, 32)) | 0; // 5e62cd: sub ecx, 0x64
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5e62d0: cmp ebx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5e62d2: mov dword ptr [esp + 0x10], ecx
        if (R.cLE) { pc = 0x5e6159; continue; } // 5e62d6: jle 0x5e6159
        pc = 0x5e62dc; continue;
      case 0x5e62dc:
        R.eax = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e62dc: mov eax, dword ptr [esp + 0xe8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 5e62e3: test al, 0x20
        if (R.zf) { pc = 0x5e680d; continue; } // 5e62e5: je 0x5e680d
        pc = 0x5e62eb; continue;
      case 0x5e62eb:
        R.logic((R.eax >>> 0) & 0x10000, 32); // 5e62eb: test eax, 0x10000
        if (R.zf) { pc = 0x5e635d; continue; } // 5e62f0: je 0x5e635d
        pc = 0x5e62f2; continue;
      case 0x5e62f2:
        R.edx = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 5e62f2: mov edx, dword ptr [esp + 0xf0]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 5e62f9: test ah, 0x20
        R.push((R.edx >>> 0)); // 5e62fc: push edx
        if (R.zf) { pc = 0x5e632e; continue; } // 5e62fd: je 0x5e632e
        pc = 0x5e62ff; continue;
      case 0x5e62ff:
        R.eax = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e62ff: mov eax, dword ptr [esp + 0xe8]
        R.ebp = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e6306: mov ebp, dword ptr [esp + 0xe4]
        R.ecx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e630d: mov ecx, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e6314: mov edi, dword ptr [esp + 0xdc]
        R.push(0x1); // 5e631b: push 1
        R.push((R.eax >>> 0)); // 5e631d: push eax
        R.push((R.ebp >>> 0)); // 5e631e: push ebp
        R.push((R.ecx >>> 0)); // 5e631f: push ecx
        R.push((R.edi >>> 0)); // 5e6320: push edi
        R.call(0x5e7840, { n: 6, thisEcx: false, calleeClean: false }); // 5e6321: call 0x5e7840
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e6326: add esp, 0x18
        pc = 0x5e67ce; continue; // 5e6329: jmp 0x5e67ce
      case 0x5e632e:
        R.eax = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e632e: mov eax, dword ptr [esp + 0xe8]
        R.ebp = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e6335: mov ebp, dword ptr [esp + 0xe4]
        R.ecx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e633c: mov ecx, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e6343: mov edi, dword ptr [esp + 0xdc]
        R.push(0x2); // 5e634a: push 2
        R.push((R.eax >>> 0)); // 5e634c: push eax
        R.push((R.ebp >>> 0)); // 5e634d: push ebp
        R.push((R.ecx >>> 0)); // 5e634e: push ecx
        R.push((R.edi >>> 0)); // 5e634f: push edi
        R.call(0x5e7840, { n: 6, thisEcx: false, calleeClean: false }); // 5e6350: call 0x5e7840
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e6355: add esp, 0x18
        pc = 0x5e67ce; continue; // 5e6358: jmp 0x5e67ce
      case 0x5e635d:
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 5e635d: test ah, 2
        if (R.zf) { pc = 0x5e63cd; continue; } // 5e6360: je 0x5e63cd
        pc = 0x5e6362; continue;
      case 0x5e6362:
        R.edx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e6362: mov edx, dword ptr [esp + 0xec]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 5e6369: test ah, 0x20
        R.push((R.edx >>> 0)); // 5e636c: push edx
        if (R.zf) { pc = 0x5e639e; continue; } // 5e636d: je 0x5e639e
        pc = 0x5e636f; continue;
      case 0x5e636f:
        R.eax = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e636f: mov eax, dword ptr [esp + 0xe8]
        R.ebp = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e6376: mov ebp, dword ptr [esp + 0xe4]
        R.ecx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e637d: mov ecx, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e6384: mov edi, dword ptr [esp + 0xdc]
        R.push(0x1); // 5e638b: push 1
        R.push((R.eax >>> 0)); // 5e638d: push eax
        R.push((R.ebp >>> 0)); // 5e638e: push ebp
        R.push((R.ecx >>> 0)); // 5e638f: push ecx
        R.push((R.edi >>> 0)); // 5e6390: push edi
        R.call(0x5e3b50, { n: 6, thisEcx: false, calleeClean: false }); // 5e6391: call 0x5e3b50
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e6396: add esp, 0x18
        pc = 0x5e67ce; continue; // 5e6399: jmp 0x5e67ce
      case 0x5e639e:
        R.eax = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e639e: mov eax, dword ptr [esp + 0xe8]
        R.ebp = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e63a5: mov ebp, dword ptr [esp + 0xe4]
        R.ecx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e63ac: mov ecx, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e63b3: mov edi, dword ptr [esp + 0xdc]
        R.push(0x2); // 5e63ba: push 2
        R.push((R.eax >>> 0)); // 5e63bc: push eax
        R.push((R.ebp >>> 0)); // 5e63bd: push ebp
        R.push((R.ecx >>> 0)); // 5e63be: push ecx
        R.push((R.edi >>> 0)); // 5e63bf: push edi
        R.call(0x5e3b50, { n: 6, thisEcx: false, calleeClean: false }); // 5e63c0: call 0x5e3b50
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e63c5: add esp, 0x18
        pc = 0x5e67ce; continue; // 5e63c8: jmp 0x5e67ce
      case 0x5e63cd:
        R.ebp = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e63cd: mov ebp, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5e63d4: mov edi, dword ptr [esp + 0xd8]
        R.edx = ((R.ebp >>> 0)) | 0; // 5e63db: mov edx, ebp
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5e63dd: sub edx, edi
        R.sub((R.edx >>> 0), 0x32, 32); // 5e63df: cmp edx, 0x32
        if (R.cL) { pc = 0x5e640c; continue; } // 5e63e2: jl 0x5e640c
        pc = 0x5e63e4; continue;
      case 0x5e63e4:
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e63e4: mov ecx, dword ptr [esp + 0xe4]
        R.esi = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e63eb: mov esi, dword ptr [esp + 0xdc]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5e63f2: sub ecx, esi
        R.sub((R.ecx >>> 0), 0x32, 32); // 5e63f4: cmp ecx, 0x32
        if (R.cL) { pc = 0x5e640c; continue; } // 5e63f7: jl 0x5e640c
        pc = 0x5e63f9; continue;
      case 0x5e63f9:
        R.sub(R.m.u32(((R.esp + 0xe4) | 0) >>> 0), 0x64, 32); // 5e63f9: cmp dword ptr [esp + 0xe4], 0x64
        if (!R.cL) { pc = 0x5e640c; continue; } // 5e6401: jge 0x5e640c
        pc = 0x5e6403; continue;
      case 0x5e6403:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 5e6403: test al, 0x10
        R.eax = (0x4) | 0; // 5e6405: mov eax, 4
        if (!R.zf) { pc = 0x5e6411; continue; } // 5e640a: jne 0x5e6411
        pc = 0x5e640c; continue;
      case 0x5e640c:
        R.eax = (0x2) | 0; // 5e640c: mov eax, 2
        pc = 0x5e6411; continue;
      case 0x5e6411:
        R.ecx = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e6411: mov ecx, dword ptr [esp + 0xdc]
        R.esi = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e6418: mov esi, dword ptr [esp + 0xe4]
        R.edx = (((R.eax + R.edi) | 0)) | 0; // 5e641f: lea edx, [eax + edi]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6422: sub esi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5e6424: mov dword ptr [esp + 0x14], edx
        R.edx = (((R.eax + R.ecx) | 0)) | 0; // 5e6428: lea edx, [eax + ecx]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5e642b: mov ecx, ebp
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5e642d: mov dword ptr [esp + 0x34], eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6431: sub ecx, eax
        R.sub((R.eax >>> 0), 0x1, 32); // 5e6433: cmp eax, 1
        if (R.cL) { pc = 0x5e67ce; continue; } // 5e6436: jl 0x5e67ce
        pc = 0x5e643c; continue;
      case 0x5e643c:
        R.edi = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e643c: mov edi, dword ptr [esp + 0xe8]
        R.ebx = (((R.edx + -0x1) | 0)) | 0; // 5e6443: lea ebx, [edx - 1]
        R.edi = (R.logic((R.edi >>> 0) & 0x40, 32)) | 0; // 5e6446: and edi, 0x40
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x42); // 5e6449: mov dword ptr [esp + 0x1c], 0x42
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 5e6451: mov dword ptr [esp + 0x28], edi
        R.edi = (((R.ecx + 0x1) | 0)) | 0; // 5e6455: lea edi, [ecx + 1]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 5e6458: mov dword ptr [esp + 0x18], edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e645c: mov edi, dword ptr [esp + 0x14]
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5e6460: sub edi, edx
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6462: sub esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 5e6464: mov dword ptr [esp + 0x10], ebx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 5e6468: mov dword ptr [esp + 0x30], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 5e646c: mov dword ptr [esp + 0x24], esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e6470: mov dword ptr [esp + 0x14], eax
        pc = 0x5e6474; continue;
      case 0x5e6474:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e6474: mov ecx, dword ptr [esp + 0xec]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5e647b: test cx, cx
        if (!R.zf) { pc = 0x5e6486; continue; } // 5e647e: jne 0x5e6486
        pc = 0x5e6480; continue;
      case 0x5e6480:
        R.ecx = (R.m.u32(((0xaebe04) | 0) >>> 0)) | 0; // 5e6480: mov ecx, dword ptr [0xaebe04]
        pc = 0x5e6486; continue;
      case 0x5e6486:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e6486: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e648a: mov esi, dword ptr [0xae3170]
        R.edx = R.eax < 0 ? -1 : 0; // 5e6490: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(((R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e6491: idiv dword ptr [esp + 0x34]
        R.ebp = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e6495: mov ebp, dword ptr [0xae316c]
        R.edi = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e649b: mov edi, dword ptr [0xae3168]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e64a1: mov dl, al
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 5e64a3: mov dword ptr [esp + 0x4c], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 5e64a7: add dl, 0x64
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e64aa: mov byte ptr [esp + 0x40], dl
        R.edx = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e64ae: mov edx, dword ptr [0xaebe0c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e64b4: test edx, edx
        if (R.zf) { pc = 0x5e64c5; continue; } // 5e64b6: je 0x5e64c5
        pc = 0x5e64b8; continue;
      case 0x5e64b8:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 5e64b8: mov dword ptr [esp + 0x20], 0
        pc = 0x5e65e9; continue; // 5e64c0: jmp 0x5e65e9
      case 0x5e64c5:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e64c5: and ecx, 0xffff
        R.ebx = (((R.edi + 0x1) | 0)) | 0; // 5e64cb: lea ebx, [edi + 1]
        R.eax = ((R.ecx >>> 0)) | 0; // 5e64ce: mov eax, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e64d0: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) & (R.edi >>> 0), 32)) | 0; // 5e64d2: and eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e64d4: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e64d7: div ebx
        R.ebx = (((R.ebp + 0x1) | 0)) | 0; // 5e64d9: lea ebx, [ebp + 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e64dc: xor edx, edx
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e64de: mov byte ptr [esp + 0x54], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e64e2: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.ebp >>> 0), 32)) | 0; // 5e64e4: and eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e64e6: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e64e9: div ebx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e64eb: xor edx, edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e64ed: mov byte ptr [esp + 0x3c], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e64f1: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e64f3: and eax, esi
        R.ecx = (((R.esi + 0x1) | 0)) | 0; // 5e64f5: lea ecx, [esi + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e64f8: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e64fb: div ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e64fd: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5e6501: mov edx, dword ptr [esp + 0x54]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e6505: and ecx, 0xff
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e650b: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e6511: imul edx, ecx
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6514: mov byte ptr [esp + 0x44], al
        R.eax = (0x51eb851f) | 0; // 5e6518: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e651d: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e651f: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6522: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6524: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6527: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e6529: mov eax, 0x51eb851f
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5e652e: mov dword ptr [esp + 0x20], edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e6532: mov edx, dword ptr [esp + 0x3c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e6536: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e653c: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e653f: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6541: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6544: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6546: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6549: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e654b: mov eax, 0x51eb851f
        R.ebx = ((R.edx >>> 0)) | 0; // 5e6550: mov ebx, edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e6552: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e6556: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e655c: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e655f: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6561: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5e6564: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e6566: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6569: add edx, ecx
        R.sub((R.edx >>> 0), 0xff, 32); // 5e656b: cmp edx, 0xff
        if (R.cL) { pc = 0x5e6578; continue; } // 5e6571: jl 0x5e6578
        pc = 0x5e6573; continue;
      case 0x5e6573:
        R.edx = (0xff) | 0; // 5e6573: mov edx, 0xff
        pc = 0x5e6578; continue;
      case 0x5e6578:
        R.sub((R.ebx >>> 0), 0xff, 32); // 5e6578: cmp ebx, 0xff
        if (R.cL) { pc = 0x5e6585; continue; } // 5e657e: jl 0x5e6585
        pc = 0x5e6580; continue;
      case 0x5e6580:
        R.ebx = (0xff) | 0; // 5e6580: mov ebx, 0xff
        pc = 0x5e6585; continue;
      case 0x5e6585:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e6585: mov eax, dword ptr [esp + 0x20]
        R.sub((R.eax >>> 0), 0xff, 32); // 5e6589: cmp eax, 0xff
        if (R.cL) { pc = 0x5e6595; continue; } // 5e658e: jl 0x5e6595
        pc = 0x5e6590; continue;
      case 0x5e6590:
        R.eax = (0xff) | 0; // 5e6590: mov eax, 0xff
        pc = 0x5e6595; continue;
      case 0x5e6595:
        R.sub((R.ebp >>> 0), 0x7e0, 32); // 5e6595: cmp ebp, 0x7e0
        if (!R.zf) { pc = 0x5e65b8; continue; } // 5e659b: jne 0x5e65b8
        pc = 0x5e659d; continue;
      case 0x5e659d:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e659d: and al, 0xf8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e659f: xor cx, cx
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e65a2: movzx ax, al
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e65a6: mov cl, bl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e65a8: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e65ab: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e65b1: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e65b3: shl eax, 3
        pc = 0x5e65d4; continue; // 5e65b6: jmp 0x5e65d4
      case 0x5e65b8:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e65b8: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e65bc: xor cx, cx
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e65bf: and eax, 0xfff8
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5e65c4: mov cl, bl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e65c6: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e65c9: and ecx, 0xfff8
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e65cf: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e65d1: shl eax, 2
        pc = 0x5e65d4; continue;
      case 0x5e65d4:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e65d4: shr dl, 3
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e65d7: mov ebx, dword ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e65db: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e65df: or eax, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5e65e1: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e65e5: mov eax, dword ptr [esp + 0x4c]
        pc = 0x5e65e9; continue;
      case 0x5e65e9:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 5e65e9: mov cl, 0x64
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5e65eb: sub cl, al
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e65ed: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e65f2: test eax, eax
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e65f4: mov byte ptr [esp + 0x50], cl
        if (R.zf) { pc = 0x5e6607; continue; } // 5e65f8: je 0x5e6607
        pc = 0x5e65fa; continue;
      case 0x5e65fa:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5e65fa: mov dword ptr [esp + 0x10], 0
        pc = 0x5e6723; continue; // 5e6602: jmp 0x5e6723
      case 0x5e6607:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e6607: mov ecx, dword ptr [esp + 0xec]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e660e: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e6610: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6616: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edi >>> 0), 32)) | 0; // 5e6618: and eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e661a: shl eax, 8
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e661d: inc edi
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e661e: div edi
        R.edi = (((R.ebp + 0x1) | 0)) | 0; // 5e6620: lea edi, [ebp + 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6623: xor edx, edx
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6625: mov byte ptr [esp + 0x48], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6629: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.ebp >>> 0), 32)) | 0; // 5e662b: and eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e662d: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e6630: div edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6632: xor edx, edx
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6634: mov byte ptr [esp + 0x38], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6638: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e663a: and eax, esi
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5e663c: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6640: shl eax, 8
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e6643: inc esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e6644: and ecx, 0xff
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e664a: div esi
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5e664c: mov edx, dword ptr [esp + 0x48]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e6650: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e6656: imul edx, ecx
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6659: mov byte ptr [esp + 0x2c], al
        R.eax = (0x51eb851f) | 0; // 5e665d: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6662: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6664: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6667: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6669: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e666c: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e666e: mov eax, 0x51eb851f
        R.edi = ((R.edx >>> 0)) | 0; // 5e6673: mov edi, edx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e6675: mov edx, dword ptr [esp + 0x38]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e6679: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e667f: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6682: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6684: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6687: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6689: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e668c: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e668e: mov eax, 0x51eb851f
        R.esi = ((R.edx >>> 0)) | 0; // 5e6693: mov esi, edx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e6695: mov edx, dword ptr [esp + 0x2c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e6699: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e669f: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e66a2: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e66a4: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5e66a7: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e66a9: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e66ac: add edx, ecx
        R.sub((R.edx >>> 0), 0xff, 32); // 5e66ae: cmp edx, 0xff
        if (R.cL) { pc = 0x5e66bb; continue; } // 5e66b4: jl 0x5e66bb
        pc = 0x5e66b6; continue;
      case 0x5e66b6:
        R.edx = (0xff) | 0; // 5e66b6: mov edx, 0xff
        pc = 0x5e66bb; continue;
      case 0x5e66bb:
        R.sub((R.esi >>> 0), 0xff, 32); // 5e66bb: cmp esi, 0xff
        R.ecx = ((R.esi >>> 0)) | 0; // 5e66c1: mov ecx, esi
        if (R.cL) { pc = 0x5e66ca; continue; } // 5e66c3: jl 0x5e66ca
        pc = 0x5e66c5; continue;
      case 0x5e66c5:
        R.ecx = (0xff) | 0; // 5e66c5: mov ecx, 0xff
        pc = 0x5e66ca; continue;
      case 0x5e66ca:
        R.sub((R.edi >>> 0), 0xff, 32); // 5e66ca: cmp edi, 0xff
        R.eax = ((R.edi >>> 0)) | 0; // 5e66d0: mov eax, edi
        if (R.cL) { pc = 0x5e66d9; continue; } // 5e66d2: jl 0x5e66d9
        pc = 0x5e66d4; continue;
      case 0x5e66d4:
        R.eax = (0xff) | 0; // 5e66d4: mov eax, 0xff
        pc = 0x5e66d9; continue;
      case 0x5e66d9:
        R.sub((R.ebp >>> 0), 0x7e0, 32); // 5e66d9: cmp ebp, 0x7e0
        if (!R.zf) { pc = 0x5e66fb; continue; } // 5e66df: jne 0x5e66fb
        pc = 0x5e66e1; continue;
      case 0x5e66e1:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e66e1: and al, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e66e3: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e66e7: movzx cx, cl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e66eb: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e66ee: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e66f4: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e66f6: shl eax, 3
        pc = 0x5e6716; continue; // 5e66f9: jmp 0x5e6716
      case 0x5e66fb:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e66fb: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e66ff: movzx cx, cl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e6703: and eax, 0xfff8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e6708: and ecx, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e670e: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e6711: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e6713: shl eax, 2
        pc = 0x5e6716; continue;
      case 0x5e6716:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e6716: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6719: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e671d: or eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e671f: mov dword ptr [esp + 0x10], eax
        pc = 0x5e6723; continue;
      case 0x5e6723:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e6723: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e6727: test eax, eax
        if (R.zf) { pc = 0x5e673b; continue; } // 5e6729: je 0x5e673b
        pc = 0x5e672b; continue;
      case 0x5e672b:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e672b: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e672f: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5e6733: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e6737: mov dword ptr [esp + 0x10], eax
        pc = 0x5e673b; continue;
      case 0x5e673b:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e673b: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e673f: mov edx, dword ptr [esp + 0x30]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e6743: mov ebp, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 5e6747: push eax
        R.push(0x2); // 5e6748: push 2
        R.push((R.ebx >>> 0)); // 5e674a: push ebx
        R.edi = (((R.edx + R.ebx) | 0)) | 0; // 5e674b: lea edi, [edx + ebx]
        R.push((R.ebp >>> 0)); // 5e674e: push ebp
        R.push((R.ebx >>> 0)); // 5e674f: push ebx
        R.push((R.edi >>> 0)); // 5e6750: push edi
        R.call(0x5e3730, { n: 0, thisEcx: false, calleeClean: false }); // 5e6751: call 0x5e3730
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e6756: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e675a: mov edx, dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 5e675e: push edx
        R.push(0x2); // 5e675f: push 2
        R.esi = (((R.ecx + R.ebp) | 0)) | 0; // 5e6761: lea esi, [ecx + ebp]
        R.push((R.esi >>> 0)); // 5e6764: push esi
        R.push((R.edi >>> 0)); // 5e6765: push edi
        R.push((R.ebx >>> 0)); // 5e6766: push ebx
        R.push((R.edi >>> 0)); // 5e6767: push edi
        R.call(0x5e3730, { n: 0, thisEcx: false, calleeClean: false }); // 5e6768: call 0x5e3730
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e676d: mov eax, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 5e6771: mov ecx, dword ptr [esp + 0x60]
        R.edi = (((R.ebx + 0x1) | 0)) | 0; // 5e6775: lea edi, [ebx + 1]
        R.push((R.eax >>> 0)); // 5e6778: push eax
        R.push(0x2); // 5e6779: push 2
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5e677b: add ecx, edi
        R.push((R.esi >>> 0)); // 5e677d: push esi
        R.push((R.ecx >>> 0)); // 5e677e: push ecx
        R.push((R.esi >>> 0)); // 5e677f: push esi
        R.push((R.ebp >>> 0)); // 5e6780: push ebp
        R.call(0x5e3730, { n: 18, thisEcx: false, calleeClean: false }); // 5e6781: call 0x5e3730
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5e6786: mov edx, dword ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 5e678a: add esp, 0x48
        R.push((R.edx >>> 0)); // 5e678d: push edx
        R.push(0x2); // 5e678e: push 2
        R.push((R.edi >>> 0)); // 5e6790: push edi
        R.push((R.ebp >>> 0)); // 5e6791: push ebp
        R.push((R.esi >>> 0)); // 5e6792: push esi
        R.push((R.ebp >>> 0)); // 5e6793: push ebp
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e6794: call 0x5e3730
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e6799: mov esi, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e679d: mov eax, dword ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e67a1: add esp, 0x18
        R.esi = (R.add((R.esi >>> 0), 0x42, 32)) | 0; // 5e67a4: add esi, 0x42
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5e67a7: dec ebx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5e67a8: inc ebp
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e67a9: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5e67aa: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 5e67ae: mov dword ptr [esp + 0x10], ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5e67b2: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e67b6: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x5e6474; continue; } // 5e67ba: jne 0x5e6474
        pc = 0x5e67c0; continue;
      case 0x5e67c0:
        R.ebp = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e67c0: mov ebp, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5e67c7: mov edi, dword ptr [esp + 0xd8]
        pc = 0x5e67ce; continue;
      case 0x5e67ce:
        R.logic(R.m.u32(((R.esp + 0xe8) | 0) >>> 0) & 0x1000000, 32); // 5e67ce: test dword ptr [esp + 0xe8], 0x1000000
        if (R.zf) { pc = 0x5e6d3f; continue; } // 5e67d9: je 0x5e6d3f
        pc = 0x5e67df; continue;
      case 0x5e67df:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e67df: mov ecx, dword ptr [esp + 0xec]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5e67e6: test cx, cx
        if (!R.zf) { pc = 0x5e67f1; continue; } // 5e67e9: jne 0x5e67f1
        pc = 0x5e67eb; continue;
      case 0x5e67eb:
        R.ecx = (R.m.u32(((0xaebe04) | 0) >>> 0)) | 0; // 5e67eb: mov ecx, dword ptr [0xaebe04]
        pc = 0x5e67f1; continue;
      case 0x5e67f1:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e67f1: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e67f6: test eax, eax
        if (R.zf) { pc = 0x5e6a8d; continue; } // 5e67f8: je 0x5e6a8d
        pc = 0x5e67fe; continue;
      case 0x5e67fe:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5e67fe: mov dword ptr [esp + 0x14], 0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5e6806: xor ecx, ecx
        pc = 0x5e6cfd; continue; // 5e6808: jmp 0x5e6cfd
      case 0x5e680d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 5e680d: test al, 0x80
        if (R.zf) { pc = 0x5e698d; continue; } // 5e680f: je 0x5e698d
        pc = 0x5e6815; continue;
      case 0x5e6815:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e6815: mov ecx, dword ptr [esp + 0xec]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5e681c: test cx, cx
        if (!R.zf) { pc = 0x5e6827; continue; } // 5e681f: jne 0x5e6827
        pc = 0x5e6821; continue;
      case 0x5e6821:
        R.ecx = (R.m.u32(((0xaebe04) | 0) >>> 0)) | 0; // 5e6821: mov ecx, dword ptr [0xaebe04]
        pc = 0x5e6827; continue;
      case 0x5e6827:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e6827: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e682c: test eax, eax
        if (R.zf) { pc = 0x5e6837; continue; } // 5e682e: je 0x5e6837
        pc = 0x5e6830; continue;
      case 0x5e6830:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e6830: xor eax, eax
        pc = 0x5e695e; continue; // 5e6832: jmp 0x5e695e
      case 0x5e6837:
        R.edx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e6837: mov edx, dword ptr [0xae3168]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e683d: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6843: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e6845: and eax, edx
        R.esi = (((R.edx + 0x1) | 0)) | 0; // 5e6847: lea esi, [edx + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e684a: shl eax, 8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e684d: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e684f: div esi
        R.esi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e6851: mov esi, dword ptr [0xae316c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6857: xor edx, edx
        R.edi = (((R.esi + 0x1) | 0)) | 0; // 5e6859: lea edi, [esi + 1]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e685c: mov byte ptr [esp + 0x24], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6860: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e6862: and eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6864: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e6867: div edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6869: xor edx, edx
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e686b: mov byte ptr [esp + 0x28], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e686f: mov eax, ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e6871: mov ecx, dword ptr [0xae3170]
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e6877: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6879: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e687c: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e687d: div ecx
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e687f: mov byte ptr [esp + 0x2c], al
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e6883: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e6887: and eax, 0xff
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5e688c: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e688f: lea ecx, [eax + eax*8]
        R.eax = (0x51eb851f) | 0; // 5e6892: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e6897: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6899: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e689b: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e689e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e68a0: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e68a3: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e68a5: mov eax, dword ptr [esp + 0x28]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e68a9: and eax, 0xff
        R.ebp = ((R.edx >>> 0)) | 0; // 5e68ae: mov ebp, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5e68b0: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e68b3: lea ecx, [eax + eax*8]
        R.eax = (0x51eb851f) | 0; // 5e68b6: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e68bb: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e68bd: imul ecx
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e68bf: mov eax, dword ptr [esp + 0x2c]
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e68c3: sar edx, 5
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e68c6: and eax, 0xff
        R.ecx = ((R.edx >>> 0)) | 0; // 5e68cb: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e68cd: shr ecx, 0x1f
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5e68d0: lea eax, [eax + eax*4]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e68d3: add edx, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 5e68d5: mov edi, edx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5e68d7: lea ecx, [eax + eax*8]
        R.eax = (0x51eb851f) | 0; // 5e68da: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e68df: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e68e1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e68e3: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e68e6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e68e8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e68eb: add edx, eax
        R.sub((R.edx >>> 0), 0xff, 32); // 5e68ed: cmp edx, 0xff
        if (R.cL) { pc = 0x5e68fa; continue; } // 5e68f3: jl 0x5e68fa
        pc = 0x5e68f5; continue;
      case 0x5e68f5:
        R.edx = (0xff) | 0; // 5e68f5: mov edx, 0xff
        pc = 0x5e68fa; continue;
      case 0x5e68fa:
        R.sub((R.edi >>> 0), 0xff, 32); // 5e68fa: cmp edi, 0xff
        R.ecx = ((R.edi >>> 0)) | 0; // 5e6900: mov ecx, edi
        if (R.cL) { pc = 0x5e6909; continue; } // 5e6902: jl 0x5e6909
        pc = 0x5e6904; continue;
      case 0x5e6904:
        R.ecx = (0xff) | 0; // 5e6904: mov ecx, 0xff
        pc = 0x5e6909; continue;
      case 0x5e6909:
        R.sub((R.ebp >>> 0), 0xff, 32); // 5e6909: cmp ebp, 0xff
        R.eax = ((R.ebp >>> 0)) | 0; // 5e690f: mov eax, ebp
        if (R.cL) { pc = 0x5e6918; continue; } // 5e6911: jl 0x5e6918
        pc = 0x5e6913; continue;
      case 0x5e6913:
        R.eax = (0xff) | 0; // 5e6913: mov eax, 0xff
        pc = 0x5e6918; continue;
      case 0x5e6918:
        R.sub((R.esi >>> 0), 0x7e0, 32); // 5e6918: cmp esi, 0x7e0
        if (!R.zf) { pc = 0x5e693a; continue; } // 5e691e: jne 0x5e693a
        pc = 0x5e6920; continue;
      case 0x5e6920:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e6920: and al, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6922: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6926: movzx cx, cl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e692a: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e692d: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e6933: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e6935: shl eax, 3
        pc = 0x5e6955; continue; // 5e6938: jmp 0x5e6955
      case 0x5e693a:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e693a: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e693e: movzx cx, cl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e6942: and eax, 0xfff8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e6947: and ecx, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e694d: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e6950: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e6952: shl eax, 2
        pc = 0x5e6955; continue;
      case 0x5e6955:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e6955: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6958: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e695c: or eax, edx
        pc = 0x5e695e; continue;
      case 0x5e695e:
        R.ebp = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e695e: mov ebp, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5e6965: mov edi, dword ptr [esp + 0xd8]
        R.push((R.eax >>> 0)); // 5e696c: push eax
        R.eax = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e696d: mov eax, dword ptr [esp + 0xe8]
        R.push(0x1); // 5e6974: push 1
        R.ecx = (((R.ebp + -0x2) | 0)) | 0; // 5e6976: lea ecx, [ebp - 2]
        R.push((R.eax >>> 0)); // 5e6979: push eax
        R.push((R.ecx >>> 0)); // 5e697a: push ecx
        R.edx = (((R.edi + 0x2) | 0)) | 0; // 5e697b: lea edx, [edi + 2]
        R.push((R.eax >>> 0)); // 5e697e: push eax
        R.push((R.edx >>> 0)); // 5e697f: push edx
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e6980: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e6985: add esp, 0x18
        pc = 0x5e67ce; continue; // 5e6988: jmp 0x5e67ce
      case 0x5e698d:
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 5e698d: test ah, 4
        if (R.zf) { pc = 0x5e67c0; continue; } // 5e6990: je 0x5e67c0
        pc = 0x5e6996; continue;
      case 0x5e6996:
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5e6996: test ah, 0x40
        if (R.zf) { pc = 0x5e6a22; continue; } // 5e6999: je 0x5e6a22
        pc = 0x5e699f; continue;
      case 0x5e699f:
        R.logic(((R.eax >>> 8) & 0xff) & 0x80, 8); // 5e699f: test ah, 0x80
        if (R.zf) { pc = 0x5e69ad; continue; } // 5e69a2: je 0x5e69ad
        pc = 0x5e69a4; continue;
      case 0x5e69a4:
        R.eax = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e69a4: mov eax, dword ptr [esp + 0xdc]
        pc = 0x5e69c4; continue; // 5e69ab: jmp 0x5e69c4
      case 0x5e69ad:
        R.eax = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e69ad: mov eax, dword ptr [esp + 0xe4]
        R.ecx = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e69b4: mov ecx, dword ptr [esp + 0xdc]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e69bb: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5e69bd: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e69be: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e69c0: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e69c2: add eax, ecx
        pc = 0x5e69c4; continue;
      case 0x5e69c4:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e69c4: mov ecx, dword ptr [esp + 0xe8]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x20, 8); // 5e69cb: test ch, 0x20
        if (R.zf) { pc = 0x5e69f9; continue; } // 5e69ce: je 0x5e69f9
        pc = 0x5e69d0; continue;
      case 0x5e69d0:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e69d0: mov ecx, dword ptr [esp + 0xec]
        R.ebp = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e69d7: mov ebp, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5e69de: mov edi, dword ptr [esp + 0xd8]
        R.push((R.ecx >>> 0)); // 5e69e5: push ecx
        R.push(0x1); // 5e69e6: push 1
        R.push((R.eax >>> 0)); // 5e69e8: push eax
        R.push((R.ebp >>> 0)); // 5e69e9: push ebp
        R.push((R.eax >>> 0)); // 5e69ea: push eax
        R.push((R.edi >>> 0)); // 5e69eb: push edi
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e69ec: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e69f1: add esp, 0x18
        pc = 0x5e67ce; continue; // 5e69f4: jmp 0x5e67ce
      case 0x5e69f9:
        R.edx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e69f9: mov edx, dword ptr [esp + 0xec]
        R.ebp = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e6a00: mov ebp, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5e6a07: mov edi, dword ptr [esp + 0xd8]
        R.push((R.edx >>> 0)); // 5e6a0e: push edx
        R.push(0x2); // 5e6a0f: push 2
        R.push((R.eax >>> 0)); // 5e6a11: push eax
        R.push((R.ebp >>> 0)); // 5e6a12: push ebp
        R.push((R.eax >>> 0)); // 5e6a13: push eax
        R.push((R.edi >>> 0)); // 5e6a14: push edi
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e6a15: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e6a1a: add esp, 0x18
        pc = 0x5e67ce; continue; // 5e6a1d: jmp 0x5e67ce
      case 0x5e6a22:
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 5e6a22: test ah, 0x20
        R.eax = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e6a25: mov eax, dword ptr [esp + 0xec]
        R.push((R.eax >>> 0)); // 5e6a2c: push eax
        if (R.zf) { pc = 0x5e6a5e; continue; } // 5e6a2d: je 0x5e6a5e
        pc = 0x5e6a2f; continue;
      case 0x5e6a2f:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e6a2f: mov ecx, dword ptr [esp + 0xe8]
        R.ebp = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e6a36: mov ebp, dword ptr [esp + 0xe4]
        R.edx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e6a3d: mov edx, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e6a44: mov edi, dword ptr [esp + 0xdc]
        R.push(0x1); // 5e6a4b: push 1
        R.push((R.ecx >>> 0)); // 5e6a4d: push ecx
        R.push((R.ebp >>> 0)); // 5e6a4e: push ebp
        R.push((R.edx >>> 0)); // 5e6a4f: push edx
        R.push((R.edi >>> 0)); // 5e6a50: push edi
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e6a51: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e6a56: add esp, 0x18
        pc = 0x5e67ce; continue; // 5e6a59: jmp 0x5e67ce
      case 0x5e6a5e:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e6a5e: mov ecx, dword ptr [esp + 0xe8]
        R.ebp = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e6a65: mov ebp, dword ptr [esp + 0xe4]
        R.edx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e6a6c: mov edx, dword ptr [esp + 0xe0]
        R.edi = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e6a73: mov edi, dword ptr [esp + 0xdc]
        R.push(0x2); // 5e6a7a: push 2
        R.push((R.ecx >>> 0)); // 5e6a7c: push ecx
        R.push((R.ebp >>> 0)); // 5e6a7d: push ebp
        R.push((R.edx >>> 0)); // 5e6a7e: push edx
        R.push((R.edi >>> 0)); // 5e6a7f: push edi
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e6a80: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e6a85: add esp, 0x18
        pc = 0x5e67ce; continue; // 5e6a88: jmp 0x5e67ce
      case 0x5e6a8d:
        R.esi = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e6a8d: mov esi, dword ptr [0xae3168]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e6a93: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6a99: mov eax, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6a9b: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e6a9d: and eax, esi
        R.ebx = (((R.esi + 0x1) | 0)) | 0; // 5e6a9f: lea ebx, [esi + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6aa2: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e6aa5: div ebx
        R.edx = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e6aa7: mov edx, dword ptr [0xae316c]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 5e6aad: mov dword ptr [esp + 0x38], ebx
        R.ebx = (((R.edx + 0x1) | 0)) | 0; // 5e6ab1: lea ebx, [edx + 1]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6ab4: mov byte ptr [esp + 0x24], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6ab8: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e6aba: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6abc: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6abe: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e6ac1: div ebx
        R.edx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e6ac3: mov edx, dword ptr [0xae3170]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6ac9: mov byte ptr [esp + 0x28], al
        R.eax = (((R.edx + 0x1) | 0)) | 0; // 5e6acd: lea eax, [edx + 1]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5e6ad0: mov dword ptr [esp + 0x18], eax
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6ad4: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e6ad6: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6ad8: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6ada: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(R.m.u32(((R.esp + 0x18) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e6add: div dword ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6ae1: mov byte ptr [esp + 0x2c], al
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e6ae5: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e6ae9: and eax, 0xff
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6aee: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e6af0: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6af3: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 5e6af5: lea ecx, [eax + ecx*4]
        R.eax = (0x51eb851f) | 0; // 5e6af8: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6afd: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6aff: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6b02: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6b04: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6b07: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e6b09: mov eax, dword ptr [esp + 0x28]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e6b0d: and eax, 0xff
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5e6b12: mov dword ptr [esp + 0x14], edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6b16: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e6b18: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6b1b: add ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 5e6b1d: lea edx, [eax + ecx*4]
        R.eax = (0x51eb851f) | 0; // 5e6b20: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6b25: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6b27: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6b2a: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6b2c: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6b2f: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e6b31: mov eax, dword ptr [esp + 0x2c]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e6b35: and eax, 0xff
        R.ecx = ((R.edx >>> 0)) | 0; // 5e6b3a: mov ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 5e6b3c: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 5e6b3e: shl edx, 5
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6b41: add edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 5e6b43: lea edx, [eax + edx*4]
        R.eax = (0x51eb851f) | 0; // 5e6b46: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6b4b: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6b4d: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6b50: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6b52: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6b55: add edx, eax
        R.sub((R.edx >>> 0), 0xff, 32); // 5e6b57: cmp edx, 0xff
        if (R.cL) { pc = 0x5e6b64; continue; } // 5e6b5d: jl 0x5e6b64
        pc = 0x5e6b5f; continue;
      case 0x5e6b5f:
        R.edx = (0xff) | 0; // 5e6b5f: mov edx, 0xff
        pc = 0x5e6b64; continue;
      case 0x5e6b64:
        R.sub((R.ecx >>> 0), 0xff, 32); // 5e6b64: cmp ecx, 0xff
        if (R.cL) { pc = 0x5e6b71; continue; } // 5e6b6a: jl 0x5e6b71
        pc = 0x5e6b6c; continue;
      case 0x5e6b6c:
        R.ecx = (0xff) | 0; // 5e6b6c: mov ecx, 0xff
        pc = 0x5e6b71; continue;
      case 0x5e6b71:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e6b71: mov eax, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), 0xff, 32); // 5e6b75: cmp eax, 0xff
        if (R.cL) { pc = 0x5e6b81; continue; } // 5e6b7a: jl 0x5e6b81
        pc = 0x5e6b7c; continue;
      case 0x5e6b7c:
        R.eax = (0xff) | 0; // 5e6b7c: mov eax, 0xff
        pc = 0x5e6b81; continue;
      case 0x5e6b81:
        R.sub(R.m.u32(((0xae316c) | 0) >>> 0), 0x7e0, 32); // 5e6b81: cmp dword ptr [0xae316c], 0x7e0
        if (!R.zf) { pc = 0x5e6ba7; continue; } // 5e6b8b: jne 0x5e6ba7
        pc = 0x5e6b8d; continue;
      case 0x5e6b8d:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e6b8d: and al, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6b8f: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6b93: movzx cx, cl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e6b97: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e6b9a: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e6ba0: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e6ba2: shl eax, 3
        pc = 0x5e6bc2; continue; // 5e6ba5: jmp 0x5e6bc2
      case 0x5e6ba7:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6ba7: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6bab: movzx cx, cl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e6baf: and eax, 0xfff8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e6bb4: and ecx, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e6bba: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e6bbd: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e6bbf: shl eax, 2
        pc = 0x5e6bc2; continue;
      case 0x5e6bc2:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 5e6bc2: mov ecx, dword ptr [esp + 0xec]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e6bc9: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6bcc: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e6bd0: or eax, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e6bd2: and ecx, 0xffff
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e6bd8: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6bdc: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e6bde: and eax, esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6be0: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6be2: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(R.m.u32(((R.esp + 0x38) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e6be5: div dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e6be9: mov edx, dword ptr [0xae316c]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6bef: mov byte ptr [esp + 0x24], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6bf3: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e6bf5: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6bf7: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6bf9: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e6bfc: div ebx
        R.edx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e6bfe: mov edx, dword ptr [0xae3170]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6c04: mov byte ptr [esp + 0x28], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6c08: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e6c0a: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e6c0c: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e6c0e: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(R.m.u32(((R.esp + 0x18) | 0) >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e6c11: div dword ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6c15: mov byte ptr [esp + 0x2c], al
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e6c19: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e6c1d: and eax, 0xff
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6c22: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e6c24: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6c27: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 5e6c29: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e6c2e: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6c30: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6c32: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6c35: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6c37: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6c3a: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e6c3c: mov eax, dword ptr [esp + 0x28]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e6c40: and eax, 0xff
        R.ebx = ((R.edx >>> 0)) | 0; // 5e6c45: mov ebx, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6c47: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e6c49: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6c4c: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 5e6c4e: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e6c53: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6c55: imul ecx
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e6c57: mov eax, dword ptr [esp + 0x2c]
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6c5b: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5e6c5e: mov ecx, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e6c60: and eax, 0xff
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e6c65: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6c68: add edx, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6c6a: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e6c6c: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6c6f: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 5e6c71: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e6c76: shl ecx, 1
        R.esi = ((R.edx >>> 0)) | 0; // 5e6c78: mov esi, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e6c7a: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e6c7c: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e6c7f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e6c81: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e6c84: add edx, eax
        R.sub((R.edx >>> 0), 0xff, 32); // 5e6c86: cmp edx, 0xff
        if (R.cL) { pc = 0x5e6c93; continue; } // 5e6c8c: jl 0x5e6c93
        pc = 0x5e6c8e; continue;
      case 0x5e6c8e:
        R.edx = (0xff) | 0; // 5e6c8e: mov edx, 0xff
        pc = 0x5e6c93; continue;
      case 0x5e6c93:
        R.sub((R.esi >>> 0), 0xff, 32); // 5e6c93: cmp esi, 0xff
        R.ecx = ((R.esi >>> 0)) | 0; // 5e6c99: mov ecx, esi
        if (R.cL) { pc = 0x5e6ca2; continue; } // 5e6c9b: jl 0x5e6ca2
        pc = 0x5e6c9d; continue;
      case 0x5e6c9d:
        R.ecx = (0xff) | 0; // 5e6c9d: mov ecx, 0xff
        pc = 0x5e6ca2; continue;
      case 0x5e6ca2:
        R.sub((R.ebx >>> 0), 0xff, 32); // 5e6ca2: cmp ebx, 0xff
        R.eax = ((R.ebx >>> 0)) | 0; // 5e6ca8: mov eax, ebx
        if (R.cL) { pc = 0x5e6cb1; continue; } // 5e6caa: jl 0x5e6cb1
        pc = 0x5e6cac; continue;
      case 0x5e6cac:
        R.eax = (0xff) | 0; // 5e6cac: mov eax, 0xff
        pc = 0x5e6cb1; continue;
      case 0x5e6cb1:
        R.sub(R.m.u32(((0xae316c) | 0) >>> 0), 0x7e0, 32); // 5e6cb1: cmp dword ptr [0xae316c], 0x7e0
        if (!R.zf) { pc = 0x5e6cd7; continue; } // 5e6cbb: jne 0x5e6cd7
        pc = 0x5e6cbd; continue;
      case 0x5e6cbd:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e6cbd: and al, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6cbf: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6cc3: movzx cx, cl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e6cc7: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e6cca: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e6cd0: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e6cd2: shl eax, 3
        pc = 0x5e6cf2; continue; // 5e6cd5: jmp 0x5e6cf2
      case 0x5e6cd7:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6cd7: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6cdb: movzx cx, cl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e6cdf: and eax, 0xfff8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e6ce4: and ecx, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e6cea: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e6ced: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e6cef: shl eax, 2
        pc = 0x5e6cf2; continue;
      case 0x5e6cf2:
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e6cf2: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e6cf5: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e6cf9: or eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6cfb: mov ecx, eax
        pc = 0x5e6cfd; continue;
      case 0x5e6cfd:
        R.eax = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 5e6cfd: mov eax, dword ptr [esp + 0xe4]
        R.ebx = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e6d04: mov ebx, dword ptr [esp + 0xdc]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e6d0b: sub eax, ebx
        R.push((R.ecx >>> 0)); // 5e6d0d: push ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5e6d0e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e6d0f: sub eax, edx
        R.push(0x2); // 5e6d11: push 2
        R.esi = ((R.eax >>> 0)) | 0; // 5e6d13: mov esi, eax
        R.eax = (((R.edi + 0x2) | 0)) | 0; // 5e6d15: lea eax, [edi + 2]
        R.esi = (R.sar((R.esi >>> 0), 0x1, 32)) | 0; // 5e6d18: sar esi, 1
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e6d1a: add esi, ebx
        R.ebx = (((R.ebp + -0x2) | 0)) | 0; // 5e6d1c: lea ebx, [ebp - 2]
        R.push((R.esi >>> 0)); // 5e6d1f: push esi
        R.push((R.ebx >>> 0)); // 5e6d20: push ebx
        R.push((R.esi >>> 0)); // 5e6d21: push esi
        R.push((R.eax >>> 0)); // 5e6d22: push eax
        R.call(0x5e3730, { n: 0, thisEcx: false, calleeClean: false }); // 5e6d23: call 0x5e3730
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e6d28: mov eax, dword ptr [esp + 0x2c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e6d2c: inc esi
        R.push((R.eax >>> 0)); // 5e6d2d: push eax
        R.push(0x2); // 5e6d2e: push 2
        R.push((R.esi >>> 0)); // 5e6d30: push esi
        R.push((R.ebx >>> 0)); // 5e6d31: push ebx
        R.eax = (((R.edi + 0x2) | 0)) | 0; // 5e6d32: lea eax, [edi + 2]
        R.push((R.esi >>> 0)); // 5e6d35: push esi
        R.push((R.eax >>> 0)); // 5e6d36: push eax
        R.call(0x5e3730, { n: 12, thisEcx: false, calleeClean: false }); // 5e6d37: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5e6d3c: add esp, 0x30
        pc = 0x5e6d3f; continue;
      case 0x5e6d3f:
        R.eax = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5e6d3f: mov eax, dword ptr [esp + 0xe8]
        R.esi = (R.pop()) | 0; // 5e6d46: pop esi
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 5e6d47: test ah, 8
        R.ebx = (R.pop()) | 0; // 5e6d4a: pop ebx
        if (R.zf) { pc = 0x5e6d75; continue; } // 5e6d4b: je 0x5e6d75
        pc = 0x5e6d4d; continue;
      case 0x5e6d4d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e6d4d: mov cx, word ptr [0xaebdec]
        R.edx = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e6d54: mov edx, dword ptr [esp + 0xdc]
        R.eax = (R.m.u32(((R.esp + 0xd4) | 0) >>> 0)) | 0; // 5e6d5b: mov eax, dword ptr [esp + 0xd4]
        R.push((R.ecx >>> 0)); // 5e6d62: push ecx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e6d63: inc edx
        R.push(0x2); // 5e6d64: push 2
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5e6d66: inc ebp
        R.push((R.edx >>> 0)); // 5e6d67: push edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e6d68: dec eax
        R.push((R.ebp >>> 0)); // 5e6d69: push ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5e6d6a: dec edi
        R.push((R.eax >>> 0)); // 5e6d6b: push eax
        R.push((R.edi >>> 0)); // 5e6d6c: push edi
        R.call(0x5e3b50, { n: 6, thisEcx: false, calleeClean: false }); // 5e6d6d: call 0x5e3b50
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e6d72: add esp, 0x18
        pc = 0x5e6d75; continue;
      case 0x5e6d75:
        R.edi = (R.pop()) | 0; // 5e6d75: pop edi
        R.ebp = (R.pop()) | 0; // 5e6d76: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc4, 32)) | 0; // 5e6d77: add esp, 0xc4
        return R.ret(0); // 5e6d7d: ret 
      default: throw new Error(`f_5e5df0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
