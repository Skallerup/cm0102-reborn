// 0x7e8510 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 556d00=2tc, 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e8510(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e8510;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e8510:
        R.push((R.ebx >>> 0)); // 7e8510: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7e8511: mov ebx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 7e8515: push edi
        R.push(0x1); // 7e8516: push 1
        R.push((R.ebx >>> 0)); // 7e8518: push ebx
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 7e8519: call 0x7e82e0
        R.edi = ((R.eax >>> 0)) | 0; // 7e851e: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7e8520: test edi, edi
        if (R.zf) { pc = 0x7e8589; continue; } // 7e8522: je 0x7e8589
        pc = 0x7e8524; continue;
      case 0x7e8524:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e8524: mov cx, word ptr [edi + 6]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 7e8528: cmp cx, -1
        if (R.zf) { pc = 0x7e8580; continue; } // 7e852c: je 0x7e8580
        pc = 0x7e852e; continue;
      case 0x7e852e:
        R.eax = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e852e: mov eax, dword ptr [0xae28f0]
        R.push((R.esi >>> 0)); // 7e8533: push esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e8534: mov si, word ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7e8539: mov eax, dword ptr [eax + 4]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7e853c: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7e853f: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7e8542: lea edx, [eax + ecx*4]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7e8545: movsx ecx, si
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7e8548: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7e854b: lea ecx, [eax + ecx*4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e854e: mov ax, word ptr [edx + 2]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7e8552: test ax, ax
        if (R.cLE) { pc = 0x7e855d; continue; } // 7e8555: jle 0x7e855d
        pc = 0x7e8557; continue;
      case 0x7e8557:
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x2) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 7e8557: add word ptr [ecx + 2], ax
        pc = 0x7e8565; continue; // 7e855b: jmp 0x7e8565
      case 0x7e855d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e855d: mov dl, byte ptr [edx]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7e855f: test dl, dl
        if (R.cLE) { pc = 0x7e8565; continue; } // 7e8561: jle 0x7e8565
        pc = 0x7e8563; continue;
      case 0x7e8563:
        R.m.w8(((R.ecx) | 0) >>> 0, R.add(R.m.u8(((R.ecx) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8)); // 7e8563: add byte ptr [ecx], dl
        pc = 0x7e8565; continue;
      case 0x7e8565:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e8565: mov dx, word ptr [edi + 6]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e8569: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e856f: push edx
        R.push((R.ebx >>> 0)); // 7e8570: push ebx
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 7e8571: call 0x556d00
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7e8576: mov word ptr [edi + 6], si
        R.esi = (R.pop()) | 0; // 7e857a: pop esi
        R.edi = (R.pop()) | 0; // 7e857b: pop edi
        R.ebx = (R.pop()) | 0; // 7e857c: pop ebx
        return R.ret(2); // 7e857d: ret 8
      case 0x7e8580:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e8580: mov ax, word ptr [esp + 0x10]
        R.m.w16(((R.edi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7e8585: mov word ptr [edi + 6], ax
        pc = 0x7e8589; continue;
      case 0x7e8589:
        R.edi = (R.pop()) | 0; // 7e8589: pop edi
        R.ebx = (R.pop()) | 0; // 7e858a: pop ebx
        return R.ret(2); // 7e858b: ret 8
      default: throw new Error(`f_7e8510: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
