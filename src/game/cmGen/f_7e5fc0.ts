// 0x7e5fc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48c580=0t, 4c0aa0=16, 4c0c10=1, 5e8290=5, 66f4e0=0, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e5fc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e5fc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e5fc0:
        R.push(0xffffffff); // 7e5fc0: push -1
        R.push(0x9606fb); // 7e5fc2: push 0x9606fb
        R.eax = (0) | 0; // 7e5fc7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7e5fcd: push eax
        /* fs */ // 7e5fce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x474, 32)) | 0; // 7e5fd5: sub esp, 0x474
        R.push((R.ebx >>> 0)); // 7e5fdb: push ebx
        R.push((R.ebp >>> 0)); // 7e5fdc: push ebp
        R.push((R.esi >>> 0)); // 7e5fdd: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7e5fde: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 7e5fe0: mov dword ptr [esp + 0xc], esi
        R.call(0x48c580, { n: 0, thisEcx: true, calleeClean: false }); // 7e5fe4: call 0x48c580
        R.ebp = (0x5858e8) | 0; // 7e5fe9: mov ebp, dword ptr [0x967100]
        R.m.w32(((R.esp + 0x488) | 0) >>> 0, 0x0); // 7e5fef: mov dword ptr [esp + 0x488], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x96ef54); // 7e5ffa: mov dword ptr [esi], 0x96ef54
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, 0x0); // 7e6000: mov dword ptr [esi + 0xa7], 0
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, 0x0); // 7e600a: mov dword ptr [esi + 0xa3], 0
        pc = 0x7e6014; continue;
      case 0x7e6014:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7e6014: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7e6018: push eax
        R.push(0xc8); // 7e6019: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 7e601e: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6024: test eax, eax
        if (R.zf) { pc = 0x7e60a5; continue; } // 7e6026: je 0x7e60a5
        pc = 0x7e6028; continue;
      case 0x7e6028:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e6028: mov al, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7e602c: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7e602e: test al, al
        if (R.zf) { pc = 0x7e60a5; continue; } // 7e6030: je 0x7e60a5
        pc = 0x7e6032; continue;
      case 0x7e6032:
        R.esi = (((R.esp + 0x10) | 0)) | 0; // 7e6032: lea esi, [esp + 0x10]
        pc = 0x7e6036; continue;
      case 0x7e6036:
        R.push((R.esi >>> 0)); // 7e6036: push esi
        R.callInd((R.ebp >>> 0)); // 7e6037: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 7e6039: cmp eax, 5
        if (!R.zf) { pc = 0x7e6093; continue; } // 7e603c: jne 0x7e6093
        pc = 0x7e603e; continue;
      case 0x7e603e:
        R.push(0x65); // 7e603e: push 0x65
        R.push(0x78); // 7e6040: push 0x78
        R.push(0x65); // 7e6042: push 0x65
        R.push(0x2e); // 7e6044: push 0x2e
        R.push(0x32); // 7e6046: push 0x32
        R.push(0x30); // 7e6048: push 0x30
        R.push(0x31); // 7e604a: push 0x31
        R.push(0x30); // 7e604c: push 0x30
        R.push(0x6d); // 7e604e: push 0x6d
        R.push(0x63); // 7e6050: push 0x63
        R.push((R.esi >>> 0)); // 7e6052: push esi
        R.ecx = (((R.esp + 0x294) | 0)) | 0; // 7e6053: lea ecx, [esp + 0x294]
        R.push(0x987e00); // 7e605a: push 0x987e00
        R.push((R.ecx >>> 0)); // 7e605f: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e6060: call 0x944c9f
        R.edx = (((R.esp + 0x3a0) | 0)) | 0; // 7e6065: lea edx, [esp + 0x3a0]
        R.push(0x0); // 7e606c: push 0
        R.eax = (((R.esp + 0x2a0) | 0)) | 0; // 7e606e: lea eax, [esp + 0x2a0]
        R.push((R.edx >>> 0)); // 7e6075: push edx
        R.push((R.eax >>> 0)); // 7e6076: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 7e6077: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 7e607c: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e607f: test eax, eax
        if (R.zf) { pc = 0x7e60eb; continue; } // 7e6081: je 0x7e60eb
        pc = 0x7e6083; continue;
      case 0x7e6083:
        R.ecx = (((R.esp + 0x36c) | 0)) | 0; // 7e6083: lea ecx, [esp + 0x36c]
        R.push((R.ecx >>> 0)); // 7e608a: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 7e608b: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e6090: add esp, 4
        pc = 0x7e6093; continue;
      case 0x7e6093:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7e6093: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7e6096: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e6099: mov al, byte ptr [esp + edx + 0x10]
        R.esi = (((R.esp + R.edx + 0x10) | 0)) | 0; // 7e609d: lea esi, [esp + edx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7e60a1: test al, al
        if (!R.zf) { pc = 0x7e6036; continue; } // 7e60a3: jne 0x7e6036
        pc = 0x7e60a5; continue;
      case 0x7e60a5:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7e60a5: lea eax, [esp + 0x1a0]
        R.push(0x987df4); // 7e60ac: push 0x987df4
        R.push((R.eax >>> 0)); // 7e60b1: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7e60b2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7e60b7: add esp, 8
        R.ecx = (((R.esp + 0xd8) | 0)) | 0; // 7e60ba: lea ecx, [esp + 0xd8]
        R.push(0x987dc4); // 7e60c1: push 0x987dc4
        R.push((R.ecx >>> 0)); // 7e60c6: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 7e60c7: call 0x66f4e0
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 7e60cc: lea edx, [esp + 0xe0]
        R.push(0x1); // 7e60d3: push 1
        R.eax = (((R.esp + 0x1ac) | 0)) | 0; // 7e60d5: lea eax, [esp + 0x1ac]
        R.push((R.edx >>> 0)); // 7e60dc: push edx
        R.push((R.eax >>> 0)); // 7e60dd: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 7e60de: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e60e3: add esp, 0x14
        pc = 0x7e6014; continue; // 7e60e6: jmp 0x7e6014
      case 0x7e60eb:
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7e60eb: mov eax, dword ptr [0x9cf684]
        R.esi = (R.pop()) | 0; // 7e60f0: pop esi
        R.ebp = (R.pop()) | 0; // 7e60f1: pop ebp
        R.ebx = (R.pop()) | 0; // 7e60f2: pop ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7e60f3: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7e60f6: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 7e60f9: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e60fc: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7e60fe: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e6103: add ecx, eax
        R.eax = (R.m.u32(((R.esp) | 0) >>> 0)) | 0; // 7e6105: mov eax, dword ptr [esp]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7e6109: mov dword ptr [eax + 4], ecx
        R.ecx = (R.m.u32(((R.esp + 0x474) | 0) >>> 0)) | 0; // 7e610c: mov ecx, dword ptr [esp + 0x474]
        /* fs */ // 7e6113: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x480, 32)) | 0; // 7e611a: add esp, 0x480
        return R.ret(1); // 7e6120: ret 4
      default: throw new Error(`f_7e5fc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
