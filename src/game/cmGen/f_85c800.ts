// 0x85c800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 85da00=5c, 85ddb0=2tc, 85de20=2tc, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85c800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85c800;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85c800:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 85c800: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 85c803: push ebx
        R.push((R.ebp >>> 0)); // 85c804: push ebp
        R.push((R.esi >>> 0)); // 85c805: push esi
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 85c806: mov esi, dword ptr [esp + 0x30]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 85c80a: xor ebp, ebp
        R.push((R.edi >>> 0)); // 85c80c: push edi
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 85c80d: cmp esi, ebp
        R.edi = ((R.ecx >>> 0)) | 0; // 85c80f: mov edi, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 85c811: mov dword ptr [esp + 0x14], ebp
        if (R.zf) { pc = 0x85c88e; continue; } // 85c815: je 0x85c88e
        pc = 0x85c817; continue;
      case 0x85c817:
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x1, 8); // 85c817: cmp byte ptr [edi + 0x18], 1
        if (R.zf) { pc = 0x85c838; continue; } // 85c81b: je 0x85c838
        pc = 0x85c81d; continue;
      case 0x85c81d:
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 85c81d: mov eax, dword ptr [edi + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 85c820: mov ecx, dword ptr [edi + 0xc]
        R.push(0x85e2f0); // 85c823: push 0x85e2f0
        R.push(0x10); // 85c828: push 0x10
        R.push((R.eax >>> 0)); // 85c82a: push eax
        R.push((R.ecx >>> 0)); // 85c82b: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 85c82c: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85c831: add esp, 0x10
        R.m.w8(((R.edi + 0x18) | 0) >>> 0, 0x1); // 85c834: mov byte ptr [edi + 0x18], 1
        pc = 0x85c838; continue;
      case 0x85c838:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85c838: mov edx, dword ptr [esi]
        R.ebx = (0x85e2f0) | 0; // 85c83a: mov ebx, 0x85e2f0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 85c83f: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 85c843: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 85c847: mov dword ptr [esp + 0x10], ebx
        pc = 0x85c84b; continue;
      case 0x85c84b:
        R.edx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 85c84b: mov edx, dword ptr [edi + 0x10]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 85c84e: mov eax, dword ptr [edi + 0xc]
        R.push((R.ebx >>> 0)); // 85c851: push ebx
        R.push(0x10); // 85c852: push 0x10
        R.push((R.edx >>> 0)); // 85c854: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 85c855: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 85c859: push eax
        R.push((R.ecx >>> 0)); // 85c85a: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 85c85b: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 85c860: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85c862: add esp, 0x14
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 85c865: cmp esi, ebp
        if (R.zf) { pc = 0x85c8fc; continue; } // 85c867: je 0x85c8fc
        pc = 0x85c86d; continue;
      case 0x85c86d:
        R.sub(R.m.u32(((R.edi + 0xc) | 0) >>> 0), (R.esi >>> 0), 32); // 85c86d: cmp dword ptr [edi + 0xc], esi
        if (!R.cf) { pc = 0x85c8fa; continue; } // 85c870: jae 0x85c8fa
        pc = 0x85c876; continue;
      case 0x85c876:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 85c876: lea edx, [esp + 0x18]
        R.esi = (R.sub((R.esi >>> 0), 0x10, 32)) | 0; // 85c87a: sub esi, 0x10
        R.push((R.edx >>> 0)); // 85c87d: push edx
        R.push((R.esi >>> 0)); // 85c87e: push esi
        R.callInd((R.ebx >>> 0)); // 85c87f: call ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85c881: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c884: test eax, eax
        if (!R.zf) { pc = 0x85c8f7; continue; } // 85c886: jne 0x85c8f7
        pc = 0x85c888; continue;
      case 0x85c888:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 85c888: cmp esi, ebp
        if (!R.zf) { pc = 0x85c86d; continue; } // 85c88a: jne 0x85c86d
        pc = 0x85c88c; continue;
      case 0x85c88c:
        pc = 0x85c8fa; continue; // 85c88c: jmp 0x85c8fa
      case 0x85c88e:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 85c88e: mov esi, dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85c892: mov al, byte ptr [edi + 0x18]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 85c895: cmp esi, ebp
        if (R.zf) { pc = 0x85c8d3; continue; } // 85c897: je 0x85c8d3
        pc = 0x85c899; continue;
      case 0x85c899:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 85c899: cmp al, 2
        if (R.zf) { pc = 0x85c8b8; continue; } // 85c89b: je 0x85c8b8
        pc = 0x85c89d; continue;
      case 0x85c89d:
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 85c89d: mov eax, dword ptr [edi + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 85c8a0: mov ecx, dword ptr [edi + 0xc]
        R.push(0x85e320); // 85c8a3: push 0x85e320
        R.push(0x10); // 85c8a8: push 0x10
        R.push((R.eax >>> 0)); // 85c8aa: push eax
        R.push((R.ecx >>> 0)); // 85c8ab: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 85c8ac: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85c8b1: add esp, 0x10
        R.m.w8(((R.edi + 0x18) | 0) >>> 0, 0x2); // 85c8b4: mov byte ptr [edi + 0x18], 2
        pc = 0x85c8b8; continue;
      case 0x85c8b8:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85c8b8: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x85e320); // 85c8ba: mov dword ptr [esp + 0x10], 0x85e320
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85c8c2: mov ebx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 85c8c6: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 85c8ca: mov dword ptr [esp + 0x24], ebp
        pc = 0x85c84b; continue; // 85c8ce: jmp 0x85c84b
      case 0x85c8d3:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 85c8d3: cmp al, 3
        if (R.zf) { pc = 0x85c8f2; continue; } // 85c8d5: je 0x85c8f2
        pc = 0x85c8d7; continue;
      case 0x85c8d7:
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 85c8d7: mov eax, dword ptr [edi + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 85c8da: mov ecx, dword ptr [edi + 0xc]
        R.push(0x85e350); // 85c8dd: push 0x85e350
        R.push(0x10); // 85c8e2: push 0x10
        R.push((R.eax >>> 0)); // 85c8e4: push eax
        R.push((R.ecx >>> 0)); // 85c8e5: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 85c8e6: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85c8eb: add esp, 0x10
        R.m.w8(((R.edi + 0x18) | 0) >>> 0, 0x3); // 85c8ee: mov byte ptr [edi + 0x18], 3
        pc = 0x85c8f2; continue;
      case 0x85c8f2:
        R.esi = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 85c8f2: mov esi, dword ptr [edi + 0xc]
        pc = 0x85c8fa; continue; // 85c8f5: jmp 0x85c8fa
      case 0x85c8f7:
        R.esi = (R.add((R.esi >>> 0), 0x10, 32)) | 0; // 85c8f7: add esi, 0x10
        pc = 0x85c8fa; continue;
      case 0x85c8fa:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 85c8fa: cmp esi, ebp
        pc = 0x85c8fc; continue;
      case 0x85c8fc:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 85c8fc: mov ebx, dword ptr [esp + 0x2c]
        if (R.zf) { pc = 0x85cb6a; continue; } // 85c900: je 0x85cb6a
        pc = 0x85c906; continue;
      case 0x85c906:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1e, 16); // 85c906: cmp bp, 0x1e
        if (!R.cL) { pc = 0x85cb18; continue; } // 85c90a: jge 0x85cb18
        pc = 0x85c910; continue;
      case 0x85c910:
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 85c910: mov eax, dword ptr [edi + 0x10]
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 85c913: mov edx, dword ptr [edi + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff, 32)) | 0; // 85c916: add eax, 0xfffffff
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 85c91b: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85c91e: add eax, edx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 85c920: cmp esi, eax
        if (R.zf) { pc = 0x85cb18; continue; } // 85c922: je 0x85cb18
        pc = 0x85c928; continue;
      case 0x85c928:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85c928: mov ecx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((0xa835a4) | 0) >>> 0)) | 0; // 85c92b: mov eax, dword ptr [0xa835a4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 85c930: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 85c932: cmp edx, eax
        if (R.zf) { pc = 0x85cb0f; continue; } // 85c934: je 0x85cb0f
        pc = 0x85c93a; continue;
      case 0x85c93a:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 85c93a: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c93e: test eax, eax
        if (R.zf) { pc = 0x85c979; continue; } // 85c940: je 0x85c979
        pc = 0x85c942; continue;
      case 0x85c942:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 85c942: mov ecx, dword ptr [esp + 0x40]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85c946: test ecx, ecx
        if (R.zf) { pc = 0x85c979; continue; } // 85c948: je 0x85c979
        pc = 0x85c94a; continue;
      case 0x85c94a:
        R.push((R.eax >>> 0)); // 85c94a: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 85c94b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85c950: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c953: test eax, eax
        if (!R.zf) { pc = 0x85c979; continue; } // 85c955: jne 0x85c979
        pc = 0x85c957; continue;
      case 0x85c957:
        R.sub((R.ebx >>> 0), 0x40, 32); // 85c957: cmp ebx, 0x40
        if (!R.cL) { pc = 0x85c979; continue; } // 85c95a: jge 0x85c979
        pc = 0x85c95c; continue;
      case 0x85c95c:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 85c95c: mov ecx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85c960: mov eax, dword ptr [esi + 0xc]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x69) | 0) >>> 0), 32); // 85c963: cmp eax, dword ptr [ecx + 0x69]
        if (R.zf) { pc = 0x85cb0e; continue; } // 85c966: je 0x85cb0e
        pc = 0x85c96c; continue;
      case 0x85c96c:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 85c96c: mov edx, dword ptr [esp + 0x40]
        R.sub((R.eax >>> 0), R.m.u32(((R.edx + 0x69) | 0) >>> 0), 32); // 85c970: cmp eax, dword ptr [edx + 0x69]
        if (R.zf) { pc = 0x85cb0e; continue; } // 85c973: je 0x85cb0e
        pc = 0x85c979; continue;
      case 0x85c979:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 85c979: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c97d: test eax, eax
        if (!R.zf) { pc = 0x85c989; continue; } // 85c97f: jne 0x85c989
        pc = 0x85c981; continue;
      case 0x85c981:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 85c981: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c985: test eax, eax
        if (R.zf) { pc = 0x85c99e; continue; } // 85c987: je 0x85c99e
        pc = 0x85c989; continue;
      case 0x85c989:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 85c989: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 85c98d: push eax
        R.push((R.esi >>> 0)); // 85c98e: push esi
        R.callInd(R.m.u32(((R.esp + 0x18) | 0) >>> 0)); // 85c98f: call dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85c993: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c996: test eax, eax
        if (!R.zf) { pc = 0x85cb18; continue; } // 85c998: jne 0x85cb18
        pc = 0x85c99e; continue;
      case 0x85c99e:
        R.eax = ((R.ebx >>> 0)) | 0; // 85c99e: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x40, 32)) | 0; // 85c9a0: and eax, 0x40
        if (!R.zf) { pc = 0x85ca19; continue; } // 85c9a3: jne 0x85ca19
        pc = 0x85c9a5; continue;
      case 0x85c9a5:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 85c9a5: test bl, 0x80
        if (!R.zf) { pc = 0x85ca19; continue; } // 85c9a8: jne 0x85ca19
        pc = 0x85c9aa; continue;
      case 0x85c9aa:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x7f, 8); // 85c9aa: test bh, 0x7f
        if (!R.zf) { pc = 0x85ca19; continue; } // 85c9ad: jne 0x85ca19
        pc = 0x85c9af; continue;
      case 0x85c9af:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 85c9af: test bl, 4
        if (R.zf) { pc = 0x85c9bf; continue; } // 85c9b2: je 0x85c9bf
        pc = 0x85c9b4; continue;
      case 0x85c9b4:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 85c9b4: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c9b7: test eax, eax
        if (R.zf) { pc = 0x85cb0f; continue; } // 85c9b9: je 0x85cb0f
        pc = 0x85c9bf; continue;
      case 0x85c9bf:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 85c9bf: test bl, 2
        if (R.zf) { pc = 0x85c9cf; continue; } // 85c9c2: je 0x85c9cf
        pc = 0x85c9c4; continue;
      case 0x85c9c4:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 85c9c4: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c9c7: test eax, eax
        if (!R.zf) { pc = 0x85cb0f; continue; } // 85c9c9: jne 0x85cb0f
        pc = 0x85c9cf; continue;
      case 0x85c9cf:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 85c9cf: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85c9d3: mov edx, dword ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 85c9d6: push ecx
        R.push((R.edx >>> 0)); // 85c9d7: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 85c9d8: mov ecx, edi
        R.call(0x85ddb0, { n: 2, thisEcx: true, calleeClean: true }); // 85c9da: call 0x85ddb0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85c9df: test eax, eax
        if (R.zf) { pc = 0x85cb0e; continue; } // 85c9e1: je 0x85cb0e
        pc = 0x85c9e7; continue;
      case 0x85c9e7:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 85c9e7: mov eax, dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 85c9eb: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 85c9ef: mov edx, dword ptr [esp + 0x3c]
        R.push((R.eax >>> 0)); // 85c9f3: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85c9f4: mov eax, dword ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 85c9f7: push ecx
        R.push((R.edx >>> 0)); // 85c9f8: push edx
        R.push((R.ebx >>> 0)); // 85c9f9: push ebx
        R.push((R.eax >>> 0)); // 85c9fa: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 85c9fb: mov ecx, edi
        R.call(0x85da00, { n: 5, thisEcx: false, calleeClean: true }); // 85c9fd: call 0x85da00
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 85ca02: cmp eax, dword ptr [esp + 0x14]
        if (R.cLE) { pc = 0x85cb0e; continue; } // 85ca06: jle 0x85cb0e
        pc = 0x85ca0c; continue;
      case 0x85ca0c:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 85ca0c: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 85ca10: mov dword ptr [esp + 0x2c], esi
        pc = 0x85cb0e; continue; // 85ca14: jmp 0x85cb0e
      case 0x85ca19:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 85ca19: mov ecx, dword ptr [esi + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85ca1c: test ecx, ecx
        if (!R.zf) { pc = 0x85cb0f; continue; } // 85ca1e: jne 0x85cb0f
        pc = 0x85ca24; continue;
      case 0x85ca24:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ca24: test eax, eax
        if (R.zf) { pc = 0x85ca3b; continue; } // 85ca26: je 0x85ca3b
        pc = 0x85ca28; continue;
      case 0x85ca28:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85ca28: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 85ca2b: cdq 
        R.ecx = (0x9) | 0; // 85ca2c: mov ecx, 9
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85ca31: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 85ca33: test edx, edx
        if (R.zf) { pc = 0x85cae7; continue; } // 85ca35: je 0x85cae7
        pc = 0x85ca3b; continue;
      case 0x85ca3b:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 85ca3b: test bl, 0x80
        if (R.zf) { pc = 0x85ca54; continue; } // 85ca3e: je 0x85ca54
        pc = 0x85ca40; continue;
      case 0x85ca40:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85ca40: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 85ca43: cdq 
        R.ecx = (0x9) | 0; // 85ca44: mov ecx, 9
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85ca49: idiv ecx
        R.sub((R.edx >>> 0), 0x1, 32); // 85ca4b: cmp edx, 1
        if (R.zf) { pc = 0x85cae7; continue; } // 85ca4e: je 0x85cae7
        pc = 0x85ca54; continue;
      case 0x85ca54:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x1, 8); // 85ca54: test bh, 1
        if (R.zf) { pc = 0x85ca69; continue; } // 85ca57: je 0x85ca69
        pc = 0x85ca59; continue;
      case 0x85ca59:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85ca59: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 85ca5c: cdq 
        R.ecx = (0x9) | 0; // 85ca5d: mov ecx, 9
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85ca62: idiv ecx
        R.sub((R.edx >>> 0), 0x2, 32); // 85ca64: cmp edx, 2
        if (R.zf) { pc = 0x85cae7; continue; } // 85ca67: je 0x85cae7
        pc = 0x85ca69; continue;
      case 0x85ca69:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x2, 8); // 85ca69: test bh, 2
        if (R.zf) { pc = 0x85ca7e; continue; } // 85ca6c: je 0x85ca7e
        pc = 0x85ca6e; continue;
      case 0x85ca6e:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85ca6e: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 85ca71: cdq 
        R.ecx = (0x9) | 0; // 85ca72: mov ecx, 9
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85ca77: idiv ecx
        R.sub((R.edx >>> 0), 0x3, 32); // 85ca79: cmp edx, 3
        if (R.zf) { pc = 0x85cae7; continue; } // 85ca7c: je 0x85cae7
        pc = 0x85ca7e; continue;
      case 0x85ca7e:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x4, 8); // 85ca7e: test bh, 4
        if (R.zf) { pc = 0x85ca93; continue; } // 85ca81: je 0x85ca93
        pc = 0x85ca83; continue;
      case 0x85ca83:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85ca83: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 85ca86: cdq 
        R.ecx = (0x9) | 0; // 85ca87: mov ecx, 9
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85ca8c: idiv ecx
        R.sub((R.edx >>> 0), 0x4, 32); // 85ca8e: cmp edx, 4
        if (R.zf) { pc = 0x85cae7; continue; } // 85ca91: je 0x85cae7
        pc = 0x85ca93; continue;
      case 0x85ca93:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x8, 8); // 85ca93: test bh, 8
        if (R.zf) { pc = 0x85caa8; continue; } // 85ca96: je 0x85caa8
        pc = 0x85ca98; continue;
      case 0x85ca98:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85ca98: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 85ca9b: cdq 
        R.ecx = (0x9) | 0; // 85ca9c: mov ecx, 9
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85caa1: idiv ecx
        R.sub((R.edx >>> 0), 0x5, 32); // 85caa3: cmp edx, 5
        if (R.zf) { pc = 0x85cae7; continue; } // 85caa6: je 0x85cae7
        pc = 0x85caa8; continue;
      case 0x85caa8:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x10, 8); // 85caa8: test bh, 0x10
        if (R.zf) { pc = 0x85cabd; continue; } // 85caab: je 0x85cabd
        pc = 0x85caad; continue;
      case 0x85caad:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85caad: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 85cab0: cdq 
        R.ecx = (0x9) | 0; // 85cab1: mov ecx, 9
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85cab6: idiv ecx
        R.sub((R.edx >>> 0), 0x6, 32); // 85cab8: cmp edx, 6
        if (R.zf) { pc = 0x85cae7; continue; } // 85cabb: je 0x85cae7
        pc = 0x85cabd; continue;
      case 0x85cabd:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x20, 8); // 85cabd: test bh, 0x20
        if (R.zf) { pc = 0x85cad2; continue; } // 85cac0: je 0x85cad2
        pc = 0x85cac2; continue;
      case 0x85cac2:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85cac2: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 85cac5: cdq 
        R.ecx = (0x9) | 0; // 85cac6: mov ecx, 9
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85cacb: idiv ecx
        R.sub((R.edx >>> 0), 0x7, 32); // 85cacd: cmp edx, 7
        if (R.zf) { pc = 0x85cae7; continue; } // 85cad0: je 0x85cae7
        pc = 0x85cad2; continue;
      case 0x85cad2:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x40, 8); // 85cad2: test bh, 0x40
        if (R.zf) { pc = 0x85cb0e; continue; } // 85cad5: je 0x85cb0e
        pc = 0x85cad7; continue;
      case 0x85cad7:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85cad7: movsx eax, bp
        R.edx = R.eax < 0 ? -1 : 0; // 85cada: cdq 
        R.ecx = (0x9) | 0; // 85cadb: mov ecx, 9
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 85cae0: idiv ecx
        R.sub((R.edx >>> 0), 0x8, 32); // 85cae2: cmp edx, 8
        if (!R.zf) { pc = 0x85cb0e; continue; } // 85cae5: jne 0x85cb0e
        pc = 0x85cae7; continue;
      case 0x85cae7:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 85cae7: mov eax, dword ptr [esp + 0x44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85caeb: test eax, eax
        if (R.zf) { pc = 0x85cafa; continue; } // 85caed: je 0x85cafa
        pc = 0x85caef; continue;
      case 0x85caef:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85caef: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 85caf1: mov eax, dword ptr [0x9cf76c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 85caf6: cmp edx, eax
        if (R.zf) { pc = 0x85cb4d; continue; } // 85caf8: je 0x85cb4d
        pc = 0x85cafa; continue;
      case 0x85cafa:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 85cafa: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85cafe: mov ecx, dword ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 85cb01: push eax
        R.push((R.ecx >>> 0)); // 85cb02: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 85cb03: mov ecx, edi
        R.call(0x85ddb0, { n: 2, thisEcx: true, calleeClean: true }); // 85cb05: call 0x85ddb0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85cb0a: test eax, eax
        if (!R.zf) { pc = 0x85cb4d; continue; } // 85cb0c: jne 0x85cb4d
        pc = 0x85cb0e; continue;
      case 0x85cb0e:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 85cb0e: inc ebp
        pc = 0x85cb0f; continue;
      case 0x85cb0f:
        R.esi = (R.add((R.esi >>> 0), 0x10, 32)) | 0; // 85cb0f: add esi, 0x10
        if (!R.zf) { pc = 0x85c906; continue; } // 85cb12: jne 0x85c906
        pc = 0x85cb18; continue;
      case 0x85cb18:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85cb18: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85cb1c: test eax, eax
        if (R.cLE) { pc = 0x85cb6a; continue; } // 85cb1e: jle 0x85cb6a
        pc = 0x85cb20; continue;
      case 0x85cb20:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 85cb20: mov eax, dword ptr [esp + 0x44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85cb24: test eax, eax
        if (R.zf) { pc = 0x85cb3c; continue; } // 85cb26: je 0x85cb3c
        pc = 0x85cb28; continue;
      case 0x85cb28:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 85cb28: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 85cb2c: mov ecx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 85cb30: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 85cb31: mov ecx, edi
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 85cb33: mov eax, dword ptr [edx + 0xc]
        R.push((R.eax >>> 0)); // 85cb36: push eax
        R.call(0x85de20, { n: 2, thisEcx: true, calleeClean: true }); // 85cb37: call 0x85de20
        pc = 0x85cb3c; continue;
      case 0x85cb3c:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 85cb3c: mov ecx, dword ptr [esp + 0x2c]
        R.edi = (R.pop()) | 0; // 85cb40: pop edi
        R.esi = (R.pop()) | 0; // 85cb41: pop esi
        R.ebp = (R.pop()) | 0; // 85cb42: pop ebp
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 85cb43: mov eax, dword ptr [ecx + 0xc]
        R.ebx = (R.pop()) | 0; // 85cb46: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 85cb47: add esp, 0x18
        return R.ret(7); // 85cb4a: ret 0x1c
      case 0x85cb4d:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 85cb4d: mov edx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85cb51: mov eax, dword ptr [esi + 0xc]
        R.push((R.edx >>> 0)); // 85cb54: push edx
        R.push((R.eax >>> 0)); // 85cb55: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 85cb56: mov ecx, edi
        R.call(0x85de20, { n: 2, thisEcx: true, calleeClean: true }); // 85cb58: call 0x85de20
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85cb5d: mov eax, dword ptr [esi + 0xc]
        R.edi = (R.pop()) | 0; // 85cb60: pop edi
        R.esi = (R.pop()) | 0; // 85cb61: pop esi
        R.ebp = (R.pop()) | 0; // 85cb62: pop ebp
        R.ebx = (R.pop()) | 0; // 85cb63: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 85cb64: add esp, 0x18
        return R.ret(7); // 85cb67: ret 0x1c
      case 0x85cb6a:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 85cb6a: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85cb6e: test eax, eax
        if (R.zf) { pc = 0x85cb8c; continue; } // 85cb70: je 0x85cb8c
        pc = 0x85cb72; continue;
      case 0x85cb72:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 85cb72: test bl, 2
        if (!R.zf) { pc = 0x85cb8c; continue; } // 85cb75: jne 0x85cb8c
        pc = 0x85cb77; continue;
      case 0x85cb77:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2c, 8); // 85cb77: test bl, 0x2c
        if (R.zf) { pc = 0x85cb8c; continue; } // 85cb7a: je 0x85cb8c
        pc = 0x85cb7c; continue;
      case 0x85cb7c:
        R.eax = (R.m.u32(((R.eax + 0x80) | 0) >>> 0)) | 0; // 85cb7c: mov eax, dword ptr [eax + 0x80]
        R.edi = (R.pop()) | 0; // 85cb82: pop edi
        R.esi = (R.pop()) | 0; // 85cb83: pop esi
        R.ebp = (R.pop()) | 0; // 85cb84: pop ebp
        R.ebx = (R.pop()) | 0; // 85cb85: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 85cb86: add esp, 0x18
        return R.ret(7); // 85cb89: ret 0x1c
      case 0x85cb8c:
        R.edi = (R.pop()) | 0; // 85cb8c: pop edi
        R.esi = (R.pop()) | 0; // 85cb8d: pop esi
        R.ebp = (R.pop()) | 0; // 85cb8e: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85cb8f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 85cb91: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 85cb92: add esp, 0x18
        return R.ret(7); // 85cb95: ret 0x1c
      default: throw new Error(`f_85c800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
