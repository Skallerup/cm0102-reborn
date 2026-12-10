// 0x94af9e – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94b5d6=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94af9e(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94af9e;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94af9e:
        R.push((R.ebx >>> 0)); // 94af9e: push ebx
        R.push((R.esi >>> 0)); // 94af9f: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 94afa0: mov esi, dword ptr [esp + 0xc]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 94afa4: xor ebx, ebx
        R.push((R.edi >>> 0)); // 94afa6: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 94afa7: mov eax, dword ptr [esi + 0xc]
        R.ecx = ((R.eax >>> 0)) | 0; // 94afaa: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 94afac: and ecx, 3
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 94afaf: cmp cl, 2
        if (!R.zf) { pc = 0x94afeb; continue; } // 94afb2: jne 0x94afeb
        pc = 0x94afb4; continue;
      case 0x94afb4:
        R.logic(((R.eax >>> 0) & 0xffff) & 0x108, 16); // 94afb4: test ax, 0x108
        if (R.zf) { pc = 0x94afeb; continue; } // 94afb8: je 0x94afeb
        pc = 0x94afba; continue;
      case 0x94afba:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 94afba: mov eax, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94afbd: mov edi, dword ptr [esi]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 94afbf: sub edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 94afc1: test edi, edi
        if (R.cLE) { pc = 0x94afeb; continue; } // 94afc3: jle 0x94afeb
        pc = 0x94afc5; continue;
      case 0x94afc5:
        R.push((R.edi >>> 0)); // 94afc5: push edi
        R.push((R.eax >>> 0)); // 94afc6: push eax
        R.push(R.m.u32(((R.esi + 0x10) | 0) >>> 0)); // 94afc7: push dword ptr [esi + 0x10]
        R.call(0x94b5d6, { n: 3, thisEcx: false, calleeClean: false }); // 94afca: call 0x94b5d6
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 94afcf: add esp, 0xc
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 94afd2: cmp eax, edi
        if (!R.zf) { pc = 0x94afe4; continue; } // 94afd4: jne 0x94afe4
        pc = 0x94afd6; continue;
      case 0x94afd6:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 94afd6: mov eax, dword ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 94afd9: test al, 0x80
        if (R.zf) { pc = 0x94afeb; continue; } // 94afdb: je 0x94afeb
        pc = 0x94afdd; continue;
      case 0x94afdd:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 94afdd: and al, 0xfd
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 94afdf: mov dword ptr [esi + 0xc], eax
        pc = 0x94afeb; continue; // 94afe2: jmp 0x94afeb
      case 0x94afe4:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0xc) | 0) >>> 0) | 0x20, 32)); // 94afe4: or dword ptr [esi + 0xc], 0x20
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 94afe8: or ebx, 0xffffffff
        pc = 0x94afeb; continue;
      case 0x94afeb:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 94afeb: mov eax, dword ptr [esi + 8]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.esi + 0x4) | 0) >>> 0) & 0x0, 32)); // 94afee: and dword ptr [esi + 4], 0
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 94aff2: mov dword ptr [esi], eax
        R.edi = (R.pop()) | 0; // 94aff4: pop edi
        R.eax = ((R.ebx >>> 0)) | 0; // 94aff5: mov eax, ebx
        R.esi = (R.pop()) | 0; // 94aff7: pop esi
        R.ebx = (R.pop()) | 0; // 94aff8: pop ebx
        return R.ret(0); // 94aff9: ret 
      default: throw new Error(`f_94af9e: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
