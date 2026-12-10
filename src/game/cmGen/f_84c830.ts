// 0x84c830 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c16=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84c830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84c830;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x84c830:
        R.esp = (R.sub((R.esp >>> 0), 0x9c, 32)) | 0; // 84c830: sub esp, 0x9c
        R.eax = (R.m.u32(((0xb67a2c) | 0) >>> 0)) | 0; // 84c836: mov eax, dword ptr [0xb67a2c]
        R.push((R.edi >>> 0)); // 84c83b: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 84c83c: mov dword ptr [esp + 0x14], eax
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 84c840: lea ecx, [esp + 0x10]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 84c844: xor edi, edi
        R.eax = (0x1) | 0; // 84c846: mov eax, 1
        R.push((R.ecx >>> 0)); // 84c84b: push ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x42); // 84c84c: mov dword ptr [esp + 0x14], 0x42
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 84c854: mov dword ptr [esp + 0x1c], edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 84c858: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 84c85c: mov dword ptr [esp + 0x24], edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x100); // 84c860: mov dword ptr [esp + 0x28], 0x100
        R.m.w16(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 84c868: mov word ptr [esp + 0x2c], ax
        R.m.w16(((R.esp + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 84c86d: mov word ptr [esp + 0x2e], ax
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 84c872: mov word ptr [esp + 0x30], di
        R.m.w16(((R.esp + 0x32) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 84c877: mov word ptr [esp + 0x32], di
        R.m.w16(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 84c87c: mov word ptr [esp + 0x34], ax
        R.m.w32(((R.esp + 0x36) | 0) >>> 0, (R.edi >>> 0)); // 84c881: mov dword ptr [esp + 0x36], edi
        R.m.w32(((R.esp + 0x3a) | 0) >>> 0, (R.edi >>> 0)); // 84c885: mov dword ptr [esp + 0x3a], edi
        R.m.w32(((R.esp + 0x3e) | 0) >>> 0, (R.edi >>> 0)); // 84c889: mov dword ptr [esp + 0x3e], edi
        R.m.w32(((R.esp + 0x42) | 0) >>> 0, (R.edi >>> 0)); // 84c88d: mov dword ptr [esp + 0x42], edi
        R.m.w32(((R.esp + 0x46) | 0) >>> 0, (R.edi >>> 0)); // 84c891: mov dword ptr [esp + 0x46], edi
        R.m.w32(((R.esp + 0x4a) | 0) >>> 0, (R.edi >>> 0)); // 84c895: mov dword ptr [esp + 0x4a], edi
        R.m.w32(((R.esp + 0x4e) | 0) >>> 0, (R.edi >>> 0)); // 84c899: mov dword ptr [esp + 0x4e], edi
        R.m.w32(((R.esp + 0x52) | 0) >>> 0, (R.edi >>> 0)); // 84c89d: mov dword ptr [esp + 0x52], edi
        R.call(0x944c16, { n: 0, thisEcx: false, calleeClean: false }); // 84c8a1: call 0x944c16
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84c8a6: test eax, eax
        if (R.zf) { pc = 0x84ca6b; continue; } // 84c8a8: je 0x84ca6b
        pc = 0x84c8ae; continue;
      case 0x84c8ae:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 84c8ae: mov eax, dword ptr [esp + 0x20]
        R.edx = (((R.esp + 0x54) | 0)) | 0; // 84c8b2: lea edx, [esp + 0x54]
        R.push((R.edx >>> 0)); // 84c8b6: push edx
        R.push((R.eax >>> 0)); // 84c8b7: push eax
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, 0x14); // 84c8b8: mov dword ptr [esp + 0x5c], 0x14
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0xa827dc); // 84c8c0: mov dword ptr [esp + 0x60], 0xa827dc
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edi >>> 0)); // 84c8c8: mov dword ptr [esp + 0x64], edi
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.edi >>> 0)); // 84c8cc: mov dword ptr [esp + 0x68], edi
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edi >>> 0)); // 84c8d0: mov dword ptr [esp + 0x6c], edi
        R.api('gdi32.dll!StartDocA'); // 84c8d4: call dword ptr [0x967040]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84c8da: test eax, eax
        if (R.cLE) { pc = 0x84ca6b; continue; } // 84c8dc: jle 0x84ca6b
        pc = 0x84c8e2; continue;
      case 0x84c8e2:
        R.push((R.ebx >>> 0)); // 84c8e2: push ebx
        R.push((R.esi >>> 0)); // 84c8e3: push esi
        R.esi = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 84c8e4: mov esi, dword ptr [esp + 0xac]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 84c8eb: cmp esi, edi
        if (R.zf) { pc = 0x84ca5e; continue; } // 84c8ed: je 0x84ca5e
        pc = 0x84c8f3; continue;
      case 0x84c8f3:
        R.push(0xa827d4); // 84c8f3: push 0xa827d4
        R.push((R.edi >>> 0)); // 84c8f8: push edi
        R.push((R.edi >>> 0)); // 84c8f9: push edi
        R.push((R.edi >>> 0)); // 84c8fa: push edi
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 84c8fb: mov ecx, dword ptr [esp + 0x38]
        R.push((R.edi >>> 0)); // 84c8ff: push edi
        R.push((R.edi >>> 0)); // 84c900: push edi
        R.ebx = (0x585c2e) | 0; // 84c901: mov ebx, dword ptr [0x96701c]
        R.push((R.edi >>> 0)); // 84c907: push edi
        R.push((R.edi >>> 0)); // 84c908: push edi
        R.push((R.edi >>> 0)); // 84c909: push edi
        R.push((R.edi >>> 0)); // 84c90a: push edi
        R.push((R.edi >>> 0)); // 84c90b: push edi
        R.push((R.edi >>> 0)); // 84c90c: push edi
        R.push(0x8); // 84c90d: push 8
        R.push((R.ecx >>> 0)); // 84c90f: push ecx
        R.callInd((R.ebx >>> 0)); // 84c910: call ebx
        R.ecx = (((R.m.u16(((R.esp + 0xe4) | 0) >>> 0)) << 16 >> 16)) | 0; // 84c912: movsx ecx, word ptr [esp + 0xe4]
        R.edx = R.eax < 0 ? -1 : 0; // 84c91a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 84c91b: idiv ecx
        R.push((R.eax >>> 0)); // 84c91d: push eax
        R.push((R.edi >>> 0)); // 84c91e: push edi
        R.api('gdi32.dll!CreateFontA'); // 84c91f: call dword ptr [0x967020]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 84c925: cmp eax, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 84c927: mov dword ptr [esp + 0x10], eax
        if (R.zf) { pc = 0x84ca5e; continue; } // 84c92b: je 0x84ca5e
        pc = 0x84c931; continue;
      case 0x84c931:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 84c931: mov eax, dword ptr [esp + 0x28]
        R.edx = (((R.esp + 0x70) | 0)) | 0; // 84c935: lea edx, [esp + 0x70]
        R.push((R.ebp >>> 0)); // 84c939: push ebp
        R.push((R.edx >>> 0)); // 84c93a: push edx
        R.push((R.eax >>> 0)); // 84c93b: push eax
        R.api('gdi32.dll!GetTextMetricsA'); // 84c93c: call dword ptr [0x967024]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84c942: test eax, eax
        if (R.zf) { pc = 0x84ca52; continue; } // 84c944: je 0x84ca52
        pc = 0x84c94a; continue;
      case 0x84c94a:
        R.ecx = (R.m.u32(((R.esp + 0xb4) | 0) >>> 0)) | 0; // 84c94a: mov ecx, dword ptr [esp + 0xb4]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 84c951: xor ebp, ebp
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 84c953: cmp ecx, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 84c955: mov dword ptr [esp + 0x18], edi
        if (R.cLE) { pc = 0x84ca52; continue; } // 84c959: jle 0x84ca52
        pc = 0x84c95f; continue;
      case 0x84c95f:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 84c95f: mov dword ptr [esp + 0x10], esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84c963: mov esi, dword ptr [esp + 0x14]
        pc = 0x84c967; continue;
      case 0x84c967:
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 84c967: cmp ebp, edi
        if (R.zf) { pc = 0x84c9a0; continue; } // 84c969: je 0x84c9a0
        pc = 0x84c96b; continue;
      case 0x84c96b:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 84c96b: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 84c96f: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 84c971: cmp eax, edi
        if (!R.zf) { pc = 0x84c97e; continue; } // 84c973: jne 0x84c97e
        pc = 0x84c975; continue;
      case 0x84c975:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 84c975: dec ecx
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 84c976: cmp ebp, ecx
        if (R.cL) { pc = 0x84c9a0; continue; } // 84c978: jl 0x84c9a0
        pc = 0x84c97a; continue;
      case 0x84c97a:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 84c97a: cmp eax, edi
        if (R.zf) { pc = 0x84c9f0; continue; } // 84c97c: je 0x84c9f0
        pc = 0x84c97e; continue;
      case 0x84c97e:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 84c97e: mov eax, dword ptr [esp + 0x2c]
        R.push(0x71); // 84c982: push 0x71
        R.push((R.eax >>> 0)); // 84c984: push eax
        R.callInd((R.ebx >>> 0)); // 84c985: call ebx
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 84c987: mov ecx, dword ptr [esp + 0x74]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 84c98b: mov edx, dword ptr [esp + 0x2c]
        R.push(0xa); // 84c98f: push 0xa
        R.push((R.edx >>> 0)); // 84c991: push edx
        R.edi = (((R.ecx + R.esi) | 0)) | 0; // 84c992: lea edi, [ecx + esi]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 84c995: sub edi, eax
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 84c997: dec edi
        R.callInd((R.ebx >>> 0)); // 84c998: call ebx
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 84c99a: cmp edi, eax
        if (R.cL) { pc = 0x84c9ee; continue; } // 84c99c: jl 0x84c9ee
        pc = 0x84c99e; continue;
      case 0x84c99e:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 84c99e: xor edi, edi
        pc = 0x84c9a0; continue;
      case 0x84c9a0:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.edi >>> 0), 32); // 84c9a0: cmp dword ptr [esp + 0x18], edi
        if (R.zf) { pc = 0x84c9b1; continue; } // 84c9a4: je 0x84c9b1
        pc = 0x84c9a6; continue;
      case 0x84c9a6:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 84c9a6: mov eax, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 84c9aa: push eax
        R.api('gdi32.dll!EndPage'); // 84c9ab: call dword ptr [0x967028]
        pc = 0x84c9b1; continue;
      case 0x84c9b1:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 84c9b1: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 84c9b5: push ecx
        R.api('gdi32.dll!StartPage'); // 84c9b6: call dword ptr [0x96702c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 84c9bc: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84c9be: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 84c9c0: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 84c9c3: mov eax, edx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 84c9c5: cmp eax, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 84c9c7: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x84ca52; continue; } // 84c9cb: je 0x84ca52
        pc = 0x84c9d1; continue;
      case 0x84c9d1:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84c9d1: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 84c9d5: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 84c9d9: push eax
        R.push((R.ecx >>> 0)); // 84c9da: push ecx
        R.api('gdi32.dll!SelectObject'); // 84c9db: call dword ptr [0x967030]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 84c9e1: mov edx, dword ptr [esp + 0x2c]
        R.push(0x71); // 84c9e5: push 0x71
        R.push((R.edx >>> 0)); // 84c9e7: push edx
        R.callInd((R.ebx >>> 0)); // 84c9e8: call ebx
        R.esi = ((R.eax >>> 0)) | 0; // 84c9ea: mov esi, eax
        pc = 0x84c9f0; continue; // 84c9ec: jmp 0x84c9f0
      case 0x84c9ee:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 84c9ee: xor edi, edi
        pc = 0x84c9f0; continue;
      case 0x84c9f0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 84c9f0: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84c9f4: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 84c9f6: cmp edx, edi
        if (R.zf) { pc = 0x84ca26; continue; } // 84c9f8: je 0x84ca26
        pc = 0x84c9fa; continue;
      case 0x84c9fa:
        R.edi = ((R.edx >>> 0)) | 0; // 84c9fa: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 84c9fc: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 84c9ff: xor eax, eax
        R.str('repne scasb'); // 84ca01: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 84ca03: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 84ca05: dec ecx
        R.push((R.ecx >>> 0)); // 84ca06: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 84ca07: mov ecx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 84ca0b: push edx
        R.push((R.esi >>> 0)); // 84ca0c: push esi
        R.push(0x70); // 84ca0d: push 0x70
        R.push((R.ecx >>> 0)); // 84ca0f: push ecx
        R.callInd((R.ebx >>> 0)); // 84ca10: call ebx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 84ca12: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 84ca16: push eax
        R.push((R.edx >>> 0)); // 84ca17: push edx
        R.api('gdi32.dll!TextOutA'); // 84ca18: call dword ptr [0x967034]
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 84ca1e: mov eax, dword ptr [esp + 0x74]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 84ca22: add esi, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 84ca24: xor edi, edi
        pc = 0x84ca26; continue;
      case 0x84ca26:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 84ca26: mov ecx, dword ptr [esp + 0x10]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 84ca2a: inc ebp
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 84ca2b: add ecx, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 84ca2e: mov dword ptr [esp + 0x10], ecx
        R.ecx = (R.m.u32(((R.esp + 0xb4) | 0) >>> 0)) | 0; // 84ca32: mov ecx, dword ptr [esp + 0xb4]
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 84ca39: cmp ebp, ecx
        if (R.cL) { pc = 0x84c967; continue; } // 84ca3b: jl 0x84c967
        pc = 0x84ca41; continue;
      case 0x84ca41:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.edi >>> 0), 32); // 84ca41: cmp dword ptr [esp + 0x18], edi
        if (R.zf) { pc = 0x84ca52; continue; } // 84ca45: je 0x84ca52
        pc = 0x84ca47; continue;
      case 0x84ca47:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 84ca47: mov eax, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 84ca4b: push eax
        R.api('gdi32.dll!EndPage'); // 84ca4c: call dword ptr [0x967028]
        pc = 0x84ca52; continue;
      case 0x84ca52:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84ca52: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 84ca56: push ecx
        R.api('gdi32.dll!DeleteObject'); // 84ca57: call dword ptr [0x967038]
        R.ebp = (R.pop()) | 0; // 84ca5d: pop ebp
        pc = 0x84ca5e; continue;
      case 0x84ca5e:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 84ca5e: mov edx, dword ptr [esp + 0x28]
        R.push((R.edx >>> 0)); // 84ca62: push edx
        R.api('gdi32.dll!EndDoc'); // 84ca63: call dword ptr [0x96703c]
        R.esi = (R.pop()) | 0; // 84ca69: pop esi
        R.ebx = (R.pop()) | 0; // 84ca6a: pop ebx
        pc = 0x84ca6b; continue;
      case 0x84ca6b:
        R.edi = (R.pop()) | 0; // 84ca6b: pop edi
        R.esp = (R.add((R.esp >>> 0), 0x9c, 32)) | 0; // 84ca6c: add esp, 0x9c
        return R.ret(3); // 84ca72: ret 0xc
      default: throw new Error(`f_84c830: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
