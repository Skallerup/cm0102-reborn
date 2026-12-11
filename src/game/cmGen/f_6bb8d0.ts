// 0x6bb8d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 716450=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bb8d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bb8d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bb8d0:
        R.push((R.ebx >>> 0)); // 6bb8d0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6bb8d1: mov ebx, dword ptr [esp + 8]
        R.push((R.ebp >>> 0)); // 6bb8d5: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6bb8d6: mov ebp, dword ptr [esp + 0x10]
        R.edx = (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bb8da: movsx edx, byte ptr [ebx + 0x27]
        R.push((R.esi >>> 0)); // 6bb8de: push esi
        R.push((R.edi >>> 0)); // 6bb8df: push edi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6bb8e0: lea eax, [edx*8]
        R.edi = (0x14) | 0; // 6bb8e7: mov edi, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bb8ec: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bb8ee: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bb8f1: sub eax, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6bb8f3: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6bb8f6: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6bb8fd; continue;
      case 0x6bb8fd:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6bb8fd: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb900: test eax, eax
        if (R.zf) { pc = 0x6bb93f; continue; } // 6bb902: je 0x6bb93f
        pc = 0x6bb904; continue;
      case 0x6bb904:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 6bb904: cmp esi, ebx
        if (R.zf) { pc = 0x6bb937; continue; } // 6bb906: je 0x6bb937
        pc = 0x6bb908; continue;
      case 0x6bb908:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb908: mov al, byte ptr [esi + 0x19]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6bb90b: fld dword ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bb90f: test al, al
        if (!R.cL) { pc = 0x6bb925; continue; } // 6bb911: jge 0x6bb925
        pc = 0x6bb913; continue;
      case 0x6bb913:
        R.st[0] = R.st[0] * 0.16666666666666666; // 6bb913: fmul qword ptr [0x96a7a8]
        R.push((R.ecx >>> 0)); // 6bb919: push ecx
        R.st[0] = R.st[0] + 0.83; // 6bb91a: fadd qword ptr [0x96d0e8]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6bb920: fstp dword ptr [esp]
        pc = 0x6bb938; continue; // 6bb923: jmp 0x6bb938
      case 0x6bb925:
        R.st[0] = R.st[0] + 1.0; // 6bb925: fadd qword ptr [0x967890]
        R.push((R.ecx >>> 0)); // 6bb92b: push ecx
        R.st[0] = R.st[0] * 0.5; // 6bb92c: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6bb932: fstp dword ptr [esp]
        pc = 0x6bb938; continue; // 6bb935: jmp 0x6bb938
      case 0x6bb937:
        R.push((R.ebp >>> 0)); // 6bb937: push ebp
        pc = 0x6bb938; continue;
      case 0x6bb938:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bb938: mov ecx, esi
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6bb93a: call 0x716450
        pc = 0x6bb93f; continue;
      case 0x6bb93f:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6bb93f: add esi, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6bb945: dec edi
        if (!R.zf) { pc = 0x6bb8fd; continue; } // 6bb946: jne 0x6bb8fd
        pc = 0x6bb948; continue;
      case 0x6bb948:
        R.edi = (R.pop()) | 0; // 6bb948: pop edi
        R.esi = (R.pop()) | 0; // 6bb949: pop esi
        R.ebp = (R.pop()) | 0; // 6bb94a: pop ebp
        R.ebx = (R.pop()) | 0; // 6bb94b: pop ebx
        return R.ret(2); // 6bb94c: ret 8
      default: throw new Error(`f_6bb8d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
