// 0x6f4920 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f4920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f4920;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f4920:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4920: mov dl, byte ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 6f4924: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4925: mov bl, byte ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 6f4929: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f492a: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f492c: mov al, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f492e: mov cl, byte ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f4932: sub al, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f4934: mov cl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x10) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6f4936: sub cl, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f493a: test al, al
        if (!R.zf) { pc = 0x6f497a; continue; } // 6f493c: jne 0x6f497a
        pc = 0x6f493e; continue;
      case 0x6f493e:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f493e: test cl, cl
        if (!R.zf) { pc = 0x6f497a; continue; } // 6f4940: jne 0x6f497a
        pc = 0x6f4942; continue;
      case 0x6f4942:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6f4942: cmp dl, 0xb
        if (!R.zf) { pc = 0x6f4957; continue; } // 6f4945: jne 0x6f4957
        pc = 0x6f4947; continue;
      case 0x6f4947:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6f4947: cmp bl, 4
        if (!R.zf) { pc = 0x6f496b; continue; } // 6f494a: jne 0x6f496b
        pc = 0x6f494c; continue;
      case 0x6f494c:
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, 0x0); // 6f494c: mov word ptr [esi + 0x19a], 0
        pc = 0x6f4995; continue; // 6f4955: jmp 0x6f4995
      case 0x6f4957:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f4957: test dl, dl
        if (!R.zf) { pc = 0x6f496b; continue; } // 6f4959: jne 0x6f496b
        pc = 0x6f495b; continue;
      case 0x6f495b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6f495b: cmp bl, 4
        if (!R.zf) { pc = 0x6f496b; continue; } // 6f495e: jne 0x6f496b
        pc = 0x6f4960; continue;
      case 0x6f4960:
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, 0xb4); // 6f4960: mov word ptr [esi + 0x19a], 0xb4
        pc = 0x6f4995; continue; // 6f4969: jmp 0x6f4995
      case 0x6f496b:
        R.push(0x168); // 6f496b: push 0x168
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4970: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f4975: add esp, 4
        pc = 0x6f498e; continue; // 6f4978: jmp 0x6f498e
      case 0x6f497a:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f497a: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f497d: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f4980: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 8) | 0)) | 0; // 6f4983: lea edx, [ecx + eax*8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx * 2 + 0xb67c30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f4986: mov ax, word ptr [edx*2 + 0xb67c30]
        pc = 0x6f498e; continue;
      case 0x6f498e:
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f498e: mov word ptr [esi + 0x19a], ax
        pc = 0x6f4995; continue;
      case 0x6f4995:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4995: mov cl, byte ptr [esi + 0x10c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f499b: mov bl, byte ptr [esi + 0x105]
        R.push(0x78); // 6f49a1: push 0x78
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f49a3: mov byte ptr [esp + 0x18], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f49a7: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f49ac: movsx edx, byte ptr [esp + 0x18]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f49b1: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f49b4: imul edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f49b7: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f49ba: cmp edx, eax
        if (!R.cL) { pc = 0x6f49dc; continue; } // 6f49bc: jge 0x6f49dc
        pc = 0x6f49be; continue;
      case 0x6f49be:
        R.push((R.edi >>> 0)); // 6f49be: push edi
        R.push(0x1e); // 6f49bf: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f49c1: call 0x90cfc0
        R.push(0x1e); // 6f49c6: push 0x1e
        R.edi = ((R.eax >>> 0)) | 0; // 6f49c8: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f49ca: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f49cf: add esp, 8
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f49d2: sub edi, eax
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x19a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16)); // 6f49d4: add word ptr [esi + 0x19a], di
        R.edi = (R.pop()) | 0; // 6f49db: pop edi
        pc = 0x6f49dc; continue;
      case 0x6f49dc:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f49dc: mov eax, dword ptr [esi + 0x6d]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x3b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f49df: movsx dx, byte ptr [eax + 0x3b]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.eax + 0x30) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f49e4: movsx ax, byte ptr [eax + 0x30]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f49e9: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6f49eb: shl edx, 1
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x19a) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6f49ed: add word ptr [esi + 0x19a], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f49f4: mov ax, word ptr [esi + 0x19a]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6f49fb: test ax, ax
        if (!R.cL) { pc = 0x6f4a11; continue; } // 6f49fe: jge 0x6f4a11
        pc = 0x6f4a00; continue;
      case 0x6f4a00:
        R.eax = (R.add((R.eax >>> 0), 0x168, 32)) | 0; // 6f4a00: add eax, 0x168
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4a05: mov word ptr [esi + 0x19a], ax
        R.esi = (R.pop()) | 0; // 6f4a0c: pop esi
        R.ebx = (R.pop()) | 0; // 6f4a0d: pop ebx
        return R.ret(4); // 6f4a0e: ret 0x10
      case 0x6f4a11:
        R.sub(((R.eax >>> 0) & 0xffff), 0x167, 16); // 6f4a11: cmp ax, 0x167
        if (R.cLE) { pc = 0x6f4a23; continue; } // 6f4a15: jle 0x6f4a23
        pc = 0x6f4a17; continue;
      case 0x6f4a17:
        R.eax = (R.add((R.eax >>> 0), 0xfffffe98, 32)) | 0; // 6f4a17: add eax, 0xfffffe98
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f4a1c: mov word ptr [esi + 0x19a], ax
        pc = 0x6f4a23; continue;
      case 0x6f4a23:
        R.esi = (R.pop()) | 0; // 6f4a23: pop esi
        R.ebx = (R.pop()) | 0; // 6f4a24: pop ebx
        return R.ret(4); // 6f4a25: ret 0x10
      default: throw new Error(`f_6f4920: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
