// 0x941760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944350=1, 9445d0=2, 947998=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_941760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x941760;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x941760:
        R.push((R.ebp >>> 0)); // 941760: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 941761: mov ebp, esp
        R.push((R.esi >>> 0)); // 941763: push esi
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 941764: mov esi, dword ptr [ebp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 941767: test esi, esi
        if (R.zf) { pc = 0x9417e4; continue; } // 941769: je 0x9417e4
        pc = 0x94176b; continue;
      case 0x94176b:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94176b: mov eax, dword ptr [ebp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94176e: test eax, eax
        if (R.zf) { pc = 0x9417a1; continue; } // 941770: je 0x9417a1
        pc = 0x941772; continue;
      case 0x941772:
        R.eax = (R.m.u32(((R.esi + 0x11) | 0) >>> 0)) | 0; // 941772: mov eax, dword ptr [esi + 0x11]
        R.push(0x0); // 941775: push 0
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 941777: add eax, 0x10
        R.push((R.eax >>> 0)); // 94177a: push eax
        R.call(0x947998, { n: 2, thisEcx: false, calleeClean: false }); // 94177b: call 0x947998
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 941780: mov ecx, dword ptr [ebp + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 941783: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 941786: test eax, eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 941788: mov dword ptr [ecx], eax
        if (R.zf) { pc = 0x94179e; continue; } // 94178a: je 0x94179e
        pc = 0x94178c; continue;
      case 0x94178c:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94178c: mov edx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.edx + 0x11) | 0) >>> 0)) | 0; // 94178f: mov eax, dword ptr [edx + 0x11]
        R.push((R.eax >>> 0)); // 941792: push eax
        R.call(0x944350, { n: 1, thisEcx: false, calleeClean: false }); // 941793: call 0x944350
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 941798: add esp, 4
        R.esi = (R.pop()) | 0; // 94179b: pop esi
        R.ebp = (R.pop()) | 0; // 94179c: pop ebp
        return R.ret(0); // 94179d: ret 
      case 0x94179e:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94179e: mov esi, dword ptr [ebp + 8]
        pc = 0x9417a1; continue;
      case 0x9417a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9417a1: mov al, byte ptr [esi + 0x10]
        R.ecx = (0x1) | 0; // 9417a4: mov ecx, 1
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 9417a9: cmp al, cl
        if (!R.zf) { pc = 0x9417c9; continue; } // 9417ab: jne 0x9417c9
        pc = 0x9417ad; continue;
      case 0x9417ad:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9417ad: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.esi + 0x11) | 0) >>> 0)) | 0; // 9417af: mov edx, dword ptr [esi + 0x11]
        R.push((R.ecx >>> 0)); // 9417b2: push ecx
        R.push((R.edx >>> 0)); // 9417b3: push edx
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9417b4: call 0x9445d0
        R.eax = (R.m.u32(((R.esi + 0x11) | 0) >>> 0)) | 0; // 9417b9: mov eax, dword ptr [esi + 0x11]
        R.push((R.esi >>> 0)); // 9417bc: push esi
        R.push((R.eax >>> 0)); // 9417bd: push eax
        R.call(0x9445d0, { n: 4, thisEcx: false, calleeClean: false }); // 9417be: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9417c3: add esp, 0x10
        R.esi = (R.pop()) | 0; // 9417c6: pop esi
        R.ebp = (R.pop()) | 0; // 9417c7: pop ebp
        return R.ret(0); // 9417c8: ret 
      case 0x9417c9:
        R.eax = (R.m.u32(((R.esi + 0x11) | 0) >>> 0)) | 0; // 9417c9: mov eax, dword ptr [esi + 0x11]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0x58) | 0) >>> 0), 32); // 9417cc: cmp esi, dword ptr [eax + 0x58]
        if (!R.zf) { pc = 0x9417da; continue; } // 9417cf: jne 0x9417da
        pc = 0x9417d1; continue;
      case 0x9417d1:
        R.m.w32(((R.eax + 0x88) | 0) >>> 0, (R.ecx >>> 0)); // 9417d1: mov dword ptr [eax + 0x88], ecx
        R.esi = (R.pop()) | 0; // 9417d7: pop esi
        R.ebp = (R.pop()) | 0; // 9417d8: pop ebp
        return R.ret(0); // 9417d9: ret 
      case 0x9417da:
        R.push((R.esi >>> 0)); // 9417da: push esi
        R.push((R.eax >>> 0)); // 9417db: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 9417dc: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9417e1: add esp, 8
        pc = 0x9417e4; continue;
      case 0x9417e4:
        R.esi = (R.pop()) | 0; // 9417e4: pop esi
        R.ebp = (R.pop()) | 0; // 9417e5: pop ebp
        return R.ret(0); // 9417e6: ret 
      default: throw new Error(`f_941760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
