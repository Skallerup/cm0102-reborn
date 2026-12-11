// 0x86f950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cab0=2tc, 5e8290=9, 86f5b0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86f950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86f950;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86f950:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 86f950: sub esp, 0x220
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 86f956: mov eax, dword ptr [esp + 0x224]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 86f95d: mov dword ptr [esp + 0xc], ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 86f961: mov ecx, dword ptr [0xadadfc]
        R.push((R.ebp >>> 0)); // 86f967: push ebp
        R.push((R.edi >>> 0)); // 86f968: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 86f969: xor edi, edi
        R.ebp = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 86f96b: mov ebp, dword ptr [ecx + eax*4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 86f96e: mov dword ptr [esp + 0xc], edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 86f972: mov dword ptr [esp + 0x10], edi
        R.sub(R.m.u8(((R.ebp + 0x43) | 0) >>> 0), 0x2, 8); // 86f976: cmp byte ptr [ebp + 0x43], 2
        if (R.zf) { pc = 0x86f9e5; continue; } // 86f97a: je 0x86f9e5
        pc = 0x86f97c; continue;
      case 0x86f97c:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 86f97c: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 86f980: lea eax, [esp + 0x128]
        R.push((R.edx >>> 0)); // 86f987: push edx
        R.push((R.eax >>> 0)); // 86f988: push eax
        R.push((R.edi >>> 0)); // 86f989: push edi
        R.push((R.edi >>> 0)); // 86f98a: push edi
        R.push(0xa83b78); // 86f98b: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86f990: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86f995: add esp, 0x14
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 86f998: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 86f99c: lea edx, [esp + 0x128]
        R.push(0x104e); // 86f9a3: push 0x104e
        R.push((R.ecx >>> 0)); // 86f9a8: push ecx
        R.push((R.edx >>> 0)); // 86f9a9: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86f9aa: call 0x90d130
        R.push((R.eax >>> 0)); // 86f9af: push eax
        R.push(0x9870e8); // 86f9b0: push 0x9870e8
        R.push(0xae24d0); // 86f9b5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86f9ba: call 0x944c9f
        R.push((R.edi >>> 0)); // 86f9bf: push edi
        R.push(0xae24d0); // 86f9c0: push 0xae24d0
        R.push(0x9870e0); // 86f9c5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86f9ca: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86f9cf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 86f9d2: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86f9d8: xor eax, eax
        R.edi = (R.pop()) | 0; // 86f9da: pop edi
        R.ebp = (R.pop()) | 0; // 86f9db: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 86f9dc: add esp, 0x220
        return R.ret(1); // 86f9e2: ret 4
      case 0x86f9e5:
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 86f9e5: cmp word ptr [ebp + 0x3e], di
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 86f9e9: mov dword ptr [esp + 8], edi
        if (R.cLE) { pc = 0x86fa9a; continue; } // 86f9ed: jle 0x86fa9a
        pc = 0x86f9f3; continue;
      case 0x86f9f3:
        R.push((R.ebx >>> 0)); // 86f9f3: push ebx
        R.push((R.esi >>> 0)); // 86f9f4: push esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 86f9f5: xor ebx, ebx
        pc = 0x86f9fb; continue; // 86f9f7: jmp 0x86f9fb
      case 0x86f9f9:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 86f9f9: xor edi, edi
        pc = 0x86f9fb; continue;
      case 0x86f9fb:
        R.eax = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 86f9fb: mov eax, dword ptr [ebp + 0xb1]
        R.esi = (R.m.u32(((R.ebx + R.eax) | 0) >>> 0)) | 0; // 86fa01: mov esi, dword ptr [ebx + eax]
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86fa04: mov eax, dword ptr [esi + 0xcf]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86fa0a: cmp eax, edi
        if (R.zf) { pc = 0x86fa80; continue; } // 86fa0c: je 0x86fa80
        pc = 0x86fa0e; continue;
      case 0x86fa0e:
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 86fa0e: cmp dword ptr [eax + 0x39], edi
        if (R.zf) { pc = 0x86fa80; continue; } // 86fa11: je 0x86fa80
        pc = 0x86fa13; continue;
      case 0x86fa13:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 86fa13: lea ecx, [esp + 0x28]
        R.push(0x2); // 86fa17: push 2
        R.push((R.ecx >>> 0)); // 86fa19: push ecx
        R.ecx = (0xae2c90) | 0; // 86fa1a: mov ecx, 0xae2c90
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 86fa1f: call 0x54cab0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86fa24: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86fa26: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 86fa29: mov dword ptr [esp + 0x24], eax
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86fa2d: mov eax, dword ptr [esi + 0xcf]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 86fa33: mov dword ptr [esp + 0x20], edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86fa37: mov di, word ptr [esp + 0x22]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86fa3c: mov cx, word ptr [eax + 0x40]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 86fa40: cmp di, cx
        if (R.cf) { pc = 0x86fa80; continue; } // 86fa43: jb 0x86fa80
        pc = 0x86fa45; continue;
      case 0x86fa45:
        if (!R.cBE) { pc = 0x86fa54; continue; } // 86fa45: ja 0x86fa54
        pc = 0x86fa47; continue;
      case 0x86fa47:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 86fa47: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x3e) | 0) >>> 0), 16); // 86fa49: cmp dx, word ptr [eax + 0x3e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 86fa4d: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86fa50: test ecx, ecx
        if (!R.zf) { pc = 0x86fa80; continue; } // 86fa52: jne 0x86fa80
        pc = 0x86fa54; continue;
      case 0x86fa54:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 86fa54: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x1); // 86fa58: push 1
        R.push((R.eax >>> 0)); // 86fa5a: push eax
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 86fa5b: call 0x86f5b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86fa60: test eax, eax
        if (R.zf) { pc = 0x86fa80; continue; } // 86fa62: je 0x86fa80
        pc = 0x86fa64; continue;
      case 0x86fa64:
        R.eax = (R.m.u32(((R.eax + 0xce) | 0) >>> 0)) | 0; // 86fa64: mov eax, dword ptr [eax + 0xce]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86fa6a: mov ecx, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86fa6e: cmp eax, ecx
        if (R.cLE) { pc = 0x86fa80; continue; } // 86fa70: jle 0x86fa80
        pc = 0x86fa72; continue;
      case 0x86fa72:
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86fa72: mov ecx, dword ptr [esi + 0xcf]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 86fa78: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86fa7c: mov dword ptr [esp + 0x18], ecx
        pc = 0x86fa80; continue;
      case 0x86fa80:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86fa80: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.add((R.ebx >>> 0), 0x3b, 32)) | 0; // 86fa84: add ebx, 0x3b
        R.edx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 86fa87: movsx edx, word ptr [ebp + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 86fa8b: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 86fa8c: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 86fa8e: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x86f9f9; continue; } // 86fa92: jl 0x86f9f9
        pc = 0x86fa98; continue;
      case 0x86fa98:
        R.esi = (R.pop()) | 0; // 86fa98: pop esi
        R.ebx = (R.pop()) | 0; // 86fa99: pop ebx
        pc = 0x86fa9a; continue;
      case 0x86fa9a:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 86fa9a: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 86fa9e: pop edi
        R.ebp = (R.pop()) | 0; // 86fa9f: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 86faa0: add esp, 0x220
        return R.ret(1); // 86faa6: ret 4
      default: throw new Error(`f_86f950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
