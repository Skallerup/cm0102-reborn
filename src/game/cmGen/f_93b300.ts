// 0x93b300 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9415c0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93b300(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93b300;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93b300:
        R.push((R.ebx >>> 0)); // 93b300: push ebx
        R.push((R.ebp >>> 0)); // 93b301: push ebp
        R.push((R.esi >>> 0)); // 93b302: push esi
        R.push((R.edi >>> 0)); // 93b303: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93b304: mov edi, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 93b308: push edi
        R.call(0x9415c0, { n: 1, thisEcx: false, calleeClean: false }); // 93b309: call 0x9415c0
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93b30e: mov ebp, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93b312: add esp, 4
        R.esi = ((R.ebp >>> 0)) | 0; // 93b315: mov esi, ebp
        R.ebx = (0xa) | 0; // 93b317: mov ebx, 0xa
        pc = 0x93b31c; continue;
      case 0x93b31c:
        R.push((R.edi >>> 0)); // 93b31c: push edi
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 93b31d: call 0x9415c0
        R.push((R.edi >>> 0)); // 93b322: push edi
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b323: mov word ptr [esi], ax
        R.call(0x9415c0, { n: 2, thisEcx: false, calleeClean: false }); // 93b326: call 0x9415c0
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b32b: mov word ptr [esi + 4], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93b32f: mov cx, word ptr [esi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 93b332: add cx, ax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93b335: add esp, 8
        R.m.w16(((R.esi + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93b338: mov word ptr [esi + 2], cx
        R.esi = (R.add((R.esi >>> 0), 0x6, 32)) | 0; // 93b33c: add esi, 6
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 93b33f: dec ebx
        if (!R.zf) { pc = 0x93b31c; continue; } // 93b340: jne 0x93b31c
        pc = 0x93b342; continue;
      case 0x93b342:
        R.esi = (((R.ebp + 0x54) | 0)) | 0; // 93b342: lea esi, [ebp + 0x54]
        R.ebx = (0xc) | 0; // 93b345: mov ebx, 0xc
        pc = 0x93b34a; continue;
      case 0x93b34a:
        R.push((R.edi >>> 0)); // 93b34a: push edi
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 93b34b: call 0x9415c0
        R.push((R.edi >>> 0)); // 93b350: push edi
        R.m.w16(((R.esi + -0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b351: mov word ptr [esi - 0x18], ax
        R.call(0x9415c0, { n: 2, thisEcx: false, calleeClean: false }); // 93b355: call 0x9415c0
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93b35a: mov word ptr [esi], ax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93b35d: add esp, 8
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 93b360: add esi, 2
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 93b363: dec ebx
        if (!R.zf) { pc = 0x93b34a; continue; } // 93b364: jne 0x93b34a
        pc = 0x93b366; continue;
      case 0x93b366:
        R.edi = (R.pop()) | 0; // 93b366: pop edi
        R.esi = (R.pop()) | 0; // 93b367: pop esi
        R.ebp = (R.pop()) | 0; // 93b368: pop ebp
        R.ebx = (R.pop()) | 0; // 93b369: pop ebx
        return R.ret(0); // 93b36a: ret 
      default: throw new Error(`f_93b300: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
