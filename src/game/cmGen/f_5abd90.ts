// 0x5abd90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 5abf10=4tc, 5e8290=9, 68d0d0=2tc, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5abd90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5abd90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5abd90:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5abd90: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 5abd96: push ebx
        R.push((R.ebp >>> 0)); // 5abd97: push ebp
        R.push((R.esi >>> 0)); // 5abd98: push esi
        R.push((R.edi >>> 0)); // 5abd99: push edi
        R.edi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 5abd9a: mov edi, dword ptr [esp + 0x228]
        R.esi = ((R.ecx >>> 0)) | 0; // 5abda1: mov esi, ecx
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5abda3: cmp edi, -1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5abda6: mov dword ptr [esp + 0x10], 0
        if (R.zf) { pc = 0x5abdd4; continue; } // 5abdae: je 0x5abdd4
        pc = 0x5abdb0; continue;
      case 0x5abdb0:
        R.ebx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5abdb0: mov ebx, dword ptr [0xae23d0]
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 5abdb6: lea eax, [edi + edi*2]
        R.push(0x0); // 5abdb9: push 0
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5abdbb: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5abdbe: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5abdc1: sub eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5abdc3: add eax, ebx
        R.push((R.eax >>> 0)); // 5abdc5: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5abdc6: call 0x48dd70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5abdcb: add esp, 8
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5abdce: mov byte ptr [esp + 0x14], al
        pc = 0x5abdd9; continue; // 5abdd2: jmp 0x5abdd9
      case 0x5abdd4:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5abdd4: mov byte ptr [esp + 0x14], 0
        pc = 0x5abdd9; continue;
      case 0x5abdd9:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5abdd9: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5abddd: mov edx, dword ptr [esp + 0x224]
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 5abde4: mov eax, dword ptr [esp + 0x220]
        R.push((R.ecx >>> 0)); // 5abdeb: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 5abdec: mov ecx, dword ptr [esp + 0x220]
        R.push((R.edx >>> 0)); // 5abdf3: push edx
        R.push((R.eax >>> 0)); // 5abdf4: push eax
        R.push((R.ecx >>> 0)); // 5abdf5: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5abdf6: mov ecx, esi
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5abdf8: call 0x5abf10
        R.esi = ((R.eax >>> 0)) | 0; // 5abdfd: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5abdff: test esi, esi
        if (R.zf) { pc = 0x5abef4; continue; } // 5abe01: je 0x5abef4
        pc = 0x5abe07; continue;
      case 0x5abe07:
        R.edx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5abe07: mov edx, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 5abe0a: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5abe0c: mov dword ptr [esi + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5abe0f: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5abe14: test eax, eax
        if (R.zf) { pc = 0x5abef4; continue; } // 5abe16: je 0x5abef4
        pc = 0x5abe1c; continue;
      case 0x5abe1c:
        R.ebp = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 5abe1c: mov ebp, dword ptr [esp + 0x234]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x230) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5abe23: mov bl, byte ptr [esp + 0x230]
        pc = 0x5abe2a; continue;
      case 0x5abe2a:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5abe2a: cmp edi, -1
        R.ecx = (0x1) | 0; // 5abe2d: mov ecx, 1
        if (R.zf) { pc = 0x5abe3a; continue; } // 5abe32: je 0x5abe3a
        pc = 0x5abe34; continue;
      case 0x5abe34:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5abe34: cmp edi, dword ptr [eax]
        if (R.zf) { pc = 0x5abe3a; continue; } // 5abe36: je 0x5abe3a
        pc = 0x5abe38; continue;
      case 0x5abe38:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5abe38: xor ecx, ecx
        pc = 0x5abe3a; continue;
      case 0x5abe3a:
        R.sub(R.m.u32(((R.esp + 0x22c) | 0) >>> 0), 0xffffffff, 32); // 5abe3a: cmp dword ptr [esp + 0x22c], -1
        if (R.zf) { pc = 0x5abe53; continue; } // 5abe42: je 0x5abe53
        pc = 0x5abe44; continue;
      case 0x5abe44:
        R.edx = (((R.m.u16(((R.eax + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 5abe44: movsx edx, word ptr [eax + 0x34]
        R.sub(R.m.u32(((R.esp + 0x22c) | 0) >>> 0), (R.edx >>> 0), 32); // 5abe48: cmp dword ptr [esp + 0x22c], edx
        if (R.zf) { pc = 0x5abe53; continue; } // 5abe4f: je 0x5abe53
        pc = 0x5abe51; continue;
      case 0x5abe51:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5abe51: xor ecx, ecx
        pc = 0x5abe53; continue;
      case 0x5abe53:
        R.sub(((R.ebx >>> 0) & 0xff), 0xfe, 8); // 5abe53: cmp bl, 0xfe
        if (R.zf) { pc = 0x5abe5d; continue; } // 5abe56: je 0x5abe5d
        pc = 0x5abe58; continue;
      case 0x5abe58:
        R.sub(R.m.u8(((R.eax + 0x42) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5abe58: cmp byte ptr [eax + 0x42], bl
        if (!R.zf) { pc = 0x5abe74; continue; } // 5abe5b: jne 0x5abe74
        pc = 0x5abe5d; continue;
      case 0x5abe5d:
        R.sub((R.ecx >>> 0), 0x1, 32); // 5abe5d: cmp ecx, 1
        if (!R.zf) { pc = 0x5abe74; continue; } // 5abe60: jne 0x5abe74
        pc = 0x5abe62; continue;
      case 0x5abe62:
        R.push(0x4f); // 5abe62: push 0x4f
        R.push((R.eax >>> 0)); // 5abe64: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5abe65: mov ecx, ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5abe67: call 0x68d0d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5abe6c: test eax, eax
        if (R.zf) { pc = 0x5abe91; continue; } // 5abe6e: je 0x5abe91
        pc = 0x5abe70; continue;
      case 0x5abe70:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 1, 32)); // 5abe70: inc dword ptr [esp + 0x10]
        pc = 0x5abe74; continue;
      case 0x5abe74:
        R.ecx = ((R.esi >>> 0)) | 0; // 5abe74: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5abe76: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5abe7b: test eax, eax
        if (!R.zf) { pc = 0x5abe2a; continue; } // 5abe7d: jne 0x5abe2a
        pc = 0x5abe7f; continue;
      case 0x5abe7f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5abe7f: mov ax, word ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 5abe84: pop edi
        R.esi = (R.pop()) | 0; // 5abe85: pop esi
        R.ebp = (R.pop()) | 0; // 5abe86: pop ebp
        R.ebx = (R.pop()) | 0; // 5abe87: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 5abe88: add esp, 0x208
        return R.ret(7); // 5abe8e: ret 0x1c
      case 0x5abe91:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5abe91: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 5abe95: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 5abe9c: push eax
        R.push((R.ecx >>> 0)); // 5abe9d: push ecx
        R.push(0x0); // 5abe9e: push 0
        R.push(0x0); // 5abea0: push 0
        R.push(0x9cc208); // 5abea2: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5abea7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5abeac: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5abeaf: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 5abeb3: lea eax, [esp + 0x118]
        R.push(0x634); // 5abeba: push 0x634
        R.push((R.edx >>> 0)); // 5abebf: push edx
        R.push((R.eax >>> 0)); // 5abec0: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5abec1: call 0x90d130
        R.push((R.eax >>> 0)); // 5abec6: push eax
        R.push(0x9870e8); // 5abec7: push 0x9870e8
        R.push(0xae24d0); // 5abecc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5abed1: call 0x944c9f
        R.push(0x0); // 5abed6: push 0
        R.push(0xae24d0); // 5abed8: push 0xae24d0
        R.push(0x9870e0); // 5abedd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5abee2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5abee7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5abeea: mov dword ptr [0xb67a34], 0
        pc = 0x5abef4; continue;
      case 0x5abef4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5abef4: mov ax, word ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 5abef9: pop edi
        R.esi = (R.pop()) | 0; // 5abefa: pop esi
        R.ebp = (R.pop()) | 0; // 5abefb: pop ebp
        R.ebx = (R.pop()) | 0; // 5abefc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 5abefd: add esp, 0x208
        return R.ret(7); // 5abf03: ret 0x1c
      default: throw new Error(`f_5abd90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
