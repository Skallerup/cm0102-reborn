// 0x5c5310 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 68d020=0t, 68d0d0=2tc, 68d1f0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c5310(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c5310;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c5310:
        R.eax = (0) | 0; // 5c5310: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5c5316: push -1
        R.push(0x95a029); // 5c5318: push 0x95a029
        R.push((R.eax >>> 0)); // 5c531d: push eax
        /* fs */ // 5c531e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2e8, 32)) | 0; // 5c5325: sub esp, 0x2e8
        R.push((R.ebx >>> 0)); // 5c532b: push ebx
        R.push((R.esi >>> 0)); // 5c532c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c532d: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x34d0) | 0) >>> 0)) | 0; // 5c532f: mov eax, dword ptr [esi + 0x34d0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5335: test eax, eax
        if (!R.zf) { pc = 0x5c53e8; continue; } // 5c5337: jne 0x5c53e8
        pc = 0x5c533d; continue;
      case 0x5c533d:
        R.push(0xe); // 5c533d: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c533f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c5344: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5c5347: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c534b: test eax, eax
        R.m.w32(((R.esp + 0x2f8) | 0) >>> 0, 0x0); // 5c534d: mov dword ptr [esp + 0x2f8], 0
        if (R.zf) { pc = 0x5c5363; continue; } // 5c5358: je 0x5c5363
        pc = 0x5c535a; continue;
      case 0x5c535a:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c535a: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c535c: call 0x68d020
        pc = 0x5c5365; continue; // 5c5361: jmp 0x5c5365
      case 0x5c5363:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c5363: xor eax, eax
        pc = 0x5c5365; continue;
      case 0x5c5365:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5365: test eax, eax
        R.m.w32(((R.esp + 0x2f8) | 0) >>> 0, 0xffffffff); // 5c5367: mov dword ptr [esp + 0x2f8], 0xffffffff
        R.m.w32(((R.esi + 0x34d0) | 0) >>> 0, (R.eax >>> 0)); // 5c5372: mov dword ptr [esi + 0x34d0], eax
        if (!R.zf) { pc = 0x5c53e8; continue; } // 5c5378: jne 0x5c53e8
        pc = 0x5c537a; continue;
      case 0x5c537a:
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 5c537a: lea eax, [esp + 0xf0]
        R.ecx = (((R.esp + 0x1f0) | 0)) | 0; // 5c5381: lea ecx, [esp + 0x1f0]
        R.push((R.eax >>> 0)); // 5c5388: push eax
        R.push((R.ecx >>> 0)); // 5c5389: push ecx
        R.push(0x0); // 5c538a: push 0
        R.push(0x0); // 5c538c: push 0
        R.push(0x9cd0a0); // 5c538e: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c5393: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c5398: add esp, 0x14
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 5c539b: lea edx, [esp + 0xf0]
        R.eax = (((R.esp + 0x1f0) | 0)) | 0; // 5c53a2: lea eax, [esp + 0x1f0]
        R.push(0x944); // 5c53a9: push 0x944
        R.push((R.edx >>> 0)); // 5c53ae: push edx
        R.push((R.eax >>> 0)); // 5c53af: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c53b0: call 0x90d130
        R.push((R.eax >>> 0)); // 5c53b5: push eax
        R.push(0x9870e8); // 5c53b6: push 0x9870e8
        R.push(0xae24d0); // 5c53bb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c53c0: call 0x944c9f
        R.push(0x0); // 5c53c5: push 0
        R.push(0xae24d0); // 5c53c7: push 0xae24d0
        R.push(0x9870e0); // 5c53cc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c53d1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c53d6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c53d9: mov dword ptr [0xb67a34], 0
        pc = 0x5c5550; continue; // 5c53e3: jmp 0x5c5550
      case 0x5c53e8:
        R.ecx = (((R.esp + 0x300) | 0)) | 0; // 5c53e8: lea ecx, [esp + 0x300]
        R.push((R.ecx >>> 0)); // 5c53ef: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x34d0) | 0) >>> 0)) | 0; // 5c53f0: mov ecx, dword ptr [esi + 0x34d0]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5c53f6: call 0x68d1f0
        R.ecx = (R.m.u32(((R.esi + 0x34d0) | 0) >>> 0)) | 0; // 5c53fb: mov ecx, dword ptr [esi + 0x34d0]
        R.edx = (((R.esp + 0x300) | 0)) | 0; // 5c5401: lea edx, [esp + 0x300]
        R.push(0x4); // 5c5408: push 4
        R.push((R.edx >>> 0)); // 5c540a: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c540b: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c5410: mov eax, dword ptr [esp + 0x300]
        R.ebx = (0x1) | 0; // 5c5417: mov ebx, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5c541c: mov cl, bl
        R.sub(R.m.u16(((R.eax + 0x13) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5c541e: cmp word ptr [eax + 0x13], bx
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c5422: mov byte ptr [esp + 0xb], cl
        if (R.cLE) { pc = 0x5c5550; continue; } // 5c5426: jle 0x5c5550
        pc = 0x5c542c; continue;
      case 0x5c542c:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c542c: movsx esi, cl
        R.ecx = (R.m.u32(((R.eax + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c542f: mov ecx, dword ptr [eax + esi*4 + 0x15]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c5433: test ecx, ecx
        if (R.zf) { pc = 0x5c5538; continue; } // 5c5435: je 0x5c5538
        pc = 0x5c543b; continue;
      case 0x5c543b:
        R.sub(R.m.u8(((R.esi + R.eax + 0x25) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5c543b: cmp byte ptr [esi + eax + 0x25], bl
        if (!R.zf) { pc = 0x5c5538; continue; } // 5c543f: jne 0x5c5538
        pc = 0x5c5445; continue;
      case 0x5c5445:
        R.push((R.ecx >>> 0)); // 5c5445: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c5446: mov ecx, dword ptr [0xb7431c]
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 5c544c: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5451: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c5453: mov eax, dword ptr [esp + 0x300]
        if (R.zf) { pc = 0x5c5538; continue; } // 5c545a: je 0x5c5538
        pc = 0x5c5460; continue;
      case 0x5c5460:
        R.push(0x0); // 5c5460: push 0
        R.push(0x9); // 5c5462: push 9
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c5464: lea ecx, [esp + 0x18]
        R.m.w8(((R.esi + R.eax + 0x25) | 0) >>> 0, 0x2); // 5c5468: mov byte ptr [esi + eax + 0x25], 2
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5c546d: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c5472: mov ecx, dword ptr [esp + 0x300]
        R.m.w32(((R.esp + 0x2f8) | 0) >>> 0, (R.ebx >>> 0)); // 5c5479: mov dword ptr [esp + 0x2f8], ebx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c5480: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c5482: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c5486: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 5c5488: push eax
        R.push(0x0); // 5c5489: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c548b: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c5490: mov ecx, dword ptr [esp + 0x300]
        R.edx = (R.m.u32(((R.ecx + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c5497: mov edx, dword ptr [ecx + esi*4 + 0x15]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c549b: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c549f: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 5c54a1: push eax
        R.push((R.ebx >>> 0)); // 5c54a2: push ebx
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c54a3: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c54a8: mov ecx, dword ptr [esp + 0x300]
        R.edx = (((R.m.u8(((R.ecx + 0x64) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c54af: movsx edx, byte ptr [ecx + 0x64]
        R.push((R.edx >>> 0)); // 5c54b3: push edx
        R.push(0x2); // 5c54b4: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c54b6: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c54ba: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c54bf: mov eax, dword ptr [esp + 0x300]
        R.ecx = (((R.m.u8(((R.esi + R.eax + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c54c6: movsx ecx, byte ptr [esi + eax + 0x25]
        R.push((R.ecx >>> 0)); // 5c54cb: push ecx
        R.push(0x3); // 5c54cc: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c54ce: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c54d2: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c54d7: mov edx, dword ptr [esp + 0x300]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c54de: lea ecx, [esp + 0x10]
        R.eax = (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c54e2: movsx eax, word ptr [edx + 4]
        R.push((R.eax >>> 0)); // 5c54e6: push eax
        R.push(0x5); // 5c54e7: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c54e9: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c54ee: mov ecx, dword ptr [esp + 0x300]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c54f5: mov ax, word ptr [ecx + 6]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c54f9: lea ecx, [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5c54fd: and eax, 0xffff
        R.push((R.eax >>> 0)); // 5c5502: push eax
        R.push(0x6); // 5c5503: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5505: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c550a: mov edx, dword ptr [esp + 0x300]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c5511: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c5515: mov eax, dword ptr [edx + esi*4 + 0x15]
        R.push((R.eax >>> 0)); // 5c5519: push eax
        R.push((R.ecx >>> 0)); // 5c551a: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c551b: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5c5521: call 0x7861e0
        R.eax = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 5c5526: mov eax, dword ptr [esp + 0x300]
        R.m.w32(((R.esp + 0x2f8) | 0) >>> 0, 0xffffffff); // 5c552d: mov dword ptr [esp + 0x2f8], 0xffffffff
        pc = 0x5c5538; continue;
      case 0x5c5538:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5538: mov cl, byte ptr [esp + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c553c: inc cl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c553e: movsx dx, cl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x13) | 0) >>> 0), 16); // 5c5542: cmp dx, word ptr [eax + 0x13]
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c5546: mov byte ptr [esp + 0xb], cl
        if (R.cL) { pc = 0x5c542c; continue; } // 5c554a: jl 0x5c542c
        pc = 0x5c5550; continue;
      case 0x5c5550:
        R.ecx = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 5c5550: mov ecx, dword ptr [esp + 0x2f0]
        R.esi = (R.pop()) | 0; // 5c5557: pop esi
        R.ebx = (R.pop()) | 0; // 5c5558: pop ebx
        /* fs */ // 5c5559: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2f4, 32)) | 0; // 5c5560: add esp, 0x2f4
        return R.ret(1); // 5c5566: ret 4
      default: throw new Error(`f_5c5310: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
