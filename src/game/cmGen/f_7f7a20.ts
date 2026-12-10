// 0x7f7a20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7b1260=1tc, 7f6cd0=2c, 804670=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f7a20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f7a20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7f7a20:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7f7a20: mov edx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7f7a24: sub esp, 0x204
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7f7a2a: test edx, edx
        R.push((R.ebx >>> 0)); // 7f7a2c: push ebx
        R.push((R.esi >>> 0)); // 7f7a2d: push esi
        R.push((R.edi >>> 0)); // 7f7a2e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7f7a2f: mov edi, ecx
        if (!R.zf) { pc = 0x7f7a65; continue; } // 7f7a31: jne 0x7f7a65
        pc = 0x7f7a33; continue;
      case 0x7f7a33:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7f7a33: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7f7a37: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 7f7a3e: push eax
        R.push((R.ecx >>> 0)); // 7f7a3f: push ecx
        R.push((R.edx >>> 0)); // 7f7a40: push edx
        R.push((R.edx >>> 0)); // 7f7a41: push edx
        R.push(0xa7b094); // 7f7a42: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f7a47: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f7a4c: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7f7a4f: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7f7a53: lea eax, [esp + 0x110]
        R.push(0x31e); // 7f7a5a: push 0x31e
        R.push((R.edx >>> 0)); // 7f7a5f: push edx
        pc = 0x7f7b6e; continue; // 7f7a60: jmp 0x7f7b6e
      case 0x7f7a65:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7f7a65: mov esi, dword ptr [esp + 0x218]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7f7a6c: test esi, esi
        if (!R.zf) { pc = 0x7f7aba; continue; } // 7f7a6e: jne 0x7f7aba
        pc = 0x7f7a70; continue;
      case 0x7f7a70:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7f7a70: movsx eax, word ptr [0xb77c7a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7f7a77: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7f7a7a: shl ecx, 8
        R.esi = (R.m.u32(((R.ecx + 0xb74c26) | 0) >>> 0)) | 0; // 7f7a7d: mov esi, dword ptr [ecx + 0xb74c26]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7f7a83: test esi, esi
        if (!R.zf) { pc = 0x7f7aba; continue; } // 7f7a85: jne 0x7f7aba
        pc = 0x7f7a87; continue;
      case 0x7f7a87:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7f7a87: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7f7a8e: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 7f7a92: push edx
        R.push((R.eax >>> 0)); // 7f7a93: push eax
        R.push((R.esi >>> 0)); // 7f7a94: push esi
        R.push((R.esi >>> 0)); // 7f7a95: push esi
        R.push(0xa7b094); // 7f7a96: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f7a9b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f7aa0: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7f7aa3: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7f7aaa: lea edx, [esp + 0x10]
        R.push(0x328); // 7f7aae: push 0x328
        R.push((R.ecx >>> 0)); // 7f7ab3: push ecx
        R.push((R.edx >>> 0)); // 7f7ab4: push edx
        pc = 0x7f7b6f; continue; // 7f7ab5: jmp 0x7f7b6f
      case 0x7f7aba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f7aba: mov al, byte ptr [esi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((0xae2364) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f7abc: mov bl, byte ptr [0xae2364]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7f7ac2: sub al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 7f7ac4: add al, 0x10
        if (R.sf) { pc = 0x7f7b3f; continue; } // 7f7ac6: js 0x7f7b3f
        pc = 0x7f7ac8; continue;
      case 0x7f7ac8:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7f7ac8: cmp al, 0xf
        if (!R.cLE) { pc = 0x7f7b3f; continue; } // 7f7aca: jg 0x7f7b3f
        pc = 0x7f7acc; continue;
      case 0x7f7acc:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7f7acc: movsx eax, al
        R.ecx = (R.m.u32(((R.edi + R.eax * 4 + 0xc) | 0) >>> 0)) | 0; // 7f7acf: mov ecx, dword ptr [edi + eax*4 + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f7ad3: test ecx, ecx
        if (R.zf) { pc = 0x7f7ae9; continue; } // 7f7ad5: je 0x7f7ae9
        pc = 0x7f7ad7; continue;
      case 0x7f7ad7:
        R.push((R.edx >>> 0)); // 7f7ad7: push edx
        R.call(0x804670, { n: 1, thisEcx: true, calleeClean: true }); // 7f7ad8: call 0x804670
        R.edi = (R.pop()) | 0; // 7f7add: pop edi
        R.esi = (R.pop()) | 0; // 7f7ade: pop esi
        R.ebx = (R.pop()) | 0; // 7f7adf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7f7ae0: add esp, 0x204
        return R.ret(2); // 7f7ae6: ret 8
      case 0x7f7ae9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7f7ae9: xor bl, bl
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7f7aeb: mov byte ptr [esp + 0xc], bl
        pc = 0x7f7aef; continue;
      case 0x7f7aef:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7f7aef: mov ecx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7f7af3: push esi
        R.push((R.ecx >>> 0)); // 7f7af4: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 7f7af5: mov ecx, edi
        R.call(0x7f6cd0, { n: 2, thisEcx: false, calleeClean: true }); // 7f7af7: call 0x7f6cd0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f7afc: test eax, eax
        if (R.zf) { pc = 0x7f7b06; continue; } // 7f7afe: je 0x7f7b06
        pc = 0x7f7b00; continue;
      case 0x7f7b00:
        R.sub(R.m.u8(((R.eax + 0xa) | 0) >>> 0), 0x1, 8); // 7f7b00: cmp byte ptr [eax + 0xa], 1
        if (R.zf) { pc = 0x7f7b1f; continue; } // 7f7b04: je 0x7f7b1f
        pc = 0x7f7b06; continue;
      case 0x7f7b06:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7f7b06: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 7f7b08: cmp bl, 0xa
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7f7b0b: mov byte ptr [esp + 0xc], bl
        if (R.cL) { pc = 0x7f7aef; continue; } // 7f7b0f: jl 0x7f7aef
        pc = 0x7f7b11; continue;
      case 0x7f7b11:
        R.edi = (R.pop()) | 0; // 7f7b11: pop edi
        R.esi = (R.pop()) | 0; // 7f7b12: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f7b13: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7f7b15: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7f7b16: add esp, 0x204
        return R.ret(2); // 7f7b1c: ret 8
      case 0x7f7b1f:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7f7b1f: mov edx, dword ptr [esp + 0x214]
        R.ecx = ((R.eax >>> 0)) | 0; // 7f7b26: mov ecx, eax
        R.push((R.edx >>> 0)); // 7f7b28: push edx
        R.call(0x7b1260, { n: 1, thisEcx: true, calleeClean: true }); // 7f7b29: call 0x7b1260
        R.edi = (R.pop()) | 0; // 7f7b2e: pop edi
        R.esi = (R.pop()) | 0; // 7f7b2f: pop esi
        R.eax = (0x1) | 0; // 7f7b30: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7f7b35: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7f7b36: add esp, 0x204
        return R.ret(2); // 7f7b3c: ret 8
      case 0x7f7b3f:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7f7b3f: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7f7b46: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7f7b4a: push eax
        R.push((R.ecx >>> 0)); // 7f7b4b: push ecx
        R.push(0x0); // 7f7b4c: push 0
        R.push(0x0); // 7f7b4e: push 0
        R.push(0xa7b094); // 7f7b50: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f7b55: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f7b5a: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7f7b5d: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7f7b64: lea eax, [esp + 0x10]
        R.push(0x332); // 7f7b68: push 0x332
        R.push((R.edx >>> 0)); // 7f7b6d: push edx
        pc = 0x7f7b6e; continue;
      case 0x7f7b6e:
        R.push((R.eax >>> 0)); // 7f7b6e: push eax
        pc = 0x7f7b6f; continue;
      case 0x7f7b6f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7f7b6f: call 0x90d130
        R.push((R.eax >>> 0)); // 7f7b74: push eax
        R.push(0x9870e8); // 7f7b75: push 0x9870e8
        R.push(0xae24d0); // 7f7b7a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7f7b7f: call 0x944c9f
        R.push(0x0); // 7f7b84: push 0
        R.push(0xae24d0); // 7f7b86: push 0xae24d0
        R.push(0x9870e0); // 7f7b8b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7f7b90: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7f7b95: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7f7b98: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f7ba2: xor eax, eax
        R.edi = (R.pop()) | 0; // 7f7ba4: pop edi
        R.esi = (R.pop()) | 0; // 7f7ba5: pop esi
        R.ebx = (R.pop()) | 0; // 7f7ba6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7f7ba7: add esp, 0x204
        return R.ret(2); // 7f7bad: ret 8
      default: throw new Error(`f_7f7a20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
