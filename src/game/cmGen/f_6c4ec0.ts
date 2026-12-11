// 0x6c4ec0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6c3aa0=0t, 6f0630=0t, 6f0970=0t, 6f46b0=2tc, 6f5b80=1tc, 714d30=0t, 7160e0=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c4ec0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c4ec0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c4ec0:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 6c4ec0: sub esp, 0x214
        R.push((R.ebx >>> 0)); // 6c4ec6: push ebx
        R.push((R.ebp >>> 0)); // 6c4ec7: push ebp
        R.push((R.esi >>> 0)); // 6c4ec8: push esi
        R.push((R.edi >>> 0)); // 6c4ec9: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6c4eca: mov edi, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4ecc: mov bl, byte ptr [edi + 0x8eae]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c4ed2: test bl, bl
        if (R.zf) { pc = 0x6c4ef5; continue; } // 6c4ed4: je 0x6c4ef5
        pc = 0x6c4ed6; continue;
      case 0x6c4ed6:
        R.eax = (R.m.u32(((R.edi + 0xf5a2) | 0) >>> 0)) | 0; // 6c4ed6: mov eax, dword ptr [edi + 0xf5a2]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6c4edc: cmp bl, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c4edf: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x6c4f0d; continue; } // 6c4ee3: jne 0x6c4f0d
        pc = 0x6c4ee5; continue;
      case 0x6c4ee5:
        R.m.w8(((R.edi + 0x8ea7) | 0) >>> 0, 0x4); // 6c4ee5: mov byte ptr [edi + 0x8ea7], 4
        R.m.w8(((R.edi + 0x8ea8) | 0) >>> 0, 0xb); // 6c4eec: mov byte ptr [edi + 0x8ea8], 0xb
        pc = 0x6c4f0d; continue; // 6c4ef3: jmp 0x6c4f0d
      case 0x6c4ef5:
        R.ecx = (R.m.u32(((R.edi + 0xf59e) | 0) >>> 0)) | 0; // 6c4ef5: mov ecx, dword ptr [edi + 0xf59e]
        R.m.w8(((R.edi + 0x8ea7) | 0) >>> 0, 0x4); // 6c4efb: mov byte ptr [edi + 0x8ea7], 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6c4f02: mov dword ptr [esp + 0x14], ecx
        R.m.w8(((R.edi + 0x8ea8) | 0) >>> 0, 0x0); // 6c4f06: mov byte ptr [edi + 0x8ea8], 0
        pc = 0x6c4f0d; continue;
      case 0x6c4f0d:
        R.ecx = (R.m.u32(((R.edi + 0xf582) | 0) >>> 0)) | 0; // 6c4f0d: mov ecx, dword ptr [edi + 0xf582]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c4f13: test ecx, ecx
        if (R.zf) { pc = 0x6c4f1c; continue; } // 6c4f15: je 0x6c4f1c
        pc = 0x6c4f17; continue;
      case 0x6c4f17:
        R.call(0x6f0970, { n: 0, thisEcx: true, calleeClean: false }); // 6c4f17: call 0x6f0970
        pc = 0x6c4f1c; continue;
      case 0x6c4f1c:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4f1c: movsx edx, bl
        R.esi = (((R.edi + 0x4796) | 0)) | 0; // 6c4f1f: lea esi, [edi + 0x4796]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6c4f25: xor ebp, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6c4f27: mov dword ptr [esp + 0x20], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6c4f2b: mov dword ptr [esp + 0x18], esi
        pc = 0x6c4f2f; continue;
      case 0x6c4f2f:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c4f2f: mov eax, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x14); // 6c4f33: mov dword ptr [esp + 0x1c], 0x14
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6c4f3b: cmp eax, ebp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.zf ? 1 : 0); // 6c4f3d: sete byte ptr [esp + 0x13]
        pc = 0x6c4f42; continue;
      case 0x6c4f42:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4f42: mov cl, byte ptr [esi + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c4f45: test cl, cl
        if (R.cL) { pc = 0x6c4fd0; continue; } // 6c4f47: jl 0x6c4fd0
        pc = 0x6c4f4d; continue;
      case 0x6c4f4d:
        R.sub(R.m.u8(((R.esi + 0x27) | 0) >>> 0), 0x1, 8); // 6c4f4d: cmp byte ptr [esi + 0x27], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c4f51: sete al
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4f54: movsx edx, al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4f57: movsx eax, cl
        R.ecx = (R.m.u32(((R.edi + R.edx * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c4f5a: mov ecx, dword ptr [edi + edx*4 + 0xf56e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4f61: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4f64: lea eax, [eax + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0xa2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4f67: mov al, byte ptr [ecx + eax*8 + 0xa2]
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4f6e: mov ecx, esi
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4f70: mov dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c4f72: and al, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4f74: shr dl, 4
        R.push((R.edx >>> 0)); // 6c4f77: push edx
        R.push((R.eax >>> 0)); // 6c4f78: push eax
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c4f79: call 0x6f46b0
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4f7e: mov ecx, edi
        R.call(0x6c3aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c4f80: call 0x6c3aa0
        R.eax = (R.m.u32(((R.edi + 0xf582) | 0) >>> 0)) | 0; // 6c4f85: mov eax, dword ptr [edi + 0xf582]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4f8b: mov bl, byte ptr [esi + 0x103]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6c4f91: cmp esi, eax
        if (R.zf) { pc = 0x6c4fb6; continue; } // 6c4f93: je 0x6c4fb6
        pc = 0x6c4f95; continue;
      case 0x6c4f95:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4f95: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c4f97: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c4f9c: cmp al, 1
        if (!R.zf) { pc = 0x6c4faa; continue; } // 6c4f9e: jne 0x6c4faa
        pc = 0x6c4fa0; continue;
      case 0x6c4fa0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4fa0: mov al, byte ptr [edi + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4fa6: sub al, bl
        pc = 0x6c4fb2; continue; // 6c4fa8: jmp 0x6c4fb2
      case 0x6c4faa:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.edi + 0x8eaf) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6c4faa: sub bl, byte ptr [edi + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4fb0: mov al, bl
        pc = 0x6c4fb2; continue;
      case 0x6c4fb2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4fb2: test al, al
        if (R.cL) { pc = 0x6c4fc7; continue; } // 6c4fb4: jl 0x6c4fc7
        pc = 0x6c4fb6; continue;
      case 0x6c4fb6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4fb6: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4fba: test al, al
        if (R.zf) { pc = 0x6c4fc7; continue; } // 6c4fbc: je 0x6c4fc7
        pc = 0x6c4fbe; continue;
      case 0x6c4fbe:
        R.push(0x1); // 6c4fbe: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4fc0: mov ecx, esi
        R.call(0x6f5b80, { n: 1, thisEcx: true, calleeClean: true }); // 6c4fc2: call 0x6f5b80
        pc = 0x6c4fc7; continue;
      case 0x6c4fc7:
        R.push(0x0); // 6c4fc7: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4fc9: mov ecx, esi
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6c4fcb: call 0x7160e0
        pc = 0x6c4fd0; continue;
      case 0x6c4fd0:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c4fd0: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c4fd4: add esi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4fda: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c4fdb: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x6c4f42; continue; } // 6c4fdf: jne 0x6c4f42
        pc = 0x6c4fe5; continue;
      case 0x6c4fe5:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c4fe5: mov esi, dword ptr [esp + 0x18]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6c4fe9: inc ebp
        R.esi = (R.add((R.esi >>> 0), 0x22d8, 32)) | 0; // 6c4fea: add esi, 0x22d8
        R.sub((R.ebp >>> 0), 0x2, 32); // 6c4ff0: cmp ebp, 2
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6c4ff3: mov dword ptr [esp + 0x18], esi
        if (R.cL) { pc = 0x6c4f2f; continue; } // 6c4ff7: jl 0x6c4f2f
        pc = 0x6c4ffd; continue;
      case 0x6c4ffd:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c4ffd: mov esi, dword ptr [esp + 0x14]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6c5001: test esi, esi
        if (R.zf) { pc = 0x6c5053; continue; } // 6c5003: je 0x6c5053
        pc = 0x6c5005; continue;
      case 0x6c5005:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5005: mov al, byte ptr [edi + 0x8ea8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c500b: mov cl, byte ptr [edi + 0x8ea7]
        R.push((R.eax >>> 0)); // 6c5011: push eax
        R.push((R.ecx >>> 0)); // 6c5012: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c5013: mov ecx, esi
        R.m.w8(((R.edi + 0x8ea9) | 0) >>> 0, 0x0); // 6c5015: mov byte ptr [edi + 0x8ea9], 0
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c501c: call 0x6f46b0
        R.ecx = ((R.esi >>> 0)) | 0; // 6c5021: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6c5023: call 0x6f0630
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xc8); // 6c5028: mov word ptr [esi + 0x19c], 0xc8
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5031: mov dl, byte ptr [edi + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c5037: neg dl
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c5039: sbb edx, edx
        R.edi = (R.pop()) | 0; // 6c503b: pop edi
        R.edx = (R.logic((R.edx >>> 0) & 0xb4, 32)) | 0; // 6c503c: and edx, 0xb4
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6c5042: mov word ptr [esi + 0x19a], dx
        R.esi = (R.pop()) | 0; // 6c5049: pop esi
        R.ebp = (R.pop()) | 0; // 6c504a: pop ebp
        R.ebx = (R.pop()) | 0; // 6c504b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 6c504c: add esp, 0x214
        return R.ret(0); // 6c5052: ret 
      case 0x6c5053:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 6c5053: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 6c5057: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 6c505e: push eax
        R.push((R.ecx >>> 0)); // 6c505f: push ecx
        R.push(0x0); // 6c5060: push 0
        R.push(0x0); // 6c5062: push 0
        R.push(0xa15884); // 6c5064: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c5069: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c506e: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 6c5071: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 6c5075: lea eax, [esp + 0x124]
        R.push(0x2621); // 6c507c: push 0x2621
        R.push((R.edx >>> 0)); // 6c5081: push edx
        R.push((R.eax >>> 0)); // 6c5082: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c5083: call 0x90d130
        R.push((R.eax >>> 0)); // 6c5088: push eax
        R.push(0x9870e8); // 6c5089: push 0x9870e8
        R.push(0xae24d0); // 6c508e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c5093: call 0x944c9f
        R.push(0x0); // 6c5098: push 0
        R.push(0xae24d0); // 6c509a: push 0xae24d0
        R.push(0x9870e0); // 6c509f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c50a4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c50a9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c50ac: mov dword ptr [0xb67a34], 0
        R.m.w8(((R.edi) | 0) >>> 0, 0x1); // 6c50b6: mov byte ptr [edi], 1
        R.edi = (R.pop()) | 0; // 6c50b9: pop edi
        R.esi = (R.pop()) | 0; // 6c50ba: pop esi
        R.ebp = (R.pop()) | 0; // 6c50bb: pop ebp
        R.ebx = (R.pop()) | 0; // 6c50bc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 6c50bd: add esp, 0x214
        return R.ret(0); // 6c50c3: ret 
      default: throw new Error(`f_6c4ec0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
