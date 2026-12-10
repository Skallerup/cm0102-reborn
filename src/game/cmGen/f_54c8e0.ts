// 0x54c8e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54c5b0=2tc, 94627a=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54c8e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54c8e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x54c8e0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 54c8e0: sub esp, 0x10
        R.push((R.esi >>> 0)); // 54c8e3: push esi
        R.push((R.edi >>> 0)); // 54c8e4: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 54c8e5: mov edi, ecx
        R.eax = (0x1) | 0; // 54c8e7: mov eax, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae249e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54c8ec: mov cl, byte ptr [0xae249e]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0x0); // 54c8f2: mov dword ptr [esp + 8], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 54c8fa: test al, cl
        if (!R.zf) { pc = 0x54c92c; continue; } // 54c8fc: jne 0x54c92c
        pc = 0x54c8fe; continue;
      case 0x54c8fe:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54c8fe: mov dl, cl
        R.push(0x54caa0); // 54c900: push 0x54caa0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 54c905: or dl, al
        R.m.w16(((0xae24c0) | 0) >>> 0, 0x28); // 54c907: mov word ptr [0xae24c0], 0x28
        R.m.w8(((0xae249e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 54c910: mov byte ptr [0xae249e], dl
        R.m.w16(((0xae24c2) | 0) >>> 0, 0x7b4); // 54c916: mov word ptr [0xae24c2], 0x7b4
        R.m.w32(((0xae24c4) | 0) >>> 0, (R.eax >>> 0)); // 54c91f: mov dword ptr [0xae24c4], eax
        R.call(0x94627a, { n: 1, thisEcx: false, calleeClean: false }); // 54c924: call 0x94627a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54c929: add esp, 4
        pc = 0x54c92c; continue;
      case 0x54c92c:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 54c92c: mov esi, dword ptr [esp + 0x20]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 54c930: test si, si
        if (!R.cL) { pc = 0x54c984; continue; } // 54c933: jge 0x54c984
        pc = 0x54c935; continue;
      case 0x54c935:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 54c935: lea eax, [esp + 8]
        R.push((R.edi >>> 0)); // 54c939: push edi
        R.push((R.eax >>> 0)); // 54c93a: push eax
        R.ecx = (0xae24c0) | 0; // 54c93b: mov ecx, 0xae24c0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 54c940: call 0x417c10
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 54c945: neg esi
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 54c947: lea ecx, [esp + 8]
        R.push((R.esi >>> 0)); // 54c94b: push esi
        R.push((R.ecx >>> 0)); // 54c94c: push ecx
        R.ecx = (0xae24c0) | 0; // 54c94d: mov ecx, 0xae24c0
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 54c952: call 0x54c5b0
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 54c957: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 54c95b: push eax
        R.push((R.edx >>> 0)); // 54c95c: push edx
        R.ecx = (0xae24c0) | 0; // 54c95d: mov ecx, 0xae24c0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 54c962: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 54c967: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xae24c0) | 0) >>> 0)) | 0; // 54c96b: mov ecx, dword ptr [0xae24c0]
        R.edi = (R.pop()) | 0; // 54c971: pop edi
        R.esi = (R.pop()) | 0; // 54c972: pop esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 54c973: mov dword ptr [eax], ecx
        R.edx = (R.m.u32(((0xae24c4) | 0) >>> 0)) | 0; // 54c975: mov edx, dword ptr [0xae24c4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 54c97b: mov dword ptr [eax + 4], edx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54c97e: add esp, 0x10
        return R.ret(2); // 54c981: ret 8
      case 0x54c984:
        R.push((R.ebx >>> 0)); // 54c984: push ebx
        R.push((R.ebp >>> 0)); // 54c985: push ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54c986: mov bp, word ptr [edi + 2]
        R.m.w16(((0xae24c2) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 54c98a: mov word ptr [0xae24c2], bp
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54c991: mov di, word ptr [edi]
        R.edi = ((R.edi & 0xffff0000) | (((R.sub(((R.edi >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 54c994: sub di, si
        R.m.w16(((0xae24c0) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 54c997: mov word ptr [0xae24c0], di
        pc = 0x54c99e; continue;
      case 0x54c99e:
        R.esi = ((R.esi & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54c99e: mov si, bp
        R.esi = ((R.esi & 0xffff0000) | (((R.incdec(((R.esi >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 54c9a1: dec si
        R.ecx = ((R.esi >>> 0)) | 0; // 54c9a3: mov ecx, esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 54c9a5: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 54c9ab: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 54c9ad: and eax, 0x80000001
        if (!R.sf) { pc = 0x54c9b9; continue; } // 54c9b2: jns 0x54c9b9
        pc = 0x54c9b4; continue;
      case 0x54c9b4:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54c9b4: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 54c9b5: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54c9b8: inc eax
        pc = 0x54c9b9; continue;
      case 0x54c9b9:
        R.sub((R.eax >>> 0), 0x1, 32); // 54c9b9: cmp eax, 1
        if (R.zf) { pc = 0x54c9fa; continue; } // 54c9bc: je 0x54c9fa
        pc = 0x54c9be; continue;
      case 0x54c9be:
        R.edx = ((R.ecx >>> 0)) | 0; // 54c9be: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 54c9c0: and edx, 0x80000003
        if (!R.sf) { pc = 0x54c9cd; continue; } // 54c9c6: jns 0x54c9cd
        pc = 0x54c9c8; continue;
      case 0x54c9c8:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54c9c8: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 54c9c9: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54c9cc: inc edx
        pc = 0x54c9cd; continue;
      case 0x54c9cd:
        if (!R.zf) { pc = 0x54c9fa; continue; } // 54c9cd: jne 0x54c9fa
        pc = 0x54c9cf; continue;
      case 0x54c9cf:
        R.eax = ((R.ecx >>> 0)) | 0; // 54c9cf: mov eax, ecx
        R.ebx = (0x64) | 0; // 54c9d1: mov ebx, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 54c9d6: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54c9d7: idiv ebx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54c9d9: test edx, edx
        if (!R.zf) { pc = 0x54c9eb; continue; } // 54c9db: jne 0x54c9eb
        pc = 0x54c9dd; continue;
      case 0x54c9dd:
        R.eax = ((R.ecx >>> 0)) | 0; // 54c9dd: mov eax, ecx
        R.ecx = (0x190) | 0; // 54c9df: mov ecx, 0x190
        R.edx = R.eax < 0 ? -1 : 0; // 54c9e4: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54c9e5: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54c9e7: test edx, edx
        if (!R.zf) { pc = 0x54c9fa; continue; } // 54c9e9: jne 0x54c9fa
        pc = 0x54c9eb; continue;
      case 0x54c9eb:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 54c9eb: test di, di
        if (!R.cL) { pc = 0x54ca09; continue; } // 54c9ee: jge 0x54ca09
        pc = 0x54c9f0; continue;
      case 0x54c9f0:
        R.edi = ((R.edi & 0xffff0000) | (((R.add(((R.edi >>> 0) & 0xffff), 0x16e, 16)) & 0xffff) << 0)) | 0; // 54c9f0: add di, 0x16e
        R.ebp = ((R.ebp & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54c9f5: mov bp, si
        pc = 0x54c99e; continue; // 54c9f8: jmp 0x54c99e
      case 0x54c9fa:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 54c9fa: test di, di
        if (!R.cL) { pc = 0x54ca09; continue; } // 54c9fd: jge 0x54ca09
        pc = 0x54c9ff; continue;
      case 0x54c9ff:
        R.edi = ((R.edi & 0xffff0000) | (((R.add(((R.edi >>> 0) & 0xffff), 0x16d, 16)) & 0xffff) << 0)) | 0; // 54c9ff: add di, 0x16d
        R.ebp = ((R.ebp & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54ca04: mov bp, si
        pc = 0x54c99e; continue; // 54ca07: jmp 0x54c99e
      case 0x54ca09:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 54ca09: xor ecx, ecx
        R.m.w16(((0xae24c2) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 54ca0b: mov word ptr [0xae24c2], bp
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54ca12: mov cx, bp
        R.m.w16(((0xae24c0) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 54ca15: mov word ptr [0xae24c0], di
        R.edx = ((R.ecx >>> 0)) | 0; // 54ca1c: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 54ca1e: and edx, 0x80000001
        if (!R.sf) { pc = 0x54ca2b; continue; } // 54ca24: jns 0x54ca2b
        pc = 0x54ca26; continue;
      case 0x54ca26:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54ca26: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 54ca27: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54ca2a: inc edx
        pc = 0x54ca2b; continue;
      case 0x54ca2b:
        R.ebp = (R.pop()) | 0; // 54ca2b: pop ebp
        R.sub((R.edx >>> 0), 0x1, 32); // 54ca2c: cmp edx, 1
        R.ebx = (R.pop()) | 0; // 54ca2f: pop ebx
        if (R.zf) { pc = 0x54ca6a; continue; } // 54ca30: je 0x54ca6a
        pc = 0x54ca32; continue;
      case 0x54ca32:
        R.eax = ((R.ecx >>> 0)) | 0; // 54ca32: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 54ca34: and eax, 0x80000003
        if (!R.sf) { pc = 0x54ca40; continue; } // 54ca39: jns 0x54ca40
        pc = 0x54ca3b; continue;
      case 0x54ca3b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54ca3b: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 54ca3c: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54ca3f: inc eax
        pc = 0x54ca40; continue;
      case 0x54ca40:
        if (!R.zf) { pc = 0x54ca6a; continue; } // 54ca40: jne 0x54ca6a
        pc = 0x54ca42; continue;
      case 0x54ca42:
        R.eax = ((R.ecx >>> 0)) | 0; // 54ca42: mov eax, ecx
        R.esi = (0x64) | 0; // 54ca44: mov esi, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 54ca49: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54ca4a: idiv esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54ca4c: test edx, edx
        if (!R.zf) { pc = 0x54ca5e; continue; } // 54ca4e: jne 0x54ca5e
        pc = 0x54ca50; continue;
      case 0x54ca50:
        R.eax = ((R.ecx >>> 0)) | 0; // 54ca50: mov eax, ecx
        R.ecx = (0x190) | 0; // 54ca52: mov ecx, 0x190
        R.edx = R.eax < 0 ? -1 : 0; // 54ca57: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54ca58: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54ca5a: test edx, edx
        if (!R.zf) { pc = 0x54ca6a; continue; } // 54ca5c: jne 0x54ca6a
        pc = 0x54ca5e; continue;
      case 0x54ca5e:
        R.m.w32(((0xae24c4) | 0) >>> 0, 0x1); // 54ca5e: mov dword ptr [0xae24c4], 1
        pc = 0x54ca74; continue; // 54ca68: jmp 0x54ca74
      case 0x54ca6a:
        R.m.w32(((0xae24c4) | 0) >>> 0, 0x0); // 54ca6a: mov dword ptr [0xae24c4], 0
        pc = 0x54ca74; continue;
      case 0x54ca74:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 54ca74: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((0xae24c0) | 0) >>> 0)) | 0; // 54ca78: mov edx, dword ptr [0xae24c0]
        R.edi = (R.pop()) | 0; // 54ca7e: pop edi
        R.esi = (R.pop()) | 0; // 54ca7f: pop esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 54ca80: mov dword ptr [eax], edx
        R.ecx = (R.m.u32(((0xae24c4) | 0) >>> 0)) | 0; // 54ca82: mov ecx, dword ptr [0xae24c4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 54ca88: mov dword ptr [eax + 4], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54ca8b: add esp, 0x10
        return R.ret(2); // 54ca8e: ret 8
      default: throw new Error(`f_54c8e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
