// 0x713d90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cb6c0=4tc, 6cc4e0=4cf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_713d90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x713d90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x713d90:
        R.push((R.ecx >>> 0)); // 713d90: push ecx
        R.push((R.ebx >>> 0)); // 713d91: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 713d92: mov ebx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 713d96: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 713d97: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713d99: mov al, byte ptr [esi + 0x102]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 713d9f: cmp bl, al
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 713da1: mov eax, dword ptr [esp + 0x14]
        if (!R.zf) { pc = 0x713db7; continue; } // 713da5: jne 0x713db7
        pc = 0x713da7; continue;
      case 0x713da7:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esi + 0x103) | 0) >>> 0), 8); // 713da7: cmp al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x713db7; continue; } // 713dad: jne 0x713db7
        pc = 0x713daf; continue;
      case 0x713daf:
        R.esi = (R.pop()) | 0; // 713daf: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 713db0: mov al, 1
        R.ebx = (R.pop()) | 0; // 713db2: pop ebx
        R.ecx = (R.pop()) | 0; // 713db3: pop ecx
        return R.ret(2); // 713db4: ret 8
      case 0x713db7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713db7: mov cl, byte ptr [esi + 0x27]
        R.push((R.edi >>> 0)); // 713dba: push edi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 713dbb: test cl, cl
        if (!R.zf) { pc = 0x713dc8; continue; } // 713dbd: jne 0x713dc8
        pc = 0x713dbf; continue;
      case 0x713dbf:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 713dbf: mov byte ptr [esp + 0x14], 0
        R.push(0x0); // 713dc4: push 0
        pc = 0x713dcf; continue; // 713dc6: jmp 0x713dcf
      case 0x713dc8:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0xb); // 713dc8: mov byte ptr [esp + 0x14], 0xb
        R.push(0xb); // 713dcd: push 0xb
        pc = 0x713dcf; continue;
      case 0x713dcf:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713dcf: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x4); // 713dd5: push 4
        R.push((R.eax >>> 0)); // 713dd7: push eax
        R.push((R.ebx >>> 0)); // 713dd8: push ebx
        R.call(0x6cb6c0, { n: 4, thisEcx: true, calleeClean: true }); // 713dd9: call 0x6cb6c0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713dde: mov cl, byte ptr [esi + 0x102]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 713de4: mov edx, dword ptr [esp + 0x18]
        R.edi = ((R.eax >>> 0)) | 0; // 713de8: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713dea: mov al, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 713df0: push eax
        R.push((R.ecx >>> 0)); // 713df1: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713df2: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 713df8: push edx
        R.push((R.ebx >>> 0)); // 713df9: push ebx
        R.call(0x6cb6c0, { n: 4, thisEcx: true, calleeClean: true }); // 713dfa: call 0x6cb6c0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 713dff: movsx ecx, ax
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 713e02: movsx eax, di
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 713e05: sub eax, ecx
        R.edi = (R.pop()) | 0; // 713e07: pop edi
        R.edx = R.eax < 0 ? -1 : 0; // 713e08: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 713e09: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 713e0b: sub eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x10c) | 0) >>> 0)) << 24 >> 24)) | 0; // 713e0d: movsx edx, byte ptr [esi + 0x10c]
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 713e14: add edx, 0xa
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 713e17: cmp eax, edx
        if (!R.cL) { pc = 0x713e82; continue; } // 713e19: jge 0x713e82
        pc = 0x713e1b; continue;
      case 0x713e1b:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 713e1b: movsx eax, byte ptr [esi + 0x102]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 713e22: movsx ecx, bl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 713e25: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 713e27: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 713e28: mov ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 713e2a: movsx eax, byte ptr [esi + 0x103]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 713e31: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 713e33: sub ecx, edx
        R.edx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 713e35: movsx edx, byte ptr [esp + 0x14]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 713e3a: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 713e3c: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 713e3d: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 713e3f: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 713e41: mov edx, dword ptr [esp + 0x10]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 713e45: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 713e48: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 713e4b: lea eax, [eax + eax*8]
        R.push((R.edx >>> 0)); // 713e4e: push edx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 713e4f: add eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713e51: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x4); // 713e57: push 4
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 713e59: fld dword ptr [eax*4 + 0xa15e44]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 713e60: mov eax, dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 713e64: fstp dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 713e68: push eax
        R.push((R.ebx >>> 0)); // 713e69: push ebx
        R.call(0x6cc4e0, { n: 4, thisEcx: false, calleeClean: true, float: true }); // 713e6a: call 0x6cc4e0
        R.fcom(R.st[0], R.f32(((R.esp + 0x8) | 0))); R.fpop(); // 713e6f: fcomp dword ptr [esp + 8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 713e73: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 713e75: test ah, 1
        if (!R.zf) { pc = 0x713e82; continue; } // 713e78: jne 0x713e82
        pc = 0x713e7a; continue;
      case 0x713e7a:
        R.esi = (R.pop()) | 0; // 713e7a: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 713e7b: mov al, 1
        R.ebx = (R.pop()) | 0; // 713e7d: pop ebx
        R.ecx = (R.pop()) | 0; // 713e7e: pop ecx
        return R.ret(2); // 713e7f: ret 8
      case 0x713e82:
        R.esi = (R.pop()) | 0; // 713e82: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 713e83: xor al, al
        R.ebx = (R.pop()) | 0; // 713e85: pop ebx
        R.ecx = (R.pop()) | 0; // 713e86: pop ecx
        return R.ret(2); // 713e87: ret 8
      default: throw new Error(`f_713d90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
