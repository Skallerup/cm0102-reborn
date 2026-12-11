// 0x8b0ec0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5e8290=5, 66f4e0=0, 8b10d0=1tc, 8b3c50=0t, 8b3d40=0t, 944c9f=0, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b0ec0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b0ec0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b0ec0:
        R.push(0xffffffff); // 8b0ec0: push -1
        R.push(0x96385c); // 8b0ec2: push 0x96385c
        R.eax = (0) | 0; // 8b0ec7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8b0ecd: push eax
        /* fs */ // 8b0ece: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x474, 32)) | 0; // 8b0ed5: sub esp, 0x474
        R.push((R.ebx >>> 0)); // 8b0edb: push ebx
        R.push((R.ebp >>> 0)); // 8b0edc: push ebp
        R.push((R.esi >>> 0)); // 8b0edd: push esi
        R.push((R.edi >>> 0)); // 8b0ede: push edi
        R.push(0x5a53c0); // 8b0edf: push 0x5a53c0
        R.push(0x8b4e10); // 8b0ee4: push 0x8b4e10
        R.push(0xa7); // 8b0ee9: push 0xa7
        R.push(0x9b); // 8b0eee: push 0x9b
        R.push((R.ecx >>> 0)); // 8b0ef3: push ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8b0ef4: mov dword ptr [esp + 0x24], ecx
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 8b0ef8: call 0x9463af
        R.ebp = (0x5858e8) | 0; // 8b0efd: mov ebp, dword ptr [0x967100]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8b0f03: xor edi, edi
        R.m.w32(((R.esp + 0x48c) | 0) >>> 0, (R.edi >>> 0)); // 8b0f05: mov dword ptr [esp + 0x48c], edi
        pc = 0x8b0f0c; continue;
      case 0x8b0f0c:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8b0f0c: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 8b0f10: push eax
        R.push(0xc8); // 8b0f11: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 8b0f16: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b0f1c: test eax, eax
        if (R.zf) { pc = 0x8b0f9c; continue; } // 8b0f1e: je 0x8b0f9c
        pc = 0x8b0f20; continue;
      case 0x8b0f20:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b0f20: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b0f24: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b0f26: test al, al
        if (R.zf) { pc = 0x8b0f9c; continue; } // 8b0f28: je 0x8b0f9c
        pc = 0x8b0f2a; continue;
      case 0x8b0f2a:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 8b0f2a: lea esi, [esp + 0x14]
        pc = 0x8b0f2e; continue;
      case 0x8b0f2e:
        R.push((R.esi >>> 0)); // 8b0f2e: push esi
        R.callInd((R.ebp >>> 0)); // 8b0f2f: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 8b0f31: cmp eax, 5
        if (!R.zf) { pc = 0x8b0f8a; continue; } // 8b0f34: jne 0x8b0f8a
        pc = 0x8b0f36; continue;
      case 0x8b0f36:
        R.push(0x65); // 8b0f36: push 0x65
        R.push(0x78); // 8b0f38: push 0x78
        R.push(0x65); // 8b0f3a: push 0x65
        R.push(0x2e); // 8b0f3c: push 0x2e
        R.push(0x32); // 8b0f3e: push 0x32
        R.push(0x30); // 8b0f40: push 0x30
        R.push(0x31); // 8b0f42: push 0x31
        R.push(0x30); // 8b0f44: push 0x30
        R.push(0x6d); // 8b0f46: push 0x6d
        R.push(0x63); // 8b0f48: push 0x63
        R.push((R.esi >>> 0)); // 8b0f4a: push esi
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 8b0f4b: lea ecx, [esp + 0x298]
        R.push(0x987e00); // 8b0f52: push 0x987e00
        R.push((R.ecx >>> 0)); // 8b0f57: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b0f58: call 0x944c9f
        R.edx = (((R.esp + 0x3a4) | 0)) | 0; // 8b0f5d: lea edx, [esp + 0x3a4]
        R.push((R.edi >>> 0)); // 8b0f64: push edi
        R.eax = (((R.esp + 0x2a4) | 0)) | 0; // 8b0f65: lea eax, [esp + 0x2a4]
        R.push((R.edx >>> 0)); // 8b0f6c: push edx
        R.push((R.eax >>> 0)); // 8b0f6d: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 8b0f6e: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 8b0f73: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b0f76: test eax, eax
        if (R.zf) { pc = 0x8b0fe2; continue; } // 8b0f78: je 0x8b0fe2
        pc = 0x8b0f7a; continue;
      case 0x8b0f7a:
        R.ecx = (((R.esp + 0x370) | 0)) | 0; // 8b0f7a: lea ecx, [esp + 0x370]
        R.push((R.ecx >>> 0)); // 8b0f81: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 8b0f82: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b0f87: add esp, 4
        pc = 0x8b0f8a; continue;
      case 0x8b0f8a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b0f8a: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b0f8d: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b0f90: mov al, byte ptr [esp + edx + 0x14]
        R.esi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 8b0f94: lea esi, [esp + edx + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b0f98: test al, al
        if (!R.zf) { pc = 0x8b0f2e; continue; } // 8b0f9a: jne 0x8b0f2e
        pc = 0x8b0f9c; continue;
      case 0x8b0f9c:
        R.eax = (((R.esp + 0x1a4) | 0)) | 0; // 8b0f9c: lea eax, [esp + 0x1a4]
        R.push(0x987df4); // 8b0fa3: push 0x987df4
        R.push((R.eax >>> 0)); // 8b0fa8: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8b0fa9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8b0fae: add esp, 8
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 8b0fb1: lea ecx, [esp + 0xdc]
        R.push(0x987dc4); // 8b0fb8: push 0x987dc4
        R.push((R.ecx >>> 0)); // 8b0fbd: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8b0fbe: call 0x66f4e0
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 8b0fc3: lea edx, [esp + 0xe4]
        R.push(0x1); // 8b0fca: push 1
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 8b0fcc: lea eax, [esp + 0x1b0]
        R.push((R.edx >>> 0)); // 8b0fd3: push edx
        R.push((R.eax >>> 0)); // 8b0fd4: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 8b0fd5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b0fda: add esp, 0x14
        pc = 0x8b0f0c; continue; // 8b0fdd: jmp 0x8b0f0c
      case 0x8b0fe2:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8b0fe2: mov ebp, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x494) | 0) >>> 0)) | 0; // 8b0fe6: mov eax, dword ptr [esp + 0x494]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8b0fed: cmp eax, edi
        R.m.w32(((R.ebp + 0x6521) | 0) >>> 0, (R.edi >>> 0)); // 8b0fef: mov dword ptr [ebp + 0x6521], edi
        R.m.w32(((R.ebp + 0x6525) | 0) >>> 0, (R.edi >>> 0)); // 8b0ff5: mov dword ptr [ebp + 0x6525], edi
        R.m.w32(((R.ebp + 0x6529) | 0) >>> 0, (R.edi >>> 0)); // 8b0ffb: mov dword ptr [ebp + 0x6529], edi
        if (R.zf) { pc = 0x8b100f; continue; } // 8b1001: je 0x8b100f
        pc = 0x8b1003; continue;
      case 0x8b1003:
        R.push((R.eax >>> 0)); // 8b1003: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8b1004: mov ecx, ebp
        R.call(0x8b10d0, { n: 1, thisEcx: true, calleeClean: true }); // 8b1006: call 0x8b10d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b100b: test eax, eax
        if (!R.zf) { pc = 0x8b1044; continue; } // 8b100d: jne 0x8b1044
        pc = 0x8b100f; continue;
      case 0x8b100f:
        R.ecx = ((R.ebp >>> 0)) | 0; // 8b100f: mov ecx, ebp
        R.call(0x8b3c50, { n: 0, thisEcx: true, calleeClean: false }); // 8b1011: call 0x8b3c50
        R.eax = (((R.ebp + 0x6531) | 0)) | 0; // 8b1016: lea eax, [ebp + 0x6531]
        R.ecx = (0x60) | 0; // 8b101c: mov ecx, 0x60
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 8b1021: or esi, 0xffffffff
        pc = 0x8b1024; continue;
      case 0x8b1024:
        R.ebx = ((R.eax >>> 0)) | 0; // 8b1024: mov ebx, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8b1026: xor edx, edx
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, (R.esi >>> 0)); // 8b1028: mov dword ptr [eax - 4], esi
        R.eax = (R.add((R.eax >>> 0), 0x9, 32)) | 0; // 8b102b: add eax, 9
        R.m.w32(((R.ebx) | 0) >>> 0, (R.edx >>> 0)); // 8b102e: mov dword ptr [ebx], edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8b1030: dec ecx
        R.m.w8(((R.ebx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b1031: mov byte ptr [ebx + 4], dl
        if (!R.zf) { pc = 0x8b1024; continue; } // 8b1034: jne 0x8b1024
        pc = 0x8b1036; continue;
      case 0x8b1036:
        R.ecx = ((R.ebp >>> 0)) | 0; // 8b1036: mov ecx, ebp
        R.call(0x8b3d40, { n: 0, thisEcx: true, calleeClean: false }); // 8b1038: call 0x8b3d40
        R.m.w16(((R.ebp + 0x688d) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 8b103d: mov word ptr [ebp + 0x688d], di
        pc = 0x8b1044; continue;
      case 0x8b1044:
        R.ecx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 8b1044: mov ecx, dword ptr [esp + 0x484]
        R.edi = (R.pop()) | 0; // 8b104b: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 8b104c: mov eax, ebp
        R.esi = (R.pop()) | 0; // 8b104e: pop esi
        R.ebp = (R.pop()) | 0; // 8b104f: pop ebp
        R.ebx = (R.pop()) | 0; // 8b1050: pop ebx
        /* fs */ // 8b1051: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x480, 32)) | 0; // 8b1058: add esp, 0x480
        return R.ret(1); // 8b105e: ret 4
      default: throw new Error(`f_8b0ec0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
