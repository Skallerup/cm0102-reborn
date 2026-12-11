// 0x929140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 929bb0=133t, 944c9f=0, 944cf1=2, 944cff=5t, 944e46=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_929140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x929140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x929140:
        R.push(0xffffffff); // 929140: push -1
        R.push(0x965e69); // 929142: push 0x965e69
        R.eax = (0) | 0; // 929147: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 92914d: push eax
        /* fs */ // 92914e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 929155: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 92915b: push ebx
        R.push((R.esi >>> 0)); // 92915c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92915d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 92915f: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 929163: call 0x682200
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 929168: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 929170: mov ecx, dword ptr [esp + 0x224]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 929177: or ebx, 0xffffffff
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, 0x0); // 92917a: mov dword ptr [esp + 0x218], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x97119c); // 929185: mov dword ptr [esi], 0x97119c
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92918b: mov word ptr [esi + 0x40], ax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 92918f: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x2); // 929192: mov byte ptr [esi + 0x42], 2
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 929196: mov dword ptr [esi + 0x1c], ebx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 929199: mov dword ptr [esi + 0x20], ebx
        pc = 0x92919c; continue;
      case 0x92919c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92919c: mov ax, word ptr [esi + 0x40]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9291a0: movsx edx, ax
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 9291a3: and edx, 0x80000001
        if (!R.sf) { pc = 0x9291b0; continue; } // 9291a9: jns 0x9291b0
        pc = 0x9291ab; continue;
      case 0x9291ab:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 9291ab: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 9291ac: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 9291af: inc edx
        pc = 0x9291b0; continue;
      case 0x9291b0:
        if (R.zf) { pc = 0x9291b8; continue; } // 9291b0: je 0x9291b8
        pc = 0x9291b2; continue;
      case 0x9291b2:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d3, 16); // 9291b2: cmp ax, 0x7d3
        if (!R.cL) { pc = 0x9291bf; continue; } // 9291b6: jge 0x9291bf
        pc = 0x9291b8; continue;
      case 0x9291b8:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9291b8: inc eax
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9291b9: mov word ptr [esi + 0x40], ax
        pc = 0x92919c; continue; // 9291bd: jmp 0x92919c
      case 0x9291bf:
        R.push(0x1); // 9291bf: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 9291c1: mov ecx, esi
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9291c3: mov byte ptr [esi + 0x50], bl
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 9291c6: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 9291ca: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9291cf: test eax, eax
        if (!R.zf) { pc = 0x929292; continue; } // 9291d1: jne 0x929292
        pc = 0x9291d7; continue;
      case 0x9291d7:
        R.push(0xc); // 9291d7: push 0xc
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.eax >>> 0)); // 9291d9: mov dword ptr [esi + 0x45], eax
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9291dc: mov byte ptr [esi + 0x44], bl
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 9291df: mov dword ptr [esi + 0x30], ebx
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x3); // 9291e2: mov dword ptr [esi + 0x2c], 3
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 9291e9: call 0x944e46
        R.push(0x5ce); // 9291ee: push 0x5ce
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 9291f3: mov dword ptr [esi + 0xc], eax
        R.call(0x944cf1, { n: 2, thisEcx: false, calleeClean: false }); // 9291f6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9291fb: add esp, 8
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 9291fe: mov dword ptr [esp + 8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 929202: test eax, eax
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 929204: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x929218; continue; } // 92920c: je 0x929218
        pc = 0x92920e; continue;
      case 0x92920e:
        R.push((R.esi >>> 0)); // 92920e: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 92920f: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 929211: call 0x49ee70
        pc = 0x92921a; continue; // 929216: jmp 0x92921a
      case 0x929218:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 929218: xor eax, eax
        pc = 0x92921a; continue;
      case 0x92921a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92921a: test eax, eax
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x0); // 92921c: mov byte ptr [esp + 0x218], 0
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 929224: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x92928b; continue; } // 929227: jne 0x92928b
        pc = 0x929229; continue;
      case 0x929229:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 929229: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 92922d: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 929234: push eax
        R.push((R.ecx >>> 0)); // 929235: push ecx
        R.push(0x0); // 929236: push 0
        R.push(0x0); // 929238: push 0
        R.push(0xad5764); // 92923a: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92923f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 929244: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 929247: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 92924b: lea eax, [esp + 0x110]
        R.push(0x54); // 929252: push 0x54
        R.push((R.edx >>> 0)); // 929254: push edx
        R.push((R.eax >>> 0)); // 929255: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 929256: call 0x90d130
        R.push((R.eax >>> 0)); // 92925b: push eax
        R.push(0x9870e8); // 92925c: push 0x9870e8
        R.push(0xae24d0); // 929261: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 929266: call 0x944c9f
        R.push(0x0); // 92926b: push 0
        R.push(0xae24d0); // 92926d: push 0xae24d0
        R.push(0x9870e0); // 929272: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 929277: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92927c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92927f: mov dword ptr [0xb67a34], 0
        pc = 0x929292; continue; // 929289: jmp 0x929292
      case 0x92928b:
        R.ecx = ((R.esi >>> 0)) | 0; // 92928b: mov ecx, esi
        R.call(0x929bb0, { n: 133, thisEcx: true, calleeClean: false }); // 92928d: call 0x929bb0
        pc = 0x929292; continue;
      case 0x929292:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 929292: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 929299: mov eax, esi
        R.esi = (R.pop()) | 0; // 92929b: pop esi
        R.ebx = (R.pop()) | 0; // 92929c: pop ebx
        /* fs */ // 92929d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 9292a4: add esp, 0x214
        return R.ret(2); // 9292aa: ret 8
      default: throw new Error(`f_929140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
