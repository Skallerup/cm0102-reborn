// 0x76f1a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 68d1b0=0t, 76d560=2c, 77bbe0=2tc, 785790=2tc, 785d40=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76f1a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76f1a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76f1a0:
        R.push(0xffffffff); // 76f1a0: push -1
        R.push(0x95de1b); // 76f1a2: push 0x95de1b
        R.eax = (0) | 0; // 76f1a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76f1ad: push eax
        /* fs */ // 76f1ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe4, 32)) | 0; // 76f1b5: sub esp, 0xe4
        R.push((R.ebx >>> 0)); // 76f1bb: push ebx
        R.push((R.ebp >>> 0)); // 76f1bc: push ebp
        R.push((R.esi >>> 0)); // 76f1bd: push esi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 76f1be: xor ebp, ebp
        R.push((R.edi >>> 0)); // 76f1c0: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 76f1c1: mov dword ptr [esp + 0x10], ecx
        R.push((R.ebp >>> 0)); // 76f1c5: push ebp
        R.push(0x1e); // 76f1c6: push 0x1e
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 76f1c8: lea ecx, [esp + 0x1c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 76f1cc: xor esi, esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 76f1ce: xor ebx, ebx
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 76f1d0: call 0x77bbe0
        R.edi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 76f1d5: mov edi, dword ptr [esp + 0x10c]
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, (R.ebp >>> 0)); // 76f1dc: mov dword ptr [esp + 0xfc], ebp
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 76f1e3: mov eax, dword ptr [edi + 0x14]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 76f1e6: cmp eax, ebp
        if (R.zf) { pc = 0x76f23d; continue; } // 76f1e8: je 0x76f23d
        pc = 0x76f1ea; continue;
      case 0x76f1ea:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76f1ea: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 76f1ec: mov ecx, dword ptr [0x9cf79c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76f1f2: cmp eax, ecx
        if (R.zf) { pc = 0x76f236; continue; } // 76f1f4: je 0x76f236
        pc = 0x76f1f6; continue;
      case 0x76f1f6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a0) | 0) >>> 0), 32); // 76f1f6: cmp eax, dword ptr [0x9cf7a0]
        if (R.zf) { pc = 0x76f236; continue; } // 76f1fc: je 0x76f236
        pc = 0x76f1fe; continue;
      case 0x76f1fe:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 76f1fe: cmp eax, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x76f236; continue; } // 76f204: je 0x76f236
        pc = 0x76f206; continue;
      case 0x76f206:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 76f206: cmp eax, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 0x76f236; continue; } // 76f20c: je 0x76f236
        pc = 0x76f20e; continue;
      case 0x76f20e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 76f20e: cmp eax, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x76f236; continue; } // 76f214: je 0x76f236
        pc = 0x76f216; continue;
      case 0x76f216:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 76f216: cmp eax, dword ptr [0x9cf790]
        if (R.zf) { pc = 0x76f236; continue; } // 76f21c: je 0x76f236
        pc = 0x76f21e; continue;
      case 0x76f21e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 76f21e: cmp eax, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 0x76f236; continue; } // 76f224: je 0x76f236
        pc = 0x76f226; continue;
      case 0x76f226:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf78c) | 0) >>> 0), 32); // 76f226: cmp eax, dword ptr [0x9cf78c]
        if (R.zf) { pc = 0x76f236; continue; } // 76f22c: je 0x76f236
        pc = 0x76f22e; continue;
      case 0x76f22e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 76f22e: cmp eax, dword ptr [0x9cf964]
        if (!R.zf) { pc = 0x76f23d; continue; } // 76f234: jne 0x76f23d
        pc = 0x76f236; continue;
      case 0x76f236:
        R.ebp = (0x1) | 0; // 76f236: mov ebp, 1
        pc = 0x76f254; continue; // 76f23b: jmp 0x76f254
      case 0x76f23d:
        R.eax = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 76f23d: mov eax, dword ptr [esp + 0x104]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76f244: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 76f248: push edi
        R.push((R.eax >>> 0)); // 76f249: push eax
        R.call(0x76d560, { n: 2, thisEcx: false, calleeClean: true }); // 76f24a: call 0x76d560
        R.esi = ((R.eax >>> 0)) | 0; // 76f24f: mov esi, eax
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76f251: mov bx, word ptr [esi]
        pc = 0x76f254; continue;
      case 0x76f254:
        R.ecx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 76f254: mov ecx, dword ptr [esp + 0x104]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76f25b: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 76f25d: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 76f261: push edx
        R.push(0x0); // 76f262: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f264: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 76f269: mov eax, dword ptr [esp + 0x108]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 76f270: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 76f274: push eax
        R.push(0x1); // 76f275: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f277: call 0x785790
        R.push(0x0); // 76f27c: push 0
        R.push(0x2); // 76f27e: push 2
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 76f280: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f284: call 0x785790
        R.push((R.ebp >>> 0)); // 76f289: push ebp
        R.push(0x3); // 76f28a: push 3
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 76f28c: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f290: call 0x785790
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 76f295: movsx ecx, bx
        R.push((R.ecx >>> 0)); // 76f298: push ecx
        R.push(0x4); // 76f299: push 4
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 76f29b: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f29f: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 76f2a4: mov edx, dword ptr [edi + 0x14]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 76f2a7: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76f2ab: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 76f2ad: push eax
        R.push(0x5); // 76f2ae: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f2b0: call 0x785790
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 76f2b5: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76f2b7: mov cx, word ptr [edi + 0x2a]
        R.push((R.ecx >>> 0)); // 76f2bb: push ecx
        R.push(0x6); // 76f2bc: push 6
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 76f2be: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f2c2: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 76f2c7: xor edx, edx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 76f2c9: lea ecx, [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76f2cd: mov dx, word ptr [edi + 0x28]
        R.push((R.edx >>> 0)); // 76f2d1: push edx
        R.push(0x7); // 76f2d2: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f2d4: call 0x785790
        R.sub(((R.ebx >>> 0) & 0xffff), 0x4, 16); // 76f2d9: cmp bx, 4
        if (!R.cL) { pc = 0x76f318; continue; } // 76f2dd: jge 0x76f318
        pc = 0x76f2df; continue;
      case 0x76f2df:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76f2df: test esi, esi
        if (R.zf) { pc = 0x76f318; continue; } // 76f2e1: je 0x76f318
        pc = 0x76f2e3; continue;
      case 0x76f2e3:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 76f2e3: test ebp, ebp
        if (!R.zf) { pc = 0x76f318; continue; } // 76f2e5: jne 0x76f318
        pc = 0x76f2e7; continue;
      case 0x76f2e7:
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 76f2e7: mov eax, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 76f2ea: mov ecx, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 76f2ec: mov bl, 8
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 76f2ee: mov dword ptr [esi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76f2f1: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f2f6: test eax, eax
        if (R.zf) { pc = 0x76f318; continue; } // 76f2f8: je 0x76f318
        pc = 0x76f2fa; continue;
      case 0x76f2fa:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76f2fa: mov edx, dword ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 76f2fc: mov cl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76f2fe: inc bl
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 76f300: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 76f302: push eax
        R.push((R.ecx >>> 0)); // 76f303: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 76f304: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 76f308: call 0x785790
        R.ecx = ((R.esi >>> 0)) | 0; // 76f30d: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76f30f: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f314: test eax, eax
        if (!R.zf) { pc = 0x76f2fa; continue; } // 76f316: jne 0x76f2fa
        pc = 0x76f318; continue;
      case 0x76f318:
        R.ecx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 76f318: mov ecx, dword ptr [esp + 0x104]
        R.edi = (R.pop()) | 0; // 76f31f: pop edi
        R.esi = (R.pop()) | 0; // 76f320: pop esi
        R.ebp = (R.pop()) | 0; // 76f321: pop ebp
        R.eax = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 76f322: mov eax, dword ptr [ecx + 0xcf]
        R.ebx = (R.pop()) | 0; // 76f328: pop ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76f329: test eax, eax
        R.push(0x0); // 76f32b: push 0
        if (!R.zf) { pc = 0x76f341; continue; } // 76f32d: jne 0x76f341
        pc = 0x76f32f; continue;
      case 0x76f32f:
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76f32f: mov edx, dword ptr [ecx + 0x53]
        R.push((R.edx >>> 0)); // 76f332: push edx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 76f333: call 0x53b3d0
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 76f338: mov eax, dword ptr [eax + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76f33e: add esp, 4
        pc = 0x76f341; continue;
      case 0x76f341:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 76f341: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 76f345: push eax
        R.push((R.ecx >>> 0)); // 76f346: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 76f347: mov ecx, dword ptr [0xb7431c]
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 76f34d: call 0x785d40
        R.ecx = (R.m.u32(((R.esp + 0xe4) | 0) >>> 0)) | 0; // 76f352: mov ecx, dword ptr [esp + 0xe4]
        /* fs */ // 76f359: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf0, 32)) | 0; // 76f360: add esp, 0xf0
        return R.ret(3); // 76f366: ret 0xc
      default: throw new Error(`f_76f1a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
