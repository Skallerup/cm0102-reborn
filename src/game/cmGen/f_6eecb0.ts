// 0x6eecb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5270=1tc, 6c38c0=1tc, 6c38f0=1tc, 6ec010=0t, 6f44a0=2t, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6f05e8_1u = [0x0, 0x0, 0x1, 0x2, 0x2, 0x2, 0x3, 0x3, 0x3, 0x1, 0x3, 0x3, 0x1, 0x1, 0x1, 0x4, 0x4, 0x4, 0x4, 0x1, 0x5, 0x6, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x3, 0x3, 0x3, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x7, 0x7, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x5, 0x5, 0x2, 0x5, 0x5, 0x5, 0x2, 0x1, 0x6, 0x3, 0x3, 0x1, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x53, 0x56, 0x8b, 0xf1, 0x33, 0xdb, 0x8b, 0x86, 0x9e, 0x1, 0x0, 0x0, 0x3b, 0xc3, 0xf, 0x84, 0x1c, 0x3, 0x0, 0x0, 0x8b, 0x80, 0x82, 0xf5, 0x0, 0x0, 0x3b, 0xc3, 0x74, 0x3c, 0x8b, 0x88, 0x9e, 0x1, 0x0, 0x0, 0x89, 0x99, 0x86, 0x47, 0x0, 0x0, 0x8b, 0x90, 0x9e, 0x1, 0x0, 0x0, 0xc6, 0x82, 0xae, 0x8e, 0x0, 0x0, 0xff, 0x8b, 0x88, 0x9e, 0x1, 0x0, 0x0, 0x89, 0x99, 0x82, 0xf5, 0x0, 0x0, 0x8b, 0x90, 0x9e, 0x1, 0x0, 0x0, 0x88, 0x9a, 0xa7, 0x1, 0x0, 0x0, 0x66, 0x89, 0x58, 0x29, 0x66, 0x89, 0x98, 0x9c, 0x1, 0x0, 0x0, 0x8b, 0x86, 0x9e, 0x1, 0x0, 0x0, 0x88, 0x98, 0xa4, 0x1, 0x0, 0x0, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x88, 0x99, 0xa7, 0x1, 0x0, 0x0, 0x8b, 0x96, 0x9e, 0x1, 0x0, 0x0, 0x88, 0x9a, 0xcd, 0x1, 0x0, 0x0, 0x8b, 0x86, 0x9e, 0x1, 0x0, 0x0, 0x89, 0x98, 0x86, 0x47, 0x0, 0x0, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x8b, 0x81, 0x76, 0xf5, 0x0, 0x0, 0x3b, 0xc3, 0xf, 0x84, 0xda, 0x0, 0x0, 0x0, 0x8a, 0x56, 0x27, 0x8a, 0x48, 0x27, 0x3a, 0xd1, 0xf, 0x85, 0xcc, 0x0, 0x0, 0x0, 0x8a, 0x48, 0x2, 0x56, 0xfe, 0xc1, 0x88, 0x48, 0x2, 0x8b, 0x8e, 0x9e];

export function f_6eecb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6eecb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6eecb0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6eecb0: sub esp, 8
        R.push((R.ebx >>> 0)); // 6eecb3: push ebx
        R.push((R.ebp >>> 0)); // 6eecb4: push ebp
        R.push((R.esi >>> 0)); // 6eecb5: push esi
        R.push((R.edi >>> 0)); // 6eecb6: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 6eecb7: mov esi, ecx
        R.call(0x6ec010, { n: 0, thisEcx: true, calleeClean: false }); // 6eecb9: call 0x6ec010
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eecbe: mov eax, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eecc1: mov al, byte ptr [eax + 0xf]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6eecc4: cmp al, 0xf
        if (R.cLE) { pc = 0x6eeccc; continue; } // 6eecc6: jle 0x6eeccc
        pc = 0x6eecc8; continue;
      case 0x6eecc8:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 6eecc8: mov bl, 0x14
        pc = 0x6eecea; continue; // 6eecca: jmp 0x6eecea
      case 0x6eeccc:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eeccc: movsx ecx, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6eeccf: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6eecd3: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6eecd7: fmul qword ptr [0x969040]
        R.st[0] = R.st[0] + 5.0; // 6eecdd: fadd qword ptr [0x9688a0]
        R.ftol(); // 6eece3: call 0x945640
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6eece8: mov bl, al
        pc = 0x6eecea; continue;
      case 0x6eecea:
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, 0x0); // 6eecea: mov word ptr [esi + 0x37], 0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eecf0: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eecf6: test ecx, ecx
        if (R.zf) { pc = 0x6eed02; continue; } // 6eecf8: je 0x6eed02
        pc = 0x6eecfa; continue;
      case 0x6eecfa:
        R.push((R.esi >>> 0)); // 6eecfa: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eecfb: call 0x6c38c0
        pc = 0x6eed04; continue; // 6eed00: jmp 0x6eed04
      case 0x6eed02:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eed02: xor eax, eax
        pc = 0x6eed04; continue;
      case 0x6eed04:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6eed04: test al, 1
        if (R.zf) { pc = 0x6eed15; continue; } // 6eed06: je 0x6eed15
        pc = 0x6eed08; continue;
      case 0x6eed08:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6eed08: movsx dx, bl
        R.eax = (((R.edx + R.edx + -0x28) | 0)) | 0; // 6eed0c: lea eax, [edx + edx - 0x28]
        pc = 0x6ef095; continue; // 6eed10: jmp 0x6ef095
      case 0x6eed15:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eed15: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eed1b: test ecx, ecx
        if (R.zf) { pc = 0x6eed27; continue; } // 6eed1d: je 0x6eed27
        pc = 0x6eed1f; continue;
      case 0x6eed1f:
        R.push((R.esi >>> 0)); // 6eed1f: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eed20: call 0x6c38c0
        pc = 0x6eed29; continue; // 6eed25: jmp 0x6eed29
      case 0x6eed27:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eed27: xor eax, eax
        pc = 0x6eed29; continue;
      case 0x6eed29:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6eed29: test al, 2
        if (R.zf) { pc = 0x6eed48; continue; } // 6eed2b: je 0x6eed48
        pc = 0x6eed2d; continue;
      case 0x6eed2d:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eed2d: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (0x14) | 0; // 6eed30: mov eax, 0x14
        R.edx = (((R.m.u8(((R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eed35: movsx edx, byte ptr [ecx + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eed39: sub eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6eed3b: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6eed3f: fild dword ptr [esp + 0x10]
        pc = 0x6ef08a; continue; // 6eed43: jmp 0x6ef08a
      case 0x6eed48:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eed48: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eed4e: test ecx, ecx
        if (R.zf) { pc = 0x6eed5a; continue; } // 6eed50: je 0x6eed5a
        pc = 0x6eed52; continue;
      case 0x6eed52:
        R.push((R.esi >>> 0)); // 6eed52: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eed53: call 0x6c38c0
        pc = 0x6eed5c; continue; // 6eed58: jmp 0x6eed5c
      case 0x6eed5a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eed5a: xor eax, eax
        pc = 0x6eed5c; continue;
      case 0x6eed5c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6eed5c: test al, 4
        if (R.zf) { pc = 0x6eed7b; continue; } // 6eed5e: je 0x6eed7b
        pc = 0x6eed60; continue;
      case 0x6eed60:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eed60: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (0x14) | 0; // 6eed63: mov eax, 0x14
        R.edx = (((R.m.u8(((R.ecx + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eed68: movsx edx, byte ptr [ecx + 0x11]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eed6c: sub eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6eed6e: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6eed72: fild dword ptr [esp + 0x10]
        pc = 0x6ef08a; continue; // 6eed76: jmp 0x6ef08a
      case 0x6eed7b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eed7b: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eed81: test ecx, ecx
        if (R.zf) { pc = 0x6eed8d; continue; } // 6eed83: je 0x6eed8d
        pc = 0x6eed85; continue;
      case 0x6eed85:
        R.push((R.esi >>> 0)); // 6eed85: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eed86: call 0x6c38c0
        pc = 0x6eed8f; continue; // 6eed8b: jmp 0x6eed8f
      case 0x6eed8d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eed8d: xor eax, eax
        pc = 0x6eed8f; continue;
      case 0x6eed8f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eed8f: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6eed95: test al, 8
        if (R.zf) { pc = 0x6eef45; continue; } // 6eed97: je 0x6eef45
        pc = 0x6eed9d; continue;
      case 0x6eed9d:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eed9d: test ecx, ecx
        if (R.zf) { pc = 0x6eeda9; continue; } // 6eed9f: je 0x6eeda9
        pc = 0x6eeda1; continue;
      case 0x6eeda1:
        R.push((R.esi >>> 0)); // 6eeda1: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eeda2: call 0x6c38c0
        pc = 0x6eedab; continue; // 6eeda7: jmp 0x6eedab
      case 0x6eeda9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eeda9: xor eax, eax
        pc = 0x6eedab; continue;
      case 0x6eedab:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6eedab: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6eedb0: test ax, ax
        if (!R.zf) { pc = 0x6eede8; continue; } // 6eedb3: jne 0x6eede8
        pc = 0x6eedb5; continue;
      case 0x6eedb5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eedb5: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eedbb: test ecx, ecx
        if (R.zf) { pc = 0x6eedc7; continue; } // 6eedbd: je 0x6eedc7
        pc = 0x6eedbf; continue;
      case 0x6eedbf:
        R.push((R.esi >>> 0)); // 6eedbf: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eedc0: call 0x6c38c0
        pc = 0x6eedc9; continue; // 6eedc5: jmp 0x6eedc9
      case 0x6eedc7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eedc7: xor eax, eax
        pc = 0x6eedc9; continue;
      case 0x6eedc9:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6eedc9: test al, 0x80
        if (!R.zf) { pc = 0x6eede8; continue; } // 6eedcb: jne 0x6eede8
        pc = 0x6eedcd; continue;
      case 0x6eedcd:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eedcd: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (0x14) | 0; // 6eedd0: mov eax, 0x14
        R.edx = (((R.m.u8(((R.ecx + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eedd5: movsx edx, byte ptr [ecx + 0x12]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eedd9: sub eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6eeddb: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6eeddf: fild dword ptr [esp + 0x10]
        pc = 0x6ef08a; continue; // 6eede3: jmp 0x6ef08a
      case 0x6eede8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eede8: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eedee: test ecx, ecx
        if (R.zf) { pc = 0x6eedfa; continue; } // 6eedf0: je 0x6eedfa
        pc = 0x6eedf2; continue;
      case 0x6eedf2:
        R.push((R.esi >>> 0)); // 6eedf2: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eedf3: call 0x6c38f0
        pc = 0x6eedfc; continue; // 6eedf8: jmp 0x6eedfc
      case 0x6eedfa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eedfa: xor eax, eax
        pc = 0x6eedfc; continue;
      case 0x6eedfc:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6eedfc: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6eee01: test ax, ax
        if (!R.zf) { pc = 0x6eee1e; continue; } // 6eee04: jne 0x6eee1e
        pc = 0x6eee06; continue;
      case 0x6eee06:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eee06: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eee0c: test ecx, ecx
        if (R.zf) { pc = 0x6eee18; continue; } // 6eee0e: je 0x6eee18
        pc = 0x6eee10; continue;
      case 0x6eee10:
        R.push((R.esi >>> 0)); // 6eee10: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eee11: call 0x6c38f0
        pc = 0x6eee1a; continue; // 6eee16: jmp 0x6eee1a
      case 0x6eee18:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eee18: xor eax, eax
        pc = 0x6eee1a; continue;
      case 0x6eee1a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6eee1a: test al, 0x80
        if (R.zf) { pc = 0x6eee8e; continue; } // 6eee1c: je 0x6eee8e
        pc = 0x6eee1e; continue;
      case 0x6eee1e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eee1e: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eee24: test ecx, ecx
        if (R.zf) { pc = 0x6eee30; continue; } // 6eee26: je 0x6eee30
        pc = 0x6eee28; continue;
      case 0x6eee28:
        R.push((R.esi >>> 0)); // 6eee28: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eee29: call 0x6c38f0
        pc = 0x6eee32; continue; // 6eee2e: jmp 0x6eee32
      case 0x6eee30:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eee30: xor eax, eax
        pc = 0x6eee32; continue;
      case 0x6eee32:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6eee32: test al, 8
        if (!R.zf) { pc = 0x6eef2a; continue; } // 6eee34: jne 0x6eef2a
        pc = 0x6eee3a; continue;
      case 0x6eee3a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eee3a: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eee40: test ecx, ecx
        if (R.zf) { pc = 0x6eee4c; continue; } // 6eee42: je 0x6eee4c
        pc = 0x6eee44; continue;
      case 0x6eee44:
        R.push((R.esi >>> 0)); // 6eee44: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eee45: call 0x6c38f0
        pc = 0x6eee4e; continue; // 6eee4a: jmp 0x6eee4e
      case 0x6eee4c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eee4c: xor eax, eax
        pc = 0x6eee4e; continue;
      case 0x6eee4e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6eee4e: test al, 0x10
        if (!R.zf) { pc = 0x6eef2a; continue; } // 6eee50: jne 0x6eef2a
        pc = 0x6eee56; continue;
      case 0x6eee56:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eee56: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eee5c: test ecx, ecx
        if (R.zf) { pc = 0x6eee68; continue; } // 6eee5e: je 0x6eee68
        pc = 0x6eee60; continue;
      case 0x6eee60:
        R.push((R.esi >>> 0)); // 6eee60: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eee61: call 0x6c38f0
        pc = 0x6eee6a; continue; // 6eee66: jmp 0x6eee6a
      case 0x6eee68:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eee68: xor eax, eax
        pc = 0x6eee6a; continue;
      case 0x6eee6a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6eee6a: test al, 0x20
        if (!R.zf) { pc = 0x6eef2a; continue; } // 6eee6c: jne 0x6eef2a
        pc = 0x6eee72; continue;
      case 0x6eee72:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eee72: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eee78: test ecx, ecx
        if (R.zf) { pc = 0x6eee84; continue; } // 6eee7a: je 0x6eee84
        pc = 0x6eee7c; continue;
      case 0x6eee7c:
        R.push((R.esi >>> 0)); // 6eee7c: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eee7d: call 0x6c38f0
        pc = 0x6eee86; continue; // 6eee82: jmp 0x6eee86
      case 0x6eee84:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eee84: xor eax, eax
        pc = 0x6eee86; continue;
      case 0x6eee86:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6eee86: test al, 0x40
        if (!R.zf) { pc = 0x6eef2a; continue; } // 6eee88: jne 0x6eef2a
        pc = 0x6eee8e; continue;
      case 0x6eee8e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eee8e: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eee94: test ecx, ecx
        if (R.zf) { pc = 0x6eeea0; continue; } // 6eee96: je 0x6eeea0
        pc = 0x6eee98; continue;
      case 0x6eee98:
        R.push((R.esi >>> 0)); // 6eee98: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eee99: call 0x6c38f0
        pc = 0x6eeea2; continue; // 6eee9e: jmp 0x6eeea2
      case 0x6eeea0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eeea0: xor eax, eax
        pc = 0x6eeea2; continue;
      case 0x6eeea2:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6eeea2: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6eeea7: test ax, ax
        if (!R.zf) { pc = 0x6eeec4; continue; } // 6eeeaa: jne 0x6eeec4
        pc = 0x6eeeac; continue;
      case 0x6eeeac:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eeeac: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eeeb2: test ecx, ecx
        if (R.zf) { pc = 0x6eeebe; continue; } // 6eeeb4: je 0x6eeebe
        pc = 0x6eeeb6; continue;
      case 0x6eeeb6:
        R.push((R.esi >>> 0)); // 6eeeb6: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eeeb7: call 0x6c38f0
        pc = 0x6eeec0; continue; // 6eeebc: jmp 0x6eeec0
      case 0x6eeebe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eeebe: xor eax, eax
        pc = 0x6eeec0; continue;
      case 0x6eeec0:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6eeec0: test al, 0x80
        if (R.zf) { pc = 0x6eeef4; continue; } // 6eeec2: je 0x6eeef4
        pc = 0x6eeec4; continue;
      case 0x6eeec4:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eeec4: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eeeca: test ecx, ecx
        if (R.zf) { pc = 0x6eeed6; continue; } // 6eeecc: je 0x6eeed6
        pc = 0x6eeece; continue;
      case 0x6eeece:
        R.push((R.esi >>> 0)); // 6eeece: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eeecf: call 0x6c38f0
        pc = 0x6eeed8; continue; // 6eeed4: jmp 0x6eeed8
      case 0x6eeed6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eeed6: xor eax, eax
        pc = 0x6eeed8; continue;
      case 0x6eeed8:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6eeed8: test al, 4
        if (!R.zf) { pc = 0x6eef0f; continue; } // 6eeeda: jne 0x6eef0f
        pc = 0x6eeedc; continue;
      case 0x6eeedc:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eeedc: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eeee2: test ecx, ecx
        if (R.zf) { pc = 0x6eeeee; continue; } // 6eeee4: je 0x6eeeee
        pc = 0x6eeee6; continue;
      case 0x6eeee6:
        R.push((R.esi >>> 0)); // 6eeee6: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6eeee7: call 0x6c38f0
        pc = 0x6eeef0; continue; // 6eeeec: jmp 0x6eeef0
      case 0x6eeeee:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eeeee: xor eax, eax
        pc = 0x6eeef0; continue;
      case 0x6eeef0:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6eeef0: test al, 2
        if (!R.zf) { pc = 0x6eef0f; continue; } // 6eeef2: jne 0x6eef0f
        pc = 0x6eeef4; continue;
      case 0x6eeef4:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eeef4: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (0x14) | 0; // 6eeef7: mov eax, 0x14
        R.edx = (((R.m.u8(((R.ecx + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eeefc: movsx edx, byte ptr [ecx + 0x12]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eef00: sub eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6eef02: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6eef06: fild dword ptr [esp + 0x10]
        pc = 0x6ef08a; continue; // 6eef0a: jmp 0x6ef08a
      case 0x6eef0f:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eef0f: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (0x14) | 0; // 6eef12: mov eax, 0x14
        R.edx = (((R.m.u8(((R.ecx + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eef17: movsx edx, byte ptr [ecx + 0x11]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eef1b: sub eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6eef1d: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6eef21: fild dword ptr [esp + 0x10]
        pc = 0x6ef08a; continue; // 6eef25: jmp 0x6ef08a
      case 0x6eef2a:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eef2a: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (0x14) | 0; // 6eef2d: mov eax, 0x14
        R.edx = (((R.m.u8(((R.ecx + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eef32: movsx edx, byte ptr [ecx + 0x16]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eef36: sub eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6eef38: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6eef3c: fild dword ptr [esp + 0x10]
        pc = 0x6ef08a; continue; // 6eef40: jmp 0x6ef08a
      case 0x6eef45:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eef45: test ecx, ecx
        if (R.zf) { pc = 0x6eef51; continue; } // 6eef47: je 0x6eef51
        pc = 0x6eef49; continue;
      case 0x6eef49:
        R.push((R.esi >>> 0)); // 6eef49: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eef4a: call 0x6c38c0
        pc = 0x6eef53; continue; // 6eef4f: jmp 0x6eef53
      case 0x6eef51:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eef51: xor eax, eax
        pc = 0x6eef53; continue;
      case 0x6eef53:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6eef53: test al, 0x10
        if (R.zf) { pc = 0x6eef7f; continue; } // 6eef55: je 0x6eef7f
        pc = 0x6eef57; continue;
      case 0x6eef57:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6eef57: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eef5a: movsx ecx, byte ptr [eax + 0x14]
        R.eax = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eef5e: movsx eax, byte ptr [eax + 0x13]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 6eef62: add ecx, -5
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6eef65: cmp ecx, eax
        if (R.cLE) { pc = 0x6eef6b; continue; } // 6eef67: jle 0x6eef6b
        pc = 0x6eef69; continue;
      case 0x6eef69:
        R.eax = ((R.ecx >>> 0)) | 0; // 6eef69: mov eax, ecx
        pc = 0x6eef6b; continue;
      case 0x6eef6b:
        R.ecx = (0x14) | 0; // 6eef6b: mov ecx, 0x14
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eef70: sub ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6eef72: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6eef76: fild dword ptr [esp + 0x10]
        pc = 0x6ef08a; continue; // 6eef7a: jmp 0x6ef08a
      case 0x6eef7f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eef7f: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eef85: test ecx, ecx
        if (R.zf) { pc = 0x6eef91; continue; } // 6eef87: je 0x6eef91
        pc = 0x6eef89; continue;
      case 0x6eef89:
        R.push((R.esi >>> 0)); // 6eef89: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eef8a: call 0x6c38c0
        pc = 0x6eef93; continue; // 6eef8f: jmp 0x6eef93
      case 0x6eef91:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eef91: xor eax, eax
        pc = 0x6eef93; continue;
      case 0x6eef93:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eef93: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6eef99: test al, 0x20
        if (R.zf) { pc = 0x6ef062; continue; } // 6eef9b: je 0x6ef062
        pc = 0x6eefa1; continue;
      case 0x6eefa1:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eefa1: test ecx, ecx
        if (R.zf) { pc = 0x6eefad; continue; } // 6eefa3: je 0x6eefad
        pc = 0x6eefa5; continue;
      case 0x6eefa5:
        R.push((R.esi >>> 0)); // 6eefa5: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eefa6: call 0x6c38c0
        pc = 0x6eefaf; continue; // 6eefab: jmp 0x6eefaf
      case 0x6eefad:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eefad: xor eax, eax
        pc = 0x6eefaf; continue;
      case 0x6eefaf:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6eefaf: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6eefb4: test ax, ax
        if (!R.zf) { pc = 0x6ef04a; continue; } // 6eefb7: jne 0x6ef04a
        pc = 0x6eefbd; continue;
      case 0x6eefbd:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eefbd: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eefc3: test ecx, ecx
        if (R.zf) { pc = 0x6eefcf; continue; } // 6eefc5: je 0x6eefcf
        pc = 0x6eefc7; continue;
      case 0x6eefc7:
        R.push((R.esi >>> 0)); // 6eefc7: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6eefc8: call 0x6c38c0
        pc = 0x6eefd1; continue; // 6eefcd: jmp 0x6eefd1
      case 0x6eefcf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eefcf: xor eax, eax
        pc = 0x6eefd1; continue;
      case 0x6eefd1:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6eefd1: test al, 0x80
        if (!R.zf) { pc = 0x6ef04a; continue; } // 6eefd3: jne 0x6ef04a
        pc = 0x6eefd5; continue;
      case 0x6eefd5:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eefd5: movsx eax, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eefd9: mov dl, byte ptr [esi + 0x19]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6eefdc: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 6eefdf: push edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6eefe0: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eefe3: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6eefe5: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6eefe8: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6eefeb: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6eeff1: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 6eeff4: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6eeffb: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x200000, 32)) | 0; // 6ef000: and eax, 0x200000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ef005: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6ef007: or eax, ecx
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef009: mov eax, dword ptr [esi + 0x6d]
        if (R.zf) { pc = 0x6ef023; continue; } // 6ef00c: je 0x6ef023
        pc = 0x6ef00e; continue;
      case 0x6ef00e:
        R.edx = (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef00e: movsx edx, byte ptr [eax + 0x1a]
        R.eax = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef012: movsx eax, byte ptr [eax + 0x14]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6ef016: imul edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6ef019: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6ef01d: fild dword ptr [esp + 0x10]
        pc = 0x6ef036; continue; // 6ef021: jmp 0x6ef036
      case 0x6ef023:
        R.ecx = (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef023: movsx ecx, byte ptr [eax + 0x15]
        R.edx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef027: movsx edx, byte ptr [eax + 0x14]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6ef02b: imul ecx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6ef02e: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6ef032: fild dword ptr [esp + 0x10]
        pc = 0x6ef036; continue;
      case 0x6ef036:
        R.st[0] = R.st[0] * 0.05; // 6ef036: fmul qword ptr [0x967888]
        R.st[0] = 20.0 - R.st[0]; // 6ef03c: fsubr qword ptr [0x968ea8]
        R.st[0] = R.st[0] + 0.5; // 6ef042: fadd qword ptr [0x968968]
        pc = 0x6ef08a; continue; // 6ef048: jmp 0x6ef08a
      case 0x6ef04a:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef04a: mov eax, dword ptr [esi + 0x6d]
        R.edx = (0x14) | 0; // 6ef04d: mov edx, 0x14
        R.ecx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef052: movsx ecx, byte ptr [eax + 0x14]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ef056: sub edx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6ef058: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6ef05c: fild dword ptr [esp + 0x10]
        pc = 0x6ef08a; continue; // 6ef060: jmp 0x6ef08a
      case 0x6ef062:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef062: test ecx, ecx
        if (R.zf) { pc = 0x6ef06e; continue; } // 6ef064: je 0x6ef06e
        pc = 0x6ef066; continue;
      case 0x6ef066:
        R.push((R.esi >>> 0)); // 6ef066: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef067: call 0x6c38c0
        pc = 0x6ef070; continue; // 6ef06c: jmp 0x6ef070
      case 0x6ef06e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef06e: xor eax, eax
        pc = 0x6ef070; continue;
      case 0x6ef070:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6ef070: test al, 0x40
        if (R.zf) { pc = 0x6ef099; continue; } // 6ef072: je 0x6ef099
        pc = 0x6ef074; continue;
      case 0x6ef074:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef074: mov eax, dword ptr [esi + 0x6d]
        R.edx = (0x14) | 0; // 6ef077: mov edx, 0x14
        R.ecx = (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef07c: movsx ecx, byte ptr [eax + 0x15]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ef080: sub edx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6ef082: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6ef086: fild dword ptr [esp + 0x10]
        pc = 0x6ef08a; continue;
      case 0x6ef08a:
        R.st[0] = R.st[0] * -1.5; // 6ef08a: fmul qword ptr [0x96d740]
        R.ftol(); // 6ef090: call 0x945640
        pc = 0x6ef095; continue;
      case 0x6ef095:
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef095: add word ptr [esi + 0x37], ax
        pc = 0x6ef099; continue;
      case 0x6ef099:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef099: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef09f: test ecx, ecx
        if (R.zf) { pc = 0x6ef0ab; continue; } // 6ef0a1: je 0x6ef0ab
        pc = 0x6ef0a3; continue;
      case 0x6ef0a3:
        R.push((R.esi >>> 0)); // 6ef0a3: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef0a4: call 0x6c38c0
        pc = 0x6ef0ad; continue; // 6ef0a9: jmp 0x6ef0ad
      case 0x6ef0ab:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef0ab: xor eax, eax
        pc = 0x6ef0ad; continue;
      case 0x6ef0ad:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6ef0ad: test al, 0x80
        if (R.zf) { pc = 0x6ef0c5; continue; } // 6ef0af: je 0x6ef0c5
        pc = 0x6ef0b1; continue;
      case 0x6ef0b1:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef0b1: mov eax, dword ptr [esi + 0x6d]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6ef0b4: movsx cx, byte ptr [eax + 0x18]
        R.ecx = (R.sub((R.ecx >>> 0), 0x14, 32)) | 0; // 6ef0b9: sub ecx, 0x14
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6ef0bc: add word ptr [esi + 0x37], cx
        pc = 0x6ef188; continue; // 6ef0c0: jmp 0x6ef188
      case 0x6ef0c5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef0c5: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef0cb: test ecx, ecx
        if (R.zf) { pc = 0x6ef0d7; continue; } // 6ef0cd: je 0x6ef0d7
        pc = 0x6ef0cf; continue;
      case 0x6ef0cf:
        R.push((R.esi >>> 0)); // 6ef0cf: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef0d0: call 0x6c38c0
        pc = 0x6ef0d9; continue; // 6ef0d5: jmp 0x6ef0d9
      case 0x6ef0d7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef0d7: xor eax, eax
        pc = 0x6ef0d9; continue;
      case 0x6ef0d9:
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6ef0d9: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef0de: test ax, ax
        if (R.zf) { pc = 0x6ef105; continue; } // 6ef0e1: je 0x6ef105
        pc = 0x6ef0e3; continue;
      case 0x6ef0e3:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef0e3: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef0e6: movsx eax, byte ptr [ecx + 0x18]
        pc = 0x6ef0ea; continue;
      case 0x6ef0ea:
        R.ecx = (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef0ea: movsx ecx, byte ptr [ecx + 0x19]
        R.edx = R.eax < 0 ? -1 : 0; // 6ef0ee: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ef0ef: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ef0f1: sar eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ef0f3: cmp ecx, eax
        if (R.cLE) { pc = 0x6ef0f9; continue; } // 6ef0f5: jle 0x6ef0f9
        pc = 0x6ef0f7; continue;
      case 0x6ef0f7:
        R.eax = ((R.ecx >>> 0)) | 0; // 6ef0f7: mov eax, ecx
        pc = 0x6ef0f9; continue;
      case 0x6ef0f9:
        R.eax = (R.add((R.eax >>> 0), 0xffffffec, 32)) | 0; // 6ef0f9: add eax, -0x14
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef0fc: add word ptr [esi + 0x37], ax
        pc = 0x6ef188; continue; // 6ef100: jmp 0x6ef188
      case 0x6ef105:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef105: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef10b: test ecx, ecx
        if (R.zf) { pc = 0x6ef117; continue; } // 6ef10d: je 0x6ef117
        pc = 0x6ef10f; continue;
      case 0x6ef10f:
        R.push((R.esi >>> 0)); // 6ef10f: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef110: call 0x6c38c0
        pc = 0x6ef119; continue; // 6ef115: jmp 0x6ef119
      case 0x6ef117:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef117: xor eax, eax
        pc = 0x6ef119; continue;
      case 0x6ef119:
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6ef119: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef11e: test ax, ax
        if (R.zf) { pc = 0x6ef134; continue; } // 6ef121: je 0x6ef134
        pc = 0x6ef123; continue;
      case 0x6ef123:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef123: mov edx, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edx + 0x19) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6ef126: movsx ax, byte ptr [edx + 0x19]
        R.eax = (R.sub((R.eax >>> 0), 0x14, 32)) | 0; // 6ef12b: sub eax, 0x14
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef12e: add word ptr [esi + 0x37], ax
        pc = 0x6ef188; continue; // 6ef132: jmp 0x6ef188
      case 0x6ef134:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef134: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef13a: test ecx, ecx
        if (R.zf) { pc = 0x6ef146; continue; } // 6ef13c: je 0x6ef146
        pc = 0x6ef13e; continue;
      case 0x6ef13e:
        R.push((R.esi >>> 0)); // 6ef13e: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef13f: call 0x6c38c0
        pc = 0x6ef148; continue; // 6ef144: jmp 0x6ef148
      case 0x6ef146:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef146: xor eax, eax
        pc = 0x6ef148; continue;
      case 0x6ef148:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6ef148: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef14d: test ax, ax
        if (R.zf) { pc = 0x6ef15b; continue; } // 6ef150: je 0x6ef15b
        pc = 0x6ef152; continue;
      case 0x6ef152:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef152: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.ecx + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef155: movsx eax, byte ptr [ecx + 0x17]
        pc = 0x6ef0ea; continue; // 6ef159: jmp 0x6ef0ea
      case 0x6ef15b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef15b: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef161: test ecx, ecx
        if (R.zf) { pc = 0x6ef16d; continue; } // 6ef163: je 0x6ef16d
        pc = 0x6ef165; continue;
      case 0x6ef165:
        R.push((R.esi >>> 0)); // 6ef165: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef166: call 0x6c38c0
        pc = 0x6ef16f; continue; // 6ef16b: jmp 0x6ef16f
      case 0x6ef16d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef16d: xor eax, eax
        pc = 0x6ef16f; continue;
      case 0x6ef16f:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6ef16f: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef174: test ax, ax
        if (R.zf) { pc = 0x6ef188; continue; } // 6ef177: je 0x6ef188
        pc = 0x6ef179; continue;
      case 0x6ef179:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef179: mov ecx, dword ptr [esi + 0x6d]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x17) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6ef17c: movsx dx, byte ptr [ecx + 0x17]
        R.edx = (R.sub((R.edx >>> 0), 0x14, 32)) | 0; // 6ef181: sub edx, 0x14
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6ef184: add word ptr [esi + 0x37], dx
        pc = 0x6ef188; continue;
      case 0x6ef188:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef188: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef18e: test ecx, ecx
        if (R.zf) { pc = 0x6ef19a; continue; } // 6ef190: je 0x6ef19a
        pc = 0x6ef192; continue;
      case 0x6ef192:
        R.push((R.esi >>> 0)); // 6ef192: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef193: call 0x6c38c0
        pc = 0x6ef19c; continue; // 6ef198: jmp 0x6ef19c
      case 0x6ef19a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef19a: xor eax, eax
        pc = 0x6ef19c; continue;
      case 0x6ef19c:
        R.eax = (R.logic((R.eax >>> 0) & 0x1000, 32)) | 0; // 6ef19c: and eax, 0x1000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef1a1: test ax, ax
        if (R.zf) { pc = 0x6ef1b5; continue; } // 6ef1a4: je 0x6ef1b5
        pc = 0x6ef1a6; continue;
      case 0x6ef1a6:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef1a6: mov eax, dword ptr [esi + 0x6d]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6ef1a9: movsx cx, byte ptr [eax + 0x1a]
        R.ecx = (R.sub((R.ecx >>> 0), 0x14, 32)) | 0; // 6ef1ae: sub ecx, 0x14
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6ef1b1: add word ptr [esi + 0x37], cx
        pc = 0x6ef1b5; continue;
      case 0x6ef1b5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef1b5: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef1bb: test ecx, ecx
        if (R.zf) { pc = 0x6ef1c9; continue; } // 6ef1bd: je 0x6ef1c9
        pc = 0x6ef1bf; continue;
      case 0x6ef1bf:
        R.push((R.esi >>> 0)); // 6ef1bf: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef1c0: call 0x6c38f0
        R.edi = ((R.eax >>> 0)) | 0; // 6ef1c5: mov edi, eax
        pc = 0x6ef1cb; continue; // 6ef1c7: jmp 0x6ef1cb
      case 0x6ef1c9:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6ef1c9: xor edi, edi
        pc = 0x6ef1cb; continue;
      case 0x6ef1cb:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef1cb: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef1d1: test ecx, ecx
        if (R.zf) { pc = 0x6ef1dd; continue; } // 6ef1d3: je 0x6ef1dd
        pc = 0x6ef1d5; continue;
      case 0x6ef1d5:
        R.push((R.esi >>> 0)); // 6ef1d5: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef1d6: call 0x6c38c0
        pc = 0x6ef1df; continue; // 6ef1db: jmp 0x6ef1df
      case 0x6ef1dd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef1dd: xor eax, eax
        pc = 0x6ef1df; continue;
      case 0x6ef1df:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6ef1df: cmp di, ax
        if (R.zf) { pc = 0x6ef4d6; continue; } // 6ef1e2: je 0x6ef4d6
        pc = 0x6ef1e8; continue;
      case 0x6ef1e8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef1e8: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef1ee: test ecx, ecx
        if (R.zf) { pc = 0x6ef1fa; continue; } // 6ef1f0: je 0x6ef1fa
        pc = 0x6ef1f2; continue;
      case 0x6ef1f2:
        R.push((R.esi >>> 0)); // 6ef1f2: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef1f3: call 0x6c38f0
        pc = 0x6ef1fc; continue; // 6ef1f8: jmp 0x6ef1fc
      case 0x6ef1fa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef1fa: xor eax, eax
        pc = 0x6ef1fc; continue;
      case 0x6ef1fc:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6ef1fc: test al, 2
        if (R.zf) { pc = 0x6ef22a; continue; } // 6ef1fe: je 0x6ef22a
        pc = 0x6ef200; continue;
      case 0x6ef200:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef200: mov edx, dword ptr [esi + 0x6d]
        R.ecx = (0x14) | 0; // 6ef203: mov ecx, 0x14
        R.eax = (((R.m.u8(((R.edx + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef208: movsx eax, byte ptr [edx + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef20c: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6ef20e: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef212: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * -0.75; // 6ef216: fmul qword ptr [0x969530]
        R.ftol(); // 6ef21c: call 0x945640
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef221: add word ptr [esi + 0x37], ax
        pc = 0x6ef4d6; continue; // 6ef225: jmp 0x6ef4d6
      case 0x6ef22a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef22a: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef230: test ecx, ecx
        if (R.zf) { pc = 0x6ef23c; continue; } // 6ef232: je 0x6ef23c
        pc = 0x6ef234; continue;
      case 0x6ef234:
        R.push((R.esi >>> 0)); // 6ef234: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef235: call 0x6c38f0
        pc = 0x6ef23e; continue; // 6ef23a: jmp 0x6ef23e
      case 0x6ef23c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef23c: xor eax, eax
        pc = 0x6ef23e; continue;
      case 0x6ef23e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6ef23e: test al, 4
        if (R.zf) { pc = 0x6ef26c; continue; } // 6ef240: je 0x6ef26c
        pc = 0x6ef242; continue;
      case 0x6ef242:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef242: mov edx, dword ptr [esi + 0x6d]
        R.ecx = (0x14) | 0; // 6ef245: mov ecx, 0x14
        R.eax = (((R.m.u8(((R.edx + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef24a: movsx eax, byte ptr [edx + 0x11]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef24e: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6ef250: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef254: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * -0.75; // 6ef258: fmul qword ptr [0x969530]
        R.ftol(); // 6ef25e: call 0x945640
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef263: add word ptr [esi + 0x37], ax
        pc = 0x6ef4d6; continue; // 6ef267: jmp 0x6ef4d6
      case 0x6ef26c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef26c: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef272: test ecx, ecx
        if (R.zf) { pc = 0x6ef27e; continue; } // 6ef274: je 0x6ef27e
        pc = 0x6ef276; continue;
      case 0x6ef276:
        R.push((R.esi >>> 0)); // 6ef276: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef277: call 0x6c38f0
        pc = 0x6ef280; continue; // 6ef27c: jmp 0x6ef280
      case 0x6ef27e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef27e: xor eax, eax
        pc = 0x6ef280; continue;
      case 0x6ef280:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6ef280: test al, 8
        if (R.zf) { pc = 0x6ef2ae; continue; } // 6ef282: je 0x6ef2ae
        pc = 0x6ef284; continue;
      case 0x6ef284:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef284: mov edx, dword ptr [esi + 0x6d]
        R.ecx = (0x14) | 0; // 6ef287: mov ecx, 0x14
        R.eax = (((R.m.u8(((R.edx + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef28c: movsx eax, byte ptr [edx + 0x12]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef290: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6ef292: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef296: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * -0.75; // 6ef29a: fmul qword ptr [0x969530]
        R.ftol(); // 6ef2a0: call 0x945640
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef2a5: add word ptr [esi + 0x37], ax
        pc = 0x6ef4d6; continue; // 6ef2a9: jmp 0x6ef4d6
      case 0x6ef2ae:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef2ae: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef2b4: test ecx, ecx
        if (R.zf) { pc = 0x6ef2c0; continue; } // 6ef2b6: je 0x6ef2c0
        pc = 0x6ef2b8; continue;
      case 0x6ef2b8:
        R.push((R.esi >>> 0)); // 6ef2b8: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef2b9: call 0x6c38f0
        pc = 0x6ef2c2; continue; // 6ef2be: jmp 0x6ef2c2
      case 0x6ef2c0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef2c0: xor eax, eax
        pc = 0x6ef2c2; continue;
      case 0x6ef2c2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6ef2c2: test al, 0x10
        if (R.zf) { pc = 0x6ef2fd; continue; } // 6ef2c4: je 0x6ef2fd
        pc = 0x6ef2c6; continue;
      case 0x6ef2c6:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef2c6: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef2c9: movsx ecx, byte ptr [eax + 0x14]
        R.eax = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef2cd: movsx eax, byte ptr [eax + 0x13]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 6ef2d1: add ecx, -5
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ef2d4: cmp ecx, eax
        if (R.cLE) { pc = 0x6ef2da; continue; } // 6ef2d6: jle 0x6ef2da
        pc = 0x6ef2d8; continue;
      case 0x6ef2d8:
        R.eax = ((R.ecx >>> 0)) | 0; // 6ef2d8: mov eax, ecx
        pc = 0x6ef2da; continue;
      case 0x6ef2da:
        R.edx = (0x14) | 0; // 6ef2da: mov edx, 0x14
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef2df: sub edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ef2e1: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef2e5: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * -0.75; // 6ef2e9: fmul qword ptr [0x969530]
        R.ftol(); // 6ef2ef: call 0x945640
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef2f4: add word ptr [esi + 0x37], ax
        pc = 0x6ef4d6; continue; // 6ef2f8: jmp 0x6ef4d6
      case 0x6ef2fd:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef2fd: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef303: test ecx, ecx
        if (R.zf) { pc = 0x6ef30f; continue; } // 6ef305: je 0x6ef30f
        pc = 0x6ef307; continue;
      case 0x6ef307:
        R.push((R.esi >>> 0)); // 6ef307: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef308: call 0x6c38f0
        pc = 0x6ef311; continue; // 6ef30d: jmp 0x6ef311
      case 0x6ef30f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef30f: xor eax, eax
        pc = 0x6ef311; continue;
      case 0x6ef311:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ef311: test al, 0x20
        if (R.zf) { pc = 0x6ef3fa; continue; } // 6ef313: je 0x6ef3fa
        pc = 0x6ef319; continue;
      case 0x6ef319:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef319: mov eax, dword ptr [esi + 0x6d]
        R.edx = (0x14) | 0; // 6ef31c: mov edx, 0x14
        R.ecx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef321: movsx ecx, byte ptr [eax + 0x14]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ef325: sub edx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6ef327: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6ef32b: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -0.75; // 6ef32f: fmul qword ptr [0x969530]
        R.ftol(); // 6ef335: call 0x945640
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef33a: add word ptr [esi + 0x37], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ef33e: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ef342: test al, al
        if (R.zf) { pc = 0x6ef4d6; continue; } // 6ef344: je 0x6ef4d6
        pc = 0x6ef34a; continue;
      case 0x6ef34a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef34a: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef350: test ecx, ecx
        if (R.zf) { pc = 0x6ef35c; continue; } // 6ef352: je 0x6ef35c
        pc = 0x6ef354; continue;
      case 0x6ef354:
        R.push((R.esi >>> 0)); // 6ef354: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef355: call 0x6c38c0
        pc = 0x6ef35e; continue; // 6ef35a: jmp 0x6ef35e
      case 0x6ef35c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef35c: xor eax, eax
        pc = 0x6ef35e; continue;
      case 0x6ef35e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6ef35e: test al, 0x40
        if (!R.zf) { pc = 0x6ef4d6; continue; } // 6ef360: jne 0x6ef4d6
        pc = 0x6ef366; continue;
      case 0x6ef366:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef366: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef36c: test ecx, ecx
        if (R.zf) { pc = 0x6ef378; continue; } // 6ef36e: je 0x6ef378
        pc = 0x6ef370; continue;
      case 0x6ef370:
        R.push((R.esi >>> 0)); // 6ef370: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef371: call 0x6c38c0
        pc = 0x6ef37a; continue; // 6ef376: jmp 0x6ef37a
      case 0x6ef378:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef378: xor eax, eax
        pc = 0x6ef37a; continue;
      case 0x6ef37a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6ef37a: test al, 0x20
        if (!R.zf) { pc = 0x6ef4d6; continue; } // 6ef37c: jne 0x6ef4d6
        pc = 0x6ef382; continue;
      case 0x6ef382:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef382: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef388: test ecx, ecx
        if (R.zf) { pc = 0x6ef394; continue; } // 6ef38a: je 0x6ef394
        pc = 0x6ef38c; continue;
      case 0x6ef38c:
        R.push((R.esi >>> 0)); // 6ef38c: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef38d: call 0x6c38f0
        pc = 0x6ef396; continue; // 6ef392: jmp 0x6ef396
      case 0x6ef394:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef394: xor eax, eax
        pc = 0x6ef396; continue;
      case 0x6ef396:
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6ef396: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef39b: test ax, ax
        if (!R.zf) { pc = 0x6ef3e0; continue; } // 6ef39e: jne 0x6ef3e0
        pc = 0x6ef3a0; continue;
      case 0x6ef3a0:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef3a0: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef3a6: test ecx, ecx
        if (R.zf) { pc = 0x6ef3b2; continue; } // 6ef3a8: je 0x6ef3b2
        pc = 0x6ef3aa; continue;
      case 0x6ef3aa:
        R.push((R.esi >>> 0)); // 6ef3aa: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef3ab: call 0x6c38f0
        pc = 0x6ef3b4; continue; // 6ef3b0: jmp 0x6ef3b4
      case 0x6ef3b2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef3b2: xor eax, eax
        pc = 0x6ef3b4; continue;
      case 0x6ef3b4:
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6ef3b4: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef3b9: test ax, ax
        if (!R.zf) { pc = 0x6ef3e0; continue; } // 6ef3bc: jne 0x6ef3e0
        pc = 0x6ef3be; continue;
      case 0x6ef3be:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef3be: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef3c4: test ecx, ecx
        if (R.zf) { pc = 0x6ef3d0; continue; } // 6ef3c6: je 0x6ef3d0
        pc = 0x6ef3c8; continue;
      case 0x6ef3c8:
        R.push((R.esi >>> 0)); // 6ef3c8: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef3c9: call 0x6c38f0
        pc = 0x6ef3d2; continue; // 6ef3ce: jmp 0x6ef3d2
      case 0x6ef3d0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef3d0: xor eax, eax
        pc = 0x6ef3d2; continue;
      case 0x6ef3d2:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6ef3d2: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef3d7: test ax, ax
        if (R.zf) { pc = 0x6ef4d6; continue; } // 6ef3da: je 0x6ef4d6
        pc = 0x6ef3e0; continue;
      case 0x6ef3e0:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef3e0: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef3e4: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.ecx + 0xaf) | 0)) | 0; // 6ef3ea: lea eax, [eax + ecx + 0xaf]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ef3f1: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ef3f3: inc cl
        pc = 0x6ef4d4; continue; // 6ef3f5: jmp 0x6ef4d4
      case 0x6ef3fa:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef3fa: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef400: test ecx, ecx
        if (R.zf) { pc = 0x6ef40c; continue; } // 6ef402: je 0x6ef40c
        pc = 0x6ef404; continue;
      case 0x6ef404:
        R.push((R.esi >>> 0)); // 6ef404: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef405: call 0x6c38f0
        pc = 0x6ef40e; continue; // 6ef40a: jmp 0x6ef40e
      case 0x6ef40c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef40c: xor eax, eax
        pc = 0x6ef40e; continue;
      case 0x6ef40e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6ef40e: test al, 0x40
        if (R.zf) { pc = 0x6ef4d6; continue; } // 6ef410: je 0x6ef4d6
        pc = 0x6ef416; continue;
      case 0x6ef416:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef416: mov edx, dword ptr [esi + 0x6d]
        R.ecx = (0x14) | 0; // 6ef419: mov ecx, 0x14
        R.eax = (((R.m.u8(((R.edx + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef41e: movsx eax, byte ptr [edx + 0x15]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef422: sub ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6ef424: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6ef428: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -0.75; // 6ef42c: fmul qword ptr [0x969530]
        R.ftol(); // 6ef432: call 0x945640
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef437: add word ptr [esi + 0x37], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ef43b: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ef43f: test al, al
        if (R.zf) { pc = 0x6ef4d6; continue; } // 6ef441: je 0x6ef4d6
        pc = 0x6ef447; continue;
      case 0x6ef447:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef447: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef44d: test ecx, ecx
        if (R.zf) { pc = 0x6ef459; continue; } // 6ef44f: je 0x6ef459
        pc = 0x6ef451; continue;
      case 0x6ef451:
        R.push((R.esi >>> 0)); // 6ef451: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef452: call 0x6c38c0
        pc = 0x6ef45b; continue; // 6ef457: jmp 0x6ef45b
      case 0x6ef459:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef459: xor eax, eax
        pc = 0x6ef45b; continue;
      case 0x6ef45b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6ef45b: test al, 0x40
        if (!R.zf) { pc = 0x6ef4d6; continue; } // 6ef45d: jne 0x6ef4d6
        pc = 0x6ef45f; continue;
      case 0x6ef45f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef45f: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef465: test ecx, ecx
        if (R.zf) { pc = 0x6ef471; continue; } // 6ef467: je 0x6ef471
        pc = 0x6ef469; continue;
      case 0x6ef469:
        R.push((R.esi >>> 0)); // 6ef469: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef46a: call 0x6c38f0
        pc = 0x6ef473; continue; // 6ef46f: jmp 0x6ef473
      case 0x6ef471:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef471: xor eax, eax
        pc = 0x6ef473; continue;
      case 0x6ef473:
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6ef473: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef478: test ax, ax
        if (!R.zf) { pc = 0x6ef4b9; continue; } // 6ef47b: jne 0x6ef4b9
        pc = 0x6ef47d; continue;
      case 0x6ef47d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef47d: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef483: test ecx, ecx
        if (R.zf) { pc = 0x6ef48f; continue; } // 6ef485: je 0x6ef48f
        pc = 0x6ef487; continue;
      case 0x6ef487:
        R.push((R.esi >>> 0)); // 6ef487: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef488: call 0x6c38f0
        pc = 0x6ef491; continue; // 6ef48d: jmp 0x6ef491
      case 0x6ef48f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef48f: xor eax, eax
        pc = 0x6ef491; continue;
      case 0x6ef491:
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6ef491: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef496: test ax, ax
        if (!R.zf) { pc = 0x6ef4b9; continue; } // 6ef499: jne 0x6ef4b9
        pc = 0x6ef49b; continue;
      case 0x6ef49b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef49b: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef4a1: test ecx, ecx
        if (R.zf) { pc = 0x6ef4ad; continue; } // 6ef4a3: je 0x6ef4ad
        pc = 0x6ef4a5; continue;
      case 0x6ef4a5:
        R.push((R.esi >>> 0)); // 6ef4a5: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef4a6: call 0x6c38f0
        pc = 0x6ef4af; continue; // 6ef4ab: jmp 0x6ef4af
      case 0x6ef4ad:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef4ad: xor eax, eax
        pc = 0x6ef4af; continue;
      case 0x6ef4af:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6ef4af: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef4b4: test ax, ax
        if (R.zf) { pc = 0x6ef4d6; continue; } // 6ef4b7: je 0x6ef4d6
        pc = 0x6ef4b9; continue;
      case 0x6ef4b9:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef4b9: movsx edx, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef4bd: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ef4c3: mov cl, byte ptr [edx + eax + 0xaf]
        R.eax = (((R.edx + R.eax + 0xaf) | 0)) | 0; // 6ef4ca: lea eax, [edx + eax + 0xaf]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6ef4d1: add cl, 2
        pc = 0x6ef4d4; continue;
      case 0x6ef4d4:
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ef4d4: mov byte ptr [eax], cl
        pc = 0x6ef4d6; continue;
      case 0x6ef4d6:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef4d6: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef4dc: test ecx, ecx
        if (R.zf) { pc = 0x6ef4e8; continue; } // 6ef4de: je 0x6ef4e8
        pc = 0x6ef4e0; continue;
      case 0x6ef4e0:
        R.push((R.esi >>> 0)); // 6ef4e0: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef4e1: call 0x6c38f0
        pc = 0x6ef4ea; continue; // 6ef4e6: jmp 0x6ef4ea
      case 0x6ef4e8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef4e8: xor eax, eax
        pc = 0x6ef4ea; continue;
      case 0x6ef4ea:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6ef4ea: test al, 0x80
        if (R.zf) { pc = 0x6ef4fa; continue; } // 6ef4ec: je 0x6ef4fa
        pc = 0x6ef4ee; continue;
      case 0x6ef4ee:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef4ee: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef4f1: movsx eax, byte ptr [ecx + 0x18]
        pc = 0x6ef5a3; continue; // 6ef4f5: jmp 0x6ef5a3
      case 0x6ef4fa:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef4fa: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef500: test ecx, ecx
        if (R.zf) { pc = 0x6ef50c; continue; } // 6ef502: je 0x6ef50c
        pc = 0x6ef504; continue;
      case 0x6ef504:
        R.push((R.esi >>> 0)); // 6ef504: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef505: call 0x6c38f0
        pc = 0x6ef50e; continue; // 6ef50a: jmp 0x6ef50e
      case 0x6ef50c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef50c: xor eax, eax
        pc = 0x6ef50e; continue;
      case 0x6ef50e:
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 6ef50e: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef513: test ax, ax
        if (R.zf) { pc = 0x6ef521; continue; } // 6ef516: je 0x6ef521
        pc = 0x6ef518; continue;
      case 0x6ef518:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef518: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef51b: movsx eax, byte ptr [ecx + 0x18]
        pc = 0x6ef56d; continue; // 6ef51f: jmp 0x6ef56d
      case 0x6ef521:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef521: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef527: test ecx, ecx
        if (R.zf) { pc = 0x6ef533; continue; } // 6ef529: je 0x6ef533
        pc = 0x6ef52b; continue;
      case 0x6ef52b:
        R.push((R.esi >>> 0)); // 6ef52b: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef52c: call 0x6c38f0
        pc = 0x6ef535; continue; // 6ef531: jmp 0x6ef535
      case 0x6ef533:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef533: xor eax, eax
        pc = 0x6ef535; continue;
      case 0x6ef535:
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 6ef535: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef53a: test ax, ax
        if (R.zf) { pc = 0x6ef548; continue; } // 6ef53d: je 0x6ef548
        pc = 0x6ef53f; continue;
      case 0x6ef53f:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef53f: mov edx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.edx + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef542: movsx eax, byte ptr [edx + 0x19]
        pc = 0x6ef5a3; continue; // 6ef546: jmp 0x6ef5a3
      case 0x6ef548:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef548: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef54e: test ecx, ecx
        if (R.zf) { pc = 0x6ef55a; continue; } // 6ef550: je 0x6ef55a
        pc = 0x6ef552; continue;
      case 0x6ef552:
        R.push((R.esi >>> 0)); // 6ef552: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef553: call 0x6c38f0
        pc = 0x6ef55c; continue; // 6ef558: jmp 0x6ef55c
      case 0x6ef55a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef55a: xor eax, eax
        pc = 0x6ef55c; continue;
      case 0x6ef55c:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6ef55c: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef561: test ax, ax
        if (R.zf) { pc = 0x6ef57e; continue; } // 6ef564: je 0x6ef57e
        pc = 0x6ef566; continue;
      case 0x6ef566:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef566: mov ecx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.ecx + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef569: movsx eax, byte ptr [ecx + 0x17]
        pc = 0x6ef56d; continue;
      case 0x6ef56d:
        R.ecx = (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef56d: movsx ecx, byte ptr [ecx + 0x19]
        R.edx = R.eax < 0 ? -1 : 0; // 6ef571: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ef572: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ef574: sar eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ef576: cmp ecx, eax
        if (R.cLE) { pc = 0x6ef5a3; continue; } // 6ef578: jle 0x6ef5a3
        pc = 0x6ef57a; continue;
      case 0x6ef57a:
        R.eax = ((R.ecx >>> 0)) | 0; // 6ef57a: mov eax, ecx
        pc = 0x6ef5a3; continue; // 6ef57c: jmp 0x6ef5a3
      case 0x6ef57e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ef57e: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6ef584: test ecx, ecx
        if (R.zf) { pc = 0x6ef590; continue; } // 6ef586: je 0x6ef590
        pc = 0x6ef588; continue;
      case 0x6ef588:
        R.push((R.esi >>> 0)); // 6ef588: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6ef589: call 0x6c38f0
        pc = 0x6ef592; continue; // 6ef58e: jmp 0x6ef592
      case 0x6ef590:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ef590: xor eax, eax
        pc = 0x6ef592; continue;
      case 0x6ef592:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 6ef592: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6ef597: test ax, ax
        if (R.zf) { pc = 0x6ef5af; continue; } // 6ef59a: je 0x6ef5af
        pc = 0x6ef59c; continue;
      case 0x6ef59c:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ef59c: mov eax, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef59f: movsx eax, byte ptr [eax + 0x17]
        pc = 0x6ef5a3; continue;
      case 0x6ef5a3:
        R.edx = R.eax < 0 ? -1 : 0; // 6ef5a3: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ef5a4: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ef5a6: sar eax, 1
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 6ef5a8: sub eax, 0xa
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x37) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ef5ab: add word ptr [esi + 0x37], ax
        pc = 0x6ef5af; continue;
      case 0x6ef5af:
        R.fpush(R.f32(((R.esi + 0xed) | 0))); // 6ef5af: fld dword ptr [esi + 0xed]
        R.ecx = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ef5b5: movsx ecx, word ptr [esi + 0x37]
        R.st[0] = R.st[0] * 0.0395; // 6ef5b9: fmul qword ptr [0x96d738]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6ef5bf: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = 1.079 - R.st[0]; // 6ef5c3: fsubr qword ptr [0x96d730]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef5c9: fild dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6ef5cd: fmulp st(1)
        R.ftol(); // 6ef5cf: call 0x945640
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ef5d4: mov word ptr [esi + 0x37], ax
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6ef5d8: fld dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] + 4.0; // 6ef5de: fadd dword ptr [0x96d228]
        R.fcom(R.st[0], 2.0); // 6ef5e4: fcom dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef5ea: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef5ec: test ah, 0x41
        if (R.zf) { pc = 0x6ef5f9; continue; } // 6ef5ef: je 0x6ef5f9
        pc = 0x6ef5f1; continue;
      case 0x6ef5f1:
        R.fpop(); // 6ef5f1: fstp st(0)
        R.fpush(2.0); // 6ef5f3: fld dword ptr [0x9689a8]
        pc = 0x6ef5f9; continue;
      case 0x6ef5f9:
        R.ftol(); // 6ef5f9: call 0x945640
        R.m.w8(((R.esi + 0x10e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef5fe: mov byte ptr [esi + 0x10e], al
        R.eax = (0x55555556) | 0; // 6ef604: mov eax, 0x55555556
        R.ecx = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ef609: movsx ecx, word ptr [esi + 0x37]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ef60d: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 6ef60f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ef611: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef614: add edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ef616: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef61a: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xcd) | 0)); // 6ef61e: fadd dword ptr [esi + 0xcd]
        R.st[0] = R.st[0] + 4.0; // 6ef624: fadd dword ptr [0x96d228]
        R.fcom(R.st[0], 2.0); // 6ef62a: fcom dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef630: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef632: test ah, 0x41
        if (R.zf) { pc = 0x6ef63f; continue; } // 6ef635: je 0x6ef63f
        pc = 0x6ef637; continue;
      case 0x6ef637:
        R.fpop(); // 6ef637: fstp st(0)
        R.fpush(2.0); // 6ef639: fld dword ptr [0x9689a8]
        pc = 0x6ef63f; continue;
      case 0x6ef63f:
        R.ftol(); // 6ef63f: call 0x945640
        R.m.w8(((R.esi + 0x110) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef644: mov byte ptr [esi + 0x110], al
        R.eax = (0x55555556) | 0; // 6ef64a: mov eax, 0x55555556
        R.ecx = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ef64f: movsx ecx, word ptr [esi + 0x37]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ef653: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 6ef655: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6ef657: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ef65a: add edx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ef65c: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef660: fild dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esi + 0xb9) | 0))); // 6ef664: fld dword ptr [esi + 0xb9]
        R.st[0] = R.st[0] * 0.9; // 6ef66a: fmul qword ptr [0x9689d8]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ef670: faddp st(1)
        R.st[0] = R.st[0] + 5.0; // 6ef672: fadd qword ptr [0x9688a0]
        R.fcom(R.st[0], 2.0); // 6ef678: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef67e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef680: test ah, 0x41
        if (R.zf) { pc = 0x6ef68d; continue; } // 6ef683: je 0x6ef68d
        pc = 0x6ef685; continue;
      case 0x6ef685:
        R.fpop(); // 6ef685: fstp st(0)
        R.fpush(2.0); // 6ef687: fld qword ptr [0x968950]
        pc = 0x6ef68d; continue;
      case 0x6ef68d:
        R.ftol(); // 6ef68d: call 0x945640
        R.m.w8(((R.esi + 0x111) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef692: mov byte ptr [esi + 0x111], al
        R.eax = (0x55555556) | 0; // 6ef698: mov eax, 0x55555556
        R.ecx = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ef69d: movsx ecx, word ptr [esi + 0x37]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ef6a1: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 6ef6a3: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ef6a5: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef6a8: add edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ef6aa: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef6ae: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xb5) | 0)); // 6ef6b2: fadd dword ptr [esi + 0xb5]
        R.st[0] = R.st[0] + 4.0; // 6ef6b8: fadd dword ptr [0x96d228]
        R.fcom(R.st[0], 2.0); // 6ef6be: fcom dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef6c4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef6c6: test ah, 0x41
        if (R.zf) { pc = 0x6ef6d3; continue; } // 6ef6c9: je 0x6ef6d3
        pc = 0x6ef6cb; continue;
      case 0x6ef6cb:
        R.fpop(); // 6ef6cb: fstp st(0)
        R.fpush(2.0); // 6ef6cd: fld dword ptr [0x9689a8]
        pc = 0x6ef6d3; continue;
      case 0x6ef6d3:
        R.ftol(); // 6ef6d3: call 0x945640
        R.m.w8(((R.esi + 0x112) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef6d8: mov byte ptr [esi + 0x112], al
        R.ecx = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ef6de: movsx ecx, byte ptr [esi + 0x17]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6ef6e2: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef6e6: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x9d) | 0)); // 6ef6ea: fadd dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] - 10.0; // 6ef6f0: fsub dword ptr [0x968a78]
        R.fpush(2.0); // 6ef6f6: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6ef6fc: call 0x945ff0
        R.st[0] = R.st[0] * 0.05; // 6ef701: fmul qword ptr [0x967888]
        R.fcom(R.st[0], 2.0); // 6ef707: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef70d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef70f: test ah, 0x41
        if (R.zf) { pc = 0x6ef71c; continue; } // 6ef712: je 0x6ef71c
        pc = 0x6ef714; continue;
      case 0x6ef714:
        R.fpop(); // 6ef714: fstp st(0)
        R.fpush(2.0); // 6ef716: fld qword ptr [0x968950]
        pc = 0x6ef71c; continue;
      case 0x6ef71c:
        R.ftol(); // 6ef71c: call 0x945640
        R.m.w8(((R.esi + 0x113) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef721: mov byte ptr [esi + 0x113], al
        R.eax = (0x55555556) | 0; // 6ef727: mov eax, 0x55555556
        R.ecx = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ef72c: movsx ecx, word ptr [esi + 0x37]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ef730: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 6ef732: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6ef734: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef737: add edx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ef739: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef73d: fild dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esi + 0xf1) | 0))); // 6ef741: fld dword ptr [esi + 0xf1]
        R.st[0] = R.st[0] * 0.8; // 6ef747: fmul qword ptr [0x9689b0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6ef74d: faddp st(1)
        R.st[0] = R.st[0] + 5.0; // 6ef74f: fadd qword ptr [0x9688a0]
        R.fcom(R.st[0], 2.0); // 6ef755: fcom qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef75b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef75d: test ah, 0x41
        if (R.zf) { pc = 0x6ef76a; continue; } // 6ef760: je 0x6ef76a
        pc = 0x6ef762; continue;
      case 0x6ef762:
        R.fpop(); // 6ef762: fstp st(0)
        R.fpush(2.0); // 6ef764: fld qword ptr [0x968950]
        pc = 0x6ef76a; continue;
      case 0x6ef76a:
        R.ftol(); // 6ef76a: call 0x945640
        R.m.w8(((R.esi + 0x114) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef76f: mov byte ptr [esi + 0x114], al
        R.eax = (0x55555556) | 0; // 6ef775: mov eax, 0x55555556
        R.ecx = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ef77a: movsx ecx, word ptr [esi + 0x37]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ef77e: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 6ef780: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6ef782: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ef785: add edx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ef787: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef78b: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x7d) | 0)); // 6ef78f: fadd dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] + 5.0; // 6ef792: fadd dword ptr [0x968990]
        R.fcom(R.st[0], 2.0); // 6ef798: fcom dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef79e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef7a0: test ah, 0x41
        if (R.zf) { pc = 0x6ef7ad; continue; } // 6ef7a3: je 0x6ef7ad
        pc = 0x6ef7a5; continue;
      case 0x6ef7a5:
        R.fpop(); // 6ef7a5: fstp st(0)
        R.fpush(2.0); // 6ef7a7: fld dword ptr [0x9689a8]
        pc = 0x6ef7ad; continue;
      case 0x6ef7ad:
        R.ftol(); // 6ef7ad: call 0x945640
        R.m.w8(((R.esi + 0x115) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef7b2: mov byte ptr [esi + 0x115], al
        R.fpush(R.f32(((R.esi + 0xf5) | 0))); // 6ef7b8: fld dword ptr [esi + 0xf5]
        R.st[0] = R.st[0] + 2.0; // 6ef7be: fadd dword ptr [0x9689a8]
        R.fcom(R.st[0], 2.0); // 6ef7c4: fcom dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef7ca: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef7cc: test ah, 0x41
        if (R.zf) { pc = 0x6ef7d9; continue; } // 6ef7cf: je 0x6ef7d9
        pc = 0x6ef7d1; continue;
      case 0x6ef7d1:
        R.fpop(); // 6ef7d1: fstp st(0)
        R.fpush(2.0); // 6ef7d3: fld dword ptr [0x9689a8]
        pc = 0x6ef7d9; continue;
      case 0x6ef7d9:
        R.ftol(); // 6ef7d9: call 0x945640
        R.m.w8(((R.esi + 0x116) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef7de: mov byte ptr [esi + 0x116], al
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 6ef7e4: fld dword ptr [esi + 0x79]
        R.st[0] = R.st[0] + 5.0; // 6ef7e7: fadd dword ptr [0x968990]
        R.fcom(R.st[0], 2.0); // 6ef7ed: fcom dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef7f3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef7f5: test ah, 0x41
        if (R.zf) { pc = 0x6ef802; continue; } // 6ef7f8: je 0x6ef802
        pc = 0x6ef7fa; continue;
      case 0x6ef7fa:
        R.fpop(); // 6ef7fa: fstp st(0)
        R.fpush(2.0); // 6ef7fc: fld dword ptr [0x9689a8]
        pc = 0x6ef802; continue;
      case 0x6ef802:
        R.ftol(); // 6ef802: call 0x945640
        R.m.w8(((R.esi + 0x117) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef807: mov byte ptr [esi + 0x117], al
        R.fpush(R.f32(((R.esi + 0x91) | 0))); // 6ef80d: fld dword ptr [esi + 0x91]
        R.st[0] = R.st[0] + 2.0; // 6ef813: fadd dword ptr [0x9689a8]
        R.fcom(R.st[0], 2.0); // 6ef819: fcom dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ef81f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ef821: test ah, 0x41
        if (R.zf) { pc = 0x6ef82e; continue; } // 6ef824: je 0x6ef82e
        pc = 0x6ef826; continue;
      case 0x6ef826:
        R.fpop(); // 6ef826: fstp st(0)
        R.fpush(2.0); // 6ef828: fld dword ptr [0x9689a8]
        pc = 0x6ef82e; continue;
      case 0x6ef82e:
        R.ftol(); // 6ef82e: call 0x945640
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ef833: movsx ebp, bl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6ef836: mov dword ptr [esp + 0x1c], ebp
        R.m.w8(((R.esi + 0x10f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ef83a: mov byte ptr [esi + 0x10f], al
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ef840: fild dword ptr [esp + 0x1c]
        R.fpush(R.st[0]); // 6ef844: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6ef846: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6ef848: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6ef84e: fmul qword ptr [0x968968]
        R.ftol(); // 6ef854: call 0x945640
        R.fpop(); // 6ef859: fstp st(0)
        R.fpush(R.f32(((R.esi + 0xa5) | 0))); // 6ef85b: fld dword ptr [esi + 0xa5]
        R.st[0] = R.st[0] * 10.0; // 6ef861: fmul qword ptr [0x9688b0]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef867: movsx edi, ax
        R.st[0] = R.st[0] + 0.5; // 6ef86a: fadd qword ptr [0x968968]
        R.ftol(); // 6ef870: call 0x945640
        R.fpush(R.f32(((R.esi + 0xcd) | 0))); // 6ef875: fld dword ptr [esi + 0xcd]
        R.st[0] = R.st[0] * 10.0; // 6ef87b: fmul qword ptr [0x9688b0]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef881: movsx edx, ax
        R.st[0] = R.st[0] + 0.5; // 6ef884: fadd qword ptr [0x968968]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6ef88a: add edi, edx
        R.ftol(); // 6ef88c: call 0x945640
        R.fpush(R.f32(((R.esi + 0xad) | 0))); // 6ef891: fld dword ptr [esi + 0xad]
        R.st[0] = R.st[0] * 10.0; // 6ef897: fmul qword ptr [0x9688b0]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef89d: movsx eax, ax
        R.st[0] = R.st[0] + 0.5; // 6ef8a0: fadd qword ptr [0x968968]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef8a6: add edi, eax
        R.ftol(); // 6ef8a8: call 0x945640
        R.fpush(R.f32(((R.esi + 0x91) | 0))); // 6ef8ad: fld dword ptr [esi + 0x91]
        R.st[0] = R.st[0] * 10.0; // 6ef8b3: fmul qword ptr [0x9688b0]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef8b9: movsx ecx, ax
        R.st[0] = R.st[0] + 0.5; // 6ef8bc: fadd qword ptr [0x968968]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ef8c2: add edi, ecx
        R.ftol(); // 6ef8c4: call 0x945640
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6ef8c9: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] * 10.0; // 6ef8cc: fmul qword ptr [0x9688b0]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef8d2: movsx edx, ax
        R.st[0] = R.st[0] + 0.5; // 6ef8d5: fadd qword ptr [0x968968]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6ef8db: add edi, edx
        R.ftol(); // 6ef8dd: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef8e2: movsx eax, ax
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef8e5: add edi, eax
        R.eax = (0x2aaaaaab) | 0; // 6ef8e7: mov eax, 0x2aaaaaab
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ef8ec: imul edi
        R.ecx = ((R.edx >>> 0)) | 0; // 6ef8ee: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6ef8f0: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ef8f3: add edx, ecx
        R.m.w16(((R.esi + 0x11a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6ef8f5: mov word ptr [esi + 0x11a], dx
        R.m.w16(((R.esi + 0x11c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6ef8fc: mov word ptr [esi + 0x11c], dx
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 6ef903: fld dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] * 10.0; // 6ef909: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6ef90f: fadd qword ptr [0x968968]
        R.ftol(); // 6ef915: call 0x945640
        R.m.w16(((R.esi + 0x11e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ef91a: mov word ptr [esi + 0x11e], ax
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 6ef921: fld dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] * 10.0; // 6ef927: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6ef92d: fadd qword ptr [0x968968]
        R.ftol(); // 6ef933: call 0x945640
        R.m.w16(((R.esi + 0x120) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ef938: mov word ptr [esi + 0x120], ax
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 6ef93f: fld dword ptr [esi + 0x81]
        R.st[0] = R.st[0] * 10.0; // 6ef945: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6ef94b: fadd qword ptr [0x968968]
        R.ftol(); // 6ef951: call 0x945640
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 6ef956: fld dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] * 10.0; // 6ef95c: fmul qword ptr [0x9688b0]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef962: movsx edi, ax
        R.st[0] = R.st[0] + 0.5; // 6ef965: fadd qword ptr [0x968968]
        R.ftol(); // 6ef96b: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef970: movsx edx, ax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6ef973: add edi, edx
        R.eax = ((R.edi >>> 0)) | 0; // 6ef975: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6ef977: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ef978: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6ef97a: sar eax, 1
        R.m.w16(((R.esi + 0x122) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6ef97c: mov word ptr [esi + 0x122], ax
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6ef983: fld dword ptr [esi + 0xe5]
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6ef989: fld dword ptr [esi + 0x9d]
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 6ef98f: fld dword ptr [esi + 0x81]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6ef995: fstp dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 6ef999: fld dword ptr [esi + 0x79]
        R.fpush(R.st[0]); // 6ef99c: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6ef99e: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6ef9a0: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6ef9a6: fmul qword ptr [0x968968]
        R.ftol(); // 6ef9ac: call 0x945640
        R.fpop(); // 6ef9b1: fstp st(0)
        R.fpush(R.st[0]); // 6ef9b3: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6ef9b5: fmul st(1)
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef9b7: movsx edi, ax
        R.st[0] = R.st[0] + 1.0; // 6ef9ba: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6ef9c0: fmul qword ptr [0x968968]
        R.ftol(); // 6ef9c6: call 0x945640
        R.fpop(); // 6ef9cb: fstp st(0)
        R.fpush(R.st[0]); // 6ef9cd: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6ef9cf: fmul st(1)
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef9d1: movsx eax, ax
        R.st[0] = R.st[0] + 1.0; // 6ef9d4: fadd qword ptr [0x967890]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6ef9da: add edi, eax
        R.st[0] = R.st[0] * 0.5; // 6ef9dc: fmul qword ptr [0x968968]
        R.ftol(); // 6ef9e2: call 0x945640
        R.fpop(); // 6ef9e7: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6ef9e9: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6ef9ed: fmul dword ptr [esp + 0x1c]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ef9f1: movsx ecx, ax
        R.st[0] = R.st[0] + 1.0; // 6ef9f4: fadd qword ptr [0x967890]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ef9fa: add edi, ecx
        R.st[0] = R.st[0] * 0.5; // 6ef9fc: fmul qword ptr [0x968968]
        R.ftol(); // 6efa02: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efa07: movsx edx, ax
        R.eax = (0x66666667) | 0; // 6efa0a: mov eax, 0x66666667
        R.ecx = (((R.edi + R.edx + 0x64) | 0)) | 0; // 6efa0f: lea ecx, [edi + edx + 0x64]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6efa13: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6efa15: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6efa17: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6efa19: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6efa1c: add edx, eax
        R.m.w16(((R.esi + 0x124) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6efa1e: mov word ptr [esi + 0x124], dx
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 6efa25: fld dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] * 10.0; // 6efa2b: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efa31: fadd qword ptr [0x968968]
        R.ftol(); // 6efa37: call 0x945640
        R.m.w16(((R.esi + 0x18c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efa3c: mov word ptr [esi + 0x18c], ax
        R.fpush(R.f32(((R.esi + 0x85) | 0))); // 6efa43: fld dword ptr [esi + 0x85]
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 6efa49: fld dword ptr [esi + 0x79]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6efa4c: fstp dword ptr [esp + 0x1c]
        R.fpush(R.st[0]); // 6efa50: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6efa52: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6efa54: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6efa5a: fmul qword ptr [0x968968]
        R.ftol(); // 6efa60: call 0x945640
        R.fpop(); // 6efa65: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6efa67: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6efa6b: fmul dword ptr [esp + 0x1c]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efa6f: movsx edi, ax
        R.st[0] = R.st[0] + 1.0; // 6efa72: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6efa78: fmul qword ptr [0x968968]
        R.ftol(); // 6efa7e: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efa83: movsx ecx, ax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6efa86: add edi, ecx
        R.eax = ((R.edi >>> 0)) | 0; // 6efa88: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6efa8a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6efa8b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6efa8d: sar eax, 1
        R.m.w16(((R.esi + 0x190) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efa8f: mov word ptr [esi + 0x190], ax
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6efa96: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] + R.st[0]; // 6efa9c: fadd st(0), st(0)
        R.st[0] = R.st[0] * 10.0; // 6efa9e: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efaa4: fadd qword ptr [0x968968]
        R.ftol(); // 6efaaa: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efaaf: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), 0x12c, 32)) | 0; // 6efab2: add ecx, 0x12c
        R.eax = (0x66666667) | 0; // 6efab8: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6efabd: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6efabf: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6efac1: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6efac3: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6efac6: add edx, eax
        R.m.w16(((R.esi + 0x18e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6efac8: mov word ptr [esi + 0x18e], dx
        R.fpush(R.f32(((R.esi + 0x8d) | 0))); // 6efacf: fld dword ptr [esi + 0x8d]
        R.st[0] = R.st[0] * 10.0; // 6efad5: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efadb: fadd qword ptr [0x968968]
        R.ftol(); // 6efae1: call 0x945640
        R.m.w16(((R.esi + 0x126) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efae6: mov word ptr [esi + 0x126], ax
        R.fpush(R.f32(((R.esi + 0x8d) | 0))); // 6efaed: fld dword ptr [esi + 0x8d]
        R.st[0] = R.st[0] * 10.0; // 6efaf3: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efaf9: fadd qword ptr [0x968968]
        R.ftol(); // 6efaff: call 0x945640
        R.m.w16(((R.esi + 0x128) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efb04: mov word ptr [esi + 0x128], ax
        R.fpush(R.f32(((R.esi + 0x8d) | 0))); // 6efb0b: fld dword ptr [esi + 0x8d]
        R.st[0] = R.st[0] * 10.0; // 6efb11: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efb17: fadd qword ptr [0x968968]
        R.ftol(); // 6efb1d: call 0x945640
        R.m.w16(((R.esi + 0x12a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efb22: mov word ptr [esi + 0x12a], ax
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6efb29: fld dword ptr [esi + 0xc5]
        R.st[0] = R.st[0] * 10.0; // 6efb2f: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efb35: fadd qword ptr [0x968968]
        R.ftol(); // 6efb3b: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efb40: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 6efb43: add eax, 0xc8
        R.edx = R.eax < 0 ? -1 : 0; // 6efb48: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6efb49: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6efb4b: sar eax, 1
        R.m.w16(((R.esi + 0x12c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efb4d: mov word ptr [esi + 0x12c], ax
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6efb54: fld dword ptr [esi + 0xc5]
        R.st[0] = R.st[0] * 10.0; // 6efb5a: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efb60: fadd qword ptr [0x968968]
        R.ftol(); // 6efb66: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efb6b: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 6efb6e: add eax, 0xc8
        R.edx = R.eax < 0 ? -1 : 0; // 6efb73: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6efb74: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6efb76: sar eax, 1
        R.m.w16(((R.esi + 0x196) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efb78: mov word ptr [esi + 0x196], ax
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6efb7f: fld dword ptr [esi + 0xc5]
        R.fpush(R.st[0]); // 6efb85: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6efb87: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6efb89: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6efb8f: fmul qword ptr [0x968968]
        R.ftol(); // 6efb95: call 0x945640
        R.fpop(); // 6efb9a: fstp st(0)
        R.m.w16(((R.esi + 0x12e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efb9c: mov word ptr [esi + 0x12e], ax
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6efba3: fld dword ptr [esi + 0xc5]
        R.st[0] = R.st[0] + R.st[0]; // 6efba9: fadd st(0), st(0)
        R.st[0] = R.st[0] * 10.0; // 6efbab: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efbb1: fadd qword ptr [0x968968]
        R.ftol(); // 6efbb7: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efbbc: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 6efbbf: add ecx, 0xc8
        R.eax = (0x55555556) | 0; // 6efbc5: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6efbca: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 6efbcc: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6efbce: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6efbd1: add edx, ecx
        R.m.w16(((R.esi + 0x130) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6efbd3: mov word ptr [esi + 0x130], dx
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efbda: fld dword ptr [esi + 0xe5]
        R.fpush(R.st[0]); // 6efbe0: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6efbe2: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6efbe4: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6efbea: fmul qword ptr [0x968968]
        R.ftol(); // 6efbf0: call 0x945640
        R.fpop(); // 6efbf5: fstp st(0)
        R.m.w16(((R.esi + 0x132) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efbf7: mov word ptr [esi + 0x132], ax
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efbfe: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] * 10.0; // 6efc04: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efc0a: fadd qword ptr [0x968968]
        R.ftol(); // 6efc10: call 0x945640
        R.m.w16(((R.esi + 0x134) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efc15: mov word ptr [esi + 0x134], ax
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efc1c: fld dword ptr [esi + 0xe5]
        R.fpush(R.st[0]); // 6efc22: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6efc24: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6efc26: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6efc2c: fmul qword ptr [0x968968]
        R.ftol(); // 6efc32: call 0x945640
        R.fpop(); // 6efc37: fstp st(0)
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efc39: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] * 10.0; // 6efc3f: fmul qword ptr [0x9688b0]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efc45: movsx edi, ax
        R.st[0] = R.st[0] + 0.5; // 6efc48: fadd qword ptr [0x968968]
        R.ftol(); // 6efc4e: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efc53: movsx edx, ax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6efc56: add edi, edx
        R.eax = ((R.edi >>> 0)) | 0; // 6efc58: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6efc5a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6efc5b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6efc5d: sar eax, 1
        R.m.w16(((R.esi + 0x136) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efc5f: mov word ptr [esi + 0x136], ax
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efc66: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] * 10.0; // 6efc6c: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efc72: fadd qword ptr [0x968968]
        R.ftol(); // 6efc78: call 0x945640
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 6efc7d: fld dword ptr [esi + 0x79]
        R.st[0] = R.st[0] * 10.0; // 6efc80: fmul qword ptr [0x9688b0]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efc86: movsx edi, ax
        R.st[0] = R.st[0] + 0.5; // 6efc89: fadd qword ptr [0x968968]
        R.ftol(); // 6efc8f: call 0x945640
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 6efc94: fld dword ptr [esi + 0x81]
        R.st[0] = R.st[0] * 10.0; // 6efc9a: fmul qword ptr [0x9688b0]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efca0: movsx eax, ax
        R.st[0] = R.st[0] + 0.5; // 6efca3: fadd qword ptr [0x968968]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6efca9: add edi, eax
        R.ftol(); // 6efcab: call 0x945640
        R.fpush(R.f32(((R.esi + 0xd9) | 0))); // 6efcb0: fld dword ptr [esi + 0xd9]
        R.st[0] = R.st[0] * 10.0; // 6efcb6: fmul qword ptr [0x9688b0]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efcbc: movsx ecx, ax
        R.st[0] = R.st[0] + 0.5; // 6efcbf: fadd qword ptr [0x968968]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6efcc5: add edi, ecx
        R.ftol(); // 6efcc7: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efccc: movsx edx, ax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6efccf: add edi, edx
        R.eax = ((R.edi >>> 0)) | 0; // 6efcd1: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6efcd3: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6efcd4: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6efcd7: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6efcd9: sar eax, 2
        R.m.w16(((R.esi + 0x138) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efcdc: mov word ptr [esi + 0x138], ax
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efce3: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] * 10.0; // 6efce9: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efcef: fadd qword ptr [0x968968]
        R.ftol(); // 6efcf5: call 0x945640
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 6efcfa: fld dword ptr [esi + 0x81]
        R.st[0] = R.st[0] * 10.0; // 6efd00: fmul qword ptr [0x9688b0]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efd06: movsx edi, ax
        R.st[0] = R.st[0] + 0.5; // 6efd09: fadd qword ptr [0x968968]
        R.ftol(); // 6efd0f: call 0x945640
        R.fpush(R.f32(((R.esi + 0xd9) | 0))); // 6efd14: fld dword ptr [esi + 0xd9]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efd1a: movsx eax, ax
        R.st[0] = R.st[0] * 10.0; // 6efd1d: fmul qword ptr [0x9688b0]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6efd23: add edi, eax
        R.st[0] = R.st[0] + 0.5; // 6efd25: fadd qword ptr [0x968968]
        R.ftol(); // 6efd2b: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efd30: movsx ecx, ax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6efd33: add edi, ecx
        R.eax = (0x55555556) | 0; // 6efd35: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6efd3a: imul edi
        R.eax = ((R.edx >>> 0)) | 0; // 6efd3c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6efd3e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6efd41: add edx, eax
        R.m.w16(((R.esi + 0x13a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6efd43: mov word ptr [esi + 0x13a], dx
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efd4a: fld dword ptr [esi + 0xe5]
        R.fpush(R.st[0]); // 6efd50: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6efd52: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6efd54: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6efd5a: fmul qword ptr [0x968968]
        R.ftol(); // 6efd60: call 0x945640
        R.fpop(); // 6efd65: fstp st(0)
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efd67: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] + R.st[0]; // 6efd6d: fadd st(0), st(0)
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efd6f: movsx edi, ax
        R.st[0] = R.st[0] * 10.0; // 6efd72: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efd78: fadd qword ptr [0x968968]
        R.ftol(); // 6efd7e: call 0x945640
        R.fpush(R.f32(((R.esi + 0x71) | 0))); // 6efd83: fld dword ptr [esi + 0x71]
        R.st[0] = R.st[0] * 10.0; // 6efd86: fmul qword ptr [0x9688b0]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efd8c: movsx ecx, ax
        R.st[0] = R.st[0] + 0.5; // 6efd8f: fadd qword ptr [0x968968]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6efd95: add edi, ecx
        R.ftol(); // 6efd97: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efd9c: movsx edx, ax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6efd9f: add edi, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 6efda1: mov dword ptr [esp + 0x1c], edi
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6efda5: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.2298850574712644; // 6efda9: fmul qword ptr [0x96d728]
        R.ftol(); // 6efdaf: call 0x945640
        R.m.w16(((R.esi + 0x13c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efdb4: mov word ptr [esi + 0x13c], ax
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6efdbb: fld dword ptr [esi + 0x95]
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6efdc1: fld dword ptr [esi + 0xc1]
        R.st[0] = R.st[0] + R.st[0]; // 6efdc7: fadd st(0), st(0)
        R.st[0] = R.st[0] * 10.0; // 6efdc9: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efdcf: fadd qword ptr [0x968968]
        R.ftol(); // 6efdd5: call 0x945640
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6efdda: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] + R.st[0]; // 6efde0: fadd st(0), st(0)
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efde2: movsx edi, ax
        R.st[0] = R.st[0] * 10.0; // 6efde5: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efdeb: fadd qword ptr [0x968968]
        R.ftol(); // 6efdf1: call 0x945640
        R.fpush(R.st[0]); // 6efdf6: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6efdf8: fmul st(1)
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efdfa: movsx eax, ax
        R.st[0] = R.st[0] + 1.0; // 6efdfd: fadd qword ptr [0x967890]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6efe03: add edi, eax
        R.st[0] = R.st[0] * 0.5; // 6efe05: fmul qword ptr [0x968968]
        R.ftol(); // 6efe0b: call 0x945640
        R.fpop(); // 6efe10: fstp st(0)
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efe12: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] * 10.0; // 6efe18: fmul qword ptr [0x9688b0]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efe1e: movsx ecx, ax
        R.st[0] = R.st[0] + 0.5; // 6efe21: fadd qword ptr [0x968968]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6efe27: add edi, ecx
        R.ftol(); // 6efe29: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efe2e: movsx edx, ax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6efe31: add edi, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 6efe33: mov dword ptr [esp + 0x1c], edi
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6efe37: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.15384615384615385; // 6efe3b: fmul qword ptr [0x96d720]
        R.ftol(); // 6efe41: call 0x945640
        R.m.w16(((R.esi + 0x13e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efe46: mov word ptr [esi + 0x13e], ax
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 6efe4d: fld dword ptr [esi + 0x79]
        R.st[0] = R.st[0] * 10.0; // 6efe50: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efe56: fadd qword ptr [0x968968]
        R.ftol(); // 6efe5c: call 0x945640
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 6efe61: fld dword ptr [esi + 0x81]
        R.st[0] = R.st[0] * 10.0; // 6efe67: fmul qword ptr [0x9688b0]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efe6d: movsx edi, ax
        R.st[0] = R.st[0] + 0.5; // 6efe70: fadd qword ptr [0x968968]
        R.ftol(); // 6efe76: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efe7b: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6efe7e: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6efe80: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6efe81: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6efe83: sar eax, 1
        R.m.w16(((R.esi + 0x142) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efe85: mov word ptr [esi + 0x142], ax
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6efe8c: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] * 10.0; // 6efe92: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efe98: fadd qword ptr [0x968968]
        R.ftol(); // 6efe9e: call 0x945640
        R.m.w16(((R.esi + 0x146) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efea3: mov word ptr [esi + 0x146], ax
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6efeaa: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] * 10.0; // 6efeb0: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6efeb6: fadd qword ptr [0x968968]
        R.ftol(); // 6efebc: call 0x945640
        R.m.w16(((R.esi + 0x148) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6efec1: mov word ptr [esi + 0x148], ax
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6efec8: fld dword ptr [esi + 0xe5]
        R.fpush(R.st[0]); // 6efece: fld st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6efed0: fmulp st(1)
        R.fpush(R.st[0]); // 6efed2: fld st(0)
        R.st[0] = R.st[0] + 1.0; // 6efed4: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6efeda: fmul qword ptr [0x968968]
        R.ftol(); // 6efee0: call 0x945640
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6efee5: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] * 10.0; // 6efeeb: fmul qword ptr [0x9688b0]
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6efef1: movsx ebx, ax
        R.st[0] = R.st[0] + 0.5; // 6efef4: fadd qword ptr [0x968968]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6efefa: mov dword ptr [esp + 0x14], ebx
        R.ftol(); // 6efefe: call 0x945640
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6eff03: fld dword ptr [esi + 0xe5]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6eff09: movsx edi, ax
        R.st[0] = R.st[0] * 10.0; // 6eff0c: fmul qword ptr [0x9688b0]
        R.eax = (((R.ebx + R.edi) | 0)) | 0; // 6eff12: lea eax, [ebx + edi]
        R.edx = R.eax < 0 ? -1 : 0; // 6eff15: cdq 
        R.st[0] = R.st[0] + 0.5; // 6eff16: fadd qword ptr [0x968968]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eff1c: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6eff1e: sar eax, 1
        R.m.w16(((R.esi + 0x14a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eff20: mov word ptr [esi + 0x14a], ax
        R.ftol(); // 6eff27: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6eff2c: movsx eax, ax
        R.st[0] = R.st[0] + R.st[0]; // 6eff2f: fadd st(0), st(0)
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6eff31: add eax, edi
        R.st[0] = R.st[0] + 1.0; // 6eff33: fadd qword ptr [0x967890]
        R.edx = R.eax < 0 ? -1 : 0; // 6eff39: cdq 
        R.st[0] = R.st[0] * 0.5; // 6eff3a: fmul qword ptr [0x968968]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eff40: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6eff42: sar eax, 1
        R.m.w16(((R.esi + 0x14c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6eff44: mov word ptr [esi + 0x14c], ax
        R.ftol(); // 6eff4b: call 0x945640
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6eff50: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] + R.st[0]; // 6eff56: fadd st(0), st(0)
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6eff58: movsx ecx, ax
        R.st[0] = R.st[0] * 10.0; // 6eff5b: fmul qword ptr [0x9688b0]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6eff61: mov dword ptr [esp + 0x10], ecx
        R.st[0] = R.st[0] + 0.5; // 6eff65: fadd qword ptr [0x968968]
        R.ftol(); // 6eff6b: call 0x945640
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6eff70: fld dword ptr [esi + 0xc5]
        R.st[0] = R.st[0] * 10.0; // 6eff76: fmul qword ptr [0x9688b0]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6eff7c: movsx edx, ax
        R.st[0] = R.st[0] + 0.5; // 6eff7f: fadd qword ptr [0x968968]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6eff85: mov dword ptr [esp + 0x1c], edx
        R.ftol(); // 6eff89: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6eff8e: mov ecx, dword ptr [esp + 0x10]
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6eff92: movsx ebx, ax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6eff95: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6eff99: add ecx, eax
        R.eax = (0x66666667) | 0; // 6eff9b: mov eax, 0x66666667
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6effa0: add ecx, ebx
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6effa2: fld dword ptr [esi + 0x9d]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6effa8: imul ecx
        R.fpush(R.st[0]); // 6effaa: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6effac: fmul st(1)
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6effae: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6effb0: mov eax, edx
        R.st[0] = R.st[0] + 1.0; // 6effb2: fadd qword ptr [0x967890]
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6effb8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6effbb: add edx, eax
        R.st[0] = R.st[0] * 0.5; // 6effbd: fmul qword ptr [0x968968]
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6effc3: mov word ptr [esi + 0x150], dx
        R.m.w16(((R.esi + 0x14e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6effca: mov word ptr [esi + 0x14e], dx
        R.ftol(); // 6effd1: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6effd6: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6effda: movsx ecx, ax
        R.fpop(); // 6effdd: fstp st(0)
        R.fpush(R.f32(((R.esi + 0xd9) | 0))); // 6effdf: fld dword ptr [esi + 0xd9]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6effe5: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6effe9: add ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6effeb: add ecx, eax
        R.eax = (0x2aaaaaab) | 0; // 6effed: mov eax, 0x2aaaaaab
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6efff2: add ecx, ebx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6efff4: imul ecx
        R.st[0] = R.st[0] * 10.0; // 6efff6: fmul qword ptr [0x9688b0]
        R.ecx = ((R.edx >>> 0)) | 0; // 6efffc: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6efffe: shr ecx, 0x1f
        R.st[0] = R.st[0] + 0.5; // 6f0001: fadd qword ptr [0x968968]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f0007: add edx, ecx
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6f0009: mov word ptr [esi + 0x152], dx
        R.ftol(); // 6f0010: call 0x945640
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6f0015: fld dword ptr [esi + 0xc5]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f001b: movsx eax, ax
        R.fpush(R.st[0]); // 6f001e: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6f0020: fmul st(1)
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6f0022: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6f0024: cdq 
        R.st[0] = R.st[0] + 1.0; // 6f0025: fadd qword ptr [0x967890]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f002b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6f002d: sar eax, 1
        R.st[0] = R.st[0] * 0.5; // 6f002f: fmul qword ptr [0x968968]
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0035: mov word ptr [esi + 0x154], ax
        R.ftol(); // 6f003c: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f0041: mov edx, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0045: mov word ptr [esi + 0x156], ax
        R.fpop(); // 6f004c: fstp st(0)
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 6f004e: fld dword ptr [esi + 0xa9]
        R.m.w16(((R.esi + 0x192) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0054: mov word ptr [esi + 0x192], ax
        R.eax = (((R.edx + R.ebx) | 0)) | 0; // 6f005b: lea eax, [edx + ebx]
        R.st[0] = R.st[0] * 10.0; // 6f005e: fmul qword ptr [0x9688b0]
        R.edx = R.eax < 0 ? -1 : 0; // 6f0064: cdq 
        R.st[0] = R.st[0] + 0.5; // 6f0065: fadd qword ptr [0x968968]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f006b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6f006d: sar eax, 1
        R.m.w16(((R.esi + 0x158) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f006f: mov word ptr [esi + 0x158], ax
        R.m.w16(((R.esi + 0x15a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0076: mov word ptr [esi + 0x15a], ax
        R.ftol(); // 6f007d: call 0x945640
        R.fpush(R.f32(((R.esi + 0xdd) | 0))); // 6f0082: fld dword ptr [esi + 0xdd]
        R.fpush(R.st[0]); // 6f0088: fld st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6f008a: fmulp st(1)
        R.m.w16(((R.esi + 0x194) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f008c: mov word ptr [esi + 0x194], ax
        R.fpush(R.st[0]); // 6f0093: fld st(0)
        R.st[0] = R.st[0] + R.st[0]; // 6f0095: fadd st(0), st(0)
        R.st[0] = R.st[0] + 1.0; // 6f0097: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f009d: fmul qword ptr [0x968968]
        R.ftol(); // 6f00a3: call 0x945640
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 6f00a8: fld dword ptr [esi + 0x81]
        R.st[0] = R.st[0] * 10.0; // 6f00ae: fmul qword ptr [0x9688b0]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f00b4: movsx eax, ax
        R.st[0] = R.st[0] + 0.5; // 6f00b7: fadd qword ptr [0x968968]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6f00bd: mov dword ptr [esp + 0x1c], eax
        R.ftol(); // 6f00c1: call 0x945640
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6f00c6: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] * 10.0; // 6f00c9: fmul qword ptr [0x9688b0]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f00cf: movsx edi, ax
        R.st[0] = R.st[0] + 0.5; // 6f00d2: fadd qword ptr [0x968968]
        R.ftol(); // 6f00d8: call 0x945640
        R.fpush(R.f32(((R.esi + 0xc1) | 0))); // 6f00dd: fld dword ptr [esi + 0xc1]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6f00e3: mov edx, dword ptr [esp + 0x1c]
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f00e7: movsx ebx, ax
        R.eax = (((R.edi + R.ebx) | 0)) | 0; // 6f00ea: lea eax, [edi + ebx]
        R.fpush(R.st[0]); // 6f00ed: fld st(0)
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f00ef: add eax, edx
        R.st[0] = R.st[0] * R.st[1]; // 6f00f1: fmul st(1)
        R.edx = R.eax < 0 ? -1 : 0; // 6f00f3: cdq 
        R.st[0] = R.st[0] + 1.0; // 6f00f4: fadd qword ptr [0x967890]
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 6f00fa: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f00fd: add eax, edx
        R.st[0] = R.st[0] * 0.5; // 6f00ff: fmul qword ptr [0x968968]
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 6f0105: sar eax, 2
        R.m.w16(((R.esi + 0x15c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0108: mov word ptr [esi + 0x15c], ax
        R.ftol(); // 6f010f: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6f0114: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f0118: movsx ecx, ax
        R.fpop(); // 6f011b: fstp st(0)
        R.st[0] = R.st[0] + 1.0; // 6f011d: fadd qword ptr [0x967890]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 6f0123: add ecx, edi
        R.eax = (0x66666667) | 0; // 6f0125: mov eax, 0x66666667
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6f012a: add ecx, ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f012c: add ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f012e: imul ecx
        R.st[0] = R.st[0] * 0.5; // 6f0130: fmul qword ptr [0x968968]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6f0136: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6f0138: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6f013a: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f013d: add edx, ecx
        R.m.w16(((R.esi + 0x140) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6f013f: mov word ptr [esi + 0x140], dx
        R.ftol(); // 6f0146: call 0x945640
        R.fpush(R.f32(((R.esi + 0x85) | 0))); // 6f014b: fld dword ptr [esi + 0x85]
        R.fpush(R.st[0]); // 6f0151: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6f0153: fmul st(1)
        R.m.w16(((R.esi + 0x15e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0155: mov word ptr [esi + 0x15e], ax
        R.st[0] = R.st[0] + 1.0; // 6f015c: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f0162: fmul qword ptr [0x968968]
        R.ftol(); // 6f0168: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f016d: movsx edx, ax
        R.fpop(); // 6f0170: fstp st(0)
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f0172: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f0176: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.9090909090909091; // 6f017a: fmul qword ptr [0x96d718]
        R.ftol(); // 6f0180: call 0x945640
        R.fpush(R.f32(((R.esi + 0x79) | 0))); // 6f0185: fld dword ptr [esi + 0x79]
        R.st[0] = R.st[0] * 10.0; // 6f0188: fmul qword ptr [0x9688b0]
        R.m.w16(((R.esi + 0x160) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f018e: mov word ptr [esi + 0x160], ax
        R.st[0] = R.st[0] + 0.5; // 6f0195: fadd qword ptr [0x968968]
        R.ftol(); // 6f019b: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f01a0: movsx eax, ax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f01a3: add ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6f01a5: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6f01a9: mov dword ptr [esp + 0x1c], ebx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f01ad: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.4; // 6f01b1: fmul qword ptr [0x968e00]
        R.ftol(); // 6f01b7: call 0x945640
        R.fpush(R.f32(((R.esi + 0xd9) | 0))); // 6f01bc: fld dword ptr [esi + 0xd9]
        R.fpush(R.st[0]); // 6f01c2: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6f01c4: fmul st(1)
        R.m.w16(((R.esi + 0x162) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f01c6: mov word ptr [esi + 0x162], ax
        R.st[0] = R.st[0] + 1.0; // 6f01cd: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f01d3: fmul qword ptr [0x968968]
        R.ftol(); // 6f01d9: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f01de: movsx eax, ax
        R.fpop(); // 6f01e1: fstp st(0)
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6f01e3: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6f01e5: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f01e6: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6f01e8: sar eax, 1
        R.m.w16(((R.esi + 0x166) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f01ea: mov word ptr [esi + 0x166], ax
        R.eax = ((R.ebp >>> 0)) | 0; // 6f01f1: mov eax, ebp
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f01f3: imul eax, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6f01f6: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f01fa: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + 1.0; // 6f01fe: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f0204: fmul qword ptr [0x968968]
        R.ftol(); // 6f020a: call 0x945640
        R.fpush(R.f32(((R.esi + 0xa5) | 0))); // 6f020f: fld dword ptr [esi + 0xa5]
        R.st[0] = R.st[0] * 10.0; // 6f0215: fmul qword ptr [0x9688b0]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f021b: movsx edi, ax
        R.st[0] = R.st[0] + 0.5; // 6f021e: fadd qword ptr [0x968968]
        R.ftol(); // 6f0224: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f0229: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f022d: movsx ecx, ax
        R.fpush(R.f32(((R.esi + 0x85) | 0))); // 6f0230: fld dword ptr [esi + 0x85]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f0236: add edi, ecx
        R.eax = (0x55555556) | 0; // 6f0238: mov eax, 0x55555556
        R.ecx = (((R.edi + R.edx) | 0)) | 0; // 6f023d: lea ecx, [edi + edx]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f0240: imul ecx
        R.st[0] = R.st[0] * 10.0; // 6f0242: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6f0248: fadd qword ptr [0x968968]
        R.eax = ((R.edx >>> 0)) | 0; // 6f024e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f0250: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f0253: add edx, eax
        R.m.w16(((R.esi + 0x168) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6f0255: mov word ptr [esi + 0x168], dx
        R.m.w16(((R.esi + 0x16a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6f025c: mov word ptr [esi + 0x16a], dx
        R.ftol(); // 6f0263: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f0268: movsx ecx, ax
        R.fpush(R.f32(((R.esi + 0xd9) | 0))); // 6f026b: fld dword ptr [esi + 0xd9]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 6f0271: add ecx, edi
        R.eax = (0x55555556) | 0; // 6f0273: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f0278: imul ecx
        R.st[0] = R.st[0] + R.st[0]; // 6f027a: fadd st(0), st(0)
        R.ecx = ((R.edx >>> 0)) | 0; // 6f027c: mov ecx, edx
        R.edi = (0xc8) | 0; // 6f027e: mov edi, 0xc8
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6f0283: shr ecx, 0x1f
        R.st[0] = R.st[0] * 10.0; // 6f0286: fmul qword ptr [0x9688b0]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f028c: add edx, ecx
        R.m.w16(((R.esi + 0x16e) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f028e: mov word ptr [esi + 0x16e], di
        R.m.w16(((R.esi + 0x16c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6f0295: mov word ptr [esi + 0x16c], dx
        R.st[0] = R.st[0] + 0.5; // 6f029c: fadd qword ptr [0x968968]
        R.ftol(); // 6f02a2: call 0x945640
        R.fpush(R.f32(((R.esi + 0xc9) | 0))); // 6f02a7: fld dword ptr [esi + 0xc9]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f02ad: movsx eax, ax
        R.ecx = (0x190) | 0; // 6f02b0: mov ecx, 0x190
        R.m.w16(((R.esi + 0x178) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f02b5: mov word ptr [esi + 0x178], di
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f02bc: add eax, ecx
        R.m.w16(((R.esi + 0x172) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6f02be: mov word ptr [esi + 0x172], cx
        R.st[0] = R.st[0] * 10.0; // 6f02c5: fmul qword ptr [0x9688b0]
        R.edx = R.eax < 0 ? -1 : 0; // 6f02cb: cdq 
        R.st[0] = R.st[0] + 0.5; // 6f02cc: fadd qword ptr [0x968968]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f02d2: sub eax, edx
        R.m.w16(((R.esi + 0x174) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6f02d4: mov word ptr [esi + 0x174], cx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6f02db: sar eax, 1
        R.m.w16(((R.esi + 0x170) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f02dd: mov word ptr [esi + 0x170], ax
        R.m.w16(((R.esi + 0x176) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f02e4: mov word ptr [esi + 0x176], ax
        R.m.w16(((R.esi + 0x17a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f02eb: mov word ptr [esi + 0x17a], di
        R.m.w16(((R.esi + 0x17c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f02f2: mov word ptr [esi + 0x17c], di
        R.m.w16(((R.esi + 0x17e) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f02f9: mov word ptr [esi + 0x17e], di
        R.ftol(); // 6f0300: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f0305: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6f0308: add eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6f030a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f030b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6f030d: sar eax, 1
        R.m.w16(((R.esi + 0x180) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f030f: mov word ptr [esi + 0x180], ax
        R.fpush(R.f32(((R.esi + 0x89) | 0))); // 6f0316: fld dword ptr [esi + 0x89]
        R.fpush(R.st[0]); // 6f031c: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6f031e: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6f0320: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f0326: fmul qword ptr [0x968968]
        R.ftol(); // 6f032c: call 0x945640
        R.fpop(); // 6f0331: fstp st(0)
        R.m.w16(((R.esi + 0x182) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0333: mov word ptr [esi + 0x182], ax
        R.fpush(R.f32(((R.esi + 0xa1) | 0))); // 6f033a: fld dword ptr [esi + 0xa1]
        R.fpush(R.st[0]); // 6f0340: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6f0342: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6f0344: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f034a: fmul qword ptr [0x968968]
        R.ftol(); // 6f0350: call 0x945640
        R.fpop(); // 6f0355: fstp st(0)
        R.m.w16(((R.esi + 0x184) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0357: mov word ptr [esi + 0x184], ax
        R.fpush(R.f32(((R.esi + 0xad) | 0))); // 6f035e: fld dword ptr [esi + 0xad]
        R.fpush(R.st[0]); // 6f0364: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6f0366: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6f0368: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f036e: fmul qword ptr [0x968968]
        R.ftol(); // 6f0374: call 0x945640
        R.fpop(); // 6f0379: fstp st(0)
        R.m.w16(((R.esi + 0x144) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f037b: mov word ptr [esi + 0x144], ax
        R.fpush(R.f32(((R.esi + 0xe9) | 0))); // 6f0382: fld dword ptr [esi + 0xe9]
        R.st[0] = R.st[0] * 10.0; // 6f0388: fmul qword ptr [0x9688b0]
        R.st[0] = R.st[0] + 0.5; // 6f038e: fadd qword ptr [0x968968]
        R.ftol(); // 6f0394: call 0x945640
        R.m.w16(((R.esi + 0x186) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0399: mov word ptr [esi + 0x186], ax
        R.fpush(R.f32(((R.esi + 0xa1) | 0))); // 6f03a0: fld dword ptr [esi + 0xa1]
        R.fpush(R.st[0]); // 6f03a6: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6f03a8: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6f03aa: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f03b0: fmul qword ptr [0x968968]
        R.ftol(); // 6f03b6: call 0x945640
        R.fpop(); // 6f03bb: fstp st(0)
        R.m.w16(((R.esi + 0x188) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f03bd: mov word ptr [esi + 0x188], ax
        R.m.w16(((R.esi + 0x164) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f03c4: mov word ptr [esi + 0x164], di
        R.fpush(R.f32(((R.esi + 0xd9) | 0))); // 6f03cb: fld dword ptr [esi + 0xd9]
        R.fpush(R.f32(((R.esi + 0x81) | 0))); // 6f03d1: fld dword ptr [esi + 0x81]
        R.fpush(R.st[0]); // 6f03d7: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6f03d9: fmul st(1)
        R.st[0] = R.st[0] + 1.0; // 6f03db: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f03e1: fmul qword ptr [0x968968]
        R.ftol(); // 6f03e7: call 0x945640
        R.fpop(); // 6f03ec: fstp st(0)
        R.fpush(R.st[0]); // 6f03ee: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6f03f0: fmul st(1)
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f03f2: movsx edi, ax
        R.st[0] = R.st[0] + 1.0; // 6f03f5: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6f03fb: fmul qword ptr [0x968968]
        R.ftol(); // 6f0401: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f0406: movsx edx, ax
        R.fpop(); // 6f0409: fstp st(0)
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6f040b: add edi, edx
        R.ebp = (0x3f) | 0; // 6f040d: mov ebp, 0x3f
        R.eax = ((R.edi >>> 0)) | 0; // 6f0412: mov eax, edi
        R.edi = (((R.esi + 0x11a) | 0)) | 0; // 6f0414: lea edi, [esi + 0x11a]
        R.edx = R.eax < 0 ? -1 : 0; // 6f041a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f041b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6f041d: sar eax, 1
        R.m.w16(((R.esi + 0x18a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f041f: mov word ptr [esi + 0x18a], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6f0426: xor ebx, ebx
        pc = 0x6f0428; continue;
      case 0x6f0428:
        R.sub((R.ebx >>> 0), 0x3e, 32); // 6f0428: cmp ebx, 0x3e
        if (!R.cBE) { pc = 0x6f05a3; continue; } // 6f042b: ja 0x6f05a3
        pc = 0x6f0431; continue;
      case 0x6f0431:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f0431: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((ROT(RO_6f05e8_1u, 0x6f05e8, 1, ((R.ebx + 0x6f05e8) | 0))) & 0xff) << 0)) | 0; // 6f0433: mov al, byte ptr [ebx + 0x6f05e8]
        pc = [0x6f04df, 0x6f0440, 0x6f04aa, 0x6f0513, 0x6f0532, 0x6f0567, 0x6f0588, 0x6f0472][R.eax >>> 0]; continue; // 6f0439: jmp dword ptr [eax*4 + 0x6f05c8]
      case 0x6f0440:
        R.eax = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0440: movsx eax, word ptr [esi + 0x37]
        R.edx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0444: movsx edx, word ptr [edi]
        R.eax = (R.add((R.eax >>> 0), 0x2d, 32)) | 0; // 6f0447: add eax, 0x2d
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f044a: lea ecx, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6f044d: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f0451: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f0455: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f0459: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 6f045d: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6f0463: faddp st(1)
        R.ftol(); // 6f0465: call 0x945640
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f046a: mov word ptr [edi], ax
        pc = 0x6f05ac; continue; // 6f046d: jmp 0x6f05ac
      case 0x6f0472:
        R.eax = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0472: movsx eax, word ptr [esi + 0x37]
        R.edx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0476: movsx edx, word ptr [edi]
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 6f0479: add eax, 0x1e
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6f047c: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f0483: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6f0485: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f0489: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f048d: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f0491: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.775; // 6f0495: fmul qword ptr [0x96a6e8]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6f049b: faddp st(1)
        R.ftol(); // 6f049d: call 0x945640
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f04a2: mov word ptr [edi], ax
        pc = 0x6f05ac; continue; // 6f04a5: jmp 0x6f05ac
      case 0x6f04aa:
        R.eax = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f04aa: movsx eax, word ptr [esi + 0x37]
        R.ecx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f04ae: movsx ecx, word ptr [edi]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f04b1: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6f04b4: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f04b8: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6f04bc: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] + 418.0; // 6f04c0: fadd dword ptr [0x96d710]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f04c6: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.13; // 6f04ca: fmul qword ptr [0x96d708]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6f04d0: faddp st(1)
        R.ftol(); // 6f04d2: call 0x945640
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f04d7: mov word ptr [edi], ax
        pc = 0x6f05ac; continue; // 6f04da: jmp 0x6f05ac
      case 0x6f04df:
        R.eax = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f04df: movsx eax, word ptr [esi + 0x37]
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 6f04e3: add eax, 0x19
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f04e6: lea edx, [eax + eax*4]
        R.eax = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f04e9: movsx eax, word ptr [edi]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6f04ec: shl edx, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f04ee: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f04f2: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6f04f6: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f04fa: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 2.5; // 6f04fe: fmul qword ptr [0x968e18]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6f0504: faddp st(1)
        R.ftol(); // 6f0506: call 0x945640
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f050b: mov word ptr [edi], ax
        pc = 0x6f05ac; continue; // 6f050e: jmp 0x6f05ac
      case 0x6f0513:
        R.ecx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0513: movsx ecx, word ptr [edi]
        R.edx = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0516: movsx edx, word ptr [esi + 0x37]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6f051a: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f051e: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f0522: mov dword ptr [esp + 0x1c], edx
        R.st[0] = R.st[0] * 2.1; // 6f0526: fmul qword ptr [0x96d700]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f052c: fild dword ptr [esp + 0x1c]
        pc = 0x6f054f; continue; // 6f0530: jmp 0x6f054f
      case 0x6f0532:
        R.eax = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0532: movsx eax, word ptr [edi]
        R.ecx = (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0535: movsx ecx, word ptr [esi + 0x37]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6f0539: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f053d: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6f0541: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] * 2.25; // 6f0545: fmul qword ptr [0x968ec8]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f054b: fild dword ptr [esp + 0x1c]
        pc = 0x6f054f; continue;
      case 0x6f054f:
        R.st[0] = R.st[0] * 2.5; // 6f054f: fmul qword ptr [0x968e18]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6f0555: faddp st(1)
        R.st[0] = R.st[0] + 75.0; // 6f0557: fadd qword ptr [0x96d520]
        R.ftol(); // 6f055d: call 0x945640
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0562: mov word ptr [edi], ax
        pc = 0x6f05ac; continue; // 6f0565: jmp 0x6f05ac
      case 0x6f0567:
        R.edx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0567: movsx edx, word ptr [edi]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f056a: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f056e: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.8; // 6f0572: fmul qword ptr [0x96d640]
        R.st[0] = R.st[0] + 50.0; // 6f0578: fadd qword ptr [0x968ff8]
        R.ftol(); // 6f057e: call 0x945640
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f0583: mov word ptr [edi], ax
        pc = 0x6f05ac; continue; // 6f0586: jmp 0x6f05ac
      case 0x6f0588:
        R.eax = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0588: movsx eax, word ptr [edi]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6f058b: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f058f: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 3.5; // 6f0593: fmul qword ptr [0x968e38]
        R.ftol(); // 6f0599: call 0x945640
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f059e: mov word ptr [edi], ax
        pc = 0x6f05ac; continue; // 6f05a1: jmp 0x6f05ac
      case 0x6f05a3:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f05a3: mov cx, word ptr [edi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.shl(((R.ecx >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 6f05a6: shl cx, 1
        R.m.w16(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6f05a9: mov word ptr [edi], cx
        pc = 0x6f05ac; continue;
      case 0x6f05ac:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6f05ac: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 6f05ad: add edi, 2
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6f05b0: dec ebp
        if (!R.zf) { pc = 0x6f0428; continue; } // 6f05b1: jne 0x6f0428
        pc = 0x6f05b7; continue;
      case 0x6f05b7:
        R.ecx = ((R.esi >>> 0)) | 0; // 6f05b7: mov ecx, esi
        R.call(0x6f44a0, { n: 2, thisEcx: true, calleeClean: false }); // 6f05b9: call 0x6f44a0
        R.edi = (R.pop()) | 0; // 6f05be: pop edi
        R.esi = (R.pop()) | 0; // 6f05bf: pop esi
        R.ebp = (R.pop()) | 0; // 6f05c0: pop ebp
        R.ebx = (R.pop()) | 0; // 6f05c1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f05c2: add esp, 8
        return R.ret(1); // 6f05c5: ret 4
      default: throw new Error(`f_6eecb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
