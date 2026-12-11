// 0x6c41b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c41b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c41b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c41b0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c41b0: mov dl, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6c41b4: push ebx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c41b5: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c41b7: sete al
        R.push((R.esi >>> 0)); // 6c41ba: push esi
        R.push((R.edi >>> 0)); // 6c41bb: push edi
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c41bc: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c41be: mov dl, byte ptr [esp + 0x18]
        if (!R.zf) { pc = 0x6c41d1; continue; } // 6c41c2: jne 0x6c41d1
        pc = 0x6c41c4; continue;
      case 0x6c41c4:
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6c41c4: cmp dl, 8
        if (R.cLE) { pc = 0x6c41de; continue; } // 6c41c7: jle 0x6c41de
        pc = 0x6c41c9; continue;
      case 0x6c41c9:
        R.edi = (R.pop()) | 0; // 6c41c9: pop edi
        R.esi = (R.pop()) | 0; // 6c41ca: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c41cb: xor al, al
        R.ebx = (R.pop()) | 0; // 6c41cd: pop ebx
        return R.ret(3); // 6c41ce: ret 0xc
      case 0x6c41d1:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 6c41d1: cmp dl, 3
        if (!R.cL) { pc = 0x6c41de; continue; } // 6c41d4: jge 0x6c41de
        pc = 0x6c41d6; continue;
      case 0x6c41d6:
        R.edi = (R.pop()) | 0; // 6c41d6: pop edi
        R.esi = (R.pop()) | 0; // 6c41d7: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c41d8: xor al, al
        R.ebx = (R.pop()) | 0; // 6c41da: pop ebx
        return R.ret(3); // 6c41db: ret 0xc
      case 0x6c41de:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c41de: movsx edx, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c41e1: mov bl, byte ptr [esp + 0x14]
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c41e5: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c41ec: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c41ee: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c41f1: sub eax, edx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6c41f3: xor edi, edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c41f5: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c41f8: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c41ff; continue;
      case 0x6c41ff:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c41ff: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4202: test al, al
        if (R.cL) { pc = 0x6c426d; continue; } // 6c4204: jl 0x6c426d
        pc = 0x6c4206; continue;
      case 0x6c4206:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6c4206: cmp bl, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6c421c; continue; } // 6c420c: jne 0x6c421c
        pc = 0x6c420e; continue;
      case 0x6c420e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c420e: mov cl, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4212: mov al, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6c4218: cmp cl, al
        if (R.zf) { pc = 0x6c41d6; continue; } // 6c421a: je 0x6c41d6
        pc = 0x6c421c; continue;
      case 0x6c421c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c421c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c421e: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c4223: cmp ax, 1
        if (R.zf) { pc = 0x6c426d; continue; } // 6c4227: je 0x6c426d
        pc = 0x6c4229; continue;
      case 0x6c4229:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4229: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c422d: cmp al, 1
        if (!R.zf) { pc = 0x6c4241; continue; } // 6c422f: jne 0x6c4241
        pc = 0x6c4231; continue;
      case 0x6c4231:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4231: mov dl, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4235: mov al, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6c423b: cmp dl, al
        if (!R.cLE) { pc = 0x6c4253; continue; } // 6c423d: jg 0x6c4253
        pc = 0x6c423f; continue;
      case 0x6c423f:
        pc = 0x6c426d; continue; // 6c423f: jmp 0x6c426d
      case 0x6c4241:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4241: test al, al
        if (!R.zf) { pc = 0x6c426d; continue; } // 6c4243: jne 0x6c426d
        pc = 0x6c4245; continue;
      case 0x6c4245:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4245: mov al, byte ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4249: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6c424f: cmp al, cl
        if (!R.cL) { pc = 0x6c426d; continue; } // 6c4251: jge 0x6c426d
        pc = 0x6c4253; continue;
      case 0x6c4253:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4253: movsx eax, byte ptr [esi + 0x102]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c425a: movsx ecx, bl
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 6c425d: lea edx, [ecx + 1]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6c4260: cmp edx, eax
        if (R.cLE) { pc = 0x6c426d; continue; } // 6c4262: jle 0x6c426d
        pc = 0x6c4264; continue;
      case 0x6c4264:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6c4264: dec ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c4265: cmp ecx, eax
        if (R.cL) { pc = 0x6c41d6; continue; } // 6c4267: jl 0x6c41d6
        pc = 0x6c426d; continue;
      case 0x6c426d:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6c426d: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c426e: add esi, 0x1be
        R.sub((R.edi >>> 0), 0x14, 32); // 6c4274: cmp edi, 0x14
        if (R.cL) { pc = 0x6c41ff; continue; } // 6c4277: jl 0x6c41ff
        pc = 0x6c4279; continue;
      case 0x6c4279:
        R.edi = (R.pop()) | 0; // 6c4279: pop edi
        R.esi = (R.pop()) | 0; // 6c427a: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6c427b: mov al, 1
        R.ebx = (R.pop()) | 0; // 6c427d: pop ebx
        return R.ret(3); // 6c427e: ret 0xc
      default: throw new Error(`f_6c41b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
