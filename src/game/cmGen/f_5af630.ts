// 0x5af630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5af6e0=1tc, 5afd70=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5af630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5af630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5af630:
        R.push((R.ebp >>> 0)); // 5af630: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 5af631: mov ebp, ecx
        R.push((R.edi >>> 0)); // 5af633: push edi
        R.ecx = (0x10) | 0; // 5af634: mov ecx, 0x10
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5af639: xor eax, eax
        R.edi = ((R.ebp >>> 0)) | 0; // 5af63b: mov edi, ebp
        R.str('rep stosd'); // 5af63d: rep stosd dword ptr es:[edi], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cc270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5af63f: mov al, byte ptr [0x9cc270]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5af644: test al, al
        if (R.zf) { pc = 0x5af697; continue; } // 5af646: je 0x5af697
        pc = 0x5af648; continue;
      case 0x5af648:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5af648: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af64c: test eax, eax
        if (R.zf) { pc = 0x5af697; continue; } // 5af64e: je 0x5af697
        pc = 0x5af650; continue;
      case 0x5af650:
        R.push((R.eax >>> 0)); // 5af650: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5af651: mov ecx, ebp
        R.call(0x5af6e0, { n: 1, thisEcx: true, calleeClean: true }); // 5af653: call 0x5af6e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af658: test eax, eax
        if (!R.zf) { pc = 0x5af697; continue; } // 5af65a: jne 0x5af697
        pc = 0x5af65c; continue;
      case 0x5af65c:
        R.push((R.esi >>> 0)); // 5af65c: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5af65d: xor esi, esi
        pc = 0x5af65f; continue;
      case 0x5af65f:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5af65f: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5af664: sub eax, esi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5af666: dec eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5af667: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5af66a: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5af66d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5af670: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5af675: mov cl, byte ptr [eax + edx*2 + 0x5f]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5af679: lea eax, [eax + edx*2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5af67c: cmp cl, 1
        if (!R.zf) { pc = 0x5af689; continue; } // 5af67f: jne 0x5af689
        pc = 0x5af681; continue;
      case 0x5af681:
        R.push((R.eax >>> 0)); // 5af681: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5af682: mov ecx, ebp
        R.call(0x5afd70, { n: 1, thisEcx: true, calleeClean: true }); // 5af684: call 0x5afd70
        pc = 0x5af689; continue;
      case 0x5af689:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5af689: inc esi
        R.sub((R.esi >>> 0), 0x10, 32); // 5af68a: cmp esi, 0x10
        if (R.cL) { pc = 0x5af65f; continue; } // 5af68d: jl 0x5af65f
        pc = 0x5af68f; continue;
      case 0x5af68f:
        R.esi = (R.pop()) | 0; // 5af68f: pop esi
        R.eax = ((R.ebp >>> 0)) | 0; // 5af690: mov eax, ebp
        R.edi = (R.pop()) | 0; // 5af692: pop edi
        R.ebp = (R.pop()) | 0; // 5af693: pop ebp
        return R.ret(1); // 5af694: ret 4
      case 0x5af697:
        R.eax = ((R.ebp >>> 0)) | 0; // 5af697: mov eax, ebp
        R.edi = (R.pop()) | 0; // 5af699: pop edi
        R.ebp = (R.pop()) | 0; // 5af69a: pop ebp
        return R.ret(1); // 5af69b: ret 4
      default: throw new Error(`f_5af630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
