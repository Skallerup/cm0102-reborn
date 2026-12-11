// 0x5afe00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b09d0=2tc, 600a50=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5afe00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5afe00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5afe00:
        R.push((R.ecx >>> 0)); // 5afe00: push ecx
        R.push((R.ebx >>> 0)); // 5afe01: push ebx
        R.push((R.ebp >>> 0)); // 5afe02: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5afe03: mov ebp, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 5afe07: push esi
        R.push((R.edi >>> 0)); // 5afe08: push edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5afe09: mov byte ptr [esp + 0x13], 0
        pc = 0x5afe0e; continue;
      case 0x5afe0e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5afe0e: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5afe12: test al, al
        if (!R.zf) { pc = 0x5afe1d; continue; } // 5afe14: jne 0x5afe1d
        pc = 0x5afe16; continue;
      case 0x5afe16:
        R.esi = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 5afe16: mov esi, dword ptr [ebp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5afe19: xor bl, bl
        pc = 0x5afe22; continue; // 5afe1b: jmp 0x5afe22
      case 0x5afe1d:
        R.esi = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5afe1d: mov esi, dword ptr [ebp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5afe20: mov bl, 1
        pc = 0x5afe22; continue;
      case 0x5afe22:
        R.push(0x0); // 5afe22: push 0
        R.push(0x0); // 5afe24: push 0
        R.push(0x1); // 5afe26: push 1
        R.push(0x0); // 5afe28: push 0
        R.push((R.esi >>> 0)); // 5afe2a: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5afe2b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5afe30: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5afe33: test eax, eax
        if (R.zf) { pc = 0x5afed9; continue; } // 5afe35: je 0x5afed9
        pc = 0x5afe3b; continue;
      case 0x5afe3b:
        R.esi = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 5afe3b: mov esi, dword ptr [esi + 0xcf]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5afe41: test esi, esi
        if (R.zf) { pc = 0x5afed9; continue; } // 5afe43: je 0x5afed9
        pc = 0x5afe49; continue;
      case 0x5afe49:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5afe49: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5afe4e: mov ecx, dword ptr [esi]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5afe50: sub eax, ecx
        R.ecx = (R.m.u32(((0xae2a60) | 0) >>> 0)) | 0; // 5afe52: mov ecx, dword ptr [0xae2a60]
        R.edi = (R.m.u32(((R.ecx + R.eax * 4 + -0x4) | 0) >>> 0)) | 0; // 5afe58: mov edi, dword ptr [ecx + eax*4 - 4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5afe5c: test edi, edi
        if (R.zf) { pc = 0x5afed9; continue; } // 5afe5e: je 0x5afed9
        pc = 0x5afe60; continue;
      case 0x5afe60:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5afe60: movsx eax, bl
        R.ecx = ((R.eax >>> 0)) | 0; // 5afe63: mov ecx, eax
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5afe65: mov esi, dword ptr [esp + 0x1c]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 5afe69: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5afe6c: add ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5afe6e: xor dl, dl
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5afe70: add esi, eax
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5afe72: mov byte ptr [esp + 0x18], dl
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 5afe76: lea ecx, [eax + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5afe79: lea ecx, [ecx + ecx*2]
        R.esi = (((R.esi + R.ecx * 4 + 0x190) | 0)) | 0; // 5afe7c: lea esi, [esi + ecx*4 + 0x190]
        pc = 0x5afe83; continue;
      case 0x5afe83:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5afe83: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5afe85: cmp eax, -1
        if (R.zf) { pc = 0x5afecb; continue; } // 5afe88: je 0x5afecb
        pc = 0x5afe8a; continue;
      case 0x5afe8a:
        R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), 0xffffffff, 32); // 5afe8a: cmp dword ptr [esi + 4], -1
        if (R.zf) { pc = 0x5afecb; continue; } // 5afe8e: je 0x5afecb
        pc = 0x5afe90; continue;
      case 0x5afe90:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 5afe90: cmp dl, 0xa
        if (R.cLE) { pc = 0x5afe9b; continue; } // 5afe93: jle 0x5afe9b
        pc = 0x5afe95; continue;
      case 0x5afe95:
        R.sub(R.m.u8(((R.esi + 0x32) | 0) >>> 0), 0xff, 8); // 5afe95: cmp byte ptr [esi + 0x32], 0xff
        if (R.zf) { pc = 0x5afecb; continue; } // 5afe99: je 0x5afecb
        pc = 0x5afe9b; continue;
      case 0x5afe9b:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5afe9b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5afe9e: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5afea1: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5afea7: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 5afeaa: lea eax, [ecx + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5afead: test eax, eax
        if (R.zf) { pc = 0x5afebd; continue; } // 5afeaf: je 0x5afebd
        pc = 0x5afeb1; continue;
      case 0x5afeb1:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5afeb1: mov ecx, dword ptr [0xae2364]
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5afeb7: mov ebx, dword ptr [eax]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 5afeb9: cmp ebx, ecx
        if (!R.cL) { pc = 0x5afecb; continue; } // 5afebb: jge 0x5afecb
        pc = 0x5afebd; continue;
      case 0x5afebd:
        R.push(0x0); // 5afebd: push 0
        R.push((R.eax >>> 0)); // 5afebf: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5afec0: mov ecx, edi
        R.call(0x5b09d0, { n: 2, thisEcx: true, calleeClean: true }); // 5afec2: call 0x5b09d0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5afec7: mov dl, byte ptr [esp + 0x18]
        pc = 0x5afecb; continue;
      case 0x5afecb:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5afecb: inc dl
        R.esi = (R.add((R.esi >>> 0), 0x49, 32)) | 0; // 5afecd: add esi, 0x49
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 5afed0: cmp dl, 0x14
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5afed3: mov byte ptr [esp + 0x18], dl
        if (R.cL) { pc = 0x5afe83; continue; } // 5afed7: jl 0x5afe83
        pc = 0x5afed9; continue;
      case 0x5afed9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5afed9: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5afedd: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5afedf: cmp al, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5afee1: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x5afe0e; continue; } // 5afee5: jl 0x5afe0e
        pc = 0x5afeeb; continue;
      case 0x5afeeb:
        R.edi = (R.pop()) | 0; // 5afeeb: pop edi
        R.esi = (R.pop()) | 0; // 5afeec: pop esi
        R.ebp = (R.pop()) | 0; // 5afeed: pop ebp
        R.ebx = (R.pop()) | 0; // 5afeee: pop ebx
        R.ecx = (R.pop()) | 0; // 5afeef: pop ecx
        return R.ret(2); // 5afef0: ret 8
      default: throw new Error(`f_5afe00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
