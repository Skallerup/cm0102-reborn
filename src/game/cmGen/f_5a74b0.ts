// 0x5a74b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf5f0=2tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a74b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a74b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a74b0:
        R.eax = (0) | 0; // 5a74b0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5a74b6: push -1
        R.push(0x9593eb); // 5a74b8: push 0x9593eb
        R.push((R.eax >>> 0)); // 5a74bd: push eax
        /* fs */ // 5a74be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 5a74c5: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 5a74cb: push ebx
        R.push((R.ebp >>> 0)); // 5a74cc: push ebp
        R.push((R.esi >>> 0)); // 5a74cd: push esi
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 5a74ce: mov esi, dword ptr [esp + 0xfc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5a74d5: xor bl, bl
        R.push((R.edi >>> 0)); // 5a74d7: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5a74d8: test esi, esi
        if (R.zf) { pc = 0x5a76c1; continue; } // 5a74da: je 0x5a76c1
        pc = 0x5a74e0; continue;
      case 0x5a74e0:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a74e0: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5a74e6: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5a74e7: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a74ec: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5a74ee: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5a76c1; continue; } // 5a74f3: je 0x5a76c1
        pc = 0x5a74f9; continue;
      case 0x5a74f9:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5a74f9: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5a74fc: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5a7502: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a7504: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5a7507: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5a750a: add ecx, eax
        R.ebp = (((R.edx + R.ecx * 4) | 0)) | 0; // 5a750c: lea ebp, [edx + ecx*4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5a750f: test ebp, ebp
        if (R.zf) { pc = 0x5a76c1; continue; } // 5a7511: je 0x5a76c1
        pc = 0x5a7517; continue;
      case 0x5a7517:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a7517: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 5a751d: push ebp
        R.push((R.esi >>> 0)); // 5a751e: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5a751f: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 5a7524: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5a7526: test edi, edi
        if (R.zf) { pc = 0x5a76c1; continue; } // 5a7528: je 0x5a76c1
        pc = 0x5a752e; continue;
      case 0x5a752e:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5a752e: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a7531: test eax, eax
        if (R.zf) { pc = 0x5a7549; continue; } // 5a7533: je 0x5a7549
        pc = 0x5a7535; continue;
      case 0x5a7535:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5a7535: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 5a753b: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 5a753c: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a7541: test eax, eax
        if (R.zf) { pc = 0x5a76c1; continue; } // 5a7543: je 0x5a76c1
        pc = 0x5a7549; continue;
      case 0x5a7549:
        R.push(0x0); // 5a7549: push 0
        R.push(0xbc6); // 5a754b: push 0xbc6
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a7550: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5a7554: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a7559: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a755b: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5a755f: push eax
        R.push(0x0); // 5a7560: push 0
        R.m.w32(((R.esp + 0x100) | 0) >>> 0, 0x0); // 5a7562: mov dword ptr [esp + 0x100], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a756d: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5a7572: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 5a7575: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a7578: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5a757c: push edx
        R.push(0x1); // 5a757d: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a757f: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5a7584: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 5a7587: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 5a758a: push ecx
        R.push(0x2); // 5a758b: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a758d: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a7591: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5a7596: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a7599: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 5a759d: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 5a75a0: push eax
        R.push(0x3); // 5a75a1: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a75a3: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x104) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a75a8: movsx ecx, byte ptr [esp + 0x104]
        R.push((R.ecx >>> 0)); // 5a75b0: push ecx
        R.push(0x4); // 5a75b1: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a75b3: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a75b7: call 0x785790
        R.edx = (((R.m.u8(((R.esp + 0x108) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a75bc: movsx edx, byte ptr [esp + 0x108]
        R.push((R.edx >>> 0)); // 5a75c4: push edx
        R.push(0x5); // 5a75c5: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a75c7: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a75cb: call 0x785790
        R.push(0x2); // 5a75d0: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a75d2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a75d7: add esp, 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a75da: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5a75de: push eax
        R.push(0x6); // 5a75df: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a75e1: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a75e6: movsx ecx, byte ptr [esi + 0x5d]
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a75ea: movsx edx, byte ptr [esi + 0x5b]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5a75ee: add ecx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a75f0: xor eax, eax
        R.sub((R.ecx >>> 0), 0xc, 32); // 5a75f2: cmp ecx, 0xc
        if (!R.cL) { pc = 0x5a760d; continue; } // 5a75f5: jge 0x5a760d
        pc = 0x5a75f7; continue;
      case 0x5a75f7:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0x6, 8); // 5a75f7: cmp byte ptr [esi + 0x59], 6
        if (!R.cL) { pc = 0x5a760d; continue; } // 5a75fb: jge 0x5a760d
        pc = 0x5a75fd; continue;
      case 0x5a75fd:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a75fd: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1482, 16); // 5a7600: cmp word ptr [ecx + 0xb], 0x1482
        if (R.cLE) { pc = 0x5a760d; continue; } // 5a7606: jle 0x5a760d
        pc = 0x5a7608; continue;
      case 0x5a7608:
        R.eax = (0x1) | 0; // 5a7608: mov eax, 1
        pc = 0x5a760d; continue;
      case 0x5a760d:
        R.push((R.eax >>> 0)); // 5a760d: push eax
        R.push(0x7); // 5a760e: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a7610: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a7614: call 0x785790
        R.sub(R.m.u8(((R.esp + 0x10c) | 0) >>> 0), 0x1, 8); // 5a7619: cmp byte ptr [esp + 0x10c], 1
        if (!R.zf) { pc = 0x5a7625; continue; } // 5a7621: jne 0x5a7625
        pc = 0x5a7623; continue;
      case 0x5a7623:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5a7623: mov bl, 1
        pc = 0x5a7625; continue;
      case 0x5a7625:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a7625: movsx edx, bl
        R.push((R.edx >>> 0)); // 5a7628: push edx
        R.push(0x8); // 5a7629: push 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a762b: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a762f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a7634: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 5a7637: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x70, 8); // 5a7639: cmp al, 0x70
        if (!R.zf) { pc = 0x5a7641; continue; } // 5a763b: jne 0x5a7641
        pc = 0x5a763d; continue;
      case 0x5a763d:
        R.push(0x1); // 5a763d: push 1
        pc = 0x5a7643; continue; // 5a763f: jmp 0x5a7643
      case 0x5a7641:
        R.push(0x0); // 5a7641: push 0
        pc = 0x5a7643; continue;
      case 0x5a7643:
        R.push(0x9); // 5a7643: push 9
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a7645: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a7649: call 0x785790
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5a764e: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5a7654: push 0
        R.push((R.esi >>> 0)); // 5a7656: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5a7657: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a765c: test eax, eax
        if (R.zf) { pc = 0x5a7664; continue; } // 5a765e: je 0x5a7664
        pc = 0x5a7660; continue;
      case 0x5a7660:
        R.push(0x1); // 5a7660: push 1
        pc = 0x5a7666; continue; // 5a7662: jmp 0x5a7666
      case 0x5a7664:
        R.push(0x0); // 5a7664: push 0
        pc = 0x5a7666; continue;
      case 0x5a7666:
        R.push(0xa); // 5a7666: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a7668: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a766c: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x110) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a7671: movsx ecx, byte ptr [esp + 0x110]
        R.push((R.ecx >>> 0)); // 5a7679: push ecx
        R.push(0xb); // 5a767a: push 0xb
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a767c: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a7680: call 0x785790
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x17, 8); // 5a7685: cmp byte ptr [esi + 0x18], 0x17
        if (R.cLE) { pc = 0x5a7696; continue; } // 5a7689: jle 0x5a7696
        pc = 0x5a768b; continue;
      case 0x5a768b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a768b: mov dl, byte ptr [edi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 5a768e: and dl, 0xf0
        R.sub(((R.edx >>> 0) & 0xff), 0x10, 8); // 5a7691: cmp dl, 0x10
        if (R.zf) { pc = 0x5a769f; continue; } // 5a7694: je 0x5a769f
        pc = 0x5a7696; continue;
      case 0x5a7696:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a7696: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 5a7699: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 5a769b: cmp al, 0x20
        if (!R.zf) { pc = 0x5a76a3; continue; } // 5a769d: jne 0x5a76a3
        pc = 0x5a769f; continue;
      case 0x5a769f:
        R.push(0x1); // 5a769f: push 1
        pc = 0x5a76a5; continue; // 5a76a1: jmp 0x5a76a5
      case 0x5a76a3:
        R.push(0x0); // 5a76a3: push 0
        pc = 0x5a76a5; continue;
      case 0x5a76a5:
        R.push(0xc); // 5a76a5: push 0xc
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5a76a7: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a76ab: call 0x785790
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5a76b0: lea ecx, [esp + 0x10]
        R.push((R.ebp >>> 0)); // 5a76b4: push ebp
        R.push((R.ecx >>> 0)); // 5a76b5: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5a76b6: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5a76bc: call 0x7861e0
        pc = 0x5a76c1; continue;
      case 0x5a76c1:
        R.ecx = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 5a76c1: mov ecx, dword ptr [esp + 0xf0]
        R.edi = (R.pop()) | 0; // 5a76c8: pop edi
        R.esi = (R.pop()) | 0; // 5a76c9: pop esi
        R.ebp = (R.pop()) | 0; // 5a76ca: pop ebp
        R.ebx = (R.pop()) | 0; // 5a76cb: pop ebx
        /* fs */ // 5a76cc: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 5a76d3: add esp, 0xec
        return R.ret(5); // 5a76d9: ret 0x14
      default: throw new Error(`f_5a74b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
