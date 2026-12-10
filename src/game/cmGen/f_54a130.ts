// 0x54a130 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a2d0=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54a130(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54a130;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x54a130:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 54a130: sub esp, 0x200
        R.push((R.esi >>> 0)); // 54a136: push esi
        R.push((R.edi >>> 0)); // 54a137: push edi
        R.edi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 54a138: mov edi, dword ptr [esp + 0x20c]
        R.esi = ((R.ecx >>> 0)) | 0; // 54a13f: mov esi, ecx
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 54a141: cmp di, 1
        if (R.cL) { pc = 0x54a14d; continue; } // 54a145: jl 0x54a14d
        pc = 0x54a147; continue;
      case 0x54a147:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1f, 16); // 54a147: cmp di, 0x1f
        if (R.cLE) { pc = 0x54a1b2; continue; } // 54a14b: jle 0x54a1b2
        pc = 0x54a14d; continue;
      case 0x54a14d:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 54a14d: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 54a151: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 54a158: push eax
        R.push((R.ecx >>> 0)); // 54a159: push ecx
        R.push(0x0); // 54a15a: push 0
        R.push(0x0); // 54a15c: push 0
        R.push(0x9b8478); // 54a15e: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54a163: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54a168: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 54a16b: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 54a16f: lea eax, [esp + 0x108]
        R.push(0x72); // 54a176: push 0x72
        R.push((R.edx >>> 0)); // 54a178: push edx
        R.push((R.eax >>> 0)); // 54a179: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 54a17a: call 0x90d130
        R.push((R.eax >>> 0)); // 54a17f: push eax
        R.push(0x9870e8); // 54a180: push 0x9870e8
        R.push(0xae24d0); // 54a185: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 54a18a: call 0x944c9f
        R.push(0x0); // 54a18f: push 0
        R.push(0xae24d0); // 54a191: push 0xae24d0
        R.push(0x9870e0); // 54a196: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 54a19b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 54a1a0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 54a1a3: mov dword ptr [0xb67a34], 0
        R.edi = (0x1) | 0; // 54a1ad: mov edi, 1
        pc = 0x54a1b2; continue;
      case 0x54a1b2:
        R.push((R.ebx >>> 0)); // 54a1b2: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54a1b3: mov bl, byte ptr [esp + 0x214]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 54a1ba: test bl, bl
        if (R.cL) { pc = 0x54a1c3; continue; } // 54a1bc: jl 0x54a1c3
        pc = 0x54a1be; continue;
      case 0x54a1be:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 54a1be: cmp bl, 0xb
        if (R.cLE) { pc = 0x54a225; continue; } // 54a1c1: jle 0x54a225
        pc = 0x54a1c3; continue;
      case 0x54a1c3:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 54a1c3: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 54a1ca: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 54a1ce: push ecx
        R.push((R.edx >>> 0)); // 54a1cf: push edx
        R.push(0x0); // 54a1d0: push 0
        R.push(0x0); // 54a1d2: push 0
        R.push(0x9b8478); // 54a1d4: push 0x9b8478
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54a1d9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54a1de: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 54a1e1: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 54a1e8: lea ecx, [esp + 0xc]
        R.push(0x79); // 54a1ec: push 0x79
        R.push((R.eax >>> 0)); // 54a1ee: push eax
        R.push((R.ecx >>> 0)); // 54a1ef: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 54a1f0: call 0x90d130
        R.push((R.eax >>> 0)); // 54a1f5: push eax
        R.push(0x9870e8); // 54a1f6: push 0x9870e8
        R.push(0xae24d0); // 54a1fb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 54a200: call 0x944c9f
        R.push(0x0); // 54a205: push 0
        R.push(0xae24d0); // 54a207: push 0xae24d0
        R.push(0x9870e0); // 54a20c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 54a211: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 54a216: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 54a219: mov dword ptr [0xb67a34], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 54a223: xor bl, bl
        pc = 0x54a225; continue;
      case 0x54a225:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 54a225: mov ecx, dword ptr [esp + 0x218]
        R.m.w16(((R.esi + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 54a22c: mov word ptr [esi + 2], cx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 54a230: and ecx, 0xffff
        R.edx = ((R.ecx >>> 0)) | 0; // 54a236: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 54a238: and edx, 0x80000001
        if (!R.sf) { pc = 0x54a245; continue; } // 54a23e: jns 0x54a245
        pc = 0x54a240; continue;
      case 0x54a240:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54a240: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 54a241: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54a244: inc edx
        pc = 0x54a245; continue;
      case 0x54a245:
        R.sub((R.edx >>> 0), 0x1, 32); // 54a245: cmp edx, 1
        if (R.zf) { pc = 0x54a292; continue; } // 54a248: je 0x54a292
        pc = 0x54a24a; continue;
      case 0x54a24a:
        R.eax = ((R.ecx >>> 0)) | 0; // 54a24a: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 54a24c: and eax, 0x80000003
        if (!R.sf) { pc = 0x54a258; continue; } // 54a251: jns 0x54a258
        pc = 0x54a253; continue;
      case 0x54a253:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54a253: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 54a254: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54a257: inc eax
        pc = 0x54a258; continue;
      case 0x54a258:
        if (!R.zf) { pc = 0x54a292; continue; } // 54a258: jne 0x54a292
        pc = 0x54a25a; continue;
      case 0x54a25a:
        R.eax = ((R.ecx >>> 0)) | 0; // 54a25a: mov eax, ecx
        R.push((R.ebp >>> 0)); // 54a25c: push ebp
        R.edx = R.eax < 0 ? -1 : 0; // 54a25d: cdq 
        R.ebp = (0x64) | 0; // 54a25e: mov ebp, 0x64
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54a263: idiv ebp
        R.ebp = (R.pop()) | 0; // 54a265: pop ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54a266: test edx, edx
        if (!R.zf) { pc = 0x54a278; continue; } // 54a268: jne 0x54a278
        pc = 0x54a26a; continue;
      case 0x54a26a:
        R.eax = ((R.ecx >>> 0)) | 0; // 54a26a: mov eax, ecx
        R.ecx = (0x190) | 0; // 54a26c: mov ecx, 0x190
        R.edx = R.eax < 0 ? -1 : 0; // 54a271: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54a272: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54a274: test edx, edx
        if (!R.zf) { pc = 0x54a292; continue; } // 54a276: jne 0x54a292
        pc = 0x54a278; continue;
      case 0x54a278:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54a278: movsx edx, bl
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x1); // 54a27b: mov dword ptr [esi + 4], 1
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx * 2 + 0x9b8460) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54a282: mov ax, word ptr [edx*2 + 0x9b8460]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 54a28a: add ax, di
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 54a28d: mov word ptr [esi], ax
        pc = 0x54a2aa; continue; // 54a290: jmp 0x54a2aa
      case 0x54a292:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54a292: movsx ecx, bl
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 54a295: mov dword ptr [esi + 4], 0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx * 2 + 0x9b8448) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54a29c: mov dx, word ptr [ecx*2 + 0x9b8448]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 54a2a4: add dx, di
        R.m.w16(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 54a2a7: mov word ptr [esi], dx
        pc = 0x54a2aa; continue;
      case 0x54a2aa:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 54a2aa: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.pop()) | 0; // 54a2b1: pop ebx
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 54a2b2: cmp ax, 0xffff
        if (R.zf) { pc = 0x54a2c1; continue; } // 54a2b6: je 0x54a2c1
        pc = 0x54a2b8; continue;
      case 0x54a2b8:
        R.push((R.esi >>> 0)); // 54a2b8: push esi
        R.push((R.eax >>> 0)); // 54a2b9: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 54a2ba: mov ecx, esi
        R.call(0x54a2d0, { n: 2, thisEcx: true, calleeClean: true }); // 54a2bc: call 0x54a2d0
        pc = 0x54a2c1; continue;
      case 0x54a2c1:
        R.edi = (R.pop()) | 0; // 54a2c1: pop edi
        R.esi = (R.pop()) | 0; // 54a2c2: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 54a2c3: add esp, 0x200
        return R.ret(4); // 54a2c9: ret 0x10
      default: throw new Error(`f_54a130: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
