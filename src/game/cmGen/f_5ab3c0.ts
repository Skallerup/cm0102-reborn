// 0x5ab3c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 54c8e0=2tc, 62e820=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ab3c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ab3c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ab3c0:
        R.eax = (0) | 0; // 5ab3c0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5ab3c6: push -1
        R.push(0x9596c0); // 5ab3c8: push 0x9596c0
        R.push((R.eax >>> 0)); // 5ab3cd: push eax
        /* fs */ // 5ab3ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 5ab3d5: sub esp, 0x20
        R.push((R.esi >>> 0)); // 5ab3d8: push esi
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5ab3d9: mov esi, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5ab3dd: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab3e0: test eax, eax
        if (R.zf) { pc = 0x5ab4f9; continue; } // 5ab3e2: je 0x5ab4f9
        pc = 0x5ab3e8; continue;
      case 0x5ab3e8:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 5ab3e8: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab3eb: test eax, eax
        if (R.zf) { pc = 0x5ab4f9; continue; } // 5ab3ed: je 0x5ab4f9
        pc = 0x5ab3f3; continue;
      case 0x5ab3f3:
        R.ecx = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 5ab3f3: mov ecx, dword ptr [eax + 0x1f]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ab3f6: test ecx, ecx
        if (R.zf) { pc = 0x5ab4f9; continue; } // 5ab3f8: je 0x5ab4f9
        pc = 0x5ab3fe; continue;
      case 0x5ab3fe:
        R.sub(R.m.u8(((R.ecx + 0x7e) | 0) >>> 0), 0x3, 8); // 5ab3fe: cmp byte ptr [ecx + 0x7e], 3
        if (!R.zf) { pc = 0x5ab4f9; continue; } // 5ab402: jne 0x5ab4f9
        pc = 0x5ab408; continue;
      case 0x5ab408:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5ab408: mov eax, dword ptr [esi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab40b: test eax, eax
        if (R.zf) { pc = 0x5ab480; continue; } // 5ab40d: je 0x5ab480
        pc = 0x5ab40f; continue;
      case 0x5ab40f:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ecx >>> 0), 32); // 5ab40f: cmp dword ptr [eax + 0x53], ecx
        if (R.zf) { pc = 0x5ab480; continue; } // 5ab412: je 0x5ab480
        pc = 0x5ab414; continue;
      case 0x5ab414:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab414: mov ax, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab418: mov cx, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 5ab41c: push eax
        R.push((R.ecx >>> 0)); // 5ab41d: push ecx
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5ab41e: lea ecx, [esp + 0xc]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab422: call 0x549ef0
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5ab427: lea edx, [esp + 0xc]
        R.push(0x1); // 5ab42b: push 1
        R.push((R.edx >>> 0)); // 5ab42d: push edx
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5ab42e: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 5ab432: mov dword ptr [esp + 0x34], 0
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab43a: call 0x54c8e0
        R.push((R.eax >>> 0)); // 5ab43f: push eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5ab440: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 5ab444: push eax
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5ab445: lea ecx, [esp + 0xc]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x1); // 5ab449: mov byte ptr [esp + 0x34], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ab44e: call 0x417c10
        R.ecx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5ab453: mov ecx, dword ptr [esi + 0x18]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 5ab456: mov byte ptr [esp + 0x2c], 0
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 5ab45b: mov edx, dword ptr [ecx + 0x38]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5ab45e: mov ecx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x1f) | 0) >>> 0)) | 0; // 5ab461: mov eax, dword ptr [edx + 0x1f]
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5ab464: lea edx, [esp + 4]
        R.push((R.eax >>> 0)); // 5ab468: push eax
        R.push((R.ecx >>> 0)); // 5ab469: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5ab46a: mov ecx, dword ptr [0xb63d28]
        R.push(0x3); // 5ab470: push 3
        R.push((R.edx >>> 0)); // 5ab472: push edx
        R.call(0x62e820, { n: 4, thisEcx: true, calleeClean: true }); // 5ab473: call 0x62e820
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 5ab478: mov dword ptr [esp + 0x2c], 0xffffffff
        pc = 0x5ab480; continue;
      case 0x5ab480:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5ab480: mov eax, dword ptr [esi + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab483: test eax, eax
        if (R.zf) { pc = 0x5ab4f9; continue; } // 5ab485: je 0x5ab4f9
        pc = 0x5ab487; continue;
      case 0x5ab487:
        R.ecx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5ab487: mov ecx, dword ptr [esi + 0x18]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5ab48a: mov eax, dword ptr [eax + 0x53]
        R.edx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 5ab48d: mov edx, dword ptr [ecx + 0x38]
        R.sub((R.eax >>> 0), R.m.u32(((R.edx + 0x1f) | 0) >>> 0), 32); // 5ab490: cmp eax, dword ptr [edx + 0x1f]
        if (R.zf) { pc = 0x5ab4f9; continue; } // 5ab493: je 0x5ab4f9
        pc = 0x5ab495; continue;
      case 0x5ab495:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab495: mov cx, word ptr [esi + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab499: mov dx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 5ab49d: push ecx
        R.push((R.edx >>> 0)); // 5ab49e: push edx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ab49f: lea ecx, [esp + 0x14]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab4a3: call 0x549ef0
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5ab4a8: lea eax, [esp + 0x14]
        R.push(0x1); // 5ab4ac: push 1
        R.push((R.eax >>> 0)); // 5ab4ae: push eax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ab4af: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x2); // 5ab4b3: mov dword ptr [esp + 0x34], 2
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab4bb: call 0x54c8e0
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab4c0: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5ab4c4: push eax
        R.push((R.ecx >>> 0)); // 5ab4c5: push ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ab4c6: lea ecx, [esp + 0x14]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x3); // 5ab4ca: mov byte ptr [esp + 0x34], 3
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ab4cf: call 0x417c10
        R.edx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5ab4d4: mov edx, dword ptr [esi + 0x18]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x2); // 5ab4d7: mov byte ptr [esp + 0x2c], 2
        R.eax = (R.m.u32(((R.edx + 0x38) | 0) >>> 0)) | 0; // 5ab4dc: mov eax, dword ptr [edx + 0x38]
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5ab4df: mov edx, dword ptr [esi + 0x10]
        R.ecx = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 5ab4e2: mov ecx, dword ptr [eax + 0x1f]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5ab4e5: lea eax, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 5ab4e9: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5ab4ea: mov ecx, dword ptr [0xb63d28]
        R.push((R.edx >>> 0)); // 5ab4f0: push edx
        R.push(0x3); // 5ab4f1: push 3
        R.push((R.eax >>> 0)); // 5ab4f3: push eax
        R.call(0x62e820, { n: 4, thisEcx: true, calleeClean: true }); // 5ab4f4: call 0x62e820
        pc = 0x5ab4f9; continue;
      case 0x5ab4f9:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ab4f9: mov ecx, dword ptr [esp + 0x24]
        R.esi = (R.pop()) | 0; // 5ab4fd: pop esi
        /* fs */ // 5ab4fe: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 5ab505: add esp, 0x2c
        return R.ret(1); // 5ab508: ret 4
      default: throw new Error(`f_5ab3c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
