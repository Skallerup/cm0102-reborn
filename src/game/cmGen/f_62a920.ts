// 0x62a920 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 54cdb0=2tc, 669bd0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62a920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62a920;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62a920:
        R.push(0xffffffff); // 62a920: push -1
        R.push(0x95b090); // 62a922: push 0x95b090
        R.eax = (0) | 0; // 62a927: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 62a92d: push eax
        /* fs */ // 62a92e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 62a935: sub esp, 0x28
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 62a938: mov dword ptr [esp + 0x14], ecx
        R.push((R.esi >>> 0)); // 62a93c: push esi
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 62a93d: lea ecx, [esp + 0x1c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 62a941: call 0x54a110
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 62a946: xor esi, esi
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 62a948: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 62a94c: mov dword ptr [esp + 0x34], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 62a950: call 0x54a110
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 62a955: mov eax, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 62a95a: mov ecx, dword ptr [0xae23b4]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x1); // 62a960: mov byte ptr [esp + 0x34], 1
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 62a965: mov dword ptr [esp + 0xc], esi
        R.edx = (((R.eax + R.eax) | 0)) | 0; // 62a969: lea edx, [eax + eax]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 62a96c: mov eax, dword ptr [0xae235c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62a971: sub eax, edx
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 62a973: mov dword ptr [esp + 4], ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62a977: test eax, eax
        if (R.cLE) { pc = 0x62aaee; continue; } // 62a979: jle 0x62aaee
        pc = 0x62a97f; continue;
      case 0x62a97f:
        R.push((R.ebx >>> 0)); // 62a97f: push ebx
        R.push((R.ebp >>> 0)); // 62a980: push ebp
        R.push((R.edi >>> 0)); // 62a981: push edi
        R.edi = (((R.ecx + 0xd7) | 0)) | 0; // 62a982: lea edi, [ecx + 0xd7]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 62a988: mov dword ptr [esp + 0x1c], edi
        pc = 0x62a98c; continue;
      case 0x62a98c:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 62a98c: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 62a990: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 62a994: push edx
        R.push((R.eax >>> 0)); // 62a995: push eax
        R.push((R.ecx >>> 0)); // 62a996: push ecx
        R.call(0x669bd0, { n: 3, thisEcx: false, calleeClean: false }); // 62a997: call 0x669bd0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 62a99c: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62a99f: test eax, eax
        if (!R.zf) { pc = 0x62a9d6; continue; } // 62a9a1: jne 0x62a9d6
        pc = 0x62a9a3; continue;
      case 0x62a9a3:
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 62a9a3: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 62a9a9: mov edx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 62a9af: push ecx
        R.push((R.edx >>> 0)); // 62a9b0: push edx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 62a9b1: lea ecx, [esp + 0x30]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 62a9b5: call 0x54cdb0
        R.ebx = ((R.eax >>> 0)) | 0; // 62a9ba: mov ebx, eax
        R.sub((R.ebx >>> 0), 0x50, 32); // 62a9bc: cmp ebx, 0x50
        if (R.cLE) { pc = 0x62a9c8; continue; } // 62a9bf: jle 0x62a9c8
        pc = 0x62a9c1; continue;
      case 0x62a9c1:
        R.ebx = (0x28) | 0; // 62a9c1: mov ebx, 0x28
        pc = 0x62a9d8; continue; // 62a9c6: jmp 0x62a9d8
      case 0x62a9c8:
        R.sub((R.ebx >>> 0), 0x28, 32); // 62a9c8: cmp ebx, 0x28
        if (R.cLE) { pc = 0x62a9d8; continue; } // 62a9cb: jle 0x62a9d8
        pc = 0x62a9cd; continue;
      case 0x62a9cd:
        R.eax = ((R.eax & 0xffffff00) | (((0x50) & 0xff) << 0)) | 0; // 62a9cd: mov al, 0x50
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62a9cf: sub al, bl
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62a9d1: movsx ebx, al
        pc = 0x62a9d8; continue; // 62a9d4: jmp 0x62a9d8
      case 0x62a9d6:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 62a9d6: xor ebx, ebx
        pc = 0x62a9d8; continue;
      case 0x62a9d8:
        R.ebp = ((R.edi >>> 0)) | 0; // 62a9d8: mov ebp, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x32); // 62a9da: mov dword ptr [esp + 0x14], 0x32
        pc = 0x62a9e2; continue;
      case 0x62a9e2:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 62a9e2: mov ecx, dword ptr [ebp]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62a9e5: test ecx, ecx
        if (R.zf) { pc = 0x62aa99; continue; } // 62a9e7: je 0x62aa99
        pc = 0x62a9ed; continue;
      case 0x62a9ed:
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 62a9ed: mov esi, dword ptr [ecx]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62a9ef: mov eax, dword ptr [0xae2364]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 62a9f4: cmp esi, eax
        if (!R.cL) { pc = 0x62aa99; continue; } // 62a9f6: jge 0x62aa99
        pc = 0x62a9fc; continue;
      case 0x62a9fc:
        R.eax = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 62a9fc: mov eax, dword ptr [ecx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62a9ff: test eax, eax
        if (R.zf) { pc = 0x62aa5d; continue; } // 62aa01: je 0x62aa5d
        pc = 0x62aa03; continue;
      case 0x62aa03:
        R.eax = (((R.m.u8(((R.eax + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 62aa03: movsx eax, byte ptr [eax + 0x34]
        R.edx = R.eax < 0 ? -1 : 0; // 62aa07: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62aa08: sub eax, edx
        R.edx = ((R.eax >>> 0)) | 0; // 62aa0a: mov edx, eax
        R.eax = (((R.m.u8(((R.ecx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 62aa0c: movsx eax, byte ptr [ecx + 0x5b]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 62aa10: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 62aa12: mov ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 62aa14: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 62aa15: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62aa18: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 62aa1a: sar eax, 2
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 62aa1d: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62aa1f: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 62aa21: add eax, ebx
        R.sub((R.eax >>> 0), 0x1, 32); // 62aa23: cmp eax, 1
        if (!R.cL) { pc = 0x62aa2f; continue; } // 62aa26: jge 0x62aa2f
        pc = 0x62aa28; continue;
      case 0x62aa28:
        R.eax = (0x1) | 0; // 62aa28: mov eax, 1
        pc = 0x62aa39; continue; // 62aa2d: jmp 0x62aa39
      case 0x62aa2f:
        R.sub((R.eax >>> 0), 0x28, 32); // 62aa2f: cmp eax, 0x28
        if (R.cLE) { pc = 0x62aa39; continue; } // 62aa32: jle 0x62aa39
        pc = 0x62aa34; continue;
      case 0x62aa34:
        R.eax = (0x28) | 0; // 62aa34: mov eax, 0x28
        pc = 0x62aa39; continue;
      case 0x62aa39:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 62aa39: lea eax, [eax + eax*2]
        R.ecx = ((R.esi >>> 0)) | 0; // 62aa3c: mov ecx, esi
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62aa3e: shl ecx, 5
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62aa41: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 62aa44: lea edx, [eax + eax*4]
        R.eax = (0x2710) | 0; // 62aa47: mov eax, 0x2710
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62aa4c: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 62aa4e: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 62aa52: sub ecx, esi
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 62aa54: mov edx, dword ptr [edx]
        R.m.w16(((R.ecx + R.edx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 62aa56: mov word ptr [ecx + edx + 8], ax
        pc = 0x62aa99; continue; // 62aa5b: jmp 0x62aa99
      case 0x62aa5d:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62aa5d: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62aa5f: mov ecx, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.ecx >>> 0), 32); // 62aa63: cmp dword ptr [eax + 0x39], ecx
        if (!R.zf) { pc = 0x62aa93; continue; } // 62aa66: jne 0x62aa93
        pc = 0x62aa68; continue;
      case 0x62aa68:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62aa68: mov cl, byte ptr [eax + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 62aa6b: cmp cl, 0xb
        if (!R.zf) { pc = 0x62aa7f; continue; } // 62aa6e: jne 0x62aa7f
        pc = 0x62aa70; continue;
      case 0x62aa70:
        R.m.w32(((R.eax + 0x39) | 0) >>> 0, 0x0); // 62aa70: mov dword ptr [eax + 0x39], 0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62aa77: mov edx, dword ptr [edi]
        R.m.w8(((R.edx + 0x3d) | 0) >>> 0, 0x8); // 62aa79: mov byte ptr [edx + 0x3d], 8
        pc = 0x62aa93; continue; // 62aa7d: jmp 0x62aa93
      case 0x62aa7f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 62aa7f: cmp cl, 0xf
        if (!R.zf) { pc = 0x62aa8a; continue; } // 62aa82: jne 0x62aa8a
        pc = 0x62aa84; continue;
      case 0x62aa84:
        R.m.w8(((R.eax + 0x3d) | 0) >>> 0, 0x8); // 62aa84: mov byte ptr [eax + 0x3d], 8
        pc = 0x62aa93; continue; // 62aa88: jmp 0x62aa93
      case 0x62aa8a:
        R.sub(((R.ecx >>> 0) & 0xff), 0xd, 8); // 62aa8a: cmp cl, 0xd
        if (!R.zf) { pc = 0x62aa93; continue; } // 62aa8d: jne 0x62aa93
        pc = 0x62aa8f; continue;
      case 0x62aa8f:
        R.m.w8(((R.eax + 0x3d) | 0) >>> 0, 0x6); // 62aa8f: mov byte ptr [eax + 0x3d], 6
        pc = 0x62aa93; continue;
      case 0x62aa93:
        R.m.w32(((R.edi) | 0) >>> 0, 0x0); // 62aa93: mov dword ptr [edi], 0
        pc = 0x62aa99; continue;
      case 0x62aa99:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62aa99: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 62aa9d: add edi, 4
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 62aaa0: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 62aaa3: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62aaa4: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x62a9e2; continue; } // 62aaa8: jne 0x62a9e2
        pc = 0x62aaae; continue;
      case 0x62aaae:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 62aaae: mov edx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62aab4: mov eax, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 62aab8: mov esi, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62aabe: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62aac2: mov edi, dword ptr [esp + 0x1c]
        R.edx = (R.add((R.edx >>> 0), (R.edx >>> 0), 32)) | 0; // 62aac6: add edx, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62aac8: inc eax
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 62aac9: sub esi, edx
        R.ecx = (R.add((R.ecx >>> 0), 0x245, 32)) | 0; // 62aacb: add ecx, 0x245
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 62aad1: add edi, 0x245
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 62aad7: cmp eax, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 62aad9: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 62aadd: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 62aae1: mov dword ptr [esp + 0x1c], edi
        if (R.cL) { pc = 0x62a98c; continue; } // 62aae5: jl 0x62a98c
        pc = 0x62aaeb; continue;
      case 0x62aaeb:
        R.edi = (R.pop()) | 0; // 62aaeb: pop edi
        R.ebp = (R.pop()) | 0; // 62aaec: pop ebp
        R.ebx = (R.pop()) | 0; // 62aaed: pop ebx
        pc = 0x62aaee; continue;
      case 0x62aaee:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 62aaee: mov ecx, dword ptr [esp + 0x2c]
        R.esi = (R.pop()) | 0; // 62aaf2: pop esi
        /* fs */ // 62aaf3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 62aafa: add esp, 0x34
        return R.ret(0); // 62aafd: ret 
      default: throw new Error(`f_62a920: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
