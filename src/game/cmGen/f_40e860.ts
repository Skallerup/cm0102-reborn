// 0x40e860 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40f4c0=0t, 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40e860(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40e860;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x40e860:
        R.push(0xffffffff); // 40e860: push -1
        R.push(0x9538a9); // 40e862: push 0x9538a9
        R.eax = (0) | 0; // 40e867: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 40e86d: push eax
        /* fs */ // 40e86e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 40e875: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 40e87b: push ebx
        R.push((R.esi >>> 0)); // 40e87c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 40e87d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 40e87f: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 40e883: call 0x682200
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40e888: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 40e890: mov ecx, dword ptr [esp + 0x224]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 40e897: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x7cc, 32)) | 0; // 40e89a: sub edx, 0x7cc
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 40e8a0: xor ebx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 40e8a2: and edx, 0x80000003
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 40e8a8: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x967614); // 40e8af: mov dword ptr [esi], 0x967614
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 40e8b5: mov word ptr [esi + 0x40], ax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 40e8b9: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 40e8bc: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 40e8c0: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 40e8c7: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40e8ce: mov byte ptr [esi + 0x50], bl
        if (!R.sf) { pc = 0x40e8d8; continue; } // 40e8d1: jns 0x40e8d8
        pc = 0x40e8d3; continue;
      case 0x40e8d3:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 40e8d3: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 40e8d4: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 40e8d7: inc edx
        pc = 0x40e8d8; continue;
      case 0x40e8d8:
        if (R.zf) { pc = 0x40e8f5; continue; } // 40e8d8: je 0x40e8f5
        pc = 0x40e8da; continue;
      case 0x40e8da:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 40e8da: inc word ptr [esi + 0x40]
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 40e8de: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7cc, 32)) | 0; // 40e8e2: sub eax, 0x7cc
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 40e8e7: and eax, 0x80000003
        if (!R.sf) { pc = 0x40e8f3; continue; } // 40e8ec: jns 0x40e8f3
        pc = 0x40e8ee; continue;
      case 0x40e8ee:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 40e8ee: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 40e8ef: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 40e8f2: inc eax
        pc = 0x40e8f3; continue;
      case 0x40e8f3:
        if (!R.zf) { pc = 0x40e8da; continue; } // 40e8f3: jne 0x40e8da
        pc = 0x40e8f5; continue;
      case 0x40e8f5:
        R.push(0x1); // 40e8f5: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 40e8f7: mov ecx, esi
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 40e8f9: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 40e8fd: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40e902: test eax, eax
        if (!R.zf) { pc = 0x40e9fd; continue; } // 40e904: jne 0x40e9fd
        pc = 0x40e90a; continue;
      case 0x40e90a:
        R.push(0xc); // 40e90a: push 0xc
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 40e90c: mov word ptr [esi + 0xd9], 0x28
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 40e915: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 40e918: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 40e91c: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x3); // 40e923: mov dword ptr [esi + 0x2c], 3
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 40e92a: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40e92f: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 40e932: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 40e934: mov dword ptr [esi + 0xc], eax
        R.call(0x40f4c0, { n: 0, thisEcx: true, calleeClean: false }); // 40e937: call 0x40f4c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40e93c: test eax, eax
        if (!R.zf) { pc = 0x40e96d; continue; } // 40e93e: jne 0x40e96d
        pc = 0x40e940; continue;
      case 0x40e940:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 40e940: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 40e944: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 40e94b: push ecx
        R.push((R.edx >>> 0)); // 40e94c: push edx
        R.push((R.ebx >>> 0)); // 40e94d: push ebx
        R.push((R.ebx >>> 0)); // 40e94e: push ebx
        R.push(0x987ba0); // 40e94f: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40e954: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40e959: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 40e95c: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 40e960: lea ecx, [esp + 0x110]
        R.push(0x53); // 40e967: push 0x53
        R.push((R.eax >>> 0)); // 40e969: push eax
        R.push((R.ecx >>> 0)); // 40e96a: push ecx
        pc = 0x40e9cf; continue; // 40e96b: jmp 0x40e9cf
      case 0x40e96d:
        R.push(0x5ce); // 40e96d: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 40e972: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40e977: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 40e97a: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 40e97e: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 40e980: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x40e994; continue; } // 40e988: je 0x40e994
        pc = 0x40e98a; continue;
      case 0x40e98a:
        R.push((R.esi >>> 0)); // 40e98a: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 40e98b: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 40e98d: call 0x49ee70
        pc = 0x40e996; continue; // 40e992: jmp 0x40e996
      case 0x40e994:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40e994: xor eax, eax
        pc = 0x40e996; continue;
      case 0x40e996:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 40e996: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40e998: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 40e99f: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x40e9fd; continue; } // 40e9a2: jne 0x40e9fd
        pc = 0x40e9a4; continue;
      case 0x40e9a4:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 40e9a4: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 40e9ab: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 40e9af: push edx
        R.push((R.eax >>> 0)); // 40e9b0: push eax
        R.push((R.ebx >>> 0)); // 40e9b1: push ebx
        R.push((R.ebx >>> 0)); // 40e9b2: push ebx
        R.push(0x987ba0); // 40e9b3: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40e9b8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40e9bd: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 40e9c0: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 40e9c7: lea edx, [esp + 0x10]
        R.push(0x5a); // 40e9cb: push 0x5a
        R.push((R.ecx >>> 0)); // 40e9cd: push ecx
        R.push((R.edx >>> 0)); // 40e9ce: push edx
        pc = 0x40e9cf; continue;
      case 0x40e9cf:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 40e9cf: call 0x90d130
        R.push((R.eax >>> 0)); // 40e9d4: push eax
        R.push(0x9870e8); // 40e9d5: push 0x9870e8
        R.push(0xae24d0); // 40e9da: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 40e9df: call 0x944c9f
        R.push((R.ebx >>> 0)); // 40e9e4: push ebx
        R.push(0xae24d0); // 40e9e5: push 0xae24d0
        R.push(0x9870e0); // 40e9ea: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 40e9ef: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40e9f4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 40e9f7: mov dword ptr [0xb67a34], ebx
        pc = 0x40e9fd; continue;
      case 0x40e9fd:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 40e9fd: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 40ea04: mov eax, esi
        R.esi = (R.pop()) | 0; // 40ea06: pop esi
        R.ebx = (R.pop()) | 0; // 40ea07: pop ebx
        /* fs */ // 40ea08: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 40ea0f: add esp, 0x214
        return R.ret(2); // 40ea15: ret 8
      default: throw new Error(`f_40e860: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
