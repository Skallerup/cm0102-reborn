// 0x62c2f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62c2f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62c2f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62c2f0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 62c2f0: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 62c2f4: push ebx
        R.push((R.esi >>> 0)); // 62c2f5: push esi
        R.push((R.edi >>> 0)); // 62c2f6: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 62c2f7: mov edi, ecx
        R.sub((R.eax >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 62c2f9: cmp eax, dword ptr [0xae2364]
        if (!R.cL) { pc = 0x62c3c6; continue; } // 62c2ff: jge 0x62c3c6
        pc = 0x62c305; continue;
      case 0x62c305:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c305: mov ecx, dword ptr [edi]
        R.esi = ((R.eax >>> 0)) | 0; // 62c307: mov esi, eax
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 62c309: shl esi, 5
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 62c30c: sub esi, eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + R.ecx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62c30e: mov dx, word ptr [esi + ecx + 0xc]
        R.ecx = (((R.esi + R.ecx + 0xc) | 0)) | 0; // 62c313: lea ecx, [esi + ecx + 0xc]
        R.sub(((R.edx >>> 0) & 0xffff), 0xfc18, 16); // 62c317: cmp dx, 0xfc18
        if (!R.cL) { pc = 0x62c322; continue; } // 62c31c: jge 0x62c322
        pc = 0x62c31e; continue;
      case 0x62c31e:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 62c31e: dec edx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 62c31f: mov word ptr [ecx], dx
        pc = 0x62c322; continue;
      case 0x62c322:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 62c322: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 62c325: lea eax, [eax + edx*2]
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 62c328: lea ebx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62c32b: mov eax, dword ptr [0xae23bc]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 62c330: shl ebx, 1
        R.sub(R.m.u8(((R.ebx + R.eax + 0x18) | 0) >>> 0), 0x13, 8); // 62c332: cmp byte ptr [ebx + eax + 0x18], 0x13
        if (!R.cL) { pc = 0x62c34e; continue; } // 62c337: jge 0x62c34e
        pc = 0x62c339; continue;
      case 0x62c339:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c339: mov ecx, dword ptr [edi]
        R.sub(R.m.u16(((R.esi + R.ecx + 0xc) | 0) >>> 0), 0x0, 16); // 62c33b: cmp word ptr [esi + ecx + 0xc], 0
        R.eax = (((R.esi + R.ecx + 0xc) | 0)) | 0; // 62c341: lea eax, [esi + ecx + 0xc]
        if (!R.cL) { pc = 0x62c34e; continue; } // 62c345: jge 0x62c34e
        pc = 0x62c347; continue;
      case 0x62c347:
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 62c347: mov word ptr [eax], 0
        pc = 0x62c396; continue; // 62c34c: jmp 0x62c396
      case 0x62c34e:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c34e: mov edx, dword ptr [edi]
        R.sub(R.m.u16(((R.esi + R.edx + 0xc) | 0) >>> 0), 0xfe0c, 16); // 62c350: cmp word ptr [esi + edx + 0xc], 0xfe0c
        if (R.cL) { pc = 0x62c380; continue; } // 62c357: jl 0x62c380
        pc = 0x62c359; continue;
      case 0x62c359:
        R.push(0x19); // 62c359: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62c35b: call 0x90cfc0
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62c360: mov ecx, dword ptr [0xae23bc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62c366: add esp, 4
        R.edx = (((R.m.u8(((R.ebx + R.ecx + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 62c369: movsx edx, byte ptr [ebx + ecx + 0x18]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 62c36e: cmp edx, eax
        if (R.cL) { pc = 0x62c380; continue; } // 62c370: jl 0x62c380
        pc = 0x62c372; continue;
      case 0x62c372:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c372: mov eax, dword ptr [edi]
        R.m.w16(((R.esi + R.eax + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.esi + R.eax + 0xc) | 0) >>> 0), 0xfff3, 16)); // 62c374: add word ptr [esi + eax + 0xc], -0xd
        R.eax = (((R.esi + R.eax + 0xc) | 0)) | 0; // 62c37a: lea eax, [esi + eax + 0xc]
        pc = 0x62c396; continue; // 62c37e: jmp 0x62c396
      case 0x62c380:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c380: mov ecx, dword ptr [edi]
        R.push((R.ebp >>> 0)); // 62c382: push ebp
        R.push(0xd); // 62c383: push 0xd
        R.ebp = (((R.esi + R.ecx + 0xc) | 0)) | 0; // 62c385: lea ebp, [esi + ecx + 0xc]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62c389: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62c38e: add esp, 4
        R.m.w16(((R.ebp) | 0) >>> 0, R.sub(R.m.u16(((R.ebp) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 62c391: sub word ptr [ebp], ax
        R.ebp = (R.pop()) | 0; // 62c395: pop ebp
        pc = 0x62c396; continue;
      case 0x62c396:
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62c396: mov edx, dword ptr [0xae23bc]
        R.ebx = (R.m.u32(((R.ebx + R.edx + 0x61) | 0) >>> 0)) | 0; // 62c39c: mov ebx, dword ptr [ebx + edx + 0x61]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 62c3a0: test ebx, ebx
        if (R.zf) { pc = 0x62c3c6; continue; } // 62c3a2: je 0x62c3c6
        pc = 0x62c3a4; continue;
      case 0x62c3a4:
        R.sub(R.m.u8(((R.ebx + 0xf) | 0) >>> 0), 0x14, 8); // 62c3a4: cmp byte ptr [ebx + 0xf], 0x14
        if (!R.zf) { pc = 0x62c3c6; continue; } // 62c3a8: jne 0x62c3c6
        pc = 0x62c3aa; continue;
      case 0x62c3aa:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c3aa: mov eax, dword ptr [edi]
        R.ecx = (((R.esi + R.eax + 0xc) | 0)) | 0; // 62c3ac: lea ecx, [esi + eax + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62c3b0: mov ax, word ptr [esi + eax + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), 0x41a, 16); // 62c3b5: cmp ax, 0x41a
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62c3b9: movsx eax, ax
        if (R.cL) { pc = 0x62c3c3; continue; } // 62c3bc: jl 0x62c3c3
        pc = 0x62c3be; continue;
      case 0x62c3be:
        R.eax = (0x41a) | 0; // 62c3be: mov eax, 0x41a
        pc = 0x62c3c3; continue;
      case 0x62c3c3:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62c3c3: mov word ptr [ecx], ax
        pc = 0x62c3c6; continue;
      case 0x62c3c6:
        R.edi = (R.pop()) | 0; // 62c3c6: pop edi
        R.esi = (R.pop()) | 0; // 62c3c7: pop esi
        R.ebx = (R.pop()) | 0; // 62c3c8: pop ebx
        return R.ret(1); // 62c3c9: ret 4
      default: throw new Error(`f_62c2f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
