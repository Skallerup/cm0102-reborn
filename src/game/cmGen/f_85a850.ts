// 0x85a850 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 540a50=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85a850(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85a850;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85a850:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 85a850: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 85a856: push ebx
        R.push((R.ebp >>> 0)); // 85a857: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 85a858: mov ebp, dword ptr [esp + 0x20c]
        R.push((R.esi >>> 0)); // 85a85f: push esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 85a860: test ebp, ebp
        R.push((R.edi >>> 0)); // 85a862: push edi
        if (R.zf) { pc = 0x85a9a3; continue; } // 85a863: je 0x85a9a3
        pc = 0x85a869; continue;
      case 0x85a869:
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 85a869: mov edi, dword ptr [esp + 0x218]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 85a870: test edi, edi
        if (R.zf) { pc = 0x85a9a3; continue; } // 85a872: je 0x85a9a3
        pc = 0x85a878; continue;
      case 0x85a878:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a878: mov bl, byte ptr [esp + 0x21c]
        R.sub(((R.ebx >>> 0) & 0xff), 0xce, 8); // 85a87f: cmp bl, 0xce
        if (R.cL) { pc = 0x85a940; continue; } // 85a882: jl 0x85a940
        pc = 0x85a888; continue;
      case 0x85a888:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 85a888: cmp bl, 0x32
        if (!R.cLE) { pc = 0x85a940; continue; } // 85a88b: jg 0x85a940
        pc = 0x85a891; continue;
      case 0x85a891:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85a891: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 85a897: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 85a898: call 0x4cf5a0
        R.esi = ((R.eax >>> 0)) | 0; // 85a89d: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85a89f: test esi, esi
        if (R.zf) { pc = 0x85a8ea; continue; } // 85a8a1: je 0x85a8ea
        pc = 0x85a8a3; continue;
      case 0x85a8a3:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85a8a3: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85a8a6: mov ecx, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85a8a8: cmp eax, ecx
        if (R.zf) { pc = 0x85a8da; continue; } // 85a8aa: je 0x85a8da
        pc = 0x85a8ac; continue;
      case 0x85a8ac:
        R.push(0x1); // 85a8ac: push 1
        R.push(0x0); // 85a8ae: push 0
        R.push((R.edi >>> 0)); // 85a8b0: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 85a8b1: call 0x540a50
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85a8b6: mov ecx, dword ptr [esi + 4]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85a8b9: mov ebx, dword ptr [0xae23b4]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85a8bf: add ebx, ecx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85a8c1: add esp, 0xc
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 85a8c4: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85a8c7: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85a8ca: add edx, ecx
        R.ecx = (((R.ebx + R.edx * 4) | 0)) | 0; // 85a8cc: lea ecx, [ebx + edx*4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a8cf: mov bl, byte ptr [esp + 0x21c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85a8d6: cmp ecx, eax
        if (!R.zf) { pc = 0x85a8ea; continue; } // 85a8d8: jne 0x85a8ea
        pc = 0x85a8da; continue;
      case 0x85a8da:
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85a8da: mov byte ptr [esi + 0x3a], bl
        R.edi = (R.pop()) | 0; // 85a8dd: pop edi
        R.esi = (R.pop()) | 0; // 85a8de: pop esi
        R.ebp = (R.pop()) | 0; // 85a8df: pop ebp
        R.ebx = (R.pop()) | 0; // 85a8e0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85a8e1: add esp, 0x200
        return R.ret(3); // 85a8e7: ret 0xc
      case 0x85a8ea:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85a8ea: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 85a8f0: push ebp
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 85a8f1: call 0x4cf6d0
        R.esi = ((R.eax >>> 0)) | 0; // 85a8f6: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85a8f8: test esi, esi
        if (R.zf) { pc = 0x85a9a3; continue; } // 85a8fa: je 0x85a9a3
        pc = 0x85a900; continue;
      case 0x85a900:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85a900: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85a903: mov eax, dword ptr [edi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 85a905: cmp edx, eax
        if (R.zf) { pc = 0x85a930; continue; } // 85a907: je 0x85a930
        pc = 0x85a909; continue;
      case 0x85a909:
        R.push(0x1); // 85a909: push 1
        R.push(0x0); // 85a90b: push 0
        R.push((R.edi >>> 0)); // 85a90d: push edi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 85a90e: call 0x540a50
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85a913: mov ecx, dword ptr [esi + 4]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85a916: mov edi, dword ptr [0xae23b4]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 85a91c: add edi, ecx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85a91e: add esp, 0xc
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 85a921: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85a924: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85a927: add edx, ecx
        R.ecx = (((R.edi + R.edx * 4) | 0)) | 0; // 85a929: lea ecx, [edi + edx*4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85a92c: cmp ecx, eax
        if (!R.zf) { pc = 0x85a9a3; continue; } // 85a92e: jne 0x85a9a3
        pc = 0x85a930; continue;
      case 0x85a930:
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85a930: mov byte ptr [esi + 0x3a], bl
        R.edi = (R.pop()) | 0; // 85a933: pop edi
        R.esi = (R.pop()) | 0; // 85a934: pop esi
        R.ebp = (R.pop()) | 0; // 85a935: pop ebp
        R.ebx = (R.pop()) | 0; // 85a936: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85a937: add esp, 0x200
        return R.ret(3); // 85a93d: ret 0xc
      case 0x85a940:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 85a940: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 85a944: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 85a94b: push edx
        R.push((R.eax >>> 0)); // 85a94c: push eax
        R.push(0x0); // 85a94d: push 0
        R.push(0x0); // 85a94f: push 0
        R.push(0xa82b88); // 85a951: push 0xa82b88
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85a956: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85a95b: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 85a95e: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 85a962: lea edx, [esp + 0x110]
        R.push(0x332); // 85a969: push 0x332
        R.push((R.ecx >>> 0)); // 85a96e: push ecx
        R.push((R.edx >>> 0)); // 85a96f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 85a970: call 0x90d130
        R.push((R.eax >>> 0)); // 85a975: push eax
        R.push(0x9870e8); // 85a976: push 0x9870e8
        R.push(0xae24d0); // 85a97b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85a980: call 0x944c9f
        R.push(0x0); // 85a985: push 0
        R.push(0xae24d0); // 85a987: push 0xae24d0
        R.push(0x9870e0); // 85a98c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 85a991: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 85a996: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 85a999: mov dword ptr [0xb67a34], 0
        pc = 0x85a9a3; continue;
      case 0x85a9a3:
        R.edi = (R.pop()) | 0; // 85a9a3: pop edi
        R.esi = (R.pop()) | 0; // 85a9a4: pop esi
        R.ebp = (R.pop()) | 0; // 85a9a5: pop ebp
        R.ebx = (R.pop()) | 0; // 85a9a6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 85a9a7: add esp, 0x200
        return R.ret(3); // 85a9ad: ret 0xc
      default: throw new Error(`f_85a850: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
