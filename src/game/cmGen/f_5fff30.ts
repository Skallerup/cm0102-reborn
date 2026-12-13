// 0x5fff30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fff30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fff30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fff30:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5fff30: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 5fff34: sub esp, 0x24
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fff37: test eax, eax
        R.push((R.ebx >>> 0)); // 5fff39: push ebx
        R.push((R.ebp >>> 0)); // 5fff3a: push ebp
        R.push((R.esi >>> 0)); // 5fff3b: push esi
        R.push((R.edi >>> 0)); // 5fff3c: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 5fff3d: mov ebx, ecx
        if (R.zf) { pc = 0x600085; continue; } // 5fff3f: je 0x600085
        pc = 0x5fff45; continue;
      case 0x5fff45:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5fff45: mov eax, dword ptr [ebx + 4]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5fff48: mov byte ptr [esp + 0x13], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fff4d: test eax, eax
        if (R.cLE) { pc = 0x600064; continue; } // 5fff4f: jle 0x600064
        pc = 0x5fff55; continue;
      case 0x5fff55:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5fff55: xor ecx, ecx
        pc = 0x5fff57; continue;
      case 0x5fff57:
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5fff57: lea eax, [ecx + ecx*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fff5a: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fff5d: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fff5f: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fff61: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fff64: add eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fff66: lea eax, [eax + eax*2]
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 5fff69: lea ebp, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5fff6c: mov eax, dword ptr [ebx]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 5fff6e: add ebp, eax
        if (R.zf) { pc = 0x60004a; continue; } // 5fff70: je 0x60004a
        pc = 0x5fff76; continue;
      case 0x5fff76:
        R.eax = (R.m.u32(((R.ebp + 0xa6e3) | 0) >>> 0)) | 0; // 5fff76: mov eax, dword ptr [ebp + 0xa6e3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fff7c: test eax, eax
        if (R.zf) { pc = 0x600085; continue; } // 5fff7e: je 0x600085
        pc = 0x5fff84; continue;
      case 0x5fff84:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5fff84: mov eax, dword ptr [esp + 0x38]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 5fff88: mov byte ptr [esp + 0x18], 0
        R.push(0x601a10); // 5fff8d: push 0x601a10
        R.push(0x1e); // 5fff92: push 0x1e
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fff94: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5fff96: mov dword ptr [esp + 0x1c], ecx
        R.edx = (R.m.u32(((R.ebp + 0xa6eb) | 0) >>> 0)) | 0; // 5fff9a: mov edx, dword ptr [ebp + 0xa6eb]
        R.eax = (R.m.u32(((R.ebp + 0xa6e3) | 0) >>> 0)) | 0; // 5fffa0: mov eax, dword ptr [ebp + 0xa6e3]
        R.push((R.edx >>> 0)); // 5fffa6: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5fffa7: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 5fffab: push eax
        R.push((R.ecx >>> 0)); // 5fffac: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5fffad: call 0x946464
        R.ecx = ((R.eax >>> 0)) | 0; // 5fffb2: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fffb4: add esp, 0x14
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5fffb7: test ecx, ecx
        if (R.zf) { pc = 0x60004a; continue; } // 5fffb9: je 0x60004a
        pc = 0x5fffbf; continue;
      case 0x5fffbf:
        R.eax = (R.m.u32(((R.ebp + 0xa6e3) | 0) >>> 0)) | 0; // 5fffbf: mov eax, dword ptr [ebp + 0xa6e3]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fffc5: sub ecx, eax
        R.eax = (0x88888889) | 0; // 5fffc7: mov eax, 0x88888889
        { const p = BigInt(R.eax >>> 0) * BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 5fffcc: mul ecx
        R.eax = (R.m.u32(((R.ebp + 0xa6eb) | 0) >>> 0)) | 0; // 5fffce: mov eax, dword ptr [ebp + 0xa6eb]
        R.edx = (R.shr((R.edx >>> 0), 0x4, 32)) | 0; // 5fffd4: shr edx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5fffd7: dec eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5fffd8: cmp edx, eax
        if (!R.cL) { pc = 0x60000a; continue; } // 5fffda: jge 0x60000a
        pc = 0x5fffdc; continue;
      case 0x5fffdc:
        R.eax = ((R.edx >>> 0)) | 0; // 5fffdc: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5fffde: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5fffe1: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fffe3: shl eax, 1
        pc = 0x5fffe5; continue;
      case 0x5fffe5:
        R.ecx = (R.m.u32(((R.ebp + 0xa6e3) | 0) >>> 0)) | 0; // 5fffe5: mov ecx, dword ptr [ebp + 0xa6e3]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5fffeb: inc edx
        R.esi = (((R.eax + R.ecx + 0x1e) | 0)) | 0; // 5fffec: lea esi, [eax + ecx + 0x1e]
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 5ffff0: lea edi, [eax + ecx]
        R.ecx = (0x7) | 0; // 5ffff3: mov ecx, 7
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 5ffff8: add eax, 0x1e
        R.str('rep movsd'); // 5ffffb: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5ffffd: movsw word ptr es:[edi], word ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0xa6eb) | 0) >>> 0)) | 0; // 5fffff: mov ecx, dword ptr [ebp + 0xa6eb]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 600005: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 600006: cmp edx, ecx
        if (R.cL) { pc = 0x5fffe5; continue; } // 600008: jl 0x5fffe5
        pc = 0x60000a; continue;
      case 0x60000a:
        R.eax = (R.m.u32(((R.ebp + 0xa6eb) | 0) >>> 0)) | 0; // 60000a: mov eax, dword ptr [ebp + 0xa6eb]
        R.edx = ((R.eax >>> 0)) | 0; // 600010: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 600012: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 600015: sub edx, eax
        R.eax = (R.m.u32(((R.ebp + 0xa6e3) | 0) >>> 0)) | 0; // 600017: mov eax, dword ptr [ebp + 0xa6e3]
        R.m.w8(((R.eax + R.edx * 2 + -0x1a) | 0) >>> 0, 0x0); // 60001d: mov byte ptr [eax + edx*2 - 0x1a], 0
        R.eax = (R.m.u32(((R.ebp + 0xa6eb) | 0) >>> 0)) | 0; // 600022: mov eax, dword ptr [ebp + 0xa6eb]
        R.edx = (R.m.u32(((R.ebp + 0xa6e3) | 0) >>> 0)) | 0; // 600028: mov edx, dword ptr [ebp + 0xa6e3]
        R.ecx = ((R.eax >>> 0)) | 0; // 60002e: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 600030: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 600033: sub ecx, eax
        R.m.w32(((R.edx + R.ecx * 2 + -0x1e) | 0) >>> 0, 0xffffffff); // 600035: mov dword ptr [edx + ecx*2 - 0x1e], 0xffffffff
        R.eax = (R.m.u32(((R.ebp + 0xa6eb) | 0) >>> 0)) | 0; // 60003d: mov eax, dword ptr [ebp + 0xa6eb]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 600043: dec eax
        R.m.w32(((R.ebp + 0xa6eb) | 0) >>> 0, (R.eax >>> 0)); // 600044: mov dword ptr [ebp + 0xa6eb], eax
        pc = 0x60004a; continue;
      case 0x60004a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 60004a: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 60004e: inc al
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 600050: movsx ecx, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 600053: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 600057: mov eax, dword ptr [ebx + 4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 60005a: cmp ecx, eax
        if (R.cL) { pc = 0x5fff57; continue; } // 60005c: jl 0x5fff57
        pc = 0x600062; continue;
      case 0x600062:
        pc = 0x600068; continue; // 600062: jmp 0x600068
      case 0x600064:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 600064: mov ebp, dword ptr [esp + 0x38]
        pc = 0x600068; continue;
      case 0x600068:
        R.eax = (R.m.u32(((R.ebp + 0xa6eb) | 0) >>> 0)) | 0; // 600068: mov eax, dword ptr [ebp + 0xa6eb]
        R.ecx = (R.m.u32(((R.ebp + 0xa6e3) | 0) >>> 0)) | 0; // 60006e: mov ecx, dword ptr [ebp + 0xa6e3]
        R.push(0x601a10); // 600074: push 0x601a10
        R.push(0x1e); // 600079: push 0x1e
        R.push((R.eax >>> 0)); // 60007b: push eax
        R.push((R.ecx >>> 0)); // 60007c: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 60007d: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 600082: add esp, 0x10
        pc = 0x600085; continue;
      case 0x600085:
        R.edi = (R.pop()) | 0; // 600085: pop edi
        R.esi = (R.pop()) | 0; // 600086: pop esi
        R.ebp = (R.pop()) | 0; // 600087: pop ebp
        R.ebx = (R.pop()) | 0; // 600088: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 600089: add esp, 0x24
        return R.ret(1); // 60008c: ret 4
      default: throw new Error(`f_5fff30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
