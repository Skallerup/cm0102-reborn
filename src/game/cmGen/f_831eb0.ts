// 0x831eb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 5e8290=6, 6699d0=1, 66f4e0=0, 796fd0=2tc, 90d130=0, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_831eb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x831eb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x831eb0:
        R.eax = (0) | 0; // 831eb0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 831eb6: push -1
        R.push(0x961a4e); // 831eb8: push 0x961a4e
        R.push((R.eax >>> 0)); // 831ebd: push eax
        /* fs */ // 831ebe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 831ec5: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 831ecb: push ebx
        R.push((R.ebp >>> 0)); // 831ecc: push ebp
        R.push((R.esi >>> 0)); // 831ecd: push esi
        R.esi = (R.m.u32(((R.esp + 0x42c) | 0) >>> 0)) | 0; // 831ece: mov esi, dword ptr [esp + 0x42c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 831ed5: xor ebp, ebp
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 831ed7: cmp esi, ebp
        if (!R.zf) { pc = 0x831f3e; continue; } // 831ed9: jne 0x831f3e
        pc = 0x831edb; continue;
      case 0x831edb:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 831edb: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 831edf: lea ecx, [esp + 0x21c]
        R.push((R.eax >>> 0)); // 831ee6: push eax
        R.push((R.ecx >>> 0)); // 831ee7: push ecx
        R.push((R.ebp >>> 0)); // 831ee8: push ebp
        R.push((R.ebp >>> 0)); // 831ee9: push ebp
        R.push(0xa801dc); // 831eea: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 831eef: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 831ef4: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 831ef7: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 831efb: lea eax, [esp + 0x21c]
        R.push(0x30d6); // 831f02: push 0x30d6
        R.push((R.edx >>> 0)); // 831f07: push edx
        R.push((R.eax >>> 0)); // 831f08: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 831f09: call 0x90d130
        R.push((R.eax >>> 0)); // 831f0e: push eax
        R.push(0x9870e8); // 831f0f: push 0x9870e8
        R.push(0xae24d0); // 831f14: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 831f19: call 0x944c9f
        R.push((R.ebp >>> 0)); // 831f1e: push ebp
        R.push(0xae24d0); // 831f1f: push 0xae24d0
        R.push(0x9870e0); // 831f24: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 831f29: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 831f2e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 831f31: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831f37: xor eax, eax
        pc = 0x8320db; continue; // 831f39: jmp 0x8320db
      case 0x831f3e:
        R.ebx = (0x1) | 0; // 831f3e: mov ebx, 1
        R.eax = (0x5) | 0; // 831f43: mov eax, 5
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 831f48: mov word ptr [esi + 0x32], bx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831f4c: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 831f53: mov word ptr [esi + 0x35], cx
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, 0x6); // 831f57: mov byte ptr [esi + 0x34], 6
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 831f5b: mov word ptr [esi + 0x37], ax
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 831f5f: mov word ptr [esi + 0x41], bx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831f63: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 831f6a: mov word ptr [esi + 0x46], ax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 831f6e: mov eax, dword ptr [esi + 4]
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831f71: mov word ptr [esi + 0x44], dx
        R.push((R.eax >>> 0)); // 831f75: push eax
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x6); // 831f76: mov byte ptr [esi + 0x43], 6
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 831f7a: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831f7f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 831f82: test eax, eax
        if (R.zf) { pc = 0x8320aa; continue; } // 831f84: je 0x8320aa
        pc = 0x831f8a; continue;
      case 0x831f8a:
        R.push((R.ebx >>> 0)); // 831f8a: push ebx
        R.push(0x4); // 831f8b: push 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 831f8d: mov dword ptr [esi + 0xc], ebx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 831f90: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 831f95: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 831f98: cmp eax, ebp
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 831f9a: mov dword ptr [esi + 0x10], eax
        if (!R.zf) { pc = 0x832034; continue; } // 831f9d: jne 0x832034
        pc = 0x831fa3; continue;
      case 0x831fa3:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 831fa3: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 831faa: lea edx, [esp + 0x31c]
        R.push((R.ecx >>> 0)); // 831fb1: push ecx
        R.push((R.edx >>> 0)); // 831fb2: push edx
        R.push((R.ebp >>> 0)); // 831fb3: push ebp
        R.push((R.ebp >>> 0)); // 831fb4: push ebp
        R.push(0xa801dc); // 831fb5: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 831fba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 831fbf: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 831fc2: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 831fc9: lea ecx, [esp + 0x31c]
        R.push(0xa81e68); // 831fd0: push 0xa81e68
        R.push(0x30f6); // 831fd5: push 0x30f6
        R.push((R.eax >>> 0)); // 831fda: push eax
        R.push((R.ecx >>> 0)); // 831fdb: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 831fdc: call 0x90d130
        R.push((R.eax >>> 0)); // 831fe1: push eax
        R.push(0x9a8120); // 831fe2: push 0x9a8120
        R.push(0xae24d0); // 831fe7: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 831fec: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 831ff1: add esp, 0x1c
        R.push(0x9a8108); // 831ff4: push 0x9a8108
        R.push(0xae28bc); // 831ff9: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 831ffe: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 832003: add esp, 8
        R.push(0xae24d0); // 832006: push 0xae24d0
        R.push(0x9a7ff8); // 83200b: push 0x9a7ff8
        R.push(0xae26c4); // 832010: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 832015: call 0x66f4e0
        R.push((R.ebp >>> 0)); // 83201a: push ebp
        R.push(0xae26c4); // 83201b: push 0xae26c4
        R.push(0xae28bc); // 832020: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 832025: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83202a: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83202d: xor eax, eax
        pc = 0x8320db; continue; // 83202f: jmp 0x8320db
      case 0x832034:
        R.push(0xf6); // 832034: push 0xf6
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 832039: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83203e: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 832041: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 832045: cmp eax, ebp
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 832047: mov dword ptr [esp + 0x424], ebp
        if (R.zf) { pc = 0x832096; continue; } // 83204e: je 0x832096
        pc = 0x832050; continue;
      case 0x832050:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 832050: mov dx, word ptr [0xae2c92]
        R.push((R.edi >>> 0)); // 832057: push edi
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 832058: mov word ptr [esp + 0x10], dx
        R.edx = (R.m.u32(((0x9cf7cc) | 0) >>> 0)) | 0; // 83205d: mov edx, dword ptr [0x9cf7cc]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 832063: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 832066: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 832069: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 83206f: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 832072: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 832074: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 832078: add ecx, edi
        R.push((R.ecx >>> 0)); // 83207a: push ecx
        R.push((R.edx >>> 0)); // 83207b: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 83207c: mov ecx, eax
        R.call(0x796fd0, { n: 2, thisEcx: true, calleeClean: true }); // 83207e: call 0x796fd0
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 832083: mov ecx, dword ptr [esi + 0x10]
        R.edi = (R.pop()) | 0; // 832086: pop edi
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0xffffffff); // 832087: mov dword ptr [esp + 0x424], 0xffffffff
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 832092: mov dword ptr [ecx], eax
        pc = 0x8320b0; continue; // 832094: jmp 0x8320b0
      case 0x832096:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 832096: mov ecx, dword ptr [esi + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 832099: xor eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0xffffffff); // 83209b: mov dword ptr [esp + 0x424], 0xffffffff
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 8320a6: mov dword ptr [ecx], eax
        pc = 0x8320b0; continue; // 8320a8: jmp 0x8320b0
      case 0x8320aa:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 8320aa: mov dword ptr [esi + 0xc], ebp
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 8320ad: mov dword ptr [esi + 0x10], ebp
        pc = 0x8320b0; continue;
      case 0x8320b0:
        R.push(0xffffffff); // 8320b0: push -1
        R.push(0x7d1); // 8320b2: push 0x7d1
        R.push(0x6); // 8320b7: push 6
        R.push(0x15); // 8320b9: push 0x15
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8320bb: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 8320bf: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8320c4: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, 0x7d1); // 8320c9: mov word ptr [esi + 0x1b], 0x7d1
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8320cf: mov word ptr [esi + 0x15], dx
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8320d3: mov byte ptr [esi + 0x1d], bl
        R.m.w32(((R.esi + 0x26) | 0) >>> 0, (R.ebp >>> 0)); // 8320d6: mov dword ptr [esi + 0x26], ebp
        R.eax = ((R.ebx >>> 0)) | 0; // 8320d9: mov eax, ebx
        pc = 0x8320db; continue;
      case 0x8320db:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 8320db: mov ecx, dword ptr [esp + 0x41c]
        R.esi = (R.pop()) | 0; // 8320e2: pop esi
        R.ebp = (R.pop()) | 0; // 8320e3: pop ebp
        R.ebx = (R.pop()) | 0; // 8320e4: pop ebx
        /* fs */ // 8320e5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 8320ec: add esp, 0x41c
        return R.ret(0); // 8320f2: ret 
      default: throw new Error(`f_831eb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
