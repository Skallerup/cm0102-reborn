// 0x7ff990 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f290=1c, 5e8290=9, 77ac30=3tc, 7fe600=5tc, 7fef10=0t, 90ba90=3, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ff990(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ff990;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7ff990:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7ff990: mov eax, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 7ff994: sub esp, 0x210
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 7ff99a: cmp ax, 0xffff
        R.push((R.ebp >>> 0)); // 7ff99e: push ebp
        R.push((R.esi >>> 0)); // 7ff99f: push esi
        R.push((R.edi >>> 0)); // 7ff9a0: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 7ff9a1: mov ebp, ecx
        if (R.zf) { pc = 0x7ff9ad; continue; } // 7ff9a3: je 0x7ff9ad
        pc = 0x7ff9a5; continue;
      case 0x7ff9a5:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7ff9a5: mov dword ptr [esp + 0x10], eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7ff9a9: xor ecx, ecx
        pc = 0x7ffa0a; continue; // 7ff9ab: jmp 0x7ffa0a
      case 0x7ff9ad:
        R.esi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 7ff9ad: mov esi, dword ptr [esp + 0x220]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7ff9b4: xor edx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7ff9b6: mov dword ptr [esp + 0x10], edx
        pc = 0x7ff9ba; continue;
      case 0x7ff9ba:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ff9ba: movsx eax, dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + R.eax * 2 + 0x380a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ff9bd: mov cx, word ptr [ebp + eax*2 + 0x380a]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.incdec(((R.ecx >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 7ff9c5: dec cx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 7ff9c7: test cx, cx
        if (R.cL) { pc = 0x7ff9ef; continue; } // 7ff9ca: jl 0x7ff9ef
        pc = 0x7ff9cc; continue;
      case 0x7ff9cc:
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7ff9cc: shl eax, 4
        R.edx = ((R.eax >>> 0)) | 0; // 7ff9cf: mov edx, eax
        pc = 0x7ff9d1; continue;
      case 0x7ff9d1:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ff9d1: movsx eax, cx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ff9d4: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ff9d6: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7ff9d9: shl eax, 4
        R.sub(R.m.u32(((R.eax + R.ebp + 0x7d6) | 0) >>> 0), (R.esi >>> 0), 32); // 7ff9dc: cmp dword ptr [eax + ebp + 0x7d6], esi
        if (R.zf) { pc = 0x7ffa06; continue; } // 7ff9e3: je 0x7ffa06
        pc = 0x7ff9e5; continue;
      case 0x7ff9e5:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7ff9e5: dec ecx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 7ff9e6: test cx, cx
        if (!R.cL) { pc = 0x7ff9d1; continue; } // 7ff9e9: jge 0x7ff9d1
        pc = 0x7ff9eb; continue;
      case 0x7ff9eb:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ff9eb: mov edx, dword ptr [esp + 0x10]
        pc = 0x7ff9ef; continue;
      case 0x7ff9ef:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7ff9ef: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), 0x10, 16); // 7ff9f0: cmp dx, 0x10
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7ff9f4: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x7ff9ba; continue; } // 7ff9f8: jl 0x7ff9ba
        pc = 0x7ff9fa; continue;
      case 0x7ff9fa:
        R.edi = (R.pop()) | 0; // 7ff9fa: pop edi
        R.esi = (R.pop()) | 0; // 7ff9fb: pop esi
        R.ebp = (R.pop()) | 0; // 7ff9fc: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7ff9fd: add esp, 0x210
        return R.ret(2); // 7ffa03: ret 8
      case 0x7ffa06:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ffa06: mov eax, dword ptr [esp + 0x10]
        pc = 0x7ffa0a; continue;
      case 0x7ffa0a:
        R.sub(R.m.u16(((R.ebp + 0x382a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 7ffa0a: cmp word ptr [ebp + 0x382a], ax
        if (!R.zf) { pc = 0x7ffa1c; continue; } // 7ffa11: jne 0x7ffa1c
        pc = 0x7ffa13; continue;
      case 0x7ffa13:
        R.m.w16(((R.ebp + 0x382a) | 0) >>> 0, 0x0); // 7ffa13: mov word ptr [ebp + 0x382a], 0
        pc = 0x7ffa1c; continue;
      case 0x7ffa1c:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((0xb77c7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ffa1c: mov di, word ptr [0xb77c7a]
        R.push((R.ebx >>> 0)); // 7ffa23: push ebx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 7ffa24: test cx, cx
        R.m.w16(((0xb77c7a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ffa27: mov word ptr [0xb77c7a], ax
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ffa2d: movsx ebx, ax
        if (!R.zf) { pc = 0x7ffa52; continue; } // 7ffa30: jne 0x7ffa52
        pc = 0x7ffa32; continue;
      case 0x7ffa32:
        R.esi = (((R.ebx + R.ebx * 2) | 0)) | 0; // 7ffa32: lea esi, [ebx + ebx*2]
        R.esi = (R.shl((R.esi >>> 0), 0x8, 32)) | 0; // 7ffa35: shl esi, 8
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7ffa38: mov dword ptr [esp + 0x18], esi
        R.eax = (R.m.u32(((R.esi + R.ebp + 0x7e2) | 0) >>> 0)) | 0; // 7ffa3c: mov eax, dword ptr [esi + ebp + 0x7e2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ffa43: test eax, eax
        if (R.zf) { pc = 0x7ffa8a; continue; } // 7ffa45: je 0x7ffa8a
        pc = 0x7ffa47; continue;
      case 0x7ffa47:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7ffa47: mov eax, dword ptr [eax + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ffa4a: test eax, eax
        if (R.zf) { pc = 0x7ffa8a; continue; } // 7ffa4c: je 0x7ffa8a
        pc = 0x7ffa4e; continue;
      case 0x7ffa4e:
        R.callInd((R.eax >>> 0)); // 7ffa4e: call eax
        pc = 0x7ffa8a; continue; // 7ffa50: jmp 0x7ffa8a
      case 0x7ffa52:
        R.eax = (((R.ebx + R.ebx * 2) | 0)) | 0; // 7ffa52: lea eax, [ebx + ebx*2]
        R.push(0x30); // 7ffa55: push 0x30
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7ffa57: shl eax, 8
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7ffa5a: mov dword ptr [esp + 0x1c], eax
        R.edx = (((R.eax + R.ebp + 0x7d4) | 0)) | 0; // 7ffa5e: lea edx, [eax + ebp + 0x7d4]
        R.eax = ((R.ebx >>> 0)) | 0; // 7ffa65: mov eax, ebx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ffa67: movsx ecx, cx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7ffa6a: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7ffa6d: add eax, ecx
        R.push((R.edx >>> 0)); // 7ffa6f: push edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7ffa70: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7ffa73: shl edx, 4
        R.eax = (((R.edx + R.ebp + 0x7d4) | 0)) | 0; // 7ffa76: lea eax, [edx + ebp + 0x7d4]
        R.push((R.eax >>> 0)); // 7ffa7d: push eax
        R.call(0x90ba90, { n: 3, thisEcx: false, calleeClean: false }); // 7ffa7e: call 0x90ba90
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7ffa83: mov esi, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7ffa87: add esp, 0xc
        pc = 0x7ffa8a; continue;
      case 0x7ffa8a:
        R.ecx = (0xb74450) | 0; // 7ffa8a: mov ecx, 0xb74450
        R.call(0x7fef10, { n: 0, thisEcx: true, calleeClean: false }); // 7ffa8f: call 0x7fef10
        R.ecx = (R.m.u32(((R.esi + R.ebp + 0x7fc) | 0) >>> 0)) | 0; // 7ffa94: mov ecx, dword ptr [esi + ebp + 0x7fc]
        R.push((R.ebx >>> 0)); // 7ffa9b: push ebx
        R.call(0x55f290, { n: 1, thisEcx: false, calleeClean: true }); // 7ffa9c: call 0x55f290
        R.eax = (R.m.u32(((0xdd6bf4) | 0) >>> 0)) | 0; // 7ffaa1: mov eax, dword ptr [0xdd6bf4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ffaa6: test eax, eax
        if (R.zf) { pc = 0x7ffab8; continue; } // 7ffaa8: je 0x7ffab8
        pc = 0x7ffaaa; continue;
      case 0x7ffaaa:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + R.ebp + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ffaaa: mov cx, word ptr [esi + ebp + 0x7d4]
        R.push((R.ecx >>> 0)); // 7ffab2: push ecx
        R.callInd((R.eax >>> 0)); // 7ffab3: call eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ffab5: add esp, 4
        pc = 0x7ffab8; continue;
      case 0x7ffab8:
        R.eax = (0x1) | 0; // 7ffab8: mov eax, 1
        R.m.w16(((0xb77c7a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7ffabd: mov word ptr [0xb77c7a], di
        R.sub(R.m.u16(((R.ebx * 2 + 0xb77c5a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 7ffac4: cmp word ptr [ebx*2 + 0xb77c5a], ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7ffacc: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x7ffb6a; continue; } // 7ffad0: jle 0x7ffb6a
        pc = 0x7ffad6; continue;
      case 0x7ffad6:
        R.ecx = ((R.ebx >>> 0)) | 0; // 7ffad6: mov ecx, ebx
        R.edx = ((R.edx & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 7ffad8: mov dx, ax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7ffadb: shl ecx, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7ffade: mov dword ptr [esp + 0x1c], ecx
        pc = 0x7ffae8; continue; // 7ffae2: jmp 0x7ffae8
      case 0x7ffae4:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7ffae4: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x7ffae8; continue;
      case 0x7ffae8:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ffae8: movsx eax, dx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7ffaeb: add eax, ecx
        R.ecx = (0xc) | 0; // 7ffaed: mov ecx, 0xc
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ffaf2: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7ffaf5: shl eax, 4
        R.esi = (((R.eax + 0xb74c24) | 0)) | 0; // 7ffaf8: lea esi, [eax + 0xb74c24]
        R.edi = (((R.eax + 0xb74bf4) | 0)) | 0; // 7ffafe: lea edi, [eax + 0xb74bf4]
        R.str('rep movsd'); // 7ffb04: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ffb06: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7ffb0a: inc ecx
        R.edx = ((R.edx & 0xffff0000) | (((((R.ecx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 7ffb0b: mov dx, cx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7ffb0e: mov dword ptr [esp + 0x10], ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx * 2 + 0xb77c5a) | 0) >>> 0), 16); // 7ffb12: cmp dx, word ptr [ebx*2 + 0xb77c5a]
        if (R.cL) { pc = 0x7ffae4; continue; } // 7ffb1a: jl 0x7ffae4
        pc = 0x7ffb1c; continue;
      case 0x7ffb1c:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7ffb1c: mov esi, dword ptr [esp + 0x18]
        pc = 0x7ffb20; continue;
      case 0x7ffb20:
        R.edi = ((R.ebx >>> 0)) | 0; // 7ffb20: mov edi, ebx
        R.ecx = (0xc) | 0; // 7ffb22: mov ecx, 0xc
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ffb27: movsx edx, dx
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 7ffb2a: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7ffb2d: add edi, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ffb2f: xor eax, eax
        R.edi = (((R.edi + R.edi * 2) | 0)) | 0; // 7ffb31: lea edi, [edi + edi*2]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 7ffb34: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), 0xb74bf4, 32)) | 0; // 7ffb37: add edi, 0xb74bf4
        R.str('rep stosd'); // 7ffb3d: rep stosd dword ptr es:[edi], eax
        R.m.w16(((R.ebx * 2 + 0xb77c5a) | 0) >>> 0, R.incdec(R.m.u16(((R.ebx * 2 + 0xb77c5a) | 0) >>> 0), -1, 16)); // 7ffb3f: dec word ptr [ebx*2 + 0xb77c5a]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7ffb47: xor edi, edi
        R.sub(R.m.u16(((R.ebx * 2 + 0xb77c5a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7ffb49: cmp word ptr [ebx*2 + 0xb77c5a], di
        R.ebx = (R.pop()) | 0; // 7ffb51: pop ebx
        if (R.zf) { pc = 0x7ffb71; continue; } // 7ffb52: je 0x7ffb71
        pc = 0x7ffb54; continue;
      case 0x7ffb54:
        R.m.w32(((R.esi + 0xb74c3a) | 0) >>> 0, 0x1); // 7ffb54: mov dword ptr [esi + 0xb74c3a], 1
        R.edi = (R.pop()) | 0; // 7ffb5e: pop edi
        R.esi = (R.pop()) | 0; // 7ffb5f: pop esi
        R.ebp = (R.pop()) | 0; // 7ffb60: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7ffb61: add esp, 0x210
        return R.ret(2); // 7ffb67: ret 8
      case 0x7ffb6a:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ffb6a: mov dx, word ptr [esp + 0x10]
        pc = 0x7ffb20; continue; // 7ffb6f: jmp 0x7ffb20
      case 0x7ffb71:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ffb71: mov esi, dword ptr [esp + 0x10]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 7ffb75: cmp si, di
        if (!R.zf) { pc = 0x7ffc15; continue; } // 7ffb78: jne 0x7ffc15
        pc = 0x7ffb7e; continue;
      case 0x7ffb7e:
        R.eax = (0x1) | 0; // 7ffb7e: mov eax, 1
        R.m.w16(((0xb74c24) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7ffb83: mov word ptr [0xb74c24], di
        R.m.w16(((0xb77c5a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ffb8a: mov word ptr [0xb77c5a], ax
        R.m.w32(((0xb74c3a) | 0) >>> 0, (R.eax >>> 0)); // 7ffb90: mov dword ptr [0xb74c3a], eax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7ffb95: or eax, 0xffffffff
        R.m.w32(((0xb74c26) | 0) >>> 0, (R.edi >>> 0)); // 7ffb98: mov dword ptr [0xb74c26], edi
        R.m.w32(((0xb74c2a) | 0) >>> 0, (R.edi >>> 0)); // 7ffb9e: mov dword ptr [0xb74c2a], edi
        R.m.w32(((0xb74c2e) | 0) >>> 0, (R.edi >>> 0)); // 7ffba4: mov dword ptr [0xb74c2e], edi
        R.m.w32(((0xb74c32) | 0) >>> 0, (R.edi >>> 0)); // 7ffbaa: mov dword ptr [0xb74c32], edi
        R.m.w16(((0xb74c36) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7ffbb0: mov word ptr [0xb74c36], di
        R.m.w16(((0xb74c38) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7ffbb7: mov word ptr [0xb74c38], di
        R.m.w32(((0xb74c4c) | 0) >>> 0, 0xb77c94); // 7ffbbe: mov dword ptr [0xb74c4c], 0xb77c94
        R.m.w32(((0xb74c3e) | 0) >>> 0, (R.edi >>> 0)); // 7ffbc8: mov dword ptr [0xb74c3e], edi
        R.m.w16(((0xb74c46) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ffbce: mov word ptr [0xb74c46], ax
        R.m.w32(((0xb74c48) | 0) >>> 0, (R.edi >>> 0)); // 7ffbd4: mov dword ptr [0xb74c48], edi
        R.m.w32(((0xb74c50) | 0) >>> 0, (R.eax >>> 0)); // 7ffbda: mov dword ptr [0xb74c50], eax
        R.eax = (R.m.u32(((R.ebp + 0x37e4) | 0) >>> 0)) | 0; // 7ffbdf: mov eax, dword ptr [ebp + 0x37e4]
        R.ecx = (R.m.u32(((R.ebp + 0x37e0) | 0) >>> 0)) | 0; // 7ffbe5: mov ecx, dword ptr [ebp + 0x37e0]
        R.edx = (R.m.u32(((R.ebp + 0x37dc) | 0) >>> 0)) | 0; // 7ffbeb: mov edx, dword ptr [ebp + 0x37dc]
        R.push((R.eax >>> 0)); // 7ffbf1: push eax
        R.eax = (R.m.u32(((R.ebp + 0x37d8) | 0) >>> 0)) | 0; // 7ffbf2: mov eax, dword ptr [ebp + 0x37d8]
        R.push((R.ecx >>> 0)); // 7ffbf8: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x37d4) | 0) >>> 0)) | 0; // 7ffbf9: mov ecx, dword ptr [ebp + 0x37d4]
        R.push((R.edx >>> 0)); // 7ffbff: push edx
        R.push((R.eax >>> 0)); // 7ffc00: push eax
        R.push((R.ecx >>> 0)); // 7ffc01: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7ffc02: mov ecx, ebp
        R.call(0x7fe600, { n: 5, thisEcx: true, calleeClean: true }); // 7ffc04: call 0x7fe600
        R.edi = (R.pop()) | 0; // 7ffc09: pop edi
        R.esi = (R.pop()) | 0; // 7ffc0a: pop esi
        R.ebp = (R.pop()) | 0; // 7ffc0b: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7ffc0c: add esp, 0x210
        return R.ret(2); // 7ffc12: ret 8
      case 0x7ffc15:
        R.eax = ((R.edi >>> 0)) | 0; // 7ffc15: mov eax, edi
        R.m.w32(((R.ebp + 0x3802) | 0) >>> 0, (R.edi >>> 0)); // 7ffc17: mov dword ptr [ebp + 0x3802], edi
        R.ecx = (R.m.u32(((R.ebp + 0x3806) | 0) >>> 0)) | 0; // 7ffc1d: mov ecx, dword ptr [ebp + 0x3806]
        R.edx = (((R.eax + 0x1) | 0)) | 0; // 7ffc23: lea edx, [eax + 1]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7ffc26: cmp edx, ecx
        if (R.cBE) { pc = 0x7ffc88; continue; } // 7ffc28: jbe 0x7ffc88
        pc = 0x7ffc2a; continue;
      case 0x7ffc2a:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7ffc2a: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 7ffc2e: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 7ffc35: push eax
        R.push((R.ecx >>> 0)); // 7ffc36: push ecx
        R.push((R.edi >>> 0)); // 7ffc37: push edi
        R.push((R.edi >>> 0)); // 7ffc38: push edi
        R.push(0x9c3734); // 7ffc39: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ffc3e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ffc43: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7ffc46: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 7ffc4a: lea eax, [esp + 0x11c]
        R.push(0x85); // 7ffc51: push 0x85
        R.push((R.edx >>> 0)); // 7ffc56: push edx
        R.push((R.eax >>> 0)); // 7ffc57: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ffc58: call 0x90d130
        R.push((R.eax >>> 0)); // 7ffc5d: push eax
        R.push(0x9870e8); // 7ffc5e: push 0x9870e8
        R.push(0xae24d0); // 7ffc63: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ffc68: call 0x944c9f
        R.push((R.edi >>> 0)); // 7ffc6d: push edi
        R.push(0xae24d0); // 7ffc6e: push 0xae24d0
        R.push(0x9870e0); // 7ffc73: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ffc78: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ffc7d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7ffc80: mov dword ptr [0xb67a34], edi
        pc = 0x7ffc9f; continue; // 7ffc86: jmp 0x7ffc9f
      case 0x7ffc88:
        R.ecx = (R.m.u32(((R.ebp + 0x37fe) | 0) >>> 0)) | 0; // 7ffc88: mov ecx, dword ptr [ebp + 0x37fe]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x4); // 7ffc8e: mov byte ptr [ecx + eax], 4
        R.eax = (R.m.u32(((R.ebp + 0x3802) | 0) >>> 0)) | 0; // 7ffc92: mov eax, dword ptr [ebp + 0x3802]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7ffc98: inc eax
        R.m.w32(((R.ebp + 0x3802) | 0) >>> 0, (R.eax >>> 0)); // 7ffc99: mov dword ptr [ebp + 0x3802], eax
        pc = 0x7ffc9f; continue;
      case 0x7ffc9f:
        R.edx = (R.m.u32(((R.ebp + 0x3802) | 0) >>> 0)) | 0; // 7ffc9f: mov edx, dword ptr [ebp + 0x3802]
        R.eax = (R.m.u32(((R.ebp + 0x37fe) | 0) >>> 0)) | 0; // 7ffca5: mov eax, dword ptr [ebp + 0x37fe]
        R.ecx = (R.m.u32(((R.ebp + 0x3840) | 0) >>> 0)) | 0; // 7ffcab: mov ecx, dword ptr [ebp + 0x3840]
        R.push((R.esi >>> 0)); // 7ffcb1: push esi
        R.push((R.edx >>> 0)); // 7ffcb2: push edx
        R.push((R.eax >>> 0)); // 7ffcb3: push eax
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 7ffcb4: call 0x77ac30
        R.edi = (R.pop()) | 0; // 7ffcb9: pop edi
        R.esi = (R.pop()) | 0; // 7ffcba: pop esi
        R.ebp = (R.pop()) | 0; // 7ffcbb: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7ffcbc: add esp, 0x210
        return R.ret(2); // 7ffcc2: ret 8
      default: throw new Error(`f_7ff990: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
