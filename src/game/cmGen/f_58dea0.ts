// 0x58dea0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 54cfb0=0t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58dea0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58dea0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58dea0:
        R.eax = (0) | 0; // 58dea0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 58dea6: push -1
        R.push(0x958e28); // 58dea8: push 0x958e28
        R.push((R.eax >>> 0)); // 58dead: push eax
        /* fs */ // 58deae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 58deb5: sub esp, 8
        R.push((R.ebx >>> 0)); // 58deb8: push ebx
        R.push((R.ebp >>> 0)); // 58deb9: push ebp
        R.push((R.esi >>> 0)); // 58deba: push esi
        R.push((R.edi >>> 0)); // 58debb: push edi
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 58debc: mov edi, dword ptr [esp + 0x28]
        R.esi = ((R.ecx >>> 0)) | 0; // 58dec0: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58dec2: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 58dec4: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 58dec7: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58deca: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 4 + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58decc: mov cx, word ptr [eax + edx*4 + 8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 58ded1: lea eax, [eax + edx*4]
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 58ded4: cmp word ptr [eax + 0xa], cx
        if (!R.zf) { pc = 0x58df23; continue; } // 58ded8: jne 0x58df23
        pc = 0x58deda; continue;
      case 0x58deda:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 58deda: add ecx, 5
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 58dedd: mov word ptr [eax + 8], cx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58dee1: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 58dee3: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 58dee6: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58dee9: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4 + 0x4) | 0) >>> 0)) | 0; // 58deeb: mov ecx, dword ptr [eax + edx*4 + 4]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 58deef: lea eax, [eax + edx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 58def2: test ecx, ecx
        R.eax = (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 58def4: movsx eax, word ptr [eax + 8]
        if (R.zf) { pc = 0x58df09; continue; } // 58def8: je 0x58df09
        pc = 0x58defa; continue;
      case 0x58defa:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 58defa: lea edx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 58defd: push edx
        R.push((R.ecx >>> 0)); // 58defe: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 58deff: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58df04: add esp, 8
        pc = 0x58df15; continue; // 58df07: jmp 0x58df15
      case 0x58df09:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 58df09: lea eax, [eax + eax*4]
        R.push((R.eax >>> 0)); // 58df0c: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 58df0d: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58df12: add esp, 4
        pc = 0x58df15; continue;
      case 0x58df15:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58df15: mov ecx, dword ptr [edi]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 58df17: lea edx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.edx * 2) | 0)) | 0; // 58df1a: lea ecx, [ecx + edx*2]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58df1d: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + R.ecx * 4 + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 58df1f: mov dword ptr [edx + ecx*4 + 4], eax
        pc = 0x58df23; continue;
      case 0x58df23:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58df23: mov eax, dword ptr [edi]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 58df25: mov ebp, dword ptr [esp + 0x30]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 58df29: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 58df2c: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58df2f: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 4 + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58df31: mov cx, word ptr [eax + edx*4 + 0xa]
        R.eax = (((R.eax + R.edx * 4 + 0xa) | 0)) | 0; // 58df36: lea eax, [eax + edx*4 + 0xa]
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 58df3a: lea edx, [ecx + 1]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 58df3d: mov word ptr [eax], dx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58df40: movsx eax, cx
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 58df43: lea ebx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58df46: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 58df48: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 58df4b: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58df4e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4 + 0x4) | 0) >>> 0)) | 0; // 58df50: mov ecx, dword ptr [eax + edx*4 + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58df54: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.ecx + R.ebx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 58df59: mov word ptr [ecx + ebx], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58df5d: mov ax, word ptr [ebp + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58df61: mov cx, word ptr [ebp + 0x2a]
        R.push((R.eax >>> 0)); // 58df65: push eax
        R.push((R.ecx >>> 0)); // 58df66: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58df67: lea ecx, [esp + 0x18]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 58df6b: call 0x549ef0
        R.ecx = ((R.eax >>> 0)) | 0; // 58df70: mov ecx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 58df72: mov dword ptr [esp + 0x20], 0
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 58df7a: call 0x54cfb0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58df7f: mov ecx, dword ptr [edi]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 58df81: lea edx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.edx * 2) | 0)) | 0; // 58df84: lea ecx, [ecx + edx*2]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58df87: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + 0x4) | 0) >>> 0)) | 0; // 58df89: mov ecx, dword ptr [edx + ecx*4 + 4]
        R.m.w8(((R.ecx + R.ebx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58df8d: mov byte ptr [ecx + ebx + 2], al
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58df91: mov edi, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58df93: mov ecx, dword ptr [esi]
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 58df95: lea edx, [edi + edi*4]
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 58df98: lea eax, [edi + edx*2]
        R.edi = (R.pop()) | 0; // 58df9b: pop edi
        R.esi = (R.pop()) | 0; // 58df9c: pop esi
        R.edx = (R.m.u32(((R.ecx + R.eax * 4 + 0x4) | 0) >>> 0)) | 0; // 58df9d: mov edx, dword ptr [ecx + eax*4 + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58dfa1: mov ax, word ptr [ebp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58dfa5: mov ecx, dword ptr [esp + 0x10]
        R.ebp = (R.pop()) | 0; // 58dfa9: pop ebp
        R.m.w16(((R.edx + R.ebx + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 58dfaa: mov word ptr [edx + ebx + 3], ax
        R.ebx = (R.pop()) | 0; // 58dfaf: pop ebx
        /* fs */ // 58dfb0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58dfb7: add esp, 0x14
        return R.ret(3); // 58dfba: ret 0xc
      default: throw new Error(`f_58dea0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
