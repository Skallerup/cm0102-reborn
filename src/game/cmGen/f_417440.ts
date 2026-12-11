// 0x417440 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417590=1tc, 54a110=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_417440(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x417440;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x417440:
        R.push(0xffffffff); // 417440: push -1
        R.push(0x953dce); // 417442: push 0x953dce
        R.eax = (0) | 0; // 417447: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 41744d: push eax
        /* fs */ // 41744e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 417455: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 41745b: push ebx
        R.push((R.esi >>> 0)); // 41745c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 41745d: mov esi, ecx
        R.push((R.edi >>> 0)); // 41745f: push edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 417460: mov dword ptr [esp + 0xc], esi
        R.ecx = (((R.esi + 0x38) | 0)) | 0; // 417464: lea ecx, [esi + 0x38]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 417467: call 0x54a110
        R.edi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 41746c: mov edi, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 417473: xor ebx, ebx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 417475: cmp edi, ebx
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 417477: mov dword ptr [esp + 0x218], ebx
        if (!R.zf) { pc = 0x4174ac; continue; } // 41747e: jne 0x4174ac
        pc = 0x417480; continue;
      case 0x417480:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 417480: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 417484: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 41748b: push eax
        R.push((R.ecx >>> 0)); // 41748c: push ecx
        R.push((R.ebx >>> 0)); // 41748d: push ebx
        R.push((R.ebx >>> 0)); // 41748e: push ebx
        R.push(0x9880b0); // 41748f: push 0x9880b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 417494: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 417499: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 41749c: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4174a0: lea eax, [esp + 0x110]
        R.push(0x30); // 4174a7: push 0x30
        R.push((R.edx >>> 0)); // 4174a9: push edx
        pc = 0x417506; continue; // 4174aa: jmp 0x417506
      case 0x4174ac:
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, 0xffff); // 4174ac: mov word ptr [esi + 0x36], 0xffff
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xd) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 4174b2: movsx cx, byte ptr [edi + 0xd]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4174b7: movsx eax, cx
        R.m.w16(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4174ba: mov word ptr [esi + 6], cx
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4174be: mov word ptr [esi + 4], bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 4174c2: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4174c9: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 4174cb: shl edx, 1
        R.push((R.edx >>> 0)); // 4174cd: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4174ce: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4174d3: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4174d6: cmp eax, ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4174d8: mov dword ptr [esi], eax
        if (!R.zf) { pc = 0x417537; continue; } // 4174da: jne 0x417537
        pc = 0x4174dc; continue;
      case 0x4174dc:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4174dc: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4174e3: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4174e7: push eax
        R.push((R.ecx >>> 0)); // 4174e8: push ecx
        R.push((R.ebx >>> 0)); // 4174e9: push ebx
        R.push((R.ebx >>> 0)); // 4174ea: push ebx
        R.push(0x9880b0); // 4174eb: push 0x9880b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4174f0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4174f5: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4174f8: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4174ff: lea eax, [esp + 0x10]
        R.push(0x3e); // 417503: push 0x3e
        R.push((R.edx >>> 0)); // 417505: push edx
        pc = 0x417506; continue;
      case 0x417506:
        R.push((R.eax >>> 0)); // 417506: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 417507: call 0x90d130
        R.push((R.eax >>> 0)); // 41750c: push eax
        R.push(0x9870e8); // 41750d: push 0x9870e8
        R.push(0xae24d0); // 417512: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 417517: call 0x944c9f
        R.push((R.ebx >>> 0)); // 41751c: push ebx
        R.push(0xae24d0); // 41751d: push 0xae24d0
        R.push(0x9870e0); // 417522: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 417527: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 41752c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 41752f: mov dword ptr [0xb67a34], ebx
        pc = 0x417566; continue; // 417535: jmp 0x417566
      case 0x417537:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 417537: mov edx, dword ptr [edi]
        R.ecx = (((R.esi + 0x28) | 0)) | 0; // 417539: lea ecx, [esi + 0x28]
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 41753c: mov dword ptr [esi + 0x28], edx
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 41753f: mov eax, dword ptr [edi + 4]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 417542: mov dword ptr [ecx + 4], eax
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 417545: mov edx, dword ptr [edi + 8]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 417548: mov dword ptr [ecx + 8], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 41754b: mov ax, word ptr [edi + 0xc]
        R.m.w16(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 41754f: mov word ptr [ecx + 0xc], ax
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 417553: mov eax, dword ptr [esp + 0x224]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 41755a: cmp eax, ebx
        if (R.zf) { pc = 0x417566; continue; } // 41755c: je 0x417566
        pc = 0x41755e; continue;
      case 0x41755e:
        R.push((R.eax >>> 0)); // 41755e: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 41755f: mov ecx, esi
        R.call(0x417590, { n: 1, thisEcx: true, calleeClean: true }); // 417561: call 0x417590
        pc = 0x417566; continue;
      case 0x417566:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 417566: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 41756d: mov eax, esi
        R.edi = (R.pop()) | 0; // 41756f: pop edi
        R.esi = (R.pop()) | 0; // 417570: pop esi
        R.ebx = (R.pop()) | 0; // 417571: pop ebx
        /* fs */ // 417572: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 417579: add esp, 0x210
        return R.ret(2); // 41757f: ret 8
      default: throw new Error(`f_417440: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
