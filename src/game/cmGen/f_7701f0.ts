// 0x7701f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 53b4f0=1, 53c590=3, 600a50=5, 62ec00=1c, 62ed70=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7701f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7701f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7701f0:
        R.eax = (0) | 0; // 7701f0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 7701f6: push -1
        R.push(0x95de7b); // 7701f8: push 0x95de7b
        R.push((R.eax >>> 0)); // 7701fd: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7701fe: mov al, byte ptr [esp + 0x18]
        /* fs */ // 770202: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe4, 32)) | 0; // 770209: sub esp, 0xe4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 77020f: test al, al
        R.push((R.ebx >>> 0)); // 770211: push ebx
        R.push((R.ebp >>> 0)); // 770212: push ebp
        R.push((R.esi >>> 0)); // 770213: push esi
        R.push((R.edi >>> 0)); // 770214: push edi
        if (!R.zf) { pc = 0x770226; continue; } // 770215: jne 0x770226
        pc = 0x770217; continue;
      case 0x770217:
        R.ebp = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 770217: mov ebp, dword ptr [esp + 0x108]
        R.push((R.ebp >>> 0)); // 77021e: push ebp
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 77021f: call 0x53b3d0
        pc = 0x77024d; continue; // 770224: jmp 0x77024d
      case 0x770226:
        R.ebp = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 770226: mov ebp, dword ptr [esp + 0x108]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 77022d: cmp al, 1
        R.push((R.ebp >>> 0)); // 77022f: push ebp
        if (!R.zf) { pc = 0x770248; continue; } // 770230: jne 0x770248
        pc = 0x770232; continue;
      case 0x770232:
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 770232: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 770237: add esp, 4
        R.esi = ((R.eax >>> 0)) | 0; // 77023a: mov esi, eax
        R.ebx = (0x1) | 0; // 77023c: mov ebx, 1
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x8); // 770241: mov byte ptr [esp + 0x10], 8
        pc = 0x770259; continue; // 770246: jmp 0x770259
      case 0x770248:
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 770248: call 0x53b4f0
        pc = 0x77024d; continue;
      case 0x77024d:
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77024d: add esp, 4
        R.esi = ((R.eax >>> 0)) | 0; // 770250: mov esi, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 770252: xor ebx, ebx
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x4); // 770254: mov byte ptr [esp + 0x10], 4
        pc = 0x770259; continue;
      case 0x770259:
        R.push(0x0); // 770259: push 0
        R.push(0x22); // 77025b: push 0x22
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 77025d: lea ecx, [esp + 0x1c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 770261: call 0x77bbe0
        R.edi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 770266: mov edi, dword ptr [esp + 0x104]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 77026d: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0x0); // 770271: mov dword ptr [esp + 0xfc], 0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 77027c: mov eax, dword ptr [edi]
        R.push((R.eax >>> 0)); // 77027e: push eax
        R.push(0x0); // 77027f: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770281: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 770286: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 770289: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 77028c: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 770290: push edx
        R.push(0x1); // 770291: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770293: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 770298: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 77029b: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 77029e: push ecx
        R.push(0x2); // 77029f: push 2
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7702a1: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7702a5: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 7702aa: mov edx, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7702ad: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7702b1: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7702b4: push eax
        R.push(0x3); // 7702b5: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7702b7: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7702bc: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 7702be: push ecx
        R.push(0x4); // 7702bf: push 4
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7702c1: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7702c5: call 0x785790
        R.push((R.ebx >>> 0)); // 7702ca: push ebx
        R.push(0x5); // 7702cb: push 5
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7702cd: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7702d1: call 0x785790
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 7702d6: mov ecx, dword ptr [0xb63d28]
        R.push((R.edi >>> 0)); // 7702dc: push edi
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 7702dd: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7702e2: test eax, eax
        if (R.zf) { pc = 0x770306; continue; } // 7702e4: je 0x770306
        pc = 0x7702e6; continue;
      case 0x7702e6:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 7702e6: mov ecx, dword ptr [0xb63d28]
        R.push((R.edi >>> 0)); // 7702ec: push edi
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 7702ed: call 0x62ed70
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7702f2: mov dl, byte ptr [eax]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 7702f4: mov ecx, dword ptr [0xb63d28]
        R.push((R.edx >>> 0)); // 7702fa: push edx
        R.call(0x62ec00, { n: 1, thisEcx: false, calleeClean: true }); // 7702fb: call 0x62ec00
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 770300: movsx eax, al
        R.push((R.eax >>> 0)); // 770303: push eax
        pc = 0x770308; continue; // 770304: jmp 0x770308
      case 0x770306:
        R.push(0x0); // 770306: push 0
        pc = 0x770308; continue;
      case 0x770308:
        R.push(0x6); // 770308: push 6
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 77030a: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 77030e: call 0x785790
        R.push(0x0); // 770313: push 0
        R.push(0x7); // 770315: push 7
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 770317: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 77031b: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 770320: mov ecx, dword ptr [esp + 0x10]
        R.push(0x0); // 770324: push 0
        R.push((R.ecx >>> 0)); // 770326: push ecx
        R.push((R.esi >>> 0)); // 770327: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 770328: call 0x53c590
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 77032d: movsx edx, al
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 770330: add esp, 0xc
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 770333: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 770337: push edx
        R.push(0x8); // 770338: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 77033a: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x110) | 0) >>> 0)) << 24 >> 24)) | 0; // 77033f: movsx eax, byte ptr [esp + 0x110]
        R.push((R.eax >>> 0)); // 770347: push eax
        R.push(0x9); // 770348: push 9
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 77034a: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 77034e: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x10c) | 0) >>> 0)) << 24 >> 24)) | 0; // 770353: movsx ecx, byte ptr [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 77035b: push ecx
        R.push(0xa); // 77035c: push 0xa
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 77035e: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770362: call 0x785790
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 770367: mov edx, dword ptr [ebp]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 77036a: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 77036e: push edx
        R.push(0xb); // 77036f: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 770371: call 0x785790
        R.push(0x0); // 770376: push 0
        R.push(0x0); // 770378: push 0
        R.push(0x1); // 77037a: push 1
        R.push(0x0); // 77037c: push 0
        R.push((R.esi >>> 0)); // 77037e: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 77037f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 770384: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 770387: test eax, eax
        if (R.zf) { pc = 0x770393; continue; } // 770389: je 0x770393
        pc = 0x77038b; continue;
      case 0x77038b:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 77038b: lea eax, [esp + 0x14]
        R.push((R.esi >>> 0)); // 77038f: push esi
        R.push((R.eax >>> 0)); // 770390: push eax
        pc = 0x7703c0; continue; // 770391: jmp 0x7703c0
      case 0x770393:
        R.push(0x0); // 770393: push 0
        R.push(0x0); // 770395: push 0
        R.push(0x1); // 770397: push 1
        R.push(0x0); // 770399: push 0
        R.push((R.ebp >>> 0)); // 77039b: push ebp
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 77039c: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7703a1: add esp, 4
        R.push((R.eax >>> 0)); // 7703a4: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7703a5: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7703aa: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7703ad: test eax, eax
        if (R.zf) { pc = 0x7703cb; continue; } // 7703af: je 0x7703cb
        pc = 0x7703b1; continue;
      case 0x7703b1:
        R.push((R.ebp >>> 0)); // 7703b1: push ebp
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 7703b2: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7703b7: add esp, 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7703ba: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7703be: push eax
        R.push((R.ecx >>> 0)); // 7703bf: push ecx
        pc = 0x7703c0; continue;
      case 0x7703c0:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7703c0: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 7703c6: call 0x7861e0
        pc = 0x7703cb; continue;
      case 0x7703cb:
        R.ecx = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 7703cb: mov ecx, dword ptr [esp + 0xf4]
        R.edi = (R.pop()) | 0; // 7703d2: pop edi
        R.esi = (R.pop()) | 0; // 7703d3: pop esi
        R.ebp = (R.pop()) | 0; // 7703d4: pop ebp
        R.ebx = (R.pop()) | 0; // 7703d5: pop ebx
        /* fs */ // 7703d6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf0, 32)) | 0; // 7703dd: add esp, 0xf0
        return R.ret(4); // 7703e3: ret 0x10
      default: throw new Error(`f_7701f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
