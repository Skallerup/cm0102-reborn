// 0x5c6570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5abc30=1tc, 5c6740=4tc, 5c8260=2tc, 5cb9e0=1c, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c6570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c6570;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c6570:
        R.eax = (0) | 0; // 5c6570: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5c6576: push -1
        R.push(0x95a0db); // 5c6578: push 0x95a0db
        R.push((R.eax >>> 0)); // 5c657d: push eax
        /* fs */ // 5c657e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 5c6585: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 5c658b: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 5c658c: mov esi, dword ptr [esp + 0xf4]
        R.push((R.edi >>> 0)); // 5c6593: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5c6594: mov edi, ecx
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c6596: mov eax, dword ptr [esi + 0x14]
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x4) | 0) >>> 0), 32); // 5c6599: cmp eax, dword ptr [edi + 4]
        if (R.zf) { pc = 0x5c65ef; continue; } // 5c659c: je 0x5c65ef
        pc = 0x5c659e; continue;
      case 0x5c659e:
        R.ecx = (((R.edi + 0xb1) | 0)) | 0; // 5c659e: lea ecx, [edi + 0xb1]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c65a4: test ecx, ecx
        if (R.zf) { pc = 0x5c668d; continue; } // 5c65a6: je 0x5c668d
        pc = 0x5c65ac; continue;
      case 0x5c65ac:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c65ac: mov dl, byte ptr [eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c65ae: mov al, byte ptr [edi + 0xaf]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c65b4: sub dl, al
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c65b6: movsx ecx, dl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 5c65b9: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c65c0: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5c65c2: lea eax, [eax + eax*2]
        R.ecx = (((R.edi + R.eax * 4) | 0)) | 0; // 5c65c5: lea ecx, [edi + eax*4]
        R.eax = (((R.eax + R.ecx + 0xb1) | 0)) | 0; // 5c65c8: lea eax, [eax + ecx + 0xb1]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 5c65cf: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x5c668d; continue; } // 5c65d2: je 0x5c668d
        pc = 0x5c65d8; continue;
      case 0x5c65d8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c65d8: test eax, eax
        if (R.zf) { pc = 0x5c668d; continue; } // 5c65da: je 0x5c668d
        pc = 0x5c65e0; continue;
      case 0x5c65e0:
        R.push(0x0); // 5c65e0: push 0
        R.push((R.eax >>> 0)); // 5c65e2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5c65e3: mov ecx, edi
        R.call(0x5c8260, { n: 2, thisEcx: true, calleeClean: true }); // 5c65e5: call 0x5c8260
        pc = 0x5c668d; continue; // 5c65ea: jmp 0x5c668d
      case 0x5c65ef:
        R.push((R.ebp >>> 0)); // 5c65ef: push ebp
        R.push(0x0); // 5c65f0: push 0
        R.push(0x8); // 5c65f2: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5c65f4: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5c65f8: call 0x77bbe0
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5c65fd: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5c6600: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 5c6604: push edx
        R.push(0x0); // 5c6605: push 0
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0x0); // 5c6607: mov dword ptr [esp + 0xfc], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c6612: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c6617: mov eax, dword ptr [esi + 0x10]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5c661a: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 5c661e: push eax
        R.push(0x1); // 5c661f: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c6621: call 0x785790
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c6626: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c6628: mov cx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 5c662c: push ecx
        R.push(0x2); // 5c662d: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5c662f: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c6633: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c6638: xor edx, edx
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5c663a: lea ecx, [esp + 0xc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c663e: mov dx, word ptr [esi + 0x28]
        R.push((R.edx >>> 0)); // 5c6642: push edx
        R.push(0x3); // 5c6643: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c6645: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5c664a: mov eax, dword ptr [esi + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 5c664d: mov ebp, dword ptr [esp + 0x100]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5c6654: cmp ebp, eax
        if (R.zf) { pc = 0x5c6669; continue; } // 5c6656: je 0x5c6669
        pc = 0x5c6658; continue;
      case 0x5c6658:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c6658: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 5c665e: push eax
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5c665f: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5c6663: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5c6664: call 0x7861e0
        pc = 0x5c6669; continue;
      case 0x5c6669:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5c6669: mov eax, dword ptr [esi + 0x20]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5c666c: cmp ebp, eax
        R.ebp = (R.pop()) | 0; // 5c666e: pop ebp
        if (R.zf) { pc = 0x5c6682; continue; } // 5c666f: je 0x5c6682
        pc = 0x5c6671; continue;
      case 0x5c6671:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5c6671: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 5c6675: push eax
        R.push((R.ecx >>> 0)); // 5c6676: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c6677: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5c667d: call 0x7861e0
        pc = 0x5c6682; continue;
      case 0x5c6682:
        R.m.w32(((R.esp + 0xf0) | 0) >>> 0, 0xffffffff); // 5c6682: mov dword ptr [esp + 0xf0], 0xffffffff
        pc = 0x5c668d; continue;
      case 0x5c668d:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c668d: mov edx, dword ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5c6690: mov eax, dword ptr [edi + 4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c6693: cmp edx, eax
        if (!R.zf) { pc = 0x5c66c9; continue; } // 5c6695: jne 0x5c66c9
        pc = 0x5c6697; continue;
      case 0x5c6697:
        R.eax = (R.m.u32(((R.edi + 0x34cc) | 0) >>> 0)) | 0; // 5c6697: mov eax, dword ptr [edi + 0x34cc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c669d: test eax, eax
        if (R.zf) { pc = 0x5c66c9; continue; } // 5c669f: je 0x5c66c9
        pc = 0x5c66a1; continue;
      case 0x5c66a1:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5c66a1: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5c66a4: mov ecx, dword ptr [esi + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c66a7: mov dx, word ptr [esi + 0x28]
        R.push((R.eax >>> 0)); // 5c66ab: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c66ac: mov ax, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 5c66b0: push ecx
        R.push((R.edx >>> 0)); // 5c66b1: push edx
        R.push((R.eax >>> 0)); // 5c66b2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5c66b3: mov ecx, edi
        R.call(0x5c6740, { n: 4, thisEcx: true, calleeClean: true }); // 5c66b5: call 0x5c6740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c66ba: test eax, eax
        if (R.zf) { pc = 0x5c66c9; continue; } // 5c66bc: je 0x5c66c9
        pc = 0x5c66be; continue;
      case 0x5c66be:
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, 0x0); // 5c66be: mov dword ptr [eax + 0x10], 0
        R.m.w8(((R.eax + 0x18) | 0) >>> 0, 0x0); // 5c66c5: mov byte ptr [eax + 0x18], 0
        pc = 0x5c66c9; continue;
      case 0x5c66c9:
        R.sub(R.m.u8(((R.esi + 0x43) | 0) >>> 0), 0xff, 8); // 5c66c9: cmp byte ptr [esi + 0x43], 0xff
        if (!R.zf) { pc = 0x5c66f4; continue; } // 5c66cd: jne 0x5c66f4
        pc = 0x5c66cf; continue;
      case 0x5c66cf:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5c66cf: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ecx >>> 0)); // 5c66d2: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5c66d3: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c66d8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c66db: test eax, eax
        R.push((R.esi >>> 0)); // 5c66dd: push esi
        if (R.zf) { pc = 0x5c66e9; continue; } // 5c66de: je 0x5c66e9
        pc = 0x5c66e0; continue;
      case 0x5c66e0:
        R.ecx = ((R.edi >>> 0)) | 0; // 5c66e0: mov ecx, edi
        R.call(0x5cb9e0, { n: 1, thisEcx: false, calleeClean: true }); // 5c66e2: call 0x5cb9e0
        pc = 0x5c66f4; continue; // 5c66e7: jmp 0x5c66f4
      case 0x5c66e9:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c66e9: mov ecx, dword ptr [0xae2a58]
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5c66ef: call 0x5abc30
        pc = 0x5c66f4; continue;
      case 0x5c66f4:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 5c66f4: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 5c66fb: pop edi
        R.esi = (R.pop()) | 0; // 5c66fc: pop esi
        /* fs */ // 5c66fd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 5c6704: add esp, 0xec
        return R.ret(2); // 5c670a: ret 8
      default: throw new Error(`f_5c6570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
