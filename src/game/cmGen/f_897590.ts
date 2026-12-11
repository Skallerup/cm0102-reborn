// 0x897590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_897590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x897590;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x897590:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 897590: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 897594: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 89759a: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 89759b: xor ebx, ebx
        R.push((R.esi >>> 0)); // 89759d: push esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 89759e: cmp eax, ebx
        R.push((R.edi >>> 0)); // 8975a0: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 8975a1: mov esi, ecx
        if (!R.zf) { pc = 0x89760f; continue; } // 8975a3: jne 0x89760f
        pc = 0x8975a5; continue;
      case 0x8975a5:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8975a5: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 8975a9: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 8975b0: push eax
        R.push((R.ecx >>> 0)); // 8975b1: push ecx
        R.push((R.ebx >>> 0)); // 8975b2: push ebx
        R.push((R.ebx >>> 0)); // 8975b3: push ebx
        R.push(0xa8b908); // 8975b4: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8975b9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8975be: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8975c1: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 8975c5: lea eax, [esp + 0x10c]
        R.push(0x4f5); // 8975cc: push 0x4f5
        R.push((R.edx >>> 0)); // 8975d1: push edx
        R.push((R.eax >>> 0)); // 8975d2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8975d3: call 0x90d130
        R.push((R.eax >>> 0)); // 8975d8: push eax
        R.push(0x9870e8); // 8975d9: push 0x9870e8
        R.push(0xae24d0); // 8975de: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8975e3: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8975e8: push ebx
        R.push(0xae24d0); // 8975e9: push 0xae24d0
        R.push(0x9870e0); // 8975ee: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8975f3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8975f8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8975fb: mov dword ptr [0xb67a34], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 897601: xor al, al
        R.edi = (R.pop()) | 0; // 897603: pop edi
        R.esi = (R.pop()) | 0; // 897604: pop esi
        R.ebx = (R.pop()) | 0; // 897605: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 897606: add esp, 0x200
        return R.ret(3); // 89760c: ret 0xc
      case 0x89760f:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 89760f: mov ecx, dword ptr [esp + 0x214]
        R.push((R.ecx >>> 0)); // 897616: push ecx
        R.push((R.eax >>> 0)); // 897617: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 897618: mov ecx, esi
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 89761a: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 89761f: cmp eax, -1
        if (!R.zf) { pc = 0x897632; continue; } // 897622: jne 0x897632
        pc = 0x897624; continue;
      case 0x897624:
        R.edi = (R.pop()) | 0; // 897624: pop edi
        R.esi = (R.pop()) | 0; // 897625: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 897626: xor al, al
        R.ebx = (R.pop()) | 0; // 897628: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 897629: add esp, 0x200
        return R.ret(3); // 89762f: ret 0xc
      case 0x897632:
        R.esi = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 897632: mov esi, dword ptr [esi + 0x601]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 897638: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 89763b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 89763e: add edx, eax
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 897640: mov eax, dword ptr [0xae23bc]
        pc = 0x897645; continue;
      case 0x897645:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 897645: movsx ecx, bl
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 897648: lea ecx, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.ecx + R.esi + 0x2) | 0) >>> 0)) | 0; // 89764b: mov ecx, dword ptr [ecx + esi + 2]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 89764f: cmp ecx, -1
        if (R.zf) { pc = 0x897668; continue; } // 897652: je 0x897668
        pc = 0x897654; continue;
      case 0x897654:
        R.edi = (((R.ecx + R.ecx * 4) | 0)) | 0; // 897654: lea edi, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.edi * 2) | 0)) | 0; // 897657: lea ecx, [ecx + edi*2]
        R.edi = (R.m.u32(((R.edx + R.esi + 0x52) | 0) >>> 0)) | 0; // 89765a: mov edi, dword ptr [edx + esi + 0x52]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 89765e: lea ecx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 2) | 0) >>> 0)) | 0; // 897661: mov ecx, dword ptr [eax + ecx*2]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 897664: cmp ecx, edi
        if (R.zf) { pc = 0x897686; continue; } // 897666: je 0x897686
        pc = 0x897668; continue;
      case 0x897668:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 897668: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 89766a: cmp bl, 0x14
        if (R.cL) { pc = 0x897645; continue; } // 89766d: jl 0x897645
        pc = 0x89766f; continue;
      case 0x89766f:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 89766f: mov eax, dword ptr [esp + 0x218]
        R.edi = (R.pop()) | 0; // 897676: pop edi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 897677: neg eax
        R.esi = (R.pop()) | 0; // 897679: pop esi
        R.ebx = (R.pop()) | 0; // 89767a: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 89767b: sbb al, al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 89767d: add esp, 0x200
        return R.ret(3); // 897683: ret 0xc
      case 0x897686:
        R.edi = (R.pop()) | 0; // 897686: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 897687: mov al, bl
        R.esi = (R.pop()) | 0; // 897689: pop esi
        R.ebx = (R.pop()) | 0; // 89768a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 89768b: add esp, 0x200
        return R.ret(3); // 897691: ret 0xc
      default: throw new Error(`f_897590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
