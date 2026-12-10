// 0x5ac7a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 5a9cf0=3tc, 5aa2d0=1tc, 5e8290=9, 68d1b0=0t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ac7a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ac7a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ac7a0:
        R.eax = (0) | 0; // 5ac7a0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5ac7a6: push -1
        R.push(0x95979e); // 5ac7a8: push 0x95979e
        R.push((R.eax >>> 0)); // 5ac7ad: push eax
        /* fs */ // 5ac7ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5ac7b5: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 5ac7bb: push ebx
        R.push((R.ebp >>> 0)); // 5ac7bc: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5ac7bd: mov ebp, dword ptr [esp + 0x21c]
        R.push((R.esi >>> 0)); // 5ac7c4: push esi
        R.push((R.edi >>> 0)); // 5ac7c5: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5ac7c6: xor edi, edi
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 5ac7c8: cmp ebp, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 5ac7ca: mov esi, ecx
        if (R.zf) { pc = 0x5ac8fd; continue; } // 5ac7cc: je 0x5ac8fd
        pc = 0x5ac7d2; continue;
      case 0x5ac7d2:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5ac7d2: or ebx, 0xffffffff
        pc = 0x5ac7d5; continue;
      case 0x5ac7d5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ac7d5: mov ax, word ptr [ebp + 0x28]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x1130) | 0) >>> 0), 16); // 5ac7d9: cmp ax, word ptr [esi + 0x1130]
        if (R.zf) { pc = 0x5ac84e; continue; } // 5ac7e0: je 0x5ac84e
        pc = 0x5ac7e2; continue;
      case 0x5ac7e2:
        R.ecx = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5ac7e2: mov ecx, dword ptr [esi + 0x112c]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5ac7e8: cmp ecx, edi
        if (R.zf) { pc = 0x5ac807; continue; } // 5ac7ea: je 0x5ac807
        pc = 0x5ac7ec; continue;
      case 0x5ac7ec:
        R.sub(R.m.u16(((R.ecx + 0x1130) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5ac7ec: cmp word ptr [ecx + 0x1130], ax
        if (R.zf) { pc = 0x5ac846; continue; } // 5ac7f3: je 0x5ac846
        pc = 0x5ac7f5; continue;
      case 0x5ac7f5:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5ac7f5: cmp ecx, edi
        if (R.zf) { pc = 0x5ac807; continue; } // 5ac7f7: je 0x5ac807
        pc = 0x5ac7f9; continue;
      case 0x5ac7f9:
        R.push((R.eax >>> 0)); // 5ac7f9: push eax
        R.call(0x5aa2d0, { n: 1, thisEcx: true, calleeClean: true }); // 5ac7fa: call 0x5aa2d0
        R.esi = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5ac7ff: mov esi, dword ptr [esi + 0x112c]
        pc = 0x5ac7d5; continue; // 5ac805: jmp 0x5ac7d5
      case 0x5ac807:
        R.push(0x1184); // 5ac807: push 0x1184
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5ac80c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ac811: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5ac814: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ac818: cmp eax, edi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 5ac81a: mov dword ptr [esp + 0x21c], edi
        if (R.zf) { pc = 0x5ac833; continue; } // 5ac821: je 0x5ac833
        pc = 0x5ac823; continue;
      case 0x5ac823:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ac823: mov cx, word ptr [ebp + 0x28]
        R.push((R.edi >>> 0)); // 5ac827: push edi
        R.push((R.esi >>> 0)); // 5ac828: push esi
        R.push((R.ecx >>> 0)); // 5ac829: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5ac82a: mov ecx, eax
        R.call(0x5a9cf0, { n: 3, thisEcx: true, calleeClean: true }); // 5ac82c: call 0x5a9cf0
        pc = 0x5ac835; continue; // 5ac831: jmp 0x5ac835
      case 0x5ac833:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ac833: xor eax, eax
        pc = 0x5ac835; continue;
      case 0x5ac835:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ac835: cmp eax, edi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 5ac837: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi + 0x112c) | 0) >>> 0, (R.eax >>> 0)); // 5ac83e: mov dword ptr [esi + 0x112c], eax
        if (R.zf) { pc = 0x5ac8a1; continue; } // 5ac844: je 0x5ac8a1
        pc = 0x5ac846; continue;
      case 0x5ac846:
        R.esi = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5ac846: mov esi, dword ptr [esi + 0x112c]
        pc = 0x5ac7d5; continue; // 5ac84c: jmp 0x5ac7d5
      case 0x5ac84e:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5ac84e: mov edx, dword ptr [ebp + 0x14]
        R.push((R.ebp >>> 0)); // 5ac851: push ebp
        R.push((R.edx >>> 0)); // 5ac852: push edx
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5ac853: call 0x48dd70
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ac858: movsx ecx, al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ac85b: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ac85d: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ac860: mov ax, word ptr [ebp + 0x2a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5ac864: lea edx, [eax + eax*2]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ac867: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ac869: mov al, byte ptr [ebp + 0x3f]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ac86c: add edx, eax
        R.edx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 5ac86e: mov edx, dword ptr [esi + edx*4]
        R.ebx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5ac871: mov ebx, dword ptr [edx + ecx*4]
        R.ecx = ((R.ebx >>> 0)) | 0; // 5ac874: mov ecx, ebx
        R.eax = (R.m.u32(((R.ebx + 0x2) | 0) >>> 0)) | 0; // 5ac876: mov eax, dword ptr [ebx + 2]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5ac879: mov dword ptr [ebx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ac87c: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ac881: cmp eax, edi
        if (R.zf) { pc = 0x5ac8fd; continue; } // 5ac883: je 0x5ac8fd
        pc = 0x5ac885; continue;
      case 0x5ac885:
        R.ecx = (0x4f) | 0; // 5ac885: mov ecx, 0x4f
        R.edi = ((R.ebp >>> 0)) | 0; // 5ac88a: mov edi, ebp
        R.esi = ((R.eax >>> 0)) | 0; // 5ac88c: mov esi, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ac88e: xor edx, edx
        R.str('repe cmpsb'); // 5ac890: repe cmpsb byte ptr [esi], byte ptr es:[edi]
        if (R.zf) { pc = 0x5ac8ff; continue; } // 5ac892: je 0x5ac8ff
        pc = 0x5ac894; continue;
      case 0x5ac894:
        R.ecx = ((R.ebx >>> 0)) | 0; // 5ac894: mov ecx, ebx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ac896: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ac89b: test eax, eax
        if (!R.zf) { pc = 0x5ac885; continue; } // 5ac89d: jne 0x5ac885
        pc = 0x5ac89f; continue;
      case 0x5ac89f:
        pc = 0x5ac8fd; continue; // 5ac89f: jmp 0x5ac8fd
      case 0x5ac8a1:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5ac8a1: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 5ac8a5: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 5ac8ac: push eax
        R.push((R.ecx >>> 0)); // 5ac8ad: push ecx
        R.push((R.edi >>> 0)); // 5ac8ae: push edi
        R.push((R.edi >>> 0)); // 5ac8af: push edi
        R.push(0x9cc208); // 5ac8b0: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ac8b5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ac8ba: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5ac8bd: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 5ac8c1: lea eax, [esp + 0x114]
        R.push(0x7cf); // 5ac8c8: push 0x7cf
        R.push((R.edx >>> 0)); // 5ac8cd: push edx
        R.push((R.eax >>> 0)); // 5ac8ce: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ac8cf: call 0x90d130
        R.push((R.eax >>> 0)); // 5ac8d4: push eax
        R.push(0x9870e8); // 5ac8d5: push 0x9870e8
        R.push(0xae24d0); // 5ac8da: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ac8df: call 0x944c9f
        R.push((R.edi >>> 0)); // 5ac8e4: push edi
        R.push(0xae24d0); // 5ac8e5: push 0xae24d0
        R.push(0x9870e0); // 5ac8ea: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ac8ef: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ac8f4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5ac8f7: mov dword ptr [0xb67a34], edi
        pc = 0x5ac8fd; continue;
      case 0x5ac8fd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ac8fd: xor eax, eax
        pc = 0x5ac8ff; continue;
      case 0x5ac8ff:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5ac8ff: mov ecx, dword ptr [esp + 0x214]
        R.edi = (R.pop()) | 0; // 5ac906: pop edi
        R.esi = (R.pop()) | 0; // 5ac907: pop esi
        R.ebp = (R.pop()) | 0; // 5ac908: pop ebp
        R.ebx = (R.pop()) | 0; // 5ac909: pop ebx
        /* fs */ // 5ac90a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5ac911: add esp, 0x210
        return R.ret(1); // 5ac917: ret 4
      default: throw new Error(`f_5ac7a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
