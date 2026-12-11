// 0x401ea0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=262t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_401ea0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x401ea0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x401ea0:
        R.eax = (0) | 0; // 401ea0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 401ea6: push -1
        R.push(0x9534fe); // 401ea8: push 0x9534fe
        R.push((R.eax >>> 0)); // 401ead: push eax
        /* fs */ // 401eae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 401eb5: sub esp, 0x40c
        R.push((R.ebp >>> 0)); // 401ebb: push ebp
        R.push((R.esi >>> 0)); // 401ebc: push esi
        R.push((R.edi >>> 0)); // 401ebd: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 401ebe: mov esi, ecx
        R.push(0x10); // 401ec0: push 0x10
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 401ec2: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 401ec7: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 401ec9: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 401ecc: test ebp, ebp
        if (!R.zf) { pc = 0x401f02; continue; } // 401ece: jne 0x401f02
        pc = 0x401ed0; continue;
      case 0x401ed0:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 401ed0: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 401ed4: lea ecx, [esp + 0x218]
        R.push((R.eax >>> 0)); // 401edb: push eax
        R.push((R.ecx >>> 0)); // 401edc: push ecx
        R.push((R.ebp >>> 0)); // 401edd: push ebp
        R.push((R.ebp >>> 0)); // 401ede: push ebp
        R.push(0x9870f8); // 401edf: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 401ee4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 401ee9: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 401eec: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 401ef0: lea eax, [esp + 0x218]
        R.push(0x2dc); // 401ef7: push 0x2dc
        R.push((R.edx >>> 0)); // 401efc: push edx
        pc = 0x402025; continue; // 401efd: jmp 0x402025
      case 0x401f02:
        R.edi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 401f02: mov edi, dword ptr [esp + 0x428]
        R.push((R.ebx >>> 0)); // 401f09: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 401f0a: mov ecx, ebp
        R.edx = (0x4) | 0; // 401f0c: mov edx, 4
        R.eax = (((R.edi + 0x1) | 0)) | 0; // 401f11: lea eax, [edi + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 401f14: shl eax, 4
        pc = 0x401f17; continue;
      case 0x401f17:
        R.ebx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 401f17: mov ebx, dword ptr [esi + 0xee]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 401f1d: add eax, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 401f20: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 401f23: dec edx
        R.ebx = (R.m.u32(((R.eax + R.ebx + -0x4) | 0) >>> 0)) | 0; // 401f24: mov ebx, dword ptr [eax + ebx - 4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 401f28: mov dword ptr [ecx - 4], ebx
        if (!R.zf) { pc = 0x401f17; continue; } // 401f2b: jne 0x401f17
        pc = 0x401f2d; continue;
      case 0x401f2d:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 401f2d: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 401f2f: lea eax, [esp + 0x14]
        R.push(0x0); // 401f33: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 401f35: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 401f39: push eax
        R.push((R.ecx >>> 0)); // 401f3a: push ecx
        R.push((R.edi >>> 0)); // 401f3b: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 401f3c: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 401f3e: call dword ptr [edx + 0x3c]
        R.push(0xee); // 401f41: push 0xee
        R.ebx = ((R.eax >>> 0)) | 0; // 401f46: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 401f48: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 401f4d: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 401f50: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 401f54: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 401f56: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x401fc0; continue; } // 401f61: je 0x401fc0
        pc = 0x401f63; continue;
      case 0x401f63:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 401f63: mov dx, word ptr [esi + 0xd9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 401f6a: mov cl, byte ptr [esi + 0x51]
        R.push(0x2); // 401f6d: push 2
        R.push(0x0); // 401f6f: push 0
        R.push(0xffffffff); // 401f71: push -1
        R.push((R.edx >>> 0)); // 401f73: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 401f74: mov edx, dword ptr [esp + 0x24]
        R.push(0x0); // 401f78: push 0
        R.push(0x4); // 401f7a: push 4
        R.push((R.ecx >>> 0)); // 401f7c: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 401f7d: mov cx, word ptr [esi + 0x40]
        R.push((R.edx >>> 0)); // 401f81: push edx
        R.push((R.edi >>> 0)); // 401f82: push edi
        R.push((R.ecx >>> 0)); // 401f83: push ecx
        R.edx = (((R.esi + 0xbe) | 0)) | 0; // 401f84: lea edx, [esi + 0xbe]
        R.ecx = (((R.esi + 0xc5) | 0)) | 0; // 401f8a: lea ecx, [esi + 0xc5]
        R.push((R.edx >>> 0)); // 401f90: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 401f91: mov dl, byte ptr [esi + 0xc4]
        R.push((R.ecx >>> 0)); // 401f97: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 401f98: mov cl, byte ptr [esi + 0xc3]
        R.push((R.edx >>> 0)); // 401f9e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 401f9f: mov dl, byte ptr [esi + 0xc2]
        R.push((R.ecx >>> 0)); // 401fa5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 401fa6: mov ecx, dword ptr [esp + 0x48]
        R.push((R.edx >>> 0)); // 401faa: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 401fab: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 401fae: push ecx
        R.push((R.ebx >>> 0)); // 401faf: push ebx
        R.push((R.edx >>> 0)); // 401fb0: push edx
        R.push(0x1); // 401fb1: push 1
        R.push((R.ebp >>> 0)); // 401fb3: push ebp
        R.push(0x4); // 401fb4: push 4
        R.push((R.esi >>> 0)); // 401fb6: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 401fb7: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 401fb9: call 0x68b100
        pc = 0x401fc2; continue; // 401fbe: jmp 0x401fc2
      case 0x401fc0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 401fc0: xor eax, eax
        pc = 0x401fc2; continue;
      case 0x401fc2:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 401fc2: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 401fc5: push ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 401fc6: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 401fd1: mov dword ptr [ecx + edi*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 401fd4: call 0x9452ca
        R.push((R.ebx >>> 0)); // 401fd9: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 401fda: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 401fdf: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 401fe2: add esp, 8
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 401fe5: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.edx + R.edi * 4) | 0)) | 0; // 401fe8: lea eax, [edx + edi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 401feb: test ecx, ecx
        R.ebx = (R.pop()) | 0; // 401fed: pop ebx
        if (!R.zf) { pc = 0x40205d; continue; } // 401fee: jne 0x40205d
        pc = 0x401ff0; continue;
      case 0x401ff0:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 401ff0: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 401ff7: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 401ffe: push eax
        R.push((R.ecx >>> 0)); // 401fff: push ecx
        R.push(0x0); // 402000: push 0
        R.push(0x0); // 402002: push 0
        R.push(0x9870f8); // 402004: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 402009: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40200e: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 402011: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 402018: lea eax, [esp + 0x318]
        R.push(0x2f2); // 40201f: push 0x2f2
        R.push((R.edx >>> 0)); // 402024: push edx
        pc = 0x402025; continue;
      case 0x402025:
        R.push((R.eax >>> 0)); // 402025: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 402026: call 0x90d130
        R.push((R.eax >>> 0)); // 40202b: push eax
        R.push(0x9870e8); // 40202c: push 0x9870e8
        R.push(0xae24d0); // 402031: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 402036: call 0x944c9f
        R.push(0x0); // 40203b: push 0
        R.push(0xae24d0); // 40203d: push 0xae24d0
        R.push(0x9870e0); // 402042: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 402047: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40204c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 40204f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 402059: xor eax, eax
        pc = 0x40206c; continue; // 40205b: jmp 0x40206c
      case 0x40205d:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 40205d: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 402060: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 262, thisEcx: true, calleeClean: false }); // 402062: call 0x684230
        R.eax = (0x1) | 0; // 402067: mov eax, 1
        pc = 0x40206c; continue;
      case 0x40206c:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 40206c: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 402073: pop edi
        R.esi = (R.pop()) | 0; // 402074: pop esi
        R.ebp = (R.pop()) | 0; // 402075: pop ebp
        /* fs */ // 402076: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 40207d: add esp, 0x418
        return R.ret(1); // 402083: ret 4
      default: throw new Error(`f_401ea0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
