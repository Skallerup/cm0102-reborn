// 0x576630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 682f70=1tc, 683010=2tc, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_576630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x576630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x576630:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 576630: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 576636: push ebx
        R.push((R.ebp >>> 0)); // 576637: push ebp
        R.push((R.esi >>> 0)); // 576638: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 576639: mov esi, ecx
        R.push(0x588); // 57663b: push 0x588
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 576640: xor bl, bl
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x18); // 576642: mov word ptr [esi + 0x3e], 0x18
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 576648: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 57664d: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57664f: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 576652: cmp eax, ebp
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 576654: mov dword ptr [esi + 0xb1], eax
        if (!R.zf) { pc = 0x5766c4; continue; } // 57665a: jne 0x5766c4
        pc = 0x57665c; continue;
      case 0x57665c:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 57665c: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 576660: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 576667: push eax
        R.push((R.ecx >>> 0)); // 576668: push ecx
        R.push((R.ebp >>> 0)); // 576669: push ebp
        R.push((R.ebp >>> 0)); // 57666a: push ebp
        R.push(0x9c43e8); // 57666b: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 576670: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 576675: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 576678: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 57667c: lea eax, [esp + 0x10c]
        R.push(0x1f5); // 576683: push 0x1f5
        R.push((R.edx >>> 0)); // 576688: push edx
        R.push((R.eax >>> 0)); // 576689: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57668a: call 0x90d130
        R.push((R.eax >>> 0)); // 57668f: push eax
        R.push(0x9870e8); // 576690: push 0x9870e8
        R.push(0xae24d0); // 576695: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57669a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 57669f: push ebp
        R.push(0xae24d0); // 5766a0: push 0xae24d0
        R.push(0x9870e0); // 5766a5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5766aa: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5766af: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5766b2: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5766b8: xor eax, eax
        R.esi = (R.pop()) | 0; // 5766ba: pop esi
        R.ebp = (R.pop()) | 0; // 5766bb: pop ebp
        R.ebx = (R.pop()) | 0; // 5766bc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5766bd: add esp, 0x200
        return R.ret(0); // 5766c3: ret 
      case 0x5766c4:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5766c4: mov eax, dword ptr [0xae235c]
        R.push((R.edi >>> 0)); // 5766c9: push edi
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5766ca: mov edi, dword ptr [0xae23b4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5766d0: test eax, eax
        if (R.cLE) { pc = 0x576715; continue; } // 5766d2: jle 0x576715
        pc = 0x5766d4; continue;
      case 0x5766d4:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 5766d4: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5766d7: test eax, eax
        if (R.zf) { pc = 0x576701; continue; } // 5766d9: je 0x576701
        pc = 0x5766db; continue;
      case 0x5766db:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5766db: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 5766dd: mov eax, dword ptr [0x9cf5c4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5766e2: cmp ecx, eax
        if (!R.zf) { pc = 0x576701; continue; } // 5766e4: jne 0x576701
        pc = 0x5766e6; continue;
      case 0x5766e6:
        R.push(0x0); // 5766e6: push 0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5766e8: mov al, bl
        R.push(0x0); // 5766ea: push 0
        R.push((R.edi >>> 0)); // 5766ec: push edi
        R.push((R.eax >>> 0)); // 5766ed: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5766ee: mov ecx, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5766f0: inc bl
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 5766f2: call 0x687430
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5766f7: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 5766fb: cmp dx, word ptr [esi + 0x3e]
        if (R.zf) { pc = 0x576715; continue; } // 5766ff: je 0x576715
        pc = 0x576701; continue;
      case 0x576701:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 576701: mov ecx, dword ptr [0xae235c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 576707: inc ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 576708: movsx eax, bp
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 57670b: add edi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 576711: cmp eax, ecx
        if (R.cL) { pc = 0x5766d4; continue; } // 576713: jl 0x5766d4
        pc = 0x576715; continue;
      case 0x576715:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 576715: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 576719: cmp cx, word ptr [esi + 0x3e]
        R.edi = (R.pop()) | 0; // 57671d: pop edi
        if (R.zf) { pc = 0x57672c; continue; } // 57671e: je 0x57672c
        pc = 0x576720; continue;
      case 0x576720:
        R.esi = (R.pop()) | 0; // 576720: pop esi
        R.ebp = (R.pop()) | 0; // 576721: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 576722: xor eax, eax
        R.ebx = (R.pop()) | 0; // 576724: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 576725: add esp, 0x200
        return R.ret(0); // 57672b: ret 
      case 0x57672c:
        R.push(0x4e20); // 57672c: push 0x4e20
        R.ecx = ((R.esi >>> 0)) | 0; // 576731: mov ecx, esi
        R.call(0x682f70, { n: 1, thisEcx: true, calleeClean: true }); // 576733: call 0x682f70
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 576738: mov dword ptr [esi + 0x28], eax
        R.m.w8(((R.esi + 0xe1) | 0) >>> 0, 0x1); // 57673b: mov byte ptr [esi + 0xe1], 1
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7cf, 16); // 576742: cmp word ptr [0xae2c92], 0x7cf
        R.push(0x0); // 57674b: push 0
        if (R.cBE) { pc = 0x576756; continue; } // 57674d: jbe 0x576756
        pc = 0x57674f; continue;
      case 0x57674f:
        R.push(0x2625a0); // 57674f: push 0x2625a0
        pc = 0x57675b; continue; // 576754: jmp 0x57675b
      case 0x576756:
        R.push(0x493e0); // 576756: push 0x493e0
        pc = 0x57675b; continue;
      case 0x57675b:
        R.ecx = ((R.esi >>> 0)) | 0; // 57675b: mov ecx, esi
        R.call(0x683010, { n: 2, thisEcx: true, calleeClean: true }); // 57675d: call 0x683010
        R.esi = (R.pop()) | 0; // 576762: pop esi
        R.ebp = (R.pop()) | 0; // 576763: pop ebp
        R.eax = (0x1) | 0; // 576764: mov eax, 1
        R.ebx = (R.pop()) | 0; // 576769: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57676a: add esp, 0x200
        return R.ret(0); // 576770: ret 
      default: throw new Error(`f_576630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
