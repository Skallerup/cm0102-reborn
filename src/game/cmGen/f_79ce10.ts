// 0x79ce10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79ce10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79ce10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79ce10:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79ce10: mov edx, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 79ce12: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 79ce13: test edx, edx
        R.push((R.edi >>> 0)); // 79ce15: push edi
        if (R.zf) { pc = 0x79ceda; continue; } // 79ce16: je 0x79ceda
        pc = 0x79ce1c; continue;
      case 0x79ce1c:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 79ce1c: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79ce20: test eax, eax
        if (R.zf) { pc = 0x79ceda; continue; } // 79ce22: je 0x79ceda
        pc = 0x79ce28; continue;
      case 0x79ce28:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79ce28: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 79ce2a: test esi, esi
        if (R.cL) { pc = 0x79ceda; continue; } // 79ce2c: jl 0x79ceda
        pc = 0x79ce32; continue;
      case 0x79ce32:
        R.sub((R.esi >>> 0), R.m.u32(((0xae2390) | 0) >>> 0), 32); // 79ce32: cmp esi, dword ptr [0xae2390]
        if (!R.cL) { pc = 0x79ceda; continue; } // 79ce38: jge 0x79ceda
        pc = 0x79ce3e; continue;
      case 0x79ce3e:
        R.edi = ((R.esi >>> 0)) | 0; // 79ce3e: mov edi, esi
        R.push((R.ebx >>> 0)); // 79ce40: push ebx
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 79ce41: shl edi, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 79ce44: add edx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79ce46: mov bl, byte ptr [esi + edx + 0xf]
        R.esi = (((R.esi + R.edx + 0xf) | 0)) | 0; // 79ce4a: lea esi, [esi + edx + 0xf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79ce4e: mov dl, byte ptr [eax + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79ce51: add bl, dl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79ce53: mov byte ptr [esi], bl
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79ce55: mov edx, dword ptr [eax]
        R.esi = ((R.edx >>> 0)) | 0; // 79ce57: mov esi, edx
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 79ce59: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 79ce5c: add esi, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79ce5e: mov edx, dword ptr [ecx]
        R.edx = (((R.esi + R.edx + 0x8) | 0)) | 0; // 79ce60: lea edx, [esi + edx + 8]
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79ce64: movsx si, byte ptr [eax + 5]
        R.m.w16(((R.edx) | 0) >>> 0, R.add(R.m.u16(((R.edx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16)); // 79ce69: add word ptr [edx], si
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79ce6c: mov edx, dword ptr [eax]
        R.esi = ((R.edx >>> 0)) | 0; // 79ce6e: mov esi, edx
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 79ce70: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 79ce73: add esi, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79ce75: mov edx, dword ptr [ecx]
        R.edx = (((R.esi + R.edx + 0xa) | 0)) | 0; // 79ce77: lea edx, [esi + edx + 0xa]
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79ce7b: movsx si, byte ptr [eax + 6]
        R.m.w16(((R.edx) | 0) >>> 0, R.add(R.m.u16(((R.edx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16)); // 79ce80: add word ptr [edx], si
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79ce83: mov edx, dword ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79ce85: mov bl, byte ptr [eax + 6]
        R.esi = ((R.edx >>> 0)) | 0; // 79ce88: mov esi, edx
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 79ce8a: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 79ce8d: add esi, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79ce8f: mov edx, dword ptr [ecx]
        R.m.w8(((R.esi + R.edx + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79ce91: mov byte ptr [esi + edx + 0x10], bl
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79ce95: mov edx, dword ptr [eax]
        R.esi = ((R.edx >>> 0)) | 0; // 79ce97: mov esi, edx
        R.ebx = (R.pop()) | 0; // 79ce99: pop ebx
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 79ce9a: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 79ce9d: add esi, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79ce9f: mov edx, dword ptr [ecx]
        R.m.w16(((R.esi + R.edx + 0xc) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + R.edx + 0xc) | 0) >>> 0), 1, 16)); // 79cea1: inc word ptr [esi + edx + 0xc]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79cea6: mov eax, dword ptr [eax]
        R.edx = (((R.esi + R.edx + 0xc) | 0)) | 0; // 79cea8: lea edx, [esi + edx + 0xc]
        R.edx = ((R.eax >>> 0)) | 0; // 79ceac: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 79ceae: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79ceb1: add edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79ceb3: mov eax, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 79ceb5: add eax, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79ceb7: mov cx, word ptr [eax + 0xc]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 79cebb: test cx, cx
        if (R.zf) { pc = 0x79ceda; continue; } // 79cebe: je 0x79ceda
        pc = 0x79cec0; continue;
      case 0x79cec0:
        R.edx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 79cec0: movsx edx, word ptr [eax + 0xa]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 79cec4: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 79cec8: fild dword ptr [esp + 0xc]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79cecc: movsx ecx, cx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 79cecf: mov dword ptr [esp + 0xc], ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0xc) | 0) >>> 0); // 79ced3: fidiv dword ptr [esp + 0xc]
        R.m.wf32(((R.eax + 0x4) | 0) >>> 0, R.st[0]); R.fpop(); // 79ced7: fstp dword ptr [eax + 4]
        pc = 0x79ceda; continue;
      case 0x79ceda:
        R.edi = (R.pop()) | 0; // 79ceda: pop edi
        R.esi = (R.pop()) | 0; // 79cedb: pop esi
        return R.ret(1); // 79cedc: ret 4
      default: throw new Error(`f_79ce10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
