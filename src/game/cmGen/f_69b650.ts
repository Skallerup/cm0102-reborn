// 0x69b650 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544820=1, 5e8290=9, 68d1b0=0t, 68d1f0=1tc, 69b790=4tc, 69ba50=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_69b650(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x69b650;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x69b650:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 69b650: sub esp, 0x204
        R.push((R.ebp >>> 0)); // 69b656: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 69b657: mov ebp, ecx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 69b659: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69b65c: test eax, eax
        if (R.zf) { pc = 0x69b76b; continue; } // 69b65e: je 0x69b76b
        pc = 0x69b664; continue;
      case 0x69b664:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 69b664: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, 0x0); // 69b667: mov dword ptr [esp + 4], 0
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 69b66f: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 69b672: mov ecx, dword ptr [ebp + 4]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x0, 16); // 69b675: cmp word ptr [ecx], 0
        if (R.cLE) { pc = 0x69b76b; continue; } // 69b679: jle 0x69b76b
        pc = 0x69b67f; continue;
      case 0x69b67f:
        R.push((R.ebx >>> 0)); // 69b67f: push ebx
        R.push((R.esi >>> 0)); // 69b680: push esi
        R.push((R.edi >>> 0)); // 69b681: push edi
        pc = 0x69b682; continue;
      case 0x69b682:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 69b682: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 69b687: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 69b689: test edi, edi
        if (R.zf) { pc = 0x69b6ee; continue; } // 69b68b: je 0x69b6ee
        pc = 0x69b68d; continue;
      case 0x69b68d:
        R.eax = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 69b68d: mov eax, dword ptr [edi + 2]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 69b690: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69b696: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69b698: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 69b69b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69b69e: add edx, eax
        R.ebx = (R.m.u32(((R.ecx + R.edx * 4 + 0xcf) | 0) >>> 0)) | 0; // 69b6a0: mov ebx, dword ptr [ecx + edx*4 + 0xcf]
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 69b6a7: lea esi, [ecx + edx*4]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 69b6aa: test ebx, ebx
        if (!R.zf) { pc = 0x69b6bc; continue; } // 69b6ac: jne 0x69b6bc
        pc = 0x69b6ae; continue;
      case 0x69b6ae:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 69b6ae: mov ecx, dword ptr [ebp + 4]
        R.push((R.edi >>> 0)); // 69b6b1: push edi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 69b6b2: call 0x68d1f0
        pc = 0x69b751; continue; // 69b6b7: jmp 0x69b751
      case 0x69b6bc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69b6bc: mov dl, byte ptr [edi + 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69b6bf: mov al, byte ptr [edi]
        R.push(0x0); // 69b6c1: push 0
        R.push((R.edx >>> 0)); // 69b6c3: push edx
        R.push((R.eax >>> 0)); // 69b6c4: push eax
        R.push((R.esi >>> 0)); // 69b6c5: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 69b6c6: mov ecx, ebp
        R.call(0x69b790, { n: 4, thisEcx: true, calleeClean: true }); // 69b6c8: call 0x69b790
        R.push((R.esi >>> 0)); // 69b6cd: push esi
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 69b6ce: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 69b6d3: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69b6d6: test al, al
        if (R.zf) { pc = 0x69b6e3; continue; } // 69b6d8: je 0x69b6e3
        pc = 0x69b6da; continue;
      case 0x69b6da:
        R.push((R.ebx >>> 0)); // 69b6da: push ebx
        R.push((R.esi >>> 0)); // 69b6db: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 69b6dc: mov ecx, ebp
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 69b6de: call 0x69ba50
        pc = 0x69b6e3; continue;
      case 0x69b6e3:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 69b6e3: mov ecx, dword ptr [ebp + 4]
        R.push((R.edi >>> 0)); // 69b6e6: push edi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 69b6e7: call 0x68d1f0
        pc = 0x69b751; continue; // 69b6ec: jmp 0x69b751
      case 0x69b6ee:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 69b6ee: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 69b6f2: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 69b6f9: push ecx
        R.push((R.edx >>> 0)); // 69b6fa: push edx
        R.push(0x0); // 69b6fb: push 0
        R.push(0x0); // 69b6fd: push 0
        R.push(0x9f18a4); // 69b6ff: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 69b704: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 69b709: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 69b70c: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 69b710: lea ecx, [esp + 0x114]
        R.push(0x2b70); // 69b717: push 0x2b70
        R.push((R.eax >>> 0)); // 69b71c: push eax
        R.push((R.ecx >>> 0)); // 69b71d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 69b71e: call 0x90d130
        R.push((R.eax >>> 0)); // 69b723: push eax
        R.push(0x9870e8); // 69b724: push 0x9870e8
        R.push(0xae24d0); // 69b729: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 69b72e: call 0x944c9f
        R.push(0x0); // 69b733: push 0
        R.push(0xae24d0); // 69b735: push 0xae24d0
        R.push(0x9870e0); // 69b73a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 69b73f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 69b744: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 69b747: mov dword ptr [0xb67a34], 0
        pc = 0x69b751; continue;
      case 0x69b751:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 69b751: mov ecx, dword ptr [ebp + 4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 69b754: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 69b758: inc eax
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 69b759: movsx edx, word ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 69b75c: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 69b75e: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x69b682; continue; } // 69b762: jl 0x69b682
        pc = 0x69b768; continue;
      case 0x69b768:
        R.edi = (R.pop()) | 0; // 69b768: pop edi
        R.esi = (R.pop()) | 0; // 69b769: pop esi
        R.ebx = (R.pop()) | 0; // 69b76a: pop ebx
        pc = 0x69b76b; continue;
      case 0x69b76b:
        R.ebp = (R.pop()) | 0; // 69b76b: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 69b76c: add esp, 0x204
        return R.ret(0); // 69b772: ret 
      default: throw new Error(`f_69b650: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
