// 0x92fe80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 412e40=8tc, 417440=2tc, 92fff0=2tc, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92fe80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92fe80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92fe80:
        R.push(0xffffffff); // 92fe80: push -1
        R.push(0x966083); // 92fe82: push 0x966083
        R.eax = (0) | 0; // 92fe87: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 92fe8d: push eax
        /* fs */ // 92fe8e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 92fe95: push ecx
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 92fe96: mov eax, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 92fe9a: mov edx, dword ptr [esp + 0x24]
        R.push((R.ebp >>> 0)); // 92fe9e: push ebp
        R.push((R.esi >>> 0)); // 92fe9f: push esi
        R.push((R.edi >>> 0)); // 92fea0: push edi
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 92fea1: mov edi, dword ptr [esp + 0x44]
        R.esi = ((R.ecx >>> 0)) | 0; // 92fea5: mov esi, ecx
        R.push((R.eax >>> 0)); // 92fea7: push eax
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 92fea8: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 92feac: mov eax, dword ptr [esp + 0x30]
        R.push((R.edi >>> 0)); // 92feb0: push edi
        R.push((R.ecx >>> 0)); // 92feb1: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 92feb2: mov ecx, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 92feb6: push edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 92feb7: mov edx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 92febb: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 92febc: mov eax, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 92fec0: push ecx
        R.push((R.edx >>> 0)); // 92fec1: push edx
        R.push((R.eax >>> 0)); // 92fec2: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 92fec3: mov ecx, esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 92fec5: mov dword ptr [esp + 0x2c], esi
        R.call(0x412e40, { n: 8, thisEcx: true, calleeClean: true }); // 92fec9: call 0x412e40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92fece: mov cl, byte ptr [esp + 0x38]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92fed2: mov dl, byte ptr [esp + 0x40]
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 92fed6: mov ebp, dword ptr [esp + 0x3c]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 92feda: or eax, 0xffffffff
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 92fedd: test edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 92fedf: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x9713b8); // 92fee7: mov dword ptr [esi], 0x9713b8
        R.m.w32(((R.esi + 0x1f) | 0) >>> 0, 0x0); // 92feed: mov dword ptr [esi + 0x1f], 0
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 92fef4: mov byte ptr [esi + 0x1d], cl
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 92fef7: mov byte ptr [esi + 0x1e], dl
        R.m.w32(((R.esi + 0x23) | 0) >>> 0, (R.eax >>> 0)); // 92fefa: mov dword ptr [esi + 0x23], eax
        R.m.w32(((R.esi + 0x27) | 0) >>> 0, (R.eax >>> 0)); // 92fefd: mov dword ptr [esi + 0x27], eax
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x1); // 92ff00: mov byte ptr [esi + 4], 1
        if (R.zf) { pc = 0x92ff13; continue; } // 92ff04: je 0x92ff13
        pc = 0x92ff06; continue;
      case 0x92ff06:
        R.push((R.edi >>> 0)); // 92ff06: push edi
        R.push((R.ebp >>> 0)); // 92ff07: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 92ff08: mov ecx, esi
        R.call(0x92fff0, { n: 2, thisEcx: true, calleeClean: true }); // 92ff0a: call 0x92fff0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92ff0f: test eax, eax
        if (!R.zf) { pc = 0x92ff3f; continue; } // 92ff11: jne 0x92ff3f
        pc = 0x92ff13; continue;
      case 0x92ff13:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 92ff13: test ebp, ebp
        if (R.zf) { pc = 0x92ff3f; continue; } // 92ff15: je 0x92ff3f
        pc = 0x92ff17; continue;
      case 0x92ff17:
        R.push(0x40); // 92ff17: push 0x40
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 92ff19: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92ff1e: add esp, 4
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 92ff21: mov dword ptr [esp + 0x38], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92ff25: test eax, eax
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1); // 92ff27: mov byte ptr [esp + 0x18], 1
        if (R.zf) { pc = 0x92ff3a; continue; } // 92ff2c: je 0x92ff3a
        pc = 0x92ff2e; continue;
      case 0x92ff2e:
        R.push(0x0); // 92ff2e: push 0
        R.push((R.ebp >>> 0)); // 92ff30: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 92ff31: mov ecx, eax
        R.call(0x417440, { n: 2, thisEcx: true, calleeClean: true }); // 92ff33: call 0x417440
        pc = 0x92ff3c; continue; // 92ff38: jmp 0x92ff3c
      case 0x92ff3a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92ff3a: xor eax, eax
        pc = 0x92ff3c; continue;
      case 0x92ff3c:
        R.m.w32(((R.esi + 0x1f) | 0) >>> 0, (R.eax >>> 0)); // 92ff3c: mov dword ptr [esi + 0x1f], eax
        pc = 0x92ff3f; continue;
      case 0x92ff3f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92ff3f: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.esi >>> 0)) | 0; // 92ff43: mov eax, esi
        R.edi = (R.pop()) | 0; // 92ff45: pop edi
        R.esi = (R.pop()) | 0; // 92ff46: pop esi
        R.ebp = (R.pop()) | 0; // 92ff47: pop ebp
        /* fs */ // 92ff48: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 92ff4f: add esp, 0x10
        return R.ret(11); // 92ff52: ret 0x2c
      default: throw new Error(`f_92fe80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
