// 0x53b640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e4800=4, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53b640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53b640;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53b640:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdf0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53b640: mov ax, word ptr [0xaebdf0]
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 53b646: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 53b64c: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 53b64d: mov ebx, dword ptr [esp + 0x220]
        R.push((R.edi >>> 0)); // 53b654: push edi
        R.edi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 53b655: mov edi, dword ptr [esp + 0x220]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53b65c: mov word ptr [edi], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53b65f: mov cx, word ptr [0xae3184]
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 53b666: mov word ptr [ebx], cx
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53b669: mov ecx, dword ptr [esp + 0x218]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 53b670: test ecx, ecx
        if (!R.zf) { pc = 0x53b6e0; continue; } // 53b672: jne 0x53b6e0
        pc = 0x53b674; continue;
      case 0x53b674:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53b674: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 53b678: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 53b67f: push edx
        R.push((R.eax >>> 0)); // 53b680: push eax
        R.push((R.ecx >>> 0)); // 53b681: push ecx
        R.push((R.ecx >>> 0)); // 53b682: push ecx
        R.push(0x9b5ac8); // 53b683: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53b688: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53b68d: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 53b690: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 53b694: lea edx, [esp + 0x114]
        R.push(0x3410); // 53b69b: push 0x3410
        R.push((R.ecx >>> 0)); // 53b6a0: push ecx
        R.push((R.edx >>> 0)); // 53b6a1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53b6a2: call 0x90d130
        R.push((R.eax >>> 0)); // 53b6a7: push eax
        R.push(0x9870e8); // 53b6a8: push 0x9870e8
        R.push(0xae24d0); // 53b6ad: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53b6b2: call 0x944c9f
        R.push(0x0); // 53b6b7: push 0
        R.push(0xae24d0); // 53b6b9: push 0xae24d0
        R.push(0x9870e0); // 53b6be: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53b6c3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 53b6c8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 53b6cb: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53b6d5: xor eax, eax
        R.edi = (R.pop()) | 0; // 53b6d7: pop edi
        R.ebx = (R.pop()) | 0; // 53b6d8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 53b6d9: add esp, 0x20c
        return R.ret(0); // 53b6df: ret 
      case 0x53b6e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b6e0: mov al, byte ptr [esp + 0x21c]
        R.push((R.esi >>> 0)); // 53b6e7: push esi
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 53b6e8: cmp al, 1
        if (!R.zf) { pc = 0x53b6fa; continue; } // 53b6ea: jne 0x53b6fa
        pc = 0x53b6ec; continue;
      case 0x53b6ec:
        R.eax = (R.m.u32(((R.ecx + 0x83) | 0) >>> 0)) | 0; // 53b6ec: mov eax, dword ptr [ecx + 0x83]
        R.esi = (R.m.u32(((R.ecx + 0x87) | 0) >>> 0)) | 0; // 53b6f2: mov esi, dword ptr [ecx + 0x87]
        pc = 0x53b73c; continue; // 53b6f8: jmp 0x53b73c
      case 0x53b6fa:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 53b6fa: cmp al, 2
        if (!R.zf) { pc = 0x53b714; continue; } // 53b6fc: jne 0x53b714
        pc = 0x53b6fe; continue;
      case 0x53b6fe:
        R.eax = (R.m.u32(((R.ecx + 0x8b) | 0) >>> 0)) | 0; // 53b6fe: mov eax, dword ptr [ecx + 0x8b]
        R.esi = (R.m.u32(((R.ecx + 0x8f) | 0) >>> 0)) | 0; // 53b704: mov esi, dword ptr [ecx + 0x8f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53b70a: test eax, eax
        if (R.zf) { pc = 0x53b730; continue; } // 53b70c: je 0x53b730
        pc = 0x53b70e; continue;
      case 0x53b70e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53b70e: test esi, esi
        if (!R.zf) { pc = 0x53b73c; continue; } // 53b710: jne 0x53b73c
        pc = 0x53b712; continue;
      case 0x53b712:
        pc = 0x53b730; continue; // 53b712: jmp 0x53b730
      case 0x53b714:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 53b714: cmp al, 3
        if (!R.zf) { pc = 0x53b7a6; continue; } // 53b716: jne 0x53b7a6
        pc = 0x53b71c; continue;
      case 0x53b71c:
        R.eax = (R.m.u32(((R.ecx + 0x93) | 0) >>> 0)) | 0; // 53b71c: mov eax, dword ptr [ecx + 0x93]
        R.esi = (R.m.u32(((R.ecx + 0x97) | 0) >>> 0)) | 0; // 53b722: mov esi, dword ptr [ecx + 0x97]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53b728: test eax, eax
        if (R.zf) { pc = 0x53b730; continue; } // 53b72a: je 0x53b730
        pc = 0x53b72c; continue;
      case 0x53b72c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53b72c: test esi, esi
        if (!R.zf) { pc = 0x53b73c; continue; } // 53b72e: jne 0x53b73c
        pc = 0x53b730; continue;
      case 0x53b730:
        R.eax = (R.m.u32(((R.ecx + 0x87) | 0) >>> 0)) | 0; // 53b730: mov eax, dword ptr [ecx + 0x87]
        R.esi = (R.m.u32(((R.ecx + 0x83) | 0) >>> 0)) | 0; // 53b736: mov esi, dword ptr [ecx + 0x83]
        pc = 0x53b73c; continue;
      case 0x53b73c:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53b73c: test eax, eax
        if (R.zf) { pc = 0x53b771; continue; } // 53b73e: je 0x53b771
        pc = 0x53b740; continue;
      case 0x53b740:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b740: mov cl, byte ptr [eax + 0x37]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b743: mov dl, byte ptr [eax + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b746: mov al, byte ptr [eax + 0x39]
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 53b749: mov byte ptr [esp + 0xc], cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53b74d: mov byte ptr [esp + 0x10], al
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 53b751: mov eax, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53b755: mov ecx, dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53b759: mov byte ptr [esp + 0x14], dl
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53b75d: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 53b761: push 0
        R.push((R.ecx >>> 0)); // 53b763: push ecx
        R.push((R.edx >>> 0)); // 53b764: push edx
        R.push((R.eax >>> 0)); // 53b765: push eax
        R.call(0x5e4800, { n: 4, thisEcx: false, calleeClean: false }); // 53b766: call 0x5e4800
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53b76b: add esp, 0x10
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53b76e: mov word ptr [edi], ax
        pc = 0x53b771; continue;
      case 0x53b771:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 53b771: test esi, esi
        if (R.zf) { pc = 0x53b7a6; continue; } // 53b773: je 0x53b7a6
        pc = 0x53b775; continue;
      case 0x53b775:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b775: mov al, byte ptr [esi + 0x39]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b778: mov cl, byte ptr [esi + 0x37]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53b77b: mov dl, byte ptr [esi + 0x38]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53b77e: mov byte ptr [esp + 0x10], al
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 53b782: mov byte ptr [esp + 0xc], cl
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53b786: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 53b78a: mov eax, dword ptr [esp + 0xc]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53b78e: mov byte ptr [esp + 0x14], dl
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53b792: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 53b796: push 0
        R.push((R.ecx >>> 0)); // 53b798: push ecx
        R.push((R.edx >>> 0)); // 53b799: push edx
        R.push((R.eax >>> 0)); // 53b79a: push eax
        R.call(0x5e4800, { n: 4, thisEcx: false, calleeClean: false }); // 53b79b: call 0x5e4800
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53b7a0: add esp, 0x10
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53b7a3: mov word ptr [ebx], ax
        pc = 0x53b7a6; continue;
      case 0x53b7a6:
        R.esi = (R.pop()) | 0; // 53b7a6: pop esi
        R.edi = (R.pop()) | 0; // 53b7a7: pop edi
        R.eax = (0x1) | 0; // 53b7a8: mov eax, 1
        R.ebx = (R.pop()) | 0; // 53b7ad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 53b7ae: add esp, 0x20c
        return R.ret(0); // 53b7b4: ret 
      default: throw new Error(`f_53b640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
