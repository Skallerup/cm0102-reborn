// 0x7e9050 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55cb20=4tc, 55cb60=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e9050(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e9050;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e9050:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7e9050: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 7e9056: push ebx
        R.push((R.ebp >>> 0)); // 7e9057: push ebp
        R.push((R.esi >>> 0)); // 7e9058: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7e9059: mov esi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7e905b: xor ebp, ebp
        R.push((R.edi >>> 0)); // 7e905d: push edi
        R.eax = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 7e905e: mov eax, dword ptr [esi + 0x13]
        R.ebx = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e9061: mov ebx, dword ptr [esi + 0xb]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7e9064: cmp eax, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 7e9066: mov dword ptr [esp + 0x10], ebp
        R.edi = ((R.ebx >>> 0)) | 0; // 7e906a: mov edi, ebx
        if (R.cLE) { pc = 0x7e90e6; continue; } // 7e906c: jle 0x7e90e6
        pc = 0x7e906e; continue;
      case 0x7e906e:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0xffffffff, 32); // 7e906e: cmp dword ptr [edi], -1
        if (R.zf) { pc = 0x7e90d3; continue; } // 7e9071: je 0x7e90d3
        pc = 0x7e9073; continue;
      case 0x7e9073:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 7e9073: cmp edi, ebx
        if (R.zf) { pc = 0x7e90cf; continue; } // 7e9075: je 0x7e90cf
        pc = 0x7e9077; continue;
      case 0x7e9077:
        R.eax = ((R.edi >>> 0)) | 0; // 7e9077: mov eax, edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 7e9079: mov ecx, ebx
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e907b: mov edx, dword ptr [eax]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 7e907d: mov dword ptr [ecx], edx
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7e907f: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7e9082: mov dword ptr [ecx + 4], edx
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 7e9085: mov edx, dword ptr [eax + 8]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 7e9088: mov dword ptr [ecx + 8], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e908b: mov ax, word ptr [eax + 0xc]
        R.m.w16(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7e908f: mov word ptr [ecx + 0xc], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e9093: mov cl, byte ptr [esi + 4]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7e9096: mov edx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 7e9098: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e9099: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e909f: push edx
        R.call(0x55cb60, { n: 2, thisEcx: true, calleeClean: true }); // 7e90a0: call 0x55cb60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e90a5: test eax, eax
        if (R.zf) { pc = 0x7e90b8; continue; } // 7e90a7: je 0x7e90b8
        pc = 0x7e90a9; continue;
      case 0x7e90a9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e90a9: mov cl, byte ptr [eax + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e90ac: mov dl, byte ptr [esi + 5]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 7e90af: cmp cl, dl
        if (!R.zf) { pc = 0x7e90b8; continue; } // 7e90b1: jne 0x7e90b8
        pc = 0x7e90b3; continue;
      case 0x7e90b3:
        R.m.w32(((R.eax + 0x6) | 0) >>> 0, (R.ebp >>> 0)); // 7e90b3: mov dword ptr [eax + 6], ebp
        pc = 0x7e90cf; continue; // 7e90b6: jmp 0x7e90cf
      case 0x7e90b8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e90b8: mov dl, byte ptr [esi + 5]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e90bb: mov al, byte ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7e90be: mov ecx, dword ptr [edi]
        R.push((R.ebp >>> 0)); // 7e90c0: push ebp
        R.push((R.edx >>> 0)); // 7e90c1: push edx
        R.push((R.eax >>> 0)); // 7e90c2: push eax
        R.push((R.ecx >>> 0)); // 7e90c3: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e90c4: mov ecx, dword ptr [0xae28f0]
        R.call(0x55cb20, { n: 4, thisEcx: true, calleeClean: true }); // 7e90ca: call 0x55cb20
        pc = 0x7e90cf; continue;
      case 0x7e90cf:
        R.ebx = (R.add((R.ebx >>> 0), 0xe, 32)) | 0; // 7e90cf: add ebx, 0xe
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 7e90d2: inc ebp
        pc = 0x7e90d3; continue;
      case 0x7e90d3:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7e90d3: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 7e90d7: mov ecx, dword ptr [esi + 0x13]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7e90da: inc eax
        R.edi = (R.add((R.edi >>> 0), 0xe, 32)) | 0; // 7e90db: add edi, 0xe
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7e90de: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7e90e0: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x7e906e; continue; } // 7e90e4: jl 0x7e906e
        pc = 0x7e90e6; continue;
      case 0x7e90e6:
        R.eax = (((R.ebp + 0x64) | 0)) | 0; // 7e90e6: lea eax, [ebp + 0x64]
        R.m.w32(((R.esi + 0x13) | 0) >>> 0, (R.ebp >>> 0)); // 7e90e9: mov dword ptr [esi + 0x13], ebp
        R.m.w32(((R.esi + 0xf) | 0) >>> 0, (R.eax >>> 0)); // 7e90ec: mov dword ptr [esi + 0xf], eax
        R.edx = (((R.eax * 8) | 0)) | 0; // 7e90ef: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e90f6: sub edx, eax
        R.eax = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e90f8: mov eax, dword ptr [esi + 0xb]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7e90fb: shl edx, 1
        R.push((R.edx >>> 0)); // 7e90fd: push edx
        R.push((R.eax >>> 0)); // 7e90fe: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7e90ff: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7e9104: add esp, 8
        R.m.w32(((R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 7e9107: mov dword ptr [esi + 0xb], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e910a: test eax, eax
        R.edi = (R.pop()) | 0; // 7e910c: pop edi
        R.esi = (R.pop()) | 0; // 7e910d: pop esi
        R.ebp = (R.pop()) | 0; // 7e910e: pop ebp
        R.ebx = (R.pop()) | 0; // 7e910f: pop ebx
        if (!R.zf) { pc = 0x7e9173; continue; } // 7e9110: jne 0x7e9173
        pc = 0x7e9112; continue;
      case 0x7e9112:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7e9112: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 7e9116: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 7e911d: push ecx
        R.push((R.edx >>> 0)); // 7e911e: push edx
        R.push((R.eax >>> 0)); // 7e911f: push eax
        R.push((R.eax >>> 0)); // 7e9120: push eax
        R.push(0xa7a858); // 7e9121: push 0xa7a858
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e9126: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e912b: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7e912e: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7e9132: lea ecx, [esp + 0x104]
        R.push(0x594); // 7e9139: push 0x594
        R.push((R.eax >>> 0)); // 7e913e: push eax
        R.push((R.ecx >>> 0)); // 7e913f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e9140: call 0x90d130
        R.push((R.eax >>> 0)); // 7e9145: push eax
        R.push(0x9870e8); // 7e9146: push 0x9870e8
        R.push(0xae24d0); // 7e914b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e9150: call 0x944c9f
        R.push(0x0); // 7e9155: push 0
        R.push(0xae24d0); // 7e9157: push 0xae24d0
        R.push(0x9870e0); // 7e915c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e9161: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e9166: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7e9169: mov dword ptr [0xb67a34], 0
        pc = 0x7e9173; continue;
      case 0x7e9173:
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7e9173: add esp, 0x204
        return R.ret(0); // 7e9179: ret 
      default: throw new Error(`f_7e9050: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
