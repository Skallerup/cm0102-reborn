// 0x53b7c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e4800=4, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53b7c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53b7c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53b7c0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53b7c0: mov ax, word ptr [0xae3184]
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 53b7c6: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 53b7cc: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 53b7cd: mov ebx, dword ptr [esp + 0x21c]
        R.push((R.edi >>> 0)); // 53b7d4: push edi
        R.edi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 53b7d5: mov edi, dword ptr [esp + 0x21c]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53b7dc: mov word ptr [edi], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebe04) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53b7df: mov cx, word ptr [0xaebe04]
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 53b7e6: mov word ptr [ebx], cx
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53b7e9: mov ecx, dword ptr [esp + 0x218]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 53b7f0: test ecx, ecx
        if (!R.zf) { pc = 0x53b860; continue; } // 53b7f2: jne 0x53b860
        pc = 0x53b7f4; continue;
      case 0x53b7f4:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53b7f4: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 53b7f8: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 53b7ff: push edx
        R.push((R.eax >>> 0)); // 53b800: push eax
        R.push((R.ecx >>> 0)); // 53b801: push ecx
        R.push((R.ecx >>> 0)); // 53b802: push ecx
        R.push(0x9b5ac8); // 53b803: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53b808: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53b80d: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 53b810: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 53b814: lea edx, [esp + 0x114]
        R.push(0x346a); // 53b81b: push 0x346a
        R.push((R.ecx >>> 0)); // 53b820: push ecx
        R.push((R.edx >>> 0)); // 53b821: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53b822: call 0x90d130
        R.push((R.eax >>> 0)); // 53b827: push eax
        R.push(0x9870e8); // 53b828: push 0x9870e8
        R.push(0xae24d0); // 53b82d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53b832: call 0x944c9f
        R.push(0x0); // 53b837: push 0
        R.push(0xae24d0); // 53b839: push 0xae24d0
        R.push(0x9870e0); // 53b83e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53b843: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 53b848: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 53b84b: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53b855: xor eax, eax
        R.edi = (R.pop()) | 0; // 53b857: pop edi
        R.ebx = (R.pop()) | 0; // 53b858: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 53b859: add esp, 0x20c
        return R.ret(0); // 53b85f: ret 
      case 0x53b860:
        R.edx = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 53b860: mov edx, dword ptr [ecx + 0x5d]
        R.push((R.esi >>> 0)); // 53b863: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53b864: test edx, edx
        if (R.zf) { pc = 0x53b876; continue; } // 53b866: je 0x53b876
        pc = 0x53b868; continue;
      case 0x53b868:
        R.eax = (R.m.u32(((R.edx + 0x90) | 0) >>> 0)) | 0; // 53b868: mov eax, dword ptr [edx + 0x90]
        R.esi = (R.m.u32(((R.edx + 0x94) | 0) >>> 0)) | 0; // 53b86e: mov esi, dword ptr [edx + 0x94]
        pc = 0x53b87c; continue; // 53b874: jmp 0x53b87c
      case 0x53b876:
        R.eax = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 53b876: mov eax, dword ptr [ecx + 0x61]
        R.esi = (R.m.u32(((R.ecx + 0x65) | 0) >>> 0)) | 0; // 53b879: mov esi, dword ptr [ecx + 0x65]
        pc = 0x53b87c; continue;
      case 0x53b87c:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53b87c: test eax, eax
        if (R.zf) { pc = 0x53b8b1; continue; } // 53b87e: je 0x53b8b1
        pc = 0x53b880; continue;
      case 0x53b880:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b880: mov cl, byte ptr [eax + 0x37]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b883: mov dl, byte ptr [eax + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b886: mov al, byte ptr [eax + 0x39]
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 53b889: mov byte ptr [esp + 0xc], cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53b88d: mov byte ptr [esp + 0x10], al
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 53b891: mov eax, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53b895: mov ecx, dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53b899: mov byte ptr [esp + 0x14], dl
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53b89d: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 53b8a1: push 0
        R.push((R.ecx >>> 0)); // 53b8a3: push ecx
        R.push((R.edx >>> 0)); // 53b8a4: push edx
        R.push((R.eax >>> 0)); // 53b8a5: push eax
        R.call(0x5e4800, { n: 4, thisEcx: false, calleeClean: false }); // 53b8a6: call 0x5e4800
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53b8ab: add esp, 0x10
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53b8ae: mov word ptr [edi], ax
        pc = 0x53b8b1; continue;
      case 0x53b8b1:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53b8b1: test esi, esi
        if (R.zf) { pc = 0x53b8e6; continue; } // 53b8b3: je 0x53b8e6
        pc = 0x53b8b5; continue;
      case 0x53b8b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b8b5: mov al, byte ptr [esi + 0x39]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b8b8: mov cl, byte ptr [esi + 0x37]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b8bb: mov dl, byte ptr [esi + 0x38]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53b8be: mov byte ptr [esp + 0x10], al
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 53b8c2: mov byte ptr [esp + 0xc], cl
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53b8c6: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 53b8ca: mov eax, dword ptr [esp + 0xc]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53b8ce: mov byte ptr [esp + 0x14], dl
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53b8d2: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 53b8d6: push 0
        R.push((R.ecx >>> 0)); // 53b8d8: push ecx
        R.push((R.edx >>> 0)); // 53b8d9: push edx
        R.push((R.eax >>> 0)); // 53b8da: push eax
        R.call(0x5e4800, { n: 4, thisEcx: false, calleeClean: false }); // 53b8db: call 0x5e4800
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53b8e0: add esp, 0x10
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53b8e3: mov word ptr [ebx], ax
        pc = 0x53b8e6; continue;
      case 0x53b8e6:
        R.esi = (R.pop()) | 0; // 53b8e6: pop esi
        R.edi = (R.pop()) | 0; // 53b8e7: pop edi
        R.eax = (0x1) | 0; // 53b8e8: mov eax, 1
        R.ebx = (R.pop()) | 0; // 53b8ed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 53b8ee: add esp, 0x20c
        return R.ret(0); // 53b8f4: ret 
      default: throw new Error(`f_53b7c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
