// 0x62cf70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5e8290=9, 62d140=3tc, 62d250=8tc, 90d130=0, 944c9f=3, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62cf70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62cf70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62cf70:
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 62cf70: sub esp, 0x21c
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62cf76: mov eax, dword ptr [0xae2364]
        R.push((R.ebx >>> 0)); // 62cf7b: push ebx
        R.push((R.ebp >>> 0)); // 62cf7c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 62cf7d: mov ebp, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 62cf7f: mov ecx, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 62cf81: xor ebx, ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62cf83: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62cf86: sub ecx, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 62cf88: mov dword ptr [esp + 0xc], ebx
        R.push((R.ecx >>> 0)); // 62cf8c: push ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 62cf8d: mov dword ptr [esp + 0xc], ebx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 62cf91: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62cf96: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 62cf99: cmp eax, ebx
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 62cf9b: mov dword ptr [ebp], eax
        if (!R.zf) { pc = 0x62d005; continue; } // 62cf9e: jne 0x62d005
        pc = 0x62cfa0; continue;
      case 0x62cfa0:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 62cfa0: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 62cfa4: lea eax, [esp + 0x124]
        R.push((R.edx >>> 0)); // 62cfab: push edx
        R.push((R.eax >>> 0)); // 62cfac: push eax
        R.push((R.ebx >>> 0)); // 62cfad: push ebx
        R.push((R.ebx >>> 0)); // 62cfae: push ebx
        R.push(0x9e7f28); // 62cfaf: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 62cfb4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62cfb9: add esp, 0x14
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 62cfbc: lea ecx, [esp + 0x24]
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 62cfc0: lea edx, [esp + 0x124]
        R.push(0x7d0); // 62cfc7: push 0x7d0
        R.push((R.ecx >>> 0)); // 62cfcc: push ecx
        R.push((R.edx >>> 0)); // 62cfcd: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 62cfce: call 0x90d130
        R.push((R.eax >>> 0)); // 62cfd3: push eax
        R.push(0x9870e8); // 62cfd4: push 0x9870e8
        R.push(0xae24d0); // 62cfd9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62cfde: call 0x944c9f
        R.push((R.ebx >>> 0)); // 62cfe3: push ebx
        R.push(0xae24d0); // 62cfe4: push 0xae24d0
        R.push(0x9870e0); // 62cfe9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 62cfee: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62cff3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 62cff6: mov dword ptr [0xb67a34], ebx
        R.ebp = (R.pop()) | 0; // 62cffc: pop ebp
        R.ebx = (R.pop()) | 0; // 62cffd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 62cffe: add esp, 0x21c
        return R.ret(0); // 62d004: ret 
      case 0x62d005:
        R.push((R.esi >>> 0)); // 62d005: push esi
        R.esi = ((R.eax >>> 0)) | 0; // 62d006: mov esi, eax
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62d008: mov eax, dword ptr [0xae2364]
        R.push((R.edi >>> 0)); // 62d00d: push edi
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62d00e: mov edi, dword ptr [0xae23bc]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 62d014: cmp eax, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 62d016: mov dword ptr [esp + 0x18], ebx
        if (R.cLE) { pc = 0x62d107; continue; } // 62d01a: jle 0x62d107
        pc = 0x62d020; continue;
      case 0x62d020:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 62d020: lea eax, [esp + 0x24]
        R.push(0xae2c90); // 62d024: push 0xae2c90
        R.push((R.eax >>> 0)); // 62d029: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 62d02a: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 62d02c: call 0x417c10
        R.eax = (0x2710) | 0; // 62d031: mov eax, 0x2710
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 62d036: mov word ptr [esi + 0xc], bx
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62d03a: mov word ptr [esi + 8], ax
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62d03e: mov word ptr [esi + 0xa], ax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 62d042: or eax, 0xffffffff
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, 0xff); // 62d045: mov byte ptr [esi + 0x12], 0xff
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.eax >>> 0)); // 62d049: mov dword ptr [esi + 0xe], eax
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62d04c: mov dword ptr [esi + 0x14], eax
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 62d04f: mov dword ptr [esi + 0x18], eax
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0xff); // 62d052: mov byte ptr [esi + 0x1d], 0xff
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, 0x32); // 62d056: mov byte ptr [esi + 0x1e], 0x32
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62d05a: mov eax, dword ptr [edi + 0x61]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 62d05d: cmp eax, ebx
        if (R.zf) { pc = 0x62d0ea; continue; } // 62d05f: je 0x62d0ea
        pc = 0x62d065; continue;
      case 0x62d065:
        R.push(0x52); // 62d065: push 0x52
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d067: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62d06c: mov bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d06e: add esp, 4
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62d071: movsx eax, bl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 62d074: lea ecx, [eax + eax*2]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4 + 0x9e7ae0) | 0) >>> 0)) | 0; // 62d077: mov edx, dword ptr [eax + ecx*4 + 0x9e7ae0]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 62d07e: test edx, edx
        if (R.zf) { pc = 0x62d09c; continue; } // 62d080: je 0x62d09c
        pc = 0x62d082; continue;
      case 0x62d082:
        R.push(0xa); // 62d082: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d084: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d089: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d08c: test eax, eax
        if (!R.zf) { pc = 0x62d09c; continue; } // 62d08e: jne 0x62d09c
        pc = 0x62d090; continue;
      case 0x62d090:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62d090: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62d094: mov byte ptr [esi + 0x12], bl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62d097: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62d098: mov dword ptr [esp + 0x14], eax
        pc = 0x62d09c; continue;
      case 0x62d09c:
        R.push(0x64); // 62d09c: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d09e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d0a3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d0a6: test eax, eax
        if (!R.zf) { pc = 0x62d0e8; continue; } // 62d0a8: jne 0x62d0e8
        pc = 0x62d0aa; continue;
      case 0x62d0aa:
        R.push(0xc); // 62d0aa: push 0xc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d0ac: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d0b1: add esp, 4
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62d0b4: mov byte ptr [esp + 0x1c], al
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62d0b8: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 62d0bc: mov ecx, ebp
        R.push((R.edi >>> 0)); // 62d0be: push edi
        R.push(0xffffffff); // 62d0bf: push -1
        R.push((R.edx >>> 0)); // 62d0c1: push edx
        R.call(0x62d140, { n: 3, thisEcx: true, calleeClean: true }); // 62d0c2: call 0x62d140
        R.push(0x0); // 62d0c7: push 0
        R.push(0x0); // 62d0c9: push 0
        R.push(0xffffffff); // 62d0cb: push -1
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62d0cd: mov byte ptr [esp + 0x2c], al
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 62d0d1: mov eax, dword ptr [esp + 0x2c]
        R.push(0x1); // 62d0d5: push 1
        R.push(0x0); // 62d0d7: push 0
        R.push((R.edi >>> 0)); // 62d0d9: push edi
        R.push(0x1); // 62d0da: push 1
        R.push((R.eax >>> 0)); // 62d0dc: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 62d0dd: mov ecx, ebp
        R.call(0x62d250, { n: 8, thisEcx: true, calleeClean: true }); // 62d0df: call 0x62d250
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 1, 32)); // 62d0e4: inc dword ptr [esp + 0x10]
        pc = 0x62d0e8; continue;
      case 0x62d0e8:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 62d0e8: xor ebx, ebx
        pc = 0x62d0ea; continue;
      case 0x62d0ea:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62d0ea: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62d0ee: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62d0f4: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x6e, 32)) | 0; // 62d0f5: add edi, 0x6e
        R.esi = (R.add((R.esi >>> 0), 0x1f, 32)) | 0; // 62d0f8: add esi, 0x1f
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62d0fb: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 62d0fd: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x62d020; continue; } // 62d101: jl 0x62d020
        pc = 0x62d107; continue;
      case 0x62d107:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62d107: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 62d10b: push ecx
        R.push(0x9e7f98); // 62d10c: push 0x9e7f98
        R.push(0xde1f64); // 62d111: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 62d116: call 0x944c9f
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62d11b: mov edx, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 62d11f: add esp, 0xc
        R.push((R.edx >>> 0)); // 62d122: push edx
        R.push(0x9e7f74); // 62d123: push 0x9e7f74
        R.push(0xde1f64); // 62d128: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 62d12d: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 62d132: add esp, 0xc
        R.edi = (R.pop()) | 0; // 62d135: pop edi
        R.esi = (R.pop()) | 0; // 62d136: pop esi
        R.ebp = (R.pop()) | 0; // 62d137: pop ebp
        R.ebx = (R.pop()) | 0; // 62d138: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 62d139: add esp, 0x21c
        return R.ret(0); // 62d13f: ret 
      default: throw new Error(`f_62cf70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
