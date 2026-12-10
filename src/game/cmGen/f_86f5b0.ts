// 0x86f5b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549f70=4tc, 54cdb0=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86f5b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86f5b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x86f5b0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 86f5b0: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 86f5b6: push ebx
        R.push((R.ebp >>> 0)); // 86f5b7: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 86f5b8: mov ebp, dword ptr [esp + 0x21c]
        R.push((R.esi >>> 0)); // 86f5bf: push esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86f5c0: test ebp, ebp
        R.push((R.edi >>> 0)); // 86f5c2: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 86f5c3: mov ebx, ecx
        if (R.zf) { pc = 0x86f696; continue; } // 86f5c5: je 0x86f696
        pc = 0x86f5cb; continue;
      case 0x86f5cb:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 86f5cb: mov eax, dword ptr [0xae2364]
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86f5d0: mov edi, dword ptr [ebp]
        R.ecx = (((R.eax + -0x10) | 0)) | 0; // 86f5d3: lea ecx, [eax - 0x10]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 86f5d6: cmp edi, ecx
        if (R.cL) { pc = 0x86f616; continue; } // 86f5d8: jl 0x86f616
        pc = 0x86f5da; continue;
      case 0x86f5da:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 86f5da: cmp edi, eax
        if (!R.cL) { pc = 0x86f616; continue; } // 86f5dc: jge 0x86f616
        pc = 0x86f5de; continue;
      case 0x86f5de:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86f5de: mov cl, byte ptr [ebp + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 86f5e1: test cl, cl
        if (R.zf) { pc = 0x86f713; continue; } // 86f5e3: je 0x86f713
        pc = 0x86f5e9; continue;
      case 0x86f5e9:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 86f5e9: cmp cl, 5
        if (R.zf) { pc = 0x86f713; continue; } // 86f5ec: je 0x86f713
        pc = 0x86f5f2; continue;
      case 0x86f5f2:
        R.edx = ((R.edi >>> 0)) | 0; // 86f5f2: mov edx, edi
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 86f5f4: mov ecx, dword ptr [ebx + 8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86f5f7: sub edx, eax
        R.eax = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 86f5f9: mov eax, dword ptr [0xae2368]
        R.edx = (((R.edx + R.eax + 0x10) | 0)) | 0; // 86f5fe: lea edx, [edx + eax + 0x10]
        R.eax = (((R.edx * 8) | 0)) | 0; // 86f602: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 86f609: sub eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 86f60b: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86f60e: lea edx, [eax + eax*4]
        R.esi = (((R.ecx + R.edx * 2) | 0)) | 0; // 86f611: lea esi, [ecx + edx*2]
        pc = 0x86f638; continue; // 86f614: jmp 0x86f638
      case 0x86f616:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 86f616: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86f619: test eax, eax
        if (R.zf) { pc = 0x86f713; continue; } // 86f61b: je 0x86f713
        pc = 0x86f621; continue;
      case 0x86f621:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86f621: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 86f623: mov ecx, dword ptr [ebx + 8]
        R.eax = (((R.edx * 8) | 0)) | 0; // 86f626: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 86f62d: sub eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 86f62f: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86f632: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 86f635: lea esi, [ecx + eax*2]
        pc = 0x86f638; continue;
      case 0x86f638:
        R.eax = (R.m.u32(((R.esi + 0x86) | 0) >>> 0)) | 0; // 86f638: mov eax, dword ptr [esi + 0x86]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 86f63e: cmp eax, -1
        if (R.zf) { pc = 0x86f708; continue; } // 86f641: je 0x86f708
        pc = 0x86f647; continue;
      case 0x86f647:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86f647: cmp eax, edi
        if (R.zf) { pc = 0x86f72b; continue; } // 86f649: je 0x86f72b
        pc = 0x86f64f; continue;
      case 0x86f64f:
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 86f64f: mov edx, dword ptr [ebp + 0x69]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86f652: mov edx, dword ptr [edx]
        R.eax = (((R.edx * 8) | 0)) | 0; // 86f654: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 86f65b: sub eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 86f65d: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86f660: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 86f663: lea edx, [ecx + eax*2]
        R.ecx = (0x34) | 0; // 86f666: mov ecx, 0x34
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86f66b: xor eax, eax
        R.edi = ((R.edx >>> 0)) | 0; // 86f66d: mov edi, edx
        R.str('rep stosd'); // 86f66f: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 86f671: stosw word ptr es:[edi], ax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 86f673: or eax, 0xffffffff
        R.m.w32(((R.edx + 0x86) | 0) >>> 0, (R.eax >>> 0)); // 86f676: mov dword ptr [edx + 0x86], eax
        R.m.w32(((R.edx + 0xc2) | 0) >>> 0, (R.eax >>> 0)); // 86f67c: mov dword ptr [edx + 0xc2], eax
        R.m.w32(((R.edx + 0xc6) | 0) >>> 0, (R.eax >>> 0)); // 86f682: mov dword ptr [edx + 0xc6], eax
        R.m.w32(((R.edx + 0x4a) | 0) >>> 0, (R.eax >>> 0)); // 86f688: mov dword ptr [edx + 0x4a], eax
        R.m.w32(((R.edx + 0x5e) | 0) >>> 0, (R.eax >>> 0)); // 86f68b: mov dword ptr [edx + 0x5e], eax
        R.m.w32(((R.edx + 0x72) | 0) >>> 0, (R.eax >>> 0)); // 86f68e: mov dword ptr [edx + 0x72], eax
        pc = 0x86f5cb; continue; // 86f691: jmp 0x86f5cb
      case 0x86f696:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 86f696: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 86f69a: lea edx, [esp + 0x120]
        R.push((R.ecx >>> 0)); // 86f6a1: push ecx
        R.push((R.edx >>> 0)); // 86f6a2: push edx
        R.push(0x0); // 86f6a3: push 0
        R.push(0x0); // 86f6a5: push 0
        R.push(0xa83b78); // 86f6a7: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86f6ac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86f6b1: add esp, 0x14
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 86f6b4: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 86f6b8: lea ecx, [esp + 0x120]
        R.push(0xf6e); // 86f6bf: push 0xf6e
        R.push((R.eax >>> 0)); // 86f6c4: push eax
        R.push((R.ecx >>> 0)); // 86f6c5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86f6c6: call 0x90d130
        R.push((R.eax >>> 0)); // 86f6cb: push eax
        R.push(0x9870e8); // 86f6cc: push 0x9870e8
        R.push(0xae24d0); // 86f6d1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86f6d6: call 0x944c9f
        R.push(0x0); // 86f6db: push 0
        R.push(0xae24d0); // 86f6dd: push 0xae24d0
        R.push(0x9870e0); // 86f6e2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86f6e7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86f6ec: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86f6ef: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86f6f9: xor eax, eax
        R.edi = (R.pop()) | 0; // 86f6fb: pop edi
        R.esi = (R.pop()) | 0; // 86f6fc: pop esi
        R.ebp = (R.pop()) | 0; // 86f6fd: pop ebp
        R.ebx = (R.pop()) | 0; // 86f6fe: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 86f6ff: add esp, 0x210
        return R.ret(2); // 86f705: ret 8
      case 0x86f708:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 86f708: mov eax, dword ptr [esp + 0x228]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86f70f: test eax, eax
        if (!R.zf) { pc = 0x86f722; continue; } // 86f711: jne 0x86f722
        pc = 0x86f713; continue;
      case 0x86f713:
        R.edi = (R.pop()) | 0; // 86f713: pop edi
        R.esi = (R.pop()) | 0; // 86f714: pop esi
        R.ebp = (R.pop()) | 0; // 86f715: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86f716: xor eax, eax
        R.ebx = (R.pop()) | 0; // 86f718: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 86f719: add esp, 0x210
        return R.ret(2); // 86f71f: ret 8
      case 0x86f722:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86f722: mov edx, dword ptr [ebp]
        R.m.w32(((R.esi + 0x86) | 0) >>> 0, (R.edx >>> 0)); // 86f725: mov dword ptr [esi + 0x86], edx
        pc = 0x86f72b; continue;
      case 0x86f72b:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 86f72b: mov eax, dword ptr [ebp + 0x39]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 86f72e: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86f730: cmp eax, edi
        if (R.zf) { pc = 0x86f753; continue; } // 86f732: je 0x86f753
        pc = 0x86f734; continue;
      case 0x86f734:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 86f734: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86f737: cmp eax, edi
        if (R.zf) { pc = 0x86f753; continue; } // 86f739: je 0x86f753
        pc = 0x86f73b; continue;
      case 0x86f73b:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86f73b: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esi + 0xc2) | 0) >>> 0)) | 0; // 86f73d: mov ecx, dword ptr [esi + 0xc2]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86f743: cmp eax, ecx
        if (R.zf) { pc = 0x86f753; continue; } // 86f745: je 0x86f753
        pc = 0x86f747; continue;
      case 0x86f747:
        R.m.w32(((R.esi + 0xc2) | 0) >>> 0, (R.eax >>> 0)); // 86f747: mov dword ptr [esi + 0xc2], eax
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.edi >>> 0)); // 86f74d: mov dword ptr [esi + 0xba], edi
        pc = 0x86f753; continue;
      case 0x86f753:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 86f753: mov eax, dword ptr [ebp + 0x24]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86f756: cmp eax, edi
        if (R.zf) { pc = 0x86f779; continue; } // 86f758: je 0x86f779
        pc = 0x86f75a; continue;
      case 0x86f75a:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 86f75a: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86f75d: cmp eax, edi
        if (R.zf) { pc = 0x86f779; continue; } // 86f75f: je 0x86f779
        pc = 0x86f761; continue;
      case 0x86f761:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86f761: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esi + 0xc6) | 0) >>> 0)) | 0; // 86f763: mov ecx, dword ptr [esi + 0xc6]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86f769: cmp eax, ecx
        if (R.zf) { pc = 0x86f779; continue; } // 86f76b: je 0x86f779
        pc = 0x86f76d; continue;
      case 0x86f76d:
        R.m.w32(((R.esi + 0xc6) | 0) >>> 0, (R.eax >>> 0)); // 86f76d: mov dword ptr [esi + 0xc6], eax
        R.m.w32(((R.esi + 0xbe) | 0) >>> 0, (R.edi >>> 0)); // 86f773: mov dword ptr [esi + 0xbe], edi
        pc = 0x86f779; continue;
      case 0x86f779:
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 86f779: mov eax, dword ptr [0xdd6ec8]
        R.ecx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 86f77e: mov ecx, dword ptr [0xdd6ecc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86f784: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 86f78b: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 86f78f: mov dword ptr [esp + 0x1c], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86f793: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 86f798: cmp cx, dx
        if (!R.cBE) { pc = 0x86f939; continue; } // 86f79b: ja 0x86f939
        pc = 0x86f7a1; continue;
      case 0x86f7a1:
        if (R.cf) { pc = 0x86f7b9; continue; } // 86f7a1: jb 0x86f7b9
        pc = 0x86f7a3; continue;
      case 0x86f7a3:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 86f7a3: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 86f7a5: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 86f7ac: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 86f7af: mov eax, edx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86f7b1: cmp eax, edi
        if (!R.zf) { pc = 0x86f939; continue; } // 86f7b3: jne 0x86f939
        pc = 0x86f7b9; continue;
      case 0x86f7b9:
        R.sub(R.m.u32(((R.esi + 0x4a) | 0) >>> 0), 0xffffffff, 32); // 86f7b9: cmp dword ptr [esi + 0x4a], -1
        if (!R.zf) { pc = 0x86f7fe; continue; } // 86f7bd: jne 0x86f7fe
        pc = 0x86f7bf; continue;
      case 0x86f7bf:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 86f7bf: mov eax, dword ptr [ebp + 0x39]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86f7c2: cmp eax, edi
        if (R.zf) { pc = 0x86f7fe; continue; } // 86f7c4: je 0x86f7fe
        pc = 0x86f7c6; continue;
      case 0x86f7c6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86f7c6: mov eax, dword ptr [eax]
        R.ebp = (R.add((R.ebp >>> 0), 0x3e, 32)) | 0; // 86f7c8: add ebp, 0x3e
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 86f7cb: lea ecx, [esp + 0x18]
        R.push((R.ebp >>> 0)); // 86f7cf: push ebp
        R.push((R.ecx >>> 0)); // 86f7d0: push ecx
        R.ecx = (((R.esi + 0x4e) | 0)) | 0; // 86f7d1: lea ecx, [esi + 0x4e]
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.eax >>> 0)); // 86f7d4: mov dword ptr [esi + 0x4a], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86f7d7: call 0x417c10
        R.push(0xffffffff); // 86f7dc: push -1
        R.push(0x7b7); // 86f7de: push 0x7b7
        R.push(0xb); // 86f7e3: push 0xb
        R.push(0xd); // 86f7e5: push 0xd
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 86f7e7: lea ecx, [esp + 0x28]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 86f7eb: call 0x549f70
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86f7f0: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 86f7f4: push eax
        R.push((R.edx >>> 0)); // 86f7f5: push edx
        R.ecx = (((R.esi + 0x56) | 0)) | 0; // 86f7f6: lea ecx, [esi + 0x56]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86f7f9: call 0x417c10
        pc = 0x86f7fe; continue;
      case 0x86f7fe:
        R.ecx = (R.m.u32(((R.esi + 0x5e) | 0) >>> 0)) | 0; // 86f7fe: mov ecx, dword ptr [esi + 0x5e]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 86f801: or eax, 0xffffffff
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 86f804: cmp ecx, eax
        if (!R.zf) { pc = 0x86f82b; continue; } // 86f806: jne 0x86f82b
        pc = 0x86f808; continue;
      case 0x86f808:
        R.eax = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 86f808: mov eax, dword ptr [esi + 0x4a]
        R.ecx = (((R.esi + 0x4e) | 0)) | 0; // 86f80b: lea ecx, [esi + 0x4e]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86f80e: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 86f812: push ecx
        R.push((R.edx >>> 0)); // 86f813: push edx
        R.ecx = (((R.esi + 0x62) | 0)) | 0; // 86f814: lea ecx, [esi + 0x62]
        R.m.w32(((R.esi + 0x5e) | 0) >>> 0, (R.eax >>> 0)); // 86f817: mov dword ptr [esi + 0x5e], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86f81a: call 0x417c10
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 86f81f: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 86f823: push 0xae2c90
        R.push((R.eax >>> 0)); // 86f828: push eax
        pc = 0x86f87a; continue; // 86f829: jmp 0x86f87a
      case 0x86f82b:
        R.sub(R.m.u32(((R.esi + 0x4a) | 0) >>> 0), (R.eax >>> 0), 32); // 86f82b: cmp dword ptr [esi + 0x4a], eax
        if (R.zf) { pc = 0x86f882; continue; } // 86f82e: je 0x86f882
        pc = 0x86f830; continue;
      case 0x86f830:
        R.edx = (R.m.u32(((R.esi + 0x66) | 0) >>> 0)) | 0; // 86f830: mov edx, dword ptr [esi + 0x66]
        R.eax = (R.m.u32(((R.esi + 0x62) | 0) >>> 0)) | 0; // 86f833: mov eax, dword ptr [esi + 0x62]
        R.edi = (((R.esi + 0x62) | 0)) | 0; // 86f836: lea edi, [esi + 0x62]
        R.push((R.edx >>> 0)); // 86f839: push edx
        R.ecx = (((R.esi + 0x6a) | 0)) | 0; // 86f83a: lea ecx, [esi + 0x6a]
        R.push((R.eax >>> 0)); // 86f83d: push eax
        R.ebx = (((R.esi + 0x4e) | 0)) | 0; // 86f83e: lea ebx, [esi + 0x4e]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 86f841: call 0x54cdb0
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 86f846: mov ecx, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86f849: mov edx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 86f84b: push ecx
        R.push((R.edx >>> 0)); // 86f84c: push edx
        R.ecx = (0xae2c90) | 0; // 86f84d: mov ecx, 0xae2c90
        R.ebp = ((R.eax >>> 0)) | 0; // 86f852: mov ebp, eax
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 86f854: call 0x54cdb0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86f859: cmp eax, ebp
        if (R.cLE) { pc = 0x86f882; continue; } // 86f85b: jle 0x86f882
        pc = 0x86f85d; continue;
      case 0x86f85d:
        R.eax = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 86f85d: mov eax, dword ptr [esi + 0x4a]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 86f860: lea ecx, [esp + 0x10]
        R.push((R.ebx >>> 0)); // 86f864: push ebx
        R.push((R.ecx >>> 0)); // 86f865: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 86f866: mov ecx, edi
        R.m.w32(((R.esi + 0x5e) | 0) >>> 0, (R.eax >>> 0)); // 86f868: mov dword ptr [esi + 0x5e], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86f86b: call 0x417c10
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86f870: lea edx, [esp + 0x10]
        R.push(0xae2c90); // 86f874: push 0xae2c90
        R.push((R.edx >>> 0)); // 86f879: push edx
        pc = 0x86f87a; continue;
      case 0x86f87a:
        R.ecx = (((R.esi + 0x6a) | 0)) | 0; // 86f87a: lea ecx, [esi + 0x6a]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86f87d: call 0x417c10
        pc = 0x86f882; continue;
      case 0x86f882:
        R.eax = (R.m.u32(((R.esi + 0x72) | 0) >>> 0)) | 0; // 86f882: mov eax, dword ptr [esi + 0x72]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 86f885: cmp eax, -1
        if (!R.zf) { pc = 0x86f8b0; continue; } // 86f888: jne 0x86f8b0
        pc = 0x86f88a; continue;
      case 0x86f88a:
        R.eax = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 86f88a: mov eax, dword ptr [esi + 0x4a]
        R.ecx = (((R.esi + 0x4e) | 0)) | 0; // 86f88d: lea ecx, [esi + 0x4e]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86f890: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 86f894: push ecx
        R.push((R.edx >>> 0)); // 86f895: push edx
        R.ecx = (((R.esi + 0x76) | 0)) | 0; // 86f896: lea ecx, [esi + 0x76]
        R.m.w32(((R.esi + 0x72) | 0) >>> 0, (R.eax >>> 0)); // 86f899: mov dword ptr [esi + 0x72], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86f89c: call 0x417c10
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 86f8a1: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 86f8a5: push 0xae2c90
        R.push((R.eax >>> 0)); // 86f8aa: push eax
        pc = 0x86f931; continue; // 86f8ab: jmp 0x86f931
      case 0x86f8b0:
        R.ecx = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 86f8b0: mov ecx, dword ptr [esi + 0x4a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 86f8b3: cmp eax, ecx
        if (!R.zf) { pc = 0x86f8e2; continue; } // 86f8b5: jne 0x86f8e2
        pc = 0x86f8b7; continue;
      case 0x86f8b7:
        R.eax = (R.m.u32(((R.esi + 0x4e) | 0) >>> 0)) | 0; // 86f8b7: mov eax, dword ptr [esi + 0x4e]
        R.edx = (R.m.u32(((R.esi + 0x52) | 0) >>> 0)) | 0; // 86f8ba: mov edx, dword ptr [esi + 0x52]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 86f8bd: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 86f8c1: mov dword ptr [esp + 0x1c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 86f8c5: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x78) | 0) >>> 0), 16); // 86f8ca: cmp dx, word ptr [esi + 0x78]
        if (!R.zf) { pc = 0x86f8e2; continue; } // 86f8ce: jne 0x86f8e2
        pc = 0x86f8d0; continue;
      case 0x86f8d0:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x76) | 0) >>> 0), 16); // 86f8d0: cmp ax, word ptr [esi + 0x76]
        if (!R.zf) { pc = 0x86f8e2; continue; } // 86f8d4: jne 0x86f8e2
        pc = 0x86f8d6; continue;
      case 0x86f8d6:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 86f8d6: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 86f8da: push 0xae2c90
        R.push((R.eax >>> 0)); // 86f8df: push eax
        pc = 0x86f931; continue; // 86f8e0: jmp 0x86f931
      case 0x86f8e2:
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 86f8e2: cmp ecx, -1
        if (R.zf) { pc = 0x86f939; continue; } // 86f8e5: je 0x86f939
        pc = 0x86f8e7; continue;
      case 0x86f8e7:
        R.edx = (R.m.u32(((R.esi + 0x7a) | 0) >>> 0)) | 0; // 86f8e7: mov edx, dword ptr [esi + 0x7a]
        R.eax = (R.m.u32(((R.esi + 0x76) | 0) >>> 0)) | 0; // 86f8ea: mov eax, dword ptr [esi + 0x76]
        R.edi = (((R.esi + 0x76) | 0)) | 0; // 86f8ed: lea edi, [esi + 0x76]
        R.push((R.edx >>> 0)); // 86f8f0: push edx
        R.ecx = (((R.esi + 0x7e) | 0)) | 0; // 86f8f1: lea ecx, [esi + 0x7e]
        R.push((R.eax >>> 0)); // 86f8f4: push eax
        R.ebx = (((R.esi + 0x4e) | 0)) | 0; // 86f8f5: lea ebx, [esi + 0x4e]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 86f8f8: call 0x54cdb0
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 86f8fd: mov ecx, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86f900: mov edx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 86f902: push ecx
        R.push((R.edx >>> 0)); // 86f903: push edx
        R.ecx = (0xae2c90) | 0; // 86f904: mov ecx, 0xae2c90
        R.ebp = ((R.eax >>> 0)) | 0; // 86f909: mov ebp, eax
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 86f90b: call 0x54cdb0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86f910: cmp eax, ebp
        if (!R.cL) { pc = 0x86f939; continue; } // 86f912: jge 0x86f939
        pc = 0x86f914; continue;
      case 0x86f914:
        R.eax = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 86f914: mov eax, dword ptr [esi + 0x4a]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 86f917: lea ecx, [esp + 0x10]
        R.push((R.ebx >>> 0)); // 86f91b: push ebx
        R.push((R.ecx >>> 0)); // 86f91c: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 86f91d: mov ecx, edi
        R.m.w32(((R.esi + 0x72) | 0) >>> 0, (R.eax >>> 0)); // 86f91f: mov dword ptr [esi + 0x72], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86f922: call 0x417c10
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 86f927: lea edx, [esp + 0x10]
        R.push(0xae2c90); // 86f92b: push 0xae2c90
        R.push((R.edx >>> 0)); // 86f930: push edx
        pc = 0x86f931; continue;
      case 0x86f931:
        R.ecx = (((R.esi + 0x7e) | 0)) | 0; // 86f931: lea ecx, [esi + 0x7e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86f934: call 0x417c10
        pc = 0x86f939; continue;
      case 0x86f939:
        R.eax = ((R.esi >>> 0)) | 0; // 86f939: mov eax, esi
        R.edi = (R.pop()) | 0; // 86f93b: pop edi
        R.esi = (R.pop()) | 0; // 86f93c: pop esi
        R.ebp = (R.pop()) | 0; // 86f93d: pop ebp
        R.ebx = (R.pop()) | 0; // 86f93e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 86f93f: add esp, 0x210
        return R.ret(2); // 86f945: ret 8
      default: throw new Error(`f_86f5b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
