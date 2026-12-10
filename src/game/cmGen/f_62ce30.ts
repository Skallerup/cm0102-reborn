// 0x62ce30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 54cdb0=2tc, 669bd0=3, 76d780=2c, 76e040=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62ce30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62ce30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62ce30:
        R.push(0xffffffff); // 62ce30: push -1
        R.push(0x95b120); // 62ce32: push 0x95b120
        R.eax = (0) | 0; // 62ce37: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 62ce3d: push eax
        /* fs */ // 62ce3e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 62ce45: sub esp, 0x18
        R.push((R.esi >>> 0)); // 62ce48: push esi
        R.push((R.edi >>> 0)); // 62ce49: push edi
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 62ce4a: lea ecx, [esp + 0x18]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 62ce4e: xor edi, edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 62ce50: call 0x54a110
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 62ce55: lea ecx, [esp + 8]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 62ce59: mov dword ptr [esp + 0x28], edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 62ce5d: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 62ce62: mov esi, dword ptr [esp + 0x30]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x1); // 62ce66: mov byte ptr [esp + 0x28], 1
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62ce6b: test esi, esi
        if (!R.zf) { pc = 0x62ce87; continue; } // 62ce6d: jne 0x62ce87
        pc = 0x62ce6f; continue;
      case 0x62ce6f:
        R.edi = (R.pop()) | 0; // 62ce6f: pop edi
        R.eax = (0x1) | 0; // 62ce70: mov eax, 1
        R.esi = (R.pop()) | 0; // 62ce75: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62ce76: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 62ce7a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62ce81: add esp, 0x24
        return R.ret(1); // 62ce84: ret 4
      case 0x62ce87:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62ce87: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62ce8a: test eax, eax
        if (R.zf) { pc = 0x62cef5; continue; } // 62ce8c: je 0x62cef5
        pc = 0x62ce8e; continue;
      case 0x62ce8e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62ce8e: mov cl, byte ptr [esi + 0x5e]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x8, 32)) | 0; // 62ce91: and ecx, 8
        R.push((R.ecx >>> 0)); // 62ce94: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 62ce95: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 62ce9b: push eax
        R.call(0x76d780, { n: 2, thisEcx: false, calleeClean: true }); // 62ce9c: call 0x76d780
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62cea1: mov byte ptr [esp + 0x30], al
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62cea5: mov eax, dword ptr [esi + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 62cea8: mov edx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 62ceac: mov ecx, dword ptr [eax + 0x53]
        R.push((R.edx >>> 0)); // 62ceaf: push edx
        R.push((R.ecx >>> 0)); // 62ceb0: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 62ceb1: mov ecx, dword ptr [0xb74318]
        R.call(0x76e040, { n: 2, thisEcx: true, calleeClean: true }); // 62ceb7: call 0x76e040
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62cebc: mov edx, dword ptr [eax]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62cebe: mov cx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 62cec5: mov dword ptr [esp + 0x10], edx
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 62cec9: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62cecc: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62ced0: mov ax, word ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 62ced5: cmp ax, cx
        if (R.cBE) { pc = 0x62cee1; continue; } // 62ced8: jbe 0x62cee1
        pc = 0x62ceda; continue;
      case 0x62ceda:
        R.edi = (0x1) | 0; // 62ceda: mov edi, 1
        pc = 0x62cef5; continue; // 62cedf: jmp 0x62cef5
      case 0x62cee1:
        if (!R.cf) { pc = 0x62cee7; continue; } // 62cee1: jae 0x62cee7
        pc = 0x62cee3; continue;
      case 0x62cee3:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 62cee3: xor edi, edi
        pc = 0x62cef5; continue; // 62cee5: jmp 0x62cef5
      case 0x62cee7:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 62cee7: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 62cee9: cmp dx, word ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 62cef0: setg cl
        R.edi = ((R.ecx >>> 0)) | 0; // 62cef3: mov edi, ecx
        pc = 0x62cef5; continue;
      case 0x62cef5:
        R.esi = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 62cef5: mov esi, dword ptr [esi + 0x39]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62cef8: test esi, esi
        if (R.zf) { pc = 0x62cf52; continue; } // 62cefa: je 0x62cf52
        pc = 0x62cefc; continue;
      case 0x62cefc:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 62cefc: test edi, edi
        if (!R.zf) { pc = 0x62cf52; continue; } // 62cefe: jne 0x62cf52
        pc = 0x62cf00; continue;
      case 0x62cf00:
        R.sub(R.m.u32(((R.esi + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 62cf00: cmp dword ptr [esi + 0x1db], -1
        if (!R.zf) { pc = 0x62cf52; continue; } // 62cf07: jne 0x62cf52
        pc = 0x62cf09; continue;
      case 0x62cf09:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 62cf09: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 62cf0d: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 62cf11: push edx
        R.push((R.eax >>> 0)); // 62cf12: push eax
        R.push((R.esi >>> 0)); // 62cf13: push esi
        R.call(0x669bd0, { n: 3, thisEcx: false, calleeClean: false }); // 62cf14: call 0x669bd0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 62cf19: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62cf1c: test eax, eax
        if (!R.zf) { pc = 0x62cf52; continue; } // 62cf1e: jne 0x62cf52
        pc = 0x62cf20; continue;
      case 0x62cf20:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 62cf20: mov ecx, dword ptr [esp + 0xc]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 62cf24: mov edx, dword ptr [esp + 8]
        R.push((R.ecx >>> 0)); // 62cf28: push ecx
        R.push((R.edx >>> 0)); // 62cf29: push edx
        R.ecx = (0xae2c90) | 0; // 62cf2a: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 62cf2f: call 0x54cdb0
        R.sub(((R.eax >>> 0) & 0xffff), 0x28, 16); // 62cf34: cmp ax, 0x28
        if (!R.cf) { pc = 0x62cf52; continue; } // 62cf38: jae 0x62cf52
        pc = 0x62cf3a; continue;
      case 0x62cf3a:
        R.edi = (R.pop()) | 0; // 62cf3a: pop edi
        R.eax = (0x1) | 0; // 62cf3b: mov eax, 1
        R.esi = (R.pop()) | 0; // 62cf40: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62cf41: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 62cf45: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62cf4c: add esp, 0x24
        return R.ret(1); // 62cf4f: ret 4
      case 0x62cf52:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 62cf52: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 62cf56: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62cf57: xor eax, eax
        R.esi = (R.pop()) | 0; // 62cf59: pop esi
        /* fs */ // 62cf5a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62cf61: add esp, 0x24
        return R.ret(1); // 62cf64: ret 4
      default: throw new Error(`f_62ce30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
