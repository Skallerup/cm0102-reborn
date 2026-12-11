// 0x905230 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_905230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x905230;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x905230:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 905230: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 905236: push ebx
        R.push((R.ebp >>> 0)); // 905237: push ebp
        R.push((R.esi >>> 0)); // 905238: push esi
        R.push((R.edi >>> 0)); // 905239: push edi
        R.push(0x98f928); // 90523a: push 0x98f928
        R.push(0xaa1a50); // 90523f: push 0xaa1a50
        R.esi = ((R.ecx >>> 0)) | 0; // 905244: mov esi, ecx
        R.push(0x987da0); // 905246: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 90524b: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 905250: add esp, 8
        R.push((R.eax >>> 0)); // 905253: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 905254: call 0x945b00
        R.ebp = ((R.eax >>> 0)) | 0; // 905259: mov ebp, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 90525b: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90525d: add esp, 8
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 905260: cmp ebp, ebx
        if (R.zf) { pc = 0x9054e4; continue; } // 905262: je 0x9054e4
        pc = 0x905268; continue;
      case 0x905268:
        R.push((R.ebp >>> 0)); // 905268: push ebp
        R.edi = (((R.esi + 0x438) | 0)) | 0; // 905269: lea edi, [esi + 0x438]
        R.push(0x1); // 90526f: push 1
        R.push(0x1); // 905271: push 1
        R.push((R.edi >>> 0)); // 905273: push edi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 905274: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 905279: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 90527c: cmp eax, 1
        if (R.zf) { pc = 0x9052b4; continue; } // 90527f: je 0x9052b4
        pc = 0x905281; continue;
      case 0x905281:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 905281: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 905285: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 90528c: push eax
        R.push((R.ecx >>> 0)); // 90528d: push ecx
        R.push((R.ebx >>> 0)); // 90528e: push ebx
        R.push((R.ebx >>> 0)); // 90528f: push ebx
        R.push(0xaa1a1c); // 905290: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 905295: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90529a: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 90529d: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 9052a1: lea eax, [esp + 0x110]
        R.push(0x5f4); // 9052a8: push 0x5f4
        R.push((R.edx >>> 0)); // 9052ad: push edx
        R.push((R.eax >>> 0)); // 9052ae: push eax
        pc = 0x9054b6; continue; // 9052af: jmp 0x9054b6
      case 0x9052b4:
        R.ecx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 9052b4: movsx ecx, byte ptr [edi]
        R.push((R.ebp >>> 0)); // 9052b7: push ebp
        R.push((R.ecx >>> 0)); // 9052b8: push ecx
        R.push(0x12); // 9052b9: push 0x12
        R.push((R.esi >>> 0)); // 9052bb: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 9052bc: call 0x945bfe
        R.edx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 9052c1: movsx edx, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9052c4: add esp, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 9052c7: cmp eax, edx
        if (R.zf) { pc = 0x9052fe; continue; } // 9052c9: je 0x9052fe
        pc = 0x9052cb; continue;
      case 0x9052cb:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 9052cb: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 9052d2: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 9052d6: push eax
        R.push((R.ecx >>> 0)); // 9052d7: push ecx
        R.push((R.ebx >>> 0)); // 9052d8: push ebx
        R.push((R.ebx >>> 0)); // 9052d9: push ebx
        R.push(0xaa1a1c); // 9052da: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9052df: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9052e4: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 9052e7: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 9052ee: lea eax, [esp + 0x10]
        R.push(0x5fd); // 9052f2: push 0x5fd
        R.push((R.edx >>> 0)); // 9052f7: push edx
        R.push((R.eax >>> 0)); // 9052f8: push eax
        pc = 0x9054b6; continue; // 9052f9: jmp 0x9054b6
      case 0x9052fe:
        R.push((R.ebp >>> 0)); // 9052fe: push ebp
        R.push(0x1); // 9052ff: push 1
        R.ecx = (((R.esi + 0x439) | 0)) | 0; // 905301: lea ecx, [esi + 0x439]
        R.push(0x2); // 905307: push 2
        R.push((R.ecx >>> 0)); // 905309: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 90530a: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 90530f: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 905312: cmp eax, 1
        if (R.zf) { pc = 0x90534a; continue; } // 905315: je 0x90534a
        pc = 0x905317; continue;
      case 0x905317:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 905317: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 90531e: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 905322: push edx
        R.push((R.eax >>> 0)); // 905323: push eax
        R.push((R.ebx >>> 0)); // 905324: push ebx
        R.push((R.ebx >>> 0)); // 905325: push ebx
        R.push(0xaa1a1c); // 905326: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90532b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 905330: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 905333: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 90533a: lea edx, [esp + 0x10]
        R.push(0x605); // 90533e: push 0x605
        R.push((R.ecx >>> 0)); // 905343: push ecx
        R.push((R.edx >>> 0)); // 905344: push edx
        pc = 0x9054b6; continue; // 905345: jmp 0x9054b6
      case 0x90534a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90534a: mov al, byte ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90534c: xor cl, cl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 90534e: cmp al, bl
        if (R.cLE) { pc = 0x90537b; continue; } // 905350: jle 0x90537b
        pc = 0x905352; continue;
      case 0x905352:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905352: movsx eax, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 905355: lea eax, [eax + eax*8]
        R.edx = (((R.esi + R.eax * 2) | 0)) | 0; // 905358: lea edx, [esi + eax*2]
        R.eax = (R.m.u32(((R.esi + R.eax * 2) | 0) >>> 0)) | 0; // 90535b: mov eax, dword ptr [esi + eax*2]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 90535e: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 905361: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 905364: add ebx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 905366: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90536b: inc cl
        R.eax = (((R.eax + R.ebx * 2) | 0)) | 0; // 90536d: lea eax, [eax + ebx*2]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 905370: mov dword ptr [edx + 4], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905373: mov al, byte ptr [edi]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 905375: cmp cl, al
        if (R.cL) { pc = 0x905352; continue; } // 905377: jl 0x905352
        pc = 0x905379; continue;
      case 0x905379:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 905379: xor ebx, ebx
        pc = 0x90537b; continue;
      case 0x90537b:
        R.push((R.ebp >>> 0)); // 90537b: push ebp
        R.edi = (((R.esi + 0x43f) | 0)) | 0; // 90537c: lea edi, [esi + 0x43f]
        R.push(0x1); // 905382: push 1
        R.push(0x1); // 905384: push 1
        R.push((R.edi >>> 0)); // 905386: push edi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 905387: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 90538c: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 90538f: cmp eax, 1
        if (R.zf) { pc = 0x9053c6; continue; } // 905392: je 0x9053c6
        pc = 0x905394; continue;
      case 0x905394:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 905394: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 90539b: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 90539f: push ecx
        R.push((R.edx >>> 0)); // 9053a0: push edx
        R.push((R.ebx >>> 0)); // 9053a1: push ebx
        R.push((R.ebx >>> 0)); // 9053a2: push ebx
        R.push(0xaa1a1c); // 9053a3: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9053a8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9053ad: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 9053b0: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 9053b7: lea ecx, [esp + 0x10]
        R.push(0x613); // 9053bb: push 0x613
        R.push((R.eax >>> 0)); // 9053c0: push eax
        pc = 0x9054b5; continue; // 9053c1: jmp 0x9054b5
      case 0x9053c6:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 9053c6: cmp byte ptr [edi], bl
        if (R.zf) { pc = 0x90546f; continue; } // 9053c8: je 0x90546f
        pc = 0x9053ce; continue;
      case 0x9053ce:
        R.eax = (R.m.u32(((R.esi + 0x43b) | 0) >>> 0)) | 0; // 9053ce: mov eax, dword ptr [esi + 0x43b]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9053d4: cmp eax, ebx
        if (R.zf) { pc = 0x9053e1; continue; } // 9053d6: je 0x9053e1
        pc = 0x9053d8; continue;
      case 0x9053d8:
        R.push((R.eax >>> 0)); // 9053d8: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 9053d9: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9053de: add esp, 4
        pc = 0x9053e1; continue;
      case 0x9053e1:
        R.push(0x78); // 9053e1: push 0x78
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9053e3: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9053e8: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9053eb: cmp eax, ebx
        R.m.w32(((R.esi + 0x43b) | 0) >>> 0, (R.eax >>> 0)); // 9053ed: mov dword ptr [esi + 0x43b], eax
        if (!R.zf) { pc = 0x905428; continue; } // 9053f3: jne 0x905428
        pc = 0x9053f5; continue;
      case 0x9053f5:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 9053f5: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 9053fc: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 905400: push edx
        R.push((R.eax >>> 0)); // 905401: push eax
        R.push((R.ebx >>> 0)); // 905402: push ebx
        R.push((R.ebx >>> 0)); // 905403: push ebx
        R.push(0xaa1a1c); // 905404: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 905409: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90540e: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 905411: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 905418: lea edx, [esp + 0x10]
        R.push(0x623); // 90541c: push 0x623
        R.push((R.ecx >>> 0)); // 905421: push ecx
        R.push((R.edx >>> 0)); // 905422: push edx
        pc = 0x9054b6; continue; // 905423: jmp 0x9054b6
      case 0x905428:
        R.ecx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 905428: movsx ecx, byte ptr [edi]
        R.push((R.ebp >>> 0)); // 90542b: push ebp
        R.push((R.ecx >>> 0)); // 90542c: push ecx
        R.push(0x4); // 90542d: push 4
        R.push((R.eax >>> 0)); // 90542f: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 905430: call 0x945bfe
        R.edx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 905435: movsx edx, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 905438: add esp, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 90543b: cmp eax, edx
        if (R.zf) { pc = 0x90546f; continue; } // 90543d: je 0x90546f
        pc = 0x90543f; continue;
      case 0x90543f:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 90543f: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 905446: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 90544a: push eax
        R.push((R.ecx >>> 0)); // 90544b: push ecx
        R.push((R.ebx >>> 0)); // 90544c: push ebx
        R.push((R.ebx >>> 0)); // 90544d: push ebx
        R.push(0xaa1a1c); // 90544e: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 905453: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 905458: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 90545b: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 905462: lea eax, [esp + 0x10]
        R.push(0x62b); // 905466: push 0x62b
        R.push((R.edx >>> 0)); // 90546b: push edx
        R.push((R.eax >>> 0)); // 90546c: push eax
        pc = 0x9054b6; continue; // 90546d: jmp 0x9054b6
      case 0x90546f:
        R.push((R.ebp >>> 0)); // 90546f: push ebp
        R.push(0x32); // 905470: push 0x32
        R.esi = (R.add((R.esi >>> 0), 0x440, 32)) | 0; // 905472: add esi, 0x440
        R.push(0xc); // 905478: push 0xc
        R.push((R.esi >>> 0)); // 90547a: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 90547b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 905480: add esp, 0x10
        R.sub((R.eax >>> 0), 0x32, 32); // 905483: cmp eax, 0x32
        if (R.zf) { pc = 0x9054f1; continue; } // 905486: je 0x9054f1
        pc = 0x905488; continue;
      case 0x905488:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 905488: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 90548f: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 905493: push ecx
        R.push((R.edx >>> 0)); // 905494: push edx
        R.push((R.ebx >>> 0)); // 905495: push ebx
        R.push((R.ebx >>> 0)); // 905496: push ebx
        R.push(0xaa1a1c); // 905497: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90549c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9054a1: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 9054a4: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 9054ab: lea ecx, [esp + 0x10]
        R.push(0x634); // 9054af: push 0x634
        R.push((R.eax >>> 0)); // 9054b4: push eax
        pc = 0x9054b5; continue;
      case 0x9054b5:
        R.push((R.ecx >>> 0)); // 9054b5: push ecx
        pc = 0x9054b6; continue;
      case 0x9054b6:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9054b6: call 0x90d130
        R.push((R.eax >>> 0)); // 9054bb: push eax
        R.push(0x9870e8); // 9054bc: push 0x9870e8
        R.push(0xae24d0); // 9054c1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9054c6: call 0x944c9f
        R.push((R.ebx >>> 0)); // 9054cb: push ebx
        R.push(0xae24d0); // 9054cc: push 0xae24d0
        R.push(0x9870e0); // 9054d1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9054d6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9054db: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 9054de: mov dword ptr [0xb67a34], ebx
        pc = 0x9054e4; continue;
      case 0x9054e4:
        R.edi = (R.pop()) | 0; // 9054e4: pop edi
        R.esi = (R.pop()) | 0; // 9054e5: pop esi
        R.ebp = (R.pop()) | 0; // 9054e6: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9054e7: xor eax, eax
        R.ebx = (R.pop()) | 0; // 9054e9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9054ea: add esp, 0x200
        return R.ret(0); // 9054f0: ret 
      case 0x9054f1:
        R.push((R.ebp >>> 0)); // 9054f1: push ebp
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 9054f2: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9054f7: add esp, 4
        R.eax = (0x1) | 0; // 9054fa: mov eax, 1
        R.edi = (R.pop()) | 0; // 9054ff: pop edi
        R.esi = (R.pop()) | 0; // 905500: pop esi
        R.ebp = (R.pop()) | 0; // 905501: pop ebp
        R.ebx = (R.pop()) | 0; // 905502: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 905503: add esp, 0x200
        return R.ret(0); // 905509: ret 
      default: throw new Error(`f_905230: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
