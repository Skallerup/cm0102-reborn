// 0x913d50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51c800=1tc, 522e00=15tc, 5e8290=9, 90d130=0, 91def0=0t, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_913d50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x913d50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x913d50:
        R.eax = (0) | 0; // 913d50: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 913d56: push -1
        R.push(0x9657fe); // 913d58: push 0x9657fe
        R.push((R.eax >>> 0)); // 913d5d: push eax
        /* fs */ // 913d5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 913d65: sub esp, 0x40c
        R.push((R.ebx >>> 0)); // 913d6b: push ebx
        R.push((R.ebp >>> 0)); // 913d6c: push ebp
        R.push((R.esi >>> 0)); // 913d6d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 913d6e: mov esi, ecx
        R.push((R.edi >>> 0)); // 913d70: push edi
        R.push(0x8); // 913d71: push 8
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913d73: mov eax, dword ptr [esi + 0xc]
        R.edi = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 913d76: mov edi, dword ptr [eax + 0x2c]
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 913d79: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 913d7e: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 913d80: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 913d83: test ebp, ebp
        if (!R.zf) { pc = 0x913de8; continue; } // 913d85: jne 0x913de8
        pc = 0x913d87; continue;
      case 0x913d87:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 913d87: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x21c) | 0)) | 0; // 913d8b: lea edx, [esp + 0x21c]
        R.push((R.ecx >>> 0)); // 913d92: push ecx
        R.push((R.edx >>> 0)); // 913d93: push edx
        R.push((R.eax >>> 0)); // 913d94: push eax
        R.push((R.eax >>> 0)); // 913d95: push eax
        R.push(0xad4680); // 913d96: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 913d9b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 913da0: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 913da3: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 913da7: lea ecx, [esp + 0x21c]
        R.push(0x591); // 913dae: push 0x591
        R.push((R.eax >>> 0)); // 913db3: push eax
        R.push((R.ecx >>> 0)); // 913db4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 913db5: call 0x90d130
        R.push((R.eax >>> 0)); // 913dba: push eax
        R.push(0x9870e8); // 913dbb: push 0x9870e8
        R.push(0xae24d0); // 913dc0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 913dc5: call 0x944c9f
        R.push((R.ebp >>> 0)); // 913dca: push ebp
        R.push(0xae24d0); // 913dcb: push 0xae24d0
        R.push(0x9870e0); // 913dd0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 913dd5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 913dda: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 913ddd: mov dword ptr [0xb67a34], ebp
        pc = 0x913f46; continue; // 913de3: jmp 0x913f46
      case 0x913de8:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 913de8: mov dx, word ptr [edi + 0x3e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 913dec: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 913dee: test dx, dx
        if (R.cLE) { pc = 0x913e34; continue; } // 913df1: jle 0x913e34
        pc = 0x913df3; continue;
      case 0x913df3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xee) | 0) >>> 0)) & 0xff) << 0)) | 0; // 913df3: mov cl, byte ptr [esi + 0xee]
        R.ebx = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 913df9: mov ebx, dword ptr [edi + 0xa7]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 913dff: cmp cl, 1
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 913e02: movsx ecx, ax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 913e05: lea ecx, [ecx + ecx*2]
        if (!R.zf) { pc = 0x913e13; continue; } // 913e08: jne 0x913e13
        pc = 0x913e0a; continue;
      case 0x913e0a:
        R.sub(R.m.u8(((R.ebx + R.ecx * 2 + 0x5) | 0) >>> 0), 0x2, 8); // 913e0a: cmp byte ptr [ebx + ecx*2 + 5], 2
        if (R.zf) { pc = 0x913e22; continue; } // 913e0f: je 0x913e22
        pc = 0x913e11; continue;
      case 0x913e11:
        pc = 0x913e1a; continue; // 913e11: jmp 0x913e1a
      case 0x913e13:
        R.sub(R.m.u8(((R.ebx + R.ecx * 2 + 0x5) | 0) >>> 0), 0x1, 8); // 913e13: cmp byte ptr [ebx + ecx*2 + 5], 1
        if (R.zf) { pc = 0x913e22; continue; } // 913e18: je 0x913e22
        pc = 0x913e1a; continue;
      case 0x913e1a:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 913e1a: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 913e1b: cmp ax, dx
        if (R.cL) { pc = 0x913df3; continue; } // 913e1e: jl 0x913df3
        pc = 0x913e20; continue;
      case 0x913e20:
        pc = 0x913e34; continue; // 913e20: jmp 0x913e34
      case 0x913e22:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 913e22: movsx eax, ax
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 913e25: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 913e28: mov eax, dword ptr [edi + 0xa7]
        R.ecx = (R.m.u32(((R.eax + R.edx * 2) | 0) >>> 0)) | 0; // 913e2e: mov ecx, dword ptr [eax + edx*2]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 913e31: mov dword ptr [ebp], ecx
        pc = 0x913e34; continue;
      case 0x913e34:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 913e34: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((0x9cf780) | 0) >>> 0)) | 0; // 913e3a: mov eax, dword ptr [0x9cf780]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 913e3f: mov ecx, dword ptr [edx + eax*4]
        R.call(0x91def0, { n: 0, thisEcx: true, calleeClean: false }); // 913e42: call 0x91def0
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 913e47: mov dword ptr [ebp + 4], eax
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 913e4a: mov edx, dword ptr [esi]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 913e4c: xor ebx, ebx
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 913e4e: lea eax, [esp + 0x14]
        R.push((R.ebx >>> 0)); // 913e52: push ebx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 913e53: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 913e57: push eax
        R.push((R.ecx >>> 0)); // 913e58: push ecx
        R.push(0xc); // 913e59: push 0xc
        R.ecx = ((R.esi >>> 0)) | 0; // 913e5b: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 913e5d: call dword ptr [edx + 0x3c]
        R.push(0xb2); // 913e60: push 0xb2
        R.edi = ((R.eax >>> 0)) | 0; // 913e65: mov edi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 913e67: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 913e6c: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 913e6f: mov dword ptr [esp + 0x18], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 913e73: cmp eax, ebx
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebx >>> 0)); // 913e75: mov dword ptr [esp + 0x424], ebx
        if (R.zf) { pc = 0x913ea9; continue; } // 913e7c: je 0x913ea9
        pc = 0x913e7e; continue;
      case 0x913e7e:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 913e7e: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 913e82: mov cx, word ptr [esi + 0x40]
        R.push((R.ebx >>> 0)); // 913e86: push ebx
        R.push((R.ebx >>> 0)); // 913e87: push ebx
        R.push((R.ebx >>> 0)); // 913e88: push ebx
        R.push((R.ebx >>> 0)); // 913e89: push ebx
        R.push(0x14); // 913e8a: push 0x14
        R.push((R.edx >>> 0)); // 913e8c: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 913e8d: mov edx, dword ptr [esi + 4]
        R.push(0x4); // 913e90: push 4
        R.push(0xc); // 913e92: push 0xc
        R.push((R.ecx >>> 0)); // 913e94: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 913e95: mov ecx, dword ptr [esp + 0x34]
        R.push((R.edi >>> 0)); // 913e99: push edi
        R.push((R.edx >>> 0)); // 913e9a: push edx
        R.push((R.ecx >>> 0)); // 913e9b: push ecx
        R.push((R.ebp >>> 0)); // 913e9c: push ebp
        R.push(0x2); // 913e9d: push 2
        R.push((R.esi >>> 0)); // 913e9f: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 913ea0: mov ecx, eax
        R.call(0x522e00, { n: 15, thisEcx: true, calleeClean: true }); // 913ea2: call 0x522e00
        pc = 0x913eab; continue; // 913ea7: jmp 0x913eab
      case 0x913ea9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 913ea9: xor eax, eax
        pc = 0x913eab; continue;
      case 0x913eab:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913eab: mov edx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 913eae: push ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 913eaf: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.edx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 913eba: mov dword ptr [edx + 0x30], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 913ebd: call 0x9452ca
        R.push((R.edi >>> 0)); // 913ec2: push edi
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 913ec3: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913ec8: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 913ecb: add esp, 8
        R.ecx = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 913ece: mov ecx, dword ptr [eax + 0x30]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 913ed1: cmp ecx, ebx
        if (!R.zf) { pc = 0x913f39; continue; } // 913ed3: jne 0x913f39
        pc = 0x913ed5; continue;
      case 0x913ed5:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 913ed5: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 913edc: lea edx, [esp + 0x31c]
        R.push((R.ecx >>> 0)); // 913ee3: push ecx
        R.push((R.edx >>> 0)); // 913ee4: push edx
        R.push((R.ebx >>> 0)); // 913ee5: push ebx
        R.push((R.ebx >>> 0)); // 913ee6: push ebx
        R.push(0xad4680); // 913ee7: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 913eec: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 913ef1: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 913ef4: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 913efb: lea ecx, [esp + 0x31c]
        R.push(0x5be); // 913f02: push 0x5be
        R.push((R.eax >>> 0)); // 913f07: push eax
        R.push((R.ecx >>> 0)); // 913f08: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 913f09: call 0x90d130
        R.push((R.eax >>> 0)); // 913f0e: push eax
        R.push(0x9870e8); // 913f0f: push 0x9870e8
        R.push(0xae24d0); // 913f14: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 913f19: call 0x944c9f
        R.push((R.ebx >>> 0)); // 913f1e: push ebx
        R.push(0xae24d0); // 913f1f: push 0xae24d0
        R.push(0x9870e0); // 913f24: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 913f29: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 913f2e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 913f31: mov dword ptr [0xb67a34], ebx
        pc = 0x913f46; continue; // 913f37: jmp 0x913f46
      case 0x913f39:
        R.push((R.ebx >>> 0)); // 913f39: push ebx
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 913f3a: call 0x51c800
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xc); // 913f3f: mov dword ptr [esi + 0x30], 0xc
        pc = 0x913f46; continue;
      case 0x913f46:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 913f46: mov ecx, dword ptr [esp + 0x41c]
        R.edi = (R.pop()) | 0; // 913f4d: pop edi
        R.esi = (R.pop()) | 0; // 913f4e: pop esi
        R.ebp = (R.pop()) | 0; // 913f4f: pop ebp
        R.ebx = (R.pop()) | 0; // 913f50: pop ebx
        /* fs */ // 913f51: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 913f58: add esp, 0x418
        return R.ret(0); // 913f5e: ret 
      default: throw new Error(`f_913d50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
