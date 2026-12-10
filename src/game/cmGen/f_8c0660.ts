// 0x8c0660 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cc930=1tc, 4cf5a0=1tc, 68d1b0=0t, 84aeb0=2tc, 8c6220=3tc, 8d76d0=1tc, 8d8310=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c0660(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c0660;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c0660:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8c0660: mov eax, dword ptr [esp + 8]
        R.push((R.ebp >>> 0)); // 8c0664: push ebp
        R.push((R.esi >>> 0)); // 8c0665: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c0666: mov esi, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c066a: test eax, eax
        R.push((R.edi >>> 0)); // 8c066c: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c066d: mov ebp, ecx
        if (R.zf) { pc = 0x8c0677; continue; } // 8c066f: je 0x8c0677
        pc = 0x8c0671; continue;
      case 0x8c0671:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c0671: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x2d) | 0) >>> 0, 0x1); // 8c0673: mov byte ptr [eax + 0x2d], 1
        pc = 0x8c0677; continue;
      case 0x8c0677:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c0677: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 8c0679: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c067a: mov ecx, dword ptr [0xae1050]
        R.call(0x4cc930, { n: 1, thisEcx: true, calleeClean: true }); // 8c0680: call 0x4cc930
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c0685: mov edx, dword ptr [esi]
        R.edi = ((R.eax >>> 0)) | 0; // 8c0687: mov edi, eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c0689: mov ecx, ebp
        R.m.w8(((R.edx + 0x2c) | 0) >>> 0, 0x8); // 8c068b: mov byte ptr [edx + 0x2c], 8
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c068f: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 8c0691: push eax
        R.call(0x8d76d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c0692: call 0x8d76d0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c0697: test edi, edi
        if (R.zf) { pc = 0x8c080a; continue; } // 8c0699: je 0x8c080a
        pc = 0x8c069f; continue;
      case 0x8c069f:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c069f: mov ecx, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 8c06a1: push ebx
        R.push(0x0); // 8c06a2: push 0
        R.push((R.ecx >>> 0)); // 8c06a4: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c06a5: mov ecx, ebp
        R.call(0x8d8310, { n: 2, thisEcx: true, calleeClean: true }); // 8c06a7: call 0x8d8310
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c06ac: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x2c) | 0) >>> 0, 0xf); // 8c06ae: mov byte ptr [edx + 0x2c], 0xf
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c06b2: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x2e) | 0) >>> 0, 0x3); // 8c06b4: mov byte ptr [eax + 0x2e], 3
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c06b8: mov edi, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8c06ba: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c06bd: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c06c0: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c06c3: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c06c9: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c06cc: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c06d1: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 8c06d4: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c06d5: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c06da: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c06e0: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c06e5: test eax, eax
        if (R.zf) { pc = 0x8c06ff; continue; } // 8c06e7: je 0x8c06ff
        pc = 0x8c06e9; continue;
      case 0x8c06e9:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c06e9: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c06ec: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c06ef: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c06f2: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c06f4: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c06f6: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8c06f9: mov dword ptr [esp + 0x18], edx
        pc = 0x8c0707; continue; // 8c06fd: jmp 0x8c0707
      case 0x8c06ff:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 8c06ff: mov dword ptr [esp + 0x18], 0
        pc = 0x8c0707; continue;
      case 0x8c0707:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8c0707: mov eax, dword ptr [edi + 8]
        R.push((R.ebx >>> 0)); // 8c070a: push ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c070b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c070d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c0710: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0713: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c0715: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c0718: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.eax >>> 0)); // 8c071e: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c071f: call 0x84aeb0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c0724: mov eax, dword ptr [edi + 4]
        R.ebx = (R.pop()) | 0; // 8c0727: pop ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0728: test eax, eax
        if (R.zf) { pc = 0x8c076f; continue; } // 8c072a: je 0x8c076f
        pc = 0x8c072c; continue;
      case 0x8c072c:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c072c: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c072f: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c0732: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0735: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c073a: test eax, eax
        if (R.zf) { pc = 0x8c076f; continue; } // 8c073c: je 0x8c076f
        pc = 0x8c073e; continue;
      case 0x8c073e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c073e: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c0740: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0746: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c0749: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c074c: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c074f: lea edx, [ecx + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c0752: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c0756: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8c075c: push edx
        R.push((R.eax >>> 0)); // 8c075d: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c075e: call 0x84aeb0
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c0763: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0766: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c076b: test eax, eax
        if (!R.zf) { pc = 0x8c073e; continue; } // 8c076d: jne 0x8c073e
        pc = 0x8c076f; continue;
      case 0x8c076f:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c076f: mov ecx, dword ptr [esi]
        R.push(0x0); // 8c0771: push 0
        R.push(0xa); // 8c0773: push 0xa
        R.push((R.ecx >>> 0)); // 8c0775: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c0776: mov ecx, ebp
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c0778: call 0x8c6220
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c077d: mov esi, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c077f: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c0782: cmp al, 2
        if (R.zf) { pc = 0x8c079a; continue; } // 8c0784: je 0x8c079a
        pc = 0x8c0786; continue;
      case 0x8c0786:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c0786: cmp al, 3
        if (R.zf) { pc = 0x8c079a; continue; } // 8c0788: je 0x8c079a
        pc = 0x8c078a; continue;
      case 0x8c078a:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c078a: cmp al, 0x14
        if (R.zf) { pc = 0x8c079a; continue; } // 8c078c: je 0x8c079a
        pc = 0x8c078e; continue;
      case 0x8c078e:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c078e: cmp al, 0xf
        if (R.zf) { pc = 0x8c079e; continue; } // 8c0790: je 0x8c079e
        pc = 0x8c0792; continue;
      case 0x8c0792:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c0792: cmp al, 0x10
        if (R.zf) { pc = 0x8c079a; continue; } // 8c0794: je 0x8c079a
        pc = 0x8c0796; continue;
      case 0x8c0796:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c0796: cmp al, 4
        if (!R.zf) { pc = 0x8c080a; continue; } // 8c0798: jne 0x8c080a
        pc = 0x8c079a; continue;
      case 0x8c079a:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c079a: cmp al, 0xf
        if (!R.zf) { pc = 0x8c07a4; continue; } // 8c079c: jne 0x8c07a4
        pc = 0x8c079e; continue;
      case 0x8c079e:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c079e: cmp byte ptr [esi + 0x2e], 3
        if (R.cf) { pc = 0x8c080a; continue; } // 8c07a2: jb 0x8c080a
        pc = 0x8c07a4; continue;
      case 0x8c07a4:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c07a4: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c07a6: test eax, eax
        if (R.zf) { pc = 0x8c07f3; continue; } // 8c07a8: je 0x8c07f3
        pc = 0x8c07aa; continue;
      case 0x8c07aa:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c07aa: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c07ad: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c07b0: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c07b2: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c07b7: test eax, eax
        if (R.zf) { pc = 0x8c07f3; continue; } // 8c07b9: je 0x8c07f3
        pc = 0x8c07bb; continue;
      case 0x8c07bb:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c07bb: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c07bd: mov ecx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c07c0: mov ecx, dword ptr [ecx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c07c3: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c07c6: cmp al, 2
        if (R.zf) { pc = 0x8c07de; continue; } // 8c07c8: je 0x8c07de
        pc = 0x8c07ca; continue;
      case 0x8c07ca:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c07ca: cmp al, 3
        if (R.zf) { pc = 0x8c07de; continue; } // 8c07cc: je 0x8c07de
        pc = 0x8c07ce; continue;
      case 0x8c07ce:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c07ce: cmp al, 0x14
        if (R.zf) { pc = 0x8c07de; continue; } // 8c07d0: je 0x8c07de
        pc = 0x8c07d2; continue;
      case 0x8c07d2:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c07d2: cmp al, 0xf
        if (R.zf) { pc = 0x8c07e2; continue; } // 8c07d4: je 0x8c07e2
        pc = 0x8c07d6; continue;
      case 0x8c07d6:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c07d6: cmp al, 0x10
        if (R.zf) { pc = 0x8c07de; continue; } // 8c07d8: je 0x8c07de
        pc = 0x8c07da; continue;
      case 0x8c07da:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c07da: cmp al, 4
        if (!R.zf) { pc = 0x8c080a; continue; } // 8c07dc: jne 0x8c080a
        pc = 0x8c07de; continue;
      case 0x8c07de:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c07de: cmp al, 0xf
        if (!R.zf) { pc = 0x8c07e8; continue; } // 8c07e0: jne 0x8c07e8
        pc = 0x8c07e2; continue;
      case 0x8c07e2:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), 0x3, 8); // 8c07e2: cmp byte ptr [ecx + 0x2e], 3
        if (R.cf) { pc = 0x8c080a; continue; } // 8c07e6: jb 0x8c080a
        pc = 0x8c07e8; continue;
      case 0x8c07e8:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c07e8: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c07ea: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c07ef: test eax, eax
        if (!R.zf) { pc = 0x8c07bb; continue; } // 8c07f1: jne 0x8c07bb
        pc = 0x8c07f3; continue;
      case 0x8c07f3:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c07f3: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8c07f6: mov eax, dword ptr [ebp + 0x86e]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 8c07fc: lea ecx, [eax + edx*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c07ff: mov al, byte ptr [eax + edx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8c0802: test al, 1
        if (R.zf) { pc = 0x8c080a; continue; } // 8c0804: je 0x8c080a
        pc = 0x8c0806; continue;
      case 0x8c0806:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8c0806: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c0808: mov byte ptr [ecx], al
        pc = 0x8c080a; continue;
      case 0x8c080a:
        R.edi = (R.pop()) | 0; // 8c080a: pop edi
        R.esi = (R.pop()) | 0; // 8c080b: pop esi
        R.ebp = (R.pop()) | 0; // 8c080c: pop ebp
        return R.ret(2); // 8c080d: ret 8
      default: throw new Error(`f_8c0660: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
