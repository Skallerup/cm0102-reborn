// 0x6dbb80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55d270=4tc, 62c400=1tc, 6e0d00=3c, 7757d0=5tc, 8968f0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6dbb80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6dbb80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6dbb80:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6dbb80: sub esp, 8
        R.push((R.ebx >>> 0)); // 6dbb83: push ebx
        R.push((R.esi >>> 0)); // 6dbb84: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6dbb85: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6dbb87: xor al, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6dbb89: xor bl, bl
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6dbb8b: mov byte ptr [esp + 0xb], al
        R.ecx = (R.m.u32(((R.esi + 0x37) | 0) >>> 0)) | 0; // 6dbb8f: mov ecx, dword ptr [esi + 0x37]
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dbb92: mov byte ptr [esp + 0xc], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dbb96: mov dl, byte ptr [ecx + 0x4d]
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 6dbb99: and edx, 0xf
        R.edx = (R.add((R.edx >>> 0), 0xb, 32)) | 0; // 6dbb9c: add edx, 0xb
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6dbb9f: test edx, edx
        if (R.cLE) { pc = 0x6dbc4a; continue; } // 6dbba1: jle 0x6dbc4a
        pc = 0x6dbba7; continue;
      case 0x6dbba7:
        R.push((R.ebp >>> 0)); // 6dbba7: push ebp
        R.push((R.edi >>> 0)); // 6dbba8: push edi
        pc = 0x6dbba9; continue;
      case 0x6dbba9:
        R.eax = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6dbba9: movsx eax, byte ptr [esi + 0x19]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6dbbad: mov ebp, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6dbbb1: mov ecx, dword ptr [esi + 0x2f]
        R.push((R.eax >>> 0)); // 6dbbb4: push eax
        R.push((R.ebp >>> 0)); // 6dbbb5: push ebp
        R.push((R.ecx >>> 0)); // 6dbbb6: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6dbbb7: mov ecx, dword ptr [0xde1d08]
        R.call(0x8968f0, { n: 3, thisEcx: true, calleeClean: true }); // 6dbbbd: call 0x8968f0
        R.edi = ((R.eax >>> 0)) | 0; // 6dbbc2: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6dbbc4: test edi, edi
        if (R.zf) { pc = 0x6dbc27; continue; } // 6dbbc6: je 0x6dbc27
        pc = 0x6dbbc8; continue;
      case 0x6dbbc8:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 6dbbc8: mov ecx, dword ptr [0xb63d28]
        R.push((R.edi >>> 0)); // 6dbbce: push edi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 6dbbcf: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6dbbd4: cmp al, 2
        if (R.zf) { pc = 0x6dbc27; continue; } // 6dbbd6: je 0x6dbc27
        pc = 0x6dbbd8; continue;
      case 0x6dbbd8:
        R.eax = (R.m.u32(((R.esi + 0x37) | 0) >>> 0)) | 0; // 6dbbd8: mov eax, dword ptr [esi + 0x37]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6dbbdb: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x6dbbf8; continue; } // 6dbbde: je 0x6dbbf8
        pc = 0x6dbbe0; continue;
      case 0x6dbbe0:
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6dbbe0: mov edx, dword ptr [eax + 0x14]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 6dbbe3: mov ecx, dword ptr [0xae28f0]
        R.push(0x0); // 6dbbe9: push 0
        R.push(0x1); // 6dbbeb: push 1
        R.push((R.edx >>> 0)); // 6dbbed: push edx
        R.push((R.edi >>> 0)); // 6dbbee: push edi
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 6dbbef: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dbbf4: test eax, eax
        if (!R.zf) { pc = 0x6dbc27; continue; } // 6dbbf6: jne 0x6dbc27
        pc = 0x6dbbf8; continue;
      case 0x6dbbf8:
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6dbbf8: mov eax, dword ptr [esi + 0x2f]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6dbbfb: mov ecx, dword ptr [0xb74318]
        R.push(0x0); // 6dbc01: push 0
        R.push(0x0); // 6dbc03: push 0
        R.push((R.eax >>> 0)); // 6dbc05: push eax
        R.push(0xae2c90); // 6dbc06: push 0xae2c90
        R.push((R.edi >>> 0)); // 6dbc0b: push edi
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 6dbc0c: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6dbc11: test eax, eax
        if (!R.zf) { pc = 0x6dbc27; continue; } // 6dbc13: jne 0x6dbc27
        pc = 0x6dbc15; continue;
      case 0x6dbc15:
        R.push((R.ebp >>> 0)); // 6dbc15: push ebp
        R.push((R.edi >>> 0)); // 6dbc16: push edi
        R.push((R.ebp >>> 0)); // 6dbc17: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6dbc18: mov ecx, esi
        R.call(0x6e0d00, { n: 3, thisEcx: false, calleeClean: true }); // 6dbc1a: call 0x6e0d00
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6dbc1f: test al, al
        if (R.zf) { pc = 0x6dbc27; continue; } // 6dbc21: je 0x6dbc27
        pc = 0x6dbc23; continue;
      case 0x6dbc23:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 6dbc23: inc byte ptr [esp + 0x13]
        pc = 0x6dbc27; continue;
      case 0x6dbc27:
        R.ecx = (R.m.u32(((R.esi + 0x37) | 0) >>> 0)) | 0; // 6dbc27: mov ecx, dword ptr [esi + 0x37]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6dbc2a: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6dbc2c: movsx eax, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dbc2f: mov dl, byte ptr [ecx + 0x4d]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6dbc32: mov byte ptr [esp + 0x14], bl
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 6dbc36: and edx, 0xf
        R.edx = (R.add((R.edx >>> 0), 0xb, 32)) | 0; // 6dbc39: add edx, 0xb
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6dbc3c: cmp eax, edx
        if (R.cL) { pc = 0x6dbba9; continue; } // 6dbc3e: jl 0x6dbba9
        pc = 0x6dbc44; continue;
      case 0x6dbc44:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6dbc44: mov al, byte ptr [esp + 0x13]
        R.edi = (R.pop()) | 0; // 6dbc48: pop edi
        R.ebp = (R.pop()) | 0; // 6dbc49: pop ebp
        pc = 0x6dbc4a; continue;
      case 0x6dbc4a:
        R.esi = (R.pop()) | 0; // 6dbc4a: pop esi
        R.ebx = (R.pop()) | 0; // 6dbc4b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6dbc4c: add esp, 8
        return R.ret(0); // 6dbc4f: ret 
      default: throw new Error(`f_6dbb80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
