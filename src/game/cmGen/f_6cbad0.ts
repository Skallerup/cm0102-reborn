// 0x6cbad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 714d30=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cbad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cbad0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cbad0:
        R.push((R.ebx >>> 0)); // 6cbad0: push ebx
        R.push((R.ebp >>> 0)); // 6cbad1: push ebp
        R.push((R.esi >>> 0)); // 6cbad2: push esi
        R.push((R.edi >>> 0)); // 6cbad3: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cbad4: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 6cbad8: mov esi, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6cbada: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbadc: mov bl, byte ptr [edi + 0x102]
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cbae2: call 0x714d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbae7: test al, al
        R.ecx = ((R.edi >>> 0)) | 0; // 6cbae9: mov ecx, edi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, R.zf ? 1 : 0); // 6cbaeb: sete byte ptr [esp + 0x14]
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6cbaf0: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6cbaf5: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbaf7: mov al, byte ptr [edi + 0x103]
        if (!R.zf) { pc = 0x6cbb0c; continue; } // 6cbafd: jne 0x6cbb0c
        pc = 0x6cbaff; continue;
      case 0x6cbaff:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6cbaff: dec al
        if (!R.sf) { pc = 0x6cbb1b; continue; } // 6cbb01: jns 0x6cbb1b
        pc = 0x6cbb03; continue;
      case 0x6cbb03:
        R.edi = (R.pop()) | 0; // 6cbb03: pop edi
        R.esi = (R.pop()) | 0; // 6cbb04: pop esi
        R.ebp = (R.pop()) | 0; // 6cbb05: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbb06: xor al, al
        R.ebx = (R.pop()) | 0; // 6cbb08: pop ebx
        return R.ret(1); // 6cbb09: ret 4
      case 0x6cbb0c:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cbb0c: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cbb0e: cmp al, 0xb
        if (R.cLE) { pc = 0x6cbb1b; continue; } // 6cbb10: jle 0x6cbb1b
        pc = 0x6cbb12; continue;
      case 0x6cbb12:
        R.edi = (R.pop()) | 0; // 6cbb12: pop edi
        R.esi = (R.pop()) | 0; // 6cbb13: pop esi
        R.ebp = (R.pop()) | 0; // 6cbb14: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbb15: xor al, al
        R.ebx = (R.pop()) | 0; // 6cbb17: pop ebx
        return R.ret(1); // 6cbb18: ret 4
      case 0x6cbb1b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 6cbb1b: cmp bl, 8
        if (!R.cL) { pc = 0x6cbb50; continue; } // 6cbb1e: jge 0x6cbb50
        pc = 0x6cbb20; continue;
      case 0x6cbb20:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbb20: movsx ecx, bl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbb23: movsx edx, al
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6cbb26: lea ecx, [ecx + ecx*2]
        R.ebp = ((R.esi >>> 0)) | 0; // 6cbb29: mov ebp, esi
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 6cbb2b: lea ecx, [edx + ecx*4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbb2e: mov dl, byte ptr [esp + 0x14]
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbb32: movsx edi, dl
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cbb35: lea ecx, [ecx + ecx*4]
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 6cbb38: add ebp, edi
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cbb3a: lea ecx, [ecx + ecx*8]
        R.sub(R.m.u8(((R.ebp + R.ecx * 2 + 0x25ee) | 0) >>> 0), 0x0, 8); // 6cbb3d: cmp byte ptr [ebp + ecx*2 + 0x25ee], 0
        if (!R.zf) { pc = 0x6cbb54; continue; } // 6cbb45: jne 0x6cbb54
        pc = 0x6cbb47; continue;
      case 0x6cbb47:
        R.edi = (R.pop()) | 0; // 6cbb47: pop edi
        R.esi = (R.pop()) | 0; // 6cbb48: pop esi
        R.ebp = (R.pop()) | 0; // 6cbb49: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cbb4a: mov al, 1
        R.ebx = (R.pop()) | 0; // 6cbb4c: pop ebx
        return R.ret(1); // 6cbb4d: ret 4
      case 0x6cbb50:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbb50: mov dl, byte ptr [esp + 0x14]
        pc = 0x6cbb54; continue;
      case 0x6cbb54:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cbb54: test bl, bl
        if (R.cLE) { pc = 0x6cbb84; continue; } // 6cbb56: jle 0x6cbb84
        pc = 0x6cbb58; continue;
      case 0x6cbb58:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbb58: movsx ecx, bl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbb5b: movsx edi, al
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6cbb5e: lea ecx, [ecx + ecx*2]
        R.ebp = ((R.esi >>> 0)) | 0; // 6cbb61: mov ebp, esi
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 6cbb63: lea ecx, [edi + ecx*4]
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbb66: movsx edi, dl
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cbb69: lea ecx, [ecx + ecx*4]
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 6cbb6c: add ebp, edi
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cbb6e: lea ecx, [ecx + ecx*8]
        R.sub(R.m.u8(((R.ebp + R.ecx * 2 + 0x1d7e) | 0) >>> 0), 0x0, 8); // 6cbb71: cmp byte ptr [ebp + ecx*2 + 0x1d7e], 0
        if (!R.zf) { pc = 0x6cbb84; continue; } // 6cbb79: jne 0x6cbb84
        pc = 0x6cbb7b; continue;
      case 0x6cbb7b:
        R.edi = (R.pop()) | 0; // 6cbb7b: pop edi
        R.esi = (R.pop()) | 0; // 6cbb7c: pop esi
        R.ebp = (R.pop()) | 0; // 6cbb7d: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cbb7e: mov al, 1
        R.ebx = (R.pop()) | 0; // 6cbb80: pop ebx
        return R.ret(1); // 6cbb81: ret 4
      case 0x6cbb84:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbb84: movsx ecx, bl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbb87: movsx eax, al
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6cbb8a: lea ecx, [ecx + ecx*2]
        R.edi = (R.pop()) | 0; // 6cbb8d: pop edi
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbb8e: movsx edx, dl
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 6cbb91: lea eax, [eax + ecx*4]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbb94: add esi, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cbb96: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cbb99: lea ecx, [eax + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x21b6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbb9c: mov al, byte ptr [esi + ecx*2 + 0x21b6]
        R.esi = (R.pop()) | 0; // 6cbba3: pop esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbba4: test al, al
        R.ebp = (R.pop()) | 0; // 6cbba6: pop ebp
        R.ebx = (R.pop()) | 0; // 6cbba7: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cbba8: sete al
        return R.ret(1); // 6cbbab: ret 4
      default: throw new Error(`f_6cbad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
