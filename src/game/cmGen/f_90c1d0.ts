// 0x90c1d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 66f4d0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90c1d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90c1d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90c1d0:
        R.push((R.ecx >>> 0)); // 90c1d0: push ecx
        R.push((R.ebx >>> 0)); // 90c1d1: push ebx
        R.push((R.ebp >>> 0)); // 90c1d2: push ebp
        R.push((R.esi >>> 0)); // 90c1d3: push esi
        R.push((R.edi >>> 0)); // 90c1d4: push edi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 90c1d5: xor esi, esi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 90c1d7: mov byte ptr [esp + 0x13], 1
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 90c1dc: call 0x66f4d0
        R.sub((R.eax >>> 0), 0xa, 32); // 90c1e1: cmp eax, 0xa
        if (!R.zf) { pc = 0x90c1eb; continue; } // 90c1e4: jne 0x90c1eb
        pc = 0x90c1e6; continue;
      case 0x90c1e6:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 90c1e6: mov byte ptr [esp + 0x13], 0
        pc = 0x90c1eb; continue;
      case 0x90c1eb:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90c1eb: mov ebp, dword ptr [esp + 0x18]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 90c1ef: test ebp, ebp
        if (!R.zf) { pc = 0x90c201; continue; } // 90c1f1: jne 0x90c201
        pc = 0x90c1f3; continue;
      case 0x90c1f3:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90c1f3: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.pop()) | 0; // 90c1f7: pop edi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 90c1f8: neg eax
        R.esi = (R.pop()) | 0; // 90c1fa: pop esi
        R.ebp = (R.pop()) | 0; // 90c1fb: pop ebp
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 90c1fc: sbb eax, eax
        R.ebx = (R.pop()) | 0; // 90c1fe: pop ebx
        R.ecx = (R.pop()) | 0; // 90c1ff: pop ecx
        return R.ret(0); // 90c200: ret 
      case 0x90c201:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90c201: mov edi, dword ptr [esp + 0x1c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 90c205: test edi, edi
        if (!R.zf) { pc = 0x90c214; continue; } // 90c207: jne 0x90c214
        pc = 0x90c209; continue;
      case 0x90c209:
        R.edi = (R.pop()) | 0; // 90c209: pop edi
        R.esi = (R.pop()) | 0; // 90c20a: pop esi
        R.ebp = (R.pop()) | 0; // 90c20b: pop ebp
        R.eax = (0x1) | 0; // 90c20c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 90c211: pop ebx
        R.ecx = (R.pop()) | 0; // 90c212: pop ecx
        return R.ret(0); // 90c213: ret 
      case 0x90c214:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 90c214: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x90c297; continue; } // 90c218: je 0x90c297
        pc = 0x90c21a; continue;
      case 0x90c21a:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 90c21a: mov ebx, dword ptr [esp + 0x24]
        R.edx = ((R.ebp >>> 0)) | 0; // 90c21e: mov edx, ebp
        R.edi = (R.sub((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 90c220: sub edi, ebp
        pc = 0x90c222; continue;
      case 0x90c222:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c222: mov al, byte ptr [edi + edx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90c225: test al, al
        if (R.zf) { pc = 0x90c297; continue; } // 90c227: je 0x90c297
        pc = 0x90c229; continue;
      case 0x90c229:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c229: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 90c22d: test cl, cl
        if (R.zf) { pc = 0x90c24e; continue; } // 90c22f: je 0x90c24e
        pc = 0x90c231; continue;
      case 0x90c231:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 90c231: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 90c233: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c238: mov cl, byte ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.eax * 2 + 0xaa2154) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c23a: mov al, byte ptr [eax + eax*2 + 0xaa2154]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ecx * 2 + 0xaa2154) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c241: mov cl, byte ptr [ecx + ecx*2 + 0xaa2154]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90c248: mov byte ptr [esp + 0x18], cl
        pc = 0x90c254; continue; // 90c24c: jmp 0x90c254
      case 0x90c24e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c24e: mov cl, byte ptr [edx]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90c250: mov byte ptr [esp + 0x18], cl
        pc = 0x90c254; continue;
      case 0x90c254:
        R.sub(R.m.u32(((R.esp + 0x20) | 0) >>> 0), 0x0, 32); // 90c254: cmp dword ptr [esp + 0x20], 0
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90c259: mov byte ptr [esp + 0x24], al
        if (!R.zf) { pc = 0x90c27f; continue; } // 90c25d: jne 0x90c27f
        pc = 0x90c25f; continue;
      case 0x90c25f:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90c25f: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 90c263: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.eax * 2 + 0xaa2156) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c268: mov cl, byte ptr [eax + eax*2 + 0xaa2156]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 90c26f: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 90c273: and eax, 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.eax * 2 + 0xaa2156) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c278: mov al, byte ptr [eax + eax*2 + 0xaa2156]
        pc = 0x90c27f; continue;
      case 0x90c27f:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 90c27f: cmp cl, al
        if (!R.zf) { pc = 0x90c2b0; continue; } // 90c281: jne 0x90c2b0
        pc = 0x90c283; continue;
      case 0x90c283:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 90c283: test ebx, ebx
        if (R.cBE) { pc = 0x90c28e; continue; } // 90c285: jbe 0x90c28e
        pc = 0x90c287; continue;
      case 0x90c287:
        R.eax = (((R.ebx + -0x1) | 0)) | 0; // 90c287: lea eax, [ebx - 1]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 90c28a: cmp esi, eax
        if (R.zf) { pc = 0x90c2a8; continue; } // 90c28c: je 0x90c2a8
        pc = 0x90c28e; continue;
      case 0x90c28e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c28e: mov al, byte ptr [edx + 1]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 90c291: inc esi
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 90c292: inc edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90c293: test al, al
        if (!R.zf) { pc = 0x90c222; continue; } // 90c295: jne 0x90c222
        pc = 0x90c297; continue;
      case 0x90c297:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90c297: mov al, byte ptr [esi + ebp]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90c29a: test al, al
        if (!R.zf) { pc = 0x90c2bb; continue; } // 90c29c: jne 0x90c2bb
        pc = 0x90c29e; continue;
      case 0x90c29e:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90c29e: mov ecx, dword ptr [esp + 0x1c]
        R.sub(R.m.u8(((R.esi + R.ecx) | 0) >>> 0), 0x0, 8); // 90c2a2: cmp byte ptr [esi + ecx], 0
        if (!R.zf) { pc = 0x90c2bb; continue; } // 90c2a6: jne 0x90c2bb
        pc = 0x90c2a8; continue;
      case 0x90c2a8:
        R.edi = (R.pop()) | 0; // 90c2a8: pop edi
        R.esi = (R.pop()) | 0; // 90c2a9: pop esi
        R.ebp = (R.pop()) | 0; // 90c2aa: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90c2ab: xor eax, eax
        R.ebx = (R.pop()) | 0; // 90c2ad: pop ebx
        R.ecx = (R.pop()) | 0; // 90c2ae: pop ecx
        return R.ret(0); // 90c2af: ret 
      case 0x90c2b0:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 90c2b0: sbb eax, eax
        R.edi = (R.pop()) | 0; // 90c2b2: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 90c2b3: and al, 0xfe
        R.esi = (R.pop()) | 0; // 90c2b5: pop esi
        R.ebp = (R.pop()) | 0; // 90c2b6: pop ebp
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90c2b7: inc eax
        R.ebx = (R.pop()) | 0; // 90c2b8: pop ebx
        R.ecx = (R.pop()) | 0; // 90c2b9: pop ecx
        return R.ret(0); // 90c2ba: ret 
      case 0x90c2bb:
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90c2bb: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 90c2bd: sbb eax, eax
        R.edi = (R.pop()) | 0; // 90c2bf: pop edi
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 90c2c0: and eax, 2
        R.esi = (R.pop()) | 0; // 90c2c3: pop esi
        R.ebp = (R.pop()) | 0; // 90c2c4: pop ebp
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 90c2c5: dec eax
        R.ebx = (R.pop()) | 0; // 90c2c6: pop ebx
        R.ecx = (R.pop()) | 0; // 90c2c7: pop ecx
        return R.ret(0); // 90c2c8: ret 
      default: throw new Error(`f_90c1d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
