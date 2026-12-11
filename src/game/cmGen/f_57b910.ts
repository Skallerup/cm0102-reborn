// 0x57b910 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=262t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57b910(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57b910;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57b910:
        R.eax = (0) | 0; // 57b910: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 57b916: push -1
        R.push(0x9587ee); // 57b918: push 0x9587ee
        R.push((R.eax >>> 0)); // 57b91d: push eax
        /* fs */ // 57b91e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 57b925: sub esp, 0x40c
        R.push((R.ebp >>> 0)); // 57b92b: push ebp
        R.push((R.esi >>> 0)); // 57b92c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57b92d: mov esi, ecx
        R.push((R.edi >>> 0)); // 57b92f: push edi
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 57b930: movsx eax, word ptr [esi + 0x3e]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 57b934: shl eax, 2
        R.push((R.eax >>> 0)); // 57b937: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57b938: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 57b93d: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57b93f: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 57b942: test ebp, ebp
        if (!R.zf) { pc = 0x57b979; continue; } // 57b944: jne 0x57b979
        pc = 0x57b946; continue;
      case 0x57b946:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 57b946: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x218) | 0)) | 0; // 57b94a: lea edx, [esp + 0x218]
        R.push((R.ecx >>> 0)); // 57b951: push ecx
        R.push((R.edx >>> 0)); // 57b952: push edx
        R.push((R.eax >>> 0)); // 57b953: push eax
        R.push((R.eax >>> 0)); // 57b954: push eax
        R.push(0x9c4638); // 57b955: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57b95a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57b95f: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 57b962: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 57b966: lea ecx, [esp + 0x218]
        R.push(0x2b8); // 57b96d: push 0x2b8
        R.push((R.eax >>> 0)); // 57b972: push eax
        R.push((R.ecx >>> 0)); // 57b973: push ecx
        pc = 0x57bad1; continue; // 57b974: jmp 0x57bad1
      case 0x57b979:
        R.edi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 57b979: mov edi, dword ptr [esp + 0x428]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57b980: xor eax, eax
        R.push((R.ebx >>> 0)); // 57b982: push ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57b983: mov dword ptr [esp + 0x10], eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 57b987: xor ecx, ecx
        pc = 0x57b989; continue;
      case 0x57b989:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x4, 16); // 57b989: cmp cx, 4
        if (!R.cL) { pc = 0x57b9d5; continue; } // 57b98d: jge 0x57b9d5
        pc = 0x57b98f; continue;
      case 0x57b98f:
        R.edx = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 57b98f: mov edx, dword ptr [esp + 0x430]
        R.ebx = (((R.edi + 0x2) | 0)) | 0; // 57b996: lea ebx, [edi + 2]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57b999: movsx eax, ax
        R.edx = (((R.edx + R.eax * 4) | 0)) | 0; // 57b99c: lea edx, [edx + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 57b99f: add eax, edx
        R.edx = (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 57b9a1: movsx edx, byte ptr [eax + 4]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 57b9a5: cmp edx, ebx
        if (!R.zf) { pc = 0x57b9c6; continue; } // 57b9a7: jne 0x57b9c6
        pc = 0x57b9a9; continue;
      case 0x57b9a9:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57b9a9: mov eax, dword ptr [eax]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 57b9ab: mov ebx, dword ptr [0xae23b4]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 57b9b1: add ebx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57b9b3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57b9b6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57b9b9: add edx, eax
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 57b9bb: lea eax, [ebx + edx*4]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57b9be: movsx edx, cx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 57b9c1: inc ecx
        R.m.w32(((R.ebp + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 57b9c2: mov dword ptr [ebp + edx*4], eax
        pc = 0x57b9c6; continue;
      case 0x57b9c6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 57b9c6: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 57b9ca: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 57b9cb: cmp ax, 0x10
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57b9cf: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x57b989; continue; } // 57b9d3: jl 0x57b989
        pc = 0x57b9d5; continue;
      case 0x57b9d5:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57b9d5: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 57b9d7: lea ecx, [esp + 0x14]
        R.push(0x0); // 57b9db: push 0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 57b9dd: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 57b9e1: push ecx
        R.push((R.edx >>> 0)); // 57b9e2: push edx
        R.push((R.edi >>> 0)); // 57b9e3: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57b9e4: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 57b9e6: call dword ptr [eax + 0x3c]
        R.push(0xee); // 57b9e9: push 0xee
        R.ebx = ((R.eax >>> 0)) | 0; // 57b9ee: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57b9f0: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57b9f5: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 57b9f8: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57b9fc: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 57b9fe: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x57ba6b; continue; } // 57ba09: je 0x57ba6b
        pc = 0x57ba0b; continue;
      case 0x57ba0b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57ba0b: mov cx, word ptr [esi + 0xd9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57ba12: mov dl, byte ptr [esi + 0x51]
        R.push(0x2); // 57ba15: push 2
        R.push(0x0); // 57ba17: push 0
        R.push(0xffffffff); // 57ba19: push -1
        R.push((R.ecx >>> 0)); // 57ba1b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 57ba1c: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 57ba20: push 0
        R.push(0x4); // 57ba22: push 4
        R.push((R.edx >>> 0)); // 57ba24: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57ba25: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 57ba29: push ecx
        R.push((R.edi >>> 0)); // 57ba2a: push edi
        R.push((R.edx >>> 0)); // 57ba2b: push edx
        R.ecx = (((R.esi + 0xbe) | 0)) | 0; // 57ba2c: lea ecx, [esi + 0xbe]
        R.edx = (((R.esi + 0xc5) | 0)) | 0; // 57ba32: lea edx, [esi + 0xc5]
        R.push((R.ecx >>> 0)); // 57ba38: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57ba39: mov cl, byte ptr [esi + 0xc4]
        R.push((R.edx >>> 0)); // 57ba3f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57ba40: mov dl, byte ptr [esi + 0xc3]
        R.push((R.ecx >>> 0)); // 57ba46: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57ba47: mov cl, byte ptr [esi + 0xc2]
        R.push((R.edx >>> 0)); // 57ba4d: push edx
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 57ba4e: mov edx, dword ptr [esp + 0x50]
        R.push((R.ecx >>> 0)); // 57ba52: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57ba53: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 57ba56: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57ba57: mov dx, word ptr [esi + 0x3e]
        R.push((R.ebx >>> 0)); // 57ba5b: push ebx
        R.push((R.ecx >>> 0)); // 57ba5c: push ecx
        R.push(0x1); // 57ba5d: push 1
        R.push((R.ebp >>> 0)); // 57ba5f: push ebp
        R.push((R.edx >>> 0)); // 57ba60: push edx
        R.push((R.esi >>> 0)); // 57ba61: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 57ba62: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 57ba64: call 0x68b100
        pc = 0x57ba6d; continue; // 57ba69: jmp 0x57ba6d
      case 0x57ba6b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57ba6b: xor eax, eax
        pc = 0x57ba6d; continue;
      case 0x57ba6d:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 57ba6d: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 57ba70: push ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 57ba71: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 57ba7c: mov dword ptr [ecx + edi*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 57ba7f: call 0x9452ca
        R.push((R.ebx >>> 0)); // 57ba84: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 57ba85: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 57ba8a: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 57ba8d: add esp, 8
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 57ba90: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.edx + R.edi * 4) | 0)) | 0; // 57ba93: lea eax, [edx + edi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 57ba96: test ecx, ecx
        R.ebx = (R.pop()) | 0; // 57ba98: pop ebx
        if (!R.zf) { pc = 0x57bb08; continue; } // 57ba99: jne 0x57bb08
        pc = 0x57ba9b; continue;
      case 0x57ba9b:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 57ba9b: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 57baa2: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 57baa9: push eax
        R.push((R.ecx >>> 0)); // 57baaa: push ecx
        R.push(0x0); // 57baab: push 0
        R.push(0x0); // 57baad: push 0
        R.push(0x9c4638); // 57baaf: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57bab4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57bab9: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 57babc: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 57bac3: lea eax, [esp + 0x318]
        R.push(0x2d2); // 57baca: push 0x2d2
        R.push((R.edx >>> 0)); // 57bacf: push edx
        R.push((R.eax >>> 0)); // 57bad0: push eax
        pc = 0x57bad1; continue;
      case 0x57bad1:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57bad1: call 0x90d130
        R.push((R.eax >>> 0)); // 57bad6: push eax
        R.push(0x9870e8); // 57bad7: push 0x9870e8
        R.push(0xae24d0); // 57badc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57bae1: call 0x944c9f
        R.push(0x0); // 57bae6: push 0
        R.push(0xae24d0); // 57bae8: push 0xae24d0
        R.push(0x9870e0); // 57baed: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57baf2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57baf7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57bafa: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57bb04: xor eax, eax
        pc = 0x57bb17; continue; // 57bb06: jmp 0x57bb17
      case 0x57bb08:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 57bb08: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57bb0b: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 262, thisEcx: true, calleeClean: false }); // 57bb0d: call 0x684230
        R.eax = (0x1) | 0; // 57bb12: mov eax, 1
        pc = 0x57bb17; continue;
      case 0x57bb17:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 57bb17: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 57bb1e: pop edi
        R.esi = (R.pop()) | 0; // 57bb1f: pop esi
        R.ebp = (R.pop()) | 0; // 57bb20: pop ebp
        /* fs */ // 57bb21: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 57bb28: add esp, 0x418
        return R.ret(2); // 57bb2e: ret 8
      default: throw new Error(`f_57b910: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
