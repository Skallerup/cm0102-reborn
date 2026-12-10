// 0x666d40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d980=3, 8e8560=5tc, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_666d40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x666d40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x666d40:
        R.push((R.ecx >>> 0)); // 666d40: push ecx
        R.push((R.ebx >>> 0)); // 666d41: push ebx
        R.push((R.ebp >>> 0)); // 666d42: push ebp
        R.push((R.esi >>> 0)); // 666d43: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 666d44: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 666d46: mov ecx, dword ptr [esp + 0x20]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 666d4a: lea eax, [esp + 0xc]
        R.push((R.edi >>> 0)); // 666d4e: push edi
        R.push((R.eax >>> 0)); // 666d4f: push eax
        R.push((R.ecx >>> 0)); // 666d50: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 666d51: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 666d53: mov dword ptr [esp + 0x18], 0
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 666d5b: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 666d60: test eax, eax
        if (R.zf) { pc = 0x666e07; continue; } // 666d62: je 0x666e07
        pc = 0x666d68; continue;
      case 0x666d68:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 666d68: mov ebp, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 666d6c: mov edi, dword ptr [esp + 0x18]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 666d70: test ebp, ebp
        if (R.zf) { pc = 0x666dd0; continue; } // 666d72: je 0x666dd0
        pc = 0x666d74; continue;
      case 0x666d74:
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 666d74: mov edx, dword ptr [esi + 0xa]
        R.push(0x1); // 666d77: push 1
        R.push((R.edx >>> 0)); // 666d79: push edx
        R.push((R.ebp >>> 0)); // 666d7a: push ebp
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 666d7b: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 666d80: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 666d83: test eax, eax
        if (R.zf) { pc = 0x666dd0; continue; } // 666d85: je 0x666dd0
        pc = 0x666d87; continue;
      case 0x666d87:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 666d87: mov byte ptr [esp + 0x1c], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 666d8c: xor bl, bl
        pc = 0x666d8e; continue;
      case 0x666d8e:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 666d8e: movsx eax, bl
        R.eax = (R.m.u32(((R.edi + R.eax * 4 + 0xd7) | 0) >>> 0)) | 0; // 666d91: mov eax, dword ptr [edi + eax*4 + 0xd7]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 666d98: test eax, eax
        if (R.zf) { pc = 0x666dc9; continue; } // 666d9a: je 0x666dc9
        pc = 0x666d9c; continue;
      case 0x666d9c:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 666d9c: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 666d9e: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 666da4: cmp ecx, edx
        if (!R.cL) { pc = 0x666dc9; continue; } // 666da6: jge 0x666dc9
        pc = 0x666da8; continue;
      case 0x666da8:
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 666da8: mov edx, dword ptr [esi + 0xa]
        R.push(0x1); // 666dab: push 1
        R.push((R.edx >>> 0)); // 666dad: push edx
        R.push((R.eax >>> 0)); // 666dae: push eax
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 666daf: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 666db4: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 666db7: test eax, eax
        if (R.zf) { pc = 0x666dc9; continue; } // 666db9: je 0x666dc9
        pc = 0x666dbb; continue;
      case 0x666dbb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 666dbb: mov al, byte ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 666dbf: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 666dc1: cmp al, 5
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 666dc3: mov byte ptr [esp + 0x1c], al
        if (!R.cLE) { pc = 0x666df0; continue; } // 666dc7: jg 0x666df0
        pc = 0x666dc9; continue;
      case 0x666dc9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 666dc9: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 666dcb: cmp bl, 0x32
        if (R.cL) { pc = 0x666d8e; continue; } // 666dce: jl 0x666d8e
        pc = 0x666dd0; continue;
      case 0x666dd0:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 666dd0: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 666dd4: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 666dd8: mov edx, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 666ddc: push eax
        R.push((R.ecx >>> 0)); // 666ddd: push ecx
        R.push((R.edx >>> 0)); // 666dde: push edx
        R.push((R.ebp >>> 0)); // 666ddf: push ebp
        R.push((R.edi >>> 0)); // 666de0: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 666de1: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 666de3: call 0x8e8560
        R.edi = (R.pop()) | 0; // 666de8: pop edi
        R.esi = (R.pop()) | 0; // 666de9: pop esi
        R.ebp = (R.pop()) | 0; // 666dea: pop ebp
        R.ebx = (R.pop()) | 0; // 666deb: pop ebx
        R.ecx = (R.pop()) | 0; // 666dec: pop ecx
        return R.ret(5); // 666ded: ret 0x14
      case 0x666df0:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 666df0: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 666df4: test eax, eax
        if (R.zf) { pc = 0x666e14; continue; } // 666df6: je 0x666e14
        pc = 0x666df8; continue;
      case 0x666df8:
        R.edi = (R.pop()) | 0; // 666df8: pop edi
        R.esi = (R.pop()) | 0; // 666df9: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, 0x11); // 666dfa: mov word ptr [eax], 0x11
        R.ebp = (R.pop()) | 0; // 666dff: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 666e00: xor eax, eax
        R.ebx = (R.pop()) | 0; // 666e02: pop ebx
        R.ecx = (R.pop()) | 0; // 666e03: pop ecx
        return R.ret(5); // 666e04: ret 0x14
      case 0x666e07:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 666e07: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 666e0b: test eax, eax
        if (R.zf) { pc = 0x666e14; continue; } // 666e0d: je 0x666e14
        pc = 0x666e0f; continue;
      case 0x666e0f:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 666e0f: mov word ptr [eax], 9
        pc = 0x666e14; continue;
      case 0x666e14:
        R.edi = (R.pop()) | 0; // 666e14: pop edi
        R.esi = (R.pop()) | 0; // 666e15: pop esi
        R.ebp = (R.pop()) | 0; // 666e16: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 666e17: xor eax, eax
        R.ebx = (R.pop()) | 0; // 666e19: pop ebx
        R.ecx = (R.pop()) | 0; // 666e1a: pop ecx
        return R.ret(5); // 666e1b: ret 0x14
      default: throw new Error(`f_666d40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
