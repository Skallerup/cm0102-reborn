// 0x5eed50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e2eb0=4, 5e3fd0=0, 5e42b0=4, 5e8290=9, 5ee590=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5eed50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5eed50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5eed50:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5eed50: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5eed54: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5eed5a: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5eed5b: xor ebx, ebx
        R.push((R.ebp >>> 0)); // 5eed5d: push ebp
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5eed5e: cmp eax, ebx
        R.ebp = ((R.ecx >>> 0)) | 0; // 5eed60: mov ebp, ecx
        if (!R.zf) { pc = 0x5eedcb; continue; } // 5eed62: jne 0x5eedcb
        pc = 0x5eed64; continue;
      case 0x5eed64:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5eed64: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5eed68: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 5eed6f: push eax
        R.push((R.ecx >>> 0)); // 5eed70: push ecx
        R.push((R.ebx >>> 0)); // 5eed71: push ebx
        R.push((R.ebx >>> 0)); // 5eed72: push ebx
        R.push(0x9cdc60); // 5eed73: push 0x9cdc60
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5eed78: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5eed7d: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5eed80: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5eed84: lea eax, [esp + 0x108]
        R.push(0x22f); // 5eed8b: push 0x22f
        R.push((R.edx >>> 0)); // 5eed90: push edx
        R.push((R.eax >>> 0)); // 5eed91: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5eed92: call 0x90d130
        R.push((R.eax >>> 0)); // 5eed97: push eax
        R.push(0x9870e8); // 5eed98: push 0x9870e8
        R.push(0xae24d0); // 5eed9d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5eeda2: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5eeda7: push ebx
        R.push(0xae24d0); // 5eeda8: push 0xae24d0
        R.push(0x9870e0); // 5eedad: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5eedb2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5eedb7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5eedba: mov dword ptr [0xb67a34], ebx
        R.ebp = (R.pop()) | 0; // 5eedc0: pop ebp
        R.ebx = (R.pop()) | 0; // 5eedc1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5eedc2: add esp, 0x200
        return R.ret(2); // 5eedc8: ret 8
      case 0x5eedcb:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5eedcb: mov eax, dword ptr [ebp + 0xc]
        R.push((R.esi >>> 0)); // 5eedce: push esi
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 5eedcf: test ah, 4
        R.push((R.edi >>> 0)); // 5eedd2: push edi
        if (R.zf) { pc = 0x5eee29; continue; } // 5eedd3: je 0x5eee29
        pc = 0x5eedd5; continue;
      case 0x5eedd5:
        R.edi = (R.m.u32(((R.ebp + 0x5c) | 0) >>> 0)) | 0; // 5eedd5: mov edi, dword ptr [ebp + 0x5c]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5eedd8: cmp edi, ebx
        if (R.zf) { pc = 0x5eee29; continue; } // 5eedda: je 0x5eee29
        pc = 0x5eeddc; continue;
      case 0x5eeddc:
        R.esi = (((R.ebp + 0x80) | 0)) | 0; // 5eeddc: lea esi, [ebp + 0x80]
        R.eax = (0xae2920) | 0; // 5eede2: mov eax, 0xae2920
        pc = 0x5eede7; continue;
      case 0x5eede7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eede7: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5eede9: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 5eedeb: cmp dl, byte ptr [esi]
        if (!R.zf) { pc = 0x5eee0b; continue; } // 5eeded: jne 0x5eee0b
        pc = 0x5eedef; continue;
      case 0x5eedef:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5eedef: test cl, cl
        if (R.zf) { pc = 0x5eee07; continue; } // 5eedf1: je 0x5eee07
        pc = 0x5eedf3; continue;
      case 0x5eedf3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eedf3: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5eedf6: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 5eedf8: cmp dl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x5eee0b; continue; } // 5eedfb: jne 0x5eee0b
        pc = 0x5eedfd; continue;
      case 0x5eedfd:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5eedfd: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5eee00: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5eee03: test cl, cl
        if (!R.zf) { pc = 0x5eede7; continue; } // 5eee05: jne 0x5eede7
        pc = 0x5eee07; continue;
      case 0x5eee07:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eee07: xor eax, eax
        pc = 0x5eee10; continue; // 5eee09: jmp 0x5eee10
      case 0x5eee0b:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5eee0b: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 5eee0d: sbb eax, -1
        pc = 0x5eee10; continue;
      case 0x5eee10:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5eee10: cmp eax, ebx
        if (!R.zf) { pc = 0x5eee1d; continue; } // 5eee12: jne 0x5eee1d
        pc = 0x5eee14; continue;
      case 0x5eee14:
        R.m.w16(((0xae291c) | 0) >>> 0, R.incdec(R.m.u16(((0xae291c) | 0) >>> 0), -1, 16)); // 5eee14: dec word ptr [0xae291c]
        pc = 0x5eee26; continue; // 5eee1b: jmp 0x5eee26
      case 0x5eee1d:
        R.push((R.edi >>> 0)); // 5eee1d: push edi
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 5eee1e: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5eee23: add esp, 4
        pc = 0x5eee26; continue;
      case 0x5eee26:
        R.m.w32(((R.ebp + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 5eee26: mov dword ptr [ebp + 0x5c], ebx
        pc = 0x5eee29; continue;
      case 0x5eee29:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5eee29: mov edi, dword ptr [esp + 0x214]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5eee30: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eee33: xor eax, eax
        R.edx = (((R.ebp + 0x80) | 0)) | 0; // 5eee35: lea edx, [ebp + 0x80]
        R.str('repne scasb'); // 5eee3b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5eee3d: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5eee3f: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 5eee41: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5eee43: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5eee45: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5eee47: shr ecx, 2
        R.str('rep movsd'); // 5eee4a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5eee4c: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5eee4e: and ecx, 3
        R.str('rep movsb'); // 5eee51: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.logic(R.m.u8(((R.ebp + 0xc) | 0) >>> 0) & 0x8, 8); // 5eee53: test byte ptr [ebp + 0xc], 8
        if (R.zf) { pc = 0x5eee81; continue; } // 5eee57: je 0x5eee81
        pc = 0x5eee59; continue;
      case 0x5eee59:
        R.ebx = (R.m.u32(((R.ebp + 0x54) | 0) >>> 0)) | 0; // 5eee59: mov ebx, dword ptr [ebp + 0x54]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5eee5c: test ebx, ebx
        if (R.zf) { pc = 0x5eee7f; continue; } // 5eee5e: je 0x5eee7f
        pc = 0x5eee60; continue;
      case 0x5eee60:
        R.edi = ((R.edx >>> 0)) | 0; // 5eee60: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5eee62: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eee65: xor eax, eax
        R.str('repne scasb'); // 5eee67: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5eee69: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5eee6b: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 5eee6d: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5eee6f: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 5eee71: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5eee73: shr ecx, 2
        R.str('rep movsd'); // 5eee76: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5eee78: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5eee7a: and ecx, 3
        R.str('rep movsb'); // 5eee7d: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x5eee7f; continue;
      case 0x5eee7f:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5eee7f: xor ebx, ebx
        pc = 0x5eee81; continue;
      case 0x5eee81:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5eee81: movsx eax, word ptr [0xb77c7a]
        R.edi = (R.pop()) | 0; // 5eee88: pop edi
        R.esi = (R.pop()) | 0; // 5eee89: pop esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5eee8a: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5eee8d: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 5eee90: mov ecx, dword ptr [eax + 0xb74c4c]
        R.sub(R.m.u32(((R.ecx + 0x12f545) | 0) >>> 0), (R.ebx >>> 0), 32); // 5eee96: cmp dword ptr [ecx + 0x12f545], ebx
        if (R.zf) { pc = 0x5eeeeb; continue; } // 5eee9c: je 0x5eeeeb
        pc = 0x5eee9e; continue;
      case 0x5eee9e:
        R.sub(R.m.u32(((R.esp + 0x210) | 0) >>> 0), (R.ebx >>> 0), 32); // 5eee9e: cmp dword ptr [esp + 0x210], ebx
        if (R.zf) { pc = 0x5eeeeb; continue; } // 5eeea5: je 0x5eeeeb
        pc = 0x5eeea7; continue;
      case 0x5eeea7:
        R.eax = (R.m.u32(((R.ebp + 0x4c) | 0) >>> 0)) | 0; // 5eeea7: mov eax, dword ptr [ebp + 0x4c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5eeeaa: cmp eax, ebx
        if (R.zf) { pc = 0x5eeecb; continue; } // 5eeeac: je 0x5eeecb
        pc = 0x5eeeae; continue;
      case 0x5eeeae:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5eeeae: mov edx, dword ptr [ebp + 0x14]
        R.push((R.eax >>> 0)); // 5eeeb1: push eax
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5eeeb2: mov eax, dword ptr [ebp + 0x10]
        R.push((R.edx >>> 0)); // 5eeeb5: push edx
        R.push((R.eax >>> 0)); // 5eeeb6: push eax
        R.call(0x5e3fd0, { n: 0, thisEcx: false, calleeClean: false }); // 5eeeb7: call 0x5e3fd0
        R.ecx = (R.m.u32(((R.ebp + 0x4c) | 0) >>> 0)) | 0; // 5eeebc: mov ecx, dword ptr [ebp + 0x4c]
        R.push((R.ecx >>> 0)); // 5eeebf: push ecx
        R.call(0x5e42b0, { n: 4, thisEcx: false, calleeClean: false }); // 5eeec0: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5eeec5: add esp, 0x10
        R.m.w32(((R.ebp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 5eeec8: mov dword ptr [ebp + 0x4c], ebx
        pc = 0x5eeecb; continue;
      case 0x5eeecb:
        R.push((R.ebx >>> 0)); // 5eeecb: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5eeecc: mov ecx, ebp
        R.call(0x5ee590, { n: 1, thisEcx: true, calleeClean: true }); // 5eeece: call 0x5ee590
        R.edx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5eeed3: mov edx, dword ptr [ebp + 0x1c]
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5eeed6: mov eax, dword ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5eeed9: mov ecx, dword ptr [ebp + 0x14]
        R.push((R.edx >>> 0)); // 5eeedc: push edx
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5eeedd: mov edx, dword ptr [ebp + 0x10]
        R.push((R.eax >>> 0)); // 5eeee0: push eax
        R.push((R.ecx >>> 0)); // 5eeee1: push ecx
        R.push((R.edx >>> 0)); // 5eeee2: push edx
        R.call(0x5e2eb0, { n: 4, thisEcx: false, calleeClean: false }); // 5eeee3: call 0x5e2eb0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5eeee8: add esp, 0x10
        pc = 0x5eeeeb; continue;
      case 0x5eeeeb:
        R.ebp = (R.pop()) | 0; // 5eeeeb: pop ebp
        R.ebx = (R.pop()) | 0; // 5eeeec: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5eeeed: add esp, 0x200
        return R.ret(2); // 5eeef3: ret 8
      default: throw new Error(`f_5eed50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
