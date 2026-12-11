// 0x716c90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cda20=2tc, 6cfd40=4tc, 6d6f70=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_716c90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x716c90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x716c90:
        R.push((R.ecx >>> 0)); // 716c90: push ecx
        R.push((R.esi >>> 0)); // 716c91: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 716c92: mov esi, ecx
        R.push((R.edi >>> 0)); // 716c94: push edi
        R.push(0x0); // 716c95: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716c97: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716c9a: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716c9d: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 716ca3: push -1
        R.push(0xffffffff); // 716ca5: push -1
        R.push((R.ecx >>> 0)); // 716ca7: push ecx
        R.push((R.edx >>> 0)); // 716ca8: push edx
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x0); // 716ca9: mov byte ptr [esp + 0x1f], 0
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716cae: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 716cb4: push eax
        R.push(0x20dd); // 716cb5: push 0x20dd
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716cba: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716cbf: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 716cc5: push 0
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 716cc7: lea eax, [esp + 0xf]
        R.push(0x6); // 716ccb: push 6
        R.push((R.eax >>> 0)); // 716ccd: push eax
        R.push((R.esi >>> 0)); // 716cce: push esi
        R.call(0x6cfd40, { n: 4, thisEcx: true, calleeClean: true }); // 716ccf: call 0x6cfd40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716cd4: mov cl, byte ptr [esp + 0xb]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 716cd8: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 716cdb: add eax, -2
        R.sub((R.eax >>> 0), 0x7, 32); // 716cde: cmp eax, 7
        if (!R.cBE) { pc = 0x716dd2; continue; } // 716ce1: ja 0x716dd2
        pc = 0x716ce7; continue;
      case 0x716ce7:
        pc = [0x716cf5, 0x716cee, 0x716cfc, 0x716dd2, 0x716dd2, 0x716dd2, 0x716dd2, 0x716d03][R.eax >>> 0]; continue; // 716ce7: jmp dword ptr [eax*4 + 0x716df0]
      case 0x716cee:
        R.edi = (0x1ff7) | 0; // 716cee: mov edi, 0x1ff7
        pc = 0x716d08; continue; // 716cf3: jmp 0x716d08
      case 0x716cf5:
        R.edi = (0x1ff9) | 0; // 716cf5: mov edi, 0x1ff9
        pc = 0x716d08; continue; // 716cfa: jmp 0x716d08
      case 0x716cfc:
        R.edi = (0x1ff8) | 0; // 716cfc: mov edi, 0x1ff8
        pc = 0x716d08; continue; // 716d01: jmp 0x716d08
      case 0x716d03:
        R.edi = (0x210a) | 0; // 716d03: mov edi, 0x210a
        pc = 0x716d08; continue;
      case 0x716d08:
        R.push(0x8); // 716d08: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716d0a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 716d0f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 716d12: test eax, eax
        if (R.zf) { pc = 0x716dad; continue; } // 716d14: je 0x716dad
        pc = 0x716d1a; continue;
      case 0x716d1a:
        R.push(0x3); // 716d1a: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716d1c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 716d21: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 716d24: test eax, eax
        if (R.zf) { pc = 0x716d88; continue; } // 716d26: je 0x716d88
        pc = 0x716d28; continue;
      case 0x716d28:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716d28: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716d2e: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 716d31: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 716d33: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x716d40; continue; } // 716d39: jne 0x716d40
        pc = 0x716d3b; continue;
      case 0x716d3b:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 716d3b: mov edx, dword ptr [edx + 0x20]
        pc = 0x716d43; continue; // 716d3e: jmp 0x716d43
      case 0x716d40:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 716d40: mov edx, dword ptr [edx + 0x1c]
        pc = 0x716d43; continue;
      case 0x716d43:
        R.push((R.ebx >>> 0)); // 716d43: push ebx
        R.ebx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 716d44: mov ebx, dword ptr [edx + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 716d47: test ebx, ebx
        R.ebx = (R.pop()) | 0; // 716d49: pop ebx
        if (R.zf) { pc = 0x716d88; continue; } // 716d4a: je 0x716d88
        pc = 0x716d4c; continue;
      case 0x716d4c:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 716d4c: test cl, cl
        if (!R.zf) { pc = 0x716d5b; continue; } // 716d4e: jne 0x716d5b
        pc = 0x716d50; continue;
      case 0x716d50:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 716d50: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 716d56: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x716d64; continue; // 716d59: jmp 0x716d64
      case 0x716d5b:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 716d5b: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 716d61: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x716d64; continue;
      case 0x716d64:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 716d64: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 716d67: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x716d88; continue; } // 716d6b: jne 0x716d88
        pc = 0x716d6d; continue;
      case 0x716d6d:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716d6d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 716d73: push 0
        R.push(0xffffffff); // 716d75: push -1
        R.push(0xffffffff); // 716d77: push -1
        R.push(0x0); // 716d79: push 0
        R.push(0x0); // 716d7b: push 0
        R.push((R.eax >>> 0)); // 716d7d: push eax
        R.push(0x20f5); // 716d7e: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716d83: call 0x6d6f70
        pc = 0x716d88; continue;
      case 0x716d88:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716d88: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716d8b: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716d8e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 716d94: push 0
        R.push(0xffffffff); // 716d96: push -1
        R.push(0xffffffff); // 716d98: push -1
        R.push((R.edx >>> 0)); // 716d9a: push edx
        R.push((R.ecx >>> 0)); // 716d9b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716d9c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 716da2: push eax
        R.push(0x2109); // 716da3: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716da8: call 0x6d6f70
        pc = 0x716dad; continue;
      case 0x716dad:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716dad: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716db0: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716db3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 716db9: push 0
        R.push(0xffffffff); // 716dbb: push -1
        R.push(0xffffffff); // 716dbd: push -1
        R.push((R.edx >>> 0)); // 716dbf: push edx
        R.push((R.ecx >>> 0)); // 716dc0: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 716dc1: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 716dc7: push eax
        R.push((R.edi >>> 0)); // 716dc8: push edi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 716dc9: call 0x6d6f70
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716dce: mov cl, byte ptr [esp + 0xb]
        pc = 0x716dd2; continue;
      case 0x716dd2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 716dd2: cmp cl, 3
        if (R.zf) { pc = 0x716ddc; continue; } // 716dd5: je 0x716ddc
        pc = 0x716dd7; continue;
      case 0x716dd7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 716dd7: cmp cl, 4
        if (!R.zf) { pc = 0x716dea; continue; } // 716dda: jne 0x716dea
        pc = 0x716ddc; continue;
      case 0x716ddc:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716ddc: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 716de2: push 0
        R.push((R.esi >>> 0)); // 716de4: push esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 716de5: call 0x6cda20
        pc = 0x716dea; continue;
      case 0x716dea:
        R.edi = (R.pop()) | 0; // 716dea: pop edi
        R.esi = (R.pop()) | 0; // 716deb: pop esi
        R.ecx = (R.pop()) | 0; // 716dec: pop ecx
        return R.ret(0); // 716ded: ret 
      default: throw new Error(`f_716c90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
